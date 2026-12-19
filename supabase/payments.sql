-- Run once in Supabase (SQL Editor -> New query -> paste -> Run) to record payments on registrations.
alter table public.cohort_registrations
  add column if not exists payment_status text,
  add column if not exists payment_ref text,
  add column if not exists paid_amount numeric,
  add column if not exists paid_currency text,
  add column if not exists paid_at timestamptz;
