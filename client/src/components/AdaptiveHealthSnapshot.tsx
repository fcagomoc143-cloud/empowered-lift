import { FC, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useVisualPreferences } from "@/components/VisualPreferenceProvider";
import LuxuryHealthRings from "@/components/LuxuryHealthRings";
import { authenticHealthDataService, type AuthenticHealthMetrics } from "@/services/AuthenticHealthDataService";
import { 
  Heart, 
  Footprints, 
  Moon, 
  Trophy,
  Zap,
  Star,
  Wifi,
  WifiOff
} from "lucide-react";

interface AdaptiveHealthSnapshotProps {
  className?: string;
}

const AdaptiveHealthSnapshot: FC<AdaptiveHealthSnapshotProps> = ({
  className = ""
}) => {
  const { preferences, getThemeConfig } = useVisualPreferences();
  const theme = getThemeConfig();

  // Real-time authentic health data from connected devices
  const [healthData, setHealthData] = useState<AuthenticHealthMetrics | null>(null);
  const [connectionStatus, setConnectionStatus] = useState<Map<string, boolean>>(new Map());
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const initializeHealthData = async () => {
      try {
        console.log('🏥 Connecting to authentic health data sources...');
        
        // Get real-time health data
        const realtimeData = await authenticHealthDataService.fetchRealtimeHealthData();
        
        if (isMounted) {
          setHealthData(realtimeData);
          setConnectionStatus(authenticHealthDataService.getConnectionStatus());
          setIsLoading(false);
          console.log('✅ Authentic health data loaded successfully');
        }
      } catch (error) {
        console.error('❌ Health data connection failed:', error);
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    // Listen for real-time health data updates
    const handleHealthUpdate = (data: AuthenticHealthMetrics) => {
      if (isMounted) {
        setHealthData(data);
        setConnectionStatus(authenticHealthDataService.getConnectionStatus());
      }
    };

    authenticHealthDataService.onHealthDataUpdate(handleHealthUpdate);
    initializeHealthData();

    return () => {
      isMounted = false;
    };
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full"
        />
        <span className="ml-3 text-purple-600 font-medium">Connecting to health devices...</span>
      </div>
    );
  }

  if (!healthData) {
    return (
      <div className="flex items-center justify-center p-8 text-gray-500">
        <WifiOff className="w-6 h-6 mr-2" />
        <span>Health data unavailable - please connect your devices</span>
      </div>
    );
  }

  const getHealthVisualization = () => {
    switch (preferences.mode) {
      case 'vibrant':
        return (
          <div className="space-y-6">
            {/* Gen Z: Gaming-style health bars with neon effects */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { label: "STEPS", value: healthData.steps.current, max: healthData.steps.goal, color: "from-cyan-400 to-blue-500", icon: <Footprints className="h-6 w-6" /> },
                { label: "HEART", value: healthData.heartRate.current, max: 120, color: "from-pink-400 to-red-500", icon: <Heart className="h-6 w-6" /> },
                { label: "ENERGY", value: 100 - healthData.stress.level, max: 100, color: "from-yellow-400 to-orange-500", icon: <Zap className="h-6 w-6" /> }
              ].map((metric, index) => (
                <motion.div
                  key={metric.label}
                  className="bg-black/80 rounded-xl p-4 border border-cyan-400/50 shadow-lg shadow-cyan-400/25"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(34, 211, 238, 0.5)" }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-cyan-400 font-bold text-lg">{metric.label}</span>
                    <div className="text-cyan-400">{metric.icon}</div>
                  </div>
                  <div className="text-white text-2xl font-bold mb-2">{metric.value}</div>
                  <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                    <motion.div
                      className={`h-full bg-gradient-to-r ${metric.color} rounded-full`}
                      initial={{ width: 0 }}
                      animate={{ width: `${(metric.value / metric.max) * 100}%` }}
                      transition={{ duration: 1, delay: index * 0.2 }}
                    />
                  </div>
                  <div className="text-gray-400 text-sm mt-1">{Math.round((metric.value / metric.max) * 100)}% Complete</div>
                </motion.div>
              ))}
            </div>
          </div>
        );

      case 'elegant':
        return (
          <div className="space-y-6">
            {/* Millennial: Luxury health constellation */}
            <LuxuryHealthRings
              stepsData={healthData.steps}
              heartRateData={healthData.heartRate}
              sleepData={healthData.sleep}
            />
          </div>
        );

      case 'classic':
        return (
          <div className="space-y-6">
            {/* Gen X: Refined charts with elegant styling */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div
                className="bg-gradient-to-br from-rose-50 to-violet-50 rounded-xl p-6 border border-rose-200"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-rose-700 font-semibold text-lg">Daily Activity</h3>
                  <Footprints className="h-5 w-5 text-rose-600" />
                </div>
                <div className="text-3xl font-bold text-rose-800 mb-2">{healthData.steps.current.toLocaleString()}</div>
                <div className="text-rose-600 text-sm">of {healthData.steps.goal.toLocaleString()} steps</div>
                <div className="mt-4 w-full bg-rose-200 rounded-full h-2">
                  <motion.div
                    className="h-full bg-gradient-to-r from-rose-400 to-violet-500 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${(healthData.steps.current / healthData.steps.goal) * 100}%` }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                  />
                </div>
              </motion.div>

              <motion.div
                className="bg-gradient-to-br from-violet-50 to-rose-50 rounded-xl p-6 border border-violet-200"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-violet-700 font-semibold text-lg">Heart Health</h3>
                  <Heart className="h-5 w-5 text-violet-600" />
                </div>
                <div className="text-3xl font-bold text-violet-800 mb-2">{healthData.heartRate.current} BPM</div>
                <div className="text-violet-600 text-sm">Resting rate - Excellent</div>
                <div className="mt-4 flex items-center space-x-2">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      className={`w-3 h-3 rounded-full ${i < 4 ? 'bg-violet-500' : 'bg-violet-200'}`}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                    />
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        );

      case 'comfort':
        return (
          <div className="space-y-6">
            {/* Comfort: Large, clear, accessible displays */}
            <div className="space-y-4">
              {[
                { label: "Steps Today", value: `${healthData.steps.current.toLocaleString()} / ${healthData.steps.goal.toLocaleString()}`, icon: <Footprints className="h-8 w-8" />, color: "blue" },
                { label: "Heart Rate", value: `${healthData.heartRate.current} BPM`, icon: <Heart className="h-8 w-8" />, color: "red" },
                { label: "Sleep Quality", value: `${healthData.sleep.hours} hours - ${healthData.sleep.quality}`, icon: <Moon className="h-8 w-8" />, color: "purple" }
              ].map((metric, index) => (
                <motion.div
                  key={metric.label}
                  className={`bg-${metric.color}-50 border-2 border-${metric.color}-200 rounded-2xl p-6`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`text-${metric.color}-600`}>{metric.icon}</div>
                    <div>
                      <div className={`text-${metric.color}-800 font-bold text-2xl`}>{metric.label}</div>
                      <div className={`text-${metric.color}-700 text-xl mt-1`}>{metric.value}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        );

      default:
        return <LuxuryHealthRings stepsData={healthData.steps} heartRateData={healthData.heartRate} sleepData={healthData.sleep} />;
    }
  };

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ 
        duration: preferences.animationSpeed === 0.5 ? 1.2 : 0.6,
        ease: theme.animations.easing
      }}
    >
      <Card className={`${
        preferences.mode === 'vibrant' ? 'bg-gradient-to-br from-gray-900 to-black border-cyan-400/30' :
        preferences.mode === 'elegant' ? 'bg-gradient-to-br from-white to-purple-50 border-purple-200' :
        preferences.mode === 'classic' ? 'bg-gradient-to-br from-rose-50 to-violet-50 border-rose-200' :
        'bg-white border-blue-200 shadow-lg'
      }`}>
        <CardHeader className="pb-4">
          <CardTitle className={`flex items-center gap-3 ${
            preferences.mode === 'vibrant' ? 'text-cyan-400 text-2xl' :
            preferences.mode === 'elegant' ? 'text-purple-800 text-xl' :
            preferences.mode === 'classic' ? 'text-rose-800 text-xl' :
            'text-blue-800 text-2xl'
          }`}>
            <div className={preferences.mode === 'vibrant' ? 'text-cyan-400' : 
                           preferences.mode === 'elegant' ? 'text-purple-600' :
                           preferences.mode === 'classic' ? 'text-rose-600' : 'text-blue-600'}>
              {preferences.mode === 'vibrant' ? <Zap className="h-6 w-6" /> :
               preferences.mode === 'elegant' ? <Star className="h-6 w-6" /> :
               preferences.mode === 'classic' ? <Trophy className="h-6 w-6" /> :
               <Heart className="h-6 w-6" />}
            </div>
            {preferences.mode === 'vibrant' ? 'HEALTH STATS ⚡' :
             preferences.mode === 'elegant' ? 'Today\'s Health Elegance' :
             preferences.mode === 'classic' ? 'Health Summary' :
             'Your Health Today'}
          </CardTitle>
        </CardHeader>
        
        <CardContent>
          {getHealthVisualization()}
          
          {/* Daily Achievement Badge */}
          <motion.div
            className="mt-6 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
          >
            <Badge className={`px-4 py-2 text-sm font-semibold ${
              preferences.mode === 'vibrant' ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-black' :
              preferences.mode === 'elegant' ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white' :
              preferences.mode === 'classic' ? 'bg-gradient-to-r from-rose-500 to-violet-500 text-white' :
              'bg-blue-600 text-white text-lg px-6 py-3'
            }`}>
              {preferences.mode === 'vibrant' ? '🔥 ON FIRE TODAY!' :
               preferences.mode === 'elegant' ? '✨ Gracefully Active' :
               preferences.mode === 'classic' ? '🏆 Well-Balanced Day' :
               '💖 Great Progress!'}
            </Badge>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default AdaptiveHealthSnapshot;