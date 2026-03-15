import { FC, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useVisualPreferences, VisualMode } from "@/components/VisualPreferenceProvider";
import { 
  Sparkles, 
  Crown, 
  Gem, 
  Heart,
  Zap,
  Star,
  Users,
  Settings,
  Check
} from "lucide-react";

interface AgeDemographicsSelectorProps {
  isOpen: boolean;
  onClose: () => void;
}

const AgeDemographicsSelector: FC<AgeDemographicsSelectorProps> = ({
  isOpen,
  onClose
}) => {
  const { preferences, setMode } = useVisualPreferences();
  const [selectedMode, setSelectedMode] = useState<VisualMode>(preferences.mode);

  const demographicOptions = [
    {
      mode: 'vibrant' as VisualMode,
      title: 'Gen Z Vibrant',
      subtitle: '18-25 years',
      description: 'Bold, dynamic 3D effects with gaming-inspired visuals',
      features: [
        'Maximum 3D particle effects',
        'Vibrant neon color schemes',
        'Fast, energetic animations',
        'Instagram-worthy interfaces'
      ],
      icon: <Zap className="h-6 w-6" />,
      colors: 'from-pink-500 via-purple-500 to-cyan-500',
      bgPattern: 'bg-gradient-to-br from-pink-600/20 to-cyan-600/20',
      recommended: 'Digital Natives'
    },
    {
      mode: 'elegant' as VisualMode,
      title: 'Millennial Elegant',
      subtitle: '26-40 years',
      description: 'Sophisticated 3D with premium luxury aesthetics',
      features: [
        'Balanced 3D visual effects',
        'Professional yet stunning',
        'Smooth premium animations',
        'Social media friendly'
      ],
      icon: <Crown className="h-6 w-6" />,
      colors: 'from-purple-500 via-pink-500 to-yellow-500',
      bgPattern: 'bg-gradient-to-br from-purple-600/20 to-pink-600/20',
      recommended: 'Career Women'
    },
    {
      mode: 'classic' as VisualMode,
      title: 'Gen X Classic',
      subtitle: '41-55 years',
      description: 'Refined 3D effects with timeless elegance',
      features: [
        'Subtle 3D enhancements',
        'Classic luxury colors',
        'Smooth, predictable motion',
        'Sophisticated design'
      ],
      icon: <Gem className="h-6 w-6" />,
      colors: 'from-rose-500 via-violet-500 to-amber-500',
      bgPattern: 'bg-gradient-to-br from-rose-600/20 to-violet-600/20',
      recommended: 'Experienced Professionals'
    },
    {
      mode: 'comfort' as VisualMode,
      title: 'Boomer Comfort',
      subtitle: '55+ years',
      description: 'Gentle 3D with high accessibility and comfort',
      features: [
        'Minimal 3D effects',
        'High contrast display',
        'Gentle, clear animations',
        'Large, readable text'
      ],
      icon: <Heart className="h-6 w-6" />,
      colors: 'from-blue-500 via-teal-500 to-green-500',
      bgPattern: 'bg-gradient-to-br from-blue-600/20 to-teal-600/20',
      recommended: 'Comfort First'
    }
  ];

  const handleModeSelect = (mode: VisualMode) => {
    setSelectedMode(mode);
    setMode(mode);
    
    // Show confirmation and close after delay
    setTimeout(() => {
      onClose();
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-gray-200 p-6 rounded-t-2xl">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                  <Users className="h-8 w-8 text-purple-600" />
                  Choose Your Visual Experience
                </h2>
                <p className="text-gray-600 mt-2">
                  Select the interface style that feels most comfortable for you
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </Button>
            </div>
          </div>

          <div className="p-6 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {demographicOptions.map((option) => (
                <motion.div
                  key={option.mode}
                  className="relative"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Card 
                    className={`
                      cursor-pointer transition-all duration-300 border-2 overflow-hidden
                      ${selectedMode === option.mode 
                        ? 'border-purple-500 shadow-xl shadow-purple-500/25' 
                        : 'border-gray-200 hover:border-purple-300 hover:shadow-lg'
                      }
                    `}
                    onClick={() => handleModeSelect(option.mode)}
                  >
                    {/* Background Pattern */}
                    <div className={`absolute inset-0 ${option.bgPattern} opacity-50`} />
                    
                    {/* Selected Check */}
                    <AnimatePresence>
                      {selectedMode === option.mode && (
                        <motion.div
                          className="absolute top-4 right-4 bg-purple-600 text-white rounded-full p-1 z-10"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          exit={{ scale: 0 }}
                        >
                          <Check className="h-4 w-4" />
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <CardHeader className="relative z-10">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`p-3 rounded-full bg-gradient-to-r ${option.colors} text-white`}>
                            {option.icon}
                          </div>
                          <div>
                            <CardTitle className="text-lg">{option.title}</CardTitle>
                            <p className="text-sm text-gray-600">{option.subtitle}</p>
                          </div>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {option.recommended}
                        </Badge>
                      </div>
                    </CardHeader>

                    <CardContent className="relative z-10 space-y-4">
                      <p className="text-gray-700 text-sm">
                        {option.description}
                      </p>

                      <div className="space-y-2">
                        <h4 className="font-medium text-sm text-gray-900 flex items-center gap-2">
                          <Star className="h-4 w-4 text-yellow-500" />
                          Key Features
                        </h4>
                        <ul className="space-y-1">
                          {option.features.map((feature, index) => (
                            <li key={index} className="text-xs text-gray-600 flex items-center gap-2">
                              <div className="w-1.5 h-1.5 bg-purple-400 rounded-full" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Visual Preview */}
                      <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                        <div className="text-xs text-gray-500 mb-2">Visual Preview:</div>
                        <div className={`h-8 rounded bg-gradient-to-r ${option.colors} opacity-80`} />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Current Selection Info */}
            <motion.div
              className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-6"
              animate={{
                scale: selectedMode !== preferences.mode ? [1, 1.02, 1] : 1
              }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-3">
                <Sparkles className="h-6 w-6 text-purple-600" />
                <div>
                  <h3 className="font-bold text-purple-900">Experience Personalized!</h3>
                  <p className="text-purple-700 text-sm mt-1">
                    Your EmpowerLift interface will adapt to provide the perfect visual experience for your preferences.
                    All 3D effects, animations, and colors will be optimized for your comfort and enjoyment.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <div className="flex justify-between items-center pt-4">
              <Button
                variant="outline"
                onClick={onClose}
                className="flex items-center gap-2"
              >
                <Settings className="h-4 w-4" />
                Customize Later
              </Button>
              
              <Button
                onClick={() => handleModeSelect(selectedMode)}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white flex items-center gap-2"
              >
                <Sparkles className="h-4 w-4" />
                Apply Experience
              </Button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default AgeDemographicsSelector;