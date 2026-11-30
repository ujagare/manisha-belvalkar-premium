import { apiError, apiSuccess, readJsonObject, requestId } from "@/lib/api";
import { consumeRateLimit } from "@/lib/rate-limit";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { isSameOriginRequest } from "@/lib/security";
import { sendEmail } from "@/lib/resend/client";
import {
  communityApplicationAdminEmail,
  enquiryAdminEmail,
  requestConfirmationEmail,
} from "@/lib/resend/templates";
import { brand } from "@/lib/data";
import { notify } from "@/lib/notifications";

import { DUPLICATE_WINDOW_MS, isGibberish, isHoneypotTriggered, isTooFast } from "@/lib/anti-bot";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[+()\d\s-]{7,20}$/;
const textValue = (value: unknown, max: number) => typeof value === "string" ? value.trim().slice(0, max) : "";

export async function POST(request: Request) {
  const traceId = requestId(request);
  try {
    if (!isSameOriginRequest(request)) return apiError("FORBIDDEN", "Request origin is not allowed.", 403);
    if (!(await consumeRateLimit(request, "public-leads", 5, 900))) {
      return apiError("RATE_LIMITED", "Too many submissions. Please try again later.", 429);
    }
    const body = await readJsonObject(request, 12_288);
    // Anti-bot: silently drop honeypot-filled submissions without inserting/emailing.
    if (isHoneypotTriggered(body) || isTooFast(body)) {
      return apiSuccess({ dropped: true }, 201);
    }
    if (!body.consent) return apiError("BAD_REQUEST", "Consent is required.", 422);
    const kind = body.kind;
    const name = textValue(body.name, 120);
    const email = textValue(body.email, 254).toLowerCase();
    const phone = textValue(body.phone, 20);
    if (email && !emailPattern.test(email)) return apiError("BAD_REQUEST", "Enter a valid email address.", 422);
    if (phone && !phonePattern.test(phone)) return apiError("BAD_REQUEST", "Enter a valid phone number.", 422);

    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    const admin = createAdminClient();
    if (kind === "enquiry") {
      const message = textValue(body.message, 3000);
      if (!name || !message || !email || !phone) return apiError("BAD_REQUEST", "Name, email, phone and message are required.", 422);
      // Anti-bot: drop gibberish messages/names silently (no insert, no email).
      if (isGibberish(message) || isGibberish(name, 4)) {
        return apiSuccess({ dropped: true }, 201);
      }
      // Bot bursts repeat the same contact within seconds. Drop the second
      // submission before it reaches the database or the notification outbox.
      const since = new Date(Date.now() - DUPLICATE_WINDOW_MS).toISOString();
      const recent = await Promise.all([
        admin.from("enquiries").select("id").eq("email", email).gte("created_at", since).limit(1),
        admin.from("enquiries").select("id").eq("phone", phone).gte("created_at", since).limit(1),
      ]);
      if (recent.some((query) => (query.data?.length ?? 0) > 0)) {
        return apiSuccess({ dropped: true }, 201);
      }
      const { data, error } = await admin.from("enquiries").insert({
        user_id: user?.id ?? null, category: textValue(body.category, 50) || "general",
        name, email: email || null, phone: phone || null, message,
        source_path: textValue(body.sourcePath, 200) || null, consented_at: new Date().toISOString(),
      }).select("id").single();
      if (error) throw error;
      // Notify the studio by email (best-effort — never fails the request).
      const reference = data.id.slice(0, 8);
      const { subject, html } = enquiryAdminEmail({
        name, email: email || null, phone: phone || null, message, reference,
        sourcePath: textValue(body.sourcePath, 200) || null,
      });
      const adminEmail = await sendEmail({ to: brand.email, subject, html });
      let customerEmailSent = false;
      if (email) {
        const customer = requestConfirmationEmail({ name, reference, requestType: "contact enquiry", summary: message });
        customerEmailSent = (await sendEmail({ to: email, subject: customer.subject, html: customer.html })).ok;
      }
      // Emails already went to both sides; add WhatsApp on both channels.
      await notify(
        "enquiry_received",
        {
          reference: reference.toUpperCase(),
          name,
          email: email || null,
          phone,
          details: [
            { label: "Category", value: textValue(body.category, 50) || "general" },
            { label: "Message", value: message.slice(0, 300) },
          ],
        },
        { emailCustomer: false, emailAdmin: false },
      );
      return apiSuccess({ reference, emailed: customerEmailSent, adminNotified: adminEmail.ok }, 201);
    }
    if (kind === "waitlist") {
      if (!email && !phone) return apiError("BAD_REQUEST", "Email or phone is required.", 422);
      const { data, error } = await admin.from("waitlist_signups").insert({
        email: email || null, phone: phone || null,
        source: textValue(body.source, 80) || "shakti-app", consented_at: new Date().toISOString(),
      }).select("id").single();
      if (error?.code === "23505") return apiSuccess({ alreadyRegistered: true });
      if (error) throw error;
      const reference = data.id.slice(0, 8);
      await notify(
        "waitlist_joined",
        {
          reference: reference.toUpperCase(),
          name: name || undefined,
          email: email || null,
          phone,
          details: [{ label: "Source", value: textValue(body.source, 80) || "website" }],
        },
        {},
      );
      return apiSuccess({ reference }, 201);
    }
    if (kind === "community") {
      const intention = textValue(body.intention, 1500);
      if (!name || (!email && !phone)) return apiError("BAD_REQUEST", "Name and contact details are required.", 422);
      if (isGibberish(name, 8) || (intention && isGibberish(intention))) {
        return apiSuccess({ dropped: true }, 201);
      }
      const { data, error } = await admin.from("community_applications").insert({
        user_id: user?.id ?? null, name, email: email || null, phone: phone || null,
        intention: intention || null, consented_at: new Date().toISOString(),
      }).select("id").single();
      if (error) throw error;
      const reference = data.id.slice(0, 8);
      const { subject, html } = communityApplicationAdminEmail({
        name,
        email: email || null,
        phone: phone || null,
        intention: intention || null,
        reference,
      });
      const adminEmail = await sendEmail({ to: brand.email, subject, html });
      let customerEmailSent = false;
      if (email) {
        const contactSummary = [email, phone].filter(Boolean).join(" · ");
        const details = [
          { label: "Contact", value: contactSummary },
          ...(intention ? [{ label: "Intention", value: intention }] : []),
        ];
        const customer = requestConfirmationEmail({
          name,
          reference,
          requestType: "Magic Community invitation request",
          summary: intention || "Magic Community by-invitation membership",
          details,
        });
        customerEmailSent = (await sendEmail({ to: email, subject: customer.subject, html: customer.html })).ok;
      }
      await notify(
        "community_application",
        {
          reference: reference.toUpperCase(),
          name,
          email: email || null,
          phone,
          details: intention ? [{ label: "Intention", value: intention.slice(0, 300) }] : [],
        },
        { emailCustomer: false, emailAdmin: false },
      );
      return apiSuccess({ reference, emailed: customerEmailSent, adminNotified: adminEmail.ok }, 201);
    }
    return apiError("BAD_REQUEST", "Unknown submission type.", 422);
  } catch (error) {
    console.error("[leads]", { traceId, error });
    return apiError("INTERNAL_ERROR", "Could not save your request. Please try again.", 500, { traceId });
  }
}
