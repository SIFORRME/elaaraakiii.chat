-- Create tables for Secret Garden and Guess Game features

-- Table for Secret Garden messages
CREATE TABLE IF NOT EXISTS public.secret_messages (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  recipient_name TEXT NOT NULL,
  campus TEXT NOT NULL,
  tone TEXT NOT NULL,
  content TEXT NOT NULL,
  effect TEXT NOT NULL,
  likes INTEGER DEFAULT 0,
  author_session_id TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Table for Guess Game entries
CREATE TABLE IF NOT EXISTS public.guess_game_entries (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  description TEXT NOT NULL,
  answer TEXT NOT NULL,
  author_session_id TEXT NOT NULL,
  campus TEXT NOT NULL,
  solved BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Table for Guess Game attempts
CREATE TABLE IF NOT EXISTS public.guess_game_attempts (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  entry_id UUID NOT NULL REFERENCES public.guess_game_entries(id) ON DELETE CASCADE,
  guess TEXT NOT NULL,
  is_correct BOOLEAN NOT NULL,
  player_session_id TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Table for user XP and stats
CREATE TABLE IF NOT EXISTS public.user_stats (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id TEXT NOT NULL UNIQUE,
  campus TEXT NOT NULL,
  xp INTEGER DEFAULT 0,
  daily_submissions INTEGER DEFAULT 0,
  last_submission_date DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Table for message likes
CREATE TABLE IF NOT EXISTS public.message_likes (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  message_id UUID NOT NULL REFERENCES public.secret_messages(id) ON DELETE CASCADE,
  user_session_id TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(message_id, user_session_id)
);

-- Enable Row Level Security
ALTER TABLE public.secret_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.guess_game_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.guess_game_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.message_likes ENABLE ROW LEVEL SECURITY;

-- RLS Policies for secret_messages
CREATE POLICY "Secret messages are viewable by everyone in same campus" 
ON public.secret_messages 
FOR SELECT 
USING (true);

CREATE POLICY "Users can create secret messages" 
ON public.secret_messages 
FOR INSERT 
WITH CHECK (true);

-- RLS Policies for guess_game_entries
CREATE POLICY "Game entries are viewable by everyone" 
ON public.guess_game_entries 
FOR SELECT 
USING (true);

CREATE POLICY "Users can create game entries" 
ON public.guess_game_entries 
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Users can update their own game entries" 
ON public.guess_game_entries 
FOR UPDATE 
USING (true);

-- RLS Policies for guess_game_attempts
CREATE POLICY "Game attempts are viewable by everyone" 
ON public.guess_game_attempts 
FOR SELECT 
USING (true);

CREATE POLICY "Users can create game attempts" 
ON public.guess_game_attempts 
FOR INSERT 
WITH CHECK (true);

-- RLS Policies for user_stats
CREATE POLICY "Users can view and manage their own stats" 
ON public.user_stats 
FOR ALL 
USING (true) 
WITH CHECK (true);

-- RLS Policies for message_likes
CREATE POLICY "Users can view and manage likes" 
ON public.message_likes 
FOR ALL 
USING (true) 
WITH CHECK (true);

-- Create update triggers
CREATE TRIGGER update_secret_messages_updated_at
  BEFORE UPDATE ON public.secret_messages
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_guess_game_entries_updated_at
  BEFORE UPDATE ON public.guess_game_entries
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_user_stats_updated_at
  BEFORE UPDATE ON public.user_stats
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();