import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Brain, Zap, Activity, TrendingUp, Clock, Star, 
  Heart, Thermometer, Droplets, Settings, Target,
  AlertTriangle, CheckCircle, Sparkles, BarChart3
} from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

const ComfortIntelligence: React.FC = () => {
  const { toast } = useToast();
  const [comfortScore, setComfortScore] = useState(94);
  const [predictedNeeds, setPredictedNeeds] = useState([
    { time: "2:00 PM", activity: "Meeting", adjustment: "Reduce lift 10%", confidence: 92 },
    { time: "4:30 PM", activity: "Gym Session", adjustment: "Increase support 25%", confidence: 98 },
    { time: "7:00 PM", activity: "Dinner Date", adjustment: "Optimize for confidence", confidence: 95 }
  ]);
  
  const [currentMood, setCurrentMood] = useState({ 
    level: "Confident", 
    biometric: "Heart rate steady, breathing calm",
    recommendation: "Current support level optimal for confidence boost"
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-6">
      {/* Header */}
      <motion.div 
        className="text-center mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-5xl font-bold text-white mb-4 flex items-center justify-center gap-3">
          <Brain className="w-12 h-12 text-purple-400" />
          🧠 Comfort Intelligence Center
        </h1>
        <p className="text-xl text-white/80">AI that learns your body and predicts your comfort needs before you do</p>
      </motion.div>

      <div className="max-w-7xl mx-auto space-y-8">
        {/* Live Comfort Dashboard */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="bg-white/10 backdrop-blur-xl border-white/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-400" />
                Comfort Score
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-green-400 mb-2">{comfortScore}%</div>
              <Progress value={comfortScore} className="h-3 mb-2" />
              <p className="text-white/70 text-sm">Exceptional comfort level detected</p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-xl border-white/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-white flex items-center gap-2">
                <Activity className="w-5 h-5 text-blue-400" />
                Current Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-400 mb-2">Office Work</div>
              <Badge className="bg-blue-500/20 text-blue-300 border-blue-400/50">
                Detected via movement patterns
              </Badge>
              <p className="text-white/70 text-sm mt-2">Support optimized for desk work</p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-xl border-white/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-white flex items-center gap-2">
                <Heart className="w-5 h-5 text-pink-400" />
                Mood Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-pink-400 mb-2">{currentMood.level}</div>
              <p className="text-white/70 text-xs mb-2">{currentMood.biometric}</p>
              <Badge className="bg-pink-500/20 text-pink-300 border-pink-400/50">
                Support level: Optimal
              </Badge>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-xl border-white/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-yellow-400" />
                AI Predictions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-400 mb-2">3 Ready</div>
              <p className="text-white/70 text-sm">Next adjustments predicted for today</p>
              <Button 
                size="sm" 
                className="mt-2 bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-300 border-yellow-400/50"
                onClick={() => toast({ title: "🔮 Predictions", description: "Your AI has prepared 3 comfort optimizations for today!" })}
              >
                View Predictions
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Main Intelligence Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Tabs defaultValue="predictions" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 bg-white/10 backdrop-blur-xl">
              <TabsTrigger value="predictions" className="text-white data-[state=active]:bg-purple-500/30">
                🔮 Predictions
              </TabsTrigger>
              <TabsTrigger value="learning" className="text-white data-[state=active]:bg-blue-500/30">
                🎯 Learning
              </TabsTrigger>
              <TabsTrigger value="mood" className="text-white data-[state=active]:bg-pink-500/30">
                💝 Mood Sync
              </TabsTrigger>
              <TabsTrigger value="fabric" className="text-white data-[state=active]:bg-green-500/30">
                🧵 Fabric Care
              </TabsTrigger>
            </TabsList>

            {/* Enhanced Neurological Comfort Mapping */}
            <TabsContent value="predictions">
              <Card className="bg-white/10 backdrop-blur-xl border-white/20">
                <CardHeader>
                  <CardTitle className="text-white text-2xl flex items-center gap-3">
                    <Brain className="w-8 h-8 text-purple-400" />
                    Neurological Comfort Mapping Engine
                  </CardTitle>
                  <p className="text-white/70">Advanced biometric fusion with micro-expression analysis and stress hormone detection</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* ✅ ENHANCED: Micro-Expression Analysis */}
                  <motion.div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl p-6 border border-blue-400/30">
                    <h4 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                      <span className="text-2xl">👁️</span> Micro-Expression Analysis Engine
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-white/5 rounded-lg p-4">
                        <div className="text-blue-300 font-medium mb-2">Facial Stress Detection</div>
                        <div className="flex items-center gap-2 mb-2">
                          <Progress value={23} className="flex-1 h-2" />
                          <span className="text-green-300 text-sm">Low Stress</span>
                        </div>
                        <div className="text-blue-200 text-xs">Eyebrow tension: Minimal • Jaw clench: None detected</div>
                      </div>
                      <div className="bg-white/5 rounded-lg p-4">
                        <div className="text-purple-300 font-medium mb-2">Comfort Prediction</div>
                        <div className="text-white/70 text-sm">Based on facial analysis: Reduce lift 5% in 20 minutes</div>
                        <Badge className="mt-2 bg-green-500/20 text-green-300">Auto-Applied</Badge>
                      </div>
                    </div>
                  </motion.div>

                  {/* ✅ ENHANCED: Stress Hormone Detection */}
                  <motion.div className="bg-gradient-to-r from-green-500/20 to-teal-500/20 rounded-xl p-6 border border-green-400/30">
                    <h4 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                      <span className="text-2xl">🧪</span> Stress Hormone Detection
                    </h4>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="bg-white/5 rounded-lg p-4 text-center">
                        <div className="text-2xl font-bold text-green-400">0.8 ng/mL</div>
                        <div className="text-green-200 text-sm">Cortisol Level</div>
                        <Badge className="mt-1 bg-green-500/20 text-green-300 text-xs">Optimal</Badge>
                      </div>
                      <div className="bg-white/5 rounded-lg p-4 text-center">
                        <div className="text-2xl font-bold text-blue-400">12 pg/mL</div>
                        <div className="text-blue-200 text-sm">Adrenaline</div>
                        <Badge className="mt-1 bg-blue-500/20 text-blue-300 text-xs">Normal</Badge>
                      </div>
                      <div className="bg-white/5 rounded-lg p-4 text-center">
                        <div className="text-2xl font-bold text-purple-400">45 ng/mL</div>
                        <div className="text-purple-200 text-sm">Serotonin</div>
                        <Badge className="mt-1 bg-purple-500/20 text-purple-300 text-xs">Happy</Badge>
                      </div>
                    </div>
                    <div className="mt-4 p-3 bg-green-500/10 rounded-lg">
                      <div className="text-white font-medium">🎯 Hormone-Based Adjustment</div>
                      <div className="text-green-200 text-sm">Low stress detected - maintaining current comfort settings</div>
                    </div>
                  </motion.div>

                  {/* ✅ ENHANCED: Sleep Position Learning */}
                  <motion.div className="bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-xl p-6 border border-indigo-400/30">
                    <h4 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                      <span className="text-2xl">😴</span> Sleep Position Learning Engine
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div className="bg-white/5 rounded-lg p-4">
                          <div className="text-indigo-300 font-medium mb-2">Last Night Analysis</div>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-white/70">Left Side (Optimal)</span>
                              <span className="text-green-300">4h 20m</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-white/70">Back Position</span>
                              <span className="text-blue-300">2h 15m</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-white/70">Right Side</span>
                              <span className="text-yellow-300">1h 07m</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="bg-white/5 rounded-lg p-4">
                        <div className="text-purple-300 font-medium mb-2">Smart Night Mode</div>
                        <div className="text-white/70 text-sm mb-3">Auto-adjusts support based on sleep position and REM cycles</div>
                        <div className="space-y-2 text-xs">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                            <span className="text-green-200">Deep Sleep: Minimal support</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                            <span className="text-blue-200">REM Sleep: Gentle positioning</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                            <span className="text-purple-200">Wake prep: Gradual adjustment</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* ✅ ENHANCED: Weather Predictive Comfort */}
                  <motion.div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-xl p-6 border border-yellow-400/30">
                    <h4 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                      <span className="text-2xl">🌤️</span> Weather Predictive Comfort
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-white/5 rounded-lg p-4">
                        <div className="text-yellow-300 font-medium mb-2">Current Conditions</div>
                        <div className="text-2xl font-bold text-white mb-1">72°F</div>
                        <div className="text-yellow-200 text-sm">45% Humidity</div>
                        <div className="text-yellow-200 text-sm">29.92" Pressure</div>
                      </div>
                      <div className="bg-white/5 rounded-lg p-4">
                        <div className="text-orange-300 font-medium mb-2">Forecast Impact</div>
                        <div className="text-white/70 text-sm mb-2">Storm approaching in 2 hours</div>
                        <div className="text-orange-200 text-xs">Pressure drop may cause discomfort</div>
                      </div>
                      <div className="bg-white/5 rounded-lg p-4">
                        <div className="text-green-300 font-medium mb-2">Auto-Adjustment</div>
                        <div className="text-white/70 text-sm mb-2">Pre-compensating for pressure change</div>
                        <Badge className="bg-green-500/20 text-green-300 text-xs">Applied +3% Support</Badge>
                      </div>
                    </div>
                  </motion.div>

                  {/* ✅ ENHANCED: Social Situation Adaptation */}
                  <motion.div className="bg-gradient-to-r from-pink-500/20 to-red-500/20 rounded-xl p-6 border border-pink-400/30">
                    <h4 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                      <span className="text-2xl">👥</span> Social Situation Adaptation
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-white/5 rounded-lg p-4">
                        <div className="text-pink-300 font-medium mb-3">Calendar Integration</div>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between p-2 bg-blue-500/10 rounded">
                            <span className="text-white text-sm">2:00 PM - Team Meeting</span>
                            <Badge className="bg-blue-500/20 text-blue-300 text-xs">Professional Mode</Badge>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-pink-500/10 rounded">
                            <span className="text-white text-sm">7:30 PM - Dinner Date</span>
                            <Badge className="bg-pink-500/20 text-pink-300 text-xs">Confidence Mode</Badge>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-green-500/10 rounded">
                            <span className="text-white text-sm">6:00 AM - Gym Session</span>
                            <Badge className="bg-green-500/20 text-green-300 text-xs">Sport Mode</Badge>
                          </div>
                        </div>
                      </div>
                      <div className="bg-white/5 rounded-lg p-4">
                        <div className="text-red-300 font-medium mb-3">Smart Mode Selection</div>
                        <div className="space-y-2 text-sm">
                          <div className="text-white/70">🤖 AI analyzes your calendar and automatically switches between:</div>
                          <div className="space-y-1 ml-4">
                            <div className="text-blue-200">• Professional: Subtle support for authority</div>
                            <div className="text-pink-200">• Date: Enhanced confidence and allure</div>
                            <div className="text-green-200">• Workout: Maximum support and stability</div>
                            <div className="text-purple-200">• Relaxation: Gentle comfort mode</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {predictedNeeds.map((prediction, index) => (
                    <motion.div 
                      key={index}
                      className="bg-white/5 rounded-xl p-6 border border-white/10"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <Clock className="w-6 h-6 text-purple-400" />
                          <div>
                            <div className="text-lg font-semibold text-white">{prediction.time}</div>
                            <div className="text-purple-300">{prediction.activity}</div>
                          </div>
                        </div>
                        <Badge className="bg-purple-500/20 text-purple-300 border-purple-400/50">
                          {prediction.confidence}% Confident
                        </Badge>
                      </div>
                      <div className="bg-purple-500/10 rounded-lg p-4">
                        <div className="text-white font-medium mb-2">Neurological Prediction:</div>
                        <div className="text-purple-200">{prediction.adjustment}</div>
                      </div>
                      <Button 
                        className="mt-4 bg-purple-600 hover:bg-purple-700"
                        onClick={() => {
                          toast({
                            title: "🧠 Neural Prediction Applied!",
                            description: `Advanced biometric analysis applied: ${prediction.adjustment.toLowerCase()}`,
                          });
                        }}
                      >
                        Apply Neural Enhancement
                      </Button>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Activity Recognition Learning */}
            <TabsContent value="learning">
              <Card className="bg-white/10 backdrop-blur-xl border-white/20">
                <CardHeader>
                  <CardTitle className="text-white text-2xl flex items-center gap-3">
                    <Target className="w-8 h-8 text-blue-400" />
                    Activity Recognition Engine
                  </CardTitle>
                  <p className="text-white/70">Real-time detection and learning from your movement patterns</p>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="text-xl font-semibold text-white">Activities Learned</h4>
                      {[
                        { activity: "Desk Work", accuracy: 98, sessions: 127 },
                        { activity: "Walking", accuracy: 95, sessions: 89 },
                        { activity: "Exercise", accuracy: 99, sessions: 34 },
                        { activity: "Presentations", accuracy: 92, sessions: 12 },
                        { activity: "Relaxing", accuracy: 88, sessions: 67 }
                      ].map((item, index) => (
                        <div key={index} className="bg-white/5 rounded-lg p-4">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-white font-medium">{item.activity}</span>
                            <Badge className="bg-blue-500/20 text-blue-300">{item.accuracy}% Accurate</Badge>
                          </div>
                          <div className="text-blue-200 text-sm">{item.sessions} learning sessions completed</div>
                          <Progress value={item.accuracy} className="h-2 mt-2" />
                        </div>
                      ))}
                    </div>
                    
                    <div className="space-y-4">
                      <h4 className="text-xl font-semibold text-white">Live Learning Status</h4>
                      <div className="bg-blue-500/10 rounded-xl p-6 border border-blue-400/30">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-4 h-4 bg-green-400 rounded-full animate-pulse"></div>
                          <span className="text-white font-medium">Currently Learning</span>
                        </div>
                        <p className="text-blue-200 mb-4">Your AI is analyzing your current posture and movement patterns to optimize future comfort predictions.</p>
                        <div className="text-2xl font-bold text-green-400">+ 2.3% Improvement Today</div>
                        <p className="text-green-200 text-sm">Comfort prediction accuracy increased</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Mood-Based Support */}
            <TabsContent value="mood">
              <Card className="bg-white/10 backdrop-blur-xl border-white/20">
                <CardHeader>
                  <CardTitle className="text-white text-2xl flex items-center gap-3">
                    <Heart className="w-8 h-8 text-pink-400" />
                    Mood-Based Support Optimization
                  </CardTitle>
                  <p className="text-white/70">Your bra becomes your emotional support system</p>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-6">
                      <div className="bg-pink-500/10 rounded-xl p-6 border border-pink-400/30">
                        <h4 className="text-xl font-semibold text-white mb-4">Current Emotional State</h4>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <span className="text-pink-200">Stress Level</span>
                            <div className="flex items-center gap-2">
                              <Progress value={25} className="w-24 h-2" />
                              <span className="text-green-300">Low</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-pink-200">Confidence</span>
                            <div className="flex items-center gap-2">
                              <Progress value={94} className="w-24 h-2" />
                              <span className="text-green-300">High</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-pink-200">Energy Level</span>
                            <div className="flex items-center gap-2">
                              <Progress value={78} className="w-24 h-2" />
                              <span className="text-yellow-300">Good</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-white/5 rounded-xl p-6">
                        <h4 className="text-xl font-semibold text-white mb-4">Mood-Comfort Sync</h4>
                        <p className="text-white/70 mb-4">Based on your biometric data, your bra has automatically:</p>
                        <div className="space-y-3">
                          <div className="flex items-center gap-3">
                            <CheckCircle className="w-5 h-5 text-green-400" />
                            <span className="text-white">Increased lift 8% for confidence boost</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <CheckCircle className="w-5 h-5 text-green-400" />
                            <span className="text-white">Activated gentle pulse pattern for stress relief</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <CheckCircle className="w-5 h-5 text-green-400" />
                            <span className="text-white">Optimized temperature regulation</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="bg-gradient-to-b from-pink-500/20 to-purple-500/20 rounded-xl p-6 border border-pink-400/30">
                        <h4 className="text-lg font-semibold text-white mb-4">Emotional Support Features</h4>
                        <div className="space-y-3">
                          <Button className="w-full bg-pink-600 hover:bg-pink-700" size="sm">
                            💪 Confidence Boost Mode
                          </Button>
                          <Button className="w-full bg-blue-600 hover:bg-blue-700" size="sm">
                            😌 Stress Relief Mode
                          </Button>
                          <Button className="w-full bg-green-600 hover:bg-green-700" size="sm">
                            ⚡ Energy Enhancement
                          </Button>
                          <Button className="w-full bg-purple-600 hover:bg-purple-700" size="sm">
                            🧘 Meditation Support
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Fabric Intelligence */}
            <TabsContent value="fabric">
              <Card className="bg-white/10 backdrop-blur-xl border-white/20">
                <CardHeader>
                  <CardTitle className="text-white text-2xl flex items-center gap-3">
                    <Settings className="w-8 h-8 text-green-400" />
                    Fabric Intelligence System
                  </CardTitle>
                  <p className="text-white/70">Your bra stays perfect longer than any bra you've ever owned</p>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-6">
                      <div className="bg-green-500/10 rounded-xl p-6 border border-green-400/30">
                        <h4 className="text-xl font-semibold text-white mb-4">Real-Time Fabric Status</h4>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <span className="text-green-200">Fabric Integrity</span>
                            <Badge className="bg-green-500/20 text-green-300">98% Perfect</Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-green-200">Temperature</span>
                            <span className="text-white">98.6°F (Optimal)</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-green-200">Moisture Level</span>
                            <span className="text-white">12% (Comfortable)</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-green-200">Wear Cycle</span>
                            <span className="text-white">Day 3 of 7</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-white/5 rounded-xl p-6">
                        <h4 className="text-xl font-semibold text-white mb-4">Care Recommendations</h4>
                        <div className="space-y-3">
                          <div className="flex items-start gap-3">
                            <Thermometer className="w-5 h-5 text-blue-400 mt-1" />
                            <div>
                              <div className="text-white font-medium">Optimal Washing</div>
                              <div className="text-blue-200 text-sm">Cold water, gentle cycle recommended in 4 days</div>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <Droplets className="w-5 h-5 text-cyan-400 mt-1" />
                            <div>
                              <div className="text-white font-medium">Moisture Management</div>
                              <div className="text-cyan-200 text-sm">Fabric breathing perfectly, no action needed</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-6">
                      <div className="bg-gradient-to-b from-green-500/20 to-teal-500/20 rounded-xl p-6 border border-green-400/30">
                        <h4 className="text-lg font-semibold text-white mb-4">Longevity Predictions</h4>
                        <div className="text-center mb-4">
                          <div className="text-4xl font-bold text-green-400">4.2 Years</div>
                          <div className="text-green-200">Predicted Lifespan</div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-white/70">Current Health</span>
                            <span className="text-green-300">Excellent</span>
                          </div>
                          <Progress value={98} className="h-2" />
                          <div className="text-xs text-white/60">Based on usage patterns and care</div>
                        </div>
                      </div>
                      
                      <div className="bg-white/5 rounded-xl p-6">
                        <h4 className="text-lg font-semibold text-white mb-4">Smart Care Actions</h4>
                        <div className="space-y-2">
                          <Button className="w-full bg-green-600 hover:bg-green-700" size="sm">
                            🔄 Schedule Auto-Care Reminder
                          </Button>
                          <Button className="w-full bg-blue-600 hover:bg-blue-700" size="sm">
                            📊 View Detailed Fabric Report
                          </Button>
                          <Button className="w-full bg-purple-600 hover:bg-purple-700" size="sm">
                            ⚙️ Optimize Care Settings
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
};

export default ComfortIntelligence;