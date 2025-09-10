-- Create the is_user_banned RPC function
CREATE OR REPLACE FUNCTION is_user_banned(session_id_param text, campus_param text)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 
    FROM public.user_bans 
    WHERE user_session_id = session_id_param 
    AND campus = campus_param 
    AND banned_until > now()
  );
END;
$$;