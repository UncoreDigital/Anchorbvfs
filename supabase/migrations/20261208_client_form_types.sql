-- ============================================================================
-- Multiple client questionnaires (General Sector + Healthcare Practice)
-- ----------------------------------------------------------------------------
-- Run AFTER 20260815_client_form.sql, in the Supabase SQL Editor, and BEFORE
-- deploying the updated `client-form` Edge Function (which reads these
-- columns). Safe to re-run.
--
-- Every existing row predates the healthcare questionnaire, so the default
-- 'general' labels them correctly.
-- ============================================================================

-- 1. Submissions ----------------------------------------------------------------
alter table public.client_form_submissions
  add column if not exists form_type text not null default 'general';

alter table public.client_form_submissions
  drop constraint if exists client_form_submissions_form_type_check;
alter table public.client_form_submissions
  add constraint client_form_submissions_form_type_check
  check (form_type in ('general', 'healthcare'));

-- One questionnaire per email PER TYPE: a client given both can complete both,
-- but still only one of each.
create unique index if not exists client_form_submissions_one_per_email_type
  on public.client_form_submissions (lower(email), form_type);
drop index if exists public.client_form_submissions_one_per_email;

create index if not exists client_form_submissions_email_type_idx
  on public.client_form_submissions (email, form_type);
drop index if exists public.client_form_submissions_email_idx;

create index if not exists client_form_submissions_form_type_idx
  on public.client_form_submissions (form_type);

-- 2. Passcodes ------------------------------------------------------------------
-- A code is issued for one questionnaire and only opens that one.
alter table public.client_form_otps
  add column if not exists form_type text not null default 'general';

create index if not exists client_form_otps_lookup_type_idx
  on public.client_form_otps (email, form_type, created_at desc);
drop index if exists public.client_form_otps_lookup_idx;

-- 3. Sessions -------------------------------------------------------------------
-- A session can only read and write the questionnaire it was opened for.
alter table public.client_form_sessions
  add column if not exists form_type text not null default 'general';
