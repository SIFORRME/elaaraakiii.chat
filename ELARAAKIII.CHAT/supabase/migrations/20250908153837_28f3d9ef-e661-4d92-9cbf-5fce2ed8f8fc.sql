-- Activer le temps réel pour la table secret_messages
-- Configurer REPLICA IDENTITY pour capturer toutes les données lors des changements
ALTER TABLE public.secret_messages REPLICA IDENTITY FULL;

-- Ajouter la table à la publication supabase_realtime pour activer le temps réel
ALTER PUBLICATION supabase_realtime ADD TABLE public.secret_messages;