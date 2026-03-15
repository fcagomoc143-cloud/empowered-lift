import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Heart, Shield, AlertTriangle, Brain, Clock, 
  Smile, Frown, Meh, ThumbsUp, ThumbsDown, 
  MapPin, Droplet, Zap, Activity, Moon, Sun, 
  ArrowRight, Scale, BarChart4
} from 'lucide-react';
import { useAccessibility } from '@/lib/AccessibilityContext';

// Types for emotional health dimensions and moods
interface EmotionalState {
  // Primary emotional health dimensions (based on research)
  anxietyLevel: number; // 1-10 (1: Calm, 10: Severe Anxiety)
  moodStability: number; // 1-10 (1: Highly Unstable, 10: Very Stable)
  stressResilience: number; // 1-10 (1: Low Resilience, 10: High Resilience)
  
  // Additional emotional indicators
  overallMood: 'positive' | 'neutral' | 'negative';
  energyLevel: number; // 1-10
  timestamp: Date;
}

interface BiometricData {
  heartRate: number;
  respirationRate: number;
  sweatLevel: number;
  temperature: number;
  movementIntensity: number;
  timeOfDay: string;
  sleepQuality?: number; // 1-10
  recentStepCount?: number;
}

interface SafetyRecommendation {
  id: number;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  actionable: boolean;
  category: 'route' | 'environment' | 'behavior' | 'communication';
  relatedTo?: 'anxiety' | 'mood' | 'stress' | 'general';
  icon: React.ReactNode;
}

// Educational content about emotional dimensions
const emotionalHealthInfo = {
  anxiety: {
    title: "Anxiety Awareness",
    description: "Anxiety exists on a spectrum from calm alertness to debilitating fear. Moderate anxiety can heighten awareness in potentially dangerous situations, but excessive anxiety can impair judgment.",
    lowExtreme: "Complacent",
    highExtreme: "Panicked",
    optimumRange: "Appropriately cautious and alert",
    safetyImplications: "High anxiety may lead to fight-or-flight responses or freezing in dangerous situations. Very low anxiety might result in missing important warning signs."
  },
  moodStability: {
    title: "Mood Stability",
    description: "Mood stability reflects how consistently you maintain emotional equilibrium versus experiencing rapid shifts that might affect decision-making.",
    lowExtreme: "Highly volatile",
    highExtreme: "Rigidly stable",
    optimumRange: "Adaptable with appropriate emotional responses",
    safetyImplications: "Mood instability can lead to impulsive decisions or emotional overreactions in threatening situations."
  },
  stressResilience: {
    title: "Stress Resilience",
    description: "Stress resilience is your capacity to maintain functionality and clear thinking under pressure or threat.",
    lowExtreme: "Easily overwhelmed",
    highExtreme: "Desensitized",
    optimumRange: "Adaptable with healthy coping mechanisms",
    safetyImplications: "Low stress resilience may impair critical thinking in dangerous situations; very high desensitization might lead to ignoring genuine threats."
  }
};

// Research-based mood-safety correlations
const moodSafetyCorrelations = {
  anxiety: [
    "High anxiety can improve threat detection but impair decision-making",
    "Moderate anxiety maintains alertness without cognitive impairment",
    "Low anxiety may increase risk-taking behavior in dangerous situations"
  ],
  moodStability: [
    "Stable mood enables consistent risk assessment across situations",
    "Mood fluctuations can lead to inconsistent safety judgments",
    "Extreme stability might result in slow adaptation to changing threats"
  ],
  stressResilience: [
    "High resilience supports clear thinking during emergencies",
    "Moderate resilience balances awareness with emotional regulation",
    "Low resilience may trigger fight-flight-freeze responses that impair escape"
  ]
};

interface EnhancedMoodSafetyEngineProps {
  className?: string;
}

