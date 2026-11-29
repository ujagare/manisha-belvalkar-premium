-- Allow queued emails to carry attachments (e.g. .ics session invites).
alter table public.notification_outbox
  add column if not exists attachments jsonb;

comment on column public.notification_outbox.attachments is
  'Resend-compatible attachment descriptors stored with the queued email';
