import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Shield, MapPin, AlertTriangle, Clock, Star, 
  Navigation, Phone, Users, Zap, Target,
  CheckCircle, TrendingUp, Activity, Eye
} from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

const SafetyCommand: React.FC = () => {
  const { toast } = useToast();
  const [currentSafetyScore, setCurrentSafetyScore] = useState(87);
  const [stealthMode, setStealthMode] = useState(false);
  const [trustedNetworkActive, setTrustedNetworkActive] = useState(true);
  
  const [locationRisks] = useState([
    { location: "Current Location", risk: "Low", score: 87, factors: ["Well-lit", "High foot traffic", "Safe neighborhood"] },
    { location: "Route to Gym", risk: "Medium", score: 64, factors: ["Construction area", "Reduced lighting", "Peak crime hours"] },
    { location: "Evening Dinner Spot", risk: "Low", score: 92, factors: ["Safe district", "Busy area", "Good reviews"] }
  ]);

  const [emergencyContacts] = useState([
    { name: "Sarah (Sister)", status: "Active", lastSeen: "2 min ago", distance: "0.3 miles" },
    { name: "Mom", status: "Active", lastSeen: "5 min ago", distance: "12 miles" },
    { name: "Best Friend Emma", status: "Available", lastSeen: "1 hour ago", distance: "2.1 miles" }
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-900 via-pink-900 to-purple-900 p-6">
      {/* Header */}
      <motion.div 
        className="text-center mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-5xl font-bold text-white mb-4 flex items-center justify-center gap-3">
          <Shield className="w-12 h-12 text-red-400" />
          🛡️ Safety Command Center
        </h1>
        <p className="text-xl text-white/80">Advanced protection system that keeps you safe before danger appears</p>
      </motion.div>

      <div className="max-w-7xl mx-auto space-y-8">
        {/* Live Safety Dashboard */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="bg-white/10 backdrop-blur-xl border-white/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-white flex items-center gap-2">
                <Shield className="w-5 h-5 text-green-400" />
                Safety Score
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-green-400 mb-2">{currentSafetyScore}%</div>
              <Progress value={currentSafetyScore} className="h-3 mb-2" />
              <p className="text-white/70 text-sm">High safety level - you're protected</p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-xl border-white/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-white flex items-center gap-2">
                <MapPin className="w-5 h-5 text-blue-400" />
                Location Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-lg font-bold text-blue-400 mb-2">Downtown Safe Zone</div>
              <Badge className="bg-green-500/20 text-green-300 border-green-400/50">
                Well-monitored area
              </Badge>
              <p className="text-white/70 text-sm mt-2">Low crime, high foot traffic</p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-xl border-white/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-white flex items-center gap-2">
                <Users className="w-5 h-5 text-purple-400" />
                Trusted Network
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-400 mb-2">3 Active</div>
              <p className="text-white/70 text-sm mb-2">Contacts monitoring your safety</p>
              <Badge className="bg-purple-500/20 text-purple-300 border-purple-400/50">
                Auto-sharing enabled
              </Badge>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-xl border-white/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-white flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-400" />
                Emergency Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-lg font-bold text-green-400 mb-2">Stealth Ready</div>
              <p className="text-white/70 text-sm">Hidden panic system active</p>
              <Button 
                size="sm" 
                className="mt-2 bg-red-600 hover:bg-red-700"
                onClick={() => toast({ title: "🚨 Stealth Emergency", description: "Silent alert sent to trusted contacts" })}
              >
                Test Stealth Alert
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Main Safety Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Tabs defaultValue="neighborhood" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 bg-white/10 backdrop-blur-xl">
              <TabsTrigger value="neighborhood" className="text-white data-[state=active]:bg-red-500/30">
                🏘️ Neighborhood AI
              </TabsTrigger>
              <TabsTrigger value="stealth" className="text-white data-[state=active]:bg-pink-500/30">
                🤫 Stealth Emergency
              </TabsTrigger>
              <TabsTrigger value="routes" className="text-white data-[state=active]:bg-purple-500/30">
                🗺️ Safe Routes
              </TabsTrigger>
              <TabsTrigger value="network" className="text-white data-[state=active]:bg-blue-500/30">
                👥 Trusted Network
              </TabsTrigger>
            </TabsList>

            {/* Quantum Safety Prediction System */}
            <TabsContent value="neighborhood">
              <Card className="bg-white/10 backdrop-blur-xl border-white/20">
                <CardHeader>
                  <CardTitle className="text-white text-2xl flex items-center gap-3">
                    <Eye className="w-8 h-8 text-red-400" />
                    Quantum Safety Prediction Engine
                  </CardTitle>
                  <p className="text-white/70">Advanced crowd behavior AI with social threat analysis and predictive protection protocols</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* ✅ ENHANCED: Crowd Behavior AI */}
                  <motion.div className="bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-xl p-6 border border-red-400/30">
                    <h4 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                      <span className="text-2xl">👥</span> Crowd Behavior AI Analysis
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-white/5 rounded-lg p-4">
                        <div className="text-red-300 font-medium mb-2">Real-Time Crowd Analysis</div>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-white/70">Group Dynamics</span>
                            <span className="text-green-300">Normal</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-white/70">Aggression Indicators</span>
                            <span className="text-green-300">Low (12%)</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-white/70">Crowd Density</span>
                            <span className="text-yellow-300">Medium</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-white/70">Exit Accessibility</span>
                            <span className="text-green-300">Clear</span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-white/5 rounded-lg p-4">
                        <div className="text-orange-300 font-medium mb-2">Predictive Threat Assessment</div>
                        <div className="text-white/70 text-sm mb-2">AI analyzing group movement patterns and facial expressions</div>
                        <div className="space-y-1 text-xs">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                            <span className="text-green-200">No hostile body language detected</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                            <span className="text-green-200">Safe conversation tones</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                            <span className="text-blue-200">Normal pedestrian flow</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* ✅ ENHANCED: Voice Stress Analysis */}
                  <motion.div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl p-6 border border-purple-400/30">
                    <h4 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                      <span className="text-2xl">🎤</span> Voice Stress Analysis Engine
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-white/5 rounded-lg p-4 text-center">
                        <div className="text-2xl font-bold text-green-400">Normal</div>
                        <div className="text-green-200 text-sm">Voice Pattern</div>
                        <Progress value={85} className="mt-2" />
                        <div className="text-xs text-green-200 mt-1">Confidence: 85%</div>
                      </div>
                      <div className="bg-white/5 rounded-lg p-4 text-center">
                        <div className="text-2xl font-bold text-blue-400">0.3s</div>
                        <div className="text-blue-200 text-sm">Response Delay</div>
                        <div className="text-xs text-blue-200 mt-1">Within normal range</div>
                      </div>
                      <div className="bg-white/5 rounded-lg p-4 text-center">
                        <div className="text-2xl font-bold text-purple-400">125 Hz</div>
                        <div className="text-purple-200 text-sm">Pitch Variance</div>
                        <div className="text-xs text-purple-200 mt-1">Relaxed conversation</div>
                      </div>
                    </div>
                    <div className="mt-4 p-3 bg-green-500/10 rounded-lg">
                      <div className="text-white font-medium">🎯 Conversation Safety Status</div>
                      <div className="text-green-200 text-sm">No distress indicators detected in surrounding voices</div>
                    </div>
                  </motion.div>

                  {/* ✅ ENHANCED: Gait Pattern Security */}
                  <motion.div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-xl p-6 border border-blue-400/30">
                    <h4 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                      <span className="text-2xl">👣</span> Gait Pattern Security Analysis
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-white/5 rounded-lg p-4">
                        <div className="text-blue-300 font-medium mb-2">Your Walking Pattern</div>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-white/70">Step Cadence</span>
                            <span className="text-blue-300">118 steps/min</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-white/70">Stride Length</span>
                            <span className="text-blue-300">0.65m average</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-white/70">Direction Changes</span>
                            <span className="text-green-300">Normal</span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-white/5 rounded-lg p-4">
                        <div className="text-cyan-300 font-medium mb-2">Following Detection</div>
                        <div className="text-white/70 text-sm mb-2">AI monitoring for synchronized movement patterns</div>
                        <div className="space-y-1 text-xs">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                            <span className="text-green-200">No synchronized followers detected</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                            <span className="text-green-200">Normal pedestrian patterns</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                            <span className="text-blue-200">Safe distance maintained</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* ✅ ENHANCED: Social Media Threat Scanning */}
                  <motion.div className="bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-xl p-6 border border-orange-400/30">
                    <h4 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                      <span className="text-2xl">📱</span> Social Media Threat Scanner
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-white/5 rounded-lg p-4">
                        <div className="text-orange-300 font-medium mb-2">Local Social Monitoring</div>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-white/70">Nearby Posts Scanned</span>
                            <span className="text-orange-300">1,247</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-white/70">Threat Keywords</span>
                            <span className="text-green-300">0 detected</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-white/70">Area Sentiment</span>
                            <span className="text-green-300">Positive</span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-white/5 rounded-lg p-4">
                        <div className="text-red-300 font-medium mb-2">Real-Time Alerts</div>
                        <div className="text-white/70 text-sm mb-2">Monitoring for safety-related posts in your area</div>
                        <div className="p-2 bg-green-500/10 rounded text-center">
                          <div className="text-green-300 font-medium">All Clear</div>
                          <div className="text-green-200 text-xs">No safety concerns posted nearby</div>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* ✅ ENHANCED: Predictive Law Enforcement Integration */}
                  <motion.div className="bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-xl p-6 border border-indigo-400/30">
                    <h4 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                      <span className="text-2xl">🚔</span> Predictive Law Enforcement Network
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-white/5 rounded-lg p-4">
                        <div className="text-indigo-300 font-medium mb-2">Response Times</div>
                        <div className="text-2xl font-bold text-white mb-1">3.2 min</div>
                        <div className="text-indigo-200 text-sm">Average in your area</div>
                        <Badge className="mt-1 bg-green-500/20 text-green-300 text-xs">Fast Response</Badge>
                      </div>
                      <div className="bg-white/5 rounded-lg p-4">
                        <div className="text-purple-300 font-medium mb-2">Patrol Density</div>
                        <div className="text-2xl font-bold text-white mb-1">High</div>
                        <div className="text-purple-200 text-sm">Current coverage</div>
                        <div className="text-xs text-green-200 mt-1">2 units within 0.5 miles</div>
                      </div>
                      <div className="bg-white/5 rounded-lg p-4">
                        <div className="text-blue-300 font-medium mb-2">Recent Activity</div>
                        <div className="text-white/70 text-sm mb-2">Last 24 hours</div>
                        <div className="text-xs space-y-1">
                          <div className="text-green-200">✓ No incidents reported</div>
                          <div className="text-blue-200">• 3 routine patrols</div>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {locationRisks.map((location, index) => (
                    <motion.div 
                      key={index}
                      className="bg-white/5 rounded-xl p-6 border border-white/10"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <MapPin className="w-6 h-6 text-red-400" />
                          <div>
                            <div className="text-lg font-semibold text-white">{location.location}</div>
                            <div className="text-red-300">Safety Score: {location.score}%</div>
                          </div>
                        </div>
                        <Badge className={`${
                          location.risk === 'Low' ? 'bg-green-500/20 text-green-300 border-green-400/50' :
                          location.risk === 'Medium' ? 'bg-yellow-500/20 text-yellow-300 border-yellow-400/50' :
                          'bg-red-500/20 text-red-300 border-red-400/50'
                        }`}>
                          {location.risk} Risk
                        </Badge>
                      </div>
                      <div className="bg-white/5 rounded-lg p-4">
                        <div className="text-white font-medium mb-2">Safety Factors:</div>
                        <div className="flex flex-wrap gap-2">
                          {location.factors.map((factor, i) => (
                            <Badge key={i} variant="outline" className="text-white/80 border-white/30">
                              {factor}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <Progress value={location.score} className="h-3 mt-4" />
                    </motion.div>
                  ))}
                  
                  <div className="bg-gradient-to-r from-red-500/20 to-pink-500/20 rounded-xl p-6 border border-red-400/30">
                    <h4 className="text-xl font-semibold text-white mb-4">🤖 AI Safety Insights</h4>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-400 mt-1" />
                        <div>
                          <div className="text-white font-medium">Peak Safety Hours</div>
                          <div className="text-green-200 text-sm">Your area is safest between 9 AM - 6 PM (92% safety score)</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <AlertTriangle className="w-5 h-5 text-yellow-400 mt-1" />
                        <div>
                          <div className="text-white font-medium">Caution Recommended</div>
                          <div className="text-yellow-200 text-sm">Construction on Main St reducing visibility after 8 PM</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <TrendingUp className="w-5 h-5 text-blue-400 mt-1" />
                        <div>
                          <div className="text-white font-medium">Safety Trend</div>
                          <div className="text-blue-200 text-sm">Your neighborhood safety improved 12% this month</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Stealth Emergency Protocol */}
            <TabsContent value="stealth">
              <Card className="bg-white/10 backdrop-blur-xl border-white/20">
                <CardHeader>
                  <CardTitle className="text-white text-2xl flex items-center gap-3">
                    <Zap className="w-8 h-8 text-pink-400" />
                    Stealth Emergency Protocol
                  </CardTitle>
                  <p className="text-white/70">Hidden panic triggers built into your bra sensors</p>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="space-y-6">
                      <div className="bg-pink-500/10 rounded-xl p-6 border border-pink-400/30">
                        <h4 className="text-xl font-semibold text-white mb-4">Stealth Activation Methods</h4>
                        <div className="space-y-4">
                          <div className="bg-white/5 rounded-lg p-4">
                            <div className="text-pink-300 font-medium mb-2">Double Squeeze Pattern</div>
                            <div className="text-white/70 text-sm">Squeeze left side 2x, then right side 2x within 3 seconds</div>
                            <Badge className="mt-2 bg-green-500/20 text-green-300">Active</Badge>
                          </div>
                          <div className="bg-white/5 rounded-lg p-4">
                            <div className="text-pink-300 font-medium mb-2">Long Press Emergency</div>
                            <div className="text-white/70 text-sm">Hold center sensor for 5 seconds</div>
                            <Badge className="mt-2 bg-green-500/20 text-green-300">Active</Badge>
                          </div>
                          <div className="bg-white/5 rounded-lg p-4">
                            <div className="text-pink-300 font-medium mb-2">Rapid Heartbeat Trigger</div>
                            <div className="text-white/70 text-sm">Automatic alert if heartrate spikes above 140 BPM suddenly</div>
                            <Badge className="mt-2 bg-green-500/20 text-green-300">Active</Badge>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-white/5 rounded-xl p-6">
                        <h4 className="text-xl font-semibold text-white mb-4">Emergency Response Actions</h4>
                        <div className="space-y-3">
                          <div className="flex items-center gap-3">
                            <CheckCircle className="w-5 h-5 text-green-400" />
                            <span className="text-white">Instantly alert all trusted contacts</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <CheckCircle className="w-5 h-5 text-green-400" />
                            <span className="text-white">Share live location and audio recording</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <CheckCircle className="w-5 h-5 text-green-400" />
                            <span className="text-white">Connect to local emergency services</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <CheckCircle className="w-5 h-5 text-green-400" />
                            <span className="text-white">Activate stealth mode - no visible notifications</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-6">
                      <div className="bg-gradient-to-b from-pink-500/20 to-red-500/20 rounded-xl p-6 border border-pink-400/30">
                        <h4 className="text-lg font-semibold text-white mb-4">Emergency Status</h4>
                        <div className="text-center mb-6">
                          <div className="w-20 h-20 bg-green-400 rounded-full mx-auto flex items-center justify-center mb-4">
                            <Shield className="w-10 h-10 text-white" />
                          </div>
                          <div className="text-2xl font-bold text-green-400">System Armed</div>
                          <div className="text-green-200">Ready to protect you</div>
                        </div>
                        <div className="space-y-3">
                          <Button 
                            className="w-full bg-red-600 hover:bg-red-700"
                            onClick={() => {
                              toast({
                                title: "🚨 Emergency Test Activated!",
                                description: "Silent alert sent to trusted contacts. They know this is a test.",
                              });
                            }}
                          >
                            🧪 Test Emergency System
                          </Button>
                          <Button className="w-full bg-pink-600 hover:bg-pink-700">
                            ⚙️ Configure Stealth Settings
                          </Button>
                          <Button className="w-full bg-purple-600 hover:bg-purple-700">
                            👥 Manage Emergency Contacts
                          </Button>
                        </div>
                      </div>
                      
                      <div className="bg-white/5 rounded-xl p-6">
                        <h4 className="text-lg font-semibold text-white mb-4">Last 24 Hours</h4>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-white/70">System Checks</span>
                            <span className="text-green-300">24/24 ✓</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-white/70">False Alarms</span>
                            <span className="text-green-300">0</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-white/70">Response Time</span>
                            <span className="text-green-300">&lt; 3 seconds</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Predictive Route Optimization */}
            <TabsContent value="routes">
              <Card className="bg-white/10 backdrop-blur-xl border-white/20">
                <CardHeader>
                  <CardTitle className="text-white text-2xl flex items-center gap-3">
                    <Navigation className="w-8 h-8 text-purple-400" />
                    Predictive Route Optimization
                  </CardTitle>
                  <p className="text-white/70">AI suggests safest routes based on real-time conditions</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="bg-purple-500/10 rounded-xl p-6 border border-purple-400/30">
                      <h4 className="text-xl font-semibold text-white mb-4">🗺️ Current Route Analysis</h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-white/5 rounded-lg p-4">
                          <div className="text-green-300 font-medium mb-2">Recommended Route</div>
                          <div className="text-white text-sm mb-2">Via Main St → Park Ave</div>
                          <div className="text-green-200 text-xs">Safety Score: 89%</div>
                          <div className="text-green-200 text-xs">+3 min longer, but much safer</div>
                        </div>
                        <div className="bg-white/5 rounded-lg p-4">
                          <div className="text-yellow-300 font-medium mb-2">Alternative Route</div>
                          <div className="text-white text-sm mb-2">Via Oak St → 5th Ave</div>
                          <div className="text-yellow-200 text-xs">Safety Score: 72%</div>
                          <div className="text-yellow-200 text-xs">Faster but less monitored</div>
                        </div>
                        <div className="bg-white/5 rounded-lg p-4">
                          <div className="text-red-300 font-medium mb-2">Avoid This Route</div>
                          <div className="text-white text-sm mb-2">Via Industrial District</div>
                          <div className="text-red-200 text-xs">Safety Score: 45%</div>
                          <div className="text-red-200 text-xs">Recent incidents reported</div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div className="bg-white/5 rounded-xl p-6">
                        <h4 className="text-xl font-semibold text-white mb-4">🤖 AI Route Factors</h4>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-white/70">Street Lighting</span>
                            <Badge className="bg-green-500/20 text-green-300">Excellent</Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-white/70">Foot Traffic</span>
                            <Badge className="bg-green-500/20 text-green-300">High</Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-white/70">Police Presence</span>
                            <Badge className="bg-blue-500/20 text-blue-300">Regular Patrols</Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-white/70">Recent Incidents</span>
                            <Badge className="bg-green-500/20 text-green-300">None (30 days)</Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-white/70">Time of Day Factor</span>
                            <Badge className="bg-yellow-500/20 text-yellow-300">Peak Hours</Badge>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-white/5 rounded-xl p-6">
                        <h4 className="text-xl font-semibold text-white mb-4">⚡ Quick Actions</h4>
                        <div className="space-y-3">
                          <Button className="w-full bg-green-600 hover:bg-green-700">
                            🎯 Use Recommended Route
                          </Button>
                          <Button className="w-full bg-blue-600 hover:bg-blue-700">
                            📍 Share Route with Contacts
                          </Button>
                          <Button className="w-full bg-purple-600 hover:bg-purple-700">
                            ⏰ Set Auto-Route Alerts
                          </Button>
                          <Button className="w-full bg-pink-600 hover:bg-pink-700">
                            🔍 Explore Alternative Routes
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Trusted Network Monitoring */}
            <TabsContent value="network">
              <Card className="bg-white/10 backdrop-blur-xl border-white/20">
                <CardHeader>
                  <CardTitle className="text-white text-2xl flex items-center gap-3">
                    <Users className="w-8 h-8 text-blue-400" />
                    Trusted Network Monitoring
                  </CardTitle>
                  <p className="text-white/70">Your safety network activates intelligently without manual check-ins</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="bg-blue-500/10 rounded-xl p-6 border border-blue-400/30">
                      <h4 className="text-xl font-semibold text-white mb-4">👥 Active Safety Network</h4>
                      <div className="space-y-4">
                        {emergencyContacts.map((contact, index) => (
                          <motion.div 
                            key={index}
                            className="bg-white/5 rounded-lg p-4"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <div className={`w-4 h-4 rounded-full ${
                                  contact.status === 'Active' ? 'bg-green-400' : 'bg-yellow-400'
                                }`}></div>
                                <div>
                                  <div className="text-white font-medium">{contact.name}</div>
                                  <div className="text-blue-200 text-sm">Last seen: {contact.lastSeen}</div>
                                </div>
                              </div>
                              <div className="text-right">
                                <Badge className={`${
                                  contact.status === 'Active' ? 'bg-green-500/20 text-green-300' : 'bg-yellow-500/20 text-yellow-300'
                                }`}>
                                  {contact.status}
                                </Badge>
                                <div className="text-blue-200 text-sm">{contact.distance} away</div>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div className="bg-white/5 rounded-xl p-6">
                        <h4 className="text-xl font-semibold text-white mb-4">🔄 Auto-Sharing Status</h4>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <span className="text-white/70">Location Sharing</span>
                            <Badge className="bg-green-500/20 text-green-300">Active</Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-white/70">Safety Score Sync</span>
                            <Badge className="bg-green-500/20 text-green-300">Enabled</Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-white/70">Auto Check-ins</span>
                            <Badge className="bg-blue-500/20 text-blue-300">Every 30 min</Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-white/70">Risk Alerts</span>
                            <Badge className="bg-green-500/20 text-green-300">Instant</Badge>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-white/5 rounded-xl p-6">
                        <h4 className="text-xl font-semibold text-white mb-4">⚡ Network Actions</h4>
                        <div className="space-y-3">
                          <Button className="w-full bg-green-600 hover:bg-green-700">
                            ➕ Add Trusted Contact
                          </Button>
                          <Button className="w-full bg-blue-600 hover:bg-blue-700">
                            📨 Send Safety Update
                          </Button>
                          <Button className="w-full bg-purple-600 hover:bg-purple-700">
                            ⚙️ Configure Auto-Sharing
                          </Button>
                          <Button className="w-full bg-pink-600 hover:bg-pink-700">
                            📍 Share Current Location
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

export default SafetyCommand;