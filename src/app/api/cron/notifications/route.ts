import { apiError, apiSuccess } from "@/lib/api";
import { drainOutbox } from "@/lib/notifications/outbox";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Retry worker for the durable notification outbox.
 * Authorised exactly like the cleanup cron (fail closed without CRON_SECRET).
 */
export async function GET(request: Request) {
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret) {
    console.error("[cron:notifications] CRON_SECRET is not configured; refusing to run.");
    return apiError("INTERNAL_ERROR", "Cron is not configured.", 503);
  }
  if (request.headers.get("authorization") !== `Bearer ${cronSecret}`) {
    return apiError("UNAUTHORIZED", "Invalid or missing cron secret.", 401);
  }
  try {
    const result = await drainOutbox(50);
    return apiSuccess({ success: true, ...result });
  } catch (error) {
    console.error("[cron:notifications]", error);
    return apiError("INTERNAL_ERROR", "Notification retry failed.", 500);
  }
}
