import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Shield, AlertTriangle, Users, Eye } from "lucide-react";

const ConditionsUtilisation = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate(-1)}
              className="text-gray-600 hover:text-blue-600"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour
            </Button>
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Conditions d'Utilisation
                </h1>
                <p className="text-sm text-gray-600">
                  Règles et conditions pour un espace sûr et respectueux
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {/* Principe général */}
        <Card className="bg-white/70 backdrop-blur-sm border-blue-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-blue-800">
              <Users className="w-6 h-6" />
              Notre Mission
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-gray-700">
            <p className="text-lg font-medium text-blue-700">
              Créer un espace sûr, respectueux et bienveillant pour tous les étudiants.
            </p>
            <p>
              Notre plateforme de chat anonyme est conçue pour permettre aux étudiants de s'exprimer librement 
              tout en maintenant un environnement positif et sécurisé. Nous nous engageons à protéger tous 
              nos utilisateurs contre le cyberharcèlement et les comportements inappropriés.
            </p>
          </CardContent>
        </Card>

        {/* Règles strictes */}
        <Card className="bg-red-50/70 backdrop-blur-sm border-red-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-red-800">
              <AlertTriangle className="w-6 h-6" />
              Règles Strictes - Tolérance Zéro
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-gray-700">
            <div className="bg-red-100 p-4 rounded-lg border-l-4 border-red-500">
              <h3 className="font-bold text-red-800 mb-3">🚫 STRICTEMENT INTERDIT :</h3>
              <ul className="space-y-2 text-red-700">
                <li>• <strong>Cyberharcèlement</strong> sous toutes ses formes</li>
                <li>• <strong>Insultes, injures</strong> et propos dégradants</li>
                <li>• <strong>Menaces</strong> et intimidations</li>
                <li>• <strong>Racisme, homophobie, sexisme</strong> et toute forme de discrimination</li>
                <li>• <strong>Harcèlement sexuel</strong> et contenu à caractère sexuel non désiré</li>
                <li>• <strong>Divulgation d'informations personnelles</strong> d'autrui</li>
                <li>• <strong>Spam</strong> et messages répétitifs</li>
                <li>• <strong>Contenu illégal</strong> ou encourageant des activités illégales</li>
              </ul>
            </div>

            <div className="bg-yellow-100 p-4 rounded-lg border-l-4 border-yellow-500">
              <h3 className="font-bold text-yellow-800 mb-3">⚠️ COMPORTEMENTS DÉCONSEILLÉS :</h3>
              <ul className="space-y-2 text-yellow-700">
                <li>• Débats politiques ou religieux agressifs</li>
                <li>• Propos irrespectueux envers les professeurs ou l'administration</li>
                <li>• Partage de rumeurs ou de fausses informations</li>
                <li>• Sollicitation commerciale non autorisée</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Modération automatique */}
        <Card className="bg-purple-50/70 backdrop-blur-sm border-purple-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-purple-800">
              <Eye className="w-6 h-6" />
              Modération Automatique
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-gray-700">
            <div className="bg-purple-100 p-4 rounded-lg">
              <h3 className="font-bold text-purple-800 mb-3">🤖 Comment ça fonctionne :</h3>
              <ul className="space-y-2">
                <li>• <strong>Analyse en temps réel</strong> : Chaque message est vérifié avant publication</li>
                <li>• <strong>Détection intelligente</strong> : Notre système reconnaît les insultes en français, anglais et darija</li>
                <li>• <strong>Blocage immédiat</strong> : Les messages inappropriés sont automatiquement supprimés</li>
                <li>• <strong>Remplacement du contenu</strong> : Les messages bloqués sont remplacés par un avertissement</li>
              </ul>
            </div>

            <div className="bg-blue-100 p-4 rounded-lg">
              <h3 className="font-bold text-blue-800 mb-3">📊 Suivi des violations :</h3>
              <ul className="space-y-2">
                <li>• Chaque tentative de message inapproprié est enregistrée</li>
                <li>• Un compteur de violations est maintenu pour chaque utilisateur</li>
                <li>• Les patterns de comportement sont analysés</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Sanctions */}
        <Card className="bg-orange-50/70 backdrop-blur-sm border-orange-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-orange-800">
              <Shield className="w-6 h-6" />
              Système de Sanctions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-gray-700">
            <div className="bg-orange-100 p-4 rounded-lg border-l-4 border-orange-500">
              <h3 className="font-bold text-orange-800 mb-3">📋 Progression des sanctions :</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="bg-yellow-500 text-white px-2 py-1 rounded text-sm font-bold">1er</span>
                  <span>Premier message inapproprié → Suppression + Avertissement</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="bg-orange-500 text-white px-2 py-1 rounded text-sm font-bold">2e</span>
                  <span>Deuxième violation → Suppression + Avertissement renforcé</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="bg-red-500 text-white px-2 py-1 rounded text-sm font-bold">3e</span>
                  <span>Troisième violation en 24h → <strong>SUSPENSION 24 HEURES</strong></span>
                </div>
              </div>
            </div>

            <div className="bg-red-100 p-4 rounded-lg border-l-4 border-red-500">
              <h3 className="font-bold text-red-800 mb-3">🚨 Violations graves :</h3>
              <p className="text-red-700">
                Certains comportements (menaces, contenu illégal, harcèlement sévère) peuvent entraîner 
                une <strong>suspension immédiate</strong> sans avertissement préalable.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card className="bg-green-50/70 backdrop-blur-sm border-green-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-green-800">
              <AlertTriangle className="w-6 h-6" />
              Notifications et Transparence
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-gray-700">
            <div className="space-y-3">
              <p>
                <strong>🔔 Notification immédiate :</strong> Vous recevrez une notification chaque fois 
                qu'un de vos messages est supprimé par la modération.
              </p>
              <p>
                <strong>📧 Message type :</strong> "Votre message a été supprimé car il ne respecte pas 
                nos conditions d'utilisation concernant le respect et la bienveillance."
              </p>
              <p>
                <strong>⚖️ Transparence :</strong> Vous pouvez voir combien de violations vous avez 
                accumulées dans les dernières 24 heures.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Anonymat et respect */}
        <Card className="bg-indigo-50/70 backdrop-blur-sm border-indigo-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-indigo-800">
              <Eye className="w-6 h-6" />
              Anonymat et Responsabilité
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-gray-700">
            <div className="space-y-3">
              <p>
                <strong>🎭 Anonymat préservé :</strong> Votre identité reste totalement anonyme. 
                Nous ne stockons aucune information personnelle permettant de vous identifier.
              </p>
              <p>
                <strong>🔒 Responsabilité :</strong> L'anonymat ne donne pas le droit d'être irrespectueux. 
                Chaque utilisateur est responsable de ses propos.
              </p>
              <p>
                <strong>⚡ Sessions temporaires :</strong> Votre session est temporaire et liée à votre 
                navigateur. Fermer le navigateur = nouvelle session.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Contact et réclamation */}
        <Card className="bg-gray-50/70 backdrop-blur-sm border-gray-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-gray-800">
              <Users className="w-6 h-6" />
              Contact et Réclamations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-gray-700">
            <div className="space-y-3">
              <p>
                <strong>📞 Support :</strong> Si vous pensez qu'une sanction a été appliquée par erreur, 
                vous pouvez nous contacter via les canaux officiels de votre campus.
              </p>
              <p>
                <strong>🔍 Révision :</strong> Chaque réclamation est examinée par notre équipe dans les 48h.
              </p>
              <p>
                <strong>📝 Amélioration continue :</strong> Vos retours nous aident à améliorer notre 
                système de modération.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Acceptation */}
        <Card className="bg-blue-50/70 backdrop-blur-sm border-blue-200">
          <CardContent className="text-center py-6">
            <p className="text-lg font-medium text-blue-800 mb-4">
              En utilisant cette plateforme, vous acceptez ces conditions d'utilisation.
            </p>
            <p className="text-gray-600 mb-6">
              Ensemble, créons un espace numérique bienveillant et respectueux pour tous ! 🌟
            </p>
            <Button 
              onClick={() => navigate(-1)}
              className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white px-8 py-2"
            >
              J'ai lu et j'accepte les conditions
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ConditionsUtilisation;