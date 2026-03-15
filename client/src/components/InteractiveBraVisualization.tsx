import { FC, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface InteractiveBraVisualizationProps {
  leftLift: number;
  rightLift: number;
  onLiftChange: (left: number, right: number) => void;
  isAdjusting: boolean;
  className?: string;
}

const InteractiveBraVisualization: FC<InteractiveBraVisualizationProps> = ({
  leftLift,
  rightLift,
  onLiftChange,
  isAdjusting,
  className = ""
}) => {
  const [isDragging, setIsDragging] = useState<'left' | 'right' | null>(null);
  const [hoverZone, setHoverZone] = useState<'left' | 'right' | null>(null);

  // Calculate lift positions (0-100% mapped to SVG coordinates)
  const leftLiftPosition = 180 - (leftLift * 1.2); // Inverted for lift effect
  const rightLiftPosition = 180 - (rightLift * 1.2);

  // Get color based on comfort level
  const getComfortColor = (liftLevel: number) => {
    if (liftLevel < 20) return "#60A5FA"; // Blue - relaxed
    if (liftLevel < 40) return "#34D399"; // Green - optimal
    if (liftLevel < 60) return "#FBBF24"; // Yellow - moderate
    if (liftLevel < 80) return "#F87171"; // Orange - firm
    return "#EF4444"; // Red - maximum
  };

  const handleMouseDown = (side: 'left' | 'right') => {
    setIsDragging(side);
  };

  const handleMouseMove = (e: React.MouseEvent<SVGElement>) => {
    if (!isDragging) return;
    
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    const y = e.clientY - rect.top;
    
    // Map SVG Y coordinate to lift percentage (60-300 SVG units = 0-100%)
    const liftPercent = Math.max(0, Math.min(100, ((300 - y) / 240) * 100));
    
    if (isDragging === 'left') {
      onLiftChange(Math.round(liftPercent), rightLift);
    } else {
      onLiftChange(leftLift, Math.round(liftPercent));
    }
  };

  const handleMouseUp = () => {
    setIsDragging(null);
  };

  useEffect(() => {
    const handleGlobalMouseUp = () => setIsDragging(null);
    document.addEventListener('mouseup', handleGlobalMouseUp);
    return () => document.removeEventListener('mouseup', handleGlobalMouseUp);
  }, []);

  return (
    <div className={`relative ${className}`}>
      {/* Title and Instructions */}
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Interactive Lift Control</h3>
        <p className="text-sm text-gray-600">Click and drag the lift zones to adjust support levels</p>
      </div>

      {/* Interactive SVG Bra Visualization */}
      <div className="relative bg-gradient-to-br from-rose-50 to-purple-50 rounded-2xl p-6 border border-rose-200 shadow-lg">
        <svg
          width="100%"
          height="350"
          viewBox="0 0 400 350"
          className="cursor-pointer"
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          {/* Background Pattern */}
          <defs>
            <pattern id="subtleGrid" patternUnits="userSpaceOnUse" width="20" height="20">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#F3F4F6" strokeWidth="1" opacity="0.3"/>
            </pattern>
            
            {/* Gradient for bra cups */}
            <radialGradient id="leftCupGradient" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={getComfortColor(leftLift)} stopOpacity="0.3"/>
              <stop offset="100%" stopColor={getComfortColor(leftLift)} stopOpacity="0.1"/>
            </radialGradient>
            
            <radialGradient id="rightCupGradient" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={getComfortColor(rightLift)} stopOpacity="0.3"/>
              <stop offset="100%" stopColor={getComfortColor(rightLift)} stopOpacity="0.1"/>
            </radialGradient>

            {/* Lift effect gradient */}
            <linearGradient id="liftGradient" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#E5E7EB" stopOpacity="0.5"/>
              <stop offset="100%" stopColor="#F9FAFB" stopOpacity="0.9"/>
            </linearGradient>
          </defs>

          {/* Background Grid */}
          <rect width="100%" height="100%" fill="url(#subtleGrid)"/>

          {/* Bra Outline - Elegant silhouette */}
          <path
            d="M 120 140 Q 140 120 160 130 Q 180 140 200 130 Q 220 120 240 140 Q 260 160 280 180 Q 290 200 285 220 L 280 240 Q 270 250 250 245 L 230 240 Q 210 235 200 240 Q 190 235 170 240 L 150 245 Q 130 250 120 240 L 115 220 Q 110 200 120 180 Q 140 160 120 140 Z"
            fill="none"
            stroke="#D1D5DB"
            strokeWidth="2"
            className="drop-shadow-sm"
          />

          {/* Center Gore */}
          <path
            d="M 195 240 L 205 240 L 203 200 L 197 200 Z"
            fill="#E5E7EB"
            stroke="#D1D5DB"
            strokeWidth="1"
          />

          {/* Left Cup - Interactive Zone */}
          <motion.ellipse
            cx="150"
            cy={leftLiftPosition}
            rx="45"
            ry="35"
            fill="url(#leftCupGradient)"
            stroke={hoverZone === 'left' || isDragging === 'left' ? getComfortColor(leftLift) : "#E5E7EB"}
            strokeWidth={hoverZone === 'left' || isDragging === 'left' ? "3" : "2"}
            className="cursor-grab active:cursor-grabbing transition-all duration-200"
            onMouseDown={() => handleMouseDown('left')}
            onMouseEnter={() => setHoverZone('left')}
            onMouseLeave={() => setHoverZone(null)}
            animate={{
              cy: leftLiftPosition,
              scale: hoverZone === 'left' || isDragging === 'left' ? 1.05 : 1
            }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />

          {/* Right Cup - Interactive Zone */}
          <motion.ellipse
            cx="250"
            cy={rightLiftPosition}
            rx="45"
            ry="35"
            fill="url(#rightCupGradient)"
            stroke={hoverZone === 'right' || isDragging === 'right' ? getComfortColor(rightLift) : "#E5E7EB"}
            strokeWidth={hoverZone === 'right' || isDragging === 'right' ? "3" : "2"}
            className="cursor-grab active:cursor-grabbing transition-all duration-200"
            onMouseDown={() => handleMouseDown('right')}
            onMouseEnter={() => setHoverZone('right')}
            onMouseLeave={() => setHoverZone(null)}
            animate={{
              cy: rightLiftPosition,
              scale: hoverZone === 'right' || isDragging === 'right' ? 1.05 : 1
            }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />

          {/* Lift Level Indicators */}
          <text x="150" y={leftLiftPosition - 50} textAnchor="middle" className="fill-gray-700 text-sm font-medium">
            {leftLift}%
          </text>
          <text x="250" y={rightLiftPosition - 50} textAnchor="middle" className="fill-gray-700 text-sm font-medium">
            {rightLift}%
          </text>

          {/* Comfort Zone Labels */}
          <text x="150" y={leftLiftPosition + 55} textAnchor="middle" className="fill-gray-600 text-xs">
            Left Cup
          </text>
          <text x="250" y={rightLiftPosition + 55} textAnchor="middle" className="fill-gray-600 text-xs">
            Right Cup
          </text>

          {/* Adjustment Guides */}
          {isDragging && (
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Vertical guidelines */}
              <line x1="150" y1="60" x2="150" y2="300" stroke="#94A3B8" strokeWidth="1" strokeDasharray="4,4" opacity="0.5"/>
              <line x1="250" y1="60" x2="250" y2="300" stroke="#94A3B8" strokeWidth="1" strokeDasharray="4,4" opacity="0.5"/>
              
              {/* Comfort zones */}
              <rect x="130" y="60" width="40" height="30" fill="#34D399" opacity="0.2" rx="4"/>
              <rect x="230" y="60" width="40" height="30" fill="#34D399" opacity="0.2" rx="4"/>
              <text x="150" y="80" textAnchor="middle" className="fill-gray-600 text-xs">Optimal</text>
              <text x="250" y="80" textAnchor="middle" className="fill-gray-600 text-xs">Optimal</text>
            </motion.g>
          )}
        </svg>

        {/* Status Indicator */}
        <div className="absolute top-4 right-4">
          <AnimatePresence>
            {isAdjusting && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-medium shadow-lg"
              >
                Adjusting...
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Comfort Level Legend */}
      <div className="mt-4 bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
        <h4 className="text-sm font-medium text-gray-700 mb-2">Comfort Levels</h4>
        <div className="flex justify-between items-center text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-400"></div>
            <span className="text-gray-600">Relaxed</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-400"></div>
            <span className="text-gray-600">Optimal</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
            <span className="text-gray-600">Moderate</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-orange-400"></div>
            <span className="text-gray-600">Firm</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400"></div>
            <span className="text-gray-600">Maximum</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveBraVisualization;