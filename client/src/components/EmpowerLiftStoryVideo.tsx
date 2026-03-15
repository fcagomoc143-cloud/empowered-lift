import { FC, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useVisualPreferences } from "@/components/VisualPreferenceProvider";
import { Play, Volume2, VolumeX, SkipForward, Upload, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { premiumVoiceService } from "@/services/PremiumVoiceService";
import { premiumImageService } from "@/services/PremiumImageService";

interface EmpowerLiftStoryVideoProps {
  isOpen: boolean;
  onComplete: () => void;
}

const EmpowerLiftStoryVideo: FC<EmpowerLiftStoryVideoProps> = ({
  isOpen,
  onComplete
}) => {
  const { preferences, getThemeConfig } = useVisualPreferences();
  const [currentScene, setCurrentScene] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [audioContext, setAudioContext] = useState<AudioContext | null>(null);
  const [backgroundMusic, setBackgroundMusic] = useState<HTMLAudioElement | null>(null);
  const [userProfileImage, setUserProfileImage] = useState<string | null>(null);
  const [showProfileUpload, setShowProfileUpload] = useState(false);
  const theme = getThemeConfig();

  // Load user's profile picture from localStorage or API
  useEffect(() => {
    const savedProfile = localStorage.getItem('empowerLift_userProfile');
    if (savedProfile) {
      setUserProfileImage(savedProfile);
    }
  }, []);

  // Age-appropriate empowering narrative with audio cues
  const getAgeAppropriateScenes = () => {
    const baseScenes = [
      {
        id: 0,
        title: "Every Day Challenges",
        text: "Natural beauty comes with unique challenges that can limit confidence and opportunities",
        visual: "struggle",
        duration: 4000,
        voicePrompt: "Gentle, understanding tone"
      },
      {
        id: 1, 
        title: "The EmpowerLift Difference",
        text: "What if technology could transform these challenges into your greatest strengths?",
        visual: "technology",
        duration: 4000,
        voicePrompt: "Rising excitement and possibility"
      },
      {
        id: 2,
        title: "AI-Powered Confidence",
        text: "EmpowerLift uses advanced AI to give you superpowers - perfect support, ultimate comfort, complete control",
        visual: "ai-power",
        duration: 5000,
        voicePrompt: "Confident and empowering"
      },
      {
        id: 3,
        title: "Your Personal Experience",
        text: "Personalized for your age, lifestyle, and goals - because every woman deserves to feel unstoppable",
        visual: "personalized",
        duration: 4000,
        voicePrompt: "Inclusive and affirming"
      },
      {
        id: 4,
        title: "Unlimited Potential",
        text: "From boardrooms to adventures - EmpowerLift turns what once held you back into what propels you forward",
        visual: "success",
        duration: 5000,
        voicePrompt: "Triumphant and inspiring"
      },
      {
        id: 5,
        title: "EmpowerLift",
        text: "Your Perfect Fit. Your Perfect Style. Your Unlimited Potential.",
        visual: "logo",
        duration: 3000,
        voicePrompt: "Memorable brand promise"
      }
    ];

    // Customize based on age group
    switch (preferences.mode) {
      case 'vibrant': // Gen Z (18-25)
        return baseScenes.map(scene => ({
          ...scene,
          text: scene.id === 0 ? "Sometimes our natural curves become barriers instead of superpowers 😔" :
                scene.id === 1 ? "What if we could HACK biology and turn it into our secret weapon? 🚀" :
                scene.id === 2 ? "EmpowerLift gives you LITERAL superpowers - AI that learns YOUR body, YOUR goals! ⚡" :
                scene.id === 3 ? "Customized for YOUR vibe - because you're not basic, your tech shouldn't be either! 💅" :
                scene.id === 4 ? "From TikTok to boardrooms to adventures - you're about to be UNSTOPPABLE! 🔥" :
                "EmpowerLift - Level up your life. Every. Single. Day. 🎮✨",
          musicStyle: "Electronic/Pop with heavy beats",
          voiceStyle: "Energetic, confident Gen Z influencer"
        }));

      case 'elegant': // Millennial (26-40)
        return baseScenes.map(scene => ({
          ...scene,
          text: scene.id === 0 ? "We juggle careers, families, dreams - but sometimes our bodies work against our ambitions" :
                scene.id === 1 ? "What if technology could finally put us in complete control of our comfort and confidence?" :
                scene.id === 2 ? "EmpowerLift combines luxury with intelligence - sophisticated support that adapts to your life" :
                scene.id === 3 ? "Designed for the modern woman who demands both style and substance" :
                scene.id === 4 ? "From presentations to date nights to marathon days - you define your limits" :
                "EmpowerLift - Where innovation meets elegance",
          musicStyle: "Sophisticated orchestral with modern elements",
          voiceStyle: "Professional, warm, aspirational"
        }));

      case 'classic': // Gen X (41-55)
        return baseScenes.map(scene => ({
          ...scene,
          text: scene.id === 0 ? "Experience and wisdom come with their own physical realities that can limit our choices" :
                scene.id === 1 ? "What if technology could honor our journey while enhancing our possibilities?" :
                scene.id === 2 ? "EmpowerLift offers refined support with intelligent adaptation - elegant solutions for sophisticated women" :
                scene.id === 3 ? "Thoughtfully designed for women who appreciate quality, comfort, and timeless style" :
                scene.id === 4 ? "From leadership roles to active lifestyles - embrace every opportunity with confidence" :
                "EmpowerLift - Refined innovation for the accomplished woman",
          musicStyle: "Classical with contemporary touches",
          voiceStyle: "Mature, dignified, reassuring"
        }));

      case 'comfort': // 55+
        return baseScenes.map(scene => ({
          ...scene,
          text: scene.id === 0 ? "As we age gracefully, finding comfortable, supportive undergarments becomes increasingly important" :
                scene.id === 1 ? "What if technology could provide the perfect support while being incredibly easy to use?" :
                scene.id === 2 ? "EmpowerLift offers gentle, intelligent support that adapts automatically to your comfort needs" :
                scene.id === 3 ? "Simple controls, clear displays, and maximum comfort - designed with your well-being in mind" :
                scene.id === 4 ? "From grandchildren's events to personal activities - feel supported and confident" :
                "EmpowerLift - Comfortable technology for every stage of life",
          musicStyle: "Gentle, uplifting instrumental",
          voiceStyle: "Warm, caring, respectful"
        }));

      default:
        return baseScenes;
    }
  };

  const scenes = getAgeAppropriateScenes();

  // Audio and Voice System
  useEffect(() => {
    if (!isOpen) return;

    // Initialize audio context for dynamic music generation
    const initAudio = async () => {
      try {
        const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
        setAudioContext(ctx);
        
        // Create age-appropriate background music
        createBackgroundMusic(ctx);
      } catch (error) {
        console.log("Audio context not available, continuing without audio");
      }
    };

    initAudio();

    return () => {
      if (audioContext) {
        audioContext.close();
      }
      if (backgroundMusic) {
        backgroundMusic.pause();
        backgroundMusic.currentTime = 0;
      }
    };
  }, [isOpen]);

  // Premium AI Voice Synthesis with ElevenLabs
  useEffect(() => {
    if (!isPlaying || !isOpen || isMuted) return;

    const generatePremiumVoice = async () => {
      try {
        console.log(`🎙️ Generating premium ${preferences.mode} voice for scene ${currentScene}...`);
        
        // Generate premium AI voice with ElevenLabs
        const audioBuffer = await premiumVoiceService.generateEmpoweringSpeech(
          scenes[currentScene].text, 
          preferences.mode
        );

        if (audioBuffer) {
          // Play premium AI-generated voice
          await premiumVoiceService.playEmpoweringAudio(audioBuffer);
          console.log('✅ Premium voice played successfully');
        } else {
          // Fallback to enhanced browser speech if premium voice fails
          console.log('⚠️ Premium voice unavailable, using enhanced browser speech');
          playEnhancedBrowserSpeech();
        }

      } catch (error) {
        console.error('❌ Premium voice generation failed:', error);
        // Graceful fallback to browser speech
        playEnhancedBrowserSpeech();
      }
    };

    const playEnhancedBrowserSpeech = () => {
      if ('speechSynthesis' in window) {
        speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(scenes[currentScene].text);
        
        // Enhanced voice selection for better quality
        const voices = speechSynthesis.getVoices();
        let selectedVoice = voices.find(voice => voice.lang.includes('en') && voice.localService === false) ||
                           voices.find(voice => voice.lang.includes('en'));

        // Age-appropriate voice characteristics
        switch (preferences.mode) {
          case 'vibrant':
            utterance.rate = 1.1;
            utterance.pitch = 1.2;
            utterance.volume = 0.9;
            break;
          case 'elegant':
            utterance.rate = 0.95;
            utterance.pitch = 1.0;
            utterance.volume = 0.85;
            break;
          case 'classic':
            utterance.rate = 0.85;
            utterance.pitch = 0.9;
            utterance.volume = 0.8;
            break;
          case 'comfort':
            utterance.rate = 0.75;
            utterance.pitch = 0.8;
            utterance.volume = 0.75;
            break;
        }

        if (selectedVoice) {
          utterance.voice = selectedVoice;
        }

        speechSynthesis.speak(utterance);
      }
    };

    // Try premium voice first, with intelligent fallback
    const speechTimer = setTimeout(generatePremiumVoice, 500);

    return () => {
      clearTimeout(speechTimer);
      if ('speechSynthesis' in window) {
        speechSynthesis.cancel();
      }
    };
  }, [currentScene, isPlaying, isOpen, isMuted, scenes, preferences.mode]);

  // Scene progression with audio sync
  useEffect(() => {
    if (!isPlaying || !isOpen) return;

    const timer = setTimeout(() => {
      if (currentScene < scenes.length - 1) {
        setCurrentScene(prev => prev + 1);
      } else {
        onComplete();
      }
    }, scenes[currentScene].duration);

    return () => clearTimeout(timer);
  }, [currentScene, isPlaying, isOpen, scenes, onComplete]);

  // Dynamic background music creation
  const createBackgroundMusic = (ctx: AudioContext) => {
    if (!ctx || isMuted) return;

    try {
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();
      const filterNode = ctx.createBiquadFilter();

      // Age-appropriate music characteristics
      switch (preferences.mode) {
        case 'vibrant':
          // Electronic/Pop beats
          oscillator.frequency.setValueAtTime(220, ctx.currentTime);
          oscillator.type = 'square';
          filterNode.frequency.setValueAtTime(800, ctx.currentTime);
          gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
          break;
        case 'elegant':
          // Sophisticated orchestral
          oscillator.frequency.setValueAtTime(440, ctx.currentTime);
          oscillator.type = 'sine';
          filterNode.frequency.setValueAtTime(1200, ctx.currentTime);
          gainNode.gain.setValueAtTime(0.05, ctx.currentTime);
          break;
        case 'classic':
          // Classical with contemporary touches
          oscillator.frequency.setValueAtTime(330, ctx.currentTime);
          oscillator.type = 'triangle';
          filterNode.frequency.setValueAtTime(1000, ctx.currentTime);
          gainNode.gain.setValueAtTime(0.04, ctx.currentTime);
          break;
        case 'comfort':
          // Gentle, uplifting instrumental
          oscillator.frequency.setValueAtTime(261.63, ctx.currentTime); // C note
          oscillator.type = 'sine';
          filterNode.frequency.setValueAtTime(600, ctx.currentTime);
          gainNode.gain.setValueAtTime(0.03, ctx.currentTime);
          break;
      }

      oscillator.connect(filterNode);
      filterNode.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.start();
      
      // Create empowering crescendo effect
      gainNode.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 25);

      setTimeout(() => {
        try {
          oscillator.stop();
        } catch (e) {
          // Oscillator already stopped
        }
      }, 25000);

    } catch (error) {
      console.log("Background music creation failed, continuing without audio");
    }
  };

  // AI-powered beautification filters for each age group
  const getAgeAppropriateFilter = (ageGroup: string) => {
    switch (ageGroup) {
      case 'Gen Z':
        return 'brightness-110 contrast-110 saturate-125 hue-rotate-3'; // Vibrant, glowing
      case 'Millennial':
        return 'brightness-105 contrast-105 saturate-110 blur-[0.3px]'; // Soft, professional
      case 'Gen X':
        return 'brightness-102 contrast-108 saturate-95 sepia-5'; // Refined, classic
      case 'Comfort':
        return 'brightness-108 contrast-95 saturate-90 warmth-10'; // Warm, gentle
      default:
        return 'brightness-105 contrast-105';
    }
  };

  const getEnhancementOverlay = (ageGroup: string) => {
    switch (ageGroup) {
      case 'Gen Z':
        return 'bg-gradient-to-br from-cyan-200/20 to-pink-200/20'; // Youthful glow
      case 'Millennial':
        return 'bg-gradient-to-br from-purple-100/15 to-gold-100/15'; // Elegant shimmer
      case 'Gen X':
        return 'bg-gradient-to-br from-rose-100/10 to-amber-100/10'; // Sophisticated warmth
      case 'Comfort':
        return 'bg-gradient-to-br from-blue-50/15 to-yellow-50/15'; // Gentle radiance
      default:
        return 'bg-gradient-to-br from-white/5 to-transparent';
    }
  };

  // Handle profile picture upload with AI enhancement
  const handleProfileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const originalImageData = e.target?.result as string;
        
        try {
          console.log('🎨 Enhancing profile picture with AI...');
          
          // Generate AI-enhanced image for current age group
          const enhancementResult = await premiumImageService.enhanceProfilePicture({
            imageData: originalImageData,
            ageGroup: preferences.mode,
            enhancementLevel: 'moderate',
            focusAreas: ['skin', 'lighting', 'confidence']
          });

          // Store both original and enhanced versions
          setUserProfileImage(enhancementResult.enhancedImage);
          localStorage.setItem('empowerLift_userProfile', enhancementResult.enhancedImage);
          localStorage.setItem('empowerLift_userProfile_original', originalImageData);
          
          console.log(`✅ Profile enhanced for ${preferences.mode} group: ${enhancementResult.enhancementDescription}`);
          
          // Generate previews for all age groups
          const agePreviews = await premiumImageService.generateAgeGroupPreviews(originalImageData);
          localStorage.setItem('empowerLift_agePreviews', JSON.stringify(Array.from(agePreviews.entries())));
          
          setShowProfileUpload(false);

        } catch (error) {
          console.warn('⚠️ AI enhancement failed, using original image:', error);
          // Fallback to original image if enhancement fails
          setUserProfileImage(originalImageData);
          localStorage.setItem('empowerLift_userProfile', originalImageData);
          setShowProfileUpload(false);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const getSceneVisual = (scene: typeof scenes[0]) => {
    const baseClasses = "absolute inset-0 flex items-center justify-center";
    
    switch (scene.visual) {
      case "struggle":
        return (
          <div className={`${baseClasses} bg-gradient-to-br from-gray-600 to-gray-800`}>
            <motion.div
              className="text-center space-y-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              <div className="text-6xl mb-4">🚫</div>
              <div className="text-white text-lg max-w-md">
                Discomfort, limitations, safety concerns, missed opportunities...
              </div>
            </motion.div>
          </div>
        );
      
      case "technology":
        return (
          <div className={`${baseClasses} bg-gradient-to-br from-blue-600 to-purple-600`}>
            <motion.div
              className="text-center space-y-4"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1, type: "spring" }}
            >
              <div className="text-6xl mb-4">🚀</div>
              <div className="text-white text-lg max-w-md">
                Revolutionary magnetic lift technology meets intelligent AI
              </div>
              {preferences.mode === 'vibrant' && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-pink-500/20 to-cyan-500/20"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                />
              )}
            </motion.div>
          </div>
        );
      
      case "ai-power":
        return (
          <div className={`${baseClasses} ${theme.colors.background}`}>
            <motion.div
              className="text-center space-y-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
            >
              <motion.div
                className="text-8xl"
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                🧠⚡
              </motion.div>
              <div className="text-white text-xl max-w-lg font-bold">
                Smart sensors • Adaptive support • Real-time adjustment • Safety monitoring
              </div>
              {preferences.mode === 'vibrant' && (
                <div className="grid grid-cols-3 gap-4 mt-8">
                  {[...Array(9)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="w-4 h-4 bg-yellow-400 rounded-full"
                      animate={{ 
                        scale: [0, 1, 0],
                        opacity: [0, 1, 0]
                      }}
                      transition={{ 
                        duration: 1.5,
                        delay: i * 0.1,
                        repeat: Infinity
                      }}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        );
      
      case "personalized":
        return (
          <div className={`${baseClasses} bg-gradient-to-br from-purple-600 to-pink-600`}>
            <motion.div
              className="text-center space-y-6"
              initial={{ x: -100 }}
              animate={{ x: 0 }}
              transition={{ duration: 1 }}
            >
              {/* Age-group representative portraits */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                {[
                  { 
                    age: "Gen Z", 
                    description: "Young confident woman in casual trendy attire", 
                    style: preferences.mode === 'vibrant' ? 'ring-4 ring-cyan-400' : 'ring-2 ring-white'
                  },
                  { 
                    age: "Millennial", 
                    description: "Professional woman in business attire looking confident", 
                    style: preferences.mode === 'elegant' ? 'ring-4 ring-yellow-400' : 'ring-2 ring-white'
                  },
                  { 
                    age: "Gen X", 
                    description: "Mature professional woman with refined style", 
                    style: preferences.mode === 'classic' ? 'ring-4 ring-rose-400' : 'ring-2 ring-white'
                  },
                  { 
                    age: "Comfort", 
                    description: "Elegant senior woman smiling warmly", 
                    style: preferences.mode === 'comfort' ? 'ring-4 ring-blue-400' : 'ring-2 ring-white'
                  }
                ].map((woman, index) => (
                  <motion.div
                    key={woman.age}
                    className={`relative w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden ${woman.style} bg-gradient-to-br from-gray-200 to-gray-300`}
                    animate={{ 
                      y: [0, -10, 0],
                      scale: preferences.mode === woman.age.toLowerCase() ? [1, 1.1, 1] : 1
                    }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity, 
                      delay: index * 0.2,
                      ease: "easeInOut"
                    }}
                  >
                    {/* User's profile with AI beautification filters */}
                    {userProfileImage ? (
                      <div className="absolute inset-0">
                        <img 
                          src={userProfileImage} 
                          alt="Your empowered self"
                          className={`w-full h-full object-cover ${getAgeAppropriateFilter(woman.age)}`}
                        />
                        {/* Age-appropriate enhancement overlay */}
                        <div className={`absolute inset-0 ${getEnhancementOverlay(woman.age)} mix-blend-soft-light`} />
                      </div>
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center">
                        <div className="text-white text-xs font-bold text-center">
                          {woman.age === "Gen Z" ? "18-25" :
                           woman.age === "Millennial" ? "26-40" :
                           woman.age === "Gen X" ? "41-55" : "55+"}
                        </div>
                      </div>
                    )}
                    {/* Age group indicator */}
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-white text-purple-800 text-xs px-2 py-1 rounded-full font-bold">
                      {woman.age}
                    </div>
                  </motion.div>
                ))}
              </div>
              
              <div className="text-white text-lg max-w-md">
                <motion.div
                  animate={{ 
                    color: preferences.mode === 'vibrant' ? '#00FFFF' :
                           preferences.mode === 'elegant' ? '#FFD700' :
                           preferences.mode === 'classic' ? '#FFC0CB' : '#87CEEB'
                  }}
                  className="font-bold text-xl mb-2"
                >
                  Your Perfect Age Group Experience
                </motion.div>
                <span className="text-yellow-300 font-bold">Your age, your style, your power</span>
              </div>
            </motion.div>
          </div>
        );
      
      case "success":
        return (
          <div className={`${baseClasses} bg-gradient-to-br from-green-500 to-emerald-600`}>
            <motion.div
              className="text-center space-y-6"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
            >
              <div className="text-6xl mb-4">🌟</div>
              <div className="text-white text-xl max-w-lg font-bold">
                Confidence unlocked • Opportunities seized • Potential unlimited
              </div>
              <motion.div
                className="flex justify-center space-x-8 text-4xl mt-8"
                initial={{ y: 50 }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.5 }}
              >
                <span>💼</span>
                <span>🏃‍♀️</span>
                <span>🎯</span>
                <span>🌍</span>
              </motion.div>
            </motion.div>
          </div>
        );
      
      case "logo":
        return (
          <div className={`${baseClasses} bg-gradient-to-br from-purple-900 to-pink-900`}>
            <motion.div
              className="text-center space-y-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 2 }}
            >
              <motion.div
                className="text-6xl font-bold text-white mb-8"
                animate={{ 
                  textShadow: [
                    "0 0 10px rgba(255,255,255,0.5)",
                    "0 0 20px rgba(255,255,255,0.8)",
                    "0 0 10px rgba(255,255,255,0.5)"
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                EmpowerLift
              </motion.div>
              <motion.div 
                className="text-yellow-300 text-xl space-y-2"
                initial={{ y: 20 }}
                animate={{ y: 0 }}
                transition={{ delay: 1 }}
              >
                <div>Your Perfect Fit</div>
                <div>Your Perfect Style</div>
                <div className="font-bold text-2xl">Your Unlimited Potential</div>
              </motion.div>
            </motion.div>
          </div>
        );
      
      default:
        return null;
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black z-50 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Scene Background */}
        <div className="relative w-full h-full">
          {getSceneVisual(scenes[currentScene])}
          
          {/* Age-appropriate effects overlay */}
          {preferences.mode === 'vibrant' && (
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-white rounded-full opacity-70"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                  animate={{
                    y: [0, -100],
                    opacity: [0, 1, 0]
                  }}
                  transition={{
                    duration: 3,
                    delay: Math.random() * 2,
                    repeat: Infinity
                  }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Scene Text Overlay */}
        <div className="absolute bottom-20 left-0 right-0 px-8">
          <motion.div
            key={currentScene}
            className="text-center bg-black/60 backdrop-blur-sm rounded-2xl p-6 mx-auto max-w-4xl"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className={`font-bold mb-4 ${
              preferences.mode === 'comfort' ? 'text-3xl' : 'text-2xl'
            } text-white`}>
              {scenes[currentScene].title}
            </h2>
            <p className={`text-gray-200 ${
              preferences.mode === 'comfort' ? 'text-xl' : 'text-lg'
            } leading-relaxed`}>
              {scenes[currentScene].text}
            </p>
          </motion.div>
        </div>

        {/* Controls */}
        <div className="absolute top-6 right-6 flex space-x-4">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="bg-white/20 backdrop-blur-sm rounded-full p-3 text-white hover:bg-white/30 transition-all"
          >
            {isPlaying ? (
              <div className="w-4 h-4 bg-white rounded-sm" />
            ) : (
              <Play className="h-4 w-4" />
            )}
          </button>
          
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="bg-white/20 backdrop-blur-sm rounded-full p-3 text-white hover:bg-white/30 transition-all"
          >
            {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
          
          <button
            onClick={onComplete}
            className="bg-white/20 backdrop-blur-sm rounded-full p-3 text-white hover:bg-white/30 transition-all"
          >
            <SkipForward className="h-4 w-4" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="absolute bottom-4 left-6 right-6">
          <div className="flex space-x-2">
            {scenes.map((_, index) => (
              <div
                key={index}
                className={`h-1 flex-1 rounded-full transition-all duration-500 ${
                  index <= currentScene ? 'bg-white' : 'bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default EmpowerLiftStoryVideo;