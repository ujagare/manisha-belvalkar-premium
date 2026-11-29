import "server-only";

import { Resend } from "resend";
import { serverEnv } from "@/lib/env";

let cachedClient: Resend | null = null;

/** Raw Resend client. Only the outbox delivery layer should call this. */
export function getResend(): Resend | null {
  const apiKey = serverEnv.resendApiKey();
  if (!apiKey) return null;
  if (!cachedClient) cachedClient = new Resend(apiKey);
  return cachedClient;
}

export interface RawEmailInput {
  to: string | string[];
  subject: string;
  html: string;
  replyTo?: string;
  attachments?: Array<{ filename: string; content: string | Buffer; contentType?: string }>;
}

/** Actual network send — never called directly by feature code. */
export async function sendEmailRaw(input: RawEmailInput): Promise<{ ok: boolean; error?: string; id?: string }> {
  try {
    const client = getResend();
    const from = serverEnv.resendFromEmail();
    if (!client || !from) return { ok: false, error: "Resend not configured" };
    const { data, error } = await client.emails.send({
      from,
      to: Array.isArray(input.to) ? input.to : [input.to],
      replyTo: input.replyTo,
      subject: input.subject,
      html: input.html,
      attachments: input.attachments,
    });
    if (error) return { ok: false, error: error.message };
    if (!data?.id) return { ok: false, error: "Resend returned no message id" };
    return { ok: true, id: data.id };
  } catch (error) {
    console.error("[resend:sendEmailRaw]", (error as Error).message);
    return { ok: false, error: (error as Error).message };
  }
}
