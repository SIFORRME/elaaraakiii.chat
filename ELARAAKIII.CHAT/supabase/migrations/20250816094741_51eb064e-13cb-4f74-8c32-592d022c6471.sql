-- Keep extensions in public schema but recreate the cron job correctly
-- This is the standard approach for Supabase projects

-- Ensure extensions are installed
CREATE EXTENSION IF NOT EXISTS pg_cron;
CREATE EXTENSION IF NOT EXISTS pg_net;

-- Remove any existing keep-alive job first
SELECT cron.unschedule('keep-alive-job');

-- Recreate the cron job that runs every 6 hours to keep the project active
SELECT cron.schedule(
  'keep-alive-job',
  '0 */6 * * *', -- Every 6 hours at minute 0
  $$
  SELECT
    net.http_post(
      url := 'https://hhrjxomezgoqgleosqjb.supabase.co/functions/v1/keep-alive',
      headers := '{"Content-Type": "application/json", "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhocmp4b21lemdvcWdsZW9zcWpiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTM2OTkwMTksImV4cCI6MjA2OTI3NTAxOX0.vpCz_WUeLmTVGDZWrKWbFrilxpPgMcqFgxWCWZuhh40"}'::jsonb,
      body := '{"source": "cron-keepalive"}'::jsonb
    ) as request_id;
  $$
);