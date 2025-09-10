-- Supprimer l'ancienne politique restrictive et créer une nouvelle plus simple
DROP POLICY IF EXISTS "Users can view secret messages from their campus" ON secret_messages;

-- Créer une nouvelle politique plus permissive pour permettre à tous de voir les messages
CREATE POLICY "Anyone can view secret messages" 
ON secret_messages 
FOR SELECT 
USING (true);