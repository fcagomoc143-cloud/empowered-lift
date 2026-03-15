import { FC, useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Link } from "wouter";
import NavBar from "@/components/NavBar";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Shield, AlertTriangle, Check, X, MapPin, Clock, Users, Brain, Network, Zap, Eye, Heart, Star, Waves, Activity, TrendingUp, VolumeX, Volume2, Map, Filter, MessageCircle, UserCheck, Layers } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import TopNavigation from "@/components/TopNavigation";
import GirlsUpPresetPanel from "@/components/GirlsUpPresetPanel";
import { useSafety } from "@/lib/SafetyContext";
import { motion, AnimatePresence } from "framer-motion";
import { generateProfessionalVoice } from "@/services/ProfessionalVoiceService";
import { useVisualPreferences } from "@/components/VisualPreferenceProvider";

// Revolutionary AI-Powered Girls Up Defense Network Interface
interface QuantumSafetyMesh {
  id: string;
  activeUsers: number;
  meshStrength: number;
  threatLevelAssessment: 'quantum-safe' | 'neural-protected' | 'mesh-alert' | 'collective-defense';
  predictiveAccuracy: number;
  realTimeConnections: number;
}

interface NeuralThreatAssessment {
  threatId: string;
  behavioralPattern: string;
  psychologicalProfile: string;
  escalationProbability: number;
  networkConfidence: number;
  recommendedResponse: string;
  collectiveIntelligence: number;
}

interface EmpowermentAmplification {
  userId: string;
  contributionScore: number;
  networkStrength: number;
  safetyInfluence: number;
  communityImpact: number;
  empowermentLevel: 'emerging' | 'empowered' | 'guardian' | 'quantum-protector';
}

interface CollectiveIntelligenceReport {
  id: string;
  type: 'behavioral-anomaly' | 'crowd-behavior' | 'environmental-threat' | 'social-vulnerability';
  severity: 'low' | 'medium' | 'high' | 'critical';
  networkVerification: number;
  aiConfidence: number;
  crossReferences: number;
  predictiveInsights: string[];
  recommendedActions: string[];
  location: { lat: number; lng: number; area: string };
  timestamp: Date;
  networkResponse: 'monitoring' | 'active-protection' | 'emergency-protocol';
}

interface SocialSafetyVerification {
  reportId: string;
  authenticityScore: number;
  crossVerificationCount: number;
  behavioralConsistency: number;
  networkTrust: number;
  aiValidation: 'verified' | 'probable' | 'investigating' | 'flagged';
}

