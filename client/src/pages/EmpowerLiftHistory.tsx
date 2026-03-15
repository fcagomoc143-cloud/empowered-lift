import { FC } from "react";
import { motion } from "framer-motion";
import { useVisualPreferences } from "@/components/VisualPreferenceProvider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Calendar, Clock, Lightbulb, Cog, Sparkles, Target, 
  TrendingUp, Award, Users, Zap, Heart, Brain, Shield,
  ArrowRight, CheckCircle, Star, Rocket, Book
} from "lucide-react";
import NavBar from "@/components/NavBar";

const EmpowerLiftHistory: FC = () => {
  const { preferences } = useVisualPreferences();

  // Age-adaptive background colors
  const getAdaptiveBackground = () => {
    switch (preferences.mode) {
      case 'vibrant':
        return 'bg-gradient-to-br from-purple-600 via-pink-500 to-blue-500';
      case 'elegant':
        return 'bg-gradient-to-br from-purple-500 via-pink-400 to-blue-400';
      case 'classic':
        return 'bg-gradient-to-br from-purple-400 via-pink-300 to-blue-300';
      case 'comfort':
        return 'bg-gradient-to-br from-purple-300 via-pink-200 to-blue-200';
      default:
        return 'bg-gradient-to-br from-purple-500 via-pink-400 to-blue-400';
    }
  };

  const getAdaptiveCardColors = () => {
    switch (preferences.mode) {
      case 'vibrant':
        return { bg: 'from-white/20 to-white/10', border: 'border-white/30', text: 'text-white' };
      case 'elegant':
        return { bg: 'from-white/15 to-white/5', border: 'border-white/25', text: 'text-white' };
      case 'classic':
        return { bg: 'from-white/10 to-white/5', border: 'border-white/20', text: 'text-white/90' };
      case 'comfort':
        return { bg: 'from-white/15 to-white/10', border: 'border-white/25', text: 'text-white/95' };
      default:
        return { bg: 'from-white/15 to-white/5', border: 'border-white/25', text: 'text-white' };
    }
  };

  const adaptiveColors = getAdaptiveCardColors();

  const timelineEvents = [
    {
      date: "May 19, 2025 - 03:58 PM MDT",
      phase: "Initial Concept",
      icon: Lightbulb,
      title: "The Revolutionary Idea is Born",
      description: "The concept emerges from a simple but powerful need: 'make it so that the weight of the breast look lifted and aren't carried by the frame of the body.' The magnetic repulsion technology idea takes shape.",
      details: [
        "Cross-sectional view designed using opposing magnetic sheets",
        "Calculated magnetic force: 11.94 N to lift DD-cup breast (6.18 N)",
        "Net lift achieved: 5.76 N - proving the concept works",
        "Inspired by magnetic levitation (maglev) technology"
      ],
      color: "from-yellow-500 to-orange-500"
    },
    {
      date: "May 19, 2025 - Later",
      phase: "Deep Research",
      icon: Brain,
      title: "Feasibility & Innovation Research",
      description: "Deep dive into magnetic levitation technology for wearables, confirming the revolutionary potential and selecting Electropermanent Magnets (EPMs).",
      details: [
        "Maglev technology research validates approach",
        "Kewi Bra (2013) provides historical precedent",
        "EPMs selected for energy efficiency",
        "Power only needed to change states, not maintain them"
      ],
      color: "from-blue-500 to-purple-500"
    },
    {
      date: "May 19, 2025 - Evolution",
      phase: "Personalization",
      icon: Users,
      title: "Independent Breast Adjustment Innovation",
      description: "Revolutionary breakthrough: each breast can be adjusted separately for perfect symmetry, supporting prosthetic needs and individual differences.",
      details: [
        "Multiple EPMs per cup for stepped lift levels",
        "0%, 50%, 100% adjustment capability",
        "Prosthetic support integration",
        "Perfect symmetry for uneven breasts"
      ],
      color: "from-pink-500 to-rose-500"
    },
    {
      date: "May 19, 2025 - Smart Integration",
      phase: "AI & App Control",
      icon: Zap,
      title: "Smart Technology Integration",
      description: "Advanced app control with AI-driven modes transforms the bra into an intelligent garment that adapts to your life.",
      details: [
        "Bluetooth Low Energy (BLE) connectivity",
        "AI modes: Walking, Running, Bending Over",
        "Accelerometers and gyroscopes for activity detection",
        "Dynamic lift adjustments (+25% when bending over)"
      ],
      color: "from-cyan-500 to-blue-500"
    },
    {
      date: "May 19, 2025 - Comfort Revolution",
      phase: "Cooling Technology",
      icon: Heart,
      title: "Breakthrough Comfort Solutions",
      description: "Revolutionary cooling technology eliminates under-breast sweating - solving one of women's biggest bra complaints.",
      details: [
        "Moisture-wicking fabric (85% polyester, 15% spandex)",
        "Ventilation channels promote airflow", 
        "Phase-change materials (PCMs) regulate temperature",
        "Soft silk texture for luxury feel"
      ],
      color: "from-green-500 to-teal-500"
    },
    {
      date: "May 19-27, 2025",
      phase: "Design Evolution",
      icon: Sparkles,
      title: "Aesthetic & Design Refinement",
      description: "From initial concept to modern minimalist luxury - removing biases and creating a design that appeals to all women.",
      details: [
        "Floral pattern bias identified and removed",
        "Modern pastel shades: blush pink, muted teal",
        "Subtle geometric patterns replace dated designs",
        "Seamless construction for all-day comfort"
      ],
      color: "from-purple-500 to-pink-500"
    },
    {
      date: "May 27, 2025 - 07:31 AM PDT",
      phase: "Market Validation",
      icon: Target,
      title: "Market Research & Validation",
      description: "Comprehensive market analysis reveals the massive opportunity: 65-70% of Canadian women aged 30+ need better support solutions.",
      details: [
        "65-70% of Canadian women 30+ have >B cup size",
        "Significant market for better support solutions",
        "Existing bras fail for larger cup sizes",
        "Prosthetic user needs largely unmet"
      ],
      color: "from-indigo-500 to-purple-500"
    },
    {
      date: "May 27, 2025 - Final Evolution",
      phase: "EmpowerLift Brand",
      icon: Award,
      title: "The EmpowerLift Brand is Born",
      description: "After evaluating 50 names, 'EmpowerLift' emerges as the perfect brand, scoring 25/30 for appeal, acceptance, and marketing potential.",
      details: [
        "50 potential names evaluated systematically",
        "EmpowerLift scored 25/30 points",
        "Reflects empowering lift technology",
        "Strong marketing and brand potential"
      ],
      color: "from-yellow-500 to-orange-500"
    }
  ];

  const keyFeatures = [
    {
      title: "Magnetic Repulsive Technology",
      description: "EPMs provide 0-12N adjustable lift per breast",
      calculation: "Reduces shoulder strain by up to 100% (6.35N to 0.06N)",
      icon: Zap
    },
    {
      title: "Independent Breast Control",
      description: "Each breast adjusts separately for perfect symmetry",
      calculation: "Multiple EPM levels: 0%, 50%, 100% lift",
      icon: Target
    },
    {
      title: "AI-Driven Smart Modes",
      description: "Automatic activity detection and adjustment",
      calculation: "Walking: 50% lift, Running: 100%, Bending: +25%",
      icon: Brain
    },
    {
      title: "Revolutionary Cooling",
      description: "Eliminates under-breast sweating completely",
      calculation: "Moisture-wicking + PCMs + ventilation channels",
      icon: Heart
    }
  ];

  return (
    <div className={`min-h-screen pb-24 ${getAdaptiveBackground()}`}>
      <NavBar onSettingsClick={() => console.log('Settings clicked')} />
      
      {/* Hero Section */}
      <motion.div
        className="relative pt-24 pb-16 px-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-6xl mx-auto text-center">
          <motion.h1 
            className={`text-5xl md:text-7xl font-bold mb-6 ${adaptiveColors.text}`}
            animate={{ 
              background: ['linear-gradient(45deg, #fff, #ffd700)', 'linear-gradient(45deg, #ffd700, #fff)', 'linear-gradient(45deg, #fff, #ffd700)']
            }}
            transition={{ duration: 3, repeat: Infinity }}
            style={{ backgroundClip: 'text', WebkitBackgroundClip: 'text', color: 'transparent' }}
          >
            The EmpowerLift Story
          </motion.h1>
          <motion.p 
            className={`text-xl md:text-2xl mb-8 ${adaptiveColors.text}/80`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            From Revolutionary Concept to Practical Innovation
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Badge variant="secondary" className="text-lg px-6 py-2 bg-white/20 text-white border-white/30">
              <Book className="w-5 h-5 mr-2" />
              Complete Development Journey: May 19-27, 2025
            </Badge>
          </motion.div>
        </div>
      </motion.div>

      {/* Timeline Section */}
      <div className="max-w-6xl mx-auto px-6 mb-16">
        <motion.h2 
          className={`text-4xl font-bold text-center mb-12 ${adaptiveColors.text}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          🚀 Revolutionary Development Timeline
        </motion.h2>

        <div className="space-y-8">
          {timelineEvents.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`flex ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'} items-center gap-8`}
            >
              {/* Timeline Node */}
              <div className="flex-shrink-0">
                <motion.div
                  className={`w-16 h-16 rounded-full bg-gradient-to-r ${event.color} flex items-center justify-center text-white shadow-lg`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <event.icon className="w-8 h-8" />
                </motion.div>
              </div>

              {/* Event Card */}
              <Card className={`flex-1 ${adaptiveColors.border} bg-gradient-to-r ${adaptiveColors.bg} backdrop-blur-xl shadow-xl`}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-xs bg-white/20 text-white border-white/30">
                      {event.phase}
                    </Badge>
                    <div className={`text-sm ${adaptiveColors.text}/60 flex items-center gap-1`}>
                      <Calendar className="w-4 h-4" />
                      {event.date}
                    </div>
                  </div>
                  <CardTitle className={`text-2xl ${adaptiveColors.text} flex items-center gap-3`}>
                    {event.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className={`${adaptiveColors.text}/80 mb-4 text-lg`}>
                    {event.description}
                  </p>
                  <div className="grid md:grid-cols-2 gap-3">
                    {event.details.map((detail, detailIndex) => (
                      <motion.div
                        key={detailIndex}
                        className="flex items-center gap-2 p-3 bg-white/10 rounded-lg"
                        whileHover={{ scale: 1.02 }}
                      >
                        <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                        <span className={`text-sm ${adaptiveColors.text}/90`}>{detail}</span>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Key Features Section */}
      <div className="max-w-6xl mx-auto px-6 mb-16">
        <motion.h2 
          className={`text-4xl font-bold text-center mb-12 ${adaptiveColors.text}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          💎 Revolutionary Features & Calculations
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {keyFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className={`${adaptiveColors.border} bg-gradient-to-r ${adaptiveColors.bg} backdrop-blur-xl shadow-xl h-full`}>
                <CardHeader>
                  <CardTitle className={`text-xl ${adaptiveColors.text} flex items-center gap-3`}>
                    <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full">
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className={`${adaptiveColors.text}/80`}>
                    {feature.description}
                  </p>
                  <div className="p-4 bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded-lg border border-white/20">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="w-4 h-4 text-green-400" />
                      <span className="text-green-300 font-semibold text-sm">Technical Achievement</span>
                    </div>
                    <p className={`text-sm ${adaptiveColors.text}/90 font-mono`}>
                      {feature.calculation}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Impact & Future Section */}
      <motion.div
        className="max-w-6xl mx-auto px-6 mb-16"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <Card className={`${adaptiveColors.border} bg-gradient-to-r ${adaptiveColors.bg} backdrop-blur-xl shadow-2xl`}>
          <CardHeader className="text-center">
            <CardTitle className={`text-3xl ${adaptiveColors.text} flex items-center justify-center gap-3`}>
              <Rocket className="w-8 h-8" />
              Revolutionary Impact & Market Opportunity
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <motion.div
                className="text-center p-6 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl border border-white/20"
                whileHover={{ scale: 1.05 }}
              >
                <div className={`text-4xl font-bold ${adaptiveColors.text} mb-2`}>65-70%</div>
                <div className={`${adaptiveColors.text}/80`}>Canadian women 30+ need better support</div>
              </motion.div>
              <motion.div
                className="text-center p-6 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-xl border border-white/20"
                whileHover={{ scale: 1.05 }}
              >
                <div className={`text-4xl font-bold ${adaptiveColors.text} mb-2`}>100%</div>
                <div className={`${adaptiveColors.text}/80`}>Shoulder strain reduction possible</div>
              </motion.div>
              <motion.div
                className="text-center p-6 bg-gradient-to-r from-green-500/20 to-teal-500/20 rounded-xl border border-white/20"
                whileHover={{ scale: 1.05 }}
              >
                <div className={`text-4xl font-bold ${adaptiveColors.text} mb-2`}>25/30</div>
                <div className={`${adaptiveColors.text}/80`}>EmpowerLift brand appeal score</div>
              </motion.div>
            </div>
            
            <div className="text-center">
              <p className={`text-lg ${adaptiveColors.text}/80 mb-6`}>
                From a simple request to "lift the breasts off the frame" to a comprehensive solution addressing 
                shoulder strain, comfort, symmetry, prosthetic support, and individual preferences - 
                EmpowerLift represents the future of women's undergarments.
              </p>
              <Badge variant="secondary" className="text-lg px-6 py-3 bg-gradient-to-r from-purple-500/30 to-pink-500/30 text-white border-white/30">
                <Star className="w-5 h-5 mr-2" />
                Revolutionary Innovation Achieved in 8 Days
              </Badge>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default EmpowerLiftHistory;