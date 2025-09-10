-- Fix security issues from the previous migration

-- Drop the previous view and recreate it without SECURITY DEFINER
DROP VIEW IF EXISTS public.safe_game_entries;

-- Create a regular view (not security definer) for safe game data
CREATE VIEW public.safe_game_entries AS
SELECT 
  id,
  description,
  campus,
  solved,
  created_at,
  updated_at,
  author_session_id,
  -- Only show answer if the game is solved
  CASE 
    WHEN solved = true THEN answer 
    ELSE NULL 
  END as answer
FROM guess_game_entries;

-- Fix the function by adding proper search_path
CREATE OR REPLACE FUNCTION public.verify_guess_answer(
  entry_id_param uuid,
  player_guess text,
  player_session_id text
)
RETURNS TABLE(
  is_correct boolean,
  should_mark_solved boolean
) AS $$
DECLARE
  correct_answer text;
  guess_is_correct boolean;
BEGIN
  -- Get the correct answer securely
  SELECT answer INTO correct_answer 
  FROM guess_game_entries 
  WHERE id = entry_id_param;
  
  -- Check if guess is correct (case insensitive)
  guess_is_correct := LOWER(TRIM(player_guess)) = LOWER(TRIM(correct_answer));
  
  -- Insert the attempt record
  INSERT INTO guess_game_attempts (
    entry_id,
    player_session_id,
    guess,
    is_correct
  ) VALUES (
    entry_id_param,
    player_session_id,
    player_guess,
    guess_is_correct
  );
  
  -- Return results
  RETURN QUERY SELECT 
    guess_is_correct as is_correct,
    guess_is_correct as should_mark_solved;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Re-grant access to the safe view
GRANT SELECT ON public.safe_game_entries TO anon;
GRANT SELECT ON public.safe_game_entries TO authenticated;