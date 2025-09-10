import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { X, Send, Heart, Smile, Moon, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

interface WriteMessageFormProps {
  campus: string;
  onClose: () => void;
  onMessageSent: (message: {
    recipientName: string;
    campus: string;
    tone: string;
    content: string;
    effect: string;
  }) => void;
}

export const WriteMessageForm = ({ campus, onClose, onMessageSent }: WriteMessageFormProps) => {
  const [recipientName, setRecipientName] = useState('');
  const [selectedCampus, setSelectedCampus] = useState(campus);
  const [tone, setTone] = useState('');
  const [content, setContent] = useState('');
  const [effect, setEffect] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const tones = [
    { value: 'romantique', label: '💘 Romantique', icon: Heart },
    { value: 'humoristique', label: '😂 Humoristique', icon: Smile },
    { value: 'timide', label: '🤫 Timide', icon: Moon },
    { value: 'poetique', label: '🎭 Poétique', icon: Sparkles }
  ];

  const effects = [
    { value: 'envelope', label: '✉️ Enveloppe volante' },
    { value: 'flower', label: '🌸 Fleur qui éclot' },
    { value: 'butterfly', label: '🦋 Papillon lumineux' }
  ];

  const campusOptions = [
    { value: 'nakhil', label: 'El Nakhil' },
    { value: 'issil', label: 'Issil' },
    { value: 'anglo', label: 'Anglo' },
    { value: 'izdihar', label: 'El Izdihar' }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!recipientName.trim() || !tone || !content.trim() || !effect) {
      toast.error("Veuillez remplir tous les champs");
      return;
    }

    if (content.length > 300) {
      toast.error("Le message ne peut pas dépasser 300 caractères");
      return;
    }

    setIsSubmitting(true);

    try {
      // Obtenir l'ID de session de l'utilisateur
      const sessionId = localStorage.getItem('userSessionId') || 'anonymous';

      // Appeler la fonction de modération avant d'envoyer le message
      const { data: moderationResult, error: moderationError } = await supabase.functions.invoke('moderate-message', {
        body: {
          message: content.trim(),
          userSessionId: sessionId,
          campus: selectedCampus,
          messageType: 'secret'
        }
      });

      if (moderationError) {
        console.error('Moderation error:', moderationError);
        toast.error('Erreur lors de la vérification du message');
        return;
      }

      // Si le message n'est pas approuvé par la modération
      if (!moderationResult.isApproved) {
        if (moderationResult.violationType === 'banned_user') {
          toast.error('Vous êtes temporairement suspendu.');
        } else {
          toast.error('Votre message contient du contenu inapproprié et ne peut pas être envoyé.');
        }

        // Si l'utilisateur doit être banni
        if (moderationResult.shouldBanUser) {
          toast.error(`Vous avez été suspendu pour ${moderationResult.banDuration}h pour violations répétées.`);
        }
        return;
      }

      // Si le message est approuvé, l'envoyer
      await onMessageSent({
        recipientName: recipientName.trim(),
        campus: selectedCampus,
        tone,
        content: content.trim(),
        effect
      });
    } catch (error) {
      console.error('Erreur envoi:', error);
      toast.error("Erreur lors de l'envoi du message");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-lg bg-white/95 backdrop-blur-sm shadow-2xl envelope-animation">
        <CardHeader className="text-center">
          <CardTitle className="text-xl bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
            ✉️ Écrire une déclaration
          </CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
          >
            <X className="w-4 h-4" />
          </Button>
        </CardHeader>

        <CardContent className="space-y-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Recipient */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                À qui souhaitez-vous écrire ? 💌
              </label>
              <Input
                placeholder="Prénom ou surnom..."
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                className="border-pink-200 focus:border-pink-400"
                maxLength={50}
              />
            </div>

            {/* Campus */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Campus 🏫
              </label>
              <Select value={selectedCampus} onValueChange={setSelectedCampus}>
                <SelectTrigger className="border-pink-200 focus:border-pink-400">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {campusOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Tone */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Quel ton souhaitez-vous adopter ?
              </label>
              <div className="grid grid-cols-2 gap-2">
                {tones.map((toneOption) => (
                  <Button
                    key={toneOption.value}
                    type="button"
                    variant={tone === toneOption.value ? "default" : "outline"}
                    onClick={() => setTone(toneOption.value)}
                    className={`justify-start h-auto p-3 ${
                      tone === toneOption.value 
                        ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white" 
                        : "border-pink-200 hover:border-pink-400"
                    }`}
                  >
                    <span className="text-lg mr-2">{toneOption.label.split(' ')[0]}</span>
                    <span className="text-sm">{toneOption.label.split(' ').slice(1).join(' ')}</span>
                  </Button>
                ))}
              </div>
            </div>

            {/* Content */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Votre message (max. 300 caractères) ✨
              </label>
              <Textarea
                placeholder="Écrivez votre message avec tendresse..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="border-pink-200 focus:border-pink-400 min-h-[100px] resize-none"
                maxLength={300}
              />
              <div className="text-right text-xs text-gray-500 mt-1">
                {content.length}/300
              </div>
            </div>

            {/* Effect */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Effet de livraison 🎭
              </label>
              <Select value={effect} onValueChange={setEffect}>
                <SelectTrigger className="border-pink-200 focus:border-pink-400">
                  <SelectValue placeholder="Choisissez un effet..." />
                </SelectTrigger>
                <SelectContent>
                  {effects.map((effectOption) => (
                    <SelectItem key={effectOption.value} value={effectOption.value}>
                      {effectOption.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Submit */}
            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="flex-1 border-gray-300"
                disabled={isSubmitting}
              >
                Annuler
              </Button>
              <Button
                type="submit"
                className="flex-1 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Envoi...
                  </div>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Envoyer
                  </>
                )}
              </Button>
            </div>
          </form>

          {/* Privacy notice */}
          <div className="text-xs text-gray-600 bg-pink-50 p-3 rounded-lg border border-pink-200">
            🔒 Votre identité restera totalement anonyme. Ce message sera livré avec discrétion et poésie.
          </div>
        </CardContent>
      </Card>
    </div>
  );
};