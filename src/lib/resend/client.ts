import "server-only";

import { sendDurableEmail } from "@/lib/notifications/outbox";

export type { RawEmailInput } from "./raw";

/**
 * Durable email API used by every feature.
 *
 * Each call is persisted to notification_outbox and attempted immediately;
 * a provider outage leaves it queued for automatic retry instead of losing
 * the message. Retry/delivery status is visible in /admin/notifications.
 */
export async function sendEmail(input: {
  to: string | string[];
  subject: string;
  html: string;
  replyTo?: string;
  attachments?: Array<{ filename: string; content: string | Buffer; contentType?: string }>;
}): Promise<{ ok: boolean; error?: string; id?: string }> {
  return sendDurableEmail(input);
}
