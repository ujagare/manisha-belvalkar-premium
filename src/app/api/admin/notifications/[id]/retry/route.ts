import { apiError, apiSuccess, requestId } from "@/lib/api";
import { isSameOriginRequest } from "@/lib/security";
import { createClient } from "@/lib/supabase/server";
import { requireStaff } from "@/lib/supabase/staff";
import { retryNotification } from "@/lib/notifications/outbox";

export const runtime = "nodejs";

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const traceId = requestId(request);
  try {
    if (!isSameOriginRequest(request)) return apiError("FORBIDDEN", "Request origin is not allowed.", 403);
    await requireStaff(["owner", "admin"]);
    const supabase = await createClient();
    const assurance = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
    if (assurance?.data?.currentLevel !== "aal2") {
      return apiError("FORBIDDEN", "Two-factor authentication is required.", 403);
    }
    const { id } = await params;
    if (!/^[0-9a-f-]{36}$/i.test(id)) return apiError("BAD_REQUEST", "Invalid notification id.", 422);
    const ok = await retryNotification(id);
    if (!ok) return apiError("NOT_FOUND", "Notification is not retryable.", 404);
    return apiSuccess({ retried: true });
  } catch (error) {
    console.error("[admin:notifications:retry]", { traceId, error });
    return apiError("INTERNAL_ERROR", "Could not retry notification.", 500, { traceId });
  }
}
