import "server-only";

import { createAdminClient } from "@/lib/supabase/admin";
import { sendEmail } from "@/lib/resend/client";
import { backoffDelayMs, dedupeKey, isExhausted } from "./policy";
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

/** Atomically claim and deliver one queued row. Never throws. */
export async function attemptNotification(row: OutboxRow): Promise<boolean> {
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

  if (claimError || !claimed) return false;

  try {
    const result = row.channel === "email"
      ? await sendEmail({ to: row.recipient, subject: row.subject ?? "Notification", html: row.body })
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
      return true;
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
    return false;
  } catch (error) {
    const attempts = (claimed.attempts ?? 0) + 1;
    await admin
      .from("notification_outbox")
      .update({
        status: isExhausted(attempts, claimed.max_attempts ?? 5) ? "dead" : "failed",
        attempts,
        last_error: (error as Error).message.slice(0, 500),
        next_attempt_at: new Date(Date.now() + backoffDelayMs(attempts)).toISOString(),
        updated_at: new Date().toISOString(),
      })
      .eq("id", row.id);
    return false;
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
    if (await attemptNotification(row)) delivered++;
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
  return attemptNotification(data as OutboxRow);
}
