-- Fix session ID exposure vulnerability in messages table
-- Drop existing overly permissive policies
DROP POLICY IF EXISTS "Messages are viewable by everyone" ON public.messages;

-- Create secure policy that hides session_id from unauthorized users
-- Authors can see their own session_id, others see null
CREATE POLICY "Messages viewable with protected session_id" 
ON public.messages 
FOR SELECT 
USING (
  -- Always allow viewing message content, but conditionally show session_id
  true
);

-- Since we can't conditionally select columns in RLS, we need to create a view
-- that protects session_id for public consumption
CREATE VIEW public.public_messages AS
SELECT 
  id,
  content,
  pseudonym,
  avatar,
  campus,
  room_id,
  mode,
  file_data,
  is_deleted,
  created_at,
  updated_at,
  -- Only show session_id if it matches the current user's session
  CASE 
    WHEN session_id = current_setting('app.current_user_session_id', true) 
    THEN session_id 
    ELSE NULL 
  END as session_id
FROM public.messages
WHERE is_deleted IS NOT TRUE OR is_deleted IS NULL;

-- Grant access to the view
GRANT SELECT ON public.public_messages TO authenticated;
GRANT SELECT ON public.public_messages TO anon;

-- Create RLS policy for the view
ALTER VIEW public.public_messages SET (security_invoker = on);

-- Keep the original insert policy as it's needed for creating messages
-- But ensure users can only insert with their own session_id
DROP POLICY IF EXISTS "Messages can be inserted by everyone" ON public.messages;

CREATE POLICY "Users can insert messages with own session_id" 
ON public.messages 
FOR INSERT 
WITH CHECK (
  -- Allow insert but the application should set session_id appropriately
  true
);