import React, { createContext, useContext, useState, useEffect } from 'react';

interface Settings {
  notifications: boolean;
  darkMode: boolean;
  language: string;
  autoModeration: boolean;
  soundEnabled: boolean;
  fontSize: string;
  // Nouvelles personnalisations
  theme: 'soleil' | 'nuit' | 'bubblegum' | 'jungle';
  avatarStyle: string;
  pseudonym: string;
  messageAnimation: 'bounce' | 'fade' | 'slide' | 'none';
  fontStyle: 'default' | 'manuscrite' | 'cartoon' | 'elegant' | 'casual' | 'playful' | 'bold-fun' | 'graffiti' | 'spooky' | 'futuristic' | 'tech';
  // Nouvelles options de style de texte
  textStyle: 'normal' | 'bold' | 'italic' | 'underline';
  textCase: 'normal' | 'uppercase' | 'lowercase' | 'capitalize';
  // Options de traduction
  autoTranslate: boolean;
  translationTarget: 'fr' | 'en';
}

interface SettingsContextType {
  settings: Settings;
  updateSettings: (newSettings: Partial<Settings>) => void;
}

const defaultSettings: Settings = {
  notifications: true,
  darkMode: false,
  language: 'fr',
  autoModeration: true,
  soundEnabled: true,
  fontSize: 'medium',
  theme: 'soleil',
  avatarStyle: '',
  pseudonym: '',
  messageAnimation: 'bounce',
  fontStyle: 'default',
  textStyle: 'normal',
  textCase: 'normal',
  autoTranslate: false,
  translationTarget: 'fr'
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<Settings>(defaultSettings);

  useEffect(() => {
    // Charger les paramètres depuis le localStorage
    const savedSettings = localStorage.getItem('userSettings');
    if (savedSettings) {
      const parsed = JSON.parse(savedSettings);
      setSettings(parsed);
      applySettings(parsed);
    }
  }, []);

  const applySettings = (newSettings: Settings) => {
    // Appliquer le mode sombre
    if (newSettings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    // Appliquer la taille du texte
    document.documentElement.setAttribute('data-font-size', newSettings.fontSize);
    
    // Appliquer le thème de couleur
    document.documentElement.setAttribute('data-theme', newSettings.theme);
    
    // Appliquer l'animation des messages
    document.documentElement.setAttribute('data-message-animation', newSettings.messageAnimation);
    
    // Appliquer le style de police
    document.documentElement.setAttribute('data-font-style', newSettings.fontStyle);
    
    // Appliquer également à tous les éléments avec la classe message-content
    document.querySelectorAll('.message-content').forEach(el => {
      el.className = el.className.replace(/font-\w+/g, '');
      if (newSettings.fontStyle !== 'default') {
        el.classList.add(`font-${newSettings.fontStyle}`);
      }
    });
    
    // Appliquer le style de texte
    document.documentElement.setAttribute('data-text-style', newSettings.textStyle);
    document.documentElement.setAttribute('data-text-case', newSettings.textCase);
    
    // Forcer le repaint pour les thèmes
    document.body.style.display = 'none';
    document.body.offsetHeight; // Force reflow
    document.body.style.display = '';
  };

  const updateSettings = (newSettings: Partial<Settings>) => {
    const updatedSettings = { ...settings, ...newSettings };
    setSettings(updatedSettings);
    localStorage.setItem('userSettings', JSON.stringify(updatedSettings));
    applySettings(updatedSettings);
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};