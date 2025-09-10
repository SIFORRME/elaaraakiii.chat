
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  MessageCircle, 
  Users, 
  Plus, 
  Search, 
  Lock, 
  Globe, 
  Settings,
  ArrowLeft,
  ChevronRight
} from "lucide-react";
import CreateRoomDialog from "@/components/CreateRoomDialog";
import JoinPrivateRoomDialog from "@/components/JoinPrivateRoomDialog";
import { useOnlineUsers } from "@/hooks/useOnlineUsers";


type Room = {
  id: string;
  name: string;
  members: number;
  isPrivate: boolean;
  description: string;
  icon?: string;
};

const ChatHub = () => {
  const [selectedCampus, setSelectedCampus] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateRoom, setShowCreateRoom] = useState(false);
  const [showJoinRoom, setShowJoinRoom] = useState(false);
  const [createdRooms, setCreatedRooms] = useState<Room[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isHovered, setIsHovered] = useState<string | null>(null);
  const navigate = useNavigate();
  const { onlineCount } = useOnlineUsers();

  useEffect(() => {
    const campus = localStorage.getItem('selectedCampus');
    if (!campus) {
      navigate('/campus');
      return;
    }
    setSelectedCampus(campus);
    loadCreatedRooms();
    
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, [navigate]);

  const loadCreatedRooms = () => {
    const rooms: Room[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith('room_')) {
        try {
          const roomData = JSON.parse(localStorage.getItem(key) || '{}');
          if (roomData.id && roomData.name) {
            rooms.push({
              id: roomData.id,
              name: roomData.name,
              members: roomData.members || 0,
              isPrivate: roomData.isPrivate || false,
              description: roomData.description || 'Salon personnalisé',
              icon: roomData.icon
            });
          }
        } catch (error) {
          console.error('Error parsing room data:', error);
        }
      }
    }
    setCreatedRooms(rooms);
  };

  const getCampusName = (campusId: string): string => {
    const campusMap: Record<string, string> = {
      ' El nakheel': 'El Nakheel',
      'issill': 'Issill', 
      'anglo': 'Anglo',
      'izdihar': 'El Izdiharr',
      'all': 'Tous les campus'
    };
    return campusMap[campusId] || campusId;
  };

  const getCampusColor = (campusId: string): string => {
    const colorMap: Record<string, string> = {
      ' El nakheel': 'bg-gradient-to-r from-emerald-500 to-teal-600',
      'issill': 'bg-gradient-to-r from-orange-500 to-amber-600',
      'anglo': 'bg-gradient-to-r from-amber-500 to-yellow-600',
      'izdiharr': 'bg-gradient-to-r from-purple-500 to-indigo-600',
      'all': 'bg-gradient-to-r from-blue-500 to-indigo-600'
    };
    return colorMap[campusId] || 'bg-gradient-to-r from-gray-500 to-gray-600';
  };

  const defaultPublicRooms: Room[] = [
    {
      id: 'global',
      name: `Chat Global - ${getCampusName(selectedCampus)}`,
      members: Math.floor(onlineCount * 0.6),
      isPrivate: false,
      description: 'Discussion générale du campus',
      icon: '🌍'
    },
    {
      id: 'study',
      name: 'Aide aux devoirs',
      members: Math.floor(onlineCount * 0.2),
      isPrivate: false,
      description: 'Entraide scolaire et partage de connaissances',
      icon: '📚'
    },
    {
      id: 'events',
      name: 'Événements & Sorties',
      members: Math.floor(onlineCount * 0.15),
      isPrivate: false,
      description: 'Organiser des activités et événements',
      icon: '🎉'
    },
    {
      id: 'tech',
      name: 'Tech & Gaming',
      members: Math.floor(onlineCount * 0.1),
      isPrivate: false,
      description: 'Discussions sur la technologie et les jeux vidéo',
      icon: '🎮'
    }
  ];

  const publicRooms = [
    ...defaultPublicRooms,
    ...createdRooms.filter(room => !room.isPrivate)
  ];

  const filteredRooms = publicRooms.filter(room =>
    room.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    room.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const joinRoom = (roomId: string) => {
    navigate(`/chat/${roomId}`);
  };

  const handleRoomCreated = () => {
    loadCreatedRooms();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500 flex items-center justify-center">
          <div className="w-4 h-4 bg-blue-500 rounded-full animate-pulse"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <header className="bg-white/90 backdrop-blur-md shadow-sm border-b sticky top-0 z-10 transition-all duration-300">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate('/campus')}
                className="text-gray-600 hover:bg-gray-100 transition-colors duration-200"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Changer de campus
              </Button>
              
              <div className="flex items-center gap-3 cursor-default hover:scale-[1.02] transition-transform duration-200">
                <div className={`w-10 h-10 rounded-full ${getCampusColor(selectedCampus)} flex items-center justify-center text-white shadow-md animate-[spin_4s_linear_infinite]`}>
                  {selectedCampus.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">
                    {getCampusName(selectedCampus)}
                  </h1>
                  <p className="text-sm text-gray-500 flex items-center gap-1">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    {onlineCount} connectés
                  </p>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
  <Button
    variant="outline"
    size="sm"
    onClick={() => navigate('/contactez-nous')}
    className="group relative overflow-hidden border border-blue-100 bg-white text-blue-600 hover:text-blue-700 hover:border-blue-200 hover:bg-blue-50/50 transition-all duration-300 shadow-sm hover:shadow-md"
  >
    <div className="flex items-center justify-center">
      {/* Icône de contact animée */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:scale-110"
      >
        <path d="M21.5 12H16c-.7 2-2 3-4 3s-3.3-1-4-3H2.5" />
        <path d="M5.5 5.1L2 12v6c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9a2 2 0 0 0-3.5 0v0Z" />
      </svg>
      
      {/* Texte avec effet de soulignement */}
      <span className="relative">
        Contactez-nous
        <span className="absolute bottom-0 left-0 w-0 h-px bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
      </span>
    </div>
    
    {/* Effet de fond au survol */}
    <span className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
  </Button>
</div>

           <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => navigate('/settings')}
                className="hover:bg-gray-50 transition-colors duration-200"
              >
                <Settings className="w-4 h-4 mr-2" />
                Paramètres
              </Button>
            </div>

          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <section className="flex flex-col md:flex-row gap-4 mb-8 animate-fade-in">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Rechercher un salon..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 focus-visible:ring-2 focus-visible:ring-blue-500/50 transition-all duration-200"
            />
          </div>
          
          <div className="flex gap-2 flex-wrap justify-center md:justify-start animate-fade-in delay-100">
            <Button 
              onClick={() => navigate('/secret-garden')}
              className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white shadow-md hover:shadow-lg transition-all duration-300 group"
            >
              <span className="group-hover:scale-110 transition-transform duration-200">💌</span> Jardin Secret
            </Button>
            
            <Button 
              onClick={() => navigate('/guess-game')}
              className="bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white shadow-md hover:shadow-lg transition-all duration-300 group"
            >
              <span className="group-hover:scale-110 transition-transform duration-200">🎭</span> Qui suis-je ?
            </Button>
            
            <Button 
              onClick={() => setShowCreateRoom(true)}
              className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 group"
            >
              <Plus className="w-4 h-4 mr-2 group-hover:rotate-90 transition-transform duration-300" />
              Créer salon
            </Button>
            
            <Button 
              variant="outline" 
              onClick={() => setShowJoinRoom(true)}
              className="border-gray-300 hover:bg-gray-50 shadow-sm hover:shadow-md transition-all duration-300"
            >
              <Lock className="w-4 h-4 mr-2" />
              Rejoindre privé
            </Button>
          </div>
        </section>

        <section className="mb-8 animate-fade-in delay-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <div className="animate-[spin_4s_linear_infinite]">
              <Globe className="w-6 h-6 text-blue-500" />
            </div>
            Salons publics ({filteredRooms.length})
          </h2>
          
          {filteredRooms.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRooms.map((room, index) => (
                <div 
                  key={room.id}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                  onMouseEnter={() => setIsHovered(room.id)}
                  onMouseLeave={() => setIsHovered(null)}
                >
                  <Card 
                    className="cursor-pointer hover:shadow-lg transition-all duration-300 border-gray-200 hover:border-blue-200 relative overflow-hidden h-full hover:-translate-y-1"
                    onClick={() => joinRoom(room.id)}
                  >
                    <div className={`absolute top-0 right-0 w-16 h-16 ${getCampusColor(selectedCampus)} opacity-10 -z-0`}></div>
                    
                    <CardHeader className="pb-3 relative z-10">
                      <CardTitle className="text-lg flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {room.icon && (
                            <span className={`text-xl transition-transform duration-300 ${isHovered === room.id ? 'rotate-[15deg]' : ''}`}>
                              {room.icon}
                            </span>
                          )}
                          <span className="truncate">{room.name}</span>
                        </div>
                        <Badge 
                          variant="secondary" 
                          className="ml-2 bg-white/90 backdrop-blur-sm border"
                        >
                          {room.members}
                        </Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="relative z-10">
                      <p className="text-sm text-gray-600 mb-4 line-clamp-2">{room.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <Users className="w-4 h-4" />
                          <span>{room.members} membres</span>
                        </div>
                        <div className={`flex items-center gap-1 transition-all duration-300 ${isHovered === room.id ? 'translate-x-1 opacity-100' : 'opacity-80'}`}>
                          {room.members > 0 && (
                            <>
                              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                              <span className="text-xs text-gray-500">en ligne</span>
                            </>
                          )}
                          <ChevronRight className="w-4 h-4 ml-1 text-blue-500" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-lg border border-dashed border-gray-300 animate-fade-in">
              <Search className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-lg font-medium text-gray-900">Aucun salon trouvé</h3>
              <p className="mt-1 text-gray-500">
                {searchQuery ? `Aucun résultat pour "${searchQuery}"` : 'Aucun salon disponible pour le moment'}
              </p>
              <Button 
                onClick={() => setShowCreateRoom(true)}
                className="mt-4 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white"
              >
                <Plus className="w-4 h-4 mr-2" />
                Créer un salon
              </Button>
            </div>
          )}
        </section>

        <section>
  <div className="flex justify-center mb-8">
    <button
      onClick={() => {navigate('/election')
        setShowCreateRoom(true);
        // Animation au clic
        const btn = document.getElementById('royal-btn');
        if (btn) {
          btn.classList.add('animate-royal-click');
          setTimeout(() => btn.classList.remove('animate-royal-click'), 1000);
        }
      }}
      id="royal-btn"
      className="relative overflow-hidden royal-button min-w-[220px] group"
    >
      {/* Fond animé */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-300 via-amber-400 to-yellow-600 opacity-90 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      {/* Effet de lumière */}
      <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
      
      {/* Contenu principal */}
      
      
      {/* Couronne animée */}
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        
      </div>
      
      {/* Paillettes */}
      {[...Array(5)].map((_, i) => (
        <div 
          key={i}
          className={`absolute sparkle-${i} text-yellow-200 opacity-0 group-hover:opacity-100 transition-opacity duration-700`}
          style={{
            top: `${Math.random() * 60 + 20}%`,
            left: `${Math.random() * 80 + 10}%`,
            fontSize: `${Math.random() * 10 + 14}px`,
            transitionDelay: `${i * 100}ms`
          }}
        >
          ✨
        </div>
      ))}
      
      {/* Animation de clic (couronne volante) */}
      <div className="absolute crown-animation hidden -top-20 left-1/2 -translate-x-1/2 text-4xl">
        👑
      </div>
    </button>
  </div>
</section>

<style >{`
  .royal-button {
    border: none;
    border-radius: 12px;
    box-shadow: 0 4px 15px rgba(234, 179, 8, 0.4);
    transition: all 0.3s ease;
  }
  
  .royal-button:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(234, 179, 8, 0.6);
  }
  
  .royal-button:active {
    transform: translateY(1px);
  }
  
  .text-shadow {
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  }
  
  @keyframes royalClick {
    0% { transform: scale(1); }
    50% { transform: scale(1.05); }
    100% { transform: scale(1); }
  }
  
  @keyframes crownFly {
    0% { transform: translate(-50%, 0); opacity: 1; }
    100% { transform: translate(-50%, -100px); opacity: 0; }
  }
  
  .animate-royal-click {
    animation: royalClick 0.5s ease;
  }
  
  .animate-royal-click .crown-animation {
    display: block;
    animation: crownFly 1s ease-out forwards;
  }
`}</style>

        <footer className="mt-12 text-center border-t pt-6 animate-fade-in delay-300">
          <div className="flex flex-wrap justify-center gap-4 mb-4">
            <div className="hover:scale-105 transition-transform duration-200">
              <Badge variant="outline" className="text-gray-600 bg-white/90 backdrop-blur-sm">
                <MessageCircle className="w-4 h-4 mr-1" />
                Discussion anonyme
              </Badge>
            </div>
            <div className="hover:scale-105 transition-transform duration-200">
              <Badge variant="outline" className="text-gray-600 bg-white/90 backdrop-blur-sm">
                <Lock className="w-4 h-4 mr-1" />
                Modération active
              </Badge>
            </div>
            <div className="hover:scale-105 transition-transform duration-200">
              <Badge variant="outline" className="text-gray-600 bg-white/90 backdrop-blur-sm">
                <Users className="w-4 h-4 mr-1" />
                Communauté bienveillante
              </Badge>
            </div>
          </div>
          <p className="text-sm text-gray-500">
            Plateforme indépendante créée par des étudiants pour les étudiants
          </p>
        </footer>
      </main>

      <CreateRoomDialog 
        open={showCreateRoom} 
        onOpenChange={setShowCreateRoom}
        onRoomCreated={handleRoomCreated}
      />
      
      <JoinPrivateRoomDialog 
        open={showJoinRoom} 
        onOpenChange={setShowJoinRoom}
      />
    </div>
  );
};

export default ChatHub;