import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { 
  pseudonymCategories, 
  getRandomPseudonym, 
  getRandomPseudonymFromCategory,
  generateUniquePseudonym 
} from '@/data/pseudonyms';
import { Shuffle, Wand2, Edit3 } from 'lucide-react';

interface PseudonymSelectorProps {
  selectedPseudonym: string;
  onPseudonymSelect: (pseudonym: string) => void;
}

const PseudonymSelector: React.FC<PseudonymSelectorProps> = ({
  selectedPseudonym,
  onPseudonymSelect
}) => {
  const [selectedCategory, setSelectedCategory] = useState<keyof typeof pseudonymCategories>('aventuriers');
  const [customPseudonym, setCustomPseudonym] = useState('');
  const [mode, setMode] = useState<'categories' | 'custom'>('categories');

  const categoryNames = {
    aventuriers: 'Aventuriers',
    creativs: 'Créatifs',
    sages: 'Sages',
    heros: 'Héros',
    mystiques: 'Mystiques',
    naturels: 'Nature',
    technos: 'Tech',
    joyeux: 'Joyeux'
  };

  const handleCustomSubmit = () => {
    if (customPseudonym.trim()) {
      onPseudonymSelect(customPseudonym.trim());
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Choisis ton pseudonyme</CardTitle>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPseudonymSelect(generateUniquePseudonym())}
            >
              <Wand2 className="w-4 h-4 mr-2" />
              Unique
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPseudonymSelect(getRandomPseudonym())}
            >
              <Shuffle className="w-4 h-4 mr-2" />
              Aléatoire
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Mode selection */}
        <div className="flex gap-2">
          <Button
            variant={mode === 'categories' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setMode('categories')}
          >
            Catégories
          </Button>
          <Button
            variant={mode === 'custom' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setMode('custom')}
          >
            <Edit3 className="w-4 h-4 mr-2" />
            Personnalisé
          </Button>
        </div>

        {mode === 'categories' ? (
          <>
            {/* Catégories */}
            <div className="flex flex-wrap gap-2">
              {Object.keys(pseudonymCategories).map((category) => (
                <Badge
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => setSelectedCategory(category as keyof typeof pseudonymCategories)}
                >
                  {categoryNames[category as keyof typeof categoryNames]}
                </Badge>
              ))}
            </div>

            {/* Liste des pseudonymes */}
            <ScrollArea className="h-48">
              <div className="grid grid-cols-1 gap-2 p-2">
                {pseudonymCategories[selectedCategory].map((pseudonym, index) => (
                  <Button
                    key={index}
                    variant={selectedPseudonym === pseudonym ? "default" : "outline"}
                    size="sm"
                    className="justify-start text-left"
                    onClick={() => onPseudonymSelect(pseudonym)}
                  >
                    {pseudonym}
                  </Button>
                ))}
              </div>
            </ScrollArea>

            <Button
              variant="outline"
              size="sm"
              onClick={() => onPseudonymSelect(getRandomPseudonymFromCategory(selectedCategory))}
              className="w-full"
            >
              <Shuffle className="w-4 h-4 mr-2" />
              Aléatoire dans cette catégorie
            </Button>
          </>
        ) : (
          <>
            {/* Mode personnalisé */}
            <div className="space-y-3">
              <div>
                <label className="text-sm text-muted-foreground">
                  Crée ton propre pseudonyme (max 20 caractères)
                </label>
                <Input
                  value={customPseudonym}
                  onChange={(e) => setCustomPseudonym(e.target.value)}
                  placeholder="MonPseudoUnique..."
                  maxLength={20}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      handleCustomSubmit();
                    }
                  }}
                />
                <p className="text-xs text-muted-foreground mt-1">
                  {customPseudonym.length}/20 caractères
                </p>
              </div>
              <Button
                onClick={handleCustomSubmit}
                disabled={!customPseudonym.trim()}
                className="w-full"
              >
                Utiliser ce pseudonyme
              </Button>
            </div>
          </>
        )}

        {selectedPseudonym && (
          <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
            <span className="font-medium">{selectedPseudonym}</span>
            <span className="text-sm text-muted-foreground">
              - Pseudonyme sélectionné
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default PseudonymSelector;