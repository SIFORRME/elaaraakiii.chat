import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Users, ArrowRight, Star, ChevronRight, Shield, Heart, MessageSquare, Globe, Search, Info, BookOpen, GraduationCap, School, Bookmark, Award, LayoutGrid } from "lucide-react";
import { useOnlineUsers } from "@/hooks/useOnlineUsers";

const useDebounce = (value: string, delay: number = 300) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

const CampusSelection = () => {
  const [selectedCampus, setSelectedCampus] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('all');
  const navigate = useNavigate();
  
  const debouncedSearchTerm = useDebounce(searchTerm, 300);
  
  const { onlineCount: nakhilCount } = useOnlineUsers('nakhil');
  const { onlineCount: issilCount } = useOnlineUsers('issil');
  const { onlineCount: angloCount } = useOnlineUsers('anglo');
  const { onlineCount: izdiharCount } = useOnlineUsers('izdihar');
  const { onlineCount: allCount } = useOnlineUsers('all');

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const campuses = [
    {
      id: ' El nakheel',
      name: 'El Nakheel',
      description: '',
      color: 'from-emerald-500 to-teal-600',
      gradient: 'bg-gradient-to-br from-yellow-500 to-teal-600',
      students: nakhilCount,
      image: '/images/campus-tech.jpg',
      icon: "🚀",
      badge: { text: 'Populaire', color: 'bg-amber-400' },
      tags: [],
      features: ['']
    },
    {
      id: 'issill',
      name: 'Issill',
      description: '',
      color: 'from-orange-500 to-amber-600',
      gradient: 'bg-gradient-to-br from-orange-500 to-amber-600',
      students: issilCount,
      image: "/images/campus-arts.jpg",
      icon: "🎈",
      badge: null,
      tags: [],
      features: ['']
    },
    {
      id: 'anglo',
      name: 'Anglo',
      description: '',
      color: 'from-yellow-500 to-amber-500',
      gradient: 'bg-gradient-to-br from-purple-500 to-amber-500',
      students: angloCount,
      image: '/images/campus-langues.jpg',
      icon: "🌍",
      badge: { text: 'Nouveau', color: 'bg-blue-400' },
      tags: [],
      features: ['']
    },
    {
      id: 'El izdiharr',
      name: 'El Izdiharr',
      description: '',
      color: 'from-purple-500 to-indigo-600',
      gradient: 'bg-gradient-to-br from-purple-500 to-indigo-600',
      students: izdiharCount,
      image: '/images/campus-science.jpg',
      icon: "✨",
      badge: null,
      tags: [],
      features: ['']
    }
  ];

  const filteredCampuses = campuses.filter(campus => {
    const matchesSearch = campus.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) || 
                         campus.description.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
                         campus.tags.some(tag => tag.toLowerCase().includes(debouncedSearchTerm.toLowerCase()));
    
    if (activeFilter === 'popular') {
      return matchesSearch && campus.badge?.text === 'Populaire';
    } else if (activeFilter === 'new') {
      return matchesSearch && campus.badge?.text === 'Nouveau';
    } else if (activeFilter === 'busy') {
      return matchesSearch && campus.students > 50;
    }
    
    return matchesSearch;
  });

  const handleCampusSelect = (campusId: string) => {
    setSelectedCampus(campusId);
    localStorage.setItem('selectedCampus', campusId);
    navigate('/hub');
  };

  const handleAllCampusSelect = () => {
    setSelectedCampus('all');
    localStorage.setItem('selectedCampus', 'all');
    navigate('/hub');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-4 md:p-8 relative overflow-hidden">
      {/* Éléments décoratifs */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Motifs d'écoles */}
        {[...Array(12)].map((_, i) => (
          <School
            key={`school-${i}`}
            className="absolute text-blue-100/40"
            size={Math.random() * 40 + 20}
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: 0.3,
              transform: `rotate(${Math.random() * 360}deg)`
            }}
          />
        ))}
        
        {/* Effets de lumière */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 -right-20 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl"></div>
      </div>

      {/* Loading Screen */}
      {isLoading ? (
        <div className="fixed inset-0 bg-white/90 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="flex flex-col items-center">
            <div className="animate-spin rounded-full h-20 w-20 border-t-4 border-b-4 border-blue-500 mb-4"></div>
            <div className="flex gap-1">
              <span className="text-blue-600 font-medium">Chargement des campus</span>
              <span className="animate-pulse">...</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Header avec animation */}
          <div className="text-center mb-12 animate-fade-in">
            <div className="flex justify-center mb-6">
              <div className="relative transition-all duration-500 hover:scale-105 hover:rotate-3">
                <img 
                  src="/images/Logoo.png" 
                  alt="elaaraKiii.chat" 
                  className="w-32 h-32 shadow-xl ring-4 ring-white/70 rounded-2xl"
                />
                <div className="absolute -top-2 -right-2 bg-indigo-600 text-white text-xs font-bold px-2 py-1 rounded-full animate-pulse flex items-center gap-1">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                  </span>
                  en ligne
                </div>
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 animate-text-gradient">
              Sélectionnez votre campus
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Rejoignez votre communauté étudiante et découvrez un espace d'échange unique
            </p>
            
            {/* Animation de livres */}
            <div className="flex justify-center mt-6 gap-4 opacity-50">
              <Bookmark className="text-blue-400 animate-float" style={{ animationDelay: '0s' }} />
              <BookOpen className="text-indigo-400 animate-float" style={{ animationDelay: '0.3s' }} />
              <Award className="text-amber-400 animate-float" style={{ animationDelay: '0.6s' }} />
            </div>
          </div>

          {/* Barre de recherche et filtres */}
          <div className="mb-10 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="relative max-w-2xl mx-auto mb-6">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-4 border border-gray-300 rounded-xl bg-white/90 backdrop-blur-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg transition-all duration-300 hover:shadow-md"
                placeholder="Rechercher un campus..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {[
                { id: 'all', label: 'Tous les campus', icon: <LayoutGrid className="w-4 h-4" />, color: 'bg-blue-600' },
                { id: 'popular', label: 'Populaires', icon: <Star className="w-4 h-4" />, color: 'bg-amber-500' },
                { id: 'new', label: 'Nouveautés', icon: (
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                  </span>
                ), color: 'bg-green-500' },
                { id: 'busy', label: 'Très actifs', icon: <Users className="w-4 h-4" />, color: 'bg-purple-500' }
              ].map((filter) => (
                <button
                  key={filter.id}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                    activeFilter === filter.id 
                      ? `${filter.color} text-white shadow-md hover:shadow-lg` 
                      : 'bg-white text-gray-700 hover:bg-gray-100 shadow-sm'
                  }`}
                  onClick={() => setActiveFilter(filter.id)}
                >
                  {filter.icon}
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          {/* Global Campus Card */}
          <div className="mb-10 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <div 
              className="relative overflow-hidden rounded-2xl shadow-xl cursor-pointer transition-all hover:-translate-y-1 hover:shadow-2xl group"
              onClick={handleAllCampusSelect}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-blue-600 opacity-90 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute inset-0 bg-[url('/images/world-map.png')] bg-cover opacity-10 group-hover:opacity-20 transition-opacity"></div>
              
              {/* Effet de particules */}
              <div className="absolute inset-0 opacity-20">
                {[...Array(20)].map((_, i) => (
                  <div 
                    key={`particle-${i}`}
                    className="absolute rounded-full bg-white"
                    style={{
                      width: `${Math.random() * 4 + 1}px`,
                      height: `${Math.random() * 4 + 1}px`,
                      top: `${Math.random() * 100}%`,
                      left: `${Math.random() * 100}%`,
                      animation: `float ${Math.random() * 10 + 5}s linear infinite`,
                      animationDelay: `${Math.random() * 5}s`
                    }}
                  />
                ))}
              </div>
              
              <Card className="border-0 bg-transparent backdrop-blur-sm">
                <CardContent className="p-6 relative z-10">
                  <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-6">
                      <div className="w-20 h-20 rounded-xl bg-white/10 border-2 border-white/30 flex items-center justify-center text-white text-3xl shadow-lg group-hover:bg-white/20 transition-all">
                        <Globe className="w-10 h-10" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-1">Tous les campus</h3>
                        <p className="text-blue-100">Communauté globale inter-campus</p>
                        <div className="flex gap-2 mt-2">
                          <span className="text-xs bg-white/20 text-white px-2 py-1 rounded-full">🌍 International</span>
                          <span className="text-xs bg-white/20 text-white px-2 py-1 rounded-full">💬 Discussions</span>
                          <span className="text-xs bg-white/20 text-white px-2 py-1 rounded-full">🤝 Rencontres</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30">
                        <Users className="w-4 h-4 text-white" />
                        <span className="font-semibold text-white">{allCount} connectés</span>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-indigo-600 transition-colors">
                        <ChevronRight className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Campus Grid */}
          {filteredCampuses.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 animate-fade-in" style={{ animationDelay: '0.4s' }}>
              {filteredCampuses.map((campus) => (
                <div
                  key={campus.id}
                  id={campus.id}
                  className="transition-all hover:scale-[1.02] group"
                >
                  <div 
                    onClick={() => handleCampusSelect(campus.id)}
                    className="relative h-96 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
                  >
                    {/* Overlay coloré */}
                    <div className={`absolute inset-0 bg-gradient-to-t ${campus.color}/90 via-transparent to-transparent z-10`} />
                    
                    {/* Image de fond */}
                    <img 
                      src={campus.image} 
                      alt={campus.name}
                      className="w-full h-full object-cover absolute inset-0 transition-transform duration-500 group-hover:scale-110"
                    />
                    
                    {/* Badge */}
                    {campus.badge && (
                      <div className="absolute top-4 right-4 z-20 animate-bounce" style={{ animationDelay: '0.5s' }}>
                        <span className={`${campus.badge.color} text-xs font-bold px-3 py-1 rounded-full shadow-md flex items-center gap-1`}>
                          {campus.badge.text === 'Populaire' && <Star className="w-3 h-3" />}
                          {campus.badge.text === 'Nouveau' && (
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                            </span>
                          )}
                          {campus.badge.text}
                        </span>
                      </div>
                    )}
                    
                    {/* Contenu */}
                    <div className="relative z-20 h-full flex flex-col justify-end p-6">
                      {/* Icône */}
                      <div className={`absolute top-6 left-6 w-14 h-14 rounded-lg ${campus.gradient} flex items-center justify-center text-white text-2xl shadow-lg transition-transform group-hover:rotate-12`}>
                        {campus.icon}
                      </div>
                      
                      <div className="mt-auto">
                        <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-blue-300 transition-colors">
                          {campus.name}
                        </h3>
                        <p className="text-sm text-gray-200 mb-4">{campus.description}</p>
                        
                        <div className="flex flex-wrap gap-2 mb-4">
                          {campus.features.slice(0, 2).map((feature, i) => (
                            <span key={i} className="text-xs bg-white/20 text-white px-2 py-1 rounded-full">
                              {feature}
                            </span>
                          ))}
                          {campus.features.length > 2 && (
                            <span className="text-xs bg-white/20 text-white px-2 py-1 rounded-full">
                              +{campus.features.length - 2} autres
                            </span>
                          )}
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-sm text-white/90">
                            <Users className="w-4 h-4" />
                            <span>{campus.students} étudiants en ligne</span>
                          </div>
                          
                          <button className="mt-4 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white py-2 px-4 rounded-lg border border-white/20 transition-all flex items-center justify-center gap-2">
                            Rejoindre <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-xl shadow-sm animate-fade-in">
              <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                <Search className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-medium text-gray-900 mb-2">Aucun campus trouvé</h3>
              <p className="text-gray-500 max-w-md mx-auto">
                Aucun campus ne correspond à votre recherche. Essayez avec d'autres termes ou consultez tous nos campus.
              </p>
              <button 
                onClick={() => {
                  setSearchTerm('');
                  setActiveFilter('all');
                }}
                className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Réinitialiser la recherche
              </button>
            </div>
          )}

          {/* Features Footer */}
          <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-md p-8 max-w-4xl mx-auto border border-gray-200 animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <h3 className="text-2xl font-bold text-center mb-8 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
              Pourquoi rejoindre votre campus ?
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: <MessageSquare className="w-6 h-6" />,
                  title: "Discussions sécurisées",
                  description: "Échangez anonymement avec vos pairs dans un environnement modéré et bienveillant.",
                  color: "blue"
                },
                {
                  icon: <BookOpen className="w-6 h-6" />,
                  title: "Ressources partagées",
                  description: "Accédez à des notes de cours, annales d'examens et ressources pédagogiques.",
                  color: "green"
                },
                {
                  icon: <GraduationCap className="w-6 h-6" />,
                  title: "Réseau professionnel",
                  description: "Connectez-vous avec des anciens étudiants et des professionnels de votre domaine.",
                  color: "purple"
                }
              ].map((feature, index) => (
                <div 
                  key={index}
                  className="flex flex-col items-center text-center p-6 bg-white/50 rounded-xl border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all"
                  style={{ borderColor: `var(--${feature.color}-200)` }}
                >
                  <div className={`w-16 h-16 rounded-full bg-${feature.color}-50 flex items-center justify-center text-${feature.color}-600 mb-4 shadow-sm`}>
                    {feature.icon}
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">{feature.title}</h4>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-12 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100 relative overflow-hidden">
              {/* Effet de lumière */}
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-200/20 rounded-full blur-3xl pointer-events-none"></div>
              
              <div className="flex flex-col md:flex-row items-center gap-6 relative z-10">
                <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                  <Info className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Vous ne trouvez pas votre campus ?</h4>
                  <p className="text-gray-600 text-sm">
                    Notre plateforme est en constante évolution. Si votre campus n'est pas encore disponible, 
                    contactez-nous pour nous le faire savoir et nous l'ajouterons dès que possible.
                  </p>
                </div>
                <button className="mt-4 md:mt-0 md:ml-auto px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap shadow-md hover:shadow-lg">
                  Proposer un campus
                </button>
              </div>
            </div>
            
            <div className="mt-8 pt-6 border-t border-gray-100 text-center">
              <p className="text-xs text-gray-400">
                Plateforme indépendante créée par des étudiants pour les étudiants
              </p>
              <div className="flex justify-center gap-4 mt-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-amber-400 animate-pulse" style={{ animationDelay: `${i * 0.1}s` }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Styles globaux pour les animations */}
      <style >{`
        @keyframes float {
          0% { transform: translateY(0) rotate(0deg); }
          100% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes text-gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out forwards;
        }
        .animate-text-gradient {
          background-size: 200% auto;
          animation: text-gradient 3s linear infinite;
        }
        .animate-float {
          animation: float 3s ease-in-out infinite alternate;
        }
      `}</style>
    </div>
  );
};

export default CampusSelection;