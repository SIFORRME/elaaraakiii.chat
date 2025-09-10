import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface ModerationRequest {
  message: string;
  userSessionId: string;
  campus: string;
  roomId?: string;
  messageType: 'chat' | 'secret'; // Type de message
}

interface ModerationResult {
  isApproved: boolean;
  moderatedMessage?: string;
  violationType?: string;
  matchedWords?: string[];
  shouldBanUser?: boolean;
  banDuration?: number;
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    const { message, userSessionId, campus, roomId, messageType }: ModerationRequest = await req.json();

    console.log('Moderating message:', { message, userSessionId, campus, roomId, messageType });

    // 1. Vérifier si l'utilisateur est déjà banni
    const { data: isBanned, error: banError } = await supabase.rpc('is_user_banned', {
      session_id_param: userSessionId,
      campus_param: campus
    });

    if (banError) {
      console.error('Error checking user ban status:', banError);
      // En cas d'erreur, continuer avec la modération
    }

    if (isBanned) {
      return new Response(JSON.stringify({
        isApproved: false,
        moderatedMessage: "🚫 Vous êtes temporairement suspendu du chat.",
        violationType: 'banned_user'
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    // 2. Récupérer la liste des mots interdits
    const { data: bannedWords, error: wordsError } = await supabase
      .from('banned_words')
      .select('word, category, severity');

    if (wordsError) {
      console.error('Error fetching banned words:', wordsError);
      // En cas d'erreur, laisser passer le message
      return new Response(JSON.stringify({
        isApproved: true
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    // 3. Analyser le message
    const messageText = message.toLowerCase().trim();
    const matchedWords: string[] = [];
    let maxSeverity = 0;
    let violationType = '';

    // Vérifier chaque mot interdit
    for (const bannedWord of bannedWords || []) {
      // Recherche du mot entier ou comme partie d'un mot (pour les variations)
      const wordPattern = new RegExp(`\\b${bannedWord.word.toLowerCase()}\\b|${bannedWord.word.toLowerCase()}`, 'gi');
      if (wordPattern.test(messageText)) {
        matchedWords.push(bannedWord.word);
        if (bannedWord.severity > maxSeverity) {
          maxSeverity = bannedWord.severity;
          violationType = bannedWord.category;
        }
      }
    }

    // 4. Détections supplémentaires pour des patterns plus complexes
    const additionalChecks = [
      { pattern: /\b(tu vas mourir|je vais te tuer|crève|suicide|mort)\b/i, type: 'threat', severity: 3 },
      { pattern: /\b(sale|dégueulasse|répugnant|horrible)\s+(noir|arabe|juif|blanc|musulman|chrétien)/i, type: 'racism', severity: 3 },
      { pattern: /\b(harcèle|harceler|embête|embêter|faire du mal)\b/i, type: 'harassment', severity: 2 },
      { pattern: /\b(ta mère|tes parents|ta famille).*\b(mort|crève|sale)/i, type: 'insult', severity: 3 },
      { pattern: /(.)\1{4,}/g, type: 'spam', severity: 1 }, // Répétition de caractères (spam)
    ];

    for (const check of additionalChecks) {
      if (check.pattern.test(messageText)) {
        matchedWords.push('pattern_detected');
        if (check.severity > maxSeverity) {
          maxSeverity = check.severity;
          violationType = check.type;
        }
      }
    }

    // 5. Décision de modération
    const isApproved = matchedWords.length === 0;
    let moderationResult: ModerationResult = { isApproved };

    if (!isApproved) {
      // Message non approuvé, créer un log de modération
      const { error: logError } = await supabase
        .from('moderation_logs')
        .insert({
          original_message: message,
          user_session_id: userSessionId,
          campus: campus,
          room_id: roomId,
          violation_type: violationType,
          matched_words: matchedWords
        });

      if (logError) {
        console.error('Error logging moderation:', logError);
      }

      // 6. Gérer les violations de l'utilisateur
      await manageUserViolations(supabase, userSessionId, campus, violationType);

      // 7. Vérifier si l'utilisateur doit être banni
      const shouldBan = await checkForBan(supabase, userSessionId, campus);

      moderationResult = {
        isApproved: false,
        moderatedMessage: "🚫 Ce message a été supprimé par la modération automatique.",
        violationType,
        matchedWords,
        shouldBanUser: shouldBan.shouldBan,
        banDuration: shouldBan.banDuration
      };

      // Bannir l'utilisateur si nécessaire
      if (shouldBan.shouldBan) {
        await banUser(supabase, userSessionId, campus, shouldBan.banDuration);
      }
    }

    return new Response(JSON.stringify(moderationResult), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error('Error in moderate-message function:', error);
    
    // En cas d'erreur, laisser passer le message pour éviter de bloquer complètement le chat
    return new Response(JSON.stringify({
      isApproved: true,
      error: 'Moderation service temporarily unavailable'
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

// Fonction pour gérer les violations d'un utilisateur
async function manageUserViolations(supabase: any, userSessionId: string, campus: string, violationType: string) {
  try {
    // Vérifier s'il y a déjà des violations pour cet utilisateur
    const { data: existingViolation } = await supabase
      .from('user_violations')
      .select('*')
      .eq('user_session_id', userSessionId)
      .eq('campus', campus)
      .eq('violation_type', violationType)
      .gte('last_violation_at', new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()) // Dernières 24h
      .single();

    if (existingViolation) {
      // Mettre à jour le nombre de violations
      await supabase
        .from('user_violations')
        .update({
          violation_count: existingViolation.violation_count + 1,
          last_violation_at: new Date().toISOString()
        })
        .eq('id', existingViolation.id);
    } else {
      // Créer une nouvelle entrée de violation
      await supabase
        .from('user_violations')
        .insert({
          user_session_id: userSessionId,
          campus: campus,
          violation_type: violationType,
          violation_count: 1
        });
    }
  } catch (error) {
    console.error('Error managing user violations:', error);
  }
}

// Fonction pour vérifier si un utilisateur doit être banni
async function checkForBan(supabase: any, userSessionId: string, campus: string) {
  try {
    // Compter les violations dans les dernières 24h
    const { data: violations } = await supabase
      .from('user_violations')
      .select('violation_count')
      .eq('user_session_id', userSessionId)
      .eq('campus', campus)
      .gte('last_violation_at', new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString());

    const totalViolations = violations?.reduce((sum, v) => sum + v.violation_count, 0) || 0;

    if (totalViolations >= 3) {
      return { shouldBan: true, banDuration: 24 }; // 24 heures
    }

    return { shouldBan: false, banDuration: 0 };
  } catch (error) {
    console.error('Error checking for ban:', error);
    return { shouldBan: false, banDuration: 0 };
  }
}

// Fonction pour bannir un utilisateur
async function banUser(supabase: any, userSessionId: string, campus: string, banDurationHours: number) {
  try {
    const bannedUntil = new Date(Date.now() + banDurationHours * 60 * 60 * 1000);
    
    await supabase
      .from('user_bans')
      .insert({
        user_session_id: userSessionId,
        campus: campus,
        ban_reason: `Violations répétées de cyberharcèlement (${banDurationHours}h)`,
        banned_until: bannedUntil.toISOString()
      });

    console.log(`User ${userSessionId} banned until ${bannedUntil}`);
  } catch (error) {
    console.error('Error banning user:', error);
  }
}