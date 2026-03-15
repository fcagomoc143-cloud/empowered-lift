import { FC, useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useVisualPreferences } from "@/components/VisualPreferenceProvider";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Brain, Shield, Sparkles, Play, Pause, Zap, Eye, Activity } from "lucide-react";

interface HollywoodHomePageProps {
  userProfile?: {
    name?: string;
    photo?: string;
    age?: number;
  };
}

// Spectacular Holographic Health Avatar Component (CSS-Powered)
const HealthAvatar: FC<{ healthData: any; isActive: boolean }> = ({ healthData, isActive }) => {
  return (
    <div className="relative w-80 h-80 flex items-center justify-center">
      {/* Central Holographic Sphere */}
      <motion.div
        className={`w-48 h-48 rounded-full relative ${
          isActive 
            ? 'bg-gradient-to-br from-purple-500/20 via-pink-500/20 to-blue-500/20' 
            : 'bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-indigo-600/10'
        } backdrop-blur-lg border border-white/20`}
        animate={isActive ? {
          rotate: 360,
          scale: [1, 1.05, 1],
          boxShadow: [
            '0 0 50px rgba(139, 92, 246, 0.3)',
            '0 0 80px rgba(236, 72, 153, 0.4)',
            '0 0 50px rgba(139, 92, 246, 0.3)'
          ]
        } : { rotate: 0, scale: 1 }}
        transition={{
          rotate: { duration: 8, repeat: Infinity, ease: "linear" },
          scale: { duration: 3, repeat: Infinity },
          boxShadow: { duration: 2, repeat: Infinity }
        }}
      >
        {/* Inner Energy Core */}
        <motion.div
          className="absolute inset-4 rounded-full bg-gradient-to-br from-purple-400/30 to-pink-400/30"
          animate={isActive ? {
            scale: [0.8, 1.2, 0.8],
            opacity: [0.3, 0.8, 0.3]
          } : {}}
          transition={{ duration: 2, repeat: Infinity }}
        />
        
        {/* Health Metrics Display */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <motion.div 
              className="text-3xl font-bold"
              animate={{ color: ['#8B5CF6', '#EC4899', '#3B82F6', '#8B5CF6'] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              {healthData.heartRate}
            </motion.div>
            <div className="text-xs opacity-80">BPM</div>
          </div>
        </div>
      </motion.div>

      {/* Orbiting Health Data Elements */}
      {isActive && (
        <>
          {/* Heart Rate Orb */}
          <motion.div
            className="absolute w-8 h-8 rounded-full bg-red-500 flex items-center justify-center"
            animate={{
              rotate: 360,
              x: [100, 0, -100, 0, 100],
              y: [0, 100, 0, -100, 0]
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          >
            <Heart className="w-4 h-4 text-white" />
          </motion.div>
          
          {/* Temperature Orb */}
          <motion.div
            className="absolute w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center"
            animate={{
              rotate: -360,
              x: [-80, -40, 80, 40, -80],
              y: [60, -60, -60, 60, 60]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          >
            <Activity className="w-4 h-4 text-white" />
          </motion.div>
          
          {/* Wellness Orb */}
          <motion.div
            className="absolute w-8 h-8 rounded-full bg-green-500 flex items-center justify-center"
            animate={{
              rotate: 360,
              x: [0, -100, 0, 100, 0],
              y: [-80, 0, 80, 0, -80]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          >
            <Zap className="w-4 h-4 text-white" />
          </motion.div>
        </>
      )}
    </div>
  );
};

// Cinematic Background Environment
const CinematicEnvironment: FC<{ theme: string }> = ({ theme }) => {
  return (
    <div className="fixed inset-0 overflow-hidden">
      {/* Dynamic Gradient Background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${
        theme === 'genZ' ? 'from-purple-900 via-pink-900 to-indigo-900' :
        theme === 'millennial' ? 'from-indigo-900 via-purple-900 to-blue-900' :
        theme === 'genX' ? 'from-blue-900 via-indigo-900 to-purple-900' :
        'from-purple-900 via-indigo-900 to-blue-900'
      }`} />
      
      {/* Animated Particles */}
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full opacity-30"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            transition={{
              duration: Math.random() * 20 + 10,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}
      </div>
      
      {/* Holographic Grid */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
    </div>
  );
};

// AI Empowerment Coach Interface
const AIEmpowermentCoach: FC<{ isActive: boolean; onToggle: () => void }> = ({ isActive, onToggle }) => {
  const [coachMessage, setCoachMessage] = useState("");
  const [isThinking, setIsThinking] = useState(false);

  useEffect(() => {
    if (isActive) {
      generateEmpowermentMessage();
    }
  }, [isActive]);

  const generateEmpowermentMessage = async () => {
    setIsThinking(true);
    try {
      // Use Anthropic for personalized empowerment coaching
      const response = await fetch('/api/ai/empowerment-coaching', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          context: 'daily_empowerment',
          userMood: 'confident',
          timeOfDay: new Date().getHours()
        })
      });
      
      if (response.ok) {
        const data = await response.json();
        setCoachMessage(data.message || "You are powerful beyond measure. Today is your day to shine!");
      } else {
        setCoachMessage("You are unstoppable! Your potential knows no bounds.");
      }
    } catch (error) {
      setCoachMessage("Believe in yourself - you have everything you need to succeed!");
    }
    setIsThinking(false);
  };

  return (
    <motion.div
      className="fixed bottom-20 right-4 z-50"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="max-w-sm backdrop-blur-lg bg-white/10 border-white/20">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <motion.div
              className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center"
              animate={{ rotate: isThinking ? 360 : 0 }}
              transition={{ duration: 2, repeat: isThinking ? Infinity : 0 }}
            >
              <Brain className="w-6 h-6 text-white" />
            </motion.div>
            
            <div className="flex-1">
              <h3 className="text-white font-semibold mb-2">Your AI Empowerment Coach</h3>
              {isThinking ? (
                <div className="text-white/80 text-sm">
                  <motion.span
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    Crafting your personalized empowerment message...
                  </motion.span>
                </div>
              ) : (
                <p className="text-white/90 text-sm leading-relaxed">{coachMessage}</p>
              )}
              
              <Button
                variant="ghost"
                size="sm"
                onClick={generateEmpowermentMessage}
                className="mt-2 text-white/80 hover:text-white"
              >
                <Sparkles className="w-4 h-4 mr-1" />
                New Message
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

// Predictive Safety Network
const SafetyNetwork: FC<{ isActive: boolean }> = ({ isActive }) => {
  const [safetyScore, setSafetyScore] = useState(92);
  const [nearbyUsers, setNearbyUsers] = useState(12);

  useEffect(() => {
    if (isActive) {
      // Simulate real-time safety updates
      const interval = setInterval(() => {
        setSafetyScore(prev => Math.min(100, prev + Math.random() * 2 - 1));
        setNearbyUsers(prev => Math.max(0, prev + Math.floor(Math.random() * 3 - 1)));
      }, 3000);

      return () => clearInterval(interval);
    }
  }, [isActive]);

  return (
    <motion.div
      className="fixed top-20 left-4 z-50"
      initial={{ opacity: 0, x: -100 }}
      animate={{ opacity: isActive ? 1 : 0, x: isActive ? 0 : -100 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="backdrop-blur-lg bg-white/10 border-white/20">
        <CardContent className="p-4">
          <div className="flex items-center gap-3 mb-3">
            <Shield className="w-6 h-6 text-green-400" />
            <h3 className="text-white font-semibold">Safety Network</h3>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-white/80">Safety Score</span>
              <motion.span
                className="text-green-400 font-bold"
                key={safetyScore}
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
              >
                {safetyScore.toFixed(0)}%
              </motion.span>
            </div>
            
            <div className="w-full bg-white/20 rounded-full h-2">
              <motion.div
                className="bg-gradient-to-r from-green-400 to-emerald-500 h-full rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: `${safetyScore}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            
            <div className="flex justify-between text-sm">
              <span className="text-white/80">Nearby Support</span>
              <motion.span
                className="text-blue-400 font-bold"
                key={nearbyUsers}
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
              >
                {nearbyUsers} users
              </motion.span>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

const HollywoodHomePage: FC<HollywoodHomePageProps> = ({ userProfile }) => {
  const { preferences } = useVisualPreferences();
  const [isHealthAvatarActive, setIsHealthAvatarActive] = useState(true);
  const [isCoachActive, setIsCoachActive] = useState(true);
  const [isSafetyActive, setIsSafetyActive] = useState(true);
  const [currentExperience, setCurrentExperience] = useState(0);

  // Mock health data for demonstration
  const healthData = {
    heartRate: 72,
    temperature: 98.6,
    stressLevel: 25,
    activity: "calm"
  };

  const experiences = [
    "Holographic Health Visualization",
    "AI Empowerment Coaching",
    "Predictive Safety Network",
    "Immersive 3D Environment"
  ];

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Cinematic Background */}
      <CinematicEnvironment theme={preferences.theme || 'genZ'} />
      
      {/* Main Holographic Display */}
      <div className="absolute inset-0 flex items-center justify-center">
        <HealthAvatar healthData={healthData} isActive={isHealthAvatarActive} />
      </div>

      {/* Experience Selection Panel */}
      <motion.div
        className="absolute top-1/2 left-8 transform -translate-y-1/2 z-40"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1 }}
      >
        <Card className="backdrop-blur-lg bg-white/10 border-white/20">
          <CardContent className="p-6">
            <h2 className="text-white text-xl font-bold mb-4">Experience Centers</h2>
            <div className="space-y-3">
              {experiences.map((experience, index) => (
                <motion.button
                  key={index}
                  className={`w-full text-left p-3 rounded-lg transition-all ${
                    currentExperience === index
                      ? 'bg-white/20 text-white border border-white/30'
                      : 'text-white/70 hover:bg-white/10 hover:text-white'
                  }`}
                  onClick={() => setCurrentExperience(index)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center gap-3">
                    {index === 0 && <Heart className="w-5 h-5" />}
                    {index === 1 && <Brain className="w-5 h-5" />}
                    {index === 2 && <Shield className="w-5 h-5" />}
                    {index === 3 && <Sparkles className="w-5 h-5" />}
                    <span className="text-sm font-medium">{experience}</span>
                  </div>
                </motion.button>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Dynamic Control Panel */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-40"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
      >
        <Card className="backdrop-blur-lg bg-white/10 border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsHealthAvatarActive(!isHealthAvatarActive)}
                className="text-white hover:bg-white/20"
              >
                {isHealthAvatarActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                Health Avatar
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsCoachActive(!isCoachActive)}
                className="text-white hover:bg-white/20"
              >
                <Brain className="w-4 h-4 mr-1" />
                AI Coach
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsSafetyActive(!isSafetyActive)}
                className="text-white hover:bg-white/20"
              >
                <Shield className="w-4 h-4 mr-1" />
                Safety Network
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* AI Empowerment Coach */}
      <AnimatePresence>
        {isCoachActive && (
          <AIEmpowermentCoach
            isActive={isCoachActive}
            onToggle={() => setIsCoachActive(!isCoachActive)}
          />
        )}
      </AnimatePresence>

      {/* Predictive Safety Network */}
      <SafetyNetwork isActive={isSafetyActive} />

      {/* Floating Action Indicators */}
      <motion.div
        className="fixed top-8 right-8 z-50"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2 }}
      >
        <div className="flex flex-col gap-2">
          <motion.div
            className="w-3 h-3 bg-green-400 rounded-full"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.div
            className="w-3 h-3 bg-blue-400 rounded-full"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          />
          <motion.div
            className="w-3 h-3 bg-purple-400 rounded-full"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
          />
        </div>
      </motion.div>
    </div>
  );
};

export default HollywoodHomePage;