import { requireStaff } from "@/lib/supabase/staff";
import { createAdminClient } from "@/lib/supabase/admin";
import NotificationOutbox, { type OutboxRowView } from "@/components/admin/NotificationOutbox";

export const metadata = { title: "Notification Outbox", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function NotificationsPage() {
  const { role } = await requireStaff(["owner", "admin"]);
  const admin = createAdminClient();
  const { data, error } = await admin
    .from("notification_outbox")
    .select("id,event,channel,recipient_type,recipient,status,attempts,max_attempts,last_error,provider_id,created_at,sent_at")
    .order("created_at", { ascending: false })
    .limit(200);

  return (
    <section className="bg-ivory px-4 pb-24 pt-20 sm:px-6 sm:pt-28">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow text-gold-dark">Private operations · {role}</p>
        <h1 className="mt-3 font-display text-3xl font-bold text-charcoal sm:text-5xl">
          Notification outbox
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-warmgray">
          Every email and WhatsApp delivery is queued here first. Failed sends
          retry automatically with backoff — use this desk to inspect or force
          a retry.
        </p>
        {error ? (
          <p className="mt-6 rounded-xl border border-primary/20 bg-primary-soft px-4 py-3 text-sm text-primary" role="alert">
            Outbox table not available yet. Run migration 20261129120000_notification_outbox.sql in Supabase.
          </p>
        ) : (
          <NotificationOutbox rows={(data ?? []) as OutboxRowView[]} />
        )}
      </div>
    </section>
  );
}
