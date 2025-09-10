
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent } from "@/components/ui/card";
import { Lock, Globe, Palette } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface CreateRoomDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onRoomCreated?: () => void;
}

const roomColors = [
  { name: 'Bleu', value: 'blue', class: 'bg-blue-500' },
  { name: 'Vert', value: 'green', class: 'bg-green-500' },
  { name: 'Orange', value: 'orange', class: 'bg-orange-500' },
  { name: 'Violet', value: 'purple', class: 'bg-purple-500' },
  { name: 'Rose', value: 'pink', class: 'bg-pink-500' },
  { name: 'Indigo', value: 'indigo', class: 'bg-indigo-500' },
];

const roomEmojis = ['💬', '📚', '🎮', '🎵', '🎨', '⚽', '🍕', '☕', '🌟', '🎯'];

const CreateRoomDialog = ({ open, onOpenChange, onRoomCreated }: CreateRoomDialogProps) => {
  const [roomName, setRoomName] = useState('');
  const [isPrivate, setIsPrivate] = useState(false);
  const [password, setPassword] = useState('');
  const [selectedColor, setSelectedColor] = useState('blue');
  const [selectedEmoji, setSelectedEmoji] = useState('💬');
  const [isCreating, setIsCreating] = useState(false);
  
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleCreate = async () => {
    if (!roomName.trim()) {
      toast({
        title: "Nom requis",
        description: "Veuillez entrer un nom pour le salon",
        variant: "destructive"
      });
      return;
    }

    if (isPrivate && password.length < 6) {
      toast({
        title: "Mot de passe trop court",
        description: "Le mot de passe doit contenir au moins 6 caractères",
        variant: "destructive"
      });
      return;
    }

    setIsCreating(true);

    try {
      const selectedCampus = localStorage.getItem('selectedCampus') || 'default';
      const sessionId = localStorage.getItem('userSessionId');
      
      const roomName_final = `${selectedEmoji} ${roomName}`;
      
      // Save to Supabase
      const { data: newRoom, error } = await supabase
        .from('rooms')
        .insert({
          name: roomName_final,
          description: isPrivate ? 'Salon privé' : 'Salon créé par la communauté',
          campus: selectedCampus,
          is_private: isPrivate,
          password: isPrivate ? password : null,
          creator_session_id: sessionId
        })
        .select()
        .single();

      if (error) {
        throw error;
      }

      const roomId = newRoom.id;
      
      // Fallback to localStorage
      const roomData = {
        id: roomId,
        name: roomName_final,
        isPrivate,
        password: isPrivate ? password : null,
        color: selectedColor,
        emoji: selectedEmoji,
        createdAt: new Date().toISOString(),
        members: Math.floor(Math.random() * 20) + 1,
        description: isPrivate ? 'Salon privé' : 'Salon créé par la communauté'
      };
      
      localStorage.setItem(`room_${roomId}`, JSON.stringify(roomData));
      
      toast({
        title: "Salon créé !",
        description: `${selectedEmoji} ${roomName} a été créé avec succès`,
      });

      // Appeler le callback pour rafraîchir la liste
      if (onRoomCreated) {
        onRoomCreated();
      }

      navigate(`/chat/${roomId}`);
      onOpenChange(false);
      
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Impossible de créer le salon. Réessayez plus tard.",
        variant: "destructive"
      });
    } finally {
      setIsCreating(false);
    }
  };

  const resetForm = () => {
    setRoomName('');
    setIsPrivate(false);
    setPassword('');
    setSelectedColor('blue');
    setSelectedEmoji('💬');
  };

  return (
    <Dialog open={open} onOpenChange={(open) => {
      onOpenChange(open);
      if (!open) resetForm();
    }}>
      <DialogContent className="sm:max-w-[500px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <Palette className="w-5 h-5 text-app-navy" />
            Créer un nouveau salon
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Room Name */}
          <div className="space-y-2">
            <Label htmlFor="roomName">Nom du salon</Label>
            <Input
              id="roomName"
              placeholder="Ex: Révisions Maths, Gaming Squad..."
              value={roomName}
              onChange={(e) => setRoomName(e.target.value)}
              maxLength={50}
            />
            <p className="text-xs text-gray-500">
              {roomName.length}/50 caractères
            </p>
          </div>

          {/* Room Type */}
          <div className="space-y-3">
            <Label>Type de salon</Label>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {isPrivate ? <Lock className="w-4 h-4" /> : <Globe className="w-4 h-4" />}
                <span className="text-sm">
                  {isPrivate ? 'Salon privé (avec mot de passe)' : 'Salon public'}
                </span>
              </div>
              <Switch
                checked={isPrivate}
                onCheckedChange={setIsPrivate}
              />
            </div>
          </div>

          {/* Password for private room */}
          {isPrivate && (
            <div className="space-y-2">
              <Label htmlFor="password" className="flex items-center gap-2">
                <Lock className="w-4 h-4" />
                Mot de passe du salon
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="Minimum 6 caractères"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={6}
                className={password.length > 0 && password.length < 6 ? 'border-red-300' : ''}
              />
              {password.length > 0 && password.length < 6 && (
                <p className="text-xs text-red-600">
                  Le mot de passe doit contenir au moins 6 caractères
                </p>
              )}
              <p className="text-xs text-gray-500">
                🔒 Le mot de passe sera requis pour rejoindre ce salon
              </p>
            </div>
          )}

          {/* Emoji Selection */}
          <div className="space-y-2">
            <Label>Emoji du salon</Label>
            <div className="grid grid-cols-5 gap-2">
              {roomEmojis.map((emoji) => (
                <Button
                  key={emoji}
                  variant={selectedEmoji === emoji ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedEmoji(emoji)}
                  className="aspect-square p-0"
                >
                  {emoji}
                </Button>
              ))}
            </div>
          </div>

          {/* Color Selection */}
          <div className="space-y-2">
            <Label>Couleur du salon</Label>
            <div className="grid grid-cols-3 gap-3">
              {roomColors.map((color) => (
                <Card
                  key={color.value}
                  className={`cursor-pointer transition-all ${
                    selectedColor === color.value 
                      ? 'ring-2 ring-offset-2 ring-blue-500' 
                      : 'hover:shadow-md'
                  }`}
                  onClick={() => setSelectedColor(color.value)}
                >
                  <CardContent className="p-3 flex items-center gap-3">
                    <div className={`w-4 h-4 rounded-full ${color.class}`}></div>
                    <span className="text-sm">{color.name}</span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Preview */}
          <div className="space-y-2">
            <Label>Aperçu</Label>
            <div className="p-3 border rounded-lg bg-gray-50">
              <div className="flex items-center gap-2">
                <span className="text-lg">{selectedEmoji}</span>
                <span className="font-medium">{roomName || 'Nom du salon'}</span>
                {isPrivate && <Lock className="w-4 h-4 text-gray-500" />}
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="flex-1"
          >
            Annuler
          </Button>
          <Button
            onClick={handleCreate}
            disabled={isCreating || !roomName.trim()}
            className="flex-1 bg-app-navy hover:bg-app-navy/90"
          >
            {isCreating ? 'Création...' : 'Créer le salon'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CreateRoomDialog;