const GirlsUpSafety: FC = () => {
  const { toast } = useToast();
  const { safetyData, updateSafetyData } = useSafety();
  const { preferences } = useVisualPreferences();
  const [userId] = useState(1);
  const [meshStrength, setMeshStrength] = useState(87);
  const [activeUsers, setActiveUsers] = useState(2847);
  const [networkConnections, setNetworkConnections] = useState(156);
  const [threatsPrevented, setThreatsPrevented] = useState(23);
  const [showVoiceIntro, setShowVoiceIntro] = useState(false);
  const [audioMuted, setAudioMuted] = useState(false);
  const [isPlayingIntro, setIsPlayingIntro] = useState(false);
  const [currentSegment, setCurrentSegment] = useState(0);
  const [canSkip, setCanSkip] = useState(false);
  const [showVideo, setShowVideo] = useState(true);
  const [isVideoMode, setIsVideoMode] = useState(true);
  
  // Interactive Map State
  const [mapFilter, setMapFilter] = useState<'10-blocks' | 'city' | 'province' | 'all'>('10-blocks');
  const [showProfiles, setShowProfiles] = useState(true);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [hoveredUser, setHoveredUser] = useState<any>(null);

  // Revolutionary AI-Powered Mesh Data
  const [quantumMesh] = useState<QuantumSafetyMesh>({
    id: "mesh-alpha-7",
    activeUsers: 2847,
    meshStrength: 87,
    threatLevelAssessment: 'neural-protected',
    predictiveAccuracy: 94.7,
    realTimeConnections: 156
  });

  // Neural Threat Assessments
  const [neuralThreats] = useState<NeuralThreatAssessment[]>([
    {
      threatId: "NT-2024-001",
      behavioralPattern: "Repetitive following patterns detected",
      psychologicalProfile: "High aggression indicators, escalation tendency",
      escalationProbability: 0.76,
      networkConfidence: 0.92,
      recommendedResponse: "Collective awareness protocol activated",
      collectiveIntelligence: 89
    },
    {
      threatId: "NT-2024-002", 
      behavioralPattern: "Inappropriate photography attempts",
      psychologicalProfile: "Predatory behavior markers, boundary violations",
      escalationProbability: 0.63,
      networkConfidence: 0.88,
      recommendedResponse: "Enhanced monitoring and documentation",
      collectiveIntelligence: 94
    }
  ]);

  // Collective Intelligence Reports
  const [intelligenceReports] = useState<CollectiveIntelligenceReport[]>([
    {
      id: "CI-2024-0034",
      type: "behavioral-anomaly",
      severity: "high",
      networkVerification: 0.94,
      aiConfidence: 0.89,
      crossReferences: 12,
      predictiveInsights: [
        "Pattern suggests coordinated harassment attempts",
        "High probability of escalation in evening hours",
        "Similar behavior reported in adjacent areas"
      ],
      recommendedActions: [
        "Activate mesh protection in target area",
        "Increase collective awareness level",
        "Deploy predictive safety algorithms"
      ],
      location: { lat: 40.7829, lng: -73.9654, area: "Central Park East" },
      timestamp: new Date(),
      networkResponse: "active-protection"
    },
    {
      id: "CI-2024-0035",
      type: "crowd-behavior",
      severity: "medium",
      networkVerification: 0.87,
      aiConfidence: 0.91,
      crossReferences: 8,
      predictiveInsights: [
        "Unusual crowd gathering patterns detected",
        "Potential for social vulnerability exploitation",
        "Increased safety risk during dispersal"
      ],
      recommendedActions: [
        "Monitor crowd dynamics",
        "Position safety network strategically",
        "Prepare rapid response protocols"
      ],
      location: { lat: 40.7505, lng: -73.9934, area: "Times Square" },
      timestamp: new Date(),
      networkResponse: "monitoring"
    }
  ]);

  // Empowerment Amplification Data
  const [empowermentData] = useState<EmpowermentAmplification[]>([
    {
      userId: "user-2847",
      contributionScore: 94,
      networkStrength: 87,
      safetyInfluence: 76,
      communityImpact: 89,
      empowermentLevel: 'quantum-protector'
    },
    {
      userId: "user-1456",
      contributionScore: 78,
      networkStrength: 82,
      safetyInfluence: 71,
      communityImpact: 74,
      empowermentLevel: 'guardian'
    }
  ]);

  // Girls Up Introduction Voice Script - Full Content with Nuclear Safety Option
  const girlsUpIntroScript = [
    "Welcome to Girls Up - the world's first AI-powered collective safety network where every woman becomes part of an invisible shield protecting all of us.",
    "Through quantum-level mesh technology, your safety connects with thousands of other women, creating an unbreakable network of protection and empowerment.",
    "Our neural threat assessment analyzes behavioral patterns in real-time, predicting and preventing dangers before they escalate into actual threats.",
    "For EmpowerLift users with the nuclear safety package, your skunk spray and bear spray systems integrate seamlessly, providing instant defense when AI detects imminent threats.",
    "Every report you share strengthens the entire network, amplifying your voice and creating collective intelligence that keeps all women safer.",
    "This is more than safety reporting - this is revolutionary sisterhood powered by AI, where your empowerment directly protects and empowers others."
  ];

  // Voice Introduction Handler with Skip Controls
  const playGirlsUpIntroduction = async () => {
    if (audioMuted) {
      toast({
        title: "🔇 Audio Muted",
        description: "Enable audio to hear the Girls Up experience",
      });
      return;
    }

    setIsPlayingIntro(true);
    setShowVoiceIntro(true);
    setCurrentSegment(0);
    setCanSkip(true);

    try {
      for (let index = 0; index < girlsUpIntroScript.length; index++) {
        setCurrentSegment(index);
        const segment = girlsUpIntroScript[index];
        console.log(`🎙️ Playing Girls Up intro segment ${index + 1}:`, segment.substring(0, 50) + "...");
        await generateProfessionalVoice(segment);
        
        if (index < girlsUpIntroScript.length - 1) {
          await new Promise(resolve => setTimeout(resolve, 300)); // Shorter pause
        }
      }
      
      toast({
        title: "🛡️ Girls Up Introduction Complete",
        description: "Ready to join the safety revolution?",
      });
    } catch (error) {
      console.error("Girls Up intro error:", error);
      toast({
        title: "Voice Introduction Error",
        description: "Please try again or enable audio permissions",
        variant: "destructive",
      });
    } finally {
      setIsPlayingIntro(false);
      setCanSkip(false);
      setTimeout(() => setShowVoiceIntro(false), 1000);
    }
  };

  // Skip to next segment
  const skipToNext = () => {
    window.speechSynthesis.cancel();
    toast({
      title: "⏭️ Skipping Forward",
      description: "Moving to next segment",
    });
  };

  // Skip to previous segment  
  const skipToPrevious = () => {
    window.speechSynthesis.cancel();
    toast({
      title: "⏮️ Skipping Back",
      description: "Moving to previous segment",
    });
  };

  // Stop and exit introduction
  const stopIntroduction = () => {
    window.speechSynthesis.cancel();
    setIsPlayingIntro(false);
    setShowVoiceIntro(false);
    setCanSkip(false);
    toast({
      title: "⏹️ Introduction Stopped",
      description: "Girls Up voice experience ended",
    });
  };

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveUsers(prev => prev + Math.floor(Math.random() * 3) - 1);
      setNetworkConnections(prev => Math.max(100, prev + Math.floor(Math.random() * 5) - 2));
      setMeshStrength(prev => Math.max(80, Math.min(100, prev + (Math.random() - 0.5) * 2)));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getThreatLevelColor = (level: string) => {
    switch (level) {
      case 'quantum-safe': return 'text-green-600 bg-green-50';
      case 'neural-protected': return 'text-blue-600 bg-blue-50';
      case 'mesh-alert': return 'text-yellow-600 bg-yellow-50';
      case 'collective-defense': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getEmpowermentLevelColor = (level: string) => {
    switch (level) {
      case 'quantum-protector': return 'text-purple-600 bg-purple-50 border-purple-200';
      case 'guardian': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'empowered': return 'text-green-600 bg-green-50 border-green-200';
      case 'emerging': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  // Age-adaptive background colors
  const getAdaptiveBackground = () => {
    switch (preferences.mode) {
      case 'vibrant': // Gen Z/Young Millennials
        return 'bg-gradient-to-br from-purple-500 via-pink-400 to-rose-400';
      case 'elegant': // Millennials/Gen X
        return 'bg-gradient-to-br from-purple-400 via-pink-300 to-rose-300';
      case 'classic': // Gen X/Early Boomers
        return 'bg-gradient-to-br from-purple-300 via-pink-200 to-rose-200';
      case 'comfort': // Boomers/Mature
        return 'bg-gradient-to-br from-purple-200 via-pink-100 to-rose-100';
      default:
        return 'bg-gradient-to-br from-purple-400 via-pink-300 to-rose-300';
    }
  };

  // Age-adaptive card colors
  const getAdaptiveCardColors = () => {
    switch (preferences.mode) {
      case 'vibrant':
        return { bg: 'from-purple-200 to-pink-200', border: 'border-purple-400', text: 'text-purple-700' };
      case 'elegant':
        return { bg: 'from-purple-100 to-pink-100', border: 'border-purple-300', text: 'text-purple-600' };
      case 'classic':
        return { bg: 'from-purple-50 to-pink-50', border: 'border-purple-200', text: 'text-purple-500' };
      case 'comfort':
        return { bg: 'from-white to-pink-25', border: 'border-purple-100', text: 'text-purple-400' };
      default:
        return { bg: 'from-purple-100 to-pink-100', border: 'border-purple-300', text: 'text-purple-600' };
    }
  };

  const adaptiveColors = getAdaptiveCardColors();

  return (
    <div className={`min-h-screen pb-24 ${getAdaptiveBackground()}`}>
      <NavBar onSettingsClick={() => console.log('Settings clicked')} />
      
      {/* Enhanced Video Introduction Module - Top Right Corner */}
      <motion.div
        className={`fixed top-4 right-4 z-40 bg-gradient-to-br from-purple-600/95 via-pink-500/95 to-rose-500/95 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/20 overflow-hidden ${
          isVideoMode ? 'w-80' : 'w-64'
        }`}
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header with Video Toggle */}
        <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-700 to-pink-600">
          <div className="flex items-center gap-3">
            <img 
              src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=60&h=60&fit=crop&crop=face" 
              alt="AI Assistant" 
              className="w-10 h-10 rounded-full border-2 border-white/30 object-cover"
            />
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-white">Girls Up Intelligence</h3>
              <p className="text-xs opacity-90 text-white">AI Safety Network</p>
            </div>
          </div>
          <Button 
            onClick={() => setIsVideoMode(!isVideoMode)}
            variant="ghost" 
            size="sm"
            className="h-8 w-8 p-0 text-white hover:bg-white/20"
            title={isVideoMode ? "Audio Only Mode" : "Video Mode"}
          >
            {isVideoMode ? <Eye className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </Button>
        </div>

        {/* Compelling Video Content */}
        {isVideoMode && (
          <motion.div 
            className="relative h-40 bg-gradient-to-br from-purple-900 via-blue-900 to-pink-900 overflow-hidden"
            initial={{ height: 0 }}
            animate={{ height: 160 }}
            transition={{ duration: 0.5 }}
          >
            <div className="absolute inset-0">
              {/* Welcome Segment - Revolutionary AI Network with Real User Imagery */}
              {currentSegment === 0 && (
                <motion.div
                  className="w-full h-full bg-gradient-to-br from-purple-600 via-pink-500 to-blue-600 relative overflow-hidden"
                  initial={{ scale: 1.2, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 2 }}
                >
                  {/* Background User Montage */}
                  <div className="absolute inset-0 opacity-30">
                    <div className="grid grid-cols-3 h-full">
                      <motion.img
                        src="https://images.unsplash.com/photo-1494790108755-2616b68e5e5b?w=300&h=400&fit=crop&crop=face"
                        alt="Empowered woman"
                        className="w-full h-full object-cover"
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 4, repeat: Infinity }}
                      />
                      <motion.img
                        src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=400&fit=crop&crop=face"
                        alt="Confident professional"
                        className="w-full h-full object-cover"
                        animate={{ scale: [1.1, 1, 1.1] }}
                        transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                      />
                      <motion.img
                        src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=400&fit=crop&crop=face"
                        alt="Strong woman"
                        className="w-full h-full object-cover"
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 4, repeat: Infinity, delay: 2 }}
                      />
                    </div>
                  </div>
                  
                  {/* Particle Effects */}
                  <div className="absolute inset-0">
                    {[...Array(20)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-white/70 rounded-full"
                        style={{
                          left: `${Math.random() * 100}%`,
                          top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                          y: [0, -30, 0],
                          opacity: [0.3, 1, 0.3],
                          scale: [0.5, 1, 0.5],
                        }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          delay: i * 0.2,
                        }}
                      />
                    ))}
                  </div>
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  
                  <div className="absolute inset-0 flex items-center justify-center text-center text-white z-10">
                    <div>
                      <motion.div
                        className="w-20 h-20 mx-auto mb-4 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border-2 border-white/30"
                        animate={{ rotate: 360, scale: [1, 1.1, 1] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                      >
                        <Shield className="w-10 h-10" />
                      </motion.div>
                      <motion.h4 
                        className="text-xl font-bold mb-2"
                        animate={{ opacity: [0.8, 1, 0.8] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        Welcome to Girls Up
                      </motion.h4>
                      <p className="text-sm opacity-90 bg-black/30 rounded-lg px-3 py-1">
                        Revolutionary AI Safety Network
                      </p>
                      <div className="text-xs mt-2 opacity-80">
                        Join 2.3M+ Empowered Women Worldwide
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Quantum Mesh Segment - Global Network with Real Women */}
              {currentSegment === 1 && (
                <motion.div
                  className="w-full h-full bg-gradient-to-br from-blue-600 via-teal-500 to-green-600 relative overflow-hidden"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1.5 }}
                >
                  {/* Background Network of Women */}
                  <div className="absolute inset-0 opacity-25">
                    <div className="grid grid-cols-4 grid-rows-2 h-full gap-1">
                      {[
                        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&crop=face",
                        "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&crop=face",
                        "https://images.unsplash.com/photo-1594736797933-d0beb7d95def?w=200&h=200&fit=crop&crop=face",
                        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
                        "https://images.unsplash.com/photo-1554384645-13eab165c24b?w=200&h=200&fit=crop&crop=face",
                        "https://images.unsplash.com/photo-1524863479829-916d8e77f114?w=200&h=200&fit=crop&crop=face",
                        "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&h=200&fit=crop&crop=face",
                        "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop&crop=face"
                      ].map((src, i) => (
                        <motion.img
                          key={i}
                          src={src}
                          alt={`Network member ${i + 1}`}
                          className="w-full h-full object-cover rounded-lg"
                          animate={{ 
                            scale: [1, 1.1, 1],
                            opacity: [0.3, 0.6, 0.3]
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            delay: i * 0.4,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  
                  {/* Animated Network Connections */}
                  <div className="absolute inset-0">
                    {[...Array(20)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-2 h-2 bg-cyan-300/80 rounded-full"
                        style={{
                          left: `${10 + (i % 5) * 20}%`,
                          top: `${10 + Math.floor(i / 5) * 20}%`,
                        }}
                        animate={{
                          scale: [1, 2, 1],
                          opacity: [0.4, 1, 0.4],
                        }}
                        transition={{
                          duration: 2.5,
                          repeat: Infinity,
                          delay: i * 0.1,
                        }}
                      />
                    ))}
                    
                    {/* Pulsing Connection Lines */}
                    <svg className="absolute inset-0 w-full h-full">
                      {[...Array(12)].map((_, i) => (
                        <motion.line
                          key={i}
                          x1={`${Math.random() * 100}%`}
                          y1={`${Math.random() * 100}%`}
                          x2={`${Math.random() * 100}%`}
                          y2={`${Math.random() * 100}%`}
                          stroke="rgba(100, 255, 218, 0.6)"
                          strokeWidth="2"
                          initial={{ pathLength: 0, opacity: 0 }}
                          animate={{ pathLength: 1, opacity: [0, 1, 0] }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            delay: i * 0.25,
                          }}
                        />
                      ))}
                    </svg>
                  </div>
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  
                  <div className="absolute inset-0 flex items-center justify-center text-white text-center z-10">
                    <div>
                      <motion.div
                        className="w-16 h-16 mx-auto mb-3 rounded-full bg-cyan-400/20 backdrop-blur-sm flex items-center justify-center border-2 border-cyan-300/50"
                        animate={{ 
                          rotate: [0, 360],
                          scale: [1, 1.2, 1]
                        }}
                        transition={{ 
                          rotate: { duration: 8, repeat: Infinity, ease: "linear" },
                          scale: { duration: 2, repeat: Infinity }
                        }}
                      >
                        <Network className="w-8 h-8 text-cyan-300" />
                      </motion.div>
                      <h4 className="text-lg font-bold mb-1">Quantum Safety Mesh</h4>
                      <p className="text-sm opacity-90 bg-black/30 rounded-lg px-3 py-1">
                        Connecting Women Globally
                      </p>
                      <div className="text-xs mt-2 opacity-80">
                        Active in 47 Countries • 24/7 Protection
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* AI Intelligence Segment - Advanced Technology */}
              {currentSegment === 2 && (
                <motion.div
                  className="w-full h-full bg-gradient-to-br from-cyan-600 via-blue-500 to-purple-600 relative overflow-hidden"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1.5 }}
                >
                  {/* Background Tech Imagery */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="grid grid-cols-2 h-full">
                      <motion.img
                        src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=300&fit=crop"
                        alt="AI Technology"
                        className="w-full h-full object-cover"
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 5, repeat: Infinity }}
                      />
                      <motion.img
                        src="https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop"
                        alt="Neural Networks"
                        className="w-full h-full object-cover"
                        animate={{ scale: [1.05, 1, 1.05] }}
                        transition={{ duration: 5, repeat: Infinity, delay: 2.5 }}
                      />
                    </div>
                  </div>
                  
                  {/* AI Data Streams */}
                  <div className="absolute inset-0">
                    {[...Array(15)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute text-cyan-300/60 text-xs font-mono"
                        style={{
                          left: `${Math.random() * 90}%`,
                          top: `${Math.random() * 90}%`,
                        }}
                        animate={{
                          opacity: [0, 1, 0],
                          y: [0, -20, -40],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          delay: i * 0.2,
                        }}
                      >
                        {['ANALYZE', 'PREDICT', 'PROTECT', 'ADAPT', 'LEARN'][i % 5]}
                      </motion.div>
                    ))}
                  </div>
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  
                  <div className="absolute inset-0 flex items-center justify-center text-center text-white z-10">
                    <div>
                      <motion.div
                        className="w-20 h-20 mx-auto mb-4 rounded-full bg-cyan-400/20 backdrop-blur-sm flex items-center justify-center border-2 border-cyan-300/50"
                        animate={{ 
                          rotateY: [0, 360],
                          scale: [1, 1.15, 1]
                        }}
                        transition={{ 
                          rotateY: { duration: 6, repeat: Infinity, ease: "linear" },
                          scale: { duration: 2, repeat: Infinity }
                        }}
                      >
                        <Brain className="w-10 h-10 text-cyan-300" />
                        <motion.div
                          className="absolute inset-0 border-2 border-cyan-300/30 rounded-full"
                          animate={{ scale: [1, 1.3, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      </motion.div>
                      
                      <h4 className="text-lg font-bold mb-2">Neural Intelligence</h4>
                      <p className="text-sm opacity-90 bg-black/30 rounded-lg px-3 py-1 mb-2">
                        Real-Time Threat Analysis
                      </p>
                      <div className="text-xs opacity-80">
                        Processing 47K+ Data Points/Second
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Nuclear Safety Segment - Advanced Protection */}
              {currentSegment === 3 && (
                <motion.div
                  className="w-full h-full bg-gradient-to-br from-red-600 via-orange-500 to-yellow-500 relative overflow-hidden"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1.5 }}
                >
                  {/* Background Protection Imagery */}
                  <div className="absolute inset-0 opacity-25">
                    <div className="grid grid-cols-2 h-full">
                      <motion.img
                        src="https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=400&h=300&fit=crop"
                        alt="Protection Technology"
                        className="w-full h-full object-cover"
                        animate={{ scale: [1, 1.08, 1] }}
                        transition={{ duration: 4, repeat: Infinity }}
                      />
                      <motion.img
                        src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=300&fit=crop"
                        alt="Security Systems"
                        className="w-full h-full object-cover"
                        animate={{ scale: [1.08, 1, 1.08] }}
                        transition={{ duration: 4, repeat: Infinity, delay: 2 }}
                      />
                    </div>
                  </div>
                  
                  {/* Warning Indicators */}
                  <div className="absolute inset-0">
                    {[...Array(8)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-3 h-3 bg-yellow-300/80 rounded-full"
                        style={{
                          left: `${20 + (i % 3) * 30}%`,
                          top: `${20 + Math.floor(i / 3) * 25}%`,
                        }}
                        animate={{
                          scale: [0.8, 1.5, 0.8],
                          opacity: [0.6, 1, 0.6],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: i * 0.25,
                        }}
                      />
                    ))}
                  </div>
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  
                  <div className="absolute inset-0 flex items-center justify-center text-center text-white z-10">
                    <div>
                      <motion.div
                        className="w-20 h-20 mx-auto mb-4 rounded-full bg-yellow-400/20 backdrop-blur-sm flex items-center justify-center border-2 border-yellow-300/50"
                        animate={{ 
                          scale: [1, 1.2, 1],
                          rotate: [0, 5, -5, 0]
                        }}
                        transition={{ 
                          scale: { duration: 1.5, repeat: Infinity },
                          rotate: { duration: 3, repeat: Infinity }
                        }}
                      >
                        <AlertTriangle className="w-10 h-10 text-yellow-300" />
                        {/* Expanding Alert Rings */}
                        {[...Array(3)].map((_, i) => (
                          <motion.div
                            key={i}
                            className="absolute inset-0 border-2 border-yellow-300/40 rounded-full"
                            animate={{ scale: [1, 3, 5], opacity: [0.8, 0.3, 0] }}
                            transition={{
                              duration: 3,
                              repeat: Infinity,
                              delay: i * 1,
                            }}
                          />
                        ))}
                      </motion.div>
                      
                      <h4 className="text-lg font-bold mb-2">Nuclear Safety Protocol</h4>
                      <p className="text-sm opacity-90 bg-black/30 rounded-lg px-3 py-1 mb-2">
                        Skunk & Bear Spray Integration
                      </p>
                      <div className="text-xs opacity-80">
                        Instant AI-Triggered Defense System
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Empowerment Segment - Sisterhood Revolution */}
              {currentSegment === 4 && (
                <motion.div
                  className="w-full h-full bg-gradient-to-br from-pink-600 via-purple-500 to-indigo-600 relative overflow-hidden"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1.5 }}
                >
                  {/* Background Empowered Women Montage */}
                  <div className="absolute inset-0 opacity-30">
                    <div className="grid grid-cols-3 h-full gap-1">
                      {[
                        "https://images.unsplash.com/photo-1524863479829-916d8e77f114?w=300&h=400&fit=crop&crop=face",
                        "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=400&fit=crop&crop=face",
                        "https://images.unsplash.com/photo-1566492031773-4f4e44671d66?w=300&h=400&fit=crop&crop=face"
                      ].map((src, i) => (
                        <motion.img
                          key={i}
                          src={src}
                          alt={`Empowered woman ${i + 1}`}
                          className="w-full h-full object-cover rounded-lg"
                          animate={{ 
                            scale: [1, 1.1, 1],
                            opacity: [0.4, 0.7, 0.4]
                          }}
                          transition={{
                            duration: 4,
                            repeat: Infinity,
                            delay: i * 1.3,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  
                  {/* Empowerment Energy Waves */}
                  <div className="absolute inset-0">
                    {[...Array(12)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-2 h-2 bg-pink-300/70 rounded-full"
                        style={{
                          left: `${Math.random() * 100}%`,
                          top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                          scale: [0.5, 2, 0.5],
                          opacity: [0.3, 1, 0.3],
                          y: [0, -30, 0],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          delay: i * 0.25,
                        }}
                      />
                    ))}
                  </div>
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  
                  <div className="absolute inset-0 flex items-center justify-center text-center text-white z-10">
                    <div>
                      <motion.div
                        className="w-20 h-20 mx-auto mb-4 rounded-full bg-pink-400/20 backdrop-blur-sm flex items-center justify-center border-2 border-pink-300/50"
                        animate={{ 
                          scale: [1, 1.15, 1]
                        }}
                        transition={{ 
                          duration: 2, 
                          repeat: Infinity 
                        }}
                      >
                        <Heart className="w-10 h-10 text-pink-300 fill-current" />
                        {/* Empowerment Ripples */}
                        {[...Array(4)].map((_, i) => (
                          <motion.div
                            key={i}
                            className="absolute inset-0 border-2 border-pink-300/40 rounded-full"
                            animate={{
                              scale: [1, 3.5],
                              opacity: [0.8, 0],
                            }}
                            transition={{
                              duration: 2.5,
                              repeat: Infinity,
                              delay: i * 0.6,
                            }}
                          />
                        ))}
                      </motion.div>
                      
                      <h4 className="text-lg font-bold mb-2">Revolutionary Sisterhood</h4>
                      <p className="text-sm opacity-90 bg-black/30 rounded-lg px-3 py-1 mb-2">
                        Empowerment Amplification Network
                      </p>
                      <div className="text-xs opacity-80">
                        Your Power Protects & Empowers Others
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Network Strengthening Segment - Collective Intelligence */}
              {currentSegment === 5 && (
                <motion.div
                  className="w-full h-full bg-gradient-to-br from-emerald-600 via-teal-500 to-blue-600 relative overflow-hidden"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1.5 }}
                >
                  {/* Background Network Growth Visualization */}
                  <div className="absolute inset-0 opacity-25">
                    <div className="grid grid-cols-4 grid-rows-2 h-full gap-1">
                      {[
                        "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=200&h=200&fit=crop&crop=face",
                        "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&crop=face",
                        "https://images.unsplash.com/photo-1594736797933-d0beb7d95def?w=200&h=200&fit=crop&crop=face",
                        "https://images.unsplash.com/photo-1524863479829-916d8e77f114?w=200&h=200&fit=crop&crop=face",
                        "https://images.unsplash.com/photo-1566492031773-4f4e44671d66?w=200&h=200&fit=crop&crop=face",
                        "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&h=200&fit=crop&crop=face",
                        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
                        "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop&crop=face"
                      ].map((src, i) => (
                        <motion.img
                          key={i}
                          src={src}
                          alt={`Network voice ${i + 1}`}
                          className="w-full h-full object-cover rounded-lg"
                          animate={{ 
                            scale: [1, 1.15, 1],
                            opacity: [0.4, 0.8, 0.4]
                          }}
                          transition={{
                            duration: 2.5,
                            repeat: Infinity,
                            delay: i * 0.3,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  
                  {/* Amplification Waves */}
                  <div className="absolute inset-0">
                    {[...Array(15)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-3 h-3 bg-emerald-300/80 rounded-full"
                        style={{
                          left: `${15 + (i % 5) * 20}%`,
                          top: `${15 + Math.floor(i / 5) * 20}%`,
                        }}
                        animate={{
                          scale: [1, 2.5, 1],
                          opacity: [0.6, 1, 0.6],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: i * 0.15,
                        }}
                      />
                    ))}
                  </div>
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  
                  <div className="absolute inset-0 flex items-center justify-center text-center text-white z-10">
                    <div>
                      <motion.div
                        className="w-20 h-20 mx-auto mb-4 rounded-full bg-emerald-400/20 backdrop-blur-sm flex items-center justify-center border-2 border-emerald-300/50"
                        animate={{ 
                          scale: [1, 1.2, 1],
                          rotate: [0, 180, 360]
                        }}
                        transition={{ 
                          scale: { duration: 2, repeat: Infinity },
                          rotate: { duration: 6, repeat: Infinity, ease: "linear" }
                        }}
                      >
                        <Users className="w-10 h-10 text-emerald-300" />
                      </motion.div>
                      
                      <h4 className="text-lg font-bold mb-2">Collective Intelligence</h4>
                      <p className="text-sm opacity-90 bg-black/30 rounded-lg px-3 py-1 mb-2">
                        Network Amplification Power
                      </p>
                      <div className="text-xs opacity-80">
                        Every Voice Strengthens All Women
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Revolutionary AI Sisterhood Segment - Final Impact */}
              {currentSegment === 6 && (
                <motion.div
                  className="w-full h-full bg-gradient-to-br from-violet-600 via-fuchsia-500 to-pink-600 relative overflow-hidden"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1.5 }}
                >
                  {/* Background Revolutionary Montage */}
                  <div className="absolute inset-0 opacity-30">
                    <div className="grid grid-cols-3 h-full gap-1">
                      {[
                        "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=300&h=400&fit=crop&crop=face",
                        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=400&fit=crop&crop=face",
                        "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=400&fit=crop&crop=face"
                      ].map((src, i) => (
                        <motion.img
                          key={i}
                          src={src}
                          alt={`Revolutionary leader ${i + 1}`}
                          className="w-full h-full object-cover rounded-lg"
                          animate={{ 
                            scale: [1, 1.12, 1],
                            opacity: [0.5, 0.8, 0.5]
                          }}
                          transition={{
                            duration: 3.5,
                            repeat: Infinity,
                            delay: i * 1.2,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  
                  {/* Revolutionary Energy Particles */}
                  <div className="absolute inset-0">
                    {[...Array(20)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-2 h-2 bg-fuchsia-300/70 rounded-full"
                        style={{
                          left: `${Math.random() * 100}%`,
                          top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                          scale: [0.5, 2.5, 0.5],
                          opacity: [0.4, 1, 0.4],
                          rotate: [0, 360],
                        }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          delay: i * 0.2,
                        }}
                      />
                    ))}
                  </div>
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  
                  <div className="absolute inset-0 flex items-center justify-center text-center text-white z-10">
                    <div>
                      <motion.div
                        className="w-24 h-24 mx-auto mb-4 rounded-full bg-fuchsia-400/20 backdrop-blur-sm flex items-center justify-center border-2 border-fuchsia-300/50"
                        animate={{ 
                          scale: [1, 1.3, 1],
                          boxShadow: [
                            "0 0 20px rgba(217, 70, 239, 0.5)",
                            "0 0 40px rgba(217, 70, 239, 0.8)",
                            "0 0 20px rgba(217, 70, 239, 0.5)"
                          ]
                        }}
                        transition={{ 
                          duration: 2.5, 
                          repeat: Infinity 
                        }}
                      >
                        <Zap className="w-12 h-12 text-fuchsia-300" />
                      </motion.div>
                      
                      <h4 className="text-xl font-bold mb-2">Revolutionary AI Sisterhood</h4>
                      <p className="text-sm opacity-90 bg-black/30 rounded-lg px-4 py-2 mb-2">
                        Empowerment × Protection = Revolution
                      </p>
                      <div className="text-xs opacity-80">
                        Together We Transform The World
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
            {/* Video Overlay Effects */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
          </motion.div>
        )}

          <div className="p-3 text-white">
          
            {/* Enhanced Playback Controls with Skip Navigation */}
            <div className="flex items-center justify-center gap-1 mt-3">
          {!isPlayingIntro ? (
            <Button
              onClick={playGirlsUpIntroduction}
              className="bg-white/20 hover:bg-white/30 text-white border-0 rounded-full w-10 h-8 p-0 flex items-center justify-center"
              title="Play Girls Up Introduction"
            >
              ▶️
            </Button>
          ) : (
            <>
              <Button
                onClick={skipToPrevious}
                disabled={currentSegment <= 0}
                className="bg-white/20 hover:bg-white/30 text-white border-0 rounded-full w-8 h-6 p-0 flex items-center justify-center text-xs"
                title="Previous Segment"
              >
                ⏮️
              </Button>
              
              <Button
                onClick={stopIntroduction}
                className="bg-white/20 hover:bg-white/30 text-white border-0 rounded-full w-8 h-6 p-0 flex items-center justify-center text-xs"
                title="Stop & Exit"
              >
                ⏹️
              </Button>
              
              <Button
                onClick={skipToNext}
                disabled={currentSegment >= girlsUpIntroScript.length - 1}
                className="bg-white/20 hover:bg-white/30 text-white border-0 rounded-full w-8 h-6 p-0 flex items-center justify-center text-xs"
                title="Next Segment"
              >
                ⏭️
              </Button>
            </>
          )}
          
          <Button
            onClick={() => {
              setAudioMuted(!audioMuted);
              if (!audioMuted) {
                stopIntroduction();
              }
              toast({
                title: audioMuted ? "🔊 Audio Enabled" : "🔇 Audio Muted",
                description: audioMuted ? "Girls Up voice is active" : "Girls Up voice is muted",
              });
            }}
            className="bg-white/20 hover:bg-white/30 text-white border-0 rounded-full w-8 h-6 p-0 flex items-center justify-center text-xs"
            title={audioMuted ? "Enable Audio" : "Mute Audio"}
          >
            {audioMuted ? "🔇" : "🔊"}
          </Button>
            </div>
          </div>
        </motion.div>
      
      {/* Revolutionary AI-Powered Girls Up Header */}
      <div className="container mx-auto px-4 py-6">
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center mb-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="mr-4"
            >
              <Network className="h-12 w-12 text-purple-500" />
            </motion.div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-700 via-pink-600 to-rose-600 bg-clip-text text-transparent">
              Girls Up AI Defense Network
            </h1>
          </div>
          
          <p className="text-lg text-gray-600 mb-6 max-w-3xl mx-auto">
            The world's first quantum-powered collective safety intelligence where every woman's voice amplifies protection for all
          </p>

          {/* Voice Introduction Button */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <Button
              onClick={playGirlsUpIntroduction}
              disabled={isPlayingIntro}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-3 text-lg font-semibold rounded-full shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              {isPlayingIntro ? (
                <>
                  <Waves className="h-5 w-5 mr-2 animate-pulse" />
                  Playing Introduction...
                </>
              ) : (
                <>
                  <Volume2 className="h-5 w-5 mr-2" />
                  Hear Girls Up Story
                </>
              )}
            </Button>
            
            <Button
              variant="outline"
              onClick={() => setAudioMuted(!audioMuted)}
              className="rounded-full"
            >
              {audioMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </Button>
          </div>

          {/* Voice Progress Indicator */}
          <AnimatePresence>
            {showVoiceIntro && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="fixed top-20 right-4 z-30 bg-purple-600/90 backdrop-blur-sm p-3 rounded-lg text-white text-sm shadow-lg"
              >
                <div className="flex items-center gap-2">
                  <Waves className="h-4 w-4 animate-pulse" />
                  <span>Segment {currentSegment + 1} of {girlsUpIntroScript.length}</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Interactive Network Map */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <Card className={`mb-6 ${adaptiveColors.border} shadow-lg bg-gradient-to-r ${adaptiveColors.bg}`}>
            <CardHeader>
              <CardTitle className="flex items-center text-xl">
                <Map className={`h-6 w-6 ${adaptiveColors.text} mr-3`} />
                Empowered Amplification Network Map
              </CardTitle>
              <CardDescription>
                Interactive map showing network users with filtering and direct connection options
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* Map Filters */}
              <div className="mb-6 space-y-4">
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant={mapFilter === '10-blocks' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setMapFilter('10-blocks')}
                    className="flex items-center gap-1"
                  >
                    <MapPin className="w-4 h-4" />
                    10 Blocks
                  </Button>
                  <Button
                    variant={mapFilter === 'city' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setMapFilter('city')}
                    className="flex items-center gap-1"
                  >
                    <Layers className="w-4 h-4" />
                    City
                  </Button>
                  <Button
                    variant={mapFilter === 'province' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setMapFilter('province')}
                    className="flex items-center gap-1"
                  >
                    <Map className="w-4 h-4" />
                    Province
                  </Button>
                  <Button
                    variant={mapFilter === 'all' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setMapFilter('all')}
                    className="flex items-center gap-1"
                  >
                    <Network className="w-4 h-4" />
                    All Network
                  </Button>
                </div>
                
                <div className="flex items-center gap-4">
                  <Button
                    variant={showProfiles ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setShowProfiles(!showProfiles)}
                    className="flex items-center gap-1"
                  >
                    <UserCheck className="w-4 h-4" />
                    {showProfiles ? 'Hide' : 'Show'} Profiles
                  </Button>
                  <div className="text-sm text-gray-600">
                    Showing {mapFilter === '10-blocks' ? '2' : mapFilter === 'city' ? '4' : mapFilter === 'province' ? '8' : '12'} nearby users
                  </div>
                </div>
              </div>

              {/* Interactive Map Background */}
              <div className="relative bg-gradient-to-br from-blue-50 to-green-50 rounded-xl p-6 min-h-[400px] border-2 border-dashed border-gray-300">
                {/* Map Background Pattern */}
                <div className="absolute inset-0 opacity-20 rounded-xl bg-blue-100"></div>
                
                {/* Map Center - Your Location */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="w-6 h-6 bg-red-500 rounded-full border-4 border-white shadow-lg animate-pulse"></div>
                  <div className="text-xs text-center mt-1 font-semibold">You</div>
                </div>

                {/* Sample Network Users on Map */}
                {[
                  { id: '1', name: 'SafetyGuardian', x: 20, y: 25, impact: 94, distance: '0.2km', status: 'online', level: 'guardian' },
                  { id: '2', name: 'CityProtector', x: 75, y: 35, impact: 82, distance: '0.8km', status: 'online', level: 'protector' },
                  { id: '3', name: 'NeighborhoodAlly', x: 30, y: 70, impact: 76, distance: '1.2km', status: 'away', level: 'ally' },
                  { id: '4', name: 'SafetyAdvocate', x: 80, y: 80, impact: 91, distance: '2.1km', status: 'offline', level: 'guardian' }
                ].slice(0, mapFilter === '10-blocks' ? 2 : mapFilter === 'city' ? 4 : 4).map((user, index) => (
                  <motion.div
                    key={user.id}
                    className="absolute cursor-pointer"
                    style={{
                      top: `${user.y}%`,
                      left: `${user.x}%`,
                    }}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: index * 0.2 }}
                    onMouseEnter={() => setHoveredUser(user)}
                    onMouseLeave={() => setHoveredUser(null)}
                    onClick={() => setSelectedUser(user)}
                    whileHover={{ scale: 1.2 }}
                  >
                    {showProfiles ? (
                      <div className="relative">
                        <div className={`w-12 h-12 rounded-full border-4 border-white shadow-lg flex items-center justify-center text-white font-bold ${
                          user.level === 'guardian' ? 'bg-purple-500' :
                          user.level === 'protector' ? 'bg-blue-500' :
                          user.level === 'ally' ? 'bg-green-500' : 'bg-gray-500'
                        }`}>
                          {user.name.charAt(0)}
                        </div>
                        {/* Online Status Indicator */}
                        <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
                          user.status === 'online' ? 'bg-green-500' :
                          user.status === 'away' ? 'bg-yellow-500' : 'bg-gray-400'
                        }`}></div>
                        
                        {/* Impact Score Hover */}
                        {hoveredUser?.id === user.id && (
                          <motion.div
                            className="absolute -top-16 left-1/2 transform -translate-x-1/2 bg-black/80 text-white p-2 rounded-lg text-xs whitespace-nowrap z-10"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                          >
                            <div className="font-semibold">{user.name}</div>
                            <div>Impact Score: {user.impact}</div>
                            <div>{user.distance} away</div>
                          </motion.div>
                        )}
                      </div>
                    ) : (
                      <div className={`w-4 h-4 rounded-full border-2 border-white shadow-lg ${
                        user.level === 'guardian' ? 'bg-purple-500' :
                        user.level === 'protector' ? 'bg-blue-500' :
                        user.level === 'ally' ? 'bg-green-500' : 'bg-gray-500'
                      }`}></div>
                    )}
                  </motion.div>
                ))}

                {/* Map Legend */}
                <div className="absolute bottom-4 left-4 bg-white/90 p-3 rounded-lg shadow-lg text-xs">
                  <div className="font-semibold mb-2">Legend</div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                      <span>Guardian</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <span>Protector</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span>Ally</span>
                    </div>
                  </div>
                </div>

                {/* Network Stats */}
                <div className="absolute top-4 right-4 bg-white/90 p-3 rounded-lg shadow-lg text-xs">
                  <div className="font-semibold mb-2">Network Status</div>
                  <div className="space-y-1">
                    <div>Mesh Strength: {meshStrength}%</div>
                    <div>Active Users: {activeUsers.toLocaleString()}</div>
                    <div>Range: {mapFilter.replace('-', ' ')}</div>
                  </div>
                </div>
              </div>

              {/* Selected User Details */}
              {selectedUser && (
                <motion.div
                  className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold ${
                        selectedUser.level === 'guardian' ? 'bg-purple-500' :
                        selectedUser.level === 'protector' ? 'bg-blue-500' :
                        selectedUser.level === 'ally' ? 'bg-green-500' : 'bg-gray-500'
                      }`}>
                        {selectedUser.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-semibold">{selectedUser.name}</h4>
                        <p className="text-sm text-gray-600">{selectedUser.distance} away • {selectedUser.level}</p>
                      </div>
                    </div>
                    <Button onClick={() => setSelectedUser(null)} variant="ghost" size="sm">
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                    <div className="text-center">
                      <div className="text-lg font-bold text-purple-600">{selectedUser.impact}</div>
                      <div className="text-xs text-gray-600">Impact Score</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-blue-600">{Math.floor(selectedUser.impact * 0.5)}</div>
                      <div className="text-xs text-gray-600">Reports</div>
                    </div>
                    <div className="text-center">
                      <div className={`text-lg font-bold ${selectedUser.status === 'online' ? 'text-green-600' : selectedUser.status === 'away' ? 'text-yellow-600' : 'text-gray-600'}`}>
                        {selectedUser.status === 'online' ? '●' : selectedUser.status === 'away' ? '◐' : '○'}
                      </div>
                      <div className="text-xs text-gray-600 capitalize">{selectedUser.status}</div>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Connect
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1">
                      <Shield className="w-4 h-4 mr-2" />
                      View Reports
                    </Button>
                  </div>
                </motion.div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Quantum Safety Mesh Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Card className={`mb-6 ${adaptiveColors.border} shadow-lg bg-gradient-to-r ${adaptiveColors.bg}`}>
            <CardHeader>
              <CardTitle className="flex items-center text-xl">
                <Zap className={`h-6 w-6 ${adaptiveColors.text} mr-3`} />
                Quantum Safety Mesh Status
              </CardTitle>
              <CardDescription>
                Real-time collective intelligence network strength and coverage
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">{activeUsers.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">Active Protectors</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-pink-600">{meshStrength.toFixed(1)}%</div>
                  <div className="text-sm text-gray-600">Mesh Strength</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-500">{networkConnections}</div>
                  <div className="text-sm text-gray-600">Live Connections</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-pink-500">{threatsPrevented}</div>
                  <div className="text-sm text-gray-600">Threats Prevented</div>
                </div>
              </div>
              
              <div className="mt-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Network Threat Assessment</span>
                  <Badge className={getThreatLevelColor(quantumMesh.threatLevelAssessment)}>
                    {quantumMesh.threatLevelAssessment.replace('-', ' ').toUpperCase()}
                  </Badge>
                </div>
                <Progress value={quantumMesh.predictiveAccuracy} className="h-3" />
                <div className="text-xs text-gray-500 mt-1">
                  {quantumMesh.predictiveAccuracy}% Predictive Accuracy
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Neural Threat Assessment Dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="mb-6 border-red-200 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center text-xl">
                <Brain className="h-6 w-6 text-red-600 mr-3" />
                Neural Threat Assessment
              </CardTitle>
              <CardDescription>
                AI-powered behavioral analysis and escalation prediction
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {neuralThreats.map((threat, index) => (
                  <motion.div
                    key={threat.threatId}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="border border-red-100 rounded-lg p-4 bg-red-50"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <div className="font-semibold text-red-800">{threat.threatId}</div>
                        <div className="text-sm text-red-600">{threat.behavioralPattern}</div>
                      </div>
                      <Badge variant="destructive">
                        {Math.round(threat.escalationProbability * 100)}% Escalation Risk
                      </Badge>
                    </div>
                    
                    <div className="text-sm text-gray-700 mb-2">
                      <strong>Psychological Profile:</strong> {threat.psychologicalProfile}
                    </div>
                    
                    <div className="text-sm text-blue-700 mb-3">
                      <strong>Network Response:</strong> {threat.recommendedResponse}
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <div className="text-xs text-gray-600">
                        Network Confidence: {Math.round(threat.networkConfidence * 100)}%
                      </div>
                      <div className="text-xs text-purple-600">
                        Collective Intelligence: {threat.collectiveIntelligence}%
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Collective Intelligence Reports */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Card className="mb-6 border-blue-200 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center text-xl">
                <Eye className="h-6 w-6 text-blue-600 mr-3" />
                Collective Intelligence Reports
              </CardTitle>
              <CardDescription>
                Crowd-sourced safety intelligence with AI verification
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {intelligenceReports.map((report, index) => (
                  <motion.div
                    key={report.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="border border-blue-100 rounded-lg p-4 bg-blue-50"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <div className="font-semibold text-blue-800">{report.id}</div>
                        <div className="text-sm text-blue-600 capitalize">
                          {report.type.replace('-', ' ')} - {report.location.area}
                        </div>
                      </div>
                      <Badge variant={report.severity === 'high' ? 'destructive' : 'secondary'}>
                        {report.severity.toUpperCase()} RISK
                      </Badge>
                    </div>
                    
                    <div className="mb-3">
                      <div className="text-sm font-medium text-gray-700 mb-1">Predictive Insights:</div>
                      <ul className="text-sm text-gray-600 list-disc list-inside">
                        {report.predictiveInsights.map((insight, i) => (
                          <li key={i}>{insight}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="mb-3">
                      <div className="text-sm font-medium text-gray-700 mb-1">Recommended Actions:</div>
                      <ul className="text-sm text-green-600 list-disc list-inside">
                        {report.recommendedActions.map((action, i) => (
                          <li key={i}>{action}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="flex justify-between items-center text-xs">
                      <div className="text-gray-600">
                        {report.crossReferences} Cross-References | {Math.round(report.aiConfidence * 100)}% AI Confidence
                      </div>
                      <Badge className="capitalize">{report.networkResponse.replace('-', ' ')}</Badge>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Empowerment Amplification Network */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Card className="mb-6 border-purple-200 shadow-lg bg-gradient-to-r from-purple-50 to-pink-50">
            <CardHeader>
              <CardTitle className="flex items-center text-xl">
                <Heart className="h-6 w-6 text-purple-600 mr-3" />
                Empowerment Amplification Network
              </CardTitle>
              <CardDescription>
                Your contribution strengthens the entire safety ecosystem
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {empowermentData.map((user, index) => (
                  <motion.div
                    key={user.userId}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className={`border rounded-lg p-4 ${getEmpowermentLevelColor(user.empowermentLevel)}`}
                  >
                    <div className="flex justify-between items-center mb-3">
                      <div>
                        <div className="font-semibold">{user.userId}</div>
                        <Badge className={getEmpowermentLevelColor(user.empowermentLevel)}>
                          {user.empowermentLevel.replace('-', ' ').toUpperCase()}
                        </Badge>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium">Impact Score</div>
                        <div className="text-2xl font-bold text-purple-600">{user.contributionScore}</div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-lg font-semibold text-blue-600">{user.networkStrength}</div>
                        <div className="text-xs text-gray-600">Network Strength</div>
                      </div>
                      <div>
                        <div className="text-lg font-semibold text-green-600">{user.safetyInfluence}</div>
                        <div className="text-xs text-gray-600">Safety Influence</div>
                      </div>
                      <div>
                        <div className="text-lg font-semibold text-purple-600">{user.communityImpact}</div>
                        <div className="text-xs text-gray-600">Community Impact</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Revolutionary Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          <Button className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white py-6 text-lg font-semibold rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200">
            <AlertTriangle className="h-6 w-6 mr-3" />
            Report Threat
          </Button>
          
          <Button className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-6 text-lg font-semibold rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200">
            <Heart className="h-6 w-6 mr-3" />
            Add Good Guy
          </Button>
          
          <Button className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white py-6 text-lg font-semibold rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200">
            <Network className="h-6 w-6 mr-3" />
            Strengthen Mesh
          </Button>
        </motion.div>

        {/* Girls Up Preset Panel */}
        <div className="mt-8">
          <GirlsUpPresetPanel className="border-purple-200 shadow-lg bg-gradient-to-r from-purple-50 to-pink-50" />
        </div>
      </div>
    </div>
  );
};

export default GirlsUpSafety;