import { apiError, apiSuccess, readJsonObject } from "@/lib/api";
import { brand } from "@/lib/data";
import { consumeRateLimit } from "@/lib/rate-limit";
import { sendEmail } from "@/lib/resend/client";
import { requestConfirmationEmail } from "@/lib/resend/templates";
import { isSameOriginRequest } from "@/lib/security";
import { notify, type NotificationEvent } from "@/lib/notifications";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const allowedTypes = new Set(["contact enquiry", "product order", "course enrollment", "cart order", "session booking"]);
const text = (value: unknown, max: number) => typeof value === "string" ? value.trim().slice(0, max) : "";

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) return apiError("FORBIDDEN", "Request origin is not allowed.", 403);
  if (!(await consumeRateLimit(request, "manual-confirmations", 8, 900))) {
    return apiError("RATE_LIMITED", "Too many confirmation requests.", 429);
  }

  try {
    const body = await readJsonObject(request, 12_288);
    const name = text(body.name, 120);
    const email = text(body.email, 254).toLowerCase();
    const reference = text(body.reference, 80);
    const requestType = text(body.requestType, 40);
    const summary = text(body.summary, 2000);
    const details = Array.isArray(body.details)
      ? body.details.slice(0, 20).flatMap((entry) => {
          if (!entry || typeof entry !== "object" || Array.isArray(entry)) return [];
          const item = entry as Record<string, unknown>;
          const label = text(item.label, 60);
          const value = text(item.value, 1500);
          return label && value ? [{ label, value }] : [];
        })
      : [];
    if (!name || !emailPattern.test(email) || !reference || !allowedTypes.has(requestType) || !summary) {
      return apiError("BAD_REQUEST", "Valid confirmation details are required.", 422);
    }

    const customer = requestConfirmationEmail({ name, reference, requestType, summary, details });
    const adminDetails = details.some((item) => item.label.toLowerCase().includes("email"))
      ? details
      : [...details, { label: "Customer email", value: email }];
    const admin = requestConfirmationEmail({
      name,
      reference,
      requestType,
      summary,
      details: adminDetails,
    });
    const [customerResult, adminResult] = await Promise.all([
      sendEmail({ to: email, subject: customer.subject, html: customer.html }),
      sendEmail({ to: brand.email, subject: `New ${requestType} - ${reference}`, html: admin.html }),
    ]);
    if (!customerResult.ok) return apiError("INTERNAL_ERROR", "Confirmation email could not be sent.", 503);

    // Phone may arrive as a top-level field or inside the labelled details.
    const phoneFromDetails = details.find((item) => /phone|whatsapp/i.test(item.label))?.value;
    const eventByType: Record<string, NotificationEvent> = {
      "contact enquiry": "enquiry_received",
      "product order": "order_requested",
      "course enrollment": "course_enquiry",
      "cart order": "order_requested",
      "session booking": "booking_requested",
    };
    await notify(
      eventByType[requestType] ?? "enquiry_received",
      {
        reference,
        name,
        email,
        phone: text(body.phone, 20) || phoneFromDetails || null,
        summary,
        details,
      },
      { emailCustomer: false, emailAdmin: false },
    );

    return apiSuccess({ emailed: true, adminNotified: adminResult.ok });
  } catch (error) {
    console.error("[manual-confirmations]", error);
    return apiError("INTERNAL_ERROR", "Confirmation email could not be sent.", 500);
  }
}
