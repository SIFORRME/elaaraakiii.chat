-- Move extensions to extensions schema instead of public for better security
DROP EXTENSION IF EXISTS pg_cron;
DROP EXTENSION IF EXISTS pg_net;

-- Create extensions schema if it doesn't exist
CREATE SCHEMA IF NOT EXISTS extensions;

-- Install extensions in extensions schema
CREATE EXTENSION IF NOT EXISTS pg_cron SCHEMA extensions;
CREATE EXTENSION IF NOT EXISTS pg_net SCHEMA extensions;

-- Recreate the cron job with proper schema reference
SELECT extensions.cron.schedule(
  'keep-alive-job',
  '0 */6 * * *', -- Every 6 hours at minute 0
  $$
  SELECT
    extensions.net.http_post(
      url := 'https://hhrjxomezgoqgleosqjb.supabase.co/functions/v1/keep-alive',
      headers := '{"Content-Type": "application/json", "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhocmp4b21lemdvcWdsZW9zcWpiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTM2OTkwMTksImV4cCI6MjA2OTI3NTAxOX0.vpCz_WUeLmTVGDZWrKWbFrilxpPgMcqFgxWCWZuhh40"}'::jsonb,
      body := '{"source": "cron"}'::jsonb
    ) as request_id;
  $$
);