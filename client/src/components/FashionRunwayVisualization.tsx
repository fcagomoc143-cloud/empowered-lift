import { FC, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, Sparkles, Star, Crown, Heart } from "lucide-react";

interface FashionRunwayVisualizationProps {
  leftLift: number;
  rightLift: number;
  onLiftChange: (left: number, right: number) => void;
  isAdjusting: boolean;
  className?: string;
}

const FashionRunwayVisualization: FC<FashionRunwayVisualizationProps> = ({
  leftLift,
  rightLift,
  onLiftChange,
  isAdjusting,
  className = ""
}) => {
  const [spotlightPosition, setSpotlightPosition] = useState(50);
  const [showApplause, setShowApplause] = useState(false);
  const [cameraFlashes, setCameraFlashes] = useState<Array<{id: number, x: number, y: number}>>([]);
  const [modelPose, setModelPose] = useState<'confident' | 'elegant' | 'powerful'>('confident');

  // Camera flash effects for achievements
  useEffect(() => {
    if (leftLift > 80 && rightLift > 80) {
      triggerCameraFlashes();
      setShowApplause(true);
      setTimeout(() => setShowApplause(false), 3000);
    }
  }, [leftLift, rightLift]);

  // Dynamic spotlight following
  useEffect(() => {
    const interval = setInterval(() => {
      setSpotlightPosition(prev => (prev + 1) % 100);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  // Model pose changes based on lift levels
  useEffect(() => {
    if (leftLift > 80 || rightLift > 80) {
      setModelPose('powerful');
    } else if (leftLift > 50 || rightLift > 50) {
      setModelPose('confident');
    } else {
      setModelPose('elegant');
    }
  }, [leftLift, rightLift]);

  const triggerCameraFlashes = () => {
    const newFlashes = Array.from({ length: 8 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 100,
      y: Math.random() * 100
    }));
    setCameraFlashes(newFlashes);
    setTimeout(() => setCameraFlashes([]), 1000);
  };

  const getRunwayLighting = () => {
    const avgLift = (leftLift + rightLift) / 2;
    if (avgLift > 80) return "from-yellow-400 via-pink-400 to-purple-400";
    if (avgLift > 60) return "from-blue-400 via-purple-400 to-pink-400";
    if (avgLift > 40) return "from-green-400 via-blue-400 to-purple-400";
    return "from-gray-400 via-slate-400 to-gray-400";
  };

  const getModelSilhouette = () => {
    const baseHeight = 200;
    const leftAdjustment = (leftLift / 100) * 20;
    const rightAdjustment = (rightLift / 100) * 20;
    
    return {
      leftBust: 140 - leftAdjustment,
      rightBust: 140 - rightAdjustment,
      confidence: Math.max(leftLift, rightLift)
    };
  };

  const modelData = getModelSilhouette();

  return (
    <div className={`relative overflow-hidden h-96 ${className}`}>
      {/* Runway Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black">
        {/* Runway Floor */}
        <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-gray-800 via-gray-700 to-transparent">
          {/* Runway Lights */}
          <div className="absolute bottom-0 w-full flex justify-between px-4">
            {[...Array(10)].map((_, i) => (
              <motion.div
                key={i}
                className="w-2 h-8 bg-gradient-to-t from-yellow-400 to-transparent rounded-t-full"
                animate={{
                  opacity: [0.3, 1, 0.3],
                  scaleY: [0.8, 1.2, 0.8]
                }}
                transition={{
                  duration: 2,
                  delay: i * 0.2,
                  repeat: Infinity
                }}
              />
            ))}
          </div>
        </div>

        {/* Dynamic Spotlight */}
        <motion.div
          className={`absolute top-0 w-32 h-32 bg-gradient-radial ${getRunwayLighting()} opacity-60 blur-3xl`}
          style={{
            left: `${spotlightPosition}%`,
            transform: 'translateX(-50%)'
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.4, 0.8, 0.4]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Audience Silhouettes */}
        <div className="absolute bottom-0 left-0 w-full h-20 opacity-30">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute bottom-0 w-4 h-16 bg-gray-600 rounded-t-lg"
              style={{ left: `${i * 5}%` }}
              animate={{
                height: [60, 70, 60],
                opacity: [0.2, 0.4, 0.2]
              }}
              transition={{
                duration: 3,
                delay: i * 0.1,
                repeat: Infinity
              }}
            />
          ))}
        </div>
      </div>

      {/* Main Model Silhouette */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="relative"
          animate={{
            scale: modelPose === 'powerful' ? 1.1 : modelPose === 'confident' ? 1.05 : 1,
            y: modelPose === 'powerful' ? -10 : 0
          }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          {/* Model SVG */}
          <svg width="200" height="300" viewBox="0 0 200 300" className="drop-shadow-2xl">
            <defs>
              {/* Gradient for model silhouette */}
              <linearGradient id="modelGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#4A5568" stopOpacity="0.9"/>
                <stop offset="50%" stopColor="#2D3748" stopOpacity="0.8"/>
                <stop offset="100%" stopColor="#1A202C" stopOpacity="0.9"/>
              </linearGradient>

              {/* Confidence Aura */}
              <radialGradient id="confidenceAura" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFD700" stopOpacity="0.3"/>
                <stop offset="50%" stopColor="#FF69B4" stopOpacity="0.2"/>
                <stop offset="100%" stopColor="#9932CC" stopOpacity="0.1"/>
              </radialGradient>
            </defs>

            {/* Confidence Aura */}
            <motion.ellipse
              cx="100"
              cy="150"
              rx="80"
              ry="120"
              fill="url(#confidenceAura)"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />

            {/* Model Body */}
            <path
              d="M 100 50 L 90 80 L 85 120 L 80 180 L 85 220 L 90 260 L 95 290 L 105 290 L 110 260 L 115 220 L 120 180 L 115 120 L 110 80 Z"
              fill="url(#modelGradient)"
              stroke="#4A5568"
              strokeWidth="1"
            />

            {/* Enhanced Bust Area with Lift Visualization */}
            <motion.ellipse
              cx="92"
              cy={modelData.leftBust}
              rx="12"
              ry="15"
              fill="#FF69B4"
              opacity="0.7"
              animate={{
                cy: modelData.leftBust,
                scale: 1 + (leftLift / 200)
              }}
              transition={{ duration: 0.5 }}
            />
            
            <motion.ellipse
              cx="108"
              cy={modelData.rightBust}
              rx="12"
              ry="15"
              fill="#FF69B4"
              opacity="0.7"
              animate={{
                cy: modelData.rightBust,
                scale: 1 + (rightLift / 200)
              }}
              transition={{ duration: 0.5 }}
            />

            {/* Head */}
            <circle
              cx="100"
              cy="40"
              r="15"
              fill="url(#modelGradient)"
              stroke="#4A5568"
              strokeWidth="1"
            />

            {/* Arms in confident pose */}
            <motion.path
              d="M 85 100 Q 70 110 75 130"
              fill="none"
              stroke="url(#modelGradient)"
              strokeWidth="8"
              strokeLinecap="round"
              animate={{
                d: modelPose === 'powerful' 
                  ? "M 85 100 Q 60 90 65 110"
                  : modelPose === 'confident'
                  ? "M 85 100 Q 70 110 75 130"
                  : "M 85 100 Q 75 115 80 135"
              }}
              transition={{ duration: 0.8 }}
            />
            
            <motion.path
              d="M 115 100 Q 130 110 125 130"
              fill="none"
              stroke="url(#modelGradient)"
              strokeWidth="8"
              strokeLinecap="round"
              animate={{
                d: modelPose === 'powerful' 
                  ? "M 115 100 Q 140 90 135 110"
                  : modelPose === 'confident'
                  ? "M 115 100 Q 130 110 125 130"
                  : "M 115 100 Q 125 115 120 135"
              }}
              transition={{ duration: 0.8 }}
            />

            {/* Legs */}
            <path
              d="M 95 280 L 90 290 M 105 280 L 110 290"
              stroke="url(#modelGradient)"
              strokeWidth="8"
              strokeLinecap="round"
            />
          </svg>

          {/* Confidence Level Display */}
          <motion.div
            className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-yellow-400 to-pink-400 text-black px-3 py-1 rounded-full text-sm font-bold"
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.8, 1, 0.8]
            }}
            transition={{
              duration: 2,
              repeat: Infinity
            }}
          >
            {Math.round(modelData.confidence)}% Confident
          </motion.div>

          {/* Lift Level Indicators */}
          <div className="absolute top-16 -left-8 text-white text-xs">
            <div className="bg-black/50 rounded px-2 py-1 mb-1">L: {leftLift}%</div>
            <div className="bg-black/50 rounded px-2 py-1">R: {rightLift}%</div>
          </div>
        </motion.div>
      </div>

      {/* Camera Flash Effects */}
      <AnimatePresence>
        {cameraFlashes.map((flash) => (
          <motion.div
            key={flash.id}
            className="absolute w-16 h-16 bg-white rounded-full opacity-90"
            style={{
              left: `${flash.x}%`,
              top: `${flash.y}%`,
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 2, 0], opacity: [0, 1, 0] }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
        ))}
      </AnimatePresence>

      {/* Applause Effect */}
      <AnimatePresence>
        {showApplause && (
          <motion.div
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-yellow-400 to-pink-400 text-black px-6 py-3 rounded-full font-bold text-lg shadow-2xl"
            initial={{ scale: 0, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0, y: 50 }}
          >
            <div className="flex items-center gap-2">
              <Crown className="h-5 w-5" />
              STUNNING CONFIDENCE!
              <Sparkles className="h-5 w-5" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Controls */}
      <div className="absolute bottom-4 left-4 right-4 flex justify-between">
        <motion.button
          className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-lg shadow-lg"
          onClick={() => onLiftChange(Math.max(0, leftLift - 10), rightLift)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Left -10%
        </motion.button>
        
        <motion.button
          className="bg-gradient-to-r from-pink-600 to-purple-600 text-white px-4 py-2 rounded-lg shadow-lg"
          onClick={() => onLiftChange(leftLift, Math.max(0, rightLift - 10))}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Right -10%
        </motion.button>
        
        <motion.button
          className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-6 py-2 rounded-lg shadow-lg"
          onClick={() => onLiftChange(Math.min(100, leftLift + 10), Math.min(100, rightLift + 10))}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Boost Both +10%
        </motion.button>
      </div>

      {/* Floating Hearts for High Confidence */}
      <AnimatePresence>
        {modelData.confidence > 85 && (
          <>
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-pink-400"
                style={{
                  left: `${45 + i * 2}%`,
                  top: '60%',
                }}
                initial={{ y: 0, opacity: 0, scale: 0 }}
                animate={{
                  y: -100,
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0]
                }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 3,
                  delay: i * 0.3,
                  repeat: Infinity,
                  repeatDelay: 2
                }}
              >
                <Heart className="h-4 w-4" />
              </motion.div>
            ))}
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FashionRunwayVisualization;