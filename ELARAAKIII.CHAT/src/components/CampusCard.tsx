
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Users, ArrowRight } from "lucide-react";

interface Campus {
  id: string;
  name: string;
  description: string;
  color: string;
  students: number;
  image: string;
  badge: string | null;
}

interface CampusCardProps {
  campus: Campus;
  onSelect: () => void;
}

const CampusCard = ({ campus, onSelect }: CampusCardProps) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const getBadgeColor = (badge: string | null) => {
    switch (badge) {
      case 'Populaire':
        return 'bg-green-500';
      case 'Nouveau':
        return 'bg-blue-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <Card
      className="group cursor-pointer overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-2 bg-white border-0 shadow-lg"
      onClick={onSelect}
    >
      <div className="relative">
        {/* Image du campus */}
        <div className="relative h-48 bg-gray-200 overflow-hidden">
          {!imageError ? (
            <img
              src={campus.image}
              alt={`Campus ${campus.name}`}
              className={`w-full h-full object-cover transition-all duration-300 group-hover:scale-110 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center">
              <div className={`w-20 h-20 ${campus.color} rounded-full flex items-center justify-center text-white text-3xl font-bold`}>
                {campus.name[0]}
              </div>
            </div>
          )}
          
          {/* Loading spinner */}
          {!imageLoaded && !imageError && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-app-navy"></div>
            </div>
          )}

          {/* Badge */}
          {campus.badge && (
            <div className={`absolute top-3 right-3 ${getBadgeColor(campus.badge)} text-white px-2 py-1 rounded-full text-xs font-semibold shadow-lg`}>
              {campus.badge}
            </div>
          )}

          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent group-hover:from-black/40 transition-all duration-300" />
          
          {/* Nom du campus en overlay */}
          <div className="absolute bottom-4 left-4 right-4">
            <h3 className="text-white text-xl font-bold mb-1 drop-shadow-lg">
              {campus.name}
            </h3>
          </div>
        </div>
      </div>

      <CardContent className="p-4">
        <p className="text-slate-600 text-sm mb-3 line-clamp-2">
          {campus.description}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 bg-slate-100 px-3 py-1 rounded-full">
            <Users className="w-4 h-4 text-slate-600" />
            <span className="text-sm font-medium text-slate-700">
              {campus.students} en ligne
            </span>
          </div>
          
          <div className="flex items-center gap-2 text-app-navy group-hover:translate-x-1 transition-transform duration-300">
            <span className="text-sm font-medium">Rejoindre</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CampusCard;
