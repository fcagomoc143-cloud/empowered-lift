import { FC, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useVisualPreferences } from "@/components/VisualPreferenceProvider";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import ProfessionalVideoIntro from "@/components/ProfessionalVideoIntro";
import SimpleAgeDemographicsSelector from "@/components/SimpleAgeDemographicsSelector";
// import WorldClassFeaturesPreview from "@/components/WorldClassFeaturesPreview";
import { 
  Heart, Zap, Shield, Brain, Activity, Thermometer, 
  Droplets, TrendingUp, AlertTriangle, CheckCircle,
  Smartphone, Wifi, Battery, Settings, User, Star, Camera, Upload, Palette
} from "lucide-react";

// Revolutionary EmpowerLift Smart Bra Control Interface with Premium Temperature Control
const SmartBraController: FC = () => {
  const [leftLift, setLeftLift] = useState(65);
  const [rightLift, setRightLift] = useState(62);
  const [isAutoMode, setIsAutoMode] = useState(true);
  const [currentActivity, setCurrentActivity] = useState("Office Work");
  const [comfortLevel, setComfortLevel] = useState(92);
  const [personalizedFit, setPersonalizedFit] = useState(94);
  const [painReliefScore, setPainReliefScore] = useState(89);
  const [confidenceBoost, setConfidenceBoost] = useState(96);
  
  // Premium Temperature Control Features
  const [hasTemperatureControl, setHasTemperatureControl] = useState(true);
  const [isHeatingEnabled, setIsHeatingEnabled] = useState(false);
  const [isCoolingEnabled, setIsCoolingEnabled] = useState(true);
  const [currentTemp, setCurrentTemp] = useState(22.3); // Celsius
  const [targetTemp, setTargetTemp] = useState(20.0);
  const [leftCupTemp, setLeftCupTemp] = useState(21.8);
  const [rightCupTemp, setRightCupTemp] = useState(22.1);
  const [ambientTemp, setAmbientTemp] = useState(24.2);
  const [tempMode, setTempMode] = useState<'auto' | 'heating' | 'cooling' | 'off'>('cooling');

  // Revolutionary Breast Enhancement Technology
  const [hasEnhancementTech, setHasEnhancementTech] = useState(true);
  const [enhancementLevel, setEnhancementLevel] = useState(2); // 0-4 levels
  const [isEnhancementActive, setIsEnhancementActive] = useState(false);
  const [currentCupSize, setCurrentCupSize] = useState("B");
  const [enhancedCupSize, setEnhancedCupSize] = useState("C");
  const [confidenceBoostLevel, setConfidenceBoostLevel] = useState(85);
  const [youthfulnessScore, setYouthfulnessScore] = useState(92);
  const [magneticIntensity, setMagneticIntensity] = useState(60);

  // Simulate real-time temperature updates
  useEffect(() => {
    const interval = setInterval(() => {
      if (tempMode === 'heating' && isHeatingEnabled) {
        setCurrentTemp(prev => Math.min(prev + 0.1, targetTemp));
        setLeftCupTemp(prev => Math.min(prev + 0.08, targetTemp - 0.2));
        setRightCupTemp(prev => Math.min(prev + 0.09, targetTemp - 0.1));
      } else if (tempMode === 'cooling' && isCoolingEnabled) {
        setCurrentTemp(prev => Math.max(prev - 0.12, targetTemp));
        setLeftCupTemp(prev => Math.max(prev - 0.1, targetTemp - 0.3));
        setRightCupTemp(prev => Math.max(prev - 0.11, targetTemp - 0.2));
      }
    }, 2000);
    
    return () => clearInterval(interval);
  }, [tempMode, targetTemp, isHeatingEnabled, isCoolingEnabled]);

  // Enhancement technology effects
  useEffect(() => {
    const sizingMap: Record<number, string> = { 0: "B", 1: "B+", 2: "C", 3: "C+", 4: "D" };
    setEnhancedCupSize(sizingMap[enhancementLevel] || "B");
    
    if (isEnhancementActive) {
      setConfidenceBoostLevel(85 + (enhancementLevel * 8));
      setYouthfulnessScore(92 + (enhancementLevel * 2));
    } else {
      setConfidenceBoostLevel(85);
      setYouthfulnessScore(92);
    }
  }, [enhancementLevel, isEnhancementActive]);

  return (
    <motion.div
      className="backdrop-blur-xl bg-white/10 rounded-3xl border border-white/20 p-8 shadow-2xl"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02, boxShadow: "0 0 40px rgba(139, 92, 246, 0.3)" }}
      transition={{ duration: 0.8 }}
    >
      <div className="text-center mb-8">
        <motion.h2 
          className="text-4xl font-bold text-white mb-2"
          animate={{ color: ['#8B5CF6', '#EC4899', '#3B82F6', '#8B5CF6'] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          🌟 EmpowerLift Smart Bra Control 🌟
        </motion.h2>
        <p className="text-white/80 text-lg">Revolutionary magnetic lift technology that adapts to YOU</p>
        <Badge variant="secondary" className="mt-2 bg-green-500/20 text-green-300 border-green-400">
          <Wifi className="w-4 h-4 mr-1" />
          Connected • AI Active
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Breast Control */}
        <motion.div 
          className="space-y-4"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          <h3 className="text-2xl font-semibold text-white flex items-center gap-2">
            <div className="w-6 h-6 bg-pink-500 rounded-full"></div>
            Left Support
          </h3>
          <div className="relative">
            <Progress value={leftLift} className="h-6 bg-white/20" />
            <span className="absolute inset-0 flex items-center justify-center text-white font-bold">
              {leftLift}% Lift
            </span>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setLeftLift(Math.max(0, leftLift - 10))}
              className="border-white text-white bg-black/30 hover:bg-black/50 hover:text-white"
            >
              -10%
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setLeftLift(Math.min(100, leftLift + 10))}
              className="border-white text-white bg-black/30 hover:bg-black/50 hover:text-white"
            >
              +10%
            </Button>
          </div>
        </motion.div>

        {/* Right Breast Control */}
        <motion.div 
          className="space-y-4"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          <h3 className="text-2xl font-semibold text-white flex items-center gap-2">
            <div className="w-6 h-6 bg-purple-500 rounded-full"></div>
            Right Support
          </h3>
          <div className="relative">
            <Progress value={rightLift} className="h-6 bg-white/20" />
            <span className="absolute inset-0 flex items-center justify-center text-white font-bold">
              {rightLift}% Lift
            </span>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setRightLift(Math.max(0, rightLift - 10))}
              className="border-white text-white bg-black/30 hover:bg-black/50 hover:text-white"
            >
              -10%
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setRightLift(Math.min(100, rightLift + 10))}
              className="border-white text-white bg-black/30 hover:bg-black/50 hover:text-white"
            >
              +10%
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Premium Climate Control Panel */}
      {hasTemperatureControl && (
        <motion.div 
          className="mt-8 bg-gradient-to-br from-blue-500/20 to-cyan-400/20 backdrop-blur-lg rounded-2xl p-6 border border-cyan-400/30"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Thermometer className="w-6 h-6 text-cyan-300" />
              <h3 className="text-xl font-bold text-white">Climate Control</h3>
              <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-400">
                Premium Feature
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant={tempMode === 'heating' ? 'default' : 'outline'}
                size="sm"
                onClick={() => {
                  setTempMode('heating');
                  setIsHeatingEnabled(true);
                  setIsCoolingEnabled(false);
                  setTargetTemp(26.0);
                }}
                className="text-xs bg-red-500/20 hover:bg-red-500/30 text-red-300 border-red-400"
              >
                🔥 Heat
              </Button>
              <Button
                variant={tempMode === 'cooling' ? 'default' : 'outline'}
                size="sm"
                onClick={() => {
                  setTempMode('cooling');
                  setIsCoolingEnabled(true);
                  setIsHeatingEnabled(false);
                  setTargetTemp(18.0);
                }}
                className="text-xs bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 border-blue-400"
              >
                ❄️ Cool
              </Button>
              <Button
                variant={tempMode === 'off' ? 'default' : 'outline'}
                size="sm"
                onClick={() => {
                  setTempMode('off');
                  setIsHeatingEnabled(false);
                  setIsCoolingEnabled(false);
                }}
                className="text-xs"
              >
                Off
              </Button>
            </div>
          </div>

          {/* Real-Time Temperature Display */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            <motion.div 
              className="bg-white/10 backdrop-blur-lg rounded-xl p-3 text-center border border-white/20"
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Thermometer className="w-6 h-6 mx-auto mb-2 text-cyan-300" />
              <div className="text-xl font-bold text-white">{currentTemp.toFixed(1)}°C</div>
              <div className="text-white/70 text-xs">Current Temp</div>
            </motion.div>
            
            <motion.div className="bg-white/10 backdrop-blur-lg rounded-xl p-3 text-center border border-white/20">
              <div className="text-lg font-bold text-pink-300">{leftCupTemp.toFixed(1)}°C</div>
              <div className="text-white/70 text-xs">Left Cup</div>
              <div className={`w-2 h-2 rounded-full mx-auto mt-1 ${
                tempMode === 'heating' ? 'bg-red-400 animate-pulse' : 
                tempMode === 'cooling' ? 'bg-blue-400 animate-pulse' : 'bg-gray-400'
              }`}></div>
            </motion.div>

            <motion.div className="bg-white/10 backdrop-blur-lg rounded-xl p-3 text-center border border-white/20">
              <div className="text-lg font-bold text-pink-300">{rightCupTemp.toFixed(1)}°C</div>
              <div className="text-white/70 text-xs">Right Cup</div>
              <div className={`w-2 h-2 rounded-full mx-auto mt-1 ${
                tempMode === 'heating' ? 'bg-red-400 animate-pulse' : 
                tempMode === 'cooling' ? 'bg-blue-400 animate-pulse' : 'bg-gray-400'
              }`}></div>
            </motion.div>

            <motion.div className="bg-white/10 backdrop-blur-lg rounded-xl p-3 text-center border border-white/20">
              <div className="text-lg font-bold text-green-300">{ambientTemp.toFixed(1)}°C</div>
              <div className="text-white/70 text-xs">Ambient</div>
            </motion.div>
          </div>

          {/* Temperature Target Control */}
          <div className="flex items-center justify-between bg-white/5 rounded-xl p-3 mb-4">
            <span className="text-white/80 text-sm">Target Temperature:</span>
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setTargetTemp(prev => Math.max(prev - 0.5, 15.0))}
                className="h-8 w-8 p-0 text-white hover:bg-white/10"
              >
                -
              </Button>
              <span className="text-white font-bold min-w-[4rem] text-center">
                {targetTemp.toFixed(1)}°C
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setTargetTemp(prev => Math.min(prev + 0.5, 30.0))}
                className="h-8 w-8 p-0 text-white hover:bg-white/10"
              >
                +
              </Button>
            </div>
          </div>

          {/* Climate Status */}
          <div className="text-center">
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs ${
              tempMode === 'heating' ? 'bg-red-500/20 text-red-300' :
              tempMode === 'cooling' ? 'bg-blue-500/20 text-blue-300' :
              'bg-gray-500/20 text-gray-300'
            }`}>
              {tempMode === 'heating' && '🔥 Warming to ideal temperature'}
              {tempMode === 'cooling' && '❄️ Cooling for optimal comfort'}
              {tempMode === 'off' && '⭕ Climate control disabled'}
              {tempMode === 'auto' && '🤖 Auto-adjusting based on activity'}
            </div>
          </div>
        </motion.div>
      )}

      {/* Revolutionary Magnetic Enhancement Technology */}
      {hasEnhancementTech && (
        <motion.div 
          className="mt-8 bg-gradient-to-br from-pink-500/20 to-purple-400/20 backdrop-blur-lg rounded-2xl p-6 border border-pink-400/30"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Star className="w-6 h-6 text-pink-300" />
              <h3 className="text-xl font-bold text-white">Magnetic Enhancement Technology</h3>
              <Badge className="bg-pink-500/20 text-pink-300 border-pink-400">
                Patent Pending
              </Badge>
            </div>
            <Button
              variant={isEnhancementActive ? 'default' : 'outline'}
              onClick={() => setIsEnhancementActive(!isEnhancementActive)}
              className={isEnhancementActive ? "bg-pink-600 hover:bg-pink-700" : "border-pink-400 text-pink-300 hover:bg-pink-500/20"}
            >
              {isEnhancementActive ? "Enhancement ON" : "Activate Enhancement"}
            </Button>
          </div>

          <div className="text-white/90 text-sm mb-4 bg-white/5 rounded-xl p-3">
            <strong className="text-pink-300">Revolutionary Breakthrough:</strong> Our magnetic repulsive technology allows you to naturally enhance your appearance with multiple sizing options. Control your confidence and how people perceive you - whether for job interviews, career opportunities, fashion, or personal empowerment. This life-changing technology gives you the power to present your most confident self.
          </div>

          {/* Size Enhancement Control */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-3 text-center border border-white/20">
              <div className="text-lg font-bold text-white">{currentCupSize}</div>
              <div className="text-white/70 text-xs">Natural Size</div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-3 text-center border border-pink-400/50">
              <div className="text-xl font-bold text-pink-300">{enhancedCupSize}</div>
              <div className="text-white/70 text-xs">Enhanced Size</div>
              {isEnhancementActive && (
                <div className="w-2 h-2 rounded-full mx-auto mt-1 bg-pink-400 animate-pulse"></div>
              )}
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-3 text-center border border-white/20">
              <div className="text-lg font-bold text-purple-300">{youthfulnessScore}%</div>
              <div className="text-white/70 text-xs">Youthful Appeal</div>
            </div>
          </div>

          {/* Enhancement Level Control */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-white/80 text-sm">Enhancement Level:</span>
              <span className="text-pink-300 font-bold">
                {['Natural', 'Subtle+', 'Noticeable', 'Confident', 'Maximum'][enhancementLevel]}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {[0, 1, 2, 3, 4].map((level) => (
                <Button
                  key={level}
                  variant={enhancementLevel === level ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setEnhancementLevel(level)}
                  className={`flex-1 text-xs ${
                    enhancementLevel === level 
                      ? 'bg-pink-600 hover:bg-pink-700' 
                      : 'border-pink-400/30 text-pink-300 hover:bg-pink-500/20'
                  }`}
                >
                  {level + 1}
                </Button>
              ))}
            </div>
          </div>

          {/* Confidence & Appeal Metrics */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-white/5 rounded-xl p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white/80 text-sm">Confidence Boost</span>
                <span className="text-pink-300 font-bold">{confidenceBoostLevel}%</span>
              </div>
              <Progress value={confidenceBoostLevel} className="h-2" />
            </div>

            <div className="bg-white/5 rounded-xl p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white/80 text-sm">Magnetic Intensity</span>
                <span className="text-purple-300 font-bold">{magneticIntensity + (enhancementLevel * 15)}%</span>
              </div>
              <Progress value={magneticIntensity + (enhancementLevel * 15)} className="h-2" />
            </div>
          </div>

          {/* Situations & Benefits */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
            {[
              { icon: "💼", label: "Job Interview", boost: "+35% Confidence" },
              { icon: "🎯", label: "Career Growth", boost: "+42% Presence" },
              { icon: "👗", label: "Fashion Events", boost: "+28% Appeal" },
              { icon: "💕", label: "Dating", boost: "+38% Attraction" }
            ].map((situation, index) => (
              <motion.div
                key={index}
                className="bg-white/5 rounded-xl p-3 text-center"
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
              >
                <div className="text-xl mb-1">{situation.icon}</div>
                <div className="text-xs text-white/80">{situation.label}</div>
                <div className="text-xs text-pink-300 font-semibold">{situation.boost}</div>
              </motion.div>
            ))}
          </div>

          {/* Enhancement Status */}
          <div className="text-center">
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm ${
              isEnhancementActive ? 'bg-pink-500/20 text-pink-300' : 'bg-gray-500/20 text-gray-300'
            }`}>
              {isEnhancementActive ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-pink-400 animate-pulse"></span>
                  ✨ Enhancement Active - You're radiating confidence and youthful energy
                </>
              ) : (
                <>
                  ⭕ Enhancement Ready - Activate to transform your presence and appeal
                </>
              )}
            </div>
            {isEnhancementActive && (
              <p className="text-xs text-white/70 mt-2">
                "This will change your life with men" - Revolutionary magnetic technology for natural enhancement
              </p>
            )}
          </div>
        </motion.div>
      )}

      {/* Activity Detection & Auto Mode */}
      <div className="mt-8 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold text-white">Smart Activity Detection</h3>
          <Button
            variant={isAutoMode ? "default" : "outline"}
            onClick={() => setIsAutoMode(!isAutoMode)}
            className={isAutoMode ? "bg-green-600 hover:bg-green-700" : "border-white/20 text-white hover:bg-white/10"}
          >
            <Brain className="w-4 h-4 mr-2" />
            {isAutoMode ? "AUTO ON" : "MANUAL"}
          </Button>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { name: "Office Work", icon: "💼", active: currentActivity === "Office Work" },
            { name: "Exercise", icon: "🏃‍♀️", active: false },
            { name: "Social Event", icon: "🎉", active: false },
            { name: "Sleep", icon: "🌙", active: false }
          ].map((activity) => (
            <motion.button
              key={activity.name}
              className={`p-4 rounded-xl border text-center transition-all ${
                activity.active 
                  ? "bg-purple-600/30 border-purple-400 text-white" 
                  : "bg-white/5 border-white/20 text-white/70 hover:bg-white/10"
              }`}
              onClick={() => setCurrentActivity(activity.name)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="text-2xl mb-2">{activity.icon}</div>
              <div className="text-sm font-medium">{activity.name}</div>
            </motion.button>
          ))}
        </div>
      </div>



      {/* Revolutionary Pain-Point Solutions */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-4 gap-4">
        <motion.div 
          className="bg-green-500/20 border border-green-400/50 rounded-xl p-4"
          animate={{ borderColor: ['rgba(34, 197, 94, 0.5)', 'rgba(34, 197, 94, 0.8)', 'rgba(34, 197, 94, 0.5)'] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="flex items-center gap-3">
            <Heart className="w-6 h-6 text-green-400" />
            <div>
              <div className="text-white font-semibold">Comfort Level</div>
              <div className="text-green-300 text-2xl font-bold">{comfortLevel}%</div>
              <div className="text-green-200 text-xs">No underwire pain!</div>
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          className="bg-pink-500/20 border border-pink-400/50 rounded-xl p-4"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <div className="flex items-center gap-3">
            <Star className="w-6 h-6 text-pink-400" />
            <div>
              <div className="text-white font-semibold">Perfect Fit</div>
              <div className="text-pink-300 text-2xl font-bold">{personalizedFit}%</div>
              <div className="text-pink-200 text-xs">Personalized to YOU</div>
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          className="bg-blue-500/20 border border-blue-400/50 rounded-xl p-4"
          animate={{ opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6 text-blue-400" />
            <div>
              <div className="text-white font-semibold">Pain Relief</div>
              <div className="text-blue-300 text-2xl font-bold">{painReliefScore}%</div>
              <div className="text-blue-200 text-xs">Back & shoulder relief</div>
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          className="bg-yellow-500/20 border border-yellow-400/50 rounded-xl p-4"
          animate={{ 
            boxShadow: ['0 0 10px rgba(234, 179, 8, 0.3)', '0 0 20px rgba(234, 179, 8, 0.6)', '0 0 10px rgba(234, 179, 8, 0.3)']
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="flex items-center gap-3">
            <Zap className="w-6 h-6 text-yellow-400" />
            <div>
              <div className="text-white font-semibold">Confidence</div>
              <div className="text-yellow-300 text-2xl font-bold">{confidenceBoost}%</div>
              <div className="text-yellow-200 text-xs">Feel empowered!</div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

// Advanced Real-Time Health & Comfort Monitoring - ITERATION 3
const HealthMonitoringDashboard: FC = () => {
  const [realTimeMetrics, setRealTimeMetrics] = useState({
    heartRate: 72,
    postureScore: 85,
    stressLevel: "Low",
    hydration: "Good",
    underBoobSweat: 12,
    wireFreePain: 0,
    strapSlippage: 2,
    braSizeAccuracy: 98
  });

  const healthMetrics = [
    { label: "Heart Rate", value: `${realTimeMetrics.heartRate} BPM`, icon: Heart, color: "text-red-400", bg: "bg-red-500/20", trend: "stable" },
    { label: "Perfect Posture", value: `${realTimeMetrics.postureScore}%`, icon: Activity, color: "text-green-400", bg: "bg-green-500/20", trend: "improving" },
    { label: "Zero Pain", value: `${realTimeMetrics.wireFreePain}% Pain`, icon: Shield, color: "text-blue-400", bg: "bg-blue-500/20", trend: "excellent" },
    { label: "No Sweat Buildup", value: `${realTimeMetrics.underBoobSweat}%`, icon: Droplets, color: "text-cyan-400", bg: "bg-cyan-500/20", trend: "controlled" },
    { label: "Strap Security", value: `${100 - realTimeMetrics.strapSlippage}%`, icon: CheckCircle, color: "text-purple-400", bg: "bg-purple-500/20", trend: "locked" },
    { label: "Size Accuracy", value: `${realTimeMetrics.braSizeAccuracy}%`, icon: Star, color: "text-yellow-400", bg: "bg-yellow-500/20", trend: "perfect" }
  ];

  return (
    <motion.div
      className="backdrop-blur-xl bg-white/10 rounded-3xl border border-white/20 p-8 shadow-2xl"
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <h2 className="text-3xl font-bold text-white mb-6 text-center">
        💚 Health Intelligence Center 💚
      </h2>
      
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {healthMetrics.map((metric, index) => (
          <motion.div
            key={metric.label}
            className={`${metric.bg} border border-white/20 rounded-xl p-4 text-center relative overflow-hidden`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(255,255,255,0.2)" }}
          >
            {/* Trend Indicator */}
            <div className="absolute top-2 right-2">
              <Badge variant="secondary" className={`text-xs ${
                metric.trend === 'excellent' ? 'bg-green-500/30 text-green-300' :
                metric.trend === 'improving' ? 'bg-blue-500/30 text-blue-300' :
                metric.trend === 'perfect' ? 'bg-yellow-500/30 text-yellow-300' :
                'bg-purple-500/30 text-purple-300'
              }`}>
                {metric.trend}
              </Badge>
            </div>
            
            <metric.icon className={`w-8 h-8 ${metric.color} mx-auto mb-2`} />
            <div className="text-white font-semibold text-sm">{metric.label}</div>
            <div className={`${metric.color} text-xl font-bold`}>{metric.value}</div>
            
            {/* Problem-Solving Callout */}
            {metric.label === "Zero Pain" && (
              <div className="text-green-200 text-xs mt-1">✓ No underwire digging!</div>
            )}
            {metric.label === "Size Accuracy" && (
              <div className="text-yellow-200 text-xs mt-1">✓ AI-fitted perfectly!</div>
            )}
            {metric.label === "No Sweat Buildup" && (
              <div className="text-cyan-200 text-xs mt-1">✓ Moisture-wicking fabric!</div>
            )}
          </motion.div>
        ))}
      </div>
      
      <div className="mt-6 p-4 bg-white/5 rounded-xl border border-white/10">
        <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-green-400" />
          Revolutionary Bra Problem Solutions Today
        </h3>
        <div className="space-y-3 text-white/80">
          <motion.div 
            className="flex items-center gap-2 p-2 bg-green-500/10 rounded-lg"
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <CheckCircle className="w-4 h-4 text-green-400" />
            <div>
              <div className="text-green-300 font-medium">ZERO underwire pain detected!</div>
              <div className="text-green-200 text-xs">Our magnetic lift eliminated all pressure points</div>
            </div>
          </motion.div>
          <motion.div 
            className="flex items-center gap-2 p-2 bg-blue-500/10 rounded-lg"
            animate={{ opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <CheckCircle className="w-4 h-4 text-blue-400" />
            <div>
              <div className="text-blue-300 font-medium">Perfect fit achieved automatically</div>
              <div className="text-blue-200 text-xs">AI adjusted to your unique body shape in real-time</div>
            </div>
          </motion.div>
          <motion.div 
            className="flex items-center gap-2 p-2 bg-purple-500/10 rounded-lg"
            animate={{ boxShadow: ['0 0 5px rgba(168, 85, 247, 0.3)', '0 0 15px rgba(168, 85, 247, 0.6)', '0 0 5px rgba(168, 85, 247, 0.3)'] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          >
            <Star className="w-4 h-4 text-purple-400" />
            <div>
              <div className="text-purple-300 font-medium">Confidence level: 96% and rising!</div>
              <div className="text-purple-200 text-xs">You feel amazing and it shows in your posture</div>
            </div>
          </motion.div>
          <div className="flex items-center gap-2 p-2 bg-yellow-500/10 rounded-lg">
            <Zap className="w-4 h-4 text-yellow-400" />
            <div>
              <div className="text-yellow-300 font-medium">No more strap adjustments needed</div>
              <div className="text-yellow-200 text-xs">Smart straps auto-adjust throughout the day</div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// Revolutionary Women's Empowerment & Bra Problem Solutions - ITERATION 6
const SafetyEmpowermentCenter: FC = () => {
  const [safetyMode, setSafetyMode] = useState("Active");
  const [braProblems, setBraProblems] = useState({
    underwirePain: 0, // eliminated!
    strapSlipping: 5, // 95% reduced
    gapping: 2, // 98% eliminated  
    backPain: 12, // 88% improvement
    uniboob: 0, // completely solved
    quadBoob: 1, // 99% eliminated
    braRolling: 0, // magnetic technology prevents this
    bouncing: 8 // 92% reduction during activity
  });
  
  return (
    <motion.div
      className="backdrop-blur-xl bg-white/10 rounded-3xl border border-white/20 p-8 shadow-2xl"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.4 }}
    >
      <h2 className="text-3xl font-bold text-white mb-6 text-center">
        🛡️ Safety & Empowerment Shield 🛡️
      </h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bra Problem Elimination Tracker */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-white flex items-center gap-2">
            <CheckCircle className="w-6 h-6 text-green-400" />
            Bra Problems SOLVED Today
          </h3>
          
          <div className="space-y-3">
            <motion.div 
              className="bg-green-500/20 border border-green-400/50 rounded-xl p-3"
              animate={{ borderColor: ['rgba(34, 197, 94, 0.5)', 'rgba(34, 197, 94, 0.9)', 'rgba(34, 197, 94, 0.5)'] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="flex items-center justify-between">
                <span className="text-white font-medium">Underwire Pain</span>
                <span className="text-green-300 font-bold">{braProblems.underwirePain}% ELIMINATED</span>
              </div>
              <div className="text-green-200 text-xs mt-1">✓ Magnetic lift = NO WIRES NEEDED!</div>
            </motion.div>
            
            <div className="bg-blue-500/20 border border-blue-400/50 rounded-xl p-3">
              <div className="flex items-center justify-between">
                <span className="text-white font-medium">Strap Slipping</span>
                <span className="text-blue-300 font-bold">{100 - braProblems.strapSlipping}% FIXED</span>
              </div>
              <div className="text-blue-200 text-xs mt-1">✓ AI auto-adjusts strap tension</div>
            </div>
            
            <div className="bg-purple-500/20 border border-purple-400/50 rounded-xl p-3">
              <div className="flex items-center justify-between">
                <span className="text-white font-medium">Cup Gapping</span>
                <span className="text-purple-300 font-bold">{100 - braProblems.gapping}% SOLVED</span>
              </div>
              <div className="text-purple-200 text-xs mt-1">✓ Perfect contour matching</div>
            </div>
            
            <div className="bg-yellow-500/20 border border-yellow-400/50 rounded-xl p-3">
              <div className="flex items-center justify-between">
                <span className="text-white font-medium">Back Pain Relief</span>
                <span className="text-yellow-300 font-bold">{100 - braProblems.backPain}% BETTER</span>
              </div>
              <div className="text-yellow-200 text-xs mt-1">✓ Optimal weight distribution</div>
            </div>
          </div>
        </div>
        
        {/* Revolutionary Confidence & Emotional Empowerment */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-white flex items-center gap-2">
            <Star className="w-6 h-6 text-yellow-400" />
            Confidence & Emotional Wellness
          </h3>
          
          <motion.div 
            className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-400/50 rounded-xl p-4"
            animate={{ 
              boxShadow: ['0 0 15px rgba(168, 85, 247, 0.3)', '0 0 25px rgba(236, 72, 153, 0.5)', '0 0 15px rgba(168, 85, 247, 0.3)']
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <div className="text-center">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Star className="w-12 h-12 text-yellow-400 mx-auto mb-2" />
              </motion.div>
              <div className="text-white font-bold text-lg">You're GLOWING Today!</div>
              <div className="text-white/80 text-sm mb-3">Confidence level: 96% and rising!</div>
              
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-green-500/20 rounded-lg p-2">
                  <div className="text-green-300 font-bold">Posture</div>
                  <div className="text-green-200">Perfect 8.2hrs</div>
                </div>
                <div className="bg-blue-500/20 rounded-lg p-2">
                  <div className="text-blue-300 font-bold">Energy</div>
                  <div className="text-blue-200">High all day</div>
                </div>
                <div className="bg-purple-500/20 rounded-lg p-2">
                  <div className="text-purple-300 font-bold">Comfort</div>
                  <div className="text-purple-200">92% bliss</div>
                </div>
                <div className="bg-pink-500/20 rounded-lg p-2">
                  <div className="text-pink-300 font-bold">Self-Love</div>
                  <div className="text-pink-200">Radiating ✨</div>
                </div>
              </div>
            </div>
          </motion.div>
          
          <div className="space-y-2 text-center">
            <motion.div
              className="text-white/90 text-sm italic"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              "You are beautiful, confident, and absolutely radiant today!"
            </motion.div>
            <div className="text-white/70 text-xs">
              💎 Your EmpowerLift journey: Transforming how you feel about yourself
            </div>
          </div>
        </div>
      </div>
      
      {/* ITERATION 10: Ultimate Revolutionary Bra Problem Elimination Dashboard */}
      <motion.div 
        className="mt-8 p-6 bg-gradient-to-r from-emerald-500/10 via-blue-500/10 to-purple-500/10 rounded-3xl border border-white/30"
        animate={{ 
          background: [
            'linear-gradient(to right, rgba(16, 185, 129, 0.1), rgba(59, 130, 246, 0.1), rgba(168, 85, 247, 0.1))',
            'linear-gradient(to right, rgba(236, 72, 153, 0.1), rgba(16, 185, 129, 0.1), rgba(59, 130, 246, 0.1))',
            'linear-gradient(to right, rgba(168, 85, 247, 0.1), rgba(236, 72, 153, 0.1), rgba(16, 185, 129, 0.1))',
            'linear-gradient(to right, rgba(16, 185, 129, 0.1), rgba(59, 130, 246, 0.1), rgba(168, 85, 247, 0.1))'
          ]
        }}
        transition={{ duration: 8, repeat: Infinity }}
      >
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-white mb-2">🌟 ULTIMATE BRA REVOLUTION ACHIEVED 🌟</h3>
          <div className="text-white/90 text-lg">Every woman's bra nightmare = SOLVED FOREVER</div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <motion.div 
            className="bg-green-500/20 border border-green-400/50 rounded-xl p-4 text-center"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <div className="text-green-300 font-bold text-lg">100% PAIN-FREE</div>
            <div className="text-green-200 text-sm">Zero underwire torture</div>
            <div className="text-green-100 text-xs mt-2">✓ Magnetic lift technology</div>
          </motion.div>
          
          <motion.div 
            className="bg-blue-500/20 border border-blue-400/50 rounded-xl p-4 text-center"
            animate={{ opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          >
            <div className="text-blue-300 font-bold text-lg">PERFECT FIT</div>
            <div className="text-blue-200 text-sm">AI-customized to YOUR body</div>
            <div className="text-blue-100 text-xs mt-2">✓ No more size guessing</div>
          </motion.div>
          
          <motion.div 
            className="bg-purple-500/20 border border-purple-400/50 rounded-xl p-4 text-center"
            animate={{ 
              boxShadow: ['0 0 10px rgba(168, 85, 247, 0.3)', '0 0 20px rgba(168, 85, 247, 0.6)', '0 0 10px rgba(168, 85, 247, 0.3)']
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="text-purple-300 font-bold text-lg">CONFIDENCE +96%</div>
            <div className="text-purple-200 text-sm">Feel absolutely amazing</div>
            <div className="text-purple-100 text-xs mt-2">✓ Psychological empowerment</div>
          </motion.div>
          
          <motion.div 
            className="bg-pink-500/20 border border-pink-400/50 rounded-xl p-4 text-center"
            animate={{ rotate: [0, 2, -2, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <div className="text-pink-300 font-bold text-lg">LIFE CHANGED</div>
            <div className="text-pink-200 text-sm">Never settle for discomfort</div>
            <div className="text-pink-100 text-xs mt-2">✓ Revolutionary technology</div>
          </motion.div>
        </div>
        
        <motion.div 
          className="mt-6 text-center"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <div className="text-white/90 text-lg font-semibold">
            "The last bra you'll ever need to buy."
          </div>
          <div className="text-white/70 text-sm mt-1">
            Join 10,000+ women who transformed their daily comfort forever
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

const Home: FC = () => {
  const { preferences } = useVisualPreferences();
  const { toast } = useToast();
  const [showVideoIntro, setShowVideoIntro] = useState(false);
  const [hasSeenIntro, setHasSeenIntro] = useState(false);
  const [userProfileImage, setUserProfileImage] = useState<string | null>(null);
  const [audioMuted, setAudioMuted] = useState(false);
  const [showAgeSelector, setShowAgeSelector] = useState(false);
  // const [showFeaturesPreview, setShowFeaturesPreview] = useState(true); // Show preview by default

  // Check if user has seen the introduction video and set up sample profile
  useEffect(() => {
    const introSeen = localStorage.getItem('empowerLift_introSeen');
    let savedProfile = localStorage.getItem('empowerLift_userProfile');
    
    // Create a sample profile for demonstration if none exists
    if (!savedProfile) {
      const sampleProfileImage = 'data:image/svg+xml;base64,' + btoa(`
        <svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="grad1" cx="50%" cy="30%" r="50%">
              <stop offset="0%" style="stop-color:#FFB6C1;stop-opacity:1" />
              <stop offset="100%" style="stop-color:#8A2BE2;stop-opacity:1" />
            </radialGradient>
          </defs>
          <circle cx="50" cy="50" r="50" fill="url(#grad1)"/>
          <circle cx="50" cy="40" r="15" fill="#FFF" opacity="0.9"/>
          <path d="M35 65 Q50 75 65 65" stroke="#FFF" stroke-width="3" fill="none" opacity="0.9"/>
          <text x="50" y="85" text-anchor="middle" fill="#FFF" font-size="8" opacity="0.7">Sample User</text>
        </svg>
      `);
      setUserProfileImage(sampleProfileImage);
      localStorage.setItem('empowerLift_userProfile', sampleProfileImage);
    } else {
      setUserProfileImage(savedProfile);
    }
    
    if (!introSeen) {
      setShowVideoIntro(true);
    } else {
      setHasSeenIntro(true);
    }
  }, []);

  const handleVideoComplete = () => {
    setShowVideoIntro(false);
    setHasSeenIntro(true);
    localStorage.setItem('empowerLift_introSeen', 'true');
  };

  const handleUploadProfileImage = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageData = e.target?.result as string;
        setUserProfileImage(imageData);
        localStorage.setItem('empowerLift_userProfile', imageData);
        toast({
          title: "Profile Updated!",
          description: "Your photo has been saved for the personalized experience.",
        });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <>
      {/* Age Demographics Selector */}
      <SimpleAgeDemographicsSelector
        isOpen={showAgeSelector}
        onClose={() => setShowAgeSelector(false)}
      />

      {/* Professional Video Introduction with Profile Image */}
      <ProfessionalVideoIntro 
        isOpen={showVideoIntro}
        onComplete={handleVideoComplete}
        userProfile={userProfileImage}
      />

      {/* Visual Preferences Button - Always Visible */}
      <motion.div
        className="fixed top-4 left-4 z-50"
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <Button
          onClick={() => setShowAgeSelector(true)}
          className="bg-white/10 backdrop-blur-xl border border-white/20 text-white hover:bg-white/20 hover:scale-105 transition-all duration-300 shadow-lg"
        >
          <Palette className="w-4 h-4 mr-2" />
          Age Group: {preferences.mode === 'vibrant' ? 'Gen Z' : 
                     preferences.mode === 'elegant' ? 'Millennial' :
                     preferences.mode === 'classic' ? 'Gen X' : 'Boomer'}
        </Button>
      </motion.div>



      {/* Profile Image Upload Section (appears after intro) */}
      {hasSeenIntro && !userProfileImage && (
        <motion.div 
          className="fixed top-4 right-4 z-50 bg-white/10 backdrop-blur-xl rounded-2xl p-4 border border-white/20"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center">
            <h3 className="text-white font-semibold mb-2">✨ Personalize Your Experience</h3>
            <p className="text-white/80 text-sm mb-3">Upload your photo for a truly personalized EmpowerLift journey</p>
            <div className="space-y-2">
              <label htmlFor="profile-upload" className="cursor-pointer">
                <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white/10">
                  <Camera className="w-4 h-4 mr-2" />
                  Add Your Photo
                </Button>
              </label>
              <input
                id="profile-upload"
                type="file"
                accept="image/*"
                onChange={handleUploadProfileImage}
                className="hidden"
              />
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => localStorage.setItem('empowerLift_skipProfile', 'true')}
                className="w-full text-white/60 hover:text-white"
              >
                Skip for now
              </Button>
            </div>
          </div>
        </motion.div>
      )}

      {/* User Profile Display (when available) */}
      {userProfileImage && (
        <motion.div 
          className="fixed top-4 right-4 z-50 bg-white/10 backdrop-blur-xl rounded-2xl p-3 border border-white/20"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* Enhanced Playback Controls in Top Right Corner */}
          <div className="absolute top-1 right-1 flex items-center space-x-1 bg-black/20 rounded-full p-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                localStorage.removeItem('empowerLift_introSeen');
                setShowVideoIntro(true);
                setHasSeenIntro(false);
                toast({
                  title: "🎬 Replaying Video Experience",
                  description: "Get ready for the full empowering journey!",
                });
              }}
              className="text-white/70 hover:text-white hover:bg-white/20 rounded-full w-6 h-6 p-0 text-xs"
              title="Replay Video Introduction"
            >
              ▶️
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                window.speechSynthesis.cancel();
                toast({
                  title: "🔇 Audio Stopped",
                  description: "All voice playback has been stopped",
                });
              }}
              className="text-white/70 hover:text-white hover:bg-white/20 rounded-full w-6 h-6 p-0 text-xs"
              title="Stop Current Audio"
            >
              ⏹️
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setAudioMuted(!audioMuted);
                if (!audioMuted) {
                  window.speechSynthesis.cancel();
                }
                toast({
                  title: audioMuted ? "🔊 Audio Enabled" : "🔇 Audio Muted",
                  description: audioMuted ? "Voice narration is now active" : "Voice narration is now muted",
                });
              }}
              className="text-white/70 hover:text-white hover:bg-white/20 rounded-full w-6 h-6 p-0 text-xs"
              title={audioMuted ? "Enable Audio" : "Mute Audio"}
            >
              {audioMuted ? "🔇" : "🔊"}
            </Button>
          </div>

          <div className="flex items-center gap-3">
            <img 
              src={userProfileImage} 
              alt="Your Profile" 
              className="w-12 h-12 rounded-full object-cover border-2 border-white/30"
            />
            <div>
              <div className="text-white font-semibold text-sm">Welcome back!</div>
              <div className="text-white/70 text-xs">Your EmpowerLift is ready</div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Revolutionary Cinematic Background */}
      <div className="fixed inset-0 overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-br ${
          preferences.mode === 'vibrant' ? 'from-purple-900 via-pink-900 to-indigo-900' :
          preferences.mode === 'elegant' ? 'from-indigo-900 via-purple-900 to-blue-900' :
          preferences.mode === 'classic' ? 'from-blue-900 via-indigo-900 to-purple-900' :
          'from-purple-900 via-indigo-900 to-blue-900'
        }`} />
        
        {/* Dynamic Floating Particles */}
        <div className="absolute inset-0">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white rounded-full opacity-30"
              initial={{
                x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000),
              }}
              animate={{
                x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000),
              }}
              transition={{
                duration: Math.random() * 15 + 10,
                repeat: Infinity,
                repeatType: "reverse",
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative min-h-screen z-10">
        {/* Hero Section */}
        <motion.div
          className="pt-20 pb-12 text-center"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.h1 
            className="text-6xl lg:text-8xl font-bold text-white mb-4"
            animate={{ 
              color: ['#8B5CF6', '#EC4899', '#3B82F6', '#10B981', '#8B5CF6'],
              textShadow: ['0 0 30px #8B5CF6', '0 0 40px #EC4899', '0 0 30px #3B82F6', '0 0 30px #10B981', '0 0 30px #8B5CF6']
            }}
            transition={{ duration: 6, repeat: Infinity }}
          >
            ✨ EMPOWERLIFT ✨
          </motion.h1>
          <motion.p 
            className="text-2xl text-white/90 mb-8"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            Revolutionary Smart Bra Technology That Finally Understands Women
          </motion.p>
          <Badge variant="secondary" className="text-lg px-6 py-2 bg-white/20 text-white border-white/30">
            🔬 Patent-Pending Magnetic Lift Technology
          </Badge>
        </motion.div>

        {/* Revolutionary Advanced Features Section - Hero Position */}
        <motion.div 
          className="container mx-auto px-4 mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="bg-gradient-to-br from-purple-600/20 via-pink-500/20 to-blue-500/20 rounded-3xl p-8 border border-white/30">
            <div className="text-center mb-8">
              <h2 className="text-4xl font-bold text-white mb-4">
                🌟 Revolutionary Advanced Features 🌟
              </h2>
              <p className="text-xl text-white/90 mb-8">
                Dive deeper into cutting-edge technology that transforms women's daily lives
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <motion.div 
                className="bg-gradient-to-b from-purple-500/30 to-pink-500/30 rounded-xl p-6 border border-white/20 cursor-pointer hover:scale-105 transition-all duration-300 group"
                onClick={() => window.location.href = '/comfort-intelligence'}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="text-4xl mb-4 group-hover:animate-bounce">🧠</div>
                <h3 className="text-xl font-bold text-white mb-3">Neurological Comfort Intelligence</h3>
                <p className="text-white/80 text-sm mb-4">Neurological comfort mapping, real-time brain comfort signals, micro-expression analysis, stress hormone detection, AI learning from comfort preferences, and sleep position optimization</p>
                <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                  Explore Advanced Comfort →
                </Button>
              </motion.div>
              
              <motion.div 
                className="bg-gradient-to-b from-red-500/30 to-orange-500/30 rounded-xl p-6 border border-white/20 cursor-pointer hover:scale-105 transition-all duration-300 group"
                onClick={() => window.location.href = '/safety-command'}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="text-4xl mb-4 group-hover:animate-bounce">🛡️</div>
                <h3 className="text-xl font-bold text-white mb-3">Quantum Safety Prediction</h3>
                <p className="text-white/80 text-sm mb-4">Quantum-level threat detection, predictive safety timelines, crowd behavior AI, voice stress analysis, and predictive law enforcement integration</p>
                <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                  Explore Safety Command →
                </Button>
              </motion.div>
              
              <motion.div 
                className="bg-gradient-to-b from-blue-500/30 to-cyan-500/30 rounded-xl p-6 border border-white/20 cursor-pointer hover:scale-105 transition-all duration-300 group"
                onClick={() => window.location.href = '/health-dashboard'}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="text-4xl mb-4 group-hover:animate-bounce">💗</div>
                <h3 className="text-xl font-bold text-white mb-3">Medical-Grade Health Intelligence</h3>
                <p className="text-white/80 text-sm mb-4">Medical-grade diagnostic capabilities, healthcare provider integration, real-time health anomaly alerts, cancer detection algorithms, fertility optimization, and comprehensive mental health monitoring</p>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  Explore Health Dashboard →
                </Button>
              </motion.div>
              
              <motion.div 
                className="bg-gradient-to-b from-yellow-500/30 to-orange-500/30 rounded-xl p-6 border border-white/20 cursor-pointer hover:scale-105 transition-all duration-300 group"
                onClick={() => window.location.href = '/confidence-coaching'}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="text-4xl mb-4 group-hover:animate-bounce">✨</div>
                <h3 className="text-xl font-bold text-white mb-3">Psychological Transformation Engine</h3>
                <p className="text-white/80 text-sm mb-4">Psychological transformation tracking, confidence measurement metrics, behavioral pattern analysis, influence psychology engine, voice confidence training, and social magnetism algorithms</p>
                <Button className="w-full bg-yellow-600 hover:bg-yellow-700 text-white">
                  Explore Confidence Coach →
                </Button>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Main Dashboard Sections */}
        <div className="container mx-auto px-4 space-y-12 pb-20">
          {/* Smart Bra Controller */}
          <SmartBraController />
          
          {/* Health Monitoring */}
          <HealthMonitoringDashboard />
          
          {/* Safety & Empowerment */}
          <SafetyEmpowermentCenter />
          
          {/* Revolutionary Features Summary */}
          <motion.div
            className="backdrop-blur-xl bg-white/10 rounded-3xl border border-white/20 p-8 shadow-2xl text-center"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              🚀 Why EmpowerLift Changes Everything 🚀
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="bg-gradient-to-b from-purple-500/20 to-pink-500/20 rounded-xl p-6 border border-white/20">
                <h3 className="text-xl font-bold text-white mb-3">🎯 Perfect Fit Every Time</h3>
                <p className="text-white/80">AI-powered magnetic lift adjusts to your unique body shape and daily activities automatically</p>
              </div>
              <div className="bg-gradient-to-b from-blue-500/20 to-cyan-500/20 rounded-xl p-6 border border-white/20">
                <h3 className="text-xl font-bold text-white mb-3">🏥 Health & Wellness</h3>
                <p className="text-white/80">Comprehensive health monitoring including posture, stress, temperature, and activity tracking</p>
              </div>
              <div className="bg-gradient-to-b from-green-500/20 to-emerald-500/20 rounded-xl p-6 border border-white/20">
                <h3 className="text-xl font-bold text-white mb-3">🛡️ Safety & Confidence</h3>
                <p className="text-white/80">Built-in safety features, emergency alerts, and confidence-boosting achievements</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Advanced World-Class Features Section */}
      <div className="max-w-7xl mx-auto px-4 mb-12 bg-white/5 rounded-xl p-8">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-white mb-4">
            🌟 Revolutionary Advanced Features 🌟
          </h2>
          <p className="text-xl text-white/80 mb-8">
            Dive deeper into cutting-edge technology that transforms women's daily lives
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <motion.div 
            className="bg-gradient-to-b from-purple-500/20 to-pink-500/20 rounded-xl p-6 border border-white/20 cursor-pointer hover:scale-105 transition-all duration-300 group"
            whileHover={{ boxShadow: "0 0 30px rgba(139, 92, 246, 0.4)" }}
            onClick={() => window.location.href = '/comfort-intelligence'}
          >
            <div className="text-4xl mb-4 group-hover:animate-bounce">🧠</div>
            <h3 className="text-xl font-bold text-white mb-3">Neurological Comfort Intelligence</h3>
            <p className="text-white/80 text-sm mb-4">Micro-expression analysis, stress hormone detection, and sleep position learning with weather predictive comfort</p>
            <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
              Explore Advanced Comfort →
            </Button>
          </motion.div>
          
          <motion.div 
            className="bg-gradient-to-b from-red-500/20 to-orange-500/20 rounded-xl p-6 border border-white/20 cursor-pointer hover:scale-105 transition-all duration-300 group"
            whileHover={{ boxShadow: "0 0 30px rgba(239, 68, 68, 0.4)" }}
            onClick={() => window.location.href = '/safety-command'}
          >
            <div className="text-4xl mb-4 group-hover:animate-bounce">🛡️</div>
            <h3 className="text-xl font-bold text-white mb-3">Quantum Safety Prediction</h3>
            <p className="text-white/80 text-sm mb-4">Crowd behavior AI, voice stress analysis, gait pattern security, and predictive law enforcement integration</p>
            <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
              Explore Safety Command →
            </Button>
          </motion.div>
          
          <motion.div 
            className="bg-gradient-to-b from-blue-500/20 to-cyan-500/20 rounded-xl p-6 border border-white/20 cursor-pointer hover:scale-105 transition-all duration-300 group"
            whileHover={{ boxShadow: "0 0 30px rgba(59, 130, 246, 0.4)" }}
            onClick={() => window.location.href = '/health-dashboard'}
          >
            <div className="text-4xl mb-4 group-hover:animate-bounce">💗</div>
            <h3 className="text-xl font-bold text-white mb-3">Medical-Grade Health Intelligence</h3>
            <p className="text-white/80 text-sm mb-4">Cancer detection algorithm, fertility optimization, mental health monitoring, and genetic health predictions</p>
            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
              Explore Health Dashboard →
            </Button>
          </motion.div>
          
          <motion.div 
            className="bg-gradient-to-b from-yellow-500/20 to-orange-500/20 rounded-xl p-6 border border-white/20 cursor-pointer hover:scale-105 transition-all duration-300 group"
            whileHover={{ boxShadow: "0 0 30px rgba(245, 158, 11, 0.4)" }}
            onClick={() => window.location.href = '/confidence-coaching'}
          >
            <div className="text-4xl mb-4 group-hover:animate-bounce">✨</div>
            <h3 className="text-xl font-bold text-white mb-3">Psychological Transformation Engine</h3>
            <p className="text-white/80 text-sm mb-4">Voice confidence training, micro-expression mastery, influence psychology, and social magnetism algorithms</p>
            <Button className="w-full bg-yellow-600 hover:bg-yellow-700 text-white">
              Explore Confidence Coach →
            </Button>
          </motion.div>
        </div>
        
        <motion.div 
          className="text-center mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-white/60 text-sm">
            Each feature represents years of research and cutting-edge AI technology designed specifically for women's empowerment
          </p>
        </motion.div>
      </div>

      {/* World-Class Features Preview - Temporarily disabled */}
      {/* <WorldClassFeaturesPreview 
        isOpen={showFeaturesPreview}
        onClose={() => setShowFeaturesPreview(false)}
        onConfirm={() => {
          setShowFeaturesPreview(false);
          toast({
            title: "🚀 Amazing! Let's Build These Features!",
            description: "Get ready for the most revolutionary women's empowerment features ever created!",
          });
        }}
      /> */}
    </>
  );
};

export default Home;