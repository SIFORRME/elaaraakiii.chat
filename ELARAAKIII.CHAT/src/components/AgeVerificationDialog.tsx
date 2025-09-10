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
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, School, Calendar, AlertTriangle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface AgeVerificationDialogProps {
  open: boolean;
  onAccept: () => void;
}

const AgeVerificationDialog = ({ open, onAccept }: AgeVerificationDialogProps) => {
  const [birthYear, setBirthYear] = useState('');
  const [acceptedRules, setAcceptedRules] = useState(false);
  const [acceptedAge, setAcceptedAge] = useState(false);
  const { toast } = useToast();

  const currentYear = new Date().getFullYear();
  const minBirthYear = currentYear - 13; // 13 ans minimum

  const isValidAge = () => {
    const year = parseInt(birthYear);
    return year > 0 && year <= minBirthYear;
  };

  const canProceed = () => {
    return (
      birthYear.trim() !== '' &&
      isValidAge() &&
      acceptedRules &&
      acceptedAge
    );
  };

  const handleAccept = () => {
    if (!canProceed()) {
      toast({
        title: "Vérification incomplète",
        description: "Veuillez remplir tous les champs requis",
        variant: "destructive"
      });
      return;
    }

    // Sauvegarder la validation
    localStorage.setItem('elaraki_verification', JSON.stringify({
      verified: true,
      timestamp: Date.now(),
      birthYear: birthYear
    }));

    toast({
      title: "Bienvenue !",
      description: "Votre accès a été validé. Profitez de votre expérience sur elaaraKiii.chat !",
    });

    onAccept();
  };

  return (
    <Dialog open={open} onOpenChange={() => {}}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl text-app-navy">
            <Shield className="w-6 h-6" />
            Vérification d'accès
          </DialogTitle>
          <DialogDescription className="text-base">
            Pour accéder à elaaraKiii.chat, vous devez confirmer votre éligibilité
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Avertissement */}
          <Card className="border-blue-200 bg-blue-50">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-blue-800 mb-2">
                    Vérification d'âge requise
                  </h3>
                  <p className="text-sm text-blue-700">
                    Cette application est destinée aux personnes 
                    âgées de <strong>13 ans ou plus</strong>.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Année de naissance */}
          <div className="space-y-2">
            <Label htmlFor="birthYear" className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Année de naissance
            </Label>
            <Input
              id="birthYear"
              type="number"
              placeholder={`Ex: ${minBirthYear - 3}`}
              value={birthYear}
              onChange={(e) => setBirthYear(e.target.value)}
              min="1990"
              max={minBirthYear.toString()}
              className={`${
                birthYear && !isValidAge() 
                  ? 'border-red-300 focus:border-red-500' 
                  : ''
              }`}
            />
            {birthYear && !isValidAge() && (
              <p className="text-xs text-red-600">
                Vous devez avoir au moins 13 ans pour accéder à cette plateforme
              </p>
            )}
          </div>

          {/* Confirmations */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="age" 
                checked={acceptedAge}
                onCheckedChange={(checked) => setAcceptedAge(checked as boolean)}
              />
              <Label 
                htmlFor="age" 
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                Je confirme avoir <strong>13 ans ou plus</strong>
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox 
                id="rules" 
                checked={acceptedRules}
                onCheckedChange={(checked) => setAcceptedRules(checked as boolean)}
              />
              <Label 
                htmlFor="rules" 
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                J'accepte les <strong>conditions d'utilisation</strong> et la charte de bonne conduite
              </Label>
            </div>
          </div>

          {/* Avertissement responsabilité */}
          <Card className="border-blue-200 bg-blue-50">
            <CardContent className="p-4">
              <p className="text-sm text-blue-700">
                <strong>Rappel :</strong> En accédant à cette plateforme, vous vous engagez à 
                respecter les règles de bonne conduite. Tout abus, harcèlement ou tentative 
                d'accès non autorisé entraînera une exclusion immédiate.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <Button
            onClick={handleAccept}
            disabled={!canProceed()}
            className="flex-1 bg-app-navy hover:bg-app-navy/90"
          >
            J'accepte les conditions et je souhaite accéder
          </Button>
        </div>

        <p className="text-xs text-center text-gray-500">
          Cette vérification s'effectue une seule fois. Vos données ne sont pas transmises.
        </p>
      </DialogContent>
    </Dialog>
  );
};

export default AgeVerificationDialog;