import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Eye, Award, Users, Timer } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface GameEntry {
  id: string;
  description: string;
  answer: string;
  guesses: GameAttempt[];
  authorId: string;
  timestamp: Date;
  solved: boolean;
}

interface GameAttempt {
  guess: string;
  is_correct: boolean;
  created_at: string;
  player_session_id: string;
  entry_id?: string;
}


const GuessGame = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [gameEntries, setGameEntries] = useState<GameEntry[]>([]);
  const [newDescription, setNewDescription] = useState('');
  const [newAnswer, setNewAnswer] = useState('');
  const [currentGuess, setCurrentGuess] = useState('');
  const [selectedEntry, setSelectedEntry] = useState<string | null>(null);
  const [userXP, setUserXP] = useState(0);
  const [dailySubmissions, setDailySubmissions] = useState(0);
  const [view, setView] = useState<'list' | 'create' | 'play'>('list');
  const [sessionId] = useState(() => Math.random().toString(36).substring(2, 15));
  const [selectedCampus, setSelectedCampus] = useState<string>('');

  useEffect(() => {
    const campus = localStorage.getItem('selectedCampus');
    if (!campus) {
      navigate('/campus');
      return;
    }
    setSelectedCampus(campus);
  }, [navigate]);

  useEffect(() => {
    if (selectedCampus) {
      loadGameData();
      loadUserStats();
      
      // Écouter les nouvelles tentatives en temps réel
      const channel = supabase
        .channel('guess-attempts')
        .on(
          'postgres_changes',
          {
            event: 'INSERT',
            schema: 'public',
            table: 'guess_game_attempts'
          },
          (payload) => {
            const newAttempt = payload.new as GameAttempt;
            
            // Ajouter la tentative à l'entrée correspondante
            setGameEntries(prev => prev.map(entry => 
              entry.id === newAttempt.entry_id 
                ? { ...entry, guesses: [...entry.guesses, newAttempt] }
                : entry
            ));
          }
        )
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    }
  }, [selectedCampus]);

  const loadGameData = async () => {
    if (!selectedCampus) return;

    try {
      console.log('🎮 Debug - Loading game data for campus:', selectedCampus);
      
      const { data: entries, error } = await supabase
        .from('guess_game_entries')
        .select(`
          id,
          description,
          solved,
          created_at
        `)
        .eq('campus', selectedCampus)
        .eq('solved', false)
        .order('created_at', { ascending: false });

      console.log('🎮 Debug - Game entries récupérées:', entries);
      console.log('🎮 Debug - Erreur:', error);

      if (error) {
        console.error('Erreur chargement jeu:', error);
        toast({
          title: "Erreur",
          description: "Impossible de charger les mystères",
          variant: "destructive"
        });
        return;
      }

      const transformedEntries: GameEntry[] = (entries || [])
        .filter(entry => entry.id && entry.description && entry.created_at)
        .map(entry => ({
          id: entry.id!,
          description: entry.description!,
          answer: '', // Answer is not exposed to users
          guesses: [],
          authorId: 'anonymous',
          timestamp: new Date(entry.created_at!),
          solved: entry.solved || false
        }));

      // Charger les tentatives pour chaque entrée
      for (const entry of transformedEntries) {
        await loadAttemptsForEntry(entry.id);
      }

      setGameEntries(transformedEntries);
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const loadAttemptsForEntry = async (entryId: string) => {
    try {
      console.log('🎯 Debug - Loading attempts for entry:', entryId);
      
      const { data: attempts, error } = await supabase
        .from('guess_game_attempts')
        .select('*')
        .eq('entry_id', entryId)
        .order('created_at', { ascending: true });

      console.log('🎯 Debug - Attempts récupérées:', attempts);
      console.log('🎯 Debug - Erreur:', error);

      if (error) {
        console.error('Erreur chargement tentatives:', error);
        toast({
          title: "Erreur",
          description: "Impossible de charger les tentatives",
          variant: "destructive"
        });
        return;
      }

      const gameAttempts: GameAttempt[] = (attempts || []).map(attempt => ({
        guess: attempt.guess,
        is_correct: attempt.is_correct,
        created_at: attempt.created_at,
        player_session_id: attempt.player_session_id
      }));

      setGameEntries(prev => prev.map(entry => 
        entry.id === entryId 
          ? { ...entry, guesses: gameAttempts }
          : entry
      ));
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const loadUserStats = async () => {
    try {
      const { data: stats, error } = await supabase
        .from('user_stats')
        .select('*')
        .eq('session_id', sessionId)
        .eq('campus', selectedCampus)
        .maybeSingle();

      if (error && error.code !== 'PGRST116') {
        console.error('Erreur stats:', error);
        return;
      }

      if (stats) {
        setUserXP(stats.xp || 0);
        const today = new Date().toISOString().split('T')[0];
        if (stats.last_submission_date === today) {
          setDailySubmissions(stats.daily_submissions || 0);
        } else {
          setDailySubmissions(0);
        }
      }
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const saveUserStats = async (xpUpdate?: number, submissionUpdate?: boolean) => {
    try {
      const today = new Date().toISOString().split('T')[0];
      
      const { data: existing, error: fetchError } = await supabase
        .from('user_stats')
        .select('*')
        .eq('session_id', sessionId)
        .eq('campus', selectedCampus)
        .maybeSingle();

      const updates: Record<string, any> = {
        session_id: sessionId,
        campus: selectedCampus
      };

      if (xpUpdate !== undefined) {
        updates.xp = (existing?.xp || 0) + xpUpdate;
        setUserXP(updates.xp);
      }

      if (submissionUpdate) {
        if (existing?.last_submission_date === today) {
          updates.daily_submissions = (existing.daily_submissions || 0) + 1;
        } else {
          updates.daily_submissions = 1;
          updates.last_submission_date = today;
        }
        setDailySubmissions(updates.daily_submissions);
      }

      if (existing) {
        await supabase
          .from('user_stats')
          .update(updates)
          .eq('id', existing.id);
      } else {
        await supabase
          .from('user_stats')
          .insert({
            session_id: sessionId,
            campus: selectedCampus,
            xp: xpUpdate || 0,
            daily_submissions: submissionUpdate ? 1 : 0,
            last_submission_date: today
          });
      }
    } catch (error) {
      console.error('Erreur sauvegarde stats:', error);
    }
  };

  const submitDescription = async () => {
    if (!newDescription.trim() || !newAnswer.trim()) {
      toast({
        title: "Champs requis",
        description: "Veuillez remplir la description et la réponse",
        variant: "destructive"
      });
      return;
    }

    if (dailySubmissions >= 10) {
      toast({
        title: "Limite atteinte",
        description: "Vous ne pouvez soumettre que 10 descriptions par jour",
        variant: "destructive"
      });
      return;
    }

    // Validation basique pour éviter les références personnelles
    const personalReferences = ['je', 'mon', 'ma', 'mes', 'notre', 'nos'];
    const hasPersonalRef = personalReferences.some(ref => 
      newDescription.toLowerCase().includes(ref)
    );

    if (hasPersonalRef) {
      toast({
        title: "Description refusée",
        description: "Évitez les références personnelles pour rester anonyme",
        variant: "destructive"
      });
      return;
    }

    try {
      // Insérer dans Supabase
      const { data, error } = await supabase
        .from('guess_game_entries')
        .insert({
          description: newDescription,
          answer: newAnswer.toLowerCase(),
          author_session_id: sessionId,
          campus: selectedCampus
        })
        .select()
        .single();

      if (error) {
        toast({
          title: "Erreur",
          description: "Impossible de créer le mystère",
          variant: "destructive"
        });
        return;
      }

      // Mettre à jour les stats utilisateur
      await saveUserStats(undefined, true);

      setNewDescription('');
      setNewAnswer('');
      setView('list');

      // Recharger les données
      await loadGameData();

      toast({
        title: "Description ajoutée !",
        description: "Votre mystère a été partagé anonymement",
      });
    } catch (error) {
      console.error('Erreur création mystère:', error);
      toast({
        title: "Erreur",
        description: "Impossible de créer le mystère",
        variant: "destructive"
      });
    }
  };

  const submitGuess = async (entryId: string) => {
    if (!currentGuess.trim()) return;

    try {
      // Use secure function to verify guess and record attempt
      const { data, error } = await supabase.rpc('verify_guess_answer', {
        entry_id_param: entryId,
        player_guess: currentGuess,
        player_session_id: sessionId
      });

      if (error) {
        console.error('Erreur vérification:', error);
        toast({
          title: "Erreur",
          description: "Impossible de vérifier votre réponse",
          variant: "destructive"
        });
        return;
      }

      const result = data?.[0];
      if (!result) {
        console.error('Aucun résultat retourné');
        return;
      }

      // Si c'est correct, marquer comme résolu et donner de l'XP
      if (result.is_correct) {
        await supabase
          .from('guess_game_entries')
          .update({ solved: true })
          .eq('id', entryId);

        // Donner de l'XP au joueur
        await saveUserStats(10);

        toast({
          title: "Bien joué détective ! 👀",
          description: "Vous avez trouvé la bonne réponse (+10 XP)",
        });
      } else {
        toast({
          title: "Pas tout à fait...",
          description: "Réessayez ! La personne mystère vous attend",
          variant: "destructive"
        });
      }

      // Recharger les données
      await loadGameData();
      setCurrentGuess('');
    } catch (error) {
      console.error('Erreur soumission:', error);
      toast({
        title: "Erreur",
        description: "Impossible de soumettre votre réponse",
        variant: "destructive"
      });
    }
  };

  const unsolvedEntries = gameEntries.filter(entry => !entry.solved);
  const userLevel = Math.floor(userXP / 50) + 1;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      <div className="bg-black/20 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate('/hub')}
                className="text-white hover:bg-white/10"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Retour
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-white">Qui suis-je ?</h1>
                <p className="text-white/70 text-sm">Mystères anonymes</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-300">
                <Award className="w-3 h-3 mr-1" />
                Niveau {userLevel}
              </Badge>
              <Badge variant="secondary" className="bg-blue-500/20 text-blue-300">
                {userXP} XP
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Navigation */}
        <div className="flex gap-2 mb-6">
          <Button
            variant={view === 'list' ? 'default' : 'outline'}
            onClick={() => setView('list')}
            className="text-white border-white/20"
          >
            <Eye className="w-4 h-4 mr-2" />
            Mystères ({unsolvedEntries.length})
          </Button>
          <Button
            variant={view === 'create' ? 'default' : 'outline'}
            onClick={() => setView('create')}
            className="text-white border-white/20"
            disabled={dailySubmissions >= 10}
          >
            <Users className="w-4 h-4 mr-2" />
            Créer ({10 - dailySubmissions} restants)
          </Button>
        </div>

        {view === 'create' && (
          <Card className="bg-white/5 backdrop-blur-sm border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Créer un mystère</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-white/80 text-sm">
                  Décrivez une personnalité connue (sans dire son nom)
                </label>
                <Textarea
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="Ex: Cette actrice française a joué dans Amélie Poulain et a des yeux verts mystérieux..."
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                  maxLength={300}
                />
                <p className="text-xs text-white/50 mt-1">
                  {newDescription.length}/300 - Évitez les références personnelles
                </p>
              </div>
              
              <div>
                <label className="text-white/80 text-sm">Réponse</label>
                <Input
                  value={newAnswer}
                  onChange={(e) => setNewAnswer(e.target.value)}
                  placeholder="Ex: Audrey Tautou"
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                />
              </div>
              
              <Button onClick={submitDescription} className="w-full">
                Créer le mystère
              </Button>
            </CardContent>
          </Card>
        )}

        {view === 'list' && (
          <div className="space-y-4">
            {unsolvedEntries.length === 0 ? (
              <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                <CardContent className="text-center py-8">
                  <p className="text-white/70">Aucun mystère disponible pour le moment.</p>
                  <p className="text-white/50 text-sm">Soyez le premier à en créer un !</p>
                </CardContent>
              </Card>
            ) : (
              unsolvedEntries.map((entry) => (
                <Card key={entry.id} className="bg-white/5 backdrop-blur-sm border-white/10">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="text-2xl">🎭</div>
                      <div className="flex-1">
                        <p className="text-white mb-3">{entry.description}</p>
                        
                        <div className="flex gap-2">
                          <Input
                            value={selectedEntry === entry.id ? currentGuess : ''}
                            onChange={(e) => {
                              setSelectedEntry(entry.id);
                              setCurrentGuess(e.target.value);
                            }}
                            placeholder="Qui est-ce ?"
                            className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                            onKeyPress={(e) => {
                              if (e.key === 'Enter') {
                                submitGuess(entry.id);
                              }
                            }}
                          />
                          <Button
                            onClick={() => submitGuess(entry.id)}
                            disabled={!currentGuess.trim() || selectedEntry !== entry.id}
                          >
                            Deviner
                          </Button>
                        </div>

                        {/* Messages de tentatives comme une chatroom */}
                        {entry.guesses.length > 0 && (
                          <div className="mt-4 border-t border-white/10 pt-3">
                            <p className="text-white/60 text-sm mb-2">💬 Tentatives ({entry.guesses.length})</p>
                            <div className="space-y-2 max-h-40 overflow-y-auto">
                              {entry.guesses.map((attempt, index) => (
                                <div key={index} className="flex items-center gap-2 text-sm">
                                  <div className={`w-2 h-2 rounded-full ${
                                    attempt.is_correct ? 'bg-green-400' : 'bg-red-400'
                                  }`}></div>
                                  <span className="text-white/70">
                                    {attempt.player_session_id === sessionId ? 'Vous' : 'Joueur'}:
                                  </span>
                                  <span className={`${
                                    attempt.is_correct ? 'text-green-300 font-bold' : 'text-white/80'
                                  }`}>
                                    "{attempt.guess}"
                                  </span>
                                  <span className="text-white/50 text-xs ml-auto">
                                    {new Date(attempt.created_at).toLocaleTimeString('fr', { 
                                      hour: '2-digit', 
                                      minute: '2-digit' 
                                    })}
                                  </span>
                                  {attempt.is_correct && (
                                    <span className="text-green-300 text-xs">✓ CORRECT!</span>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default GuessGame;