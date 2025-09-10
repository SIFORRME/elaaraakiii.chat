import { formatDistanceToNow } from "date-fns";
import { fr } from "date-fns/locale";
import { Card, CardContent } from "@/components/ui/card";

interface Reply {
  id: string;
  content: string;
  created_at: string;
  author_session_id: string;
}

interface ReplyCardProps {
  reply: Reply;
}

export const ReplyCard = ({ reply }: ReplyCardProps) => {
  const getAnonymousName = (sessionId: string) => {
    // Créer un nom anonyme basé sur l'ID de session
    const hash = sessionId.split('').reduce((a, b) => {
      a = ((a << 5) - a) + b.charCodeAt(0);
      return a & a;
    }, 0);
    
    const names = ['Cœur Secret', 'Ange Gardien', 'Doux Mystère', 'Âme Bienveillante', 'Esprit Tendre'];
    return names[Math.abs(hash) % names.length];
  };

  return (
    <Card className="bg-purple-50/50 backdrop-blur-sm border-purple-200/50 ml-8 mt-2">
      <CardContent className="p-3">
        <div className="flex items-start gap-3">
          <div className="w-6 h-6 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-xs">
            💜
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-medium text-purple-700">
                {getAnonymousName(reply.author_session_id)}
              </span>
              <span className="text-xs text-gray-500">
                {formatDistanceToNow(new Date(reply.created_at), { 
                  addSuffix: true, 
                  locale: fr 
                })}
              </span>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">
              {reply.content}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};