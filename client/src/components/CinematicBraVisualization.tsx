import { FC, useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface CinematicBraVisualizationProps {
  leftLift: number;
  rightLift: number;
  onLiftChange: (left: number, right: number) => void;
  isAdjusting: boolean;
  className?: string;
}

const CinematicBraVisualization: FC<CinematicBraVisualizationProps> = ({
  leftLift,
  rightLift,
  onLiftChange,
  isAdjusting,
  className = ""
}) => {
  const [isDragging, setIsDragging] = useState<'left' | 'right' | null>(null);
  const [hoverZone, setHoverZone] = useState<'left' | 'right' | null>(null);
  const [particles, setParticles] = useState<Array<{id: number, x: number, y: number, delay: number}>>([]);
  const [showCelebration, setShowCelebration] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Generate floating particles for empowerment energy
  useEffect(() => {
    const generateParticles = () => {
      const newParticles = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 2
      }));
      setParticles(newParticles);
    };
    generateParticles();
  }, []);

  // Celebration effect for perfect settings
  useEffect(() => {
    if (leftLift > 80 && rightLift > 80) {
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 3000);
    }
  }, [leftLift, rightLift]);

  const handleLiftChange = (side: 'left' | 'right', newValue: number) => {
    if (side === 'left') {
      onLiftChange(newValue, rightLift);
    } else {
      onLiftChange(leftLift, newValue);
    }
  };

  const getLuxuryColor = (liftLevel: number) => {
    if (liftLevel < 20) return "from-blue-400 via-cyan-300 to-blue-500"; // Sapphire
    if (liftLevel < 40) return "from-emerald-400 via-green-300 to-emerald-500"; // Emerald
    if (liftLevel < 60) return "from-amber-400 via-yellow-300 to-amber-500"; // Gold
    if (liftLevel < 80) return "from-orange-400 via-pink-300 to-orange-500"; // Rose Gold
    return "from-purple-400 via-pink-300 to-purple-500"; // Amethyst
  };

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Luxury Background with Ambient Lighting */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/20" />
        
        {/* Floating Particles - Empowerment Energy */}
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute w-1 h-1 bg-gradient-to-r from-white to-purple-200 rounded-full"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0],
              scale: [0, 1, 0]
            }}
            transition={{
              duration: 4,
              delay: particle.delay,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
        
        {/* Ambient Glow Effects */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-radial from-purple-500/20 to-transparent rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-radial from-pink-500/20 to-transparent rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 p-8">
        {/* Cinematic Title */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <h2 className="text-3xl font-bold bg-gradient-to-r from-white via-purple-200 to-white bg-clip-text text-transparent mb-2">
            EmpowerLift Control Center
          </h2>
          <p className="text-purple-200 text-lg">Experience the future of support</p>
        </motion.div>

        {/* 3D Bra Visualization Container */}
        <div className="relative h-96 flex items-center justify-center perspective-1000">
          {/* Floating 3D Bra Model */}
          <motion.div
            ref={containerRef}
            className="relative transform-gpu preserve-3d"
            style={{
              transformStyle: "preserve-3d"
            }}
            animate={{
              rotateY: [0, 5, 0, -5, 0],
              y: [0, -10, 0]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            {/* SVG 3D Bra with Luxury Effects */}
            <svg
              width="400"
              height="300"
              viewBox="0 0 400 300"
              className="drop-shadow-2xl"
            >
              <defs>
                {/* Luxury Gradients */}
                <radialGradient id="leftLuxGradient" cx="50%" cy="50%" r="70%">
                  <stop offset="0%" stopColor="#FFD700" stopOpacity="0.8"/>
                  <stop offset="30%" stopColor="#FF69B4" stopOpacity="0.6"/>
                  <stop offset="100%" stopColor="#9932CC" stopOpacity="0.3"/>
                </radialGradient>
                
                <radialGradient id="rightLuxGradient" cx="50%" cy="50%" r="70%">
                  <stop offset="0%" stopColor="#FFD700" stopOpacity="0.8"/>
                  <stop offset="30%" stopColor="#FF69B4" stopOpacity="0.6"/>
                  <stop offset="100%" stopColor="#9932CC" stopOpacity="0.3"/>
                </radialGradient>

                {/* Diamond Sparkle Filter */}
                <filter id="sparkle" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="3"/>
                  <feColorMatrix values="1 0 1 0 0  0 1 1 0 0  1 0 1 0 0  0 0 0 1 0"/>
                </filter>

                {/* Holographic Effect */}
                <linearGradient id="holographic" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FF00FF" stopOpacity="0.8"/>
                  <stop offset="25%" stopColor="#00FFFF" stopOpacity="0.6"/>
                  <stop offset="50%" stopColor="#FFFF00" stopOpacity="0.8"/>
                  <stop offset="75%" stopColor="#FF69B4" stopOpacity="0.6"/>
                  <stop offset="100%" stopColor="#9932CC" stopOpacity="0.8"/>
                </linearGradient>
              </defs>

              {/* Elegant Bra Silhouette */}
              <motion.path
                d="M 80 150 Q 120 120 160 140 Q 180 150 200 140 Q 240 120 280 150 Q 320 180 300 220 L 280 250 Q 260 260 240 250 L 220 245 Q 200 240 200 245 Q 200 240 180 245 L 160 250 Q 140 260 120 250 L 100 220 Q 80 180 80 150 Z"
                fill="url(#holographic)"
                stroke="#FFD700"
                strokeWidth="2"
                filter="url(#sparkle)"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 2, delay: 1 }}
              />

              {/* Interactive Left Cup */}
              <motion.circle
                cx="140"
                cy={180 - (leftLift * 0.8)}
                r="35"
                fill="url(#leftLuxGradient)"
                stroke={hoverZone === 'left' ? "#FFD700" : "#FF69B4"}
                strokeWidth={hoverZone === 'left' ? "4" : "2"}
                className="cursor-pointer"
                onMouseEnter={() => setHoverZone('left')}
                onMouseLeave={() => setHoverZone(null)}
                onClick={() => handleLiftChange('left', Math.min(100, leftLift + 10))}
                animate={{
                  cy: 180 - (leftLift * 0.8),
                  scale: hoverZone === 'left' ? 1.1 : 1,
                  filter: hoverZone === 'left' ? "brightness(1.3)" : "brightness(1)"
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
              />

              {/* Interactive Right Cup */}
              <motion.circle
                cx="260"
                cy={180 - (rightLift * 0.8)}
                r="35"
                fill="url(#rightLuxGradient)"
                stroke={hoverZone === 'right' ? "#FFD700" : "#FF69B4"}
                strokeWidth={hoverZone === 'right' ? "4" : "2"}
                className="cursor-pointer"
                onMouseEnter={() => setHoverZone('right')}
                onMouseLeave={() => setHoverZone(null)}
                onClick={() => handleLiftChange('right', Math.min(100, rightLift + 10))}
                animate={{
                  cy: 180 - (rightLift * 0.8),
                  scale: hoverZone === 'right' ? 1.1 : 1,
                  filter: hoverZone === 'right' ? "brightness(1.3)" : "brightness(1)"
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
              />

              {/* Elegant Lift Indicators */}
              <motion.text
                x="140"
                y={150 - (leftLift * 0.8)}
                textAnchor="middle"
                className="fill-white text-lg font-bold drop-shadow-lg"
                animate={{ y: 150 - (leftLift * 0.8) }}
              >
                {leftLift}%
              </motion.text>
              
              <motion.text
                x="260"
                y={150 - (rightLift * 0.8)}
                textAnchor="middle"
                className="fill-white text-lg font-bold drop-shadow-lg"
                animate={{ y: 150 - (rightLift * 0.8) }}
              >
                {rightLift}%
              </motion.text>

              {/* Sparkle Effects */}
              {[...Array(10)].map((_, i) => (
                <motion.circle
                  key={i}
                  cx={100 + i * 20}
                  cy={100 + Math.sin(i) * 50}
                  r="2"
                  fill="#FFD700"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0]
                  }}
                  transition={{
                    duration: 2,
                    delay: i * 0.2,
                    repeat: Infinity,
                    repeatDelay: 3
                  }}
                />
              ))}
            </svg>
          </motion.div>
        </div>

        {/* Luxury Control Panel */}
        <motion.div
          className="mt-8 bg-gradient-to-r from-black/40 via-purple-900/40 to-black/40 backdrop-blur-xl rounded-2xl p-6 border border-purple-300/30"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
        >
          <div className="grid grid-cols-2 gap-6">
            {/* Left Lift Control */}
            <div className="text-center">
              <h3 className="text-white font-semibold mb-3">Left Support</h3>
              <div className={`text-3xl font-bold bg-gradient-to-r ${getLuxuryColor(leftLift)} bg-clip-text text-transparent mb-2`}>
                {leftLift}%
              </div>
              <div className="flex justify-center gap-2">
                <motion.button
                  className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg shadow-lg"
                  onClick={() => handleLiftChange('left', Math.max(0, leftLift - 5))}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  -5%
                </motion.button>
                <motion.button
                  className="px-4 py-2 bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-lg shadow-lg"
                  onClick={() => handleLiftChange('left', Math.min(100, leftLift + 5))}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  +5%
                </motion.button>
              </div>
            </div>

            {/* Right Lift Control */}
            <div className="text-center">
              <h3 className="text-white font-semibold mb-3">Right Support</h3>
              <div className={`text-3xl font-bold bg-gradient-to-r ${getLuxuryColor(rightLift)} bg-clip-text text-transparent mb-2`}>
                {rightLift}%
              </div>
              <div className="flex justify-center gap-2">
                <motion.button
                  className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg shadow-lg"
                  onClick={() => handleLiftChange('right', Math.max(0, rightLift - 5))}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  -5%
                </motion.button>
                <motion.button
                  className="px-4 py-2 bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-lg shadow-lg"
                  onClick={() => handleLiftChange('right', Math.min(100, rightLift + 5))}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  +5%
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Celebration Effect */}
        <AnimatePresence>
          {showCelebration && (
            <motion.div
              className="absolute inset-0 pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {[...Array(30)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-gradient-to-r from-gold-400 to-yellow-300 rounded-full"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                  animate={{
                    y: [0, -200],
                    x: [0, Math.random() * 100 - 50],
                    opacity: [1, 0],
                    scale: [0, 1, 0]
                  }}
                  transition={{
                    duration: 2,
                    delay: i * 0.1,
                    ease: "easeOut"
                  }}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default CinematicBraVisualization;