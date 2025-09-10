-- Table pour stocker les logs de modération
CREATE TABLE public.moderation_logs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  original_message TEXT NOT NULL,
  user_session_id TEXT NOT NULL,
  campus TEXT NOT NULL,
  room_id TEXT,
  violation_type TEXT NOT NULL, -- 'insult', 'harassment', 'racism', 'threat', 'inappropriate'
  matched_words TEXT[], -- mots détectés
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Table pour tracker les violations par utilisateur
CREATE TABLE public.user_violations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_session_id TEXT NOT NULL,
  campus TEXT NOT NULL,
  violation_type TEXT NOT NULL,
  violation_count INTEGER DEFAULT 1,
  last_violation_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Table pour les mots interdits
CREATE TABLE public.banned_words (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  word TEXT NOT NULL UNIQUE,
  language TEXT NOT NULL, -- 'fr', 'en', 'ar'
  category TEXT NOT NULL, -- 'insult', 'harassment', 'racism', 'threat'
  severity INTEGER DEFAULT 1, -- 1-3 (1=léger, 3=sévère)
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Table pour les bannissements
CREATE TABLE public.user_bans (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_session_id TEXT NOT NULL,
  campus TEXT NOT NULL,
  ban_reason TEXT NOT NULL,
  banned_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  banned_until TIMESTAMP WITH TIME ZONE NOT NULL,
  is_active BOOLEAN DEFAULT true
);

-- Enable RLS
ALTER TABLE public.moderation_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_violations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.banned_words ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_bans ENABLE ROW LEVEL SECURITY;

-- RLS Policies pour moderation_logs
CREATE POLICY "Moderation logs viewable by everyone" 
ON public.moderation_logs 
FOR SELECT 
USING (true);

CREATE POLICY "System can create moderation logs" 
ON public.moderation_logs 
FOR INSERT 
WITH CHECK (true);

-- RLS Policies pour user_violations  
CREATE POLICY "User violations viewable by everyone" 
ON public.user_violations 
FOR SELECT 
USING (true);

CREATE POLICY "System can manage user violations" 
ON public.user_violations 
FOR ALL 
USING (true) 
WITH CHECK (true);

-- RLS Policies pour banned_words
CREATE POLICY "Banned words viewable by everyone" 
ON public.banned_words 
FOR SELECT 
USING (true);

CREATE POLICY "System can manage banned words" 
ON public.banned_words 
FOR ALL 
USING (true) 
WITH CHECK (true);

-- RLS Policies pour user_bans
CREATE POLICY "User bans viewable by everyone" 
ON public.user_bans 
FOR SELECT 
USING (true);

CREATE POLICY "System can manage user bans" 
ON public.user_bans 
FOR ALL 
USING (true) 
WITH CHECK (true);

-- Insérer quelques mots interdits de base
INSERT INTO public.banned_words (word, language, category, severity) VALUES
-- Français
('con', 'fr', 'insult', 2),
('connard', 'fr', 'insult', 3),
('salope', 'fr', 'insult', 3),
('pute', 'fr', 'insult', 3),
('bâtard', 'fr', 'insult', 2),
('merde', 'fr', 'insult', 1),
('putain', 'fr', 'insult', 1),
('fdp', 'fr', 'insult', 3),
('enculé', 'fr', 'insult', 3),
('sale', 'fr', 'harassment', 2),

-- Anglais
('fuck', 'en', 'insult', 2),
('shit', 'en', 'insult', 1),
('bitch', 'en', 'insult', 3),
('asshole', 'en', 'insult', 3),
('bastard', 'en', 'insult', 2),
('damn', 'en', 'insult', 1),
('stupid', 'en', 'insult', 1),
('idiot', 'en', 'insult', 1),
('hate', 'en', 'harassment', 2),
('kill', 'en', 'threat', 3),

-- Darija/Arabe
('7mar', 'ar', 'insult', 2),
('kelb', 'ar', 'insult', 2),
('9ahba', 'ar', 'insult', 3),
('khanzir', 'ar', 'insult', 3),
('7ayawan', 'ar', 'insult', 2),
('ghbi', 'ar', 'insult', 1),
('sa5if', 'ar', 'insult', 2),
('machakil', 'ar', 'harassment', 2);

-- Fonction pour vérifier si un utilisateur est banni
CREATE OR REPLACE FUNCTION public.is_user_banned(session_id_param TEXT, campus_param TEXT)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.user_bans 
    WHERE user_session_id = session_id_param 
    AND campus = campus_param 
    AND is_active = true 
    AND banned_until > now()
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE SET search_path = public;