const EnhancedMoodSafetyEngine: React.FC<EnhancedMoodSafetyEngineProps> = ({ className }) => {
  const { highContrastMode, largeText } = useAccessibility();
  const [activeTab, setActiveTab] = useState<'overview' | 'details' | 'recommendations'>('overview');
  const [emotionalState, setEmotionalState] = useState<EmotionalState>({
    anxietyLevel: 4,
    moodStability: 7,
    stressResilience: 6,
    overallMood: 'neutral',
    energyLevel: 5,
    timestamp: new Date()
  });
  const [emotionHistory, setEmotionHistory] = useState<EmotionalState[]>([]);
  const [biometricData, setBiometricData] = useState<BiometricData>({
    heartRate: 72,
    respirationRate: 14,
    sweatLevel: 3,
    temperature: 98.4,
    movementIntensity: 2,
    timeOfDay: 'afternoon',
    sleepQuality: 7,
    recentStepCount: 4250
  });
  const [recommendations, setRecommendations] = useState<SafetyRecommendation[]>([]);
  const [analyzing, setAnalyzing] = useState<boolean>(false);
  const [analyzeProgress, setAnalyzeProgress] = useState<number>(0);
  const [showManualInput, setShowManualInput] = useState<boolean>(false);
  const [riskLevel, setRiskLevel] = useState<'low' | 'moderate' | 'elevated' | 'high'>('low');
  
  // Function to analyze emotional state from biometric data
  const analyzeEmotionalState = () => {
    setAnalyzing(true);
    setAnalyzeProgress(0);
    
    // Simulate analysis progress
    const interval = setInterval(() => {
      setAnalyzeProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setAnalyzing(false);
          
          // Advanced algorithm to determine emotional state from biometrics
          const { heartRate, respirationRate, sweatLevel, movementIntensity, timeOfDay, sleepQuality } = biometricData;
          
          // Calculate anxiety level (1-10)
          let anxietyScore = 5; // baseline
          // Heart rate and respiration have strong correlation with anxiety
          if (heartRate > 90 && respirationRate > 18) anxietyScore += 3;
          else if (heartRate > 80 && respirationRate > 16) anxietyScore += 2;
          else if (heartRate < 65 && respirationRate < 12) anxietyScore -= 2;
          
          // Sweat levels correlate with anxiety
          if (sweatLevel > 6) anxietyScore += 1;
          else if (sweatLevel < 2) anxietyScore -= 1;
          
          // Normalize to 1-10 range
          anxietyScore = Math.max(1, Math.min(10, anxietyScore));
          
          // Calculate mood stability (1-10)
          let stabilityScore = 5; // baseline
          // Sleep quality strongly affects mood stability
          if (sleepQuality && sleepQuality < 4) stabilityScore -= 2;
          else if (sleepQuality && sleepQuality > 7) stabilityScore += 2;
          
          // Time of day affects mood stability (evening fatigue)
          if (timeOfDay === 'evening' || timeOfDay === 'night') stabilityScore -= 1;
          
          // Normalize to 1-10 range
          stabilityScore = Math.max(1, Math.min(10, stabilityScore));
          
          // Calculate stress resilience (1-10)
          let resilienceScore = 5; // baseline
          // Sleep quality affects resilience
          if (sleepQuality && sleepQuality < 4) resilienceScore -= 1;
          else if (sleepQuality && sleepQuality > 7) resilienceScore += 1;
          
          // Heart rate variability (simplified here) correlates with resilience
          const heartRateVariability = (Math.random() * 2) + 3; // Simulated HRV score 3-5
          if (heartRateVariability > 4) resilienceScore += 1;
          else if (heartRateVariability < 3.5) resilienceScore -= 1;
          
          // Normalize to 1-10 range
          resilienceScore = Math.max(1, Math.min(10, resilienceScore));
          
          // Determine overall mood
          let overallMood: 'positive' | 'neutral' | 'negative' = 'neutral';
          const moodScore = stabilityScore + resilienceScore - anxietyScore + 5;
          if (moodScore > 10) overallMood = 'positive';
          else if (moodScore < 8) overallMood = 'negative';
          
          // Determine energy level
          let energyLevel = 5;
          if (timeOfDay === 'morning' && sleepQuality && sleepQuality > 6) energyLevel = 7;
          else if (timeOfDay === 'evening' || sleepQuality && sleepQuality < 4) energyLevel = 3;
          
          const newEmotionalState: EmotionalState = {
            anxietyLevel: anxietyScore,
            moodStability: stabilityScore,
            stressResilience: resilienceScore,
            overallMood,
            energyLevel,
            timestamp: new Date()
          };
          
          setEmotionalState(newEmotionalState);
          setEmotionHistory(prev => [...prev, newEmotionalState]);
          
          // Determine safety risk level based on emotional state
          calculateRiskLevel(newEmotionalState);
          
          // Generate safety recommendations
          generateRecommendations(newEmotionalState);
          
          return 100;
        }
        return prev + 5;
      });
    }, 100);
  };
  
  // Calculate overall safety risk level
  const calculateRiskLevel = (state: EmotionalState) => {
    // Risk factors:
    // 1. High anxiety (>7) increases risk
    // 2. Low mood stability (<4) increases risk
    // 3. Low stress resilience (<4) increases risk
    
    let riskScore = 0;
    
    // Anxiety factor (higher anxiety = higher risk)
    if (state.anxietyLevel >= 8) riskScore += 3;
    else if (state.anxietyLevel >= 6) riskScore += 2;
    else if (state.anxietyLevel <= 2) riskScore += 1; // Too low anxiety can also be risky
    
    // Mood stability factor (lower stability = higher risk)
    if (state.moodStability <= 3) riskScore += 3;
    else if (state.moodStability <= 5) riskScore += 1;
    
    // Stress resilience factor (lower resilience = higher risk)
    if (state.stressResilience <= 3) riskScore += 3;
    else if (state.stressResilience <= 5) riskScore += 1;
    
    // Determine risk level
    if (riskScore >= 6) setRiskLevel('high');
    else if (riskScore >= 4) setRiskLevel('elevated');
    else if (riskScore >= 2) setRiskLevel('moderate');
    else setRiskLevel('low');
  };
  
  // Generate safety recommendations based on emotional state
  const generateRecommendations = (state: EmotionalState) => {
    let newRecommendations: SafetyRecommendation[] = [];
    
    // Anxiety-based recommendations
    if (state.anxietyLevel >= 7) {
      newRecommendations.push({
        id: 1,
        title: 'Use Grounding Techniques',
        description: 'High anxiety detected. Use the 5-4-3-2-1 grounding technique: identify 5 things you see, 4 you feel, 3 you hear, 2 you smell, and 1 you taste.',
        priority: 'high',
        actionable: true,
        category: 'behavior',
        relatedTo: 'anxiety',
        icon: <Brain className="h-4 w-4" />
      });
      newRecommendations.push({
        id: 2,
        title: 'Activate Safety Circles',
        description: 'Share your location with trusted contacts in your safety circle while anxiety levels are elevated.',
        priority: 'high',
        actionable: true,
        category: 'communication',
        relatedTo: 'anxiety',
        icon: <Shield className="h-4 w-4" />
      });
    } else if (state.anxietyLevel <= 2) {
      newRecommendations.push({
        id: 3,
        title: 'Increase Environmental Awareness',
        description: 'Your anxiety levels are unusually low. Take a moment to actively scan your surroundings for potential safety concerns.',
        priority: 'medium',
        actionable: true,
        category: 'behavior',
        relatedTo: 'anxiety',
        icon: <AlertTriangle className="h-4 w-4" />
      });
    }
    
    // Mood stability recommendations
    if (state.moodStability <= 4) {
      newRecommendations.push({
        id: 4,
        title: 'Delay Critical Decisions',
        description: 'Your mood stability is currently low. Consider postponing important decisions or actions until you feel more emotionally balanced.',
        priority: 'medium',
        actionable: true,
        category: 'behavior',
        relatedTo: 'mood',
        icon: <Scale className="h-4 w-4" />
      });
      newRecommendations.push({
        id: 5,
        title: 'Take a Safe Break',
        description: 'Find a secure location to take a short break. Use the EmpowerLift breathing exercise to help stabilize your mood.',
        priority: 'medium',
        actionable: true,
        category: 'behavior',
        relatedTo: 'mood',
        icon: <Moon className="h-4 w-4" />
      });
    }
    
    // Stress resilience recommendations
    if (state.stressResilience <= 4) {
      newRecommendations.push({
        id: 6,
        title: 'Avoid High-Risk Areas',
        description: 'Your stress resilience is low, which may affect decision-making. Stick to familiar, well-populated routes and locations.',
        priority: 'high',
        actionable: true,
        category: 'route',
        relatedTo: 'stress',
        icon: <MapPin className="h-4 w-4" />
      });
      newRecommendations.push({
        id: 7,
        title: 'Use Stress Reduction Technique',
        description: 'Try box breathing: inhale for 4 counts, hold for 4, exhale for 4, hold for 4. Repeat 5 times to improve stress resilience.',
        priority: 'medium',
        actionable: true,
        category: 'behavior',
        relatedTo: 'stress',
        icon: <Activity className="h-4 w-4" />
      });
    }
    
    // General recommendations based on overall state
    if (state.overallMood === 'negative' && state.energyLevel <= 4) {
      newRecommendations.push({
        id: 8,
        title: 'Arrange Safe Transportation',
        description: 'Your current emotional state and energy levels suggest using rideshare or public transportation rather than walking alone.',
        priority: 'medium',
        actionable: true,
        category: 'environment',
        relatedTo: 'general',
        icon: <Shield className="h-4 w-4" />
      });
    }
    
    // If high-risk state, add emergency recommendation
    if (state.anxietyLevel >= 8 && state.stressResilience <= 3) {
      newRecommendations.push({
        id: 9,
        title: 'EMERGENCY: Consider Safe Harbor',
        description: 'Your emotional indicators suggest a potential crisis state. Consider immediately moving to a safe location like a public business, police station, or trusted friend\'s home.',
        priority: 'high',
        actionable: true,
        category: 'environment',
        relatedTo: 'general',
        icon: <AlertTriangle className="h-4 w-4" />
      });
    }
    
    setRecommendations(newRecommendations);
  };
  
  // Update biometric data (in a real app, this would come from the device)
  const updateBiometricData = () => {
    // Simulate new biometric readings
    const newBiometricData = {
      heartRate: Math.floor(Math.random() * 30) + 65, // 65-95
      respirationRate: Math.floor(Math.random() * 8) + 12, // 12-20
      sweatLevel: Math.floor(Math.random() * 8) + 1, // 1-8
      temperature: Math.round((Math.random() * 1.5 + 97.8) * 10) / 10, // 97.8-99.3
      movementIntensity: Math.floor(Math.random() * 9) + 1, // 1-9
      timeOfDay: ['morning', 'afternoon', 'evening', 'night'][Math.floor(Math.random() * 4)],
      sleepQuality: Math.floor(Math.random() * 10) + 1, // 1-10
      recentStepCount: Math.floor(Math.random() * 8000) + 2000 // 2000-10000
    };
    
    setBiometricData(newBiometricData);
  };
  
  // Run initial analysis
  useEffect(() => {
    analyzeEmotionalState();
    
    // Set up interval to update biometric data and analyze emotional state periodically
    const interval = setInterval(() => {
      updateBiometricData();
      analyzeEmotionalState();
    }, 60000); // Every minute
    
    return () => clearInterval(interval);
  }, []);
  
  // Function to handle manual adjustment of emotional dimensions
  const handleManualAdjustment = (dimension: keyof EmotionalState, value: number | string) => {
    setEmotionalState(prev => {
      const newState = { ...prev };
      
      if (dimension === 'overallMood') {
        newState.overallMood = value as 'positive' | 'neutral' | 'negative';
      } else {
        newState[dimension] = value as number;
      }
      
      return newState;
    });
    
    // Recalculate risk and recommendations based on new state
    calculateRiskLevel(emotionalState);
    generateRecommendations(emotionalState);
  };
  
  // Get color for risk level
  const getRiskLevelColor = (level: 'low' | 'moderate' | 'elevated' | 'high', isHighContrast: boolean = false) => {
    if (isHighContrast) {
      if (level === 'high') return 'bg-red-700 text-white';
      if (level === 'elevated') return 'bg-orange-700 text-white';
      if (level === 'moderate') return 'bg-yellow-700 text-white';
      return 'bg-green-700 text-white';
    }
    
    if (level === 'high') return 'bg-red-100 text-red-800 border-red-200';
    if (level === 'elevated') return 'bg-orange-100 text-orange-800 border-orange-200';
    if (level === 'moderate') return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    return 'bg-green-100 text-green-800 border-green-200';
  };
  
  // Get appropriate icon for emotion dimension
  const getEmotionIcon = (dimension: string, value: number) => {
    if (dimension === 'anxietyLevel') {
      if (value >= 7) return <AlertTriangle className="h-5 w-5 text-red-500" />;
      if (value >= 5) return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      return <AlertTriangle className="h-5 w-5 text-green-500" />;
    }
    
    if (dimension === 'moodStability') {
      if (value <= 3) return <BarChart4 className="h-5 w-5 text-red-500" />;
      if (value <= 5) return <BarChart4 className="h-5 w-5 text-yellow-500" />;
      return <BarChart4 className="h-5 w-5 text-green-500" />;
    }
    
    if (dimension === 'stressResilience') {
      if (value <= 3) return <Scale className="h-5 w-5 text-red-500" />;
      if (value <= 5) return <Scale className="h-5 w-5 text-yellow-500" />;
      return <Scale className="h-5 w-5 text-green-500" />;
    }
    
    return <Brain className="h-5 w-5 text-blue-500" />;
  };
  
  // Get priority badge color
  const getPriorityColor = (priority: string, highContrast: boolean = false) => {
    if (highContrast) {
      if (priority === 'high') return 'bg-red-700 text-white';
      if (priority === 'medium') return 'bg-orange-700 text-white';
      return 'bg-blue-700 text-white';
    }
    
    if (priority === 'high') return 'bg-red-100 text-red-800 border-red-200';
    if (priority === 'medium') return 'bg-orange-100 text-orange-800 border-orange-200';
    return 'bg-blue-100 text-blue-800 border-blue-200';
  };

  return (
    <Card className={`${className} ${largeText ? "text-lg" : ""}`}>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center">
            <Brain className="mr-2 h-5 w-5" />
            Emotional Health & Safety
          </div>
          <Badge className={getRiskLevelColor(riskLevel, highContrastMode)}>
            {riskLevel.charAt(0).toUpperCase() + riskLevel.slice(1)} Risk
          </Badge>
        </CardTitle>
        <CardDescription>
          Personalized safety guidance based on your emotional state analysis
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as any)}>
          <TabsList className="grid grid-cols-3 mb-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="details">Emotional Details</TabsTrigger>
            <TabsTrigger value="recommendations">Safety Actions</TabsTrigger>
          </TabsList>
          
          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-4">
            {/* Current Emotional State */}
            {analyzing ? (
              <div className="space-y-2">
                <div className="flex justify-between text-sm mb-1">
                  <span>Analyzing emotional patterns...</span>
                  <span>{analyzeProgress}%</span>
                </div>
                <Progress value={analyzeProgress} className="h-2" />
                <p className="text-xs mt-1">Evaluating biometric data, sleep quality, and activity patterns</p>
              </div>
            ) : (
              <div className={`p-4 rounded-lg ${highContrastMode ? 'bg-gray-100 border-2 border-gray-800' : 'bg-slate-50 border border-slate-200'}`}>
                <h3 className="text-sm font-medium mb-3">Emotional Health Assessment</h3>
                
                {/* Anxiety Dimension */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center">
                      {getEmotionIcon('anxietyLevel', emotionalState.anxietyLevel)}
                      <span className="ml-1 font-medium text-sm">Anxiety Level</span>
                    </div>
                    <span className="text-sm">{emotionalState.anxietyLevel}/10</span>
                  </div>
                  <div className="relative pt-1">
                    <div className="flex h-2 overflow-hidden text-xs bg-gray-200 rounded">
                      <div
                        className={`flex flex-col justify-center text-center text-white ${
                          emotionalState.anxietyLevel >= 7 ? 'bg-red-500' :
                          emotionalState.anxietyLevel >= 5 ? 'bg-yellow-500' :
                          'bg-green-500'
                        }`}
                        style={{ width: `${emotionalState.anxietyLevel * 10}%` }}
                      ></div>
                    </div>
                    <div className="flex text-xs text-gray-500 justify-between mt-1">
                      <span>Calm</span>
                      <span>Cautious</span>
                      <span>Anxious</span>
                    </div>
                  </div>
                </div>
                
                {/* Mood Stability Dimension */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center">
                      {getEmotionIcon('moodStability', emotionalState.moodStability)}
                      <span className="ml-1 font-medium text-sm">Mood Stability</span>
                    </div>
                    <span className="text-sm">{emotionalState.moodStability}/10</span>
                  </div>
                  <div className="relative pt-1">
                    <div className="flex h-2 overflow-hidden text-xs bg-gray-200 rounded">
                      <div
                        className={`flex flex-col justify-center text-center text-white ${
                          emotionalState.moodStability <= 3 ? 'bg-red-500' :
                          emotionalState.moodStability <= 5 ? 'bg-yellow-500' :
                          'bg-green-500'
                        }`}
                        style={{ width: `${emotionalState.moodStability * 10}%` }}
                      ></div>
                    </div>
                    <div className="flex text-xs text-gray-500 justify-between mt-1">
                      <span>Volatile</span>
                      <span>Variable</span>
                      <span>Stable</span>
                    </div>
                  </div>
                </div>
                
                {/* Stress Resilience Dimension */}
                <div className="mb-3">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center">
                      {getEmotionIcon('stressResilience', emotionalState.stressResilience)}
                      <span className="ml-1 font-medium text-sm">Stress Resilience</span>
                    </div>
                    <span className="text-sm">{emotionalState.stressResilience}/10</span>
                  </div>
                  <div className="relative pt-1">
                    <div className="flex h-2 overflow-hidden text-xs bg-gray-200 rounded">
                      <div
                        className={`flex flex-col justify-center text-center text-white ${
                          emotionalState.stressResilience <= 3 ? 'bg-red-500' :
                          emotionalState.stressResilience <= 5 ? 'bg-yellow-500' :
                          'bg-green-500'
                        }`}
                        style={{ width: `${emotionalState.stressResilience * 10}%` }}
                      ></div>
                    </div>
                    <div className="flex text-xs text-gray-500 justify-between mt-1">
                      <span>Fragile</span>
                      <span>Developing</span>
                      <span>Resilient</span>
                    </div>
                  </div>
                </div>
                
                {/* Biometric Data Indicators */}
                <div className="grid grid-cols-2 gap-2 text-xs mt-4">
                  <div>
                    <span className="text-gray-500">Heart Rate:</span>{' '}
                    <span className={biometricData.heartRate > 85 ? 'text-red-600 font-medium' : ''}>
                      {biometricData.heartRate} bpm
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500">Respiration:</span>{' '}
                    <span className={biometricData.respirationRate > 18 ? 'text-red-600 font-medium' : ''}>
                      {biometricData.respirationRate} bpm
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500">Sleep Quality:</span>{' '}
                    <span className={biometricData.sleepQuality && biometricData.sleepQuality < 5 ? 'text-yellow-600 font-medium' : ''}>
                      {biometricData.sleepQuality}/10
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500">Steps Today:</span>{' '}
                    {biometricData.recentStepCount?.toLocaleString()}
                  </div>
                </div>
                
                {/* Manual adjustment button */}
                <div className="mt-3">
                  <Button 
                    variant="link" 
                    size="sm" 
                    className="p-0 h-auto text-xs"
                    onClick={() => setShowManualInput(!showManualInput)}
                  >
                    {showManualInput ? 'Hide manual adjustment' : 'Adjust assessment manually'}
                  </Button>
                  
                  {showManualInput && (
                    <div className="mt-2 space-y-3 p-3 border rounded-md">
                      {/* Anxiety Level adjustment */}
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span>Anxiety Level</span>
                          <span>{emotionalState.anxietyLevel}/10</span>
                        </div>
                        <Slider
                          value={[emotionalState.anxietyLevel]}
                          min={1}
                          max={10}
                          step={1}
                          onValueChange={(value) => handleManualAdjustment('anxietyLevel', value[0])}
                        />
                      </div>
                      
                      {/* Mood Stability adjustment */}
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span>Mood Stability</span>
                          <span>{emotionalState.moodStability}/10</span>
                        </div>
                        <Slider
                          value={[emotionalState.moodStability]}
                          min={1}
                          max={10}
                          step={1}
                          onValueChange={(value) => handleManualAdjustment('moodStability', value[0])}
                        />
                      </div>
                      
                      {/* Stress Resilience adjustment */}
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span>Stress Resilience</span>
                          <span>{emotionalState.stressResilience}/10</span>
                        </div>
                        <Slider
                          value={[emotionalState.stressResilience]}
                          min={1}
                          max={10}
                          step={1}
                          onValueChange={(value) => handleManualAdjustment('stressResilience', value[0])}
                        />
                      </div>
                      
                      {/* Overall Mood selection */}
                      <div className="pt-2">
                        <span className="text-xs font-medium">Overall Mood</span>
                        <div className="flex space-x-2 mt-1">
                          <Button 
                            size="sm" 
                            variant={emotionalState.overallMood === 'positive' ? 'default' : 'outline'}
                            className="flex-1"
                            onClick={() => handleManualAdjustment('overallMood', 'positive')}
                          >
                            <Smile className="h-4 w-4 mr-1" />
                            Positive
                          </Button>
                          <Button 
                            size="sm" 
                            variant={emotionalState.overallMood === 'neutral' ? 'default' : 'outline'}
                            className="flex-1"
                            onClick={() => handleManualAdjustment('overallMood', 'neutral')}
                          >
                            <Meh className="h-4 w-4 mr-1" />
                            Neutral
                          </Button>
                          <Button 
                            size="sm" 
                            variant={emotionalState.overallMood === 'negative' ? 'default' : 'outline'}
                            className="flex-1"
                            onClick={() => handleManualAdjustment('overallMood', 'negative')}
                          >
                            <Frown className="h-4 w-4 mr-1" />
                            Negative
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
            
            {/* Top Safety Recommendation */}
            {recommendations.length > 0 && (
              <div className={`p-4 rounded-lg ${highContrastMode ? 'border-2' : 'border'} ${
                recommendations[0].priority === 'high' ? (highContrastMode ? 'border-red-700 bg-red-50' : 'border-red-200 bg-red-50') : 
                recommendations[0].priority === 'medium' ? (highContrastMode ? 'border-orange-700 bg-orange-50' : 'border-orange-200 bg-orange-50') :
                (highContrastMode ? 'border-blue-700 bg-blue-50' : 'border-blue-200 bg-blue-50')
              }`}>
                <div className="flex items-start">
                  <div className={`p-2 rounded-full mr-3 ${
                    recommendations[0].priority === 'high' ? 'bg-red-100' : 
                    recommendations[0].priority === 'medium' ? 'bg-orange-100' : 
                    'bg-blue-100'
                  }`}>
                    {recommendations[0].icon}
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">{recommendations[0].title}</h3>
                    <p className="text-sm">{recommendations[0].description}</p>
                    {recommendations[0].actionable && (
                      <div className="mt-2">
                        <Button size="sm" className={`${
                          recommendations[0].priority === 'high' ? 'bg-red-600 hover:bg-red-700' : 
                          recommendations[0].priority === 'medium' ? 'bg-orange-600 hover:bg-orange-700' : 
                          ''
                        }`}>
                          Take Action
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
            
            {/* Emergency Alert for High Risk */}
            {riskLevel === 'high' && (
              <Alert className={highContrastMode ? "border-2 border-red-700 bg-red-50" : "bg-red-50 border-red-200"}>
                <AlertTriangle className="h-4 w-4 text-red-600" />
                <AlertTitle className="text-red-700">High Risk Emotional State Detected</AlertTitle>
                <AlertDescription className="text-red-600">
                  Your current emotional profile indicates you may be in a vulnerable state.
                  Consider activating SafetyCircles and reviewing all safety recommendations.
                </AlertDescription>
                <Button className="mt-2 bg-red-600 hover:bg-red-700 text-white">
                  Activate SafetyCircles
                </Button>
              </Alert>
            )}
          </TabsContent>
          
          {/* Emotional Details Tab */}
          <TabsContent value="details" className="space-y-4">
            {/* Anxiety Information */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">{emotionalHealthInfo.anxiety.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm mb-3">{emotionalHealthInfo.anxiety.description}</p>
                
                <div className="relative pt-1 mb-4">
                  <div className="flex h-2 mb-1 overflow-hidden text-xs rounded bg-gradient-to-r from-green-300 via-yellow-300 to-red-300"></div>
                  <div className="flex text-xs text-gray-500 justify-between">
                    <span>{emotionalHealthInfo.anxiety.lowExtreme}</span>
                    <span>{emotionalHealthInfo.anxiety.optimumRange}</span>
                    <span>{emotionalHealthInfo.anxiety.highExtreme}</span>
                  </div>
                  
                  <div 
                    className="absolute h-4 w-4 bg-blue-600 rounded-full -mt-3 transform -translate-x-1/2 border-2 border-white"
                    style={{ left: `${emotionalState.anxietyLevel * 10}%` }}
                  ></div>
                </div>
                
                <h4 className="text-xs font-medium mb-1">Safety Implications:</h4>
                <p className="text-xs text-gray-600">{emotionalHealthInfo.anxiety.safetyImplications}</p>
                
                <div className="mt-3 pt-3 border-t">
                  <h4 className="text-xs font-medium mb-1">Research-Based Insights:</h4>
                  <ul className="text-xs space-y-1">
                    {moodSafetyCorrelations.anxiety.map((insight, i) => (
                      <li key={i} className="flex items-start">
                        <span className="mr-1.5">•</span>
                        {insight}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
            
            {/* Mood Stability Information */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">{emotionalHealthInfo.moodStability.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm mb-3">{emotionalHealthInfo.moodStability.description}</p>
                
                <div className="relative pt-1 mb-4">
                  <div className="flex h-2 mb-1 overflow-hidden text-xs rounded bg-gradient-to-r from-red-300 via-yellow-300 to-green-300"></div>
                  <div className="flex text-xs text-gray-500 justify-between">
                    <span>{emotionalHealthInfo.moodStability.lowExtreme}</span>
                    <span>{emotionalHealthInfo.moodStability.optimumRange}</span>
                    <span>{emotionalHealthInfo.moodStability.highExtreme}</span>
                  </div>
                  
                  <div 
                    className="absolute h-4 w-4 bg-blue-600 rounded-full -mt-3 transform -translate-x-1/2 border-2 border-white"
                    style={{ left: `${emotionalState.moodStability * 10}%` }}
                  ></div>
                </div>
                
                <h4 className="text-xs font-medium mb-1">Safety Implications:</h4>
                <p className="text-xs text-gray-600">{emotionalHealthInfo.moodStability.safetyImplications}</p>
                
                <div className="mt-3 pt-3 border-t">
                  <h4 className="text-xs font-medium mb-1">Research-Based Insights:</h4>
                  <ul className="text-xs space-y-1">
                    {moodSafetyCorrelations.moodStability.map((insight, i) => (
                      <li key={i} className="flex items-start">
                        <span className="mr-1.5">•</span>
                        {insight}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
            
            {/* Stress Resilience Information */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">{emotionalHealthInfo.stressResilience.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm mb-3">{emotionalHealthInfo.stressResilience.description}</p>
                
                <div className="relative pt-1 mb-4">
                  <div className="flex h-2 mb-1 overflow-hidden text-xs rounded bg-gradient-to-r from-red-300 via-yellow-300 to-green-300"></div>
                  <div className="flex text-xs text-gray-500 justify-between">
                    <span>{emotionalHealthInfo.stressResilience.lowExtreme}</span>
                    <span>{emotionalHealthInfo.stressResilience.optimumRange}</span>
                    <span>{emotionalHealthInfo.stressResilience.highExtreme}</span>
                  </div>
                  
                  <div 
                    className="absolute h-4 w-4 bg-blue-600 rounded-full -mt-3 transform -translate-x-1/2 border-2 border-white"
                    style={{ left: `${emotionalState.stressResilience * 10}%` }}
                  ></div>
                </div>
                
                <h4 className="text-xs font-medium mb-1">Safety Implications:</h4>
                <p className="text-xs text-gray-600">{emotionalHealthInfo.stressResilience.safetyImplications}</p>
                
                <div className="mt-3 pt-3 border-t">
                  <h4 className="text-xs font-medium mb-1">Research-Based Insights:</h4>
                  <ul className="text-xs space-y-1">
                    {moodSafetyCorrelations.stressResilience.map((insight, i) => (
                      <li key={i} className="flex items-start">
                        <span className="mr-1.5">•</span>
                        {insight}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          {/* Safety Recommendations Tab */}
          <TabsContent value="recommendations" className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-medium">Personalized Safety Recommendations</h3>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={analyzeEmotionalState}
                className="text-xs"
              >
                <Activity className="h-3.5 w-3.5 mr-1" />
                Refresh
              </Button>
            </div>
            
            {recommendations.length === 0 ? (
              <div className="text-center py-6 text-gray-500">
                <Shield className="h-12 w-12 mx-auto text-gray-400 mb-3" />
                <p>No personalized recommendations available</p>
                <Button onClick={analyzeEmotionalState} className="mt-2">Analyze Emotional State</Button>
              </div>
            ) : (
              <div className="space-y-3">
                {recommendations.map(recommendation => (
                  <div 
                    key={recommendation.id} 
                    className={`p-3 border rounded-lg ${highContrastMode ? 'border-2' : ''}`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center">
                        <div className={`p-1.5 rounded-full ${
                          recommendation.category === 'route' ? 'bg-purple-100' :
                          recommendation.category === 'environment' ? 'bg-green-100' :
                          recommendation.category === 'behavior' ? 'bg-blue-100' :
                          'bg-yellow-100'
                        }`}>
                          {recommendation.icon}
                        </div>
                        <h4 className="font-medium ml-2">{recommendation.title}</h4>
                      </div>
                      <Badge className={getPriorityColor(recommendation.priority, highContrastMode)}>
                        {recommendation.priority.charAt(0).toUpperCase() + recommendation.priority.slice(1)}
                      </Badge>
                    </div>
                    
                    <p className="text-sm mb-2">{recommendation.description}</p>
                    
                    {recommendation.actionable && (
                      <div className="flex justify-end">
                        <Button 
                          size="sm"
                          className={`${
                            recommendation.priority === 'high' ? 'bg-red-600 hover:bg-red-700' : 
                            recommendation.priority === 'medium' ? 'bg-orange-600 hover:bg-orange-700' : 
                            ''
                          }`}
                        >
                          Take Action
                        </Button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
      
      <CardFooter className="flex justify-between border-t pt-4">
        <Button variant="outline" size="sm" onClick={updateBiometricData}>
          <Activity className="h-4 w-4 mr-2" />
          Update Sensors
        </Button>
        <Button variant="outline" size="sm">
          <Heart className="h-4 w-4 mr-2" />
          View History
        </Button>
      </CardFooter>
    </Card>
  );
};

export default EnhancedMoodSafetyEngine;