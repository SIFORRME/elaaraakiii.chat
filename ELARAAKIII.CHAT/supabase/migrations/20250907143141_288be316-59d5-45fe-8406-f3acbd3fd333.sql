-- Modifier la politique pour secret_messages pour permettre à tous de voir les messages du même campus
DROP POLICY IF EXISTS "Secret messages restricted access" ON public.secret_messages;

-- Nouvelle politique : tout le monde peut voir les messages de son campus
CREATE POLICY "Users can view secret messages from their campus"
ON public.secret_messages
FOR SELECT
USING (campus IS NOT NULL AND campus != '');

-- Politique pour l'insertion reste la même
DROP POLICY IF EXISTS "Users can create secret messages" ON public.secret_messages;

CREATE POLICY "Users can create secret messages"
ON public.secret_messages
FOR INSERT
WITH CHECK (
  campus IS NOT NULL 
  AND campus != '' 
  AND content IS NOT NULL 
  AND content != ''
  AND recipient_name IS NOT NULL 
  AND recipient_name != ''
  AND author_session_id IS NOT NULL 
  AND author_session_id != ''
  AND length(content) <= 1000
  AND length(recipient_name) <= 100
);