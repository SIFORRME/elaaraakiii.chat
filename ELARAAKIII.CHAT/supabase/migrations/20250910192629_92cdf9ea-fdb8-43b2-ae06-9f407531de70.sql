-- Fix RLS policies for better data visibility

-- Update secret_messages policy to be more permissive
DROP POLICY IF EXISTS "Anyone can view secret messages" ON public.secret_messages;
CREATE POLICY "Enable read access for all users" 
ON public.secret_messages 
FOR SELECT 
USING (true);

-- Update messages policy to be more permissive for campus and room filtering
DROP POLICY IF EXISTS "Messages campus and room restricted" ON public.messages;
CREATE POLICY "Messages viewable by campus and room" 
ON public.messages 
FOR SELECT 
USING (
  (campus IS NOT NULL AND campus != '') 
  AND (room_id IS NOT NULL AND room_id != '')
);

-- Create more permissive policy for guess_game_entries
DROP POLICY IF EXISTS "Game entries viewable by everyone (answer hidden)" ON public.guess_game_entries;
CREATE POLICY "Game entries viewable by campus" 
ON public.guess_game_entries 
FOR SELECT 
USING (campus IS NOT NULL AND campus != '');

-- Update guess_game_attempts to be more permissive
DROP POLICY IF EXISTS "Game attempts viewable for specific entries" ON public.guess_game_attempts;
CREATE POLICY "Game attempts viewable by all" 
ON public.guess_game_attempts 
FOR SELECT 
USING (true);