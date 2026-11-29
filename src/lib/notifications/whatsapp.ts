import "server-only";

import { isWhatsAppConfigured, serverEnv } from "@/lib/env";
import { normalizeWhatsAppPhone } from "./phone";

export { normalizeWhatsAppPhone } from "./phone";

export interface WhatsAppResult {
  ok: boolean;
  error?: string;
  id?: string;
  /** true when credentials are missing — nothing was attempted. */
  skipped?: boolean;
}

function mask(phone: string) {
  return phone.slice(0, 2) + "******" + phone.slice(-4);
}

let warnedOnce = false;

/**
 * Send a WhatsApp message through the Meta Cloud API.
 * Best-effort: never throws, so a notification failure cannot break checkout.
 * Falls back to nothing when unconfigured — emails still go out.
 */
export async function sendWhatsAppText(
  to: string | null | undefined,
  body: string,
): Promise<WhatsAppResult> {
  const recipient = normalizeWhatsAppPhone(to);
  if (!recipient) return { ok: false, error: "No valid recipient number", skipped: true };

  if (!isWhatsAppConfigured()) {
    if (!warnedOnce) {
      warnedOnce = true;
      console.warn(
        "[whatsapp] WHATSAPP_ACCESS_TOKEN / WHATSAPP_PHONE_NUMBER_ID not set — " +
          "WhatsApp notifications are paused; email notifications still work.",
      );
    }
    return { ok: false, error: "WhatsApp not configured", skipped: true };
  }

  const token = serverEnv.whatsappAccessToken()!;
  const phoneNumberId = serverEnv.whatsappPhoneNumberId()!;
  const version = serverEnv.whatsappApiVersion()!;
  const templateName = serverEnv.whatsappTemplateName();

  // Meta only allows free-form text inside 24h of the customer's last message.
  // Outside that window an approved template is required; when configured we
  // send the whole message as template parameter {{1}}.
  const payload = templateName
    ? {
        messaging_product: "whatsapp",
        to: recipient,
        type: "template",
        template: {
          name: templateName,
          language: { code: "en" },
          components: [{ type: "body", parameters: [{ type: "text", text: body }] }],
        },
      }
    : {
        messaging_product: "whatsapp",
        to: recipient,
        type: "text",
        text: { preview_url: false, body },
      };

  try {
    const response = await fetch(
      `https://graph.facebook.com/${version}/${phoneNumberId}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
      },
    );
    const data = (await response.json().catch(() => null)) as
      | { messages?: Array<{ id: string }>; error?: { message?: string } }
      | null;
    if (!response.ok || !data?.messages?.length) {
      const error = data?.error?.message ?? `HTTP ${response.status}`;
      console.error(`[whatsapp] send to ${mask(recipient)} failed: ${error}`);
      return { ok: false, error };
    }
    return { ok: true, id: data.messages[0].id };
  } catch (error) {
    console.error(`[whatsapp] send to ${mask(recipient)} failed:`, (error as Error).message);
    return { ok: false, error: (error as Error).message };
  }
}

/** Admin WhatsApp number (E.164). */
export function adminWhatsAppPhone() {
  return normalizeWhatsAppPhone(serverEnv.whatsappAdminPhone());
}
