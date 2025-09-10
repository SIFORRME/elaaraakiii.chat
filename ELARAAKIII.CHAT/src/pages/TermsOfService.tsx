
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Scale, Shield, Users } from "lucide-react";

const TermsOfService = () => {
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
            <Scale className="w-6 h-6" />
            <span className="font-semibold">Conditions d'utilisation</span>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6">
          <Card className="border-red-200 bg-red-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-red-600" />
                Accès strictement réservé
              </CardTitle>
            </CardHeader>
            <CardContent className="prose max-w-none text-red-700">
              <div className="bg-red-100 p-4 rounded-lg mb-4">
                <p className="font-bold text-lg mb-2">⚠️ MENTION LÉGALE IMPORTANTE</p>
                <p className="mb-3">
                  Cette application est réservée <strong>uniquement aux élèves de l'école Elaraki</strong>, 
                  âgés de <strong>13 ans ou plus</strong>.
                </p>
                <p className="mb-3">
                  En accédant à ce chat, vous confirmez être un(e) élève <strong>actif(ve)</strong> 
                  et respecter la charte d'utilisation.
                </p>
                <p className="font-semibold">
                  Toute tentative d'accès externe ou usurpation d'identité est strictement interdite.
                </p>
              </div>
              <p className="mb-4">
                <strong>elaaraKiii.chat</strong> est une plateforme de discussion indépendante 
                créée pour faciliter les échanges entre étudiants. Cette application n'est 
                <strong> pas officiellement affiliée</strong> aux établissements scolaires 
                El Araki (El Nakhil, Issil, Anglo, El Izdihar).
              </p>
              <p className="text-sm font-medium">
                Les élèves sont responsables des contenus qu'ils partagent de manière anonyme.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5 text-app-orange" />
                Anonymat et pseudonymes
              </CardTitle>
            </CardHeader>
            <CardContent className="prose max-w-none text-gray-700">
              <ul className="space-y-2">
                <li>Tous les utilisateurs communiquent via des <strong>pseudonymes générés automatiquement</strong></li>
                <li>Aucune information personnelle identifiable n'est collectée ou stockée</li>
                <li>Les modérateurs peuvent accéder à des identifiants techniques hachés pour sanctionner les comportements inappropriés</li>
                <li>Votre pseudonyme change automatiquement à chaque nouvelle session</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Règles de conduite</CardTitle>
            </CardHeader>
            <CardContent className="prose max-w-none text-gray-700">
              <p className="font-semibold mb-3">Il est strictement interdit de :</p>
              <ul className="space-y-2">
                <li>Harceler, insulter ou discriminer d'autres utilisateurs</li>
                <li>Partager du contenu pornographique, violent ou illégal</li>
                <li>Faire du spam ou envoyer des messages répétitifs</li>
                <li>Usurper l'identité d'autrui ou révéler des informations personnelles</li>
                <li>Contourner les systèmes de modération</li>
                <li>Promouvoir des activités illégales ou dangereuses</li>
              </ul>
              
              <p className="mt-4">
                <strong>Sanctions :</strong> Les violations peuvent entraîner des restrictions 
                temporaires ou permanentes d'accès à la plateforme.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Modération et sécurité</CardTitle>
            </CardHeader>
            <CardContent className="prose max-w-none text-gray-700">
              <ul className="space-y-2">
                <li><strong>Filtrage automatique :</strong> Les messages sont analysés par IA pour détecter le contenu inapproprié</li>
                <li><strong>Signalements :</strong> Chaque utilisateur peut signaler du contenu problématique</li>
                <li><strong>Score de réputation :</strong> Système de points pour encourager les comportements positifs</li>
                <li><strong>Limitation de fréquence :</strong> Maximum 5 messages par 10 secondes par utilisateur</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Responsabilités</CardTitle>
            </CardHeader>
            <CardContent className="prose max-w-none text-gray-700">
              <p className="mb-3">
                <strong>Utilisateurs :</strong> Vous êtes responsables de vos messages et devez 
                respecter les règles de la communauté. Vous vous engagez à utiliser la plateforme 
                de manière respectueuse et constructive.
              </p>
              
              <p>
                <strong>Plateforme :</strong> Nous nous efforçons de maintenir un environnement 
                sûr mais ne pouvons garantir l'absence totale de contenu inapproprié. Nous nous 
                réservons le droit de modifier ou suspendre le service à tout moment.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Contact et support</CardTitle>
            </CardHeader>
            <CardContent className="prose max-w-none text-gray-700">
              <p>
                Pour toute question, signalement ou demande de support, contactez-nous à :
                <br />
                <strong>hello@elaarakiii.chat</strong>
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

export default TermsOfService;
