-- Durable notification outbox.
--
-- Every customer/studio email or WhatsApp message is first persisted here,
-- then attempted immediately. Failed deliveries stay queued with exponential
-- backoff and are retried by /api/cron/notifications. This makes notifications
-- survive provider outages instead of being lost in a fire-and-forget call.

create table if not exists public.notification_outbox (
  id uuid primary key default gen_random_uuid(),
  dedupe_key text not null unique,
  event text not null,
  channel text not null check (channel in ('email', 'whatsapp')),
  recipient_type text not null check (recipient_type in ('customer', 'admin')),
  recipient text not null,
  subject text,
  body text not null,
  status text not null default 'pending'
    check (status in ('pending', 'sending', 'sent', 'failed', 'dead')),
  attempts integer not null default 0,
  max_attempts integer not null default 5,
  next_attempt_at timestamptz not null default now(),
  last_error text,
  provider_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  sent_at timestamptz
);

create index if not exists notification_outbox_due_idx
  on public.notification_outbox (status, next_attempt_at);
create index if not exists notification_outbox_event_idx
  on public.notification_outbox (event, created_at desc);
create index if not exists notification_outbox_recipient_idx
  on public.notification_outbox (recipient, created_at desc);

alter table public.notification_outbox enable row level security;
-- No policies by design: only the service-role key (server-side) may read/write.

comment on table public.notification_outbox is
  'Durable email/WhatsApp delivery queue with retry and audit trail';
