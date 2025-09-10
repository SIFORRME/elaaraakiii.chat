import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { useSettings } from "@/contexts/SettingsContext";
import { Palette, MessageSquare, Type, Sparkles } from "lucide-react";
import AvatarSelector from './AvatarSelector';
import PseudonymSelector from './PseudonymSelector';

const ChatPersonalization = () => {
  const { settings, updateSettings } = useSettings();

  const themes = [
    { id: 'soleil', name: 'Soleil', icon: '☀️', colors: ['#FFD700', '#FFA500', '#FF6B6B'] },
    { id: 'nuit', name: 'Nuit', icon: '🌙', colors: ['#6366F1', '#8B5CF6', '#EC4899'] },
    { id: 'bubblegum', name: 'Bubblegum', icon: '🍭', colors: ['#F472B6', '#EC4899', '#BE185D'] },
    { id: 'jungle', name: 'Jungle', icon: '🌿', colors: ['#22C55E', '#16A34A', '#15803D'] }
  ];

  return (
    <div className="space-y-6">
      {/* Avatar et Pseudonyme */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AvatarSelector
          selectedAvatar={settings.avatarStyle}
          onAvatarSelect={(avatar) => updateSettings({ avatarStyle: avatar })}
        />
        <PseudonymSelector
          selectedPseudonym={settings.pseudonym}
          onPseudonymSelect={(pseudonym) => updateSettings({ pseudonym })}
        />
      </div>

      {/* Thème de couleur */}
      <div>
        <Label className="text-base font-medium">Thème de couleur</Label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-3">
          {themes.map((theme) => (
            <Card
              key={theme.id}
              className={`cursor-pointer transition-all hover:scale-105 ${
                settings.theme === theme.id ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => updateSettings({ theme: theme.id as any })}
            >
              <CardContent className="p-4 text-center">
                <div className="text-2xl mb-2">{theme.icon}</div>
                <p className="text-sm font-medium">{theme.name}</p>
                <div className="flex justify-center gap-1 mt-2">
                  {theme.colors.map((color, index) => (
                    <div
                      key={index}
                      className={`w-3 h-3 rounded-full`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Animation des messages */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5" />
            Animation des messages
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Select
            value={settings.messageAnimation}
            onValueChange={(value) => updateSettings({ messageAnimation: value as any })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="bounce">🎾 Rebond</SelectItem>
              <SelectItem value="fade">✨ Fondu</SelectItem>
              <SelectItem value="slide">➡️ Glissement</SelectItem>
              <SelectItem value="none">❌ Aucune</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Style de police */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Type className="w-5 h-5" />
            Style de texte
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Police</Label>
            <Select
              value={settings.fontStyle}
              onValueChange={(value) => updateSettings({ fontStyle: value as any })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="default">🔤 Normale</SelectItem>
                <SelectItem value="manuscrite">✍️ Manuscrite</SelectItem>
                <SelectItem value="cartoon">🎨 Cartoon</SelectItem>
                <SelectItem value="elegant">💃 Élégante</SelectItem>
                <SelectItem value="casual">😊 Décontractée</SelectItem>
                <SelectItem value="playful">🎭 Ludique</SelectItem>
                <SelectItem value="bold-fun">💪 Gras Fun</SelectItem>
                <SelectItem value="graffiti">🎨 Graffiti</SelectItem>
                <SelectItem value="spooky">👻 Mystérieuse</SelectItem>
                <SelectItem value="futuristic">🚀 Futuriste</SelectItem>
                <SelectItem value="tech">💻 Tech</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Style du texte</Label>
            <Select
              value={settings.textStyle}
              onValueChange={(value) => updateSettings({ textStyle: value as any })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="normal">Normal</SelectItem>
                <SelectItem value="bold">Gras</SelectItem>
                <SelectItem value="italic">Italique</SelectItem>
                <SelectItem value="underline">Souligné</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Casse du texte</Label>
            <Select
              value={settings.textCase}
              onValueChange={(value) => updateSettings({ textCase: value as any })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="normal">Normal</SelectItem>
                <SelectItem value="uppercase">MAJUSCULES</SelectItem>
                <SelectItem value="lowercase">minuscules</SelectItem>
                <SelectItem value="capitalize">Première Lettre</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ChatPersonalization;