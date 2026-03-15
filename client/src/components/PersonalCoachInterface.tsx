import React, { useState, useEffect } from 'react';
import { useSpring, animated } from 'react-spring';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Brain, 
  BarChart3, 
  ListTodo, 
  TrendingUp, 
  Sparkles, 
  MessageSquare, 
  Check, 
  ChevronRight, 
  Flame,
  Award
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface CoachingRecommendation {
  id: number;
  title: string;
  description: string;
  benefits: string[];
  activityType: 'comfort' | 'movement' | 'support' | 'rest';
  intensity: 'low' | 'medium' | 'high';
  duration: string;
  suggestedLiftSettings?: {
    left: number;
    right: number;
  };
  appliedCount: number;
  previousResults?: string;
  confidence: number;
}

interface UserGoal {
  id: number;
  title: string;
  description: string;
  target: number;
  current: number;
  unit: string;
  startDate: string;
  endDate: string;
  category: 'comfort' | 'activity' | 'health' | 'sleep';
  status: 'active' | 'completed' | 'paused';
}

interface PersonalCoachProps {
  className?: string;
}

const PersonalCoachInterface: React.FC<PersonalCoachProps> = ({ className }) => {
  const [recommendations, setRecommendations] = useState<CoachingRecommendation[]>([
    {
      id: 1,
      title: "Optimize Settings for Yoga",
      description: "Based on your movement patterns and comfort feedback, adjusting your lift settings would improve your yoga experience.",
      benefits: ["Reduced shoulder tension", "Better posture", "Less strain during poses"],
      activityType: "movement",
      intensity: "medium",
      duration: "For next 45-minute session",
      suggestedLiftSettings: {
        left: 35,
        right: 38
      },
      appliedCount: 3,
      previousResults: "8/10 comfort improvement reported",
      confidence: 0.89
    },
    {
      id: 2,
      title: "Evening Support Adjustment",
      description: "Your evening comfort metrics show increased tension. Try these evening settings for improved sleep quality.",
      benefits: ["Improved sleep", "Reduced night discomfort", "Better circulation"],
      activityType: "rest",
      intensity: "low",
      duration: "Evenings after 8 PM",
      suggestedLiftSettings: {
        left: 22,
        right: 25
      },
      appliedCount: 1,
      confidence: 0.76
    },
    {
      id: 3,
      title: "Workout Intensity Boost",
      description: "Your aerobic workouts could benefit from increased support. These settings are optimized for your high-impact activities.",
      benefits: ["Reduced breast sway", "Better support during impact", "Minimized bounce-related discomfort"],
      activityType: "movement",
      intensity: "high",
      duration: "During active workout sessions",
      suggestedLiftSettings: {
        left: 65,
        right: 65
      },
      appliedCount: 0,
      confidence: 0.94
    }
  ]);

  const [userGoals, setUserGoals] = useState<UserGoal[]>([
    {
      id: 1,
      title: "Reduce Evening Discomfort",
      description: "Decrease evening discomfort score through optimized support settings",
      target: 8,
      current: 6,
      unit: "comfort score",
      startDate: "2025-04-01",
      endDate: "2025-06-01",
      category: "comfort",
      status: "active"
    },
    {
      id: 2,
      title: "Increase Workout Consistency",
      description: "Establish a regular, supported workout routine",
      target: 12,
      current: 5,
      unit: "workouts per month",
      startDate: "2025-04-15",
      endDate: "2025-07-15",
      category: "activity",
      status: "active"
    },
    {
      id: 3,
      title: "Optimize Sleep Quality",
      description: "Improve sleep quality through better overnight support",
      target: 7.5,
      current: 6.2,
      unit: "hours of quality sleep",
      startDate: "2025-03-20",
      endDate: "2025-05-20",
      category: "sleep",
      status: "active"
    }
  ]);

  const [selectedRecommendation, setSelectedRecommendation] = useState<CoachingRecommendation | null>(null);
  const [coachMessages, setCoachMessages] = useState<string[]>([
    "Your shoulder tension has decreased 15% this week with the new settings!",
    "I notice you're most active between 7-9am. Would you like morning-optimized presets?",
    "Your sleep quality improves when evening support is increased. Try the evening recommendation."
  ]);
  const { toast } = useToast();

  // Animation properties
  const fadeIn = useSpring({
    from: { opacity: 0, transform: 'translateY(10px)' },
    to: { opacity: 1, transform: 'translateY(0)' },
    delay: 300,
  });

  const cardSpring = useSpring({
    from: { transform: 'scale(0.97)', opacity: 0.8 },
    to: { transform: 'scale(1)', opacity: 1 },
    config: { tension: 170, friction: 12 }
  });

  // Handle applying a recommendation
  const handleApplyRecommendation = (recommendation: CoachingRecommendation) => {
    // In a real app, this would communicate with the device
    if (recommendation.suggestedLiftSettings) {
      toast({
        title: "Settings Applied",
        description: `Applied ${recommendation.title} settings. Left: ${recommendation.suggestedLiftSettings.left}%, Right: ${recommendation.suggestedLiftSettings.right}%`,
      });

      // Update recommendation applied count
      setRecommendations(recommendations.map(rec => {
        if (rec.id === recommendation.id) {
          return { ...rec, appliedCount: rec.appliedCount + 1 };
        }
        return rec;
      }));
    }
  };

  // Calculate goal progress percentage
  const calculateProgress = (goal: UserGoal): number => {
    return Math.min(100, (goal.current / goal.target) * 100);
  };

  const getGoalColor = (goal: UserGoal): string => {
    const progress = calculateProgress(goal);
    if (progress >= 80) return "text-green-600 dark:text-green-400";
    if (progress >= 40) return "text-amber-600 dark:text-amber-400";
    return "text-rose-600 dark:text-rose-400";
  };

  const getConfidenceBadge = (confidence: number) => {
    if (confidence >= 0.9) return <Badge className="bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100">High Confidence</Badge>;
    if (confidence >= 0.7) return <Badge className="bg-amber-100 text-amber-800 dark:bg-amber-800 dark:text-amber-100">Medium Confidence</Badge>;
    return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-800 dark:text-blue-100">Exploring</Badge>;
  };

  return (
    <Card className={`overflow-hidden ${className}`}>
      <CardHeader className="pb-2">
        <div className="flex justify-between items-center">
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-primary" />
            <span>Personal AI Coach</span>
          </CardTitle>
          <Badge variant="outline" className="bg-primary/10 text-primary">
            <Sparkles className="h-3 w-3 mr-1" />
            <span>Adaptive</span>
          </Badge>
        </div>
        <CardDescription>
          Personalized recommendations based on your unique patterns and needs
        </CardDescription>
      </CardHeader>
      
      <Tabs defaultValue="recommendations" className="w-full">
        <div className="px-6">
          <TabsList className="grid grid-cols-3 mb-2">
            <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
            <TabsTrigger value="goals">Goals</TabsTrigger>
            <TabsTrigger value="insights">Coach Chat</TabsTrigger>
          </TabsList>
        </div>

        <CardContent className="pb-2 pt-2">
          {/* Recommendations Tab */}
          <TabsContent value="recommendations" className="mt-0">
            <animated.div style={fadeIn} className="space-y-3">
              {recommendations.map((recommendation) => (
                <animated.div 
                  key={recommendation.id}
                  style={cardSpring}
                  className="flex flex-col p-3 border rounded-lg hover:border-primary/50 hover:bg-muted/30 transition-colors"
                  onClick={() => setSelectedRecommendation(recommendation)}
                >
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-medium">{recommendation.title}</h3>
                    {getConfidenceBadge(recommendation.confidence)}
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-2">
                    {recommendation.description}
                  </p>
                  
                  {recommendation.suggestedLiftSettings && (
                    <div className="flex justify-between items-center mt-1 text-sm">
                      <div className="flex items-center">
                        <span className="mr-2">Settings:</span>
                        <span className="font-medium">L: {recommendation.suggestedLiftSettings.left}%</span>
                        <span className="mx-1">|</span>
                        <span className="font-medium">R: {recommendation.suggestedLiftSettings.right}%</span>
                      </div>
                      <Button 
                        size="sm" 
                        variant="outline"
                        className="h-7 gap-1"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleApplyRecommendation(recommendation);
                        }}
                      >
                        Apply
                        <ChevronRight className="h-3 w-3" />
                      </Button>
                    </div>
                  )}
                </animated.div>
              ))}
            </animated.div>
          </TabsContent>

          {/* Goals Tab */}
          <TabsContent value="goals" className="mt-0">
            <animated.div style={fadeIn} className="space-y-4">
              {userGoals.map((goal) => (
                <div key={goal.id} className="p-3 border rounded-lg">
                  <div className="flex justify-between items-start">
                    <h3 className="font-medium flex items-center gap-1.5">
                      {goal.category === 'comfort' && <Flame className="h-4 w-4 text-rose-500" />}
                      {goal.category === 'activity' && <TrendingUp className="h-4 w-4 text-green-500" />}
                      {goal.category === 'health' && <Award className="h-4 w-4 text-purple-500" />}
                      {goal.category === 'sleep' && <BarChart3 className="h-4 w-4 text-blue-500" />}
                      {goal.title}
                    </h3>
                    <Badge 
                      variant={goal.status === 'completed' ? 'default' : 'outline'}
                      className={goal.status === 'paused' ? 'bg-muted text-muted-foreground' : ''}
                    >
                      {goal.status}
                    </Badge>
                  </div>
                  
                  <p className="text-xs text-muted-foreground mt-1 mb-2">
                    {goal.description}
                  </p>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span>Progress: {goal.current} / {goal.target} {goal.unit}</span>
                      <span className={getGoalColor(goal)}>
                        {Math.round(calculateProgress(goal))}%
                      </span>
                    </div>
                    <Progress value={calculateProgress(goal)} className="h-1.5" />
                  </div>
                </div>
              ))}

              <Button variant="outline" className="w-full mt-2">
                <ListTodo className="h-4 w-4 mr-2" />
                Add New Goal
              </Button>
            </animated.div>
          </TabsContent>

          {/* Coach Insights Tab */}
          <TabsContent value="insights" className="mt-0">
            <animated.div style={fadeIn} className="py-1">
              <div className="flex items-start mb-3">
                <Avatar className="mr-3 mt-0.5">
                  <AvatarImage src="/assets/coach-avatar.png" />
                  <AvatarFallback className="bg-primary/20 text-primary">AI</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-medium text-sm mb-1">Coach Emma</div>
                  <div className="text-xs text-muted-foreground">
                    Your personal EmpowerLift AI assistant
                  </div>
                </div>
              </div>
              
              <div className="space-y-2 mb-3">
                {coachMessages.map((message, index) => (
                  <div 
                    key={index} 
                    className="p-3 bg-primary/5 rounded-lg text-sm"
                  >
                    {message}
                  </div>
                ))}
              </div>
              
              <Button className="w-full flex items-center justify-center gap-1">
                <MessageSquare className="h-4 w-4" />
                Ask Coach a Question
              </Button>
            </animated.div>
          </TabsContent>
        </CardContent>
      </Tabs>

      <CardFooter className="pt-2 pb-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <Check className="h-3 w-3 text-green-500" />
          AI recommendations are updated daily based on your activity patterns
        </div>
      </CardFooter>
    </Card>
  );
};

export default PersonalCoachInterface;