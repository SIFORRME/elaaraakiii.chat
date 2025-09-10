
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, MessageSquare, Users, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import AgeVerificationDialog from "@/components/AgeVerificationDialog";

const SplashScreen = () => {
  const navigate = useNavigate();
  const [showVerification, setShowVerification] = useState(false);

  useEffect(() => {
    // Vérifier si l'utilisateur a déjà été vérifié
    const verification = localStorage.getItem('elaraki_verification');
    if (verification) {
      const data = JSON.parse(verification);
      // Vérifier si la vérification n'est pas trop ancienne (30 jours)
      const thirtyDaysAgo = Date.now() - (30 * 24 * 60 * 60 * 1000);
      if (data.timestamp > thirtyDaysAgo) {
        return; // L'utilisateur est déjà vérifié
      }
    }
  }, []);

  const handleStart = () => {
    // Vérifier si l'utilisateur a déjà été vérifié
    const verification = localStorage.getItem('elaraki_verification');
    if (verification) {
      const data = JSON.parse(verification);
      const thirtyDaysAgo = Date.now() - (30 * 24 * 60 * 60 * 1000);
      if (data.timestamp > thirtyDaysAgo) {
        navigate('/campus');
        return;
      }
    }
    
    // Sinon, montrer la vérification
    setShowVerification(true);
  };

  const handleVerificationAccept = () => {
    setShowVerification(false);
    navigate('/campus');
  };

  const floatingBubbles = Array.from({ length: 12 }).map((_, i) => ({
    id: i,
    size: Math.random() * 20 + 10,
    left: Math.random() * 100,
    delay: Math.random() * 5,
    duration: Math.random() * 10 + 10
  }));

  // Animation des oiseaux
  const flyingBirds = Array.from({ length: 8 }).map((_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 40 + 10,
    delay: Math.random() * 10,
    duration: Math.random() * 15 + 20,
    size: Math.random() * 0.5 + 0.8,
    emoji: ['🐦', '🕊️', '🦅', '🐤'][Math.floor(Math.random() * 4)]
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 overflow-hidden relative flex items-center justify-center p-4">
      {/* Bubbles background animation */}
      {floatingBubbles.map((bubble) => (
        <motion.div
          key={bubble.id}
          className="absolute rounded-full bg-white/10 backdrop-blur-sm"
          style={{
            width: `${bubble.size}px`,
            height: `${bubble.size}px`,
            left: `${bubble.left}%`,
            bottom: '-50px'
          }}
          initial={{ y: 0, opacity: 0 }}
          animate={{ 
            y: typeof window !== 'undefined' ? -window.innerHeight - 100 : -800,
            opacity: [0, 0.5, 0],
            x: Math.random() > 0.5 ? Math.random() * 50 : -Math.random() * 50
          }}
          transition={{
            duration: bubble.duration,
            delay: bubble.delay,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      ))}

      {/* Flying birds animation */}
      {flyingBirds.map((bird) => (
        <motion.div
          key={`bird-${bird.id}`}
          className="absolute text-2xl z-20 pointer-events-none"
          style={{
            left: `${bird.left}%`,
            top: `${bird.top}%`,
            fontSize: `${bird.size}rem`
          }}
          initial={{ x: -100, opacity: 0 }}
          animate={{ 
            x: typeof window !== 'undefined' ? window.innerWidth + 100 : 1200,
            opacity: [0, 1, 1, 0],
            y: [0, -20, 10, -15, 5]
          }}
          transition={{
            duration: bird.duration,
            delay: bird.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          {bird.emoji}
        </motion.div>
      ))}

      {/* Light effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/20 rounded-full filter blur-3xl opacity-30 animate-pulse" />
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-indigo-500/20 rounded-full filter blur-3xl opacity-40" />
        <div className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-purple-500/10 rounded-full filter blur-3xl opacity-20 animate-pulse delay-1000" />
      </div>

      {/* Main content */}
      <motion.div 
        className="text-center max-w-md mx-auto z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Animated logo */}
        <motion.div 
          className="mb-8 flex justify-center"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
          <div className="relative">
            <div className="w-32 h-32 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-3xl shadow-2xl shadow-indigo-500/50 flex items-center justify-center relative overflow-hidden">
              {/* Shine effect */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />
              
              {/* Logo image with floating animation */}
              <motion.img 
                src="/images/Logoo.png" 
                alt="elaaraKiii.chat" 
                className="w-40 h-40 object-contain"
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </div>
            
            {/* Online badge with pulse animation */}
            <motion.div 
              className="absolute -top-2 -right-2 bg-emerald-500 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: "spring" }}
            >
              <motion.span 
                className="w-2 h-2 bg-white rounded-full mr-1"
                animate={{ opacity: [0.2, 1, 0.2] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              en ligne
            </motion.div>
          </div>
        </motion.div>

        {/* Title with shimmer effect */}
        <motion.h1 
          className="text-5xl font-extrabold mb-6 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <span className="inline-block">
            elaaraKiii
            <motion.span 
              className="text-white/70"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              .chat
            </motion.span>
          </span>
        </motion.h1>

        {/* Slogan with typing effect */}
        <motion.p 
          className="text-lg text-slate-300 mb-8 font-light tracking-wide"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.05 }}
          >
            {"Exprime-toi librement. Anonymement. Ensemble.".split("").map((char, i) => (
              <motion.span 
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {char}
              </motion.span>
            ))}
          </motion.span>
        </motion.p>

        {/* Main button with hover effects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <Button
            onClick={handleStart}
            size="lg"
            className="relative overflow-hidden group bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-6 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl hover:shadow-indigo-500/30 transition-all duration-300"
          >
            <span className="relative z-10 flex items-center">
              Commencer
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </span>
            
            {/* Button shine effect */}
            <span className="absolute inset-0 bg-gradient-to-r from-white/30 via-white/0 to-white/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform -translate-x-full group-hover:translate-x-full" />
          </Button>
        </motion.div>

        {/* Features indicators */}
        <motion.div 
          className="mt-12 grid grid-cols-3 gap-4 text-sm font-medium text-slate-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <div className="flex flex-col items-center gap-2 p-3 bg-white/5 rounded-lg backdrop-blur-sm hover:bg-white/10 transition-colors">
            <MessageSquare className="w-5 h-5 text-indigo-300" />
            <span>Chat anonyme</span>
          </div>
          <div className="flex flex-col items-center gap-2 p-3 bg-white/5 rounded-lg backdrop-blur-sm hover:bg-white/10 transition-colors">
            <Shield className="w-5 h-5 text-green-300" />
            <span>Sécurisé</span>
          </div>
          <div className="flex flex-col items-center gap-2 p-3 bg-white/5 rounded-lg backdrop-blur-sm hover:bg-white/10 transition-colors">
            <Users className="w-5 h-5 text-purple-300" />
            <span>Communauté</span>
          </div>
        </motion.div>

        {/* Footer note */}
        <motion.p 
          className="mt-8 text-xs text-slate-400/80"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          Plateforme indépendante créée par des étudiants pour les étudiants
          <Sparkles className="inline ml-1 w-3 h-3 text-yellow-300" />
        </motion.p>
      </motion.div>

      {/* Dialog de vérification d'âge */}
      <AgeVerificationDialog 
        open={showVerification}
        onAccept={handleVerificationAccept}
      />
    </div>
  );
};

export default SplashScreen;
