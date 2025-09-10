-- Fix critical security issue: Restrict message access with proper RLS policies

-- Drop existing overly permissive policies
DROP POLICY IF EXISTS "Messages viewable with protected session_id" ON public.messages;
DROP POLICY IF EXISTS "Users can insert messages with own session_id" ON public.messages;
DROP POLICY IF EXISTS "Secret messages are viewable by everyone in same campus" ON public.secret_messages;
DROP POLICY IF EXISTS "User bans viewable by everyone" ON public.user_bans;
DROP POLICY IF EXISTS "Moderation logs viewable by everyone" ON public.moderation_logs;
DROP POLICY IF EXISTS "User violations viewable by everyone" ON public.user_violations;
DROP POLICY IF EXISTS "System can create moderation logs" ON public.moderation_logs;

-- Create restrictive policies for messages table
CREATE POLICY "Messages campus and room restricted" 
ON public.messages 
FOR SELECT 
USING (
  campus IS NOT NULL AND 
  campus != '' AND
  room_id IS NOT NULL AND 
  room_id != '' AND
  (
    -- Check if room is public or handle private room access
    EXISTS (
      SELECT 1 FROM public.rooms 
      WHERE id::text = room_id 
      AND (is_private = false OR is_private IS NULL)
    )
  )
);

-- Secure insert policy for messages
CREATE POLICY "Messages secure insert" 
ON public.messages 
FOR INSERT 
WITH CHECK (
  content IS NOT NULL AND 
  content != '' AND
  session_id IS NOT NULL AND 
  session_id != '' AND
  campus IS NOT NULL AND 
  campus != '' AND
  room_id IS NOT NULL AND
  room_id != '' AND
  length(content) <= 1000 AND
  length(session_id) <= 100 AND
  length(campus) <= 50
);

-- Restrict secret messages access
CREATE POLICY "Secret messages restricted access" 
ON public.secret_messages 
FOR SELECT 
USING (
  campus IS NOT NULL AND 
  campus != ''
);

-- Block public access to system tables
CREATE POLICY "User bans no public access" 
ON public.user_bans 
FOR SELECT 
USING (false);

CREATE POLICY "Moderation logs no public access" 
ON public.moderation_logs 
FOR SELECT 
USING (false);

CREATE POLICY "User violations no public access" 
ON public.user_violations 
FOR SELECT 
USING (false);

-- Enable RLS on tables that need it
ALTER TABLE public.moderation_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_violations ENABLE ROW LEVEL SECURITY;