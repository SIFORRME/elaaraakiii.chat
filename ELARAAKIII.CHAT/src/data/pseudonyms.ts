// Collection de pseudonymes créatifs et fictifs
export const pseudonymCategories = {
  aventuriers: [
    'ExploreurMystique', 'VoyageurSolitaire', 'ChasseuxTresor', 'NavigateurEtoile',
    'MarchandNomade', 'GuardienSecret', 'ChercheuxVesite', 'AventureuxSage',
    'DecouvreurAudace', 'PionerLibre', 'VagabondCurieux', 'EclaireuxBrave',
    'ConquerantPaix', 'RoutardSourire', 'VoyageuxReve', 'ExpediteuxJoie'
  ],
  
  creativs: [
    'ArtisteMystere', 'PeintreLune', 'MusicienVent', 'PoeteNuit',
    'DessinateurEtoile', 'SculpteurReve', 'PhotogSoleil', 'CreateuxMagie',
    'InventeuxCouleur', 'ReveurPinceau', 'VisionnaireArt', 'InspirateurJoie',
    'MaitreNuance', 'ConceveurIdee', 'FabriquantBonheur', 'ConstruiseurSonge'
  ],
  
  sages: [
    'PhilosopheCalme', 'MeditateuxZen', 'SageEquilibre', 'ConseillerBonte',
    'PenseuxProfond', 'ReflecteurSagesse', 'MenteuxSeren', 'EruditHumble',
    'ConteplateuxPaix', 'ChercheurSens', 'GuideuxBienveillant', 'PacifisteNoble',
    'HarmoniseuxDoux', 'EclaireuxSage', 'ApprofonditeurJuste', 'CompreneuxBon'
  ],
  
  heros: [
    'DefenseurJustice', 'ProtegeuxInnocent', 'GuardienEspoir', 'SauveteuxBrave',
    'ChampionHonneur', 'VaillantCoeur', 'CourageuxAme', 'HeroiqueEsprit',
    'NobleDefenseux', 'BravecoeurPur', 'VaillanteAme', 'CourageuseForce',
    'IntrepideVolonte', 'AudaceuxNoble', 'GenereuseEnergie', 'FierteJuste'
  ],
  
  mystiques: [
    'MagicienLune', 'EnsorceleurEtoile', 'AlchimisteMystere', 'DevineuxSecret',
    'RuneMaitre', 'SorcieuxBienveillant', 'MystiqueSage', 'EnchanteurDoux',
    'VisionnaireNuit', 'ProphetePaix', 'OracleuxVesite', 'AugureuxEspoir',
    'DivinateuxLumiere', 'IllusinisteBon', 'MerveilleuseAme', 'FaeriqueCoeur'
  ],
  
  naturels: [
    'GuardienForet', 'AmiVent', 'ChuchoteuxArbre', 'DanseuxFleur',
    'EcouteurOiseau', 'ProtecteurMer', 'AmenurRiviere', 'ChannteurMontagne',
    'EmbrasseuxSoleil', 'CaresseuxLune', 'RespireuxNature', 'VivanteTerre',
    'LibreVent', 'PureEau', 'ChaleureuseFlame', 'ApaisanteBreeze'
  ],
  
  technos: [
    'CodeuxCreatif', 'HackerEthique', 'ProgrammeuxReve', 'DevplorateuxFutur',
    'InventeurDigital', 'CyberExplorer', 'DataReveur', 'AlgoCreateur',
    'BytePenseur', 'PixelArtiste', 'CloudNavigateur', 'WebTisseux',
    'AppBatisseur', 'SiteForgeoux', 'CodeDanseur', 'TechMagicien'
  ],
  
  joyeux: [
    'RieurEternel', 'SourireContagieux', 'JoyeuxCompagnon', 'GaiFoundroyeux',
    'AmuseuxGentil', 'BouffonTendre', 'ClownBienveillant', 'FarceurDoux',
    'EspiegleSage', 'MaliceuxBon', 'DroleAmi', 'ComiqueBonte',
    'HilareCoeur', 'RejouxEsprit', 'FestifAme', 'RadieuxSoleil'
  ]
};

// Fonction pour obtenir tous les pseudonymes
export const getAllPseudonyms = (): string[] => {
  return Object.values(pseudonymCategories).flat();
};

// Fonction pour obtenir un pseudonyme aléatoire
export const getRandomPseudonym = (): string => {
  const allPseudonyms = getAllPseudonyms();
  return allPseudonyms[Math.floor(Math.random() * allPseudonyms.length)];
};

// Fonction pour obtenir un pseudonyme aléatoire d'une catégorie
export const getRandomPseudonymFromCategory = (category: keyof typeof pseudonymCategories): string => {
  const categoryPseudonyms = pseudonymCategories[category];
  return categoryPseudonyms[Math.floor(Math.random() * categoryPseudonyms.length)];
};

// Fonction pour générer un pseudonyme totalement unique
export const generateUniquePseudonym = (): string => {
  const adjectives = [
    'Mystique', 'Brillant', 'Sage', 'Rapide', 'Gentil', 'Créatif', 'Dynamique',
    'Énergique', 'Lumineux', 'Serein', 'Joyeux', 'Brave', 'Noble', 'Libre',
    'Doux', 'Fort', 'Bienveillant', 'Curieux', 'Audacieux', 'Harmonieux'
  ];
  
  const nouns = [
    'Voyageur', 'Rêveur', 'Penseur', 'Créateur', 'Gardien', 'Explorateur',
    'Artiste', 'Sage', 'Héros', 'Ami', 'Guide', 'Chercheur', 'Découvreur',
    'Protecteur', 'Inventeur', 'Magicien', 'Danser', 'Chanteur', 'Écrivain'
  ];
  
  const suffixes = [
    'Étoile', 'Lune', 'Soleil', 'Vent', 'Mer', 'Montagne', 'Forêt', 'Rivière',
    'Nuage', 'Flamme', 'Cristal', 'Perle', 'Diamant', 'Arc-en-ciel', 'Aurore'
  ];
  
  const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
  const noun = nouns[Math.floor(Math.random() * nouns.length)];
  const suffix = suffixes[Math.floor(Math.random() * suffixes.length)];
  
  return `${adj}${noun}${suffix}`;
};