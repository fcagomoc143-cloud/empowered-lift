import { FC, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Footprints, Moon, Star, Sparkles, Crown } from "lucide-react";

interface LuxuryHealthRingsProps {
  stepsData: { current: number; goal: number; trend: string };
  heartRateData: { current: number; zone: string; trend: string };
  sleepData: { hours: number; quality: string; efficiency: number };
  className?: string;
}

interface RingData {
  value: number;
  maxValue: number;
  color: string;
  glowColor: string;
  label: string;
  icon: React.ReactNode;
  unit: string;
  achievement?: boolean;
}

const LuxuryHealthRings: FC<LuxuryHealthRingsProps> = ({
  stepsData,
  heartRateData,
  sleepData,
  className = ""
}) => {
  const [hoveredRing, setHoveredRing] = useState<number | null>(null);
  const [celebrationRing, setCelebrationRing] = useState<number | null>(null);
  const [floatingGems, setFloatingGems] = useState<Array<{id: number, x: number, y: number, color: string}>>([]);

  const rings: RingData[] = [
    {
      value: stepsData.current,
      maxValue: stepsData.goal,
      color: "#3B82F6",
      glowColor: "#60A5FA",
      label: "Steps",
      icon: <Footprints className="h-6 w-6" />,
      unit: "steps",
      achievement: stepsData.current >= stepsData.goal
    },
    {
      value: heartRateData.current,
      maxValue: 120,
      color: "#EF4444",
      glowColor: "#F87171",
      label: "Heart Rate",
      icon: <Heart className="h-6 w-6" />,
      unit: "BPM",
      achievement: heartRateData.zone === "Optimal"
    },
    {
      value: sleepData.hours,
      maxValue: 8,
      color: "#8B5CF6",
      glowColor: "#A78BFA",
      label: "Sleep",
      icon: <Moon className="h-6 w-6" />,
      unit: "hours",
      achievement: sleepData.quality === "Excellent"
    }
  ];

  // Generate floating gems effect
  useEffect(() => {
    const generateGems = () => {
      const gems = Array.from({ length: 15 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        color: ['#FFD700', '#FF69B4', '#9932CC', '#00FFFF', '#FF4500'][Math.floor(Math.random() * 5)]
      }));
      setFloatingGems(gems);
    };
    generateGems();
  }, []);

  // Celebration effect for achievements
  useEffect(() => {
    rings.forEach((ring, index) => {
      if (ring.achievement && celebrationRing !== index) {
        setCelebrationRing(index);
        setTimeout(() => setCelebrationRing(null), 3000);
      }
    });
  }, [rings]);

  const LuxuryRing: FC<{ ring: RingData; index: number; size: number }> = ({ ring, index, size }) => {
    const radius = (size - 12) / 2;
    const circumference = 2 * Math.PI * radius;
    const progress = (ring.value / ring.maxValue) * 100;
    const strokeDasharray = circumference;
    const strokeDashoffset = circumference - (progress / 100) * circumference;
    const center = size / 2;

    return (
      <motion.div
        className="relative"
        onMouseEnter={() => setHoveredRing(index)}
        onMouseLeave={() => setHoveredRing(null)}
        whileHover={{ scale: 1.05 }}
      >
        {/* Floating Gem Effects around ring */}
        <AnimatePresence>
          {hoveredRing === index && (
            <>
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 rounded-full"
                  style={{
                    background: `linear-gradient(45deg, ${ring.color}, ${ring.glowColor})`,
                    left: `${50 + 40 * Math.cos((i * Math.PI * 2) / 8)}%`,
                    top: `${50 + 40 * Math.sin((i * Math.PI * 2) / 8)}%`,
                  }}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ 
                    scale: [0, 1, 0],
                    opacity: [0, 1, 0],
                    rotate: 360
                  }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{
                    duration: 2,
                    delay: i * 0.1,
                    repeat: Infinity,
                    repeatDelay: 1
                  }}
                />
              ))}
            </>
          )}
        </AnimatePresence>

        {/* Achievement Crown */}
        <AnimatePresence>
          {ring.achievement && (
            <motion.div
              className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20"
              initial={{ scale: 0, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0, y: 20 }}
            >
              <Crown className="h-6 w-6 text-yellow-400 drop-shadow-lg" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Ring SVG */}
        <svg width={size} height={size} className="transform -rotate-90">
          {/* Outer Glow Ring */}
          <circle
            cx={center}
            cy={center}
            r={radius + 3}
            fill="none"
            stroke={ring.glowColor}
            strokeWidth="6"
            opacity="0.3"
            className="blur-sm"
          />
          
          {/* Background Ring */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="#1F2937"
            strokeWidth="8"
            opacity="0.2"
          />
          
          {/* Luxury Base Ring */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="url(#luxuryGradient)"
            strokeWidth="4"
            opacity="0.6"
          />
          
          {/* Progress Ring with Luxury Effect */}
          <motion.circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke={ring.color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={strokeDasharray}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{
              duration: 2,
              ease: "easeInOut",
              delay: index * 0.3
            }}
            filter="drop-shadow(0 0 8px currentColor)"
          />

          {/* Sparkling Points along progress */}
          {[...Array(Math.floor(progress / 10))].map((_, i) => {
            const angle = (i * 36) * (Math.PI / 180) - Math.PI / 2;
            const sparkleX = center + radius * Math.cos(angle);
            const sparkleY = center + radius * Math.sin(angle);
            
            return (
              <motion.circle
                key={i}
                cx={sparkleX}
                cy={sparkleY}
                r="2"
                fill="#FFD700"
                initial={{ scale: 0 }}
                animate={{ 
                  scale: [0, 1.5, 0],
                  opacity: [0, 1, 0]
                }}
                transition={{
                  duration: 1,
                  delay: i * 0.2 + index * 0.3,
                  repeat: Infinity,
                  repeatDelay: 3
                }}
              />
            );
          })}

          {/* Gradient Definitions */}
          <defs>
            <linearGradient id="luxuryGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFD700" stopOpacity="0.8"/>
              <stop offset="50%" stopColor="#FF69B4" stopOpacity="0.6"/>
              <stop offset="100%" stopColor="#9932CC" stopOpacity="0.8"/>
            </linearGradient>
          </defs>
        </svg>
        
        {/* Center Content with Luxury Styling */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {/* Animated Icon */}
          <motion.div
            className="mb-1 text-white"
            animate={hoveredRing === index ? {
              scale: [1, 1.2, 1],
              rotate: [0, 10, -10, 0]
            } : {}}
            transition={{ duration: 0.6 }}
          >
            {ring.icon}
          </motion.div>
          
          {/* Luxury Value Display */}
          <motion.div
            className="text-2xl font-bold bg-gradient-to-r from-white via-yellow-200 to-white bg-clip-text text-transparent"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: index * 0.2 + 0.5 }}
          >
            {Math.round(ring.value).toLocaleString()}
          </motion.div>
          
          {/* Unit Label */}
          <div className="text-xs text-purple-200 font-medium">
            {ring.unit}
          </div>
        </div>
        
        {/* Ring Label */}
        <motion.div
          className="mt-3 text-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: index * 0.2 + 0.7 }}
        >
          <div className="text-sm font-medium text-white">{ring.label}</div>
          <div className="text-xs text-purple-200">
            {Math.round((ring.value / ring.maxValue) * 100)}% complete
          </div>
        </motion.div>

        {/* Celebration Fireworks */}
        <AnimatePresence>
          {celebrationRing === index && (
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-yellow-400 rounded-full"
                  style={{
                    left: '50%',
                    top: '50%',
                  }}
                  animate={{
                    x: Math.cos((i * 30) * (Math.PI / 180)) * 80,
                    y: Math.sin((i * 30) * (Math.PI / 180)) * 80,
                    opacity: [1, 0],
                    scale: [0, 2, 0]
                  }}
                  transition={{
                    duration: 1.5,
                    delay: i * 0.1,
                    ease: "easeOut"
                  }}
                />
              ))}
            </div>
          )}
        </AnimatePresence>
      </motion.div>
    );
  };

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Luxury Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 rounded-2xl">
        {/* Floating Luxury Gems */}
        {floatingGems.map((gem) => (
          <motion.div
            key={gem.id}
            className="absolute w-2 h-2 rounded-full"
            style={{
              background: `radial-gradient(circle, ${gem.color}, transparent)`,
              left: `${gem.x}%`,
              top: `${gem.y}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 1, 0.3],
              scale: [0.5, 1.2, 0.5]
            }}
            transition={{
              duration: 4,
              delay: gem.id * 0.3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <div className="relative z-10 p-6">
        {/* Cinematic Title */}
        <motion.div
          className="text-center mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h3 className="text-2xl font-bold bg-gradient-to-r from-white via-purple-200 to-white bg-clip-text text-transparent mb-2">
            Wellness Constellation
          </h3>
          <p className="text-purple-200">Your health, beautifully visualized</p>
        </motion.div>

        {/* Luxury Health Rings */}
        <div className="grid grid-cols-3 gap-8 justify-items-center">
          {rings.map((ring, index) => (
            <LuxuryRing
              key={index}
              ring={ring}
              index={index}
              size={140}
            />
          ))}
        </div>

        {/* Achievement Banner */}
        <AnimatePresence>
          {rings.some(ring => ring.achievement) && (
            <motion.div
              className="mt-6 bg-gradient-to-r from-yellow-400/20 via-pink-400/20 to-purple-400/20 backdrop-blur-xl rounded-xl p-4 border border-yellow-300/30"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
            >
              <div className="flex items-center justify-center gap-2">
                <Sparkles className="h-5 w-5 text-yellow-400" />
                <span className="text-white font-semibold">Achievement Unlocked!</span>
                <Star className="h-5 w-5 text-yellow-400" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default LuxuryHealthRings;