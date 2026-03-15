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
  Check
} from "lucide-react";

interface SimpleAgeDemographicsSelectorProps {
  isOpen: boolean;
  onClose: () => void;
}

const SimpleAgeDemographicsSelector: FC<SimpleAgeDemographicsSelectorProps> = ({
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
      description: 'Bold, dynamic effects with vibrant colors',
      icon: <Zap className="h-6 w-6" />,
      color: 'from-pink-500 to-cyan-500'
    },
    {
      mode: 'elegant' as VisualMode,
      title: 'Millennial Elegant',
      subtitle: '26-40 years',
      description: 'Sophisticated luxury aesthetics',
      icon: <Crown className="h-6 w-6" />,
      color: 'from-purple-500 to-pink-500'
    },
    {
      mode: 'classic' as VisualMode,
      title: 'Gen X Classic',
      subtitle: '41-55 years',
      description: 'Refined elegance with timeless design',
      icon: <Gem className="h-6 w-6" />,
      color: 'from-rose-500 to-amber-500'
    },
    {
      mode: 'comfort' as VisualMode,
      title: 'Comfort Mode',
      subtitle: '55+ years',
      description: 'High accessibility and clarity',
      icon: <Heart className="h-6 w-6" />,
      color: 'from-blue-500 to-green-500'
    }
  ];

  const handleModeSelect = (mode: VisualMode) => {
    setSelectedMode(mode);
    setMode(mode);
    setTimeout(() => {
      onClose();
    }, 1000);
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
          <div className="p-6 border-b border-gray-200">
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

                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className={`p-3 rounded-full bg-gradient-to-r ${option.color} text-white`}>
                          {option.icon}
                        </div>
                        <div>
                          <CardTitle className="text-lg">{option.title}</CardTitle>
                          <p className="text-sm text-gray-600">{option.subtitle}</p>
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent>
                      <p className="text-gray-700 text-sm">
                        {option.description}
                      </p>
                      <div className={`mt-4 h-8 rounded bg-gradient-to-r ${option.color} opacity-80`} />
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-6">
              <div className="flex items-center gap-3">
                <Sparkles className="h-6 w-6 text-purple-600" />
                <div>
                  <h3 className="font-bold text-purple-900">Experience Personalized!</h3>
                  <p className="text-purple-700 text-sm mt-1">
                    Your EmpowerLift interface will adapt to provide the perfect visual experience for your preferences.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default SimpleAgeDemographicsSelector;