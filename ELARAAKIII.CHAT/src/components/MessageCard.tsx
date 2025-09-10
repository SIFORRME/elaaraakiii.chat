import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, MessageCircle, Flag, Clock } from "lucide-react";
import { toast } from "sonner";
import { ReplyCard } from "./ReplyCard";

interface Reply {
  id: string;
  content: string;
  created_at: string;
  author_session_id: string;
}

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
  replies?: Reply[];
}

interface MessageCardProps {
  message: SecretMessage;
  onLike: (messageId: string) => void;
  onReply: (messageId: string, replyContent: string) => void;
  onReplySuccess?: () => void;
}

export const MessageCard = ({ message, onLike, onReply, onReplySuccess }: MessageCardProps) => {
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [replyContent, setReplyContent] = useState('');
  const [isReplying, setIsReplying] = useState(false);

  const getToneColor = (tone: string) => {
    const colors = {
      'romantique': 'from-pink-500 to-rose-500',
      'humoristique': 'from-yellow-500 to-orange-500',
      'timide': 'from-purple-500 to-indigo-500',
      'poetique': 'from-blue-500 to-cyan-500'
    };
    return colors[tone as keyof typeof colors] || 'from-gray-500 to-gray-600';
  };

  const getToneEmoji = (tone: string) => {
    const emojis = {
      'romantique': '💘',
      'humoristique': '😂',
      'timide': '🤫',
      'poetique': '🎭'
    };
    return emojis[tone as keyof typeof emojis] || '💌';
  };

  const getEffectIcon = (effect: string) => {
    const icons = {
      'envelope': '✉️',
      'flower': '🌸',
      'butterfly': '🦋'
    };
    return icons[effect as keyof typeof icons] || '✨';
  };

  const formatTime = (timestamp: number) => {
    const now = Date.now();
    const diff = now - timestamp;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    
    if (hours < 1) return 'Il y a quelques instants';
    if (hours < 24) return `Il y a ${hours}h`;
    const days = Math.floor(hours / 24);
    return `Il y a ${days}j`;
  };

  const handleReply = async () => {
    if (!replyContent.trim()) {
      toast.error("Veuillez écrire une réponse");
      return;
    }

    setIsReplying(true);
    
    try {
      await onReply(message.id, replyContent);
      toast.success("Votre réponse a été envoyée anonymement 💕");
      setShowReplyForm(false);
      setReplyContent('');
      onReplySuccess?.();
    } catch (error) {
      console.error('Erreur envoi réponse:', error);
      toast.error("Impossible d'envoyer la réponse");
    } finally {
      setIsReplying(false);
    }
  };

  const handleReport = () => {
    toast.success("Message signalé. Merci de nous aider à maintenir un environnement bienveillant.");
  };

  return (
    <Card className="bg-white/80 backdrop-blur-sm border-pink-200 overflow-hidden envelope-animation">
      {/* Header with effect and tone */}
      <div className={`h-2 bg-gradient-to-r ${getToneColor(message.tone)}`}></div>
      
      <CardContent className="p-6">
        {/* Message header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{getEffectIcon(message.effect)}</span>
            <div>
              <p className="font-medium text-gray-800">
                Pour {message.recipientName}
              </p>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span>{getToneEmoji(message.tone)} {message.tone}</span>
                <Clock className="w-3 h-3" />
                <span>{formatTime(message.timestamp)}</span>
              </div>
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={handleReport}
            className="text-gray-400 hover:text-red-500"
          >
            <Flag className="w-4 h-4" />
          </Button>
        </div>

        {/* Message content */}
        <div className="mb-4">
          <p className="text-gray-800 leading-relaxed italic">
            "{message.content}"
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onLike(message.id)}
              className={`flex items-center gap-1 ${
                message.isLiked 
                  ? 'text-pink-600 hover:text-pink-700' 
                  : 'text-gray-500 hover:text-pink-600'
              }`}
            >
              <Heart 
                className={`w-4 h-4 ${message.isLiked ? 'fill-current heart-pulse' : ''}`} 
              />
              <span>{message.likes}</span>
            </Button>

            {!message.hasReplied && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowReplyForm(!showReplyForm)}
                className="flex items-center gap-1 text-gray-500 hover:text-purple-600"
              >
                <MessageCircle className="w-4 h-4" />
                Répondre
              </Button>
            )}
          </div>

          <div className="text-xs text-gray-400">
            Un cœur anonyme 💕
          </div>
        </div>

        {/* Reply form */}
        {showReplyForm && (
          <div className="mt-4 p-4 bg-purple-50 rounded-lg border border-purple-200">
            <p className="text-sm text-purple-700 mb-3">
              💌 Répondre anonymement (une seule fois possible)
            </p>
            <textarea
              placeholder="Votre réponse douce et bienveillante..."
              value={replyContent}
              onChange={(e) => setReplyContent(e.target.value)}
              className="w-full p-3 border border-purple-200 rounded-lg resize-none focus:border-purple-400 focus:outline-none"
              rows={3}
              maxLength={200}
            />
            <div className="flex justify-between items-center mt-3">
              <span className="text-xs text-gray-500">{replyContent.length}/200</span>
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowReplyForm(false)}
                  disabled={isReplying}
                >
                  Annuler
                </Button>
                <Button
                  size="sm"
                  onClick={handleReply}
                  disabled={isReplying}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                >
                  {isReplying ? 'Envoi...' : 'Envoyer'}
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Affichage des réponses */}
        {message.replies && message.replies.length > 0 && (
          <div className="mt-4 space-y-2">
            <p className="text-xs text-purple-600 font-medium flex items-center gap-1">
              <MessageCircle className="w-3 h-3" />
              {message.replies.length} réponse{message.replies.length > 1 ? 's' : ''}
            </p>
            {message.replies.map((reply) => (
              <ReplyCard key={reply.id} reply={reply} />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};