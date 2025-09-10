import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Heart, Mail } from "lucide-react";
import { WriteMessageForm } from "@/components/WriteMessageForm";
import { MessageCard } from "@/components/MessageCard";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface SecretMessage {
  id: string;
  recipientName: string;
  campus: string;
  tone: string;
  content: string;
  effect: string;
  timestamp: number;
  likes: number;
  isLiked: boolean;
  hasReplied: boolean;
}

const SecretGarden = () => {
  const navigate = useNavigate();
  const [selectedCampus, setSelectedCampus] = useState<string>('');
  const [showWriteForm, setShowWriteForm] = useState(false);
  const [messages, setMessages] = useState<SecretMessage[]>([]);
  const [stats, setStats] = useState({ heartsToday: 0, messagesWeek: 0 });
  const [sessionId] = useState(() => Math.random().toString(36).substring(2, 15));
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const campus = localStorage.getItem('selectedCampus');
    if (!campus) {
      navigate('/campus');
      return;
    }
    setSelectedCampus(campus);
    loadMessages();
  }, [navigate]);

  useEffect(() => {
    if (selectedCampus) {
      loadMessages();
    }
  }, [selectedCampus]);

  // Abonnement temps réel pour les nouveaux messages
  useEffect(() => {
    if (!selectedCampus) return;

    const channel = supabase
      .channel('secret-messages-realtime')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'secret_messages',
          filter: selectedCampus !== 'all' ? `campus=eq.${selectedCampus}` : undefined
        },
        (payload) => {
          console.log('🌸 Nouveau message en temps réel:', payload);
          const newMessage = payload.new;
          
          // Transformer le nouveau message pour l'interface
          const transformedMessage: SecretMessage = {
            id: newMessage.id,
            recipientName: newMessage.recipient_name,
            campus: newMessage.campus,
            tone: newMessage.tone,
            content: newMessage.content,
            effect: newMessage.effect,
            timestamp: new Date(newMessage.created_at).getTime(),
            likes: newMessage.likes || 0,
            isLiked: false,
            hasReplied: false
          };

          // Ajouter le nouveau message en temps réel
          setMessages(prev => [transformedMessage, ...prev]);
          
          // Mettre à jour les stats
          setStats(prev => ({
            ...prev,
            heartsToday: prev.heartsToday + 1,
            messagesWeek: prev.messagesWeek + 1
          }));

          // Scroll automatique vers le bas
          setTimeout(() => {
            messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
          }, 100);
        }
      )
      .subscribe();

    return () => {
      console.log('🌸 Nettoyage abonnement temps réel');
      supabase.removeChannel(channel);
    };
  }, [selectedCampus]);

  const loadMessages = async () => {
    if (!selectedCampus) return;

    try {
      console.log('🌸 Debug - Campus sélectionné:', selectedCampus);
      
      // Charger les messages du Jardin Secret
      let query = supabase
        .from('secret_messages')
        .select(`
          id,
          recipient_name,
          campus,
          tone,
          content,
          effect,
          likes,
          created_at
        `);
      
      // Si le campus sélectionné est "all", on charge tous les messages
      // Sinon on filtre par campus spécifique
      if (selectedCampus !== 'all') {
        query = query.eq('campus', selectedCampus);
      }
      
      const { data: secretMessages, error } = await query.order('created_at', { ascending: false });
      
      console.log('🌸 Debug - Messages récupérés:', secretMessages);
      console.log('🌸 Debug - Erreur:', error);

      if (error) {
        console.error('Erreur chargement messages:', error);
        toast.error("Impossible de charger les messages");
        return;
      }

      // Charger les likes de l'utilisateur
      const { data: userLikes, error: likesError } = await supabase
        .from('message_likes')
        .select('message_id')
        .eq('user_session_id', sessionId);

      if (likesError) {
        console.error('Erreur chargement likes:', likesError);
      }

      const likedMessageIds = new Set(userLikes?.map(like => like.message_id) || []);

      // Charger les réponses pour chaque message
      const { data: replies, error: repliesError } = await supabase
        .from('secret_message_replies')
        .select('*')
        .order('created_at', { ascending: true });

      if (repliesError) {
        console.error('Erreur chargement réponses:', repliesError);
      }

      // Grouper les réponses par message original
      const repliesByMessage = (replies || []).reduce((acc, reply) => {
        if (!acc[reply.original_message_id]) {
          acc[reply.original_message_id] = [];
        }
        acc[reply.original_message_id].push(reply);
        return acc;
      }, {} as Record<string, any[]>);

      // Vérifier si l'utilisateur a déjà répondu
      const userRepliedMessages = new Set(
        (replies || [])
          .filter(reply => reply.author_session_id === sessionId)
          .map(reply => reply.original_message_id)
      );

      // Transformer les données pour correspondre à l'interface
      const transformedMessages: SecretMessage[] = (secretMessages || []).map(msg => ({
        id: msg.id,
        recipientName: msg.recipient_name,
        campus: msg.campus,
        tone: msg.tone,
        content: msg.content,
        effect: msg.effect,
        timestamp: new Date(msg.created_at).getTime(),
        likes: msg.likes || 0,
        isLiked: likedMessageIds.has(msg.id),
        hasReplied: userRepliedMessages.has(msg.id),
        replies: repliesByMessage[msg.id] || []
      }));

      setMessages(transformedMessages);

      // Charger les statistiques
      if (secretMessages) {
        const today = new Date().toDateString();
        const thisWeek = new Date();
        thisWeek.setDate(thisWeek.getDate() - 7);

        const heartsToday = secretMessages.filter(msg => 
          new Date(msg.created_at).toDateString() === today
        ).length;

        const messagesWeek = secretMessages.filter(msg => 
          new Date(msg.created_at) > thisWeek
        ).length;

        setStats({ heartsToday, messagesWeek });
      }
    } catch (error) {
      console.error('Erreur chargement:', error);
    }
  };

  const getCampusName = (campusId: string) => {
    const campusMap = {
      'nakhil': 'El Nakhil',
      'issil': 'Issil', 
      'anglo': 'Anglo',
      'izdihar': 'El Izdihar',
      'all': 'Tous les campus'
    };
    return campusMap[campusId as keyof typeof campusMap] || campusId;
  };

  const handleMessageSent = async (newMessage: Omit<SecretMessage, 'id' | 'timestamp' | 'likes' | 'isLiked' | 'hasReplied'>) => {
    try {
      const { data, error } = await supabase
        .from('secret_messages')
        .insert({
          recipient_name: newMessage.recipientName,
          campus: newMessage.campus,
          tone: newMessage.tone,
          content: newMessage.content,
          effect: newMessage.effect,
          author_session_id: sessionId
        })
        .select()
        .single();

      if (error) {
        console.error('Erreur insertion message:', error);
        toast.error("Impossible d'envoyer le message");
        return;
      }

      console.log('🌸 Message inséré avec succès:', data);

      // Mise à jour immédiate de l'état local (optimistic update)
      const optimisticMessage: SecretMessage = {
        id: data.id,
        recipientName: data.recipient_name,
        campus: data.campus,
        tone: data.tone,
        content: data.content,
        effect: data.effect,
        timestamp: new Date(data.created_at).getTime(),
        likes: data.likes || 0,
        isLiked: false,
        hasReplied: false
      };

      // Ajouter le message immédiatement à l'état si ce n'est pas déjà fait par le temps réel
      setMessages(prev => {
        // Vérifier si le message n'est pas déjà présent (éviter les doublons)
        const exists = prev.some(msg => msg.id === optimisticMessage.id);
        if (exists) return prev;
        return [optimisticMessage, ...prev];
      });

      setShowWriteForm(false);
      toast.success("Message envoyé ! 💌");

      // Scroll automatique vers le bas
      setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);

    } catch (error) {
      console.error('Erreur envoi message:', error);
      toast.error("Impossible d'envoyer le message");
    }
  };

  const handleLike = async (messageId: string) => {
    const message = messages.find(m => m.id === messageId);
    if (!message) return;

    try {
      if (message.isLiked) {
        // Retirer le like
        await supabase
          .from('message_likes')
          .delete()
          .eq('message_id', messageId)
          .eq('user_session_id', sessionId);

        await supabase
          .from('secret_messages')
          .update({ likes: Math.max(0, message.likes - 1) })
          .eq('id', messageId);
      } else {
        // Ajouter le like
        await supabase
          .from('message_likes')
          .insert({
            message_id: messageId,
            user_session_id: sessionId
          });

        await supabase
          .from('secret_messages')
          .update({ likes: message.likes + 1 })
          .eq('id', messageId);
      }

      // Recharger les messages pour refléter les changements
      await loadMessages();
    } catch (error) {
      console.error('Erreur like:', error);
      toast.error("Impossible de gérer le like");
    }
  };

  const handleReply = async (messageId: string, replyContent: string) => {
    try {
      console.log('🌸 Envoi réponse pour message:', messageId);
      
      await supabase
        .from('secret_message_replies')
        .insert({
          original_message_id: messageId,
          author_session_id: sessionId,
          content: replyContent.trim()
        });

      console.log('✅ Réponse envoyée avec succès');
      
      // Recharger les messages pour afficher la nouvelle réponse
      await loadMessages();
      
    } catch (error) {
      console.error('❌ Erreur envoi réponse:', error);
      throw error;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-garden-rose via-garden-lavender to-garden-sky relative overflow-hidden">
      {/* Animated petals */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute text-pink-300 text-lg petals-animation"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${8 + Math.random() * 4}s`
            }}
          >
            🌸
          </div>
        ))}
      </div>

      {/* Floating butterflies */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="absolute text-purple-300 text-2xl butterfly-animation"
            style={{
              left: `${20 + Math.random() * 60}%`,
              top: `${20 + Math.random() * 60}%`,
              animationDelay: `${Math.random() * 4}s`
            }}
          >
            🦋
          </div>
        ))}
      </div>

      {/* Header */}
      <div className="relative z-10 bg-white/80 backdrop-blur-sm shadow-sm border-b border-pink-200">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate('/hub')}
                className="text-gray-600 hover:text-pink-600"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Retour
              </Button>
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center">
                  <span className="text-xl">💌</span>
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                    Jardin Secret
                  </h1>
                  <p className="text-sm text-gray-600">
                    {getCampusName(selectedCampus)} • Expressions anonymes
                  </p>
                </div>
              </div>
            </div>

            <Button 
              onClick={() => setShowWriteForm(true)}
              className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white shadow-lg"
            >
              <Mail className="w-4 h-4 mr-2" />
              Envoyer une déclaration
            </Button>
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 py-8">
        {/* Stats */}
        <div className="flex justify-center gap-8 mb-8">
          <Card className="bg-white/70 backdrop-blur-sm border-pink-200">
            <CardContent className="flex items-center gap-3 p-4">
              <Heart className="w-6 h-6 text-pink-500 heart-pulse" />
              <div>
                <p className="text-2xl font-bold text-pink-600">{stats.heartsToday}</p>
                <p className="text-sm text-gray-600">cœurs envoyés aujourd'hui</p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white/70 backdrop-blur-sm border-purple-200">
            <CardContent className="flex items-center gap-3 p-4">
              <Mail className="w-6 h-6 text-purple-500" />
              <div>
                <p className="text-2xl font-bold text-purple-600">{stats.messagesWeek}</p>
                <p className="text-sm text-gray-600">déclarations cette semaine</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Messages for current user */}
        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              Messages reçus 💕
            </h2>
            <p className="text-gray-600 text-sm">
              Les doux mots qui vous sont destinés...
            </p>
          </div>

          {messages.length === 0 ? (
            <Card className="bg-white/70 backdrop-blur-sm border-pink-200">
              <CardContent className="text-center py-12">
                <div className="text-6xl mb-4">🌸</div>
                <h3 className="text-lg font-medium text-gray-800 mb-2">
                  Votre jardin est encore vide
                </h3>
                <p className="text-gray-600">
                  Peut-être que quelqu'un vous prépare une belle surprise...
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {messages.map((message) => (
                <MessageCard
                  key={message.id}
                  message={message}
                  onLike={handleLike}
                  onReply={handleReply}
                  onReplySuccess={loadMessages}
                />
              ))}
              {/* Référence pour le scroll automatique */}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Rules */}
        <Card className="mt-12 bg-white/70 backdrop-blur-sm border-pink-200">
          <CardHeader>
            <CardTitle className="text-center text-lg text-gray-800">
              🌸 Règles du Jardin Secret 🌸
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-gray-700 space-y-2">
            <p>• Seuls les messages positifs, bienveillants ou romantiques sont autorisés</p>
            <p>• Vous restez totalement anonyme, votre identité ne sera jamais révélée</p>
            <p>• Maximum 2 messages par jour pour préserver la magie</p>
            <p>• Vous pouvez signaler un message inapproprié</p>
            <p>• Les messages sont supprimés automatiquement après 7 jours</p>
          </CardContent>
        </Card>
      </div>

      {/* Write message form */}
      {showWriteForm && (
        <WriteMessageForm
          campus={selectedCampus}
          onClose={() => setShowWriteForm(false)}
          onMessageSent={handleMessageSent}
        />
      )}
    </div>
  );
};

export default SecretGarden;