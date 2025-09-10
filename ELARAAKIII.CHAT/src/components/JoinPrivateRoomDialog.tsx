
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
import { Lock, Link as LinkIcon, Search } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface JoinPrivateRoomDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const JoinPrivateRoomDialog = ({ open, onOpenChange }: JoinPrivateRoomDialogProps) => {
  const [inviteLink, setInviteLink] = useState('');
  const [password, setPassword] = useState('');
  const [roomCode, setRoomCode] = useState('');
  const [isJoining, setIsJoining] = useState(false);
  
  const navigate = useNavigate();
  const { toast } = useToast();

  const findRoomByPassword = (searchPassword: string) => {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith('room_')) {
        try {
          const roomData = JSON.parse(localStorage.getItem(key) || '{}');
          if (roomData.isPrivate && roomData.password === searchPassword) {
            return roomData;
          }
        } catch (error) {
          console.error('Error parsing room data:', error);
        }
      }
    }
    return null;
  };

  const handleJoin = async () => {
    if (!inviteLink.trim() && !password.trim() && !roomCode.trim()) {
      toast({
        title: "Information requise",
        description: "Veuillez entrer un lien d'invitation, un mot de passe ou un code de salon",
        variant: "destructive"
      });
      return;
    }

    setIsJoining(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      let roomId = '';
      let roomFound = false;
      
      if (inviteLink.trim()) {
        // Extract room ID from invite link
        const match = inviteLink.match(/\/invite\/([a-zA-Z0-9_]+)|\/chat\/([a-zA-Z0-9_]+)/);
        if (match) {
          roomId = match[1] || match[2];
          roomFound = true;
        } else {
          throw new Error('Lien d\'invitation invalide');
        }
      } else if (password.trim()) {
        // Search for room by password
        const room = findRoomByPassword(password.trim());
        if (room) {
          roomId = room.id;
          roomFound = true;
        } else {
          throw new Error('Aucun salon trouvé avec ce mot de passe');
        }
      } else if (roomCode.trim()) {
        // Direct room code
        roomId = roomCode.startsWith('room_') ? roomCode : `room_${roomCode}`;
        // Check if room exists
        const roomData = localStorage.getItem(roomId);
        if (roomData) {
          roomFound = true;
        } else {
          throw new Error('Code de salon invalide');
        }
      }
      
      if (!roomFound) {
        throw new Error('Salon introuvable');
      }
      
      toast({
        title: "Salon rejoint !",
        description: "Vous avez rejoint le salon privé avec succès",
      });

      navigate(`/chat/${roomId}`);
      onOpenChange(false);
      
    } catch (error) {
      toast({
        title: "Erreur",
        description: error instanceof Error ? error.message : "Impossible de rejoindre le salon",
        variant: "destructive"
      });
    } finally {
      setIsJoining(false);
    }
  };

  const resetForm = () => {
    setInviteLink('');
    setPassword('');
    setRoomCode('');
  };

  return (
    <Dialog open={open} onOpenChange={(open) => {
      onOpenChange(open);
      if (!open) resetForm();
    }}>
      <DialogContent className="sm:max-w-[450px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <Lock className="w-5 h-5 text-app-orange" />
            Rejoindre un salon privé
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-4">
              Plusieurs moyens pour accéder à un salon privé
            </p>
          </div>

          {/* Invite Link */}
          <div className="space-y-2">
            <Label htmlFor="inviteLink" className="flex items-center gap-2">
              <LinkIcon className="w-4 h-4" />
              Lien d'invitation
            </Label>
            <Input
              id="inviteLink"
              placeholder="https://elaarakiii.chat/invite/... ou /chat/room_123"
              value={inviteLink}
              onChange={(e) => setInviteLink(e.target.value)}
            />
          </div>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">ou</span>
            </div>
          </div>

          {/* Password */}
          <div className="space-y-2">
            <Label htmlFor="roomPassword" className="flex items-center gap-2">
              <Lock className="w-4 h-4" />
              Mot de passe du salon
            </Label>
            <Input
              id="roomPassword"
              type="password"
              placeholder="Entrez le mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">ou</span>
            </div>
          </div>

          {/* Room Code */}
          <div className="space-y-2">
            <Label htmlFor="roomCode" className="flex items-center gap-2">
              <Search className="w-4 h-4" />
              Code du salon
            </Label>
            <Input
              id="roomCode"
              placeholder="room_123456 ou 123456"
              value={roomCode}
              onChange={(e) => setRoomCode(e.target.value)}
            />
          </div>

          {/* Info */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p className="text-xs text-blue-700">
              💡 Les liens d'invitation sont plus sécurisés. Le mot de passe permet de trouver le salon. Le code direct accède immédiatement au salon.
            </p>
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
            onClick={handleJoin}
            disabled={isJoining || (!inviteLink.trim() && !password.trim() && !roomCode.trim())}
            className="flex-1 bg-app-orange hover:bg-app-orange/90"
          >
            {isJoining ? 'Connexion...' : 'Rejoindre'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default JoinPrivateRoomDialog;
