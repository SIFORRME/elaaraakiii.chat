// Collection d'avatars créatifs organisés par catégories
export const avatarCategories = {
  animaux: [
    '🦊', '🐺', '🦝', '🐻', '🐨', '🐼', '🦁', '🐯', '🐱', '🐶',
    '🐭', '🐹', '🐰', '🦔', '🦌', '🦒', '🐘', '🦏', '🦛', '🐄',
    '🐷', '🐸', '🐵', '🦧', '🦎', '🐢', '🐍', '🦕', '🦖', '🐋',
    '🐳', '🐬', '🦈', '🐙', '🦑', '🦞', '🦀', '🐠', '🐟', '🐡',
    '🦋', '🐛', '🐝', '🐞', '🦗', '🕷️', '🦂', '🐜', '🦟', '🦇'
  ],
  
  espace: [
    '🚀', '👨‍🚀', '👩‍🚀', '🛸', '🌟', '⭐', '🌙', '🌞', '🪐', '🌍',
    '🌎', '🌏', '🌕', '🌖', '🌗', '🌘', '🌑', '🌒', '🌓', '🌔',
    '☄️', '🌠', '🔭', '🛰️', '👽', '🤖', '🔆', '💫', '✨', '🌌'
  ],
  
  fantasy: [
    '🧙‍♂️', '🧙‍♀️', '🧚‍♂️', '🧚‍♀️', '🧝‍♂️', '🧝‍♀️', '🧞‍♂️', '🧞‍♀️', '🧛‍♂️', '🧛‍♀️',
    '🦸‍♂️', '🦸‍♀️', '🦹‍♂️', '🦹‍♀️', '🧬', '🔮', '🎭', '👑', '💎', '⚡',
    '🔥', '❄️', '🌪️', '⛈️', '🌈', '🦄', '🐉', '🦅', '🦆', '🕊️'
  ],
  
  nourriture: [
    '🍎', '🍌', '🍊', '🍇', '🍓', '🥝', '🍑', '🥭', '🍍', '🥥',
    '🍅', '🥑', '🌶️', '🥒', '🥕', '🌽', '🥔', '🍠', '🥐', '🍞',
    '🥨', '🧀', '🥓', '🍕', '🍔', '🌭', '🥪', '🌮', '🌯', '🍜',
    '🍰', '🧁', '🍪', '🍫', '🍬', '🍭', '🍯', '☕', '🧃', '🥤'
  ],
  
  objets: [
    '⚽', '🏀', '🏈', '⚾', '🎾', '🏐', '🏓', '🏸', '🥍', '🏑',
    '🎮', '🎯', '🎲', '🎸', '🎹', '🎺', '🎷', '🥁', '🎤', '🎧',
    '📱', '💻', '⌚', '📷', '🎨', '✏️', '📝', '📚', '🔬', '🔭',
    '💡', '🔑', '🗝️', '🔓', '🔒', '⚙️', '🔧', '🔨', '⚖️', '💰'
  ],
  
  nature: [
    '🌸', '🌺', '🌻', '🌷', '🌹', '🌼', '🌲', '🌳', '🌴', '🌵',
    '🍀', '🌿', '🍃', '🌾', '🌱', '🌰', '🌊', '🏔️', '⛰️', '🗻',
    '🌋', '🏜️', '🏖️', '🏝️', '🌀', '🌪️', '⛅', '☁️', '🌤️', '⛈️'
  ],
  
  mystique: [
    '🔮', '🃏', '🎭', '👻', '💀', '🎃', '🕸️', '🦇', '🌙', '⭐',
    '✨', '💫', '🌟', '🔥', '💥', '⚡', '🌈', '🔯', '☯️', '🕉️',
    '☪️', '✝️', '☦️', '🛐', '⚛️', '💜', '💙', '💚', '💛', '🧿'
  ]
};

// Fonction pour obtenir tous les avatars
export const getAllAvatars = (): string[] => {
  return Object.values(avatarCategories).flat();
};

// Fonction pour obtenir un avatar aléatoire
export const getRandomAvatar = (): string => {
  const allAvatars = getAllAvatars();
  return allAvatars[Math.floor(Math.random() * allAvatars.length)];
};

// Fonction pour obtenir un avatar aléatoire d'une catégorie
export const getRandomAvatarFromCategory = (category: keyof typeof avatarCategories): string => {
  const categoryAvatars = avatarCategories[category];
  return categoryAvatars[Math.floor(Math.random() * categoryAvatars.length)];
};