
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Shield, Eye, Database, Lock } from "lucide-react";

const PrivacyPolicy = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 pt-6">
          <Button
            variant="ghost"
            onClick={() => navigate('/')}
            className="text-gray-600"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour
          </Button>
          
          <div className="flex items-center gap-2 text-app-navy">
            <Shield className="w-6 h-6" />
            <span className="font-semibold">Politique de confidentialité</span>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="w-5 h-5 text-app-green" />
                Notre engagement pour votre vie privée
              </CardTitle>
            </CardHeader>
            <CardContent className="prose max-w-none text-gray-700">
              <p>
                <strong>elaaraKiii.chat</strong> a été conçu avec la confidentialité comme 
                priorité absolue. Notre objectif est de créer un espace de discussion 
                complètement anonyme où les étudiants peuvent échanger librement sans 
                crainte pour leur vie privée.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="w-5 h-5 text-app-orange" />
                Données que nous NE collectons PAS
              </CardTitle>
            </CardHeader>
            <CardContent className="prose max-w-none text-gray-700">
              <ul className="space-y-2">
                <li>❌ Nom, prénom ou toute information d'identité</li>
                <li>❌ Adresse e-mail ou numéro de téléphone</li>
                <li>❌ Adresse IP en clair</li>
                <li>❌ Géolocalisation précise</li>
                <li>❌ Données biométriques</li>
                <li>❌ Historique de navigation externe</li>
                <li>❌ Liens vers les réseaux sociaux</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="w-5 h-5 text-app-yellow" />
                Données techniques minimales
              </CardTitle>
            </CardHeader>
            <CardContent className="prose max-w-none text-gray-700">
              <p className="mb-3">Nous collectons uniquement les données techniques nécessaires au fonctionnement :</p>
              
              <ul className="space-y-2">
                <li>✅ <strong>Identifiant de session haché :</strong> ID anonyme généré pour chaque session</li>
                <li>✅ <strong>Campus sélectionné :</strong> Pour filtrer les salons de discussion</li>
                <li>✅ <strong>Messages :</strong> Contenu des discussions (sans lien vers l'identité)</li>
                <li>✅ <strong>Horodatage :</strong> Pour organiser les conversations</li>
                <li>✅ <strong>Score de réputation :</strong> Pour la modération automatique</li>
              </ul>
              
              <p className="mt-3">
                <strong>Important :</strong> Toutes ces données sont anonymisées et ne peuvent 
                pas être reliées à votre identité réelle.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Sécurité et chiffrement</CardTitle>
            </CardHeader>
            <CardContent className="prose max-w-none text-gray-700">
              <ul className="space-y-2">
                <li><strong>HTTPS/TLS :</strong> Toutes les communications sont chiffrées</li>
                <li><strong>Hachage SHA-256 :</strong> Les identifiants sont hachés de manière irréversible</li>
                <li><strong>Mots de passe salons :</strong> Chiffrés avec bcrypt</li>
                <li><strong>Serveurs sécurisés :</strong> Infrastructure protégée contre les intrusions</li>
                <li><strong>Pas de cookies tiers :</strong> Aucun tracking publicitaire</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Modération et logs</CardTitle>
            </CardHeader>
            <CardContent className="prose max-w-none text-gray-700">
              <p className="mb-3">
                Pour assurer la sécurité de la communauté, nous conservons des logs anonymes :
              </p>
              
              <ul className="space-y-2">
                <li>Messages signalés (sans lien vers l'identité de l'auteur)</li>
                <li>Actions de modération prises</li>
                <li>Statistiques d'usage anonymisées</li>
                <li>Tentatives d'abus détectées par l'IA</li>
              </ul>
              
              <p className="mt-3">
                Ces logs sont conservés maximum 30 jours et utilisés uniquement pour 
                améliorer les systèmes de modération.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Partage de données</CardTitle>
            </CardHeader>
            <CardContent className="prose max-w-none text-gray-700">
              <p className="font-semibold text-red-600 mb-3">
                Nous ne vendons, ne louons, ni ne partageons JAMAIS vos données.
              </p>
              
              <p>
                Les seules exceptions seraient des obligations légales explicites 
                (sur demande judiciaire), mais étant donné l'anonymat complet de 
                notre système, nous n'aurions de toute façon aucune donnée personnelle 
                à fournir.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Vos droits</CardTitle>
            </CardHeader>
            <CardContent className="prose max-w-none text-gray-700">
              <ul className="space-y-2">
                <li><strong>Anonymat complet :</strong> Pas de compte à supprimer</li>
                <li><strong>Données minimales :</strong> Nous n'avons pas de données personnelles vous concernant</li>
                <li><strong>Transparence :</strong> Cette politique explique exactement ce que nous faisons</li>
                <li><strong>Contact :</strong> hello@elaarakiii.chat pour toute question</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Modifications de cette politique</CardTitle>
            </CardHeader>
            <CardContent className="prose max-w-none text-gray-700">
              <p>
                Toute modification de cette politique sera annoncée sur la plateforme 
                avec un préavis de 30 jours. La version mise à jour sera toujours 
                accessible depuis le menu principal.
              </p>
            </CardContent>
          </Card>

          <div className="text-center py-6">
            <p className="text-sm text-gray-500">
              Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
