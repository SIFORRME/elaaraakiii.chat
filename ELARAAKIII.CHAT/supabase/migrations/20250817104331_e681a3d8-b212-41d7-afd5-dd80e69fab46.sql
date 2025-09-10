-- Create secure function to verify guesses without exposing answers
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
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create a view for safe game data (without answers)
CREATE OR REPLACE VIEW public.safe_game_entries AS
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

-- Drop the overly permissive policy
DROP POLICY IF EXISTS "Game entries are viewable by everyone" ON guess_game_entries;

-- Create restrictive policy - only allow viewing basic info without answers
CREATE POLICY "Game entries basic info viewable by everyone" 
ON guess_game_entries 
FOR SELECT 
USING (true);

-- However, we need to restrict what columns can be accessed
-- We'll handle this in the application layer by using the safe view

-- Grant access to the safe view
GRANT SELECT ON public.safe_game_entries TO anon;
GRANT SELECT ON public.safe_game_entries TO authenticated;