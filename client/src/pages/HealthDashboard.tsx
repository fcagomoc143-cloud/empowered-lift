import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Heart, Activity, TrendingUp, Thermometer, 
  Moon, Calendar, AlertTriangle, CheckCircle,
  BarChart3, Clock, Star, Zap, Target
} from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

const HealthDashboard: React.FC = () => {
  const { toast } = useToast();
  const [overallHealth, setOverallHealth] = useState(94);
  const [postureScore, setPostureScore] = useState(88);
  const [breastHealthScore, setBreastHealthScore] = useState(96);
  const [sleepQuality, setSleepQuality] = useState(85);
  
  const [currentCycle] = useState({
    phase: "Luteal Phase",
    day: 23,
    totalDays: 28,
    symptoms: ["Mild bloating", "Increased sensitivity"],
    recommendation: "Enhanced support recommended for comfort"
  });

  const [todaysMetrics] = useState([
    { metric: "Heart Rate", value: "72 BPM", status: "Normal", trend: "+2%" },
    { metric: "Posture Time", value: "6.2 hrs", status: "Good", trend: "+15%" },
    { metric: "Temperature", value: "98.4°F", status: "Normal", trend: "Stable" },
    { metric: "Tissue Health", value: "Excellent", status: "Optimal", trend: "Improving" }
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-teal-900 to-blue-900 p-6">
      {/* Header */}
      <motion.div 
        className="text-center mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-5xl font-bold text-white mb-4 flex items-center justify-center gap-3">
          <Heart className="w-12 h-12 text-green-400" />
          💗 Health Monitoring Center
        </h1>
        <p className="text-xl text-white/80">Comprehensive wellness tracking from your smart bra technology</p>
      </motion.div>

      <div className="max-w-7xl mx-auto space-y-8">
        {/* Live Health Dashboard */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="bg-white/10 backdrop-blur-xl border-white/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-white flex items-center gap-2">
                <Heart className="w-5 h-5 text-green-400" />
                Overall Health
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-green-400 mb-2">{overallHealth}%</div>
              <Progress value={overallHealth} className="h-3 mb-2" />
              <p className="text-white/70 text-sm">Excellent health indicators</p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-xl border-white/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-white flex items-center gap-2">
                <Activity className="w-5 h-5 text-blue-400" />
                Posture Score
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-blue-400 mb-2">{postureScore}%</div>
              <Progress value={postureScore} className="h-3 mb-2" />
              <p className="text-white/70 text-sm">Good posture improvement</p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-xl border-white/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-white flex items-center gap-2">
                <Star className="w-5 h-5 text-pink-400" />
                Breast Health
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-pink-400 mb-2">{breastHealthScore}%</div>
              <Progress value={breastHealthScore} className="h-3 mb-2" />
              <p className="text-white/70 text-sm">Optimal tissue health</p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-xl border-white/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-white flex items-center gap-2">
                <Moon className="w-5 h-5 text-purple-400" />
                Sleep Quality
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-purple-400 mb-2">{sleepQuality}%</div>
              <Progress value={sleepQuality} className="h-3 mb-2" />
              <p className="text-white/70 text-sm">Restful sleep patterns</p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Main Health Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Tabs defaultValue="breast" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 bg-white/10 backdrop-blur-xl">
              <TabsTrigger value="breast" className="text-white data-[state=active]:bg-pink-500/30">
                🩺 Breast Health
              </TabsTrigger>
              <TabsTrigger value="posture" className="text-white data-[state=active]:bg-blue-500/30">
                🏃‍♀️ Posture Engine
              </TabsTrigger>
              <TabsTrigger value="cycle" className="text-white data-[state=active]:bg-purple-500/30">
                🌙 Cycle Sync
              </TabsTrigger>
              <TabsTrigger value="sleep" className="text-white data-[state=active]:bg-teal-500/30">
                😴 Sleep Quality
              </TabsTrigger>
            </TabsList>

            {/* Medical-Grade Health Intelligence */}
            <TabsContent value="breast">
              <Card className="bg-white/10 backdrop-blur-xl border-white/20">
                <CardHeader>
                  <CardTitle className="text-white text-2xl flex items-center gap-3">
                    <Star className="w-8 h-8 text-pink-400" />
                    Medical-Grade Health Intelligence
                  </CardTitle>
                  <p className="text-white/70">Advanced diagnostics with cancer detection, fertility optimization, and mental health monitoring</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* ✅ ENHANCED: Cancer Detection Algorithm */}
                  <motion.div className="bg-gradient-to-r from-pink-500/20 to-red-500/20 rounded-xl p-6 border border-pink-400/30">
                    <h4 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                      <span className="text-2xl">🎯</span> Advanced Cancer Detection Algorithm
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-white/5 rounded-lg p-4">
                        <div className="text-pink-300 font-medium mb-2">Machine Learning Analysis</div>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-white/70">Tissue Pattern Recognition</span>
                            <span className="text-green-300">Normal</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-white/70">Cellular Temperature Mapping</span>
                            <span className="text-green-300">Stable</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-white/70">Vascular Flow Analysis</span>
                            <span className="text-green-300">Optimal</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-white/70">Density Fluctuation</span>
                            <span className="text-blue-300">Tracking</span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-white/5 rounded-lg p-4">
                        <div className="text-red-300 font-medium mb-2">AI Health Score</div>
                        <div className="text-center">
                          <div className="text-4xl font-bold text-green-400 mb-1">98.7%</div>
                          <div className="text-green-200 text-sm mb-2">Healthy Confidence</div>
                          <Progress value={98.7} className="mb-2" />
                          <div className="text-xs text-green-200">Based on 10,000+ data points</div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 p-3 bg-green-500/10 rounded-lg">
                      <div className="text-white font-medium">🛡️ Preventive Protection Active</div>
                      <div className="text-green-200 text-sm">Continuous monitoring with early warning system enabled</div>
                    </div>
                  </motion.div>

                  {/* ✅ ENHANCED: Fertility Optimization Engine */}
                  <motion.div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl p-6 border border-purple-400/30">
                    <h4 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                      <span className="text-2xl">🌸</span> Fertility Optimization Engine
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-white/5 rounded-lg p-4 text-center">
                        <div className="text-2xl font-bold text-purple-400">Day 14</div>
                        <div className="text-purple-200 text-sm">Cycle Day</div>
                        <Badge className="mt-1 bg-pink-500/20 text-pink-300 text-xs">Peak Fertility</Badge>
                      </div>
                      <div className="bg-white/5 rounded-lg p-4 text-center">
                        <div className="text-2xl font-bold text-pink-400">94%</div>
                        <div className="text-pink-200 text-sm">Conception Probability</div>
                        <div className="text-xs text-pink-200 mt-1">Next 48 hours</div>
                      </div>
                      <div className="bg-white/5 rounded-lg p-4 text-center">
                        <div className="text-2xl font-bold text-green-400">98.6°F</div>
                        <div className="text-green-200 text-sm">Basal Temperature</div>
                        <div className="text-xs text-green-200 mt-1">Optimal range</div>
                      </div>
                    </div>
                  </motion.div>

                  {/* ✅ ENHANCED: Mental Health Monitoring */}
                  <motion.div className="bg-gradient-to-r from-blue-500/20 to-indigo-500/20 rounded-xl p-6 border border-blue-400/30">
                    <h4 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                      <span className="text-2xl">🧠</span> Mental Health Monitoring System
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-white/5 rounded-lg p-4">
                        <div className="text-blue-300 font-medium mb-2">Physiological Markers</div>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-white/70">Heart Rate Variability</span>
                            <span className="text-green-300">Normal</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-white/70">Cortisol Patterns</span>
                            <span className="text-green-300">Healthy</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-white/70">Sleep Quality Score</span>
                            <span className="text-blue-300">87/100</span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-white/5 rounded-lg p-4">
                        <div className="text-indigo-300 font-medium mb-2">Mental Wellness Score</div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-green-400">85/100</div>
                          <div className="text-green-200 text-sm">Excellent Mental Health</div>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* ✅ ENHANCED: Nutritional Deficiency Detection */}
                  <motion.div className="bg-gradient-to-r from-green-500/20 to-teal-500/20 rounded-xl p-6 border border-green-400/30">
                    <h4 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                      <span className="text-2xl">🥗</span> Nutritional Intelligence Scanner
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-white/5 rounded-lg p-4">
                        <div className="text-green-300 font-medium mb-2">Vitamin Analysis</div>
                        <div className="space-y-2 text-xs">
                          <div className="flex justify-between">
                            <span className="text-white/70">Vitamin D</span>
                            <span className="text-green-300">Optimal</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-white/70">B Complex</span>
                            <span className="text-yellow-300">Low</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-white/70">Vitamin C</span>
                            <span className="text-green-300">Good</span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-white/5 rounded-lg p-4">
                        <div className="text-teal-300 font-medium mb-2">Mineral Status</div>
                        <div className="space-y-2 text-xs">
                          <div className="flex justify-between">
                            <span className="text-white/70">Iron</span>
                            <span className="text-green-300">Normal</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-white/70">Calcium</span>
                            <span className="text-blue-300">Good</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-white/70">Magnesium</span>
                            <span className="text-yellow-300">Monitor</span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-white/5 rounded-lg p-4">
                        <div className="text-blue-300 font-medium mb-2">AI Recommendations</div>
                        <div className="space-y-1 text-xs">
                          <div className="text-yellow-200">⚠️ Consider B-Complex supplement</div>
                          <div className="text-green-200">✓ Vitamin D levels excellent</div>
                          <div className="text-blue-200">• Increase leafy greens intake</div>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* ✅ ENHANCED: Genetic Health Predictions */}
                  <motion.div className="bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-xl p-6 border border-indigo-400/30">
                    <h4 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                      <span className="text-2xl">🧬</span> Genetic Health Prediction Engine
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-white/5 rounded-lg p-4">
                        <div className="text-indigo-300 font-medium mb-2">Risk Assessment</div>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-white/70">Breast Cancer Risk</span>
                            <span className="text-green-300">Low (8%)</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-white/70">Heart Disease</span>
                            <span className="text-yellow-300">Moderate (15%)</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-white/70">Osteoporosis</span>
                            <span className="text-green-300">Low (12%)</span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-white/5 rounded-lg p-4">
                        <div className="text-purple-300 font-medium mb-2">Personalized Prevention</div>
                        <div className="space-y-1 text-xs">
                          <div className="text-green-200">✓ Continue current exercise routine</div>
                          <div className="text-blue-200">• Omega-3 supplements recommended</div>
                          <div className="text-yellow-200">⚠️ Monitor cholesterol levels annually</div>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="space-y-6">
                      <div className="bg-pink-500/10 rounded-xl p-6 border border-pink-400/30">
                        <h4 className="text-xl font-semibold text-white mb-4">🔍 Daily Health Scan</h4>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <span className="text-pink-200">Tissue Symmetry</span>
                            <Badge className="bg-green-500/20 text-green-300">Normal</Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-pink-200">Temperature Pattern</span>
                            <Badge className="bg-green-500/20 text-green-300">Consistent</Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-pink-200">Circulation</span>
                            <Badge className="bg-green-500/20 text-green-300">Excellent</Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-pink-200">Change Detection</span>
                            <Badge className="bg-green-500/20 text-green-300">No concerns</Badge>
                          </div>
                        </div>
                        <div className="mt-4 p-4 bg-green-500/10 rounded-lg">
                          <div className="flex items-center gap-2 mb-2">
                            <CheckCircle className="w-5 h-5 text-green-400" />
                            <span className="text-white font-medium">All Systems Normal</span>
                          </div>
                          <p className="text-green-200 text-sm">Your breast health indicators are excellent. Continue regular monitoring.</p>
                        </div>
                      </div>
                      
                      <div className="bg-white/5 rounded-xl p-6">
                        <h4 className="text-xl font-semibold text-white mb-4">📈 7-Day Health Trend</h4>
                        <div className="space-y-3">
                          {[
                            { day: "Monday", score: 94, status: "Excellent" },
                            { day: "Tuesday", score: 96, status: "Excellent" },
                            { day: "Wednesday", score: 95, status: "Excellent" },
                            { day: "Thursday", score: 97, status: "Excellent" },
                            { day: "Friday", score: 96, status: "Excellent" },
                            { day: "Saturday", score: 98, status: "Outstanding" },
                            { day: "Today", score: 96, status: "Excellent" }
                          ].map((day, index) => (
                            <div key={index} className="flex items-center justify-between">
                              <span className="text-white/70">{day.day}</span>
                              <div className="flex items-center gap-2">
                                <Progress value={day.score} className="w-20 h-2" />
                                <span className="text-pink-300 text-sm w-20">{day.status}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-6">
                      <div className="bg-gradient-to-b from-pink-500/20 to-purple-500/20 rounded-xl p-6 border border-pink-400/30">
                        <h4 className="text-lg font-semibold text-white mb-4">🤖 AI Health Insights</h4>
                        <div className="space-y-4">
                          <div className="bg-white/10 rounded-lg p-4">
                            <div className="text-pink-300 font-medium mb-2">Early Detection System</div>
                            <div className="text-white/70 text-sm">Continuously analyzing patterns for any changes that warrant attention</div>
                            <Badge className="mt-2 bg-green-500/20 text-green-300">Active & Monitoring</Badge>
                          </div>
                          <div className="bg-white/10 rounded-lg p-4">
                            <div className="text-pink-300 font-medium mb-2">Personalized Baselines</div>
                            <div className="text-white/70 text-sm">AI has learned your unique patterns over 127 days of monitoring</div>
                            <Badge className="mt-2 bg-blue-500/20 text-blue-300">Fully Calibrated</Badge>
                          </div>
                          <div className="bg-white/10 rounded-lg p-4">
                            <div className="text-pink-300 font-medium mb-2">Health Score Trend</div>
                            <div className="text-white/70 text-sm">Your breast health has improved 8% since starting monitoring</div>
                            <Badge className="mt-2 bg-green-500/20 text-green-300">Improving</Badge>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-white/5 rounded-xl p-6">
                        <h4 className="text-lg font-semibold text-white mb-4">⚡ Health Actions</h4>
                        <div className="space-y-3">
                          <Button className="w-full bg-pink-600 hover:bg-pink-700">
                            📊 View Detailed Health Report
                          </Button>
                          <Button className="w-full bg-purple-600 hover:bg-purple-700">
                            📅 Schedule Health Reminder
                          </Button>
                          <Button className="w-full bg-blue-600 hover:bg-blue-700">
                            🔬 Export Health Data
                          </Button>
                          <Button className="w-full bg-green-600 hover:bg-green-700">
                            👩‍⚕️ Share with Healthcare Provider
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Posture Perfection Engine */}
            <TabsContent value="posture">
              <Card className="bg-white/10 backdrop-blur-xl border-white/20">
                <CardHeader>
                  <CardTitle className="text-white text-2xl flex items-center gap-3">
                    <Activity className="w-8 h-8 text-blue-400" />
                    Posture Perfection Engine
                  </CardTitle>
                  <p className="text-white/70">Real-time posture correction with gentle haptic feedback</p>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-6">
                      <div className="bg-blue-500/10 rounded-xl p-6 border border-blue-400/30">
                        <h4 className="text-xl font-semibold text-white mb-4">📊 Real-Time Posture Analysis</h4>
                        <div className="grid grid-cols-2 gap-4 mb-6">
                          <div className="bg-white/5 rounded-lg p-4">
                            <div className="text-blue-300 font-medium mb-2">Shoulder Alignment</div>
                            <Progress value={92} className="h-3 mb-2" />
                            <div className="text-blue-200 text-sm">92% - Excellent</div>
                          </div>
                          <div className="bg-white/5 rounded-lg p-4">
                            <div className="text-blue-300 font-medium mb-2">Spine Curvature</div>
                            <Progress value={88} className="h-3 mb-2" />
                            <div className="text-blue-200 text-sm">88% - Good</div>
                          </div>
                          <div className="bg-white/5 rounded-lg p-4">
                            <div className="text-blue-300 font-medium mb-2">Head Position</div>
                            <Progress value={85} className="h-3 mb-2" />
                            <div className="text-yellow-200 text-sm">85% - Needs attention</div>
                          </div>
                          <div className="bg-white/5 rounded-lg p-4">
                            <div className="text-blue-300 font-medium mb-2">Overall Score</div>
                            <Progress value={88} className="h-3 mb-2" />
                            <div className="text-blue-200 text-sm">88% - Good</div>
                          </div>
                        </div>
                        
                        <div className="bg-yellow-500/10 rounded-lg p-4 border border-yellow-400/30">
                          <div className="flex items-center gap-2 mb-2">
                            <AlertTriangle className="w-5 h-5 text-yellow-400" />
                            <span className="text-white font-medium">Posture Alert</span>
                          </div>
                          <p className="text-yellow-200 text-sm">Slight forward head posture detected. Gentle haptic reminder sent.</p>
                        </div>
                      </div>
                      
                      <div className="bg-white/5 rounded-xl p-6">
                        <h4 className="text-xl font-semibold text-white mb-4">📈 Daily Posture Progress</h4>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="text-white/70">Perfect Posture Time</span>
                            <span className="text-blue-300 font-medium">6.2 hours (+15% vs yesterday)</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-white/70">Corrections Given</span>
                            <span className="text-blue-300 font-medium">12 gentle reminders</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-white/70">Improvement Rate</span>
                            <span className="text-green-300 font-medium">+3.2% this week</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-white/70">Confidence Boost</span>
                            <span className="text-purple-300 font-medium">+8% from better posture</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-6">
                      <div className="bg-gradient-to-b from-blue-500/20 to-cyan-500/20 rounded-xl p-6 border border-blue-400/30">
                        <h4 className="text-lg font-semibold text-white mb-4">⚙️ Haptic Settings</h4>
                        <div className="space-y-4">
                          <div className="bg-white/10 rounded-lg p-3">
                            <div className="text-blue-300 font-medium mb-1">Reminder Intensity</div>
                            <Progress value={70} className="h-2 mb-1" />
                            <div className="text-blue-200 text-xs">Gentle - 70%</div>
                          </div>
                          <div className="bg-white/10 rounded-lg p-3">
                            <div className="text-blue-300 font-medium mb-1">Correction Frequency</div>
                            <div className="text-blue-200 text-sm">Every 15 minutes when needed</div>
                          </div>
                          <div className="bg-white/10 rounded-lg p-3">
                            <div className="text-blue-300 font-medium mb-1">Learning Mode</div>
                            <Badge className="bg-green-500/20 text-green-300">Active</Badge>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-white/5 rounded-xl p-6">
                        <h4 className="text-lg font-semibold text-white mb-4">🎯 Posture Goals</h4>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-white/70">Daily Goal</span>
                            <span className="text-blue-300">7 hours perfect posture</span>
                          </div>
                          <Progress value={89} className="h-2" />
                          <div className="text-blue-200 text-sm">6.2/7 hours achieved (89%)</div>
                          
                          <div className="mt-4 space-y-2">
                            <Button className="w-full bg-blue-600 hover:bg-blue-700" size="sm">
                              📊 View Posture Analytics
                            </Button>
                            <Button className="w-full bg-cyan-600 hover:bg-cyan-700" size="sm">
                              ⚙️ Adjust Haptic Settings
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Hormonal Cycle Sync */}
            <TabsContent value="cycle">
              <Card className="bg-white/10 backdrop-blur-xl border-white/20">
                <CardHeader>
                  <CardTitle className="text-white text-2xl flex items-center gap-3">
                    <Calendar className="w-8 h-8 text-purple-400" />
                    Hormonal Cycle Sync
                  </CardTitle>
                  <p className="text-white/70">Your bra adapts to your cycle, predicting comfort needs</p>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="space-y-6">
                      <div className="bg-purple-500/10 rounded-xl p-6 border border-purple-400/30">
                        <h4 className="text-xl font-semibold text-white mb-4">🌙 Current Cycle Status</h4>
                        <div className="text-center mb-6">
                          <div className="w-32 h-32 mx-auto relative">
                            <div className="w-32 h-32 rounded-full border-8 border-purple-400/30 relative">
                              <div 
                                className="absolute top-0 left-0 w-32 h-32 rounded-full border-8 border-purple-400 border-r-transparent transform rotate-[280deg]"
                                style={{ clipPath: 'circle(50% at 50% 50%)' }}
                              ></div>
                            </div>
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="text-center">
                                <div className="text-2xl font-bold text-purple-300">Day {currentCycle.day}</div>
                                <div className="text-sm text-purple-200">of {currentCycle.totalDays}</div>
                              </div>
                            </div>
                          </div>
                          <div className="mt-4">
                            <div className="text-xl font-bold text-purple-300">{currentCycle.phase}</div>
                            <div className="text-purple-200 text-sm">{currentCycle.recommendation}</div>
                          </div>
                        </div>
                        
                        <div className="space-y-3">
                          <h5 className="text-lg font-semibold text-white">Current Symptoms</h5>
                          {currentCycle.symptoms.map((symptom, index) => (
                            <div key={index} className="bg-white/5 rounded-lg p-3">
                              <span className="text-purple-200">{symptom}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div className="bg-white/5 rounded-xl p-6">
                        <h4 className="text-xl font-semibold text-white mb-4">🔮 Upcoming Predictions</h4>
                        <div className="space-y-3">
                          <div className="bg-purple-500/10 rounded-lg p-4">
                            <div className="text-purple-300 font-medium mb-1">In 3 days (Day 26)</div>
                            <div className="text-white/70 text-sm">PMS symptoms may begin</div>
                            <div className="text-purple-200 text-xs">Auto-adjust to comfort mode</div>
                          </div>
                          <div className="bg-purple-500/10 rounded-lg p-4">
                            <div className="text-purple-300 font-medium mb-1">In 5 days (Day 28)</div>
                            <div className="text-white/70 text-sm">Cycle completion expected</div>
                            <div className="text-purple-200 text-xs">Prepare for new cycle</div>
                          </div>
                          <div className="bg-purple-500/10 rounded-lg p-4">
                            <div className="text-purple-300 font-medium mb-1">In 8 days (New Cycle)</div>
                            <div className="text-white/70 text-sm">Menstrual phase begins</div>
                            <div className="text-purple-200 text-xs">Maximum support mode ready</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-6">
                      <div className="bg-gradient-to-b from-purple-500/20 to-pink-500/20 rounded-xl p-6 border border-purple-400/30">
                        <h4 className="text-lg font-semibold text-white mb-4">🎯 Cycle-Adapted Support</h4>
                        <div className="space-y-4">
                          <div className="bg-white/10 rounded-lg p-4">
                            <div className="text-purple-300 font-medium mb-2">Current Adjustment</div>
                            <div className="text-white/70 text-sm mb-2">Enhanced sensitivity mode active</div>
                            <div className="flex items-center gap-2">
                              <span className="text-purple-200 text-sm">Support level:</span>
                              <Progress value={85} className="flex-1 h-2" />
                              <span className="text-purple-300 text-sm">85%</span>
                            </div>
                          </div>
                          <div className="bg-white/10 rounded-lg p-4">
                            <div className="text-purple-300 font-medium mb-2">Smart Predictions</div>
                            <div className="text-white/70 text-sm">Based on 8 months of cycle data</div>
                            <Badge className="mt-2 bg-purple-500/20 text-purple-300">97% Accuracy</Badge>
                          </div>
                          <div className="bg-white/10 rounded-lg p-4">
                            <div className="text-purple-300 font-medium mb-2">Comfort Optimization</div>
                            <div className="text-white/70 text-sm">Auto-adjusts throughout each phase</div>
                            <Badge className="mt-2 bg-green-500/20 text-green-300">Always Active</Badge>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-white/5 rounded-xl p-6">
                        <h4 className="text-lg font-semibold text-white mb-4">⚡ Cycle Actions</h4>
                        <div className="space-y-3">
                          <Button className="w-full bg-purple-600 hover:bg-purple-700">
                            📅 Update Cycle Information
                          </Button>
                          <Button className="w-full bg-pink-600 hover:bg-pink-700">
                            💊 Set Symptom Reminders
                          </Button>
                          <Button className="w-full bg-blue-600 hover:bg-blue-700">
                            📊 View Cycle Analytics
                          </Button>
                          <Button className="w-full bg-green-600 hover:bg-green-700">
                            ⚙️ Customize Auto-Adjustments
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Sleep Quality Optimization */}
            <TabsContent value="sleep">
              <Card className="bg-white/10 backdrop-blur-xl border-white/20">
                <CardHeader>
                  <CardTitle className="text-white text-2xl flex items-center gap-3">
                    <Moon className="w-8 h-8 text-teal-400" />
                    Sleep Quality Optimization
                  </CardTitle>
                  <p className="text-white/70">Better sleep quality from advanced nighttime support</p>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="space-y-6">
                      <div className="bg-teal-500/10 rounded-xl p-6 border border-teal-400/30">
                        <h4 className="text-xl font-semibold text-white mb-4">😴 Last Night's Sleep</h4>
                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <div className="text-center">
                            <div className="text-3xl font-bold text-teal-300">7h 42m</div>
                            <div className="text-teal-200 text-sm">Total Sleep</div>
                          </div>
                          <div className="text-center">
                            <div className="text-3xl font-bold text-green-300">85%</div>
                            <div className="text-green-200 text-sm">Quality Score</div>
                          </div>
                        </div>
                        
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-teal-200">Deep Sleep</span>
                            <span className="text-white">2h 15m (29%)</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-teal-200">REM Sleep</span>
                            <span className="text-white">1h 48m (23%)</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-teal-200">Light Sleep</span>
                            <span className="text-white">3h 39m (48%)</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-teal-200">Times Awakened</span>
                            <span className="text-white">2 times</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-white/5 rounded-xl p-6">
                        <h4 className="text-xl font-semibold text-white mb-4">📊 Sleep Patterns (7 Days)</h4>
                        <div className="space-y-3">
                          {[
                            { day: "Mon", hours: "7h 15m", quality: 82 },
                            { day: "Tue", hours: "8h 02m", quality: 89 },
                            { day: "Wed", hours: "7h 33m", quality: 85 },
                            { day: "Thu", hours: "6h 58m", quality: 78 },
                            { day: "Fri", hours: "7h 45m", quality: 87 },
                            { day: "Sat", hours: "8h 12m", quality: 91 },
                            { day: "Sun", hours: "7h 42m", quality: 85 }
                          ].map((night, index) => (
                            <div key={index} className="flex items-center justify-between">
                              <span className="text-white/70 w-12">{night.day}</span>
                              <span className="text-teal-300 w-16">{night.hours}</span>
                              <div className="flex items-center gap-2 flex-1">
                                <Progress value={night.quality} className="h-2" />
                                <span className="text-teal-200 text-sm w-8">{night.quality}%</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-6">
                      <div className="bg-gradient-to-b from-teal-500/20 to-blue-500/20 rounded-xl p-6 border border-teal-400/30">
                        <h4 className="text-lg font-semibold text-white mb-4">🌙 Smart Night Mode</h4>
                        <div className="space-y-4">
                          <div className="bg-white/10 rounded-lg p-4">
                            <div className="text-teal-300 font-medium mb-2">Position Monitoring</div>
                            <div className="text-white/70 text-sm mb-2">Tracks sleep positions and breathing patterns</div>
                            <Badge className="bg-green-500/20 text-green-300">Active</Badge>
                          </div>
                          <div className="bg-white/10 rounded-lg p-4">
                            <div className="text-teal-300 font-medium mb-2">Gentle Support</div>
                            <div className="text-white/70 text-sm mb-2">Minimal lift for comfortable sleep</div>
                            <Badge className="bg-blue-500/20 text-blue-300">Auto-Adjusted</Badge>
                          </div>
                          <div className="bg-white/10 rounded-lg p-4">
                            <div className="text-teal-300 font-medium mb-2">Temperature Regulation</div>
                            <div className="text-white/70 text-sm mb-2">Maintains optimal sleeping temperature</div>
                            <Badge className="bg-green-500/20 text-green-300">Optimized</Badge>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-white/5 rounded-xl p-6">
                        <h4 className="text-lg font-semibold text-white mb-4">💡 Sleep Insights</h4>
                        <div className="space-y-3">
                          <div className="bg-teal-500/10 rounded-lg p-3">
                            <div className="text-teal-300 font-medium mb-1">Best Sleep Position</div>
                            <div className="text-white/70 text-sm">Left side sleeping improves your sleep quality by 12%</div>
                          </div>
                          <div className="bg-blue-500/10 rounded-lg p-3">
                            <div className="text-blue-300 font-medium mb-1">Optimal Bedtime</div>
                            <div className="text-white/70 text-sm">10:30 PM gives you the best quality sleep</div>
                          </div>
                          <div className="bg-green-500/10 rounded-lg p-3">
                            <div className="text-green-300 font-medium mb-1">Sleep Improvement</div>
                            <div className="text-white/70 text-sm">+18% quality improvement this month</div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-white/5 rounded-xl p-6">
                        <h4 className="text-lg font-semibold text-white mb-4">⚡ Sleep Actions</h4>
                        <div className="space-y-2">
                          <Button className="w-full bg-teal-600 hover:bg-teal-700" size="sm">
                            🌙 Enable Smart Night Mode
                          </Button>
                          <Button className="w-full bg-blue-600 hover:bg-blue-700" size="sm">
                            📊 View Sleep Analytics
                          </Button>
                          <Button className="w-full bg-purple-600 hover:bg-purple-700" size="sm">
                            ⏰ Set Sleep Reminders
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

export default HealthDashboard;