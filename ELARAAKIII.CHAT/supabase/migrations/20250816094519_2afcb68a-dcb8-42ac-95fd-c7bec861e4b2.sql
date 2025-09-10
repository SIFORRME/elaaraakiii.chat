-- Enable required extensions for cron jobs
CREATE EXTENSION IF NOT EXISTS pg_cron;
CREATE EXTENSION IF NOT EXISTS pg_net;

-- Create a cron job that runs every 6 hours to keep the project active
-- This will prevent the 7-day inactivity pause
SELECT cron.schedule(
  'keep-alive-job',
  '0 */6 * * *', -- Every 6 hours at minute 0
  $$
  SELECT
    net.http_post(
      url := 'https://hhrjxomezgoqgleosqjb.supabase.co/functions/v1/keep-alive',
      headers := '{"Content-Type": "application/json", "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhocmp4b21lemdvcWdsZW9zcWpiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTM2OTkwMTksImV4cCI6MjA2OTI3NTAxOX0.vpCz_WUeLmTVGDZWrKWbFrilxpPgMcqFgxWCWZuhh40"}'::jsonb,
      body := '{"source": "cron"}'::jsonb
    ) as request_id;
  $$
);