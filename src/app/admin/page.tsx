import Link from "next/link";
import { requireStaff } from "@/lib/supabase/staff";
import { createAdminClient } from "@/lib/supabase/admin";

export const metadata = { title: "Operations", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const { role } = await requireStaff();
  const admin = createAdminClient();
  const resources = [
    "orders",
    "shipments",
    "bookings",
    "payments",
    "enquiries",
    "community_applications",
    "event_registrations",
    "course_enrollments",
    "distance_healing_cases",
  ] as const;

  const counts = await Promise.all(
    resources.map(async (resource) => {
      const { count } = await admin.from(resource).select("id", { count: "exact", head: true });
      return [resource, count ?? 0] as const;
    }),
  );

  return (
    <section className="bg-ivory px-4 sm:px-6 pb-24 pt-20 sm:pt-36">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow text-gold-dark">Private operations · {role}</p>
        <h1 className="mt-3 sm:mt-4 font-display text-3xl sm:text-5xl font-bold text-charcoal">
          Backend overview
        </h1>
        <Link
          href="/admin/notifications"
          className="mt-6 inline-flex items-center gap-2 rounded-lg border border-gold/50 bg-white px-4 py-2.5 text-sm font-semibold text-primary transition hover:border-gold"
        >
          Notification outbox &amp; delivery log →
        </Link>
        <div className="mt-7 sm:mt-10 grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {counts.map(([name, count]) =>
            name === "shipments" ? (
              <Link
                href="/admin/shipments"
                key={name}
                className="rounded-2xl border border-gold/40 bg-white p-5 sm:p-6 transition hover:border-gold"
              >
                <p className="text-sm text-warmgray">Shiprocket Dispatch &amp; Tracking</p>
                <p className="mt-2 font-display text-3xl sm:text-4xl font-bold text-primary">{count}</p>
                <p className="mt-3 text-xs font-semibold text-primary">Open shipping desk →</p>
              </Link>
            ) : name === "bookings" ? (
              <Link
                href="/admin/bookings"
                key={name}
                className="rounded-2xl border border-gold/40 bg-white p-5 sm:p-6 transition hover:border-gold"
              >
                <p className="text-sm text-warmgray">Live Sessions &amp; Aftercare Desk</p>
                <p className="mt-2 font-display text-3xl sm:text-4xl font-bold text-primary">{count}</p>
                <p className="mt-3 text-xs font-semibold text-primary">Join video rooms &amp; send aftercare →</p>
              </Link>
            ) : name === "distance_healing_cases" ? (
              <Link
                href="/admin/distance-healing"
                key={name}
                className="rounded-2xl border border-gold/40 bg-white p-5 sm:p-6 transition hover:border-gold"
              >
                <p className="text-sm text-warmgray">Distance Healing queue</p>
                <p className="mt-2 font-display text-3xl sm:text-4xl font-bold text-primary">{count}</p>
                <p className="mt-3 text-xs font-semibold text-primary">Open workflow →</p>
              </Link>
            ) : name === "community_applications" ? (
              <Link
                href="/admin/community"
                key={name}
                className="rounded-2xl border border-gold/40 bg-white p-5 sm:p-6 transition hover:border-gold"
              >
                <p className="text-sm text-warmgray">Magic Community applications</p>
                <p className="mt-2 font-display text-3xl sm:text-4xl font-bold text-primary">{count}</p>
                <p className="mt-3 text-xs font-semibold text-primary">Open applications desk →</p>
              </Link>
            ) : name === "course_enrollments" ? (
              <Link
                href="/admin/courses"
                key={name}
                className="rounded-2xl border border-gold/40 bg-white p-5 sm:p-6 transition hover:border-gold"
              >
                <p className="text-sm text-warmgray">Recorded Courses &amp; DRM Studio</p>
                <p className="mt-2 font-display text-3xl sm:text-4xl font-bold text-primary">{count}</p>
                <p className="mt-3 text-xs font-semibold text-primary">Manage series, videos &amp; security →</p>
              </Link>
            ) : (
              <article key={name} className="rounded-2xl border border-parchment bg-white p-5 sm:p-6">
                <p className="text-sm capitalize text-warmgray">{name.replaceAll("_", " ")}</p>
                <p className="mt-2 font-display text-3xl sm:text-4xl font-bold text-primary">{count}</p>
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
