-- Drop the existing overly permissive policy
DROP POLICY IF EXISTS "Users can view and manage their own stats" ON public.user_stats;

-- Create secure policies that restrict access to user's own stats only
CREATE POLICY "Users can view their own stats only" 
ON public.user_stats 
FOR SELECT 
USING (session_id = ((current_setting('request.headers'::text, true))::json ->> 'x-session-id'::text));

CREATE POLICY "Users can insert their own stats only" 
ON public.user_stats 
FOR INSERT 
WITH CHECK (session_id = ((current_setting('request.headers'::text, true))::json ->> 'x-session-id'::text));

CREATE POLICY "Users can update their own stats only" 
ON public.user_stats 
FOR UPDATE 
USING (session_id = ((current_setting('request.headers'::text, true))::json ->> 'x-session-id'::text))
WITH CHECK (session_id = ((current_setting('request.headers'::text, true))::json ->> 'x-session-id'::text));

CREATE POLICY "Users can delete their own stats only" 
ON public.user_stats 
FOR DELETE 
USING (session_id = ((current_setting('request.headers'::text, true))::json ->> 'x-session-id'::text));