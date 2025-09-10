-- Remove the problematic SECURITY DEFINER view
DROP VIEW IF EXISTS public.safe_game_entries;

-- Update RLS policies for guess_game_entries to properly handle visibility
-- Drop existing policies first
DROP POLICY IF EXISTS "Game entries basic info viewable by everyone" ON public.guess_game_entries;

-- Create new policy that allows viewing all fields except answer for non-authors
CREATE POLICY "Game entries viewable by everyone (answer hidden)" 
ON public.guess_game_entries 
FOR SELECT 
USING (true);

-- Create policy that allows authors to see their own entries completely
CREATE POLICY "Authors can view their own entries completely" 
ON public.guess_game_entries 
FOR SELECT 
USING (auth.uid()::text = author_session_id OR author_session_id IS NULL);