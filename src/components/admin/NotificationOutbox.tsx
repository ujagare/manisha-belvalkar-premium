"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { RefreshCw, RotateCcw } from "lucide-react";

export interface OutboxRowView {
  id: string;
  event: string;
  channel: "email" | "whatsapp";
  recipient_type: "customer" | "admin";
  recipient: string;
  status: "pending" | "sending" | "sent" | "failed" | "dead";
  attempts: number;
  max_attempts: number;
  last_error: string | null;
  provider_id: string | null;
  created_at: string;
  sent_at: string | null;
}

const FILTERS = ["all", "pending", "failed", "dead", "sent"] as const;

const statusClasses: Record<OutboxRowView["status"], string> = {
  pending: "bg-gold-soft text-gold-deep",
  sending: "bg-primary-soft text-primary",
  sent: "bg-emerald-50 text-emerald-700",
  failed: "bg-amber-50 text-amber-700",
  dead: "bg-primary-soft text-primary",
};

export default function NotificationOutbox({ rows }: { rows: OutboxRowView[] }) {
  const router = useRouter();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("all");
  const [pending, startTransition] = useTransition();
  const [busyId, setBusyId] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const counts = useMemo(() => {
    const base = { all: rows.length, pending: 0, failed: 0, dead: 0, sent: 0 } as Record<string, number>;
    rows.forEach((row) => { base[row.status] = (base[row.status] ?? 0) + 1; });
    return base;
  }, [rows]);

  const visible = filter === "all" ? rows : rows.filter((row) => row.status === filter);

  const retry = (id: string) => {
    setBusyId(id);
    setMessage(null);
    void fetch(`/api/admin/notifications/${id}/retry`, { method: "POST" })
      .then(async (res) => {
        const data = await res.json().catch(() => null);
        setMessage(res.ok ? "Notification retried." : data?.error?.message ?? "Retry failed.");
      })
      .catch(() => setMessage("Retry failed."))
      .finally(() => {
        setBusyId(null);
        startTransition(() => router.refresh());
      });
  };

  return (
    <div className="mt-8 space-y-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {FILTERS.map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setFilter(key)}
            className={`rounded-xl border px-3 py-3 text-left transition ${
              filter === key ? "border-primary bg-primary-soft/50" : "border-parchment bg-white hover:border-gold"
            }`}
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-warmgray">{key}</p>
            <p className="mt-1 font-display text-2xl font-bold text-charcoal">{counts[key] ?? 0}</p>
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          disabled={pending}
          onClick={() => startTransition(() => router.refresh())}
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-parchment bg-white px-3 text-sm font-medium text-charcoal disabled:opacity-50"
        >
          <RefreshCw className={`h-4 w-4 ${pending ? "animate-spin" : ""}`} />
          Refresh
        </button>
        {message ? <p className="text-sm text-warmgray" role="status">{message}</p> : null}
      </div>

      <div className="overflow-x-auto rounded-2xl border border-parchment bg-white">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-ivory text-[10px] uppercase tracking-[0.14em] text-warmgray">
            <tr>
              <th className="px-4 py-3">Event</th>
              <th className="px-4 py-3">Channel</th>
              <th className="px-4 py-3">Recipient</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Attempts</th>
              <th className="px-4 py-3">Created</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-parchment">
            {visible.length === 0 ? (
              <tr><td colSpan={7} className="px-4 py-8 text-center text-warmgray">No notifications in this view.</td></tr>
            ) : visible.map((row) => (
              <tr key={row.id}>
                <td className="px-4 py-3">
                  <p className="font-medium text-charcoal">{row.event.replace(/_/g, " ")}</p>
                  <p className="text-[11px] text-warmgray">{row.recipient_type}</p>
                </td>
                <td className="px-4 py-3 text-warmgray">{row.channel}</td>
                <td className="max-w-[220px] truncate px-4 py-3 text-charcoal" title={row.recipient}>{row.recipient}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${statusClasses[row.status]}`}>
                    {row.status}
                  </span>
                  {row.last_error ? <p className="mt-1 max-w-[220px] truncate text-[11px] text-warmgray" title={row.last_error}>{row.last_error}</p> : null}
                </td>
                <td className="px-4 py-3 text-warmgray">{row.attempts}/{row.max_attempts}</td>
                <td className="px-4 py-3 text-warmgray">{new Date(row.created_at).toLocaleString("en-IN")}</td>
                <td className="px-4 py-3">
                  {row.status !== "sent" && row.status !== "sending" ? (
                    <button
                      type="button"
                      disabled={busyId === row.id}
                      onClick={() => retry(row.id)}
                      className="inline-flex h-8 items-center gap-1.5 rounded-md border border-gold/50 px-2.5 text-xs font-semibold text-primary disabled:opacity-50"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Retry
                    </button>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
