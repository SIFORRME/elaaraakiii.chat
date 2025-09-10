import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Lock, AlertTriangle, Eye, EyeOff } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface PrivateRoomPasswordDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  roomName: string;
  onPasswordSubmit: (password: string) => boolean;
}

const PrivateRoomPasswordDialog = ({ 
  open, 
  onOpenChange, 
  roomName, 
  onPasswordSubmit 
}: PrivateRoomPasswordDialogProps) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [isBlocked, setIsBlocked] = useState(false);
  const { toast } = useToast();

  const maxAttempts = 3;
  const blockDuration = 5 * 60 * 1000; // 5 minutes

  const handleSubmit = () => {
    if (isBlocked) {
      toast({
        title: "Accès temporairement bloqué",
        description: "Trop de tentatives incorrectes. Réessayez dans quelques minutes.",
        variant: "destructive"
      });
      return;
    }

    if (!password.trim()) {
      toast({
        title: "Mot de passe requis",
        description: "Veuillez entrer le mot de passe du salon",
        variant: "destructive"
      });
      return;
    }

    const isCorrect = onPasswordSubmit(password);
    
    if (isCorrect) {
      setPassword('');
      setAttempts(0);
      onOpenChange(false);
      toast({
        title: "Accès autorisé !",
        description: `Bienvenue dans ${roomName}`,
      });
    } else {
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);
      
      if (newAttempts >= maxAttempts) {
        setIsBlocked(true);
        setTimeout(() => {
          setIsBlocked(false);
          setAttempts(0);
        }, blockDuration);
        
        toast({
          title: "Accès bloqué",
          description: `Trop de tentatives incorrectes. Accès bloqué pendant 5 minutes.`,
          variant: "destructive"
        });
      } else {
        toast({
          title: "Mot de passe incorrect",
          description: `Tentative ${newAttempts}/${maxAttempts}. ${maxAttempts - newAttempts} tentatives restantes.`,
          variant: "destructive"
        });
      }
      
      setPassword('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[400px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <Lock className="w-5 h-5 text-app-navy" />
            Salon privé
          </DialogTitle>
          <DialogDescription>
            Ce salon est protégé par un mot de passe
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Room Info */}
          <Card className="bg-gray-50">
            <CardContent className="p-3">
              <p className="text-sm font-medium">{roomName}</p>
              <p className="text-xs text-gray-500 mt-1">
                Salon privé • Mot de passe requis
              </p>
            </CardContent>
          </Card>

          {/* Warning if attempts are high */}
          {attempts > 0 && !isBlocked && (
            <Card className="border-amber-200 bg-amber-50">
              <CardContent className="p-3">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  <p className="text-sm text-amber-700">
                    Tentative {attempts}/{maxAttempts}. 
                    {maxAttempts - attempts === 1 ? ' Dernière chance !' : ''}
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Blocked warning */}
          {isBlocked && (
            <Card className="border-red-200 bg-red-50">
              <CardContent className="p-3">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-600" />
                  <p className="text-sm text-red-700">
                    Accès temporairement bloqué (5 minutes)
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Password input */}
          <div className="space-y-2">
            <Label htmlFor="roomPassword">Mot de passe</Label>
            <div className="relative">
              <Input
                id="roomPassword"
                type={showPassword ? "text" : "password"}
                placeholder="Entrez le mot de passe..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={handleKeyPress}
                disabled={isBlocked}
                className="pr-10"
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                onClick={() => setShowPassword(!showPassword)}
                disabled={isBlocked}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4 text-gray-400" />
                ) : (
                  <Eye className="h-4 w-4 text-gray-400" />
                )}
              </Button>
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
            onClick={handleSubmit}
            disabled={!password.trim() || isBlocked}
            className="flex-1 bg-app-navy hover:bg-app-navy/90"
          >
            {isBlocked ? 'Bloqué' : 'Rejoindre'}
          </Button>
        </div>

        <p className="text-xs text-center text-gray-500">
          Protection anti-force brute : 3 tentatives maximum
        </p>
      </DialogContent>
    </Dialog>
  );
};

export default PrivateRoomPasswordDialog;