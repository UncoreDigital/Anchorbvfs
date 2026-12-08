-- ============================================================================
-- Allow ZIP archives in the client document upload bucket
-- ----------------------------------------------------------------------------
-- Run AFTER 20260606_document_uploads.sql, in the Supabase SQL Editor, BEFORE
-- deploying the site change that offers .zip in the upload form. Safe to
-- re-run.
--
-- The site always uploads ZIPs as `application/zip`; the Windows variant is
-- allowed too in case an upload ever arrives with the browser's own type.
-- ============================================================================

update storage.buckets
set allowed_mime_types = (
  select array_agg(distinct t)
  from unnest(
    allowed_mime_types || array['application/zip', 'application/x-zip-compressed']
  ) as t
)
-- A null list already allows every type; leave it alone.
where id = 'client-documents' and allowed_mime_types is not null;
