
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Bell, Moon, Globe, Shield, Trash2, User, Languages, AlertTriangle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useSettings } from "@/contexts/SettingsContext";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import ChatPersonalization from "@/components/ChatPersonalization";

const Settings = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { settings, updateSettings } = useSettings();

  const handleToggle = (key: keyof typeof settings) => {
    updateSettings({ [key]: !settings[key] });
    toast({
      title: "Paramètres sauvegardés",
      description: "Vos préférences ont été mises à jour"
    });
  };

  const handleSelectChange = (key: keyof typeof settings, value: string) => {
    updateSettings({ [key]: value });
    toast({
      title: "Paramètres sauvegardés",
      description: "Vos préférences ont été mises à jour"
    });
  };

  const clearData = () => {
    localStorage.removeItem('userSettings');
    localStorage.removeItem('selectedCampus');
    localStorage.clear(); // Efface toutes les données localStorage
    sessionStorage.clear(); // Efface toutes les données sessionStorage
    toast({
      title: "Données effacées",
      description: "Toutes vos données ont été supprimées complètement"
    });
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/hub')}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour
            </Button>
            <h1 className="text-2xl font-bold text-gray-900">Paramètres</h1>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        
        {/* Profil Utilisateur */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5" />
              Mon Profil
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16">
                <AvatarFallback className="text-2xl">
                  {settings.avatarStyle || '🦊'}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold">
                  {settings.pseudonym || 'Pseudonyme aléatoire'} {settings.avatarStyle || '🦊'}
                </p>
                <p className="text-sm text-muted-foreground">
                  Ton identité unique sur les chats
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Personnalisation du Chat */}
        <Card>
          <CardHeader>
            <CardTitle>Personnalisation du Chat</CardTitle>
          </CardHeader>
          <CardContent>
            <ChatPersonalization />
          </CardContent>
        </Card>
        
        {/* Notifications */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="notifications">Activer les notifications</Label>
              <Switch
                id="notifications"
                checked={settings.notifications}
                onCheckedChange={() => handleToggle('notifications')}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="sounds">Sons des notifications</Label>
              <Switch
                id="sounds"
                checked={settings.soundEnabled}
                onCheckedChange={() => handleToggle('soundEnabled')}
              />
            </div>
          </CardContent>
        </Card>

        {/* Apparence */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Moon className="w-5 h-5" />
              Apparence
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="darkMode">Mode sombre</Label>
              <Switch
                id="darkMode"
                checked={settings.darkMode}
                onCheckedChange={() => handleToggle('darkMode')}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label>Taille du texte</Label>
              <Select
                value={settings.fontSize}
                onValueChange={(value) => handleSelectChange('fontSize', value)}
              >
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="small">Petit</SelectItem>
                  <SelectItem value="medium">Moyen</SelectItem>
                  <SelectItem value="large">Grand</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Langue */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="w-5 h-5" />
              Langue
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <Label>Langue de l'interface</Label>
              <Select
                value={settings.language}
                onValueChange={(value) => handleSelectChange('language', value)}
              >
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fr">Français</SelectItem>
                  <SelectItem value="ar">العربية</SelectItem>
                  <SelectItem value="en">English</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Traduction */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Languages className="w-5 h-5" />
              Traduction automatique
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="autoTranslate">Traduction automatique des messages</Label>
                <p className="text-sm text-gray-500">Traduit automatiquement les messages dans votre langue</p>
              </div>
              <Switch
                id="autoTranslate"
                checked={settings.autoTranslate}
                onCheckedChange={() => handleToggle('autoTranslate')}
              />
            </div>
            {settings.autoTranslate && (
              <div className="flex items-center justify-between">
                <Label>Traduire vers</Label>
                <Select
                  value={settings.translationTarget}
                  onValueChange={(value) => handleSelectChange('translationTarget', value)}
                >
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fr">Français</SelectItem>
                    <SelectItem value="en">English</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Sécurité */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Sécurité & Modération
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="autoModeration">Modération automatique</Label>
                <p className="text-sm text-gray-500">Filtrer automatiquement les contenus inappropriés</p>
              </div>
              <Switch
                id="autoModeration"
                checked={settings.autoModeration}
                onCheckedChange={() => handleToggle('autoModeration')}
              />
            </div>
          </CardContent>
        </Card>

        {/* Données */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trash2 className="w-5 h-5" />
              Gestion des données
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-yellow-800">Attention</h4>
                    <p className="text-sm text-yellow-700 mt-1">
                      Cette action effacera complètement toutes vos données stockées localement :
                      paramètres, préférences, campus sélectionné, historique de navigation, etc.
                    </p>
                  </div>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-3">
                  Cette action est irréversible et vous déconnectera de l'application.
                </p>
                <Button
                  variant="destructive"
                  onClick={clearData}
                  className="w-full"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Effacer toutes mes données
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* À propos */}
        <Card>
          <CardHeader>
            <CardTitle>À propos</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p className="text-sm text-gray-600">
              <strong>elaaraKiii.chat</strong> - Version 1.0.0
            </p>
            <p className="text-sm text-gray-600">
              Discussion anonyme entre étudiants avec modération active
            </p>
            <p className="text-xs text-gray-500">
              Non affilié officiellement aux écoles El Araki
            </p>
            <div className="flex gap-2 mt-4">
              <Button variant="outline" size="sm" onClick={() => navigate('/terms')}>
                Conditions d'utilisation
              </Button>
              <Button variant="outline" size="sm" onClick={() => navigate('/privacy')}>
                Politique de confidentialité
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Settings;
