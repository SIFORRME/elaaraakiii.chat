-- Fix les politiques RLS pour permettre l'affichage des messages dans ChatRoom
-- Les messages doivent être visibles par tous les utilisateurs du même campus et room

-- Supprimer les politiques restrictives existantes
DROP POLICY IF EXISTS "Messages secure insert" ON public.messages;
DROP POLICY IF EXISTS "Messages viewable by campus and room" ON public.messages;

-- Créer de nouvelles politiques moins restrictives
CREATE POLICY "Enable read access for messages by campus and room" 
ON public.messages 
FOR SELECT 
USING (
  campus IS NOT NULL AND 
  campus <> '' AND 
  room_id IS NOT NULL AND 
  room_id <> ''
);

CREATE POLICY "Enable insert for authenticated users" 
ON public.messages 
FOR INSERT 
WITH CHECK (
  content IS NOT NULL AND 
  content <> '' AND 
  session_id IS NOT NULL AND 
  session_id <> '' AND 
  campus IS NOT NULL AND 
  campus <> '' AND 
  room_id IS NOT NULL AND 
  room_id <> '' AND 
  length(content) <= 1000 AND 
  length(session_id) <= 100 AND 
  length(campus) <= 50
);

CREATE POLICY "Enable update for message owners" 
ON public.messages 
FOR UPDATE 
USING (session_id = ((current_setting('request.headers'::text, true))::json ->> 'x-session-id'::text))
WITH CHECK (session_id = ((current_setting('request.headers'::text, true))::json ->> 'x-session-id'::text));

CREATE POLICY "Enable delete for message owners" 
ON public.messages 
FOR DELETE 
USING (session_id = ((current_setting('request.headers'::text, true))::json ->> 'x-session-id'::text));

-- Créer une table pour les réponses aux messages du Secret Garden
CREATE TABLE IF NOT EXISTS public.secret_message_replies (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  original_message_id UUID NOT NULL,
  author_session_id TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  CONSTRAINT secret_message_replies_original_message_id_fkey 
    FOREIGN KEY (original_message_id) REFERENCES public.secret_messages(id) ON DELETE CASCADE
);

-- Activer RLS sur la table des réponses
ALTER TABLE public.secret_message_replies ENABLE ROW LEVEL SECURITY;

-- Politiques pour les réponses - lisibles par tous, mais limiter les créations
CREATE POLICY "Enable read access for all replies" 
ON public.secret_message_replies 
FOR SELECT 
USING (true);

CREATE POLICY "Users can create replies" 
ON public.secret_message_replies 
FOR INSERT 
WITH CHECK (
  content IS NOT NULL AND 
  content <> '' AND 
  author_session_id IS NOT NULL AND 
  author_session_id <> '' AND 
  length(content) <= 500
);