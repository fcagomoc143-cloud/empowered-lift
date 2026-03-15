import { FC } from "react";
import { motion } from "framer-motion";
import { useAdaptiveStyles } from "@/components/VisualPreferenceProvider";
import ThreeDEmpowerLiftBra from "@/components/ThreeDEmpowerLiftBra";
import CinematicBraVisualization from "@/components/CinematicBraVisualization";
import FashionRunwayVisualization from "@/components/FashionRunwayVisualization";
import InteractiveBraVisualization from "@/components/InteractiveBraVisualization";

interface AdaptiveThreeDEmpowerLiftProps {
  leftLift: number;
  rightLift: number;
  onLiftChange: (left: number, right: number) => void;
  isAdjusting: boolean;
  className?: string;
}

const AdaptiveThreeDEmpowerLift: FC<AdaptiveThreeDEmpowerLiftProps> = ({
  leftLift,
  rightLift,
  onLiftChange,
  isAdjusting,
  className = ""
}) => {
  const { preferences, getThemeConfig, getAnimationDuration, get3DScale } = useAdaptiveStyles();
  const theme = getThemeConfig();

  // Select appropriate visualization based on visual mode
  const getVisualization = () => {
    switch (preferences.mode) {
      case 'vibrant':
        // Gen Z gets the full cinematic experience with maximum effects
        return (
          <CinematicBraVisualization
            leftLift={leftLift}
            rightLift={rightLift}
            onLiftChange={onLiftChange}
            isAdjusting={isAdjusting}
            className="h-96"
          />
        );
      
      case 'elegant':
        // Millennials get the sophisticated 3D experience
        return (
          <ThreeDEmpowerLiftBra
            leftLift={leftLift}
            rightLift={rightLift}
            onLiftChange={onLiftChange}
            isAdjusting={isAdjusting}
            className="h-96"
          />
        );
      
      case 'classic':
        // Gen X gets the fashion runway with refined aesthetics
        return (
          <FashionRunwayVisualization
            leftLift={leftLift}
            rightLift={rightLift}
            onLiftChange={onLiftChange}
            isAdjusting={isAdjusting}
            className="h-80"
          />
        );
      
      case 'comfort':
        // Baby Boomers get the simple, clear interactive visualization
        return (
          <InteractiveBraVisualization
            leftLift={leftLift}
            rightLift={rightLift}
            onLiftChange={onLiftChange}
            isAdjusting={isAdjusting}
            className="h-72"
          />
        );
      
      default:
        return (
          <ThreeDEmpowerLiftBra
            leftLift={leftLift}
            rightLift={rightLift}
            onLiftChange={onLiftChange}
            isAdjusting={isAdjusting}
            className="h-96"
          />
        );
    }
  };

  return (
    <motion.div
      className={`relative ${className}`}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ 
        opacity: 1, 
        scale: get3DScale(1),
      }}
      transition={{ 
        duration: getAnimationDuration(0.8),
        ease: theme.animations.easing
      }}
      style={{
        '--animation-duration': `${getAnimationDuration(1)}s`,
        '--primary-color': theme.colors.primary,
        '--secondary-color': theme.colors.secondary,
        '--accent-color': theme.colors.accent,
      } as React.CSSProperties}
    >
      {/* Adaptive Background Effects */}
      {theme.effects.particles && (
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            background: theme.colors.background,
            opacity: preferences.colorIntensity * 0.1,
            filter: `blur(${theme.effects.blur * 0.5}px)`
          }}
        />
      )}

      {/* Main Visualization */}
      <div className="relative z-10">
        {getVisualization()}
      </div>

      {/* Age-Appropriate Glow Effects */}
      {theme.effects.glow && (
        <div 
          className="absolute inset-0 pointer-events-none rounded-lg"
          style={{
            boxShadow: `0 0 ${theme.effects.glow}px ${theme.colors.primary}20`,
            filter: preferences.mode === 'comfort' ? 'none' : `blur(${theme.effects.blur * 0.3}px)`
          }}
        />
      )}

      {/* Accessibility Enhancements for Comfort Mode */}
      {preferences.mode === 'comfort' && (
        <div className="absolute bottom-2 left-2 right-2 bg-white/90 backdrop-blur-sm rounded-lg p-3 text-center">
          <div 
            className="text-lg font-bold"
            style={{ 
              fontSize: `${preferences.fontSize * 1.2}rem`,
              color: theme.colors.primary 
            }}
          >
            EmpowerLift Control: Left {leftLift}% | Right {rightLift}%
          </div>
          <div className="text-sm text-gray-600 mt-1">
            Tap and drag to adjust lift levels
          </div>
        </div>
      )}

      {/* Visual Mode Indicator */}
      <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm rounded-full px-3 py-1 text-white text-xs">
        {preferences.mode.charAt(0).toUpperCase() + preferences.mode.slice(1)} Mode
      </div>
    </motion.div>
  );
};

export default AdaptiveThreeDEmpowerLift;