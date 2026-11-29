import "server-only";

import { brand } from "@/lib/data";
import { serverEnv } from "@/lib/env";
import { sendEmail } from "@/lib/resend/client";
import { escapeHtml } from "@/lib/utils";
import { adminWhatsAppPhone, sendWhatsAppText } from "./whatsapp";

export type NotificationEvent =
  | "order_requested"
  | "order_paid"
  | "payment_failed"
  | "order_cancelled"
  | "order_refunded"
  | "course_enquiry"
  | "enquiry_received"
  | "community_application"
  | "waitlist_joined"
  | "event_registered"
  | "healing_submitted"
  | "support_ticket"
  | "refund_requested"
  | "course_enrolled"
  | "booking_requested"
  | "booking_confirmed"
  | "booking_cancelled"
  | "booking_rescheduled"
  | "healing_update"
  | "shipment_dispatched"
  | "shipment_out_for_delivery"
  | "shipment_delivered"
  | "session_reminder";

export interface NotificationPayload {
  /** Short reference shown to the customer (order/booking id prefix). */
  reference: string;
  name?: string | null;
  email?: string | null;
  phone?: string | null;
  /** Offering / product name. */
  item?: string | null;
  /** Already-formatted amount, e.g. "₹3,00,000". */
  amount?: string | null;
  /** Free-form summary of the request. */
  summary?: string | null;
  /** Extra lines (date, format, tracking link, payment link…). */
  details?: Array<{ label: string; value: string }>;
}

export interface NotifyOptions {
  /** Existing richer emails can disable the generated ones here. */
  emailCustomer?: boolean;
  emailAdmin?: boolean;
  whatsapp?: boolean;
}

const LABELS: Record<NotificationEvent, string> = {
  order_requested: "Order request received",
  order_paid: "Payment confirmed",
  payment_failed: "Payment not confirmed",
  order_cancelled: "Order cancelled",
  order_refunded: "Refund processed",
  course_enquiry: "Course enquiry",
  enquiry_received: "New enquiry",
  community_application: "Community application",
  waitlist_joined: "Waitlist signup",
  event_registered: "Event registration",
  healing_submitted: "Distance healing submission",
  support_ticket: "Support request",
  refund_requested: "Refund request",
  course_enrolled: "Course enrollment",
  booking_requested: "Session request received",
  booking_confirmed: "Session confirmed",
  booking_cancelled: "Session cancelled",
  booking_rescheduled: "Session rescheduled",
  healing_update: "Distance healing update",
  shipment_dispatched: "Order dispatched",
  shipment_out_for_delivery: "Out for delivery",
  shipment_delivered: "Order delivered",
  session_reminder: "Session reminder",
};

const CUSTOMER_LINES: Record<NotificationEvent, string> = {
  order_requested: "We've received your order request and will confirm it shortly.",
  order_paid: "Payment received — your order is confirmed. Thank you!",
  payment_failed: "We couldn't confirm your payment. Please retry or contact us.",
  order_cancelled: "Your order has been cancelled. Reach out if you need any help.",
  order_refunded: "Your refund has been processed. It may take a few working days to reflect.",
  course_enquiry: "Thanks for your interest — we'll share the course details and next steps shortly.",
  enquiry_received: "Thanks for reaching out — we'll get back to you shortly.",
  community_application: "Thanks for your interest in the Magic Community — we'll be in touch soon.",
  waitlist_joined: "You're on the list — we'll let you know as soon as there's an update.",
  event_registered: "You're registered. We'll share the joining details shortly.",
  healing_submitted: "We've received your distance healing request and intention.",
  support_ticket: "We've received your support request and will get back to you shortly.",
  refund_requested: "We've received your refund request and will review it shortly.",
  course_enrolled: "You're enrolled. Your course access is now active.",
  booking_requested: "We've received your session request and will confirm your slot shortly.",
  booking_confirmed: "Your session is confirmed. We look forward to speaking with you.",
  booking_cancelled: "Your session has been cancelled. Contact us to reschedule.",
  booking_rescheduled: "Your session has been rescheduled to the new time below.",
  healing_update: "There's an update on your distance healing request.",
  shipment_dispatched: "Your order has been dispatched. Tracking details are below.",
  shipment_out_for_delivery: "Your order is out for delivery today.",
  shipment_delivered: "Your order has been delivered. We hope you love it.",
  session_reminder: "A gentle reminder about your upcoming session.",
};

function detailLines(payload: NotificationPayload) {
  return (payload.details ?? [])
    .filter((row) => row.value)
    .map((row) => `${row.label}: ${row.value}`);
}

function customerMessage(event: NotificationEvent, payload: NotificationPayload) {
  const lines = [
    `Namaste${payload.name ? ` ${payload.name.split(" ")[0]}` : ""}! 🙏`,
    "",
    CUSTOMER_LINES[event],
    "",
    `Reference: ${payload.reference}`,
  ];
  if (payload.item) lines.push(`Item: ${payload.item}`);
  if (payload.amount) lines.push(`Amount: ${payload.amount}`);
  if (payload.summary) lines.push(`Summary: ${payload.summary.slice(0, 400)}`);
  lines.push(...detailLines(payload));
  lines.push("", "— Manisha Belvalkar | Guidance For the Soul", brand.phone);
  return lines.join("\n");
}

function adminMessage(event: NotificationEvent, payload: NotificationPayload) {
  const lines = [
    `🔔 ${LABELS[event]} — ADMIN COPY`,
    "",
    `Reference: ${payload.reference}`,
    `Customer: ${payload.name || "—"}`,
    `Phone: ${payload.phone || "—"}`,
    `Email: ${payload.email || "—"}`,
  ];
  if (payload.item) lines.push(`Item: ${payload.item}`);
  if (payload.amount) lines.push(`Amount: ${payload.amount}`);
  if (payload.summary) lines.push(`Summary: ${payload.summary.slice(0, 400)}`);
  lines.push(...detailLines(payload));
  return lines.join("\n");
}

function emailHtml(title: string, lines: string[]) {
  const body = lines
    .filter(Boolean)
    .map((line) => `<p style="margin:0 0 10px;line-height:1.6">${escapeHtml(line)}</p>`)
    .join("");
  return `<div style="font-family:Georgia,serif;color:#292524;max-width:560px">
    <h2 style="color:#8b0f0f">${escapeHtml(title)}</h2>${body}
    <hr style="border:0;border-top:1px solid #efe5d2;margin:20px 0">
    <p style="font-size:12px;color:#57534e">Manisha Belvalkar — Guidance For the Soul · ${escapeHtml(brand.phone)}</p>
  </div>`;
}

/**
 * One call from every transaction point: customer + studio get both a WhatsApp
 * message and an email. Every channel is best-effort and independent.
 */
export async function notify(
  event: NotificationEvent,
  payload: NotificationPayload,
  options: NotifyOptions = {},
): Promise<void> {
  const emailCustomer = options.emailCustomer ?? true;
  const emailAdmin = options.emailAdmin ?? true;
  const whatsapp = options.whatsapp ?? true;

  const subject = `[Manisha Belvalkar] ${LABELS[event]} · ${payload.reference}`;
  const adminEmail = serverEnv.adminEmail() ?? brand.email;
  const customerText = customerMessage(event, payload);
  const adminText = adminMessage(event, payload);
  const customerEmailLines = customerText.split("\n");
  const adminEmailLines = adminText.split("\n");

  const jobs: Array<Promise<unknown>> = [];

  if (whatsapp) {
    jobs.push(sendWhatsAppText(payload.phone, customerText));
    const adminPhone = adminWhatsAppPhone();
    if (adminPhone) jobs.push(sendWhatsAppText(adminPhone, adminText));
  }

  if (emailCustomer && payload.email) {
    jobs.push(
      sendEmail({
        to: payload.email,
        subject,
        html: emailHtml(LABELS[event], customerEmailLines),
      }),
    );
  }

  if (emailAdmin && adminEmail) {
    jobs.push(
      sendEmail({
        to: adminEmail,
        subject: `[ADMIN] ${subject}`,
        html: emailHtml(`${LABELS[event]} — ADMIN COPY`, adminEmailLines),
      }),
    );
  }

  await Promise.allSettled(jobs);
}
