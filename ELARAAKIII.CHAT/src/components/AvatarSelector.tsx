import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { avatarCategories, getRandomAvatar } from '@/data/avatars';
import { Shuffle, Check } from 'lucide-react';

interface AvatarSelectorProps {
  selectedAvatar: string;
  onAvatarSelect: (avatar: string) => void;
}

const AvatarSelector: React.FC<AvatarSelectorProps> = ({
  selectedAvatar,
  onAvatarSelect
}) => {
  const [selectedCategory, setSelectedCategory] = useState<keyof typeof avatarCategories>('animaux');

  const categoryNames = {
    animaux: 'Animaux',
    espace: 'Espace',
    fantasy: 'Fantasy',
    nourriture: 'Nourriture',
    objets: 'Objets',
    nature: 'Nature',
    mystique: 'Mystique'
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Choisis ton avatar</CardTitle>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onAvatarSelect(getRandomAvatar())}
          >
            <Shuffle className="w-4 h-4 mr-2" />
            Aléatoire
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Catégories */}
        <div className="flex flex-wrap gap-2">
          {Object.keys(avatarCategories).map((category) => (
            <Badge
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => setSelectedCategory(category as keyof typeof avatarCategories)}
            >
              {categoryNames[category as keyof typeof categoryNames]}
            </Badge>
          ))}
        </div>

        {/* Grille d'avatars */}
        <ScrollArea className="h-48">
          <div className="grid grid-cols-8 gap-2 p-2">
            {avatarCategories[selectedCategory].map((avatar, index) => (
              <Button
                key={index}
                variant={selectedAvatar === avatar ? "default" : "outline"}
                size="sm"
                className="h-12 w-12 text-xl relative"
                onClick={() => onAvatarSelect(avatar)}
              >
                {avatar}
                {selectedAvatar === avatar && (
                  <Check className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 text-white rounded-full p-0.5" />
                )}
              </Button>
            ))}
          </div>
        </ScrollArea>

        {selectedAvatar && (
          <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
            <span className="text-2xl">{selectedAvatar}</span>
            <span className="text-sm text-muted-foreground">
              Avatar sélectionné
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default AvatarSelector;