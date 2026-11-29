import "server-only";

import { createAdminClient } from "@/lib/supabase/admin";
import { sendEmailRaw, type RawEmailInput } from "@/lib/resend/raw";
import { backoffDelayMs, dedupeKey, isExhausted } from "./policy";
import { createHash } from "node:crypto";
import { sendWhatsAppText } from "./whatsapp";

export type OutboxChannel = "email" | "whatsapp";
export type OutboxRecipientType = "customer" | "admin";
export type OutboxStatus = "pending" | "sending" | "sent" | "failed" | "dead";

export interface OutboxRow {
  id: string;
  dedupe_key: string;
  event: string;
  channel: OutboxChannel;
  recipient_type: OutboxRecipientType;
  recipient: string;
  subject: string | null;
  body: string;
  status: OutboxStatus;
  attempts: number;
  max_attempts: number;
  next_attempt_at: string;
  last_error: string | null;
  provider_id: string | null;
  attachments: unknown;
  created_at: string;
  updated_at: string;
  sent_at: string | null;
}

export interface EnqueueInput {
  event: string;
  reference: string;
  channel: OutboxChannel;
  recipientType: OutboxRecipientType;
  recipient: string;
  subject?: string | null;
  body: string;
  attachments?: RawEmailInput["attachments"];
}

/** Persist one delivery. Duplicate keys are ignored (webhook-safe). */
export async function enqueueNotification(input: EnqueueInput): Promise<OutboxRow | null> {
  const admin = createAdminClient();
  const key = dedupeKey({
    event: input.event,
    reference: input.reference,
    channel: input.channel,
    recipientType: input.recipientType,
    recipient: input.recipient,
  });
  const { data, error } = await admin
    .from("notification_outbox")
    .upsert(
      {
        dedupe_key: key,
        event: input.event,
        channel: input.channel,
        recipient_type: input.recipientType,
        recipient: input.recipient,
        subject: input.subject ?? null,
        body: input.body,
        attachments: input.attachments ?? null,
      },
      { onConflict: "dedupe_key", ignoreDuplicates: true },
    )
    .select("*")
    .maybeSingle();
  if (error) {
    console.warn("[outbox:enqueue]", error.message);
    return null;
  }
  return (data as OutboxRow | null) ?? null;
}

export interface DeliveryResult {
  ok: boolean;
  id?: string;
  error?: string;
}

/** Atomically claim and deliver one queued row. Never throws. */
export async function attemptNotification(row: OutboxRow): Promise<DeliveryResult> {
  const admin = createAdminClient();
  const now = new Date().toISOString();

  const { data: claimed, error: claimError } = await admin
    .from("notification_outbox")
    .update({ status: "sending", updated_at: now })
    .eq("id", row.id)
    .in("status", ["pending", "failed"])
    .lte("next_attempt_at", now)
    .select("*")
    .maybeSingle();

  if (claimError || !claimed) {
    return { ok: false, error: claimError?.message ?? "Row not claimable" };
  }

  try {
    const result = row.channel === "email"
      ? await sendEmailRaw({
          to: row.recipient,
          subject: row.subject ?? "Notification",
          html: row.body,
          attachments: (row.attachments as RawEmailInput["attachments"]) ?? undefined,
        })
      : await sendWhatsAppText(row.recipient, row.body);

    if (result.ok) {
      await admin
        .from("notification_outbox")
        .update({
          status: "sent",
          provider_id: result.id ?? null,
          last_error: null,
          sent_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
        .eq("id", row.id);
      return { ok: true, id: result.id };
    }

    const attempts = (claimed.attempts ?? 0) + 1;
    const dead = isExhausted(attempts, claimed.max_attempts ?? 5);
    await admin
      .from("notification_outbox")
      .update({
        status: dead ? "dead" : "failed",
        attempts,
        last_error: result.error ?? "unknown error",
        next_attempt_at: new Date(Date.now() + backoffDelayMs(attempts)).toISOString(),
        updated_at: new Date().toISOString(),
      })
      .eq("id", row.id);
    return { ok: false, error: result.error };
  } catch (error) {
    const attempts = (claimed.attempts ?? 0) + 1;
    const message = (error as Error).message.slice(0, 500);
    await admin
      .from("notification_outbox")
      .update({
        status: isExhausted(attempts, claimed.max_attempts ?? 5) ? "dead" : "failed",
        attempts,
        last_error: message,
        next_attempt_at: new Date(Date.now() + backoffDelayMs(attempts)).toISOString(),
        updated_at: new Date().toISOString(),
      })
      .eq("id", row.id);
    return { ok: false, error: message };
  }
}

/** Enqueue a batch and give each row an immediate first attempt. */
export async function enqueueAndAttempt(rows: EnqueueInput[]): Promise<void> {
  await Promise.allSettled(
    rows.map(async (row) => {
      const queued = await enqueueNotification(row);
      if (queued) await attemptNotification(queued);
    }),
  );
}

/** Retry worker: drain all rows whose backoff has elapsed. */
export async function drainOutbox(limit = 25) {
  const admin = createAdminClient();
  const { data, error } = await admin
    .from("notification_outbox")
    .select("*")
    .in("status", ["pending", "failed"])
    .lte("next_attempt_at", new Date().toISOString())
    .order("created_at", { ascending: true })
    .limit(limit);
  if (error) {
    console.warn("[outbox:drain]", error.message);
    return { attempted: 0, delivered: 0 };
  }
  let delivered = 0;
  for (const row of (data ?? []) as OutboxRow[]) {
    if ((await attemptNotification(row)).ok) delivered++;
  }
  return { attempted: (data ?? []).length, delivered };
}

/** Admin-forced retry: reset backoff and attempt immediately. */
export async function retryNotification(id: string): Promise<boolean> {
  const admin = createAdminClient();
  const { data, error } = await admin
    .from("notification_outbox")
    .update({
      status: "pending",
      attempts: 0,
      last_error: null,
      next_attempt_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .in("status", ["failed", "dead", "pending"])
    .select("*")
    .maybeSingle();
  if (error || !data) return false;
  return (await attemptNotification(data as OutboxRow)).ok;
}

/**
 * Durable entry point for every feature that sends an email directly.
 * Existing sendEmail() callers get outbox persistence + retry for free.
 */
export async function sendDurableEmail(input: RawEmailInput): Promise<DeliveryResult> {
  const recipients = Array.isArray(input.to) ? input.to : [input.to];
  const key = createHash("sha256")
    .update(`${input.subject}|${input.html}|${recipients.join(",")}`)
    .digest("hex")
    .slice(0, 24);

  const results = await Promise.all(
    recipients.map(async (recipient) => {
      const queued = await enqueueNotification({
        event: "transactional_email",
        reference: key,
        channel: "email",
        recipientType: "customer",
        recipient,
        subject: input.subject,
        body: input.html,
        attachments: input.attachments,
      });
      // If the outbox migration is not applied yet, fall back to a direct
      // send so transactional email never breaks.
      if (!queued) {
        return sendEmailRaw({
          to: recipient,
          subject: input.subject,
          html: input.html,
          attachments: input.attachments,
        });
      }
      return attemptNotification(queued);
    }),
  );
  const failed = results.find((result) => !result.ok);
  return failed ?? results[0] ?? { ok: false, error: "No recipients" };
}
