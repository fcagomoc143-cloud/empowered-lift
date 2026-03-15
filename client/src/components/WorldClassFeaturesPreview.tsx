import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Brain, Shield, Heart, Sparkles, MapPin, Clock, Zap, 
  TrendingUp, Star, Activity, AlertTriangle, CheckCircle,
  MessageSquare, Target, Award, BarChart3, Thermometer,
  Moon, Sun, Calendar, Phone, Camera, Mic
} from "lucide-react";
import { motion } from "framer-motion";

interface WorldClassFeaturesPreviewProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

const WorldClassFeaturesPreview: React.FC<WorldClassFeaturesPreviewProps> = ({ 
  isOpen, 
  onClose, 
  onConfirm 
}) => {
  const [activeFeature, setActiveFeature] = useState("comfort");

  if (!isOpen) return null;

  const features = {
    comfort: {
      title: "🧠 Real-Time Comfort Intelligence",
      subtitle: "AI that learns your body and predicts your needs",
      icon: Brain,
      color: "from-blue-500 to-purple-600",
      features: [
        {
          name: "Predictive Comfort Algorithm",
          description: "AI learns your daily patterns - knows you need extra support on gym days, lighter lift during meetings",
          wow: "Automatically adjusts before you even realize you need it"
        },
        {
          name: "Mood-Based Support Optimization", 
          description: "Detects stress levels through biometrics and adjusts lift for psychological comfort",
          wow: "Your bra becomes your emotional support system"
        },
        {
          name: "Activity Recognition Engine",
          description: "Instantly detects if you're walking, running, sitting, presenting and adapts in real-time",
          wow: "Never manually adjust again - it just knows"
        },
        {
          name: "Fabric Intelligence System",
          description: "Monitors fabric wear, temperature, moisture and suggests optimal care routines",
          wow: "Your bra stays perfect longer than any bra you've ever owned"
        }
      ]
    },
    safety: {
      title: "🛡️ Safety Prediction System", 
      subtitle: "Location-based risk assessment that keeps you protected",
      icon: Shield,
      color: "from-red-500 to-pink-600",
      features: [
        {
          name: "Neighborhood Safety AI",
          description: "Real-time analysis of crime data, lighting, foot traffic to assess safety levels",
          wow: "Get safety scores for any location before you arrive"
        },
        {
          name: "Stealth Emergency Protocol",
          description: "Hidden panic triggers in bra sensors - squeeze specific areas to send silent alerts",
          wow: "Emergency help without anyone knowing you called for it"
        },
        {
          name: "Predictive Route Optimization",
          description: "AI suggests safest routes based on time of day, weather, recent incidents",
          wow: "Always takes you the safest way, automatically"
        },
        {
          name: "Trusted Network Monitoring",
          description: "Automatically shares location with trusted contacts during risky situations",
          wow: "Your safety network activates intelligently without manual check-ins"
        }
      ]
    },
    health: {
      title: "💗 Health Monitoring Dashboard",
      subtitle: "Comprehensive wellness tracking from your smart bra",
      icon: Heart,
      color: "from-green-500 to-teal-600", 
      features: [
        {
          name: "Breast Health Intelligence",
          description: "Continuous monitoring for changes in tissue, temperature, symmetry with AI analysis",
          wow: "Early detection capabilities that could save your life"
        },
        {
          name: "Posture Perfection Engine",
          description: "Real-time posture correction with gentle haptic feedback and progress tracking",
          wow: "Perfect posture becomes automatic, confidence soars"
        },
        {
          name: "Hormonal Cycle Sync",
          description: "Adapts support levels based on menstrual cycle, predicts comfort needs",
          wow: "Your bra knows your body better than you do"
        },
        {
          name: "Sleep Quality Optimization",
          description: "Monitors sleep positions, breathing patterns, recommends optimal nighttime support",
          wow: "Better sleep quality from the bra you thought was just for daytime"
        }
      ]
    },
    confidence: {
      title: "✨ Confidence Coaching",
      subtitle: "Personalized empowerment features that build unshakeable confidence",
      icon: Sparkles,
      color: "from-yellow-500 to-orange-600",
      features: [
        {
          name: "Daily Affirmation Intelligence",
          description: "AI-generated personalized affirmations based on your goals, mood, and achievements",
          wow: "Motivational messages that feel like they were written just for you"
        },
        {
          name: "Confidence Metrics Dashboard",
          description: "Tracks posture, voice tone, stride confidence, social interactions",
          wow: "See your confidence grow with actual data and celebrate wins"
        },
        {
          name: "Power Pose Recognition",
          description: "Detects when you're in confident positions and reinforces with positive feedback",
          wow: "Your bra becomes your personal confidence coach"
        },
        {
          name: "Achievement Celebration System",
          description: "Recognizes and celebrates personal victories, big and small, throughout your day",
          wow: "Every success is acknowledged and reinforced automatically"
        }
      ]
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div 
        className="bg-white rounded-3xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white p-8">
          <h2 className="text-4xl font-bold mb-2">🌟 World-Class Features That Will WOW Women 🌟</h2>
          <p className="text-xl opacity-90">Revolutionary features that address real women's daily concerns</p>
        </div>

        {/* Feature Selection */}
        <div className="p-6">
          <Tabs value={activeFeature} onValueChange={setActiveFeature}>
            <TabsList className="grid w-full grid-cols-4 mb-6">
              <TabsTrigger value="comfort" className="flex items-center gap-2">
                <Brain className="w-4 h-4" />
                Comfort AI
              </TabsTrigger>
              <TabsTrigger value="safety" className="flex items-center gap-2">
                <Shield className="w-4 h-4" />
                Safety System
              </TabsTrigger>
              <TabsTrigger value="health" className="flex items-center gap-2">
                <Heart className="w-4 h-4" />
                Health Dashboard
              </TabsTrigger>
              <TabsTrigger value="confidence" className="flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Confidence Coach
              </TabsTrigger>
            </TabsList>

            {Object.entries(features).map(([key, feature]) => (
              <TabsContent key={key} value={key}>
                <Card className="mb-6">
                  <CardHeader>
                    <div className={`bg-gradient-to-r ${feature.color} text-white p-6 rounded-lg`}>
                      <CardTitle className="text-3xl flex items-center gap-3">
                        <feature.icon className="w-8 h-8" />
                        {feature.title}
                      </CardTitle>
                      <p className="text-xl opacity-90 mt-2">{feature.subtitle}</p>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {feature.features.map((item, index) => (
                      <motion.div 
                        key={index}
                        className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <div className="flex items-start gap-4">
                          <div className="bg-gradient-to-r from-purple-100 to-pink-100 p-3 rounded-full">
                            <Star className="w-6 h-6 text-purple-600" />
                          </div>
                          <div className="flex-1">
                            <h4 className="text-xl font-semibold text-gray-800 mb-2">{item.name}</h4>
                            <p className="text-gray-600 mb-3">{item.description}</p>
                            <Badge variant="secondary" className="bg-gradient-to-r from-yellow-100 to-orange-100 text-orange-800 border-orange-200">
                              💫 WOW Factor: {item.wow}
                            </Badge>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>

          {/* Page Placement Recommendation */}
          <Card className="mb-6 bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-purple-200">
            <CardHeader>
              <CardTitle className="text-2xl text-purple-800">📍 Recommended Page Placement</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h4 className="font-semibold text-lg text-purple-700">🏠 Home Page Integration</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      Real-time comfort status widget
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      Live safety assessment indicator
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      Daily confidence score display
                    </li>
                  </ul>
                </div>
                <div className="space-y-3">
                  <h4 className="font-semibold text-lg text-purple-700">📊 Dedicated Feature Pages</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      "/comfort-intelligence" - Full AI dashboard
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      "/safety-command" - Complete safety center
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      "/confidence-coaching" - Empowerment hub
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-4 justify-end">
            <Button variant="outline" onClick={onClose} className="px-8 py-3">
              Need to Think About It
            </Button>
            <Button 
              onClick={onConfirm}
              className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
            >
              🚀 YES! Build All Four Features!
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default WorldClassFeaturesPreview;