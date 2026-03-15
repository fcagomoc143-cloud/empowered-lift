import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Sparkles, TrendingUp, Star, Award, 
  Heart, Zap, Target, Trophy,
  CheckCircle, BarChart3, Activity, Crown
} from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

const ConfidenceCoaching: React.FC = () => {
  const { toast } = useToast();
  const [confidenceScore, setConfidenceScore] = useState(94);
  const [todaysAffirmation, setTodaysAffirmation] = useState("You are unstoppable today! Your confidence radiates and inspires everyone around you.");
  const [postureConfidence, setPostureConfidence] = useState(89);
  const [voiceConfidence, setVoiceConfidence] = useState(92);
  
  const [achievements] = useState([
    { title: "Perfect Posture Champion", description: "Maintained excellent posture for 6 hours", earned: "Today", points: 50 },
    { title: "Confidence Streak", description: "5 days of 90+ confidence scores", earned: "Yesterday", points: 100 },
    { title: "Power Pose Master", description: "Used confident poses 15 times this week", earned: "2 days ago", points: 75 }
  ]);

  const [dailyMetrics] = useState([
    { metric: "Posture Confidence", value: 89, trend: "+5%" },
    { metric: "Voice Tone Strength", value: 92, trend: "+8%" },
    { metric: "Stride Confidence", value: 87, trend: "+3%" },
    { metric: "Social Interactions", value: 94, trend: "+12%" }
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-900 via-orange-900 to-pink-900 p-6">
      {/* Header */}
      <motion.div 
        className="text-center mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-5xl font-bold text-white mb-4 flex items-center justify-center gap-3">
          <Sparkles className="w-12 h-12 text-yellow-400" />
          ✨ Confidence Coaching Center
        </h1>
        <p className="text-xl text-white/80">Your personal empowerment coach that builds unshakeable confidence</p>
      </motion.div>

      <div className="max-w-7xl mx-auto space-y-8">
        {/* Live Confidence Dashboard */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="bg-white/10 backdrop-blur-xl border-white/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-white flex items-center gap-2">
                <Crown className="w-5 h-5 text-yellow-400" />
                Confidence Score
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-yellow-400 mb-2">{confidenceScore}%</div>
              <Progress value={confidenceScore} className="h-3 mb-2" />
              <p className="text-white/70 text-sm">Outstanding confidence level!</p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-xl border-white/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-white flex items-center gap-2">
                <Activity className="w-5 h-5 text-orange-400" />
                Posture Power
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-orange-400 mb-2">{postureConfidence}%</div>
              <Progress value={postureConfidence} className="h-3 mb-2" />
              <p className="text-white/70 text-sm">Commanding presence detected</p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-xl border-white/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-white flex items-center gap-2">
                <Star className="w-5 h-5 text-pink-400" />
                Voice Strength
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-pink-400 mb-2">{voiceConfidence}%</div>
              <Progress value={voiceConfidence} className="h-3 mb-2" />
              <p className="text-white/70 text-sm">Strong, clear communication</p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-xl border-white/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-white flex items-center gap-2">
                <Trophy className="w-5 h-5 text-green-400" />
                Daily Wins
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-green-400 mb-2">7</div>
              <p className="text-white/70 text-sm mb-2">Confidence achievements today</p>
              <Badge className="bg-green-500/20 text-green-300 border-green-400/50">
                New Record!
              </Badge>
            </CardContent>
          </Card>
        </motion.div>

        {/* Main Confidence Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Tabs defaultValue="affirmations" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 bg-white/10 backdrop-blur-xl">
              <TabsTrigger value="affirmations" className="text-white data-[state=active]:bg-yellow-500/30">
                💖 Daily Affirmations
              </TabsTrigger>
              <TabsTrigger value="metrics" className="text-white data-[state=active]:bg-orange-500/30">
                📊 Confidence Metrics
              </TabsTrigger>
              <TabsTrigger value="powerpose" className="text-white data-[state=active]:bg-pink-500/30">
                💪 Power Pose
              </TabsTrigger>
              <TabsTrigger value="achievements" className="text-white data-[state=active]:bg-green-500/30">
                🏆 Achievements
              </TabsTrigger>
            </TabsList>

            {/* Psychological Transformation Engine */}
            <TabsContent value="affirmations">
              <Card className="bg-white/10 backdrop-blur-xl border-white/20">
                <CardHeader>
                  <CardTitle className="text-white text-2xl flex items-center gap-3">
                    <Heart className="w-8 h-8 text-yellow-400" />
                    Psychological Transformation Engine
                  </CardTitle>
                  <p className="text-white/70">Advanced neural feedback with voice mastery, micro-expression training, and social magnetism algorithms</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <motion.div 
                    className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-xl p-8 border border-yellow-400/30"
                    initial={{ scale: 0.95 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="text-center mb-6">
                      <div className="text-6xl mb-4">✨</div>
                      <h3 className="text-2xl font-bold text-white mb-4">Today's Personal Affirmation</h3>
                      <div className="text-xl text-yellow-200 italic font-medium leading-relaxed">
                        "{todaysAffirmation}"
                      </div>
                    </div>
                    <div className="flex justify-center gap-4">
                      <Button 
                        className="bg-yellow-600 hover:bg-yellow-700"
                        onClick={() => {
                          toast({
                            title: "🔄 New Affirmation Generated!",
                            description: "Your AI coach has crafted a fresh affirmation just for you!",
                          });
                          setTodaysAffirmation("Your strength is magnetic, your confidence is contagious, and your potential is limitless!");
                        }}
                      >
                        Generate New Affirmation
                      </Button>
                      <Button className="bg-pink-600 hover:bg-pink-700">
                        💾 Save to Favorites
                      </Button>
                    </div>
                  </motion.div>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="space-y-6">
                      <div className="bg-white/5 rounded-xl p-6">
                        <h4 className="text-xl font-semibold text-white mb-4">🎯 Personalized Affirmation Categories</h4>
                        <div className="space-y-3">
                          <div className="bg-yellow-500/10 rounded-lg p-4 border border-yellow-400/30">
                            <div className="text-yellow-300 font-medium mb-2">Career Confidence</div>
                            <div className="text-white/70 text-sm">"You command respect in every room you enter"</div>
                          </div>
                          <div className="bg-pink-500/10 rounded-lg p-4 border border-pink-400/30">
                            <div className="text-pink-300 font-medium mb-2">Body Positivity</div>
                            <div className="text-white/70 text-sm">"Your body is strong, beautiful, and perfectly yours"</div>
                          </div>
                          <div className="bg-orange-500/10 rounded-lg p-4 border border-orange-400/30">
                            <div className="text-orange-300 font-medium mb-2">Social Confidence</div>
                            <div className="text-white/70 text-sm">"Your authentic self is magnetic and inspiring"</div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-white/5 rounded-xl p-6">
                        <h4 className="text-xl font-semibold text-white mb-4">🔮 AI Learning Insights</h4>
                        <div className="space-y-3">
                          <div className="flex items-start gap-3">
                            <CheckCircle className="w-5 h-5 text-green-400 mt-1" />
                            <div>
                              <div className="text-white font-medium">Learning Your Goals</div>
                              <div className="text-green-200 text-sm">AI has identified you value career advancement and body confidence</div>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <Star className="w-5 h-5 text-yellow-400 mt-1" />
                            <div>
                              <div className="text-white font-medium">Mood Adaptation</div>
                              <div className="text-yellow-200 text-sm">Affirmations adjust based on your daily confidence patterns</div>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <TrendingUp className="w-5 h-5 text-blue-400 mt-1" />
                            <div>
                              <div className="text-white font-medium">Effectiveness Tracking</div>
                              <div className="text-blue-200 text-sm">Your confidence increases 15% after personalized affirmations</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-6">
                      <div className="bg-gradient-to-b from-yellow-500/20 to-pink-500/20 rounded-xl p-6 border border-yellow-400/30">
                        <h4 className="text-lg font-semibold text-white mb-4">📱 Affirmation Reminders</h4>
                        <div className="space-y-4">
                          <div className="bg-white/10 rounded-lg p-4">
                            <div className="text-yellow-300 font-medium mb-2">Morning Boost</div>
                            <div className="text-white/70 text-sm mb-2">7:00 AM - Start your day with power</div>
                            <Badge className="bg-green-500/20 text-green-300">Active</Badge>
                          </div>
                          <div className="bg-white/10 rounded-lg p-4">
                            <div className="text-pink-300 font-medium mb-2">Midday Motivation</div>
                            <div className="text-white/70 text-sm mb-2">12:30 PM - Confidence check-in</div>
                            <Badge className="bg-green-500/20 text-green-300">Active</Badge>
                          </div>
                          <div className="bg-white/10 rounded-lg p-4">
                            <div className="text-orange-300 font-medium mb-2">Evening Empowerment</div>
                            <div className="text-white/70 text-sm mb-2">7:00 PM - Celebrate today's wins</div>
                            <Badge className="bg-green-500/20 text-green-300">Active</Badge>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-white/5 rounded-xl p-6">
                        <h4 className="text-lg font-semibold text-white mb-4">⚡ Quick Actions</h4>
                        <div className="space-y-3">
                          <Button className="w-full bg-yellow-600 hover:bg-yellow-700">
                            🎯 Create Custom Affirmation
                          </Button>
                          <Button className="w-full bg-pink-600 hover:bg-pink-700">
                            📚 View Affirmation Library
                          </Button>
                          <Button className="w-full bg-orange-600 hover:bg-orange-700">
                            ⚙️ Customize Reminder Settings
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Confidence Metrics Dashboard */}
            <TabsContent value="metrics">
              <Card className="bg-white/10 backdrop-blur-xl border-white/20">
                <CardHeader>
                  <CardTitle className="text-white text-2xl flex items-center gap-3">
                    <BarChart3 className="w-8 h-8 text-orange-400" />
                    Confidence Metrics Dashboard
                  </CardTitle>
                  <p className="text-white/70">Track your confidence growth with real data and insights</p>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-6">
                      <div className="bg-orange-500/10 rounded-xl p-6 border border-orange-400/30">
                        <h4 className="text-xl font-semibold text-white mb-4">📊 Today's Confidence Metrics</h4>
                        <div className="grid grid-cols-2 gap-4">
                          {dailyMetrics.map((metric, index) => (
                            <motion.div 
                              key={index}
                              className="bg-white/5 rounded-lg p-4"
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: index * 0.1 }}
                            >
                              <div className="text-orange-300 font-medium mb-2">{metric.metric}</div>
                              <div className="flex items-center gap-2 mb-2">
                                <Progress value={metric.value} className="flex-1 h-3" />
                                <span className="text-white font-bold">{metric.value}%</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <Badge className="bg-green-500/20 text-green-300 text-xs">
                                  {metric.trend}
                                </Badge>
                                <TrendingUp className="w-4 h-4 text-green-400" />
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                      
                      <div className="bg-white/5 rounded-xl p-6">
                        <h4 className="text-xl font-semibold text-white mb-4">📈 Weekly Confidence Trend</h4>
                        <div className="space-y-3">
                          {[
                            { day: "Monday", score: 89, activities: "3 power poses, great meeting presentation" },
                            { day: "Tuesday", score: 92, activities: "Confident voice tone, positive interactions" },
                            { day: "Wednesday", score: 87, activities: "Good posture, networking event success" },
                            { day: "Thursday", score: 94, activities: "Leadership moment, inspiring others" },
                            { day: "Friday", score: 91, activities: "Strong finish to week, achievement unlocked" },
                            { day: "Saturday", score: 96, activities: "Social confidence peak, personal time" },
                            { day: "Today", score: 94, activities: "Consistent excellence, multiple wins" }
                          ].map((day, index) => (
                            <div key={index} className="bg-orange-500/5 rounded-lg p-4">
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-white font-medium">{day.day}</span>
                                <div className="flex items-center gap-2">
                                  <Progress value={day.score} className="w-24 h-2" />
                                  <span className="text-orange-300 font-bold">{day.score}%</span>
                                </div>
                              </div>
                              <div className="text-orange-200 text-sm">{day.activities}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-6">
                      <div className="bg-gradient-to-b from-orange-500/20 to-yellow-500/20 rounded-xl p-6 border border-orange-400/30">
                        <h4 className="text-lg font-semibold text-white mb-4">🎯 Confidence Goals</h4>
                        <div className="space-y-4">
                          <div className="bg-white/10 rounded-lg p-4">
                            <div className="text-orange-300 font-medium mb-2">Weekly Goal</div>
                            <div className="text-white/70 text-sm mb-2">Maintain 90%+ confidence daily</div>
                            <Progress value={86} className="h-2 mb-1" />
                            <div className="text-orange-200 text-xs">6/7 days achieved (86%)</div>
                          </div>
                          <div className="bg-white/10 rounded-lg p-4">
                            <div className="text-yellow-300 font-medium mb-2">Monthly Goal</div>
                            <div className="text-white/70 text-sm mb-2">Unlock 15 achievements</div>
                            <Progress value={73} className="h-2 mb-1" />
                            <div className="text-yellow-200 text-xs">11/15 achievements (73%)</div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-white/5 rounded-xl p-6">
                        <h4 className="text-lg font-semibold text-white mb-4">🔥 Confidence Streaks</h4>
                        <div className="space-y-3">
                          <div className="text-center">
                            <div className="text-4xl font-bold text-yellow-400 mb-2">12</div>
                            <div className="text-yellow-200 text-sm">Day Confidence Streak</div>
                            <div className="text-white/60 text-xs">Personal best!</div>
                          </div>
                          <div className="space-y-2">
                            <div className="flex justify-between items-center">
                              <span className="text-white/70 text-sm">Power Pose Streak</span>
                              <span className="text-orange-300 text-sm">8 days</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-white/70 text-sm">Posture Perfect Streak</span>
                              <span className="text-pink-300 text-sm">5 days</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-white/5 rounded-xl p-6">
                        <h4 className="text-lg font-semibold text-white mb-4">⚡ Metrics Actions</h4>
                        <div className="space-y-2">
                          <Button className="w-full bg-orange-600 hover:bg-orange-700" size="sm">
                            📊 Detailed Analytics
                          </Button>
                          <Button className="w-full bg-yellow-600 hover:bg-yellow-700" size="sm">
                            🎯 Set New Goals
                          </Button>
                          <Button className="w-full bg-pink-600 hover:bg-pink-700" size="sm">
                            📈 Export Progress Report
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Power Pose Recognition */}
            <TabsContent value="powerpose">
              <Card className="bg-white/10 backdrop-blur-xl border-white/20">
                <CardHeader>
                  <CardTitle className="text-white text-2xl flex items-center gap-3">
                    <Zap className="w-8 h-8 text-pink-400" />
                    Power Pose Recognition
                  </CardTitle>
                  <p className="text-white/70">Your bra detects confident positions and reinforces them</p>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="space-y-6">
                      <div className="bg-pink-500/10 rounded-xl p-6 border border-pink-400/30">
                        <h4 className="text-xl font-semibold text-white mb-4">💪 Power Poses Detected Today</h4>
                        <div className="space-y-4">
                          <motion.div 
                            className="bg-white/5 rounded-lg p-4"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <div className="text-pink-300 font-medium">Wonder Woman Pose</div>
                              <Badge className="bg-green-500/20 text-green-300">3 times</Badge>
                            </div>
                            <div className="text-white/70 text-sm mb-2">Hands on hips, feet shoulder-width apart</div>
                            <div className="text-pink-200 text-xs">Last detected: 2:30 PM during meeting prep</div>
                          </motion.div>
                          
                          <motion.div 
                            className="bg-white/5 rounded-lg p-4"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <div className="text-pink-300 font-medium">Victory Stance</div>
                              <Badge className="bg-green-500/20 text-green-300">2 times</Badge>
                            </div>
                            <div className="text-white/70 text-sm mb-2">Arms raised high in celebration</div>
                            <div className="text-pink-200 text-xs">Last detected: 4:15 PM after achievement</div>
                          </motion.div>
                          
                          <motion.div 
                            className="bg-white/5 rounded-lg p-4"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <div className="text-pink-300 font-medium">CEO Lean</div>
                              <Badge className="bg-green-500/20 text-green-300">5 times</Badge>
                            </div>
                            <div className="text-white/70 text-sm mb-2">Confident forward lean with open chest</div>
                            <div className="text-pink-200 text-xs">Last detected: 5:45 PM during presentation</div>
                          </motion.div>
                        </div>
                        
                        <div className="mt-6 p-4 bg-green-500/10 rounded-lg border border-green-400/30">
                          <div className="flex items-center gap-2 mb-2">
                            <Trophy className="w-5 h-5 text-green-400" />
                            <span className="text-white font-medium">Daily Goal Achieved!</span>
                          </div>
                          <p className="text-green-200 text-sm">You've used 10+ power poses today. Your confidence is soaring!</p>
                        </div>
                      </div>
                      
                      <div className="bg-white/5 rounded-xl p-6">
                        <h4 className="text-xl font-semibold text-white mb-4">🎯 Power Pose Impact</h4>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-white/70">Confidence Boost per Pose</span>
                            <span className="text-pink-300 font-medium">+5.2%</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-white/70">Average Duration</span>
                            <span className="text-pink-300 font-medium">45 seconds</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-white/70">Best Time of Day</span>
                            <span className="text-pink-300 font-medium">2:00-3:00 PM</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-white/70">Weekly Improvement</span>
                            <span className="text-green-300 font-medium">+23%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-6">
                      <div className="bg-gradient-to-b from-pink-500/20 to-purple-500/20 rounded-xl p-6 border border-pink-400/30">
                        <h4 className="text-lg font-semibold text-white mb-4">🤖 Smart Recognition System</h4>
                        <div className="space-y-4">
                          <div className="bg-white/10 rounded-lg p-4">
                            <div className="text-pink-300 font-medium mb-2">Real-time Detection</div>
                            <div className="text-white/70 text-sm mb-2">AI instantly recognizes confident body language</div>
                            <Badge className="bg-green-500/20 text-green-300">Always Active</Badge>
                          </div>
                          <div className="bg-white/10 rounded-lg p-4">
                            <div className="text-pink-300 font-medium mb-2">Positive Reinforcement</div>
                            <div className="text-white/70 text-sm mb-2">Gentle haptic feedback celebrates power poses</div>
                            <Badge className="bg-blue-500/20 text-blue-300">Customizable</Badge>
                          </div>
                          <div className="bg-white/10 rounded-lg p-4">
                            <div className="text-pink-300 font-medium mb-2">Learning Your Style</div>
                            <div className="text-white/70 text-sm mb-2">AI adapts to your unique confident positions</div>
                            <Badge className="bg-purple-500/20 text-purple-300">Personalizing</Badge>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-white/5 rounded-xl p-6">
                        <h4 className="text-lg font-semibold text-white mb-4">💡 Power Pose Tips</h4>
                        <div className="space-y-3">
                          <div className="bg-pink-500/10 rounded-lg p-3">
                            <div className="text-pink-300 font-medium mb-1">Morning Ritual</div>
                            <div className="text-white/70 text-sm">Start your day with 2 minutes of power posing</div>
                          </div>
                          <div className="bg-purple-500/10 rounded-lg p-3">
                            <div className="text-purple-300 font-medium mb-1">Before Big Moments</div>
                            <div className="text-white/70 text-sm">Use Wonder Woman pose before important meetings</div>
                          </div>
                          <div className="bg-yellow-500/10 rounded-lg p-3">
                            <div className="text-yellow-300 font-medium mb-1">Micro-Poses</div>
                            <div className="text-white/70 text-sm">Even small confident gestures make a difference</div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-white/5 rounded-xl p-6">
                        <h4 className="text-lg font-semibold text-white mb-4">⚡ Power Actions</h4>
                        <div className="space-y-2">
                          <Button className="w-full bg-pink-600 hover:bg-pink-700" size="sm">
                            💪 Learn New Power Poses
                          </Button>
                          <Button className="w-full bg-purple-600 hover:bg-purple-700" size="sm">
                            📱 Set Pose Reminders
                          </Button>
                          <Button className="w-full bg-yellow-600 hover:bg-yellow-700" size="sm">
                            🎯 Create Pose Goals
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Achievement Celebration System */}
            <TabsContent value="achievements">
              <Card className="bg-white/10 backdrop-blur-xl border-white/20">
                <CardHeader>
                  <CardTitle className="text-white text-2xl flex items-center gap-3">
                    <Award className="w-8 h-8 text-green-400" />
                    Achievement Celebration System
                  </CardTitle>
                  <p className="text-white/70">Every success is acknowledged and reinforced automatically</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="bg-green-500/10 rounded-xl p-6 border border-green-400/30">
                      <h4 className="text-xl font-semibold text-white mb-4">🏆 Recent Achievements</h4>
                      <div className="space-y-4">
                        {achievements.map((achievement, index) => (
                          <motion.div 
                            key={index}
                            className="bg-white/5 rounded-lg p-6"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                          >
                            <div className="flex items-start justify-between mb-4">
                              <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center">
                                  <Trophy className="w-6 h-6 text-green-400" />
                                </div>
                                <div>
                                  <div className="text-lg font-semibold text-white">{achievement.title}</div>
                                  <div className="text-green-200 text-sm">{achievement.description}</div>
                                </div>
                              </div>
                              <div className="text-right">
                                <Badge className="bg-green-500/20 text-green-300 mb-2">
                                  +{achievement.points} points
                                </Badge>
                                <div className="text-green-200 text-sm">{achievement.earned}</div>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      <div className="bg-white/5 rounded-xl p-6">
                        <h4 className="text-xl font-semibold text-white mb-4">📊 Achievement Stats</h4>
                        <div className="space-y-4">
                          <div className="text-center">
                            <div className="text-4xl font-bold text-green-400 mb-2">47</div>
                            <div className="text-green-200 text-sm">Total Achievements</div>
                          </div>
                          <div className="space-y-3">
                            <div className="flex justify-between items-center">
                              <span className="text-white/70">This Week</span>
                              <span className="text-green-300 font-medium">12 new</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-white/70">Points Earned</span>
                              <span className="text-yellow-300 font-medium">2,340</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-white/70">Level</span>
                              <span className="text-purple-300 font-medium">Confidence Master</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-white/5 rounded-xl p-6">
                        <h4 className="text-xl font-semibold text-white mb-4">🎯 Next Achievements</h4>
                        <div className="space-y-3">
                          <div className="bg-yellow-500/10 rounded-lg p-4 border border-yellow-400/30">
                            <div className="text-yellow-300 font-medium mb-2">Confidence Champion</div>
                            <div className="text-white/70 text-sm mb-2">Maintain 95%+ confidence for 7 days</div>
                            <Progress value={71} className="h-2 mb-1" />
                            <div className="text-yellow-200 text-xs">5/7 days (71%)</div>
                          </div>
                          <div className="bg-pink-500/10 rounded-lg p-4 border border-pink-400/30">
                            <div className="text-pink-300 font-medium mb-2">Power Pose Pro</div>
                            <div className="text-white/70 text-sm mb-2">Use 50 power poses this week</div>
                            <Progress value={88} className="h-2 mb-1" />
                            <div className="text-pink-200 text-xs">44/50 poses (88%)</div>
                          </div>
                          <div className="bg-blue-500/10 rounded-lg p-4 border border-blue-400/30">
                            <div className="text-blue-300 font-medium mb-2">Social Butterfly</div>
                            <div className="text-white/70 text-sm mb-2">High confidence in 10 social interactions</div>
                            <Progress value={60} className="h-2 mb-1" />
                            <div className="text-blue-200 text-xs">6/10 interactions (60%)</div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-white/5 rounded-xl p-6">
                        <h4 className="text-xl font-semibold text-white mb-4">🎉 Celebration Actions</h4>
                        <div className="space-y-3">
                          <Button 
                            className="w-full bg-green-600 hover:bg-green-700"
                            onClick={() => {
                              toast({
                                title: "🎊 Achievement Unlocked!",
                                description: "Daily Confidence Champion - You're unstoppable today!",
                              });
                            }}
                          >
                            🎊 Celebrate Today's Wins
                          </Button>
                          <Button className="w-full bg-yellow-600 hover:bg-yellow-700">
                            🏆 View All Achievements
                          </Button>
                          <Button className="w-full bg-pink-600 hover:bg-pink-700">
                            📤 Share Your Progress
                          </Button>
                          <Button className="w-full bg-purple-600 hover:bg-purple-700">
                            🎯 Set New Achievement Goals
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

export default ConfidenceCoaching;