import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { HeartPulse, Calendar, AlertCircle, Info, Sparkles, Check, ArrowRight, ActivityIcon } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';

interface HealthInsightProps {
  className?: string;
}

// This component provides contextual health insights with predictive suggestions
// focused on breast health and overall wellbeing
const HealthInsights: React.FC<HealthInsightProps> = ({ className }) => {
  const { toast } = useToast();
  const [activeInsightIndex, setActiveInsightIndex] = useState(0);
  
  // Mock data - in a real app, this would come from readings and user activity analysis
  const healthInsights = [
    {
      id: 1,
      title: "Under Breast Body Strap Adjustment Needed",
      description: "Based on your recent activity and temperature readings, your Under Breast Body Strap may need adjustment for better comfort.",
      actionText: "View Recommended Settings",
      category: "adjustment",
      priority: "medium",
      timeframe: "Today",
      relatedMetrics: ["temperature", "strapTension"],
      recommendedSettings: {
        left: 35,
        right: 37
      }
    },
    {
      id: 2,
      title: "Daily Movement Pattern Change Detected",
      description: "Your breast movement patterns during yoga sessions show increased stress on left side. Consider adjusting lift settings for your next session.",
      actionText: "Apply Yoga Preset",
      category: "activity",
      priority: "high",
      timeframe: "Next Activity",
      relatedMetrics: ["swayLevel", "shoulderEffort"],
      recommendedSettings: {
        left: 45,
        right: 40
      }
    },
    {
      id: 3,
      title: "Breast Health Check Reminder",
      description: "It's been 30 days since your last recorded breast health check. Regular self-exams are important for breast health awareness.",
      actionText: "Mark Complete",
      category: "health",
      priority: "high",
      timeframe: "This Week",
      relatedMetrics: ["checkups"]
    },
    {
      id: 4,
      title: "Over Shoulder Strap Tension Improvement",
      description: "Your shoulder comfort has improved 25% in the past week with the current Over Shoulder Strap settings.",
      actionText: "View Improvement",
      category: "progress",
      priority: "low",
      timeframe: "Past Week",
      relatedMetrics: ["shoulderEffort", "strapTension"],
      improvement: {
        percentage: 25,
        metric: "Shoulder Comfort"
      }
    },
    {
      id: 5,
      title: "Moisture Level Pattern Detected",
      description: "Your left breast shows consistently higher moisture levels. This could be related to your current lift settings or activity patterns.",
      actionText: "See Analysis",
      category: "health",
      priority: "medium",
      timeframe: "Ongoing",
      relatedMetrics: ["moisture", "temperature"]
    }
  ];

  // Age-appropriate health recommendations
  // This would normally be filtered based on user age and profile
  const healthRecommendations = [
    {
      id: 1,
      title: "Regular Breast Self-Examination",
      description: "Perform a monthly breast self-exam to check for changes in breast tissue, appearance, or sensation.",
      frequency: "Monthly",
      category: "self-care",
      ageRange: "18-65+"
    },
    {
      id: 2,
      title: "Proper Sports Bra For High-Impact Activities",
      description: "Using proper support during high-impact activities reduces strain and improves comfort.",
      frequency: "During Activities",
      category: "activity",
      ageRange: "18-65+"
    },
    {
      id: 3,
      title: "Track Breast Temperature Changes",
      description: "Significant temperature differences between breasts could indicate circulation issues.",
      frequency: "Weekly",
      category: "monitoring",
      ageRange: "30-65+"
    },
    {
      id: 4,
      title: "Moisture Management",
      description: "Properly managing moisture levels helps prevent skin irritation and potential infection.",
      frequency: "Daily",
      category: "hygiene",
      ageRange: "18-65+"
    },
    {
      id: 5,
      title: "Clinical Breast Examination",
      description: "Have your healthcare provider perform a clinical breast exam during your annual checkup.",
      frequency: "Annually",
      category: "clinical",
      ageRange: "40-65+"
    }
  ];

  // Predictive suggestions based on user data patterns
  const predictiveInsights = [
    {
      id: 1,
      title: "Upcoming Activity Preparation",
      description: "Based on your calendar, you have yoga scheduled tomorrow. Consider using the 'Yoga Pro' preset for optimal comfort.",
      confidence: 0.89,
      dataPoints: ["calendar", "activity history", "preference data"]
    },
    {
      id: 2,
      title: "Comfort Optimization Opportunity",
      description: "Your sleep data shows interrupted sleep possibly related to nighttime discomfort. Try reducing lift settings by 15% before bed.",
      confidence: 0.76,
      dataPoints: ["sleep data", "comfort ratings", "strap tension history"]
    },
    {
      id: 3,
      title: "Activity Pattern Change Detected",
      description: "You've increased walking activity by 28% this week. Consider the 'Active Walking' preset for enhanced support during longer walks.",
      confidence: 0.92,
      dataPoints: ["step count", "activity duration", "movement patterns"]
    }
  ];

  const handleActionClick = (insight: typeof healthInsights[0]) => {
    if (insight.category === 'health' && insight.actionText === 'Mark Complete') {
      toast({
        title: "Health check marked as complete",
        description: "Next reminder will be scheduled for 30 days from today."
      });
    } else if (insight.category === 'adjustment' || insight.category === 'activity') {
      toast({
        title: "Settings recommendation",
        description: `Recommended settings: Left: ${insight.recommendedSettings?.left}%, Right: ${insight.recommendedSettings?.right}%`
      });
    } else {
      toast({
        title: "Insight acknowledged",
        description: "We'll use this feedback to improve future recommendations."
      });
    }
    
    // Move to next insight
    setActiveInsightIndex((activeInsightIndex + 1) % healthInsights.length);
  };

  // Priority badge renderer
  const renderPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high':
        return <Badge variant="destructive">High Priority</Badge>;
      case 'medium':
        return <Badge variant="secondary" className="bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-100">Medium Priority</Badge>;
      case 'low':
        return <Badge variant="outline">Low Priority</Badge>;
      default:
        return null;
    }
  };

  // Category icon renderer
  const renderCategoryIcon = (category: string) => {
    switch (category) {
      case 'adjustment':
        return <ActivityIcon className="h-5 w-5 text-indigo-500" />;
      case 'activity':
        return <ActivityIcon className="h-5 w-5 text-green-500" />;
      case 'health':
        return <HeartPulse className="h-5 w-5 text-rose-500" />;
      case 'progress':
        return <Sparkles className="h-5 w-5 text-amber-500" />;
      default:
        return <Info className="h-5 w-5 text-blue-500" />;
    }
  };

  const activeInsight = healthInsights[activeInsightIndex];

  return (
    <div className={className}>
      <Tabs defaultValue="insights" className="w-full">
        <TabsList className="grid grid-cols-3 mb-4">
          <TabsTrigger value="insights">Personal Insights</TabsTrigger>
          <TabsTrigger value="recommendations">Health Guidance</TabsTrigger>
          <TabsTrigger value="predictive">Predictions</TabsTrigger>
        </TabsList>
        
        {/* Personal Insights Tab */}
        <TabsContent value="insights">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-2">
                  {renderCategoryIcon(activeInsight.category)}
                  <CardTitle className="text-xl">{activeInsight.title}</CardTitle>
                </div>
                {renderPriorityBadge(activeInsight.priority)}
              </div>
              <CardDescription className="pt-1">
                Timeframe: {activeInsight.timeframe}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                {activeInsight.description}
              </p>
              
              <div className="bg-accent/30 rounded-lg p-3 mb-4">
                <h4 className="text-sm font-medium mb-2">Related Measurements</h4>
                <div className="flex flex-wrap gap-2">
                  {activeInsight.relatedMetrics.map((metric, index) => (
                    <Badge key={index} variant="outline" className="capitalize">
                      {metric}
                    </Badge>
                  ))}
                </div>
              </div>
              
              {activeInsight.recommendedSettings && (
                <div className="space-y-3">
                  <h4 className="text-sm font-medium">Recommended Settings</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span>Left Lift</span>
                        <span>{activeInsight.recommendedSettings.left}%</span>
                      </div>
                      <Progress value={activeInsight.recommendedSettings.left} className="h-2" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span>Right Lift</span>
                        <span>{activeInsight.recommendedSettings.right}%</span>
                      </div>
                      <Progress value={activeInsight.recommendedSettings.right} className="h-2" />
                    </div>
                  </div>
                </div>
              )}
              
              {activeInsight.improvement && (
                <div className="mt-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Check className="h-5 w-5 text-green-500" />
                    <span className="font-medium">{activeInsight.improvement.percentage}% Improvement</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    in {activeInsight.improvement.metric} over the past week
                  </p>
                </div>
              )}
            </CardContent>
            <CardFooter>
              <Button 
                onClick={() => handleActionClick(activeInsight)} 
                className="w-full"
              >
                {activeInsight.actionText}
              </Button>
            </CardFooter>
          </Card>
          
          {/* Insight pagination dots */}
          <div className="flex justify-center mt-4 gap-1">
            {healthInsights.map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full ${index === activeInsightIndex ? 'bg-primary' : 'bg-muted'}`}
                onClick={() => setActiveInsightIndex(index)}
              />
            ))}
          </div>
        </TabsContent>
        
        {/* Health Recommendations Tab */}
        <TabsContent value="recommendations">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <HeartPulse className="h-5 w-5 text-rose-500" />
                Age-Appropriate Health Guidance
              </CardTitle>
              <CardDescription>
                Personalized breast health recommendations based on your profile
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {healthRecommendations.map((rec) => (
                  <motion.div
                    key={rec.id}
                    whileHover={{ y: -2 }}
                    className="border rounded-lg p-4"
                  >
                    <div className="flex justify-between">
                      <h3 className="font-medium">{rec.title}</h3>
                      <Badge variant="outline" className="capitalize">{rec.category}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{rec.description}</p>
                    <div className="flex justify-between items-center mt-3">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">{rec.frequency}</span>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Recommended for ages: {rec.ageRange}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        {/* Predictive Insights Tab */}
        <TabsContent value="predictive">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-amber-500" />
                Predictive Suggestions
              </CardTitle>
              <CardDescription>
                AI-powered insights based on your unique patterns and data
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {predictiveInsights.map((insight) => (
                  <div key={insight.id} className="border rounded-lg p-4">
                    <div className="flex justify-between">
                      <h3 className="font-medium">{insight.title}</h3>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100">
                        {Math.round(insight.confidence * 100)}% Confidence
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{insight.description}</p>
                    
                    <div className="mt-3">
                      <h4 className="text-xs font-medium text-muted-foreground mb-1">Based on:</h4>
                      <div className="flex flex-wrap gap-1">
                        {insight.dataPoints.map((point, index) => (
                          <Badge key={index} variant="outline" className="text-xs capitalize">
                            {point}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full flex items-center gap-1">
                <span>View All Predictions</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default HealthInsights;