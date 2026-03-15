import { FC, useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useVisualPreferences } from "@/components/VisualPreferenceProvider";
import { Play, Pause, Volume2, VolumeX, X, Camera, Upload, Sparkles, SkipBack, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { professionalVoiceService } from "@/services/ProfessionalVoiceService";

interface ProfessionalVideoIntroProps {
  isOpen: boolean;
  onComplete: () => void;
  userProfile?: string | null;
}

const ProfessionalVideoIntro: FC<ProfessionalVideoIntroProps> = ({
  isOpen,
  onComplete,
  userProfile
}) => {
  const { preferences } = useVisualPreferences();
  const [currentScene, setCurrentScene] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showProfileUpload, setShowProfileUpload] = useState(false);
  const [tempProfile, setTempProfile] = useState<string | null>(userProfile || null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Professional cinematic scenes with comprehensive empowering narratives
  const cinematicScenes = [
    {
      id: 0,
      title: "The Daily Struggle Ends Today",
      narrative: "Every morning, millions of women face the same frustrating ritual. Uncomfortable bras that dig into skin, slip constantly, and never provide the support you deserve.",
      visual: "struggle",
      duration: 6000,
      background: "from-red-900/80 via-pink-900/60 to-purple-900/40"
    },
    {
      id: 1,
      title: "The Hidden Pain We All Know",
      narrative: "Back pain from poor support. Shoulder grooves from tight straps. Constant adjustments throughout the day. You've endured this for too long, and you deserve so much better.",
      visual: "pain",
      duration: 6000,
      background: "from-orange-900/80 via-red-900/60 to-pink-900/40"
    },
    {
      id: 2,
      title: "Revolutionary Science Arrives",
      narrative: "Introducing EmpowerLift - the world's first magnetic lift bra with artificial intelligence. Patent-pending technology that learns your body and adapts in real-time.",
      visual: "innovation", 
      duration: 6000,
      background: "from-blue-900/80 via-purple-900/60 to-pink-900/40"
    },
    {
      id: 3,
      title: "Personalized Just for You",
      narrative: `${tempProfile ? 'Your personal transformation journey begins now' : 'Upload your photo to unlock a truly personalized experience'}. AI technology crafts the perfect fit for YOUR unique body shape and lifestyle.`,
      visual: "personal",
      duration: 6500,
      background: "from-green-900/80 via-blue-900/60 to-purple-900/40"
    },
    {
      id: 4,
      title: "Comfort Beyond Your Dreams",
      narrative: "Imagine a bra that feels like a gentle, supportive hug all day long. No underwire torture. No strap adjustments. Just pure, blissful comfort that moves with you.",
      visual: "comfort",
      duration: 6000,
      background: "from-teal-900/80 via-blue-900/60 to-purple-900/40"
    },
    {
      id: 5,
      title: "Confidence That Radiates",
      narrative: "When your body feels supported and comfortable, your confidence soars. You walk taller, smile brighter, and embrace every moment with newfound self-assurance.",
      visual: "confidence",
      duration: 6000,
      background: "from-yellow-900/80 via-orange-900/60 to-red-900/40"
    },
    {
      id: 6,
      title: "Health and Wellness Revolution",
      narrative: "EmpowerLift monitors your health metrics, tracks your posture, and provides insights that help you live your healthiest, most empowered life every single day.",
      visual: "health",
      duration: 6000,
      background: "from-emerald-900/80 via-teal-900/60 to-blue-900/40"
    },
    {
      id: 7,
      title: "Join the Movement",
      narrative: "Thousands of women have already transformed their daily comfort and confidence. Now it's your turn to experience the revolutionary difference that changes everything.",
      visual: "community",
      duration: 6000,
      background: "from-violet-900/80 via-purple-900/60 to-pink-900/40"
    },
    {
      id: 8,
      title: "Your Empowerment Begins Now",
      narrative: "This is more than just a bra. This is your gateway to a life of comfort, confidence, and empowerment. Your revolutionary EmpowerLift journey starts today.",
      visual: "empowerment",
      duration: 6000,
      background: "from-purple-900/80 via-pink-900/60 to-indigo-900/40"
    }
  ];

  const totalDuration = cinematicScenes.reduce((sum, scene) => sum + scene.duration, 0);

  // Sequential Professional ElevenLabs voice synthesis - WAIT for completion
  const speakNarrative = async (text: string): Promise<void> => {
    if (isMuted) return;
    
    try {
      // Stop any existing voice immediately
      window.speechSynthesis.cancel();
      
      console.log('🎙️ Generating professional voice for:', text.substring(0, 50) + '...');
      
      // Use professional ElevenLabs voice service
      const audioBuffer = await professionalVoiceService.generatePremiumVoice(text);
      
      if (audioBuffer) {
        // AWAIT the actual audio playback completion before continuing
        await professionalVoiceService.playAudioBuffer(audioBuffer);
        console.log('✅ Professional voice completed successfully');
      } else {
        console.log('🔄 Voice generation failed - continuing silently');
      }
      
    } catch (error) {
      console.error('❌ Voice generation failed:', error);
    }
  };

  // Auto-advance scenes - DISABLED to let voice complete first
  useEffect(() => {
    if (!isPlaying || !isOpen) return;

    // Don't auto-advance - let voice complete naturally
    // Scene changes will be triggered by voice completion
    
    return () => {
      if (intervalRef.current) {
        clearTimeout(intervalRef.current);
      }
    };
  }, [currentScene, isPlaying, isOpen]);

  // Progress tracking
  useEffect(() => {
    if (!isPlaying || !isOpen) return;

    const progressInterval = setInterval(() => {
      setProgress(prev => {
        const increment = (100 / totalDuration) * 100;
        const newProgress = prev + increment;
        return newProgress >= 100 ? 100 : newProgress;
      });
    }, 100);

    return () => clearInterval(progressInterval);
  }, [isPlaying, isOpen, totalDuration]);

  // Speak narrative when scene changes - SEQUENTIAL VOICE ONLY
  useEffect(() => {
    if (isPlaying && isOpen && !isMuted) {
      // Cancel ANY existing speech immediately
      window.speechSynthesis.cancel();
      
      const scene = cinematicScenes[currentScene];
      if (scene) {
        // Wait a moment to ensure cancellation, then speak with AWAIT
        const playVoiceAndAdvance = async () => {
          await speakNarrative(scene.narrative);
          
          // After voice completes, advance to next scene
          setTimeout(() => {
            if (currentScene < cinematicScenes.length - 1) {
              setCurrentScene(prev => prev + 1);
            } else {
              handleComplete();
            }
          }, 1000); // 1 second pause between scenes
        };
        
        setTimeout(() => {
          playVoiceAndAdvance();
        }, 200);
      }
    }
    
    // Cleanup when component unmounts or scene changes
    return () => {
      window.speechSynthesis.cancel();
    };
  }, [currentScene, isPlaying, isOpen, isMuted]);

  const handleProfileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageData = e.target?.result as string;
        setTempProfile(imageData);
        localStorage.setItem('empowerLift_userProfile', imageData);
        setShowProfileUpload(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleComplete = () => {
    window.speechSynthesis.cancel();
    if (intervalRef.current) {
      clearTimeout(intervalRef.current);
    }
    onComplete();
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
    if (isPlaying) {
      // Pause any ongoing speech
      window.speechSynthesis.cancel();
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    if (!isMuted) {
      // Cancel any ongoing speech when muting
      window.speechSynthesis.cancel();
    }
  };

  const handleRewind = () => {
    // Stop current voice and go back to previous scene
    window.speechSynthesis.cancel();
    if (currentScene > 0) {
      setCurrentScene(prev => prev - 1);
    } else {
      setCurrentScene(0); // Stay at first scene
    }
  };

  const handleStop = () => {
    // Stop everything and go back to beginning
    window.speechSynthesis.cancel();
    setCurrentScene(0);
    setIsPlaying(false);
    setProgress(0);
  };

  if (!isOpen) return null;

  const currentSceneData = cinematicScenes[currentScene];

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Cinematic Background */}
        <div className={`absolute inset-0 bg-gradient-to-br ${currentSceneData?.background || 'from-purple-900 via-pink-900 to-indigo-900'}`}>
          {/* Dynamic Floating Elements */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(30)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-white/20 rounded-full"
                animate={{
                  x: [Math.random() * window.innerWidth, Math.random() * window.innerWidth],
                  y: [Math.random() * window.innerHeight, Math.random() * window.innerHeight],
                  opacity: [0.2, 0.8, 0.2],
                }}
                transition={{
                  duration: 8 + Math.random() * 4,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{
                  left: Math.random() * 100 + "%",
                  top: Math.random() * 100 + "%"
                }}
              />
            ))}
          </div>
        </div>

        {/* Main Content Container */}
        <div className="relative z-10 w-full max-w-4xl mx-auto px-8">
          {/* Progress Bar */}
          <div className="absolute top-8 left-8 right-8">
            <Progress value={progress} className="h-2 bg-white/20" />
          </div>

          {/* Close Button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={handleComplete}
            className="absolute top-8 right-8 text-white hover:bg-white/20"
          >
            <X className="w-6 h-6" />
          </Button>

          {/* Scene Content */}
          <motion.div
            key={currentScene}
            className="text-center space-y-8"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.8 }}
          >
            {/* Profile Integration */}
            {tempProfile && currentScene === 2 && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="mx-auto w-32 h-32 rounded-full border-4 border-white/50 overflow-hidden mb-8"
              >
                <img 
                  src={tempProfile} 
                  alt="Your Profile" 
                  className="w-full h-full object-cover"
                />
              </motion.div>
            )}

            {/* Scene Title */}
            <motion.h1
              className="text-5xl md:text-7xl font-bold text-white leading-tight"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              {currentSceneData?.title}
            </motion.h1>

            {/* Scene Narrative */}
            <motion.p
              className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
            >
              {currentSceneData?.narrative}
            </motion.p>

            {/* Profile Upload Prompt */}
            {!tempProfile && currentScene === 2 && (
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2, duration: 0.8 }}
                className="space-y-4"
              >
                <label htmlFor="video-profile-upload" className="cursor-pointer">
                  <Button
                    size="lg"
                    className="bg-white/20 hover:bg-white/30 text-white border-2 border-white/50 backdrop-blur-sm"
                  >
                    <Camera className="w-5 h-5 mr-2" />
                    Add Your Photo for Personalization
                  </Button>
                </label>
                <input
                  id="video-profile-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleProfileUpload}
                  className="hidden"
                />
              </motion.div>
            )}

            {/* Visual Enhancement Elements */}
            <motion.div
              className="flex justify-center space-x-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 0.8 }}
            >
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-3 h-3 bg-white/60 rounded-full"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.6, 1, 0.6]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.3
                  }}
                />
              ))}
            </motion.div>
          </motion.div>

          {/* Minimal Control Panel - Just Close Button */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleComplete}
              className="text-white hover:bg-white/20 rounded-full bg-black/40 backdrop-blur-sm px-4 py-2"
              title="Close Video"
            >
              Close
            </Button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ProfessionalVideoIntro;