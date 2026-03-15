import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { useQuery } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import {
  Award,
  Crown,
  Flame,
  Share2,
  Trophy,
  Medal,
  Star,
  Heart,
  Zap,
  ArrowUpRight,
  Users,
  Calendar,
} from 'lucide-react';

// Types for gamification features
interface Achievement {
  id: number;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  progress: number;
  maxProgress: number;
  unlockedAt?: string;
  category: 'activity' | 'health' | 'consistency' | 'social';
}

interface Streak {
  current: number;
  longest: number;
  lastUpdated: string;
  active: boolean;
}

interface Challenge {
  id: number;
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  progress: number;
  goal: number;
  completed: boolean;
  reward: {
    points: number;
    badge?: string;
  };
}

interface UserPoints {
  total: number;
  level: number;
  nextLevelAt: number;
  dailyEarned: number;
  history: {
    date: string;
    amount: number;
    source: string;
  }[];
}

interface FriendActivity {
  userId: number;
  username: string;
  displayName?: string;
  profileImageUrl?: string;
  recentAchievement?: Achievement;
  streakDays: number;
  level: number;
}

// Mock data generation functions
const generateMockAchievements = (): Achievement[] => {
  return [
    {
      id: 1,
      name: 'First Steps',
      description: 'Wear your EmpowerLift for a full day',
      icon: 'boot',
      unlocked: true,
      progress: 1,
      maxProgress: 1,
      unlockedAt: '2025-05-01T09:30:00.000Z',
      category: 'consistency'
    },
    {
      id: 2,
      name: 'Perfect Posture',
      description: 'Maintain optimal shoulder effort level for 7 days',
      icon: 'posture',
      unlocked: false,
      progress: 4,
      maxProgress: 7,
      category: 'health'
    },
    {
      id: 3,
      name: 'Activity Master',
      description: 'Complete 10 different activities with optimal settings',
      icon: 'activity',
      unlocked: false,
      progress: 6,
      maxProgress: 10,
      category: 'activity'
    },
    {
      id: 4,
      name: 'Firmware Friend',
      description: 'Update your device firmware',
      icon: 'firmware',
      unlocked: true,
      progress: 1,
      maxProgress: 1,
      unlockedAt: '2025-05-14T15:20:00.000Z',
      category: 'consistency'
    },
    {
      id: 5,
      name: 'Social Butterfly',
      description: 'Share your progress with 5 friends',
      icon: 'social',
      unlocked: false,
      progress: 2,
      maxProgress: 5,
      category: 'social'
    },
    {
      id: 6,
      name: 'Sleep Angel',
      description: 'Achieve 7 nights of excellent sleep quality',
      icon: 'sleep',
      unlocked: false,
      progress: 5,
      maxProgress: 7,
      category: 'health'
    },
    {
      id: 7,
      name: 'Temperature Champion',
      description: 'Maintain optimal temperature for 14 days',
      icon: 'temperature',
      unlocked: false,
      progress: 11,
      maxProgress: 14,
      category: 'health'
    },
    {
      id: 8,
      name: 'Yoga Pro',
      description: 'Complete 20 yoga sessions with optimal comfort',
      icon: 'yoga',
      unlocked: false,
      progress: 17,
      maxProgress: 20,
      category: 'activity'
    },
    {
      id: 9,
      name: 'Preset Master',
      description: 'Create 5 custom presets for different activities',
      icon: 'presets',
      unlocked: true,
      progress: 5,
      maxProgress: 5,
      unlockedAt: '2025-05-10T11:45:00.000Z',
      category: 'activity'
    },
    {
      id: 10,
      name: 'Streak Star',
      description: 'Maintain a 30-day usage streak',
      icon: 'streak',
      unlocked: false,
      progress: 21,
      maxProgress: 30,
      category: 'consistency'
    },
  ];
};

const generateMockStreak = (): Streak => {
  return {
    current: 21,
    longest: 35,
    lastUpdated: new Date().toISOString(),
    active: true
  };
};

const generateMockChallenges = (): Challenge[] => {
  return [
    {
      id: 1,
      name: 'Weekly Comfort Challenge',
      description: 'Wear your EmpowerLift for at least 6 hours each day this week',
      startDate: '2025-05-15T00:00:00.000Z',
      endDate: '2025-05-21T23:59:59.000Z',
      progress: 5,
      goal: 7,
      completed: false,
      reward: {
        points: 500,
        badge: 'ComfortQueen'
      }
    },
    {
      id: 2,
      name: 'Activity Variety',
      description: 'Complete 5 different activities this week',
      startDate: '2025-05-15T00:00:00.000Z',
      endDate: '2025-05-21T23:59:59.000Z',
      progress: 3,
      goal: 5,
      completed: false,
      reward: {
        points: 300
      }
    },
    {
      id: 3,
      name: 'Perfect Sleep',
      description: 'Get 7-8 hours of sleep for 5 nights',
      startDate: '2025-05-15T00:00:00.000Z',
      endDate: '2025-05-21T23:59:59.000Z',
      progress: 3,
      goal: 5,
      completed: false,
      reward: {
        points: 400,
        badge: 'SleepMaster'
      }
    }
  ];
};

const generateMockPoints = (): UserPoints => {
  return {
    total: 3570,
    level: 7,
    nextLevelAt: 4000,
    dailyEarned: 120,
    history: [
      { date: '2025-05-19', amount: 120, source: 'Daily activity' },
      { date: '2025-05-18', amount: 150, source: 'Challenge completed' },
      { date: '2025-05-17', amount: 100, source: 'Daily activity' },
      { date: '2025-05-16', amount: 200, source: 'Achievement unlocked' },
      { date: '2025-05-15', amount: 100, source: 'Daily activity' },
    ]
  };
};

const generateMockFriends = (): FriendActivity[] => {
  return [
    {
      userId: 101,
      username: 'sophia',
      displayName: 'Sophia Chen',
      profileImageUrl: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
      recentAchievement: {
        id: 9,
        name: 'Fitness Freak',
        description: 'Complete 50 workout sessions',
        icon: 'workout',
        unlocked: true,
        progress: 50,
        maxProgress: 50,
        unlockedAt: '2025-05-18T14:30:00.000Z',
        category: 'activity'
      },
      streakDays: 42,
      level: 9
    },
    {
      userId: 102,
      username: 'andrea',
      displayName: 'Andrea Kim',
      profileImageUrl: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg',
      recentAchievement: {
        id: 5,
        name: 'Social Butterfly',
        description: 'Share your progress with 5 friends',
        icon: 'social',
        unlocked: true,
        progress: 5,
        maxProgress: 5,
        unlockedAt: '2025-05-19T10:15:00.000Z',
        category: 'social'
      },
      streakDays: 19,
      level: 6
    },
    {
      userId: 103,
      username: 'bella',
      displayName: 'Bella Taylor',
      profileImageUrl: 'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg',
      streakDays: 14,
      level: 5
    }
  ];
};

// Gamification main component
const Gamification: React.FC = () => {
  const { toast } = useToast();
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [streak, setStreak] = useState<Streak | null>(null);
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [points, setPoints] = useState<UserPoints | null>(null);
  const [friends, setFriends] = useState<FriendActivity[]>([]);
  
  // For demo purposes, this would typically come from a real API
  const { isLoading, error } = useQuery({
    queryKey: ['/api/gamification'],
    queryFn: async () => {
      // In a real app, this would be an API call 
      // For now, we'll use the mock data
      setAchievements(generateMockAchievements());
      setStreak(generateMockStreak());
      setChallenges(generateMockChallenges());
      setPoints(generateMockPoints());
      setFriends(generateMockFriends());
      
      return { success: true };
    },
  });

  const handleShareProgress = () => {
    toast({
      title: "Progress Shared!",
      description: "Your friends will be notified of your achievements.",
    });
  };

  const handleClaimReward = (challengeId: number) => {
    // In a real app, this would involve an API call
    setChallenges(challenges.map(challenge => 
      challenge.id === challengeId 
        ? { ...challenge, completed: true } 
        : challenge
    ));
    
    toast({
      title: "Reward Claimed!",
      description: "Points have been added to your account.",
    });
    
    // Update points
    if (points) {
      setPoints({
        ...points,
        total: points.total + 300,
      });
    }
  };

  // Filter achievements by category
  const getAchievementsByCategory = (category: Achievement['category']) => {
    return achievements.filter(a => a.category === category);
  };

  // Progress bar for level
  const levelProgress = points ? (points.total / points.nextLevelAt) * 100 : 0;

  // Icon renderer based on string name
  const renderIcon = (iconName: string, className = "h-6 w-6") => {
    switch (iconName) {
      case 'boot':
        return <Zap className={className} />;
      case 'posture':
        return <ArrowUpRight className={className} />;
      case 'activity':
        return <Zap className={className} />;
      case 'firmware':
        return <Zap className={className} />;
      case 'social':
        return <Users className={className} />;
      case 'sleep':
        return <Moon className={className} />;
      case 'temperature':
        return <Thermometer className={className} />;
      case 'yoga':
        return <Activity className={className} />;
      case 'presets':
        return <Settings className={className} />;
      case 'streak':
        return <Flame className={className} />;
      case 'workout':
        return <Dumbbell className={className} />;
      default:
        return <Award className={className} />;
    }
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Your Progress</CardTitle>
          <CardDescription>Loading achievements and challenges...</CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center p-6">
          <div className="animate-pulse space-y-4 w-full">
            <div className="h-4 bg-muted rounded w-3/4"></div>
            <div className="h-12 bg-muted rounded"></div>
            <div className="h-4 bg-muted rounded w-1/2"></div>
            <div className="grid grid-cols-3 gap-4">
              <div className="h-24 bg-muted rounded"></div>
              <div className="h-24 bg-muted rounded"></div>
              <div className="h-24 bg-muted rounded"></div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Your Progress</CardTitle>
          <CardDescription>Unable to load achievements and challenges</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-center text-destructive">
            There was an error loading your progress. Please try again later.
          </p>
        </CardContent>
        <CardFooter>
          <Button className="w-full" variant="outline">Retry</Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Points and Level */}
      <Card className="bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-950 dark:to-purple-950">
        <CardContent className="pt-6">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="text-2xl font-bold">Level {points?.level}</h3>
              <p className="text-sm text-muted-foreground">{points?.total} total points</p>
            </div>
            <div>
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button onClick={handleShareProgress} size="sm" className="flex gap-2">
                  <Share2 className="h-4 w-4" />
                  Share
                </Button>
              </motion.div>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span>Progress to Level {points ? points.level + 1 : '?'}</span>
              <span>{points?.total} / {points?.nextLevelAt}</span>
            </div>
            <Progress value={levelProgress} className="h-2" />
          </div>
          <div className="mt-4 bg-card rounded-md p-3">
            <h4 className="text-sm font-medium mb-2">Daily Points: +{points?.dailyEarned}</h4>
            <div className="text-xs text-muted-foreground">
              Keep using your EmpowerLift to earn more points!
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Current Streak */}
      {streak && (
        <Card>
          <CardHeader className="pb-3">
            <div className="flex justify-between items-center">
              <CardTitle className="text-xl">Your Activity Streak</CardTitle>
              <Badge variant={streak.active ? 'default' : 'outline'} className={streak.active ? 'bg-orange-500' : ''}>
                {streak.active ? 'Active' : 'Inactive'}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-center">
              <div className="text-center">
                <h4 className="text-sm font-medium text-muted-foreground">Current</h4>
                <div className="flex items-center gap-2 mt-1">
                  <Flame className="h-5 w-5 text-orange-500" />
                  <span className="text-3xl font-bold">{streak.current}</span>
                  <span className="text-sm text-muted-foreground">days</span>
                </div>
              </div>
              
              <Separator orientation="vertical" className="h-16" />
              
              <div className="text-center">
                <h4 className="text-sm font-medium text-muted-foreground">Longest</h4>
                <div className="flex items-center gap-2 mt-1">
                  <Trophy className="h-5 w-5 text-amber-500" />
                  <span className="text-3xl font-bold">{streak.longest}</span>
                  <span className="text-sm text-muted-foreground">days</span>
                </div>
              </div>
              
              <Separator orientation="vertical" className="h-16" />
              
              <div className="text-center">
                <h4 className="text-sm font-medium text-muted-foreground">Last Active</h4>
                <div className="flex items-center gap-2 mt-1">
                  <Calendar className="h-5 w-5 text-blue-500" />
                  <span className="text-xl font-medium">Today</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Active Challenges */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-yellow-500" />
            Active Challenges
          </CardTitle>
          <CardDescription>
            Complete challenges to earn points and badges
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {challenges.map(challenge => (
              <div key={challenge.id} className="border rounded-lg p-4 bg-card">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-medium">{challenge.name}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{challenge.description}</p>
                  </div>
                  <Badge variant={challenge.progress >= challenge.goal ? 'default' : 'outline'}>
                    {challenge.progress >= challenge.goal ? 'Complete!' : 'In Progress'}
                  </Badge>
                </div>
                
                <div className="mt-4 space-y-2">
                  <div className="flex justify-between text-xs">
                    <span>Progress</span>
                    <span>{challenge.progress} / {challenge.goal}</span>
                  </div>
                  <Progress 
                    value={(challenge.progress / challenge.goal) * 100} 
                    className="h-2" 
                  />
                </div>
                
                <div className="mt-4 flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Trophy className="h-4 w-4 text-yellow-500" />
                    <span className="text-sm font-medium">
                      Reward: {challenge.reward.points} points
                      {challenge.reward.badge && ` + "${challenge.reward.badge}" Badge`}
                    </span>
                  </div>
                  
                  {challenge.progress >= challenge.goal && !challenge.completed && (
                    <Button 
                      size="sm" 
                      onClick={() => handleClaimReward(challenge.id)}
                    >
                      Claim Reward
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Achievements */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Medal className="h-5 w-5 text-amber-500" />
            Achievements
          </CardTitle>
          <CardDescription>
            Track your progress and unlock badges
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList className="grid grid-cols-5">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
              <TabsTrigger value="health">Health</TabsTrigger>
              <TabsTrigger value="consistency">Consistency</TabsTrigger>
              <TabsTrigger value="social">Social</TabsTrigger>
            </TabsList>
            
            <TabsContent value="all" className="mt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {achievements.map(achievement => (
                  <motion.div
                    key={achievement.id}
                    whileHover={{ y: -5 }}
                    className={`border rounded-lg p-4 ${achievement.unlocked ? 'bg-accent bg-opacity-30' : 'bg-card'}`}
                  >
                    <div className="flex gap-4">
                      <div className={`p-3 rounded-full ${achievement.unlocked ? 'bg-primary' : 'bg-muted'}`}>
                        {renderIcon(achievement.icon, "h-6 w-6 text-primary-foreground")}
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between">
                          <h4 className="font-medium">
                            {achievement.name}
                          </h4>
                          {achievement.unlocked && (
                            <Badge variant="default" className="bg-green-500">Unlocked</Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{achievement.description}</p>
                        
                        <div className="mt-2 space-y-1">
                          <div className="flex justify-between text-xs">
                            <span>Progress</span>
                            <span>{achievement.progress} / {achievement.maxProgress}</span>
                          </div>
                          <Progress 
                            value={(achievement.progress / achievement.maxProgress) * 100} 
                            className="h-1.5" 
                          />
                        </div>
                        
                        {achievement.unlocked && achievement.unlockedAt && (
                          <p className="text-xs text-muted-foreground mt-2">
                            Unlocked on {new Date(achievement.unlockedAt).toLocaleDateString()}
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="activity" className="mt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {getAchievementsByCategory('activity').map(achievement => (
                  <motion.div
                    key={achievement.id}
                    whileHover={{ y: -5 }}
                    className={`border rounded-lg p-4 ${achievement.unlocked ? 'bg-accent bg-opacity-30' : 'bg-card'}`}
                  >
                    <div className="flex gap-4">
                      <div className={`p-3 rounded-full ${achievement.unlocked ? 'bg-primary' : 'bg-muted'}`}>
                        {renderIcon(achievement.icon, "h-6 w-6 text-primary-foreground")}
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between">
                          <h4 className="font-medium">
                            {achievement.name}
                          </h4>
                          {achievement.unlocked && (
                            <Badge variant="default" className="bg-green-500">Unlocked</Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{achievement.description}</p>
                        
                        <div className="mt-2 space-y-1">
                          <div className="flex justify-between text-xs">
                            <span>Progress</span>
                            <span>{achievement.progress} / {achievement.maxProgress}</span>
                          </div>
                          <Progress 
                            value={(achievement.progress / achievement.maxProgress) * 100} 
                            className="h-1.5" 
                          />
                        </div>
                        
                        {achievement.unlocked && achievement.unlockedAt && (
                          <p className="text-xs text-muted-foreground mt-2">
                            Unlocked on {new Date(achievement.unlockedAt).toLocaleDateString()}
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </TabsContent>
            
            {['health', 'consistency', 'social'].map(category => (
              <TabsContent key={category} value={category} className="mt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {getAchievementsByCategory(category as Achievement['category']).map(achievement => (
                    <motion.div
                      key={achievement.id}
                      whileHover={{ y: -5 }}
                      className={`border rounded-lg p-4 ${achievement.unlocked ? 'bg-accent bg-opacity-30' : 'bg-card'}`}
                    >
                      <div className="flex gap-4">
                        <div className={`p-3 rounded-full ${achievement.unlocked ? 'bg-primary' : 'bg-muted'}`}>
                          {renderIcon(achievement.icon, "h-6 w-6 text-primary-foreground")}
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between">
                            <h4 className="font-medium">
                              {achievement.name}
                            </h4>
                            {achievement.unlocked && (
                              <Badge variant="default" className="bg-green-500">Unlocked</Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">{achievement.description}</p>
                          
                          <div className="mt-2 space-y-1">
                            <div className="flex justify-between text-xs">
                              <span>Progress</span>
                              <span>{achievement.progress} / {achievement.maxProgress}</span>
                            </div>
                            <Progress 
                              value={(achievement.progress / achievement.maxProgress) * 100} 
                              className="h-1.5" 
                            />
                          </div>
                          
                          {achievement.unlocked && achievement.unlockedAt && (
                            <p className="text-xs text-muted-foreground mt-2">
                              Unlocked on {new Date(achievement.unlockedAt).toLocaleDateString()}
                            </p>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>

      {/* Friend Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-blue-500" />
            Friend Activity
          </CardTitle>
          <CardDescription>
            See what your friends are achieving
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {friends.map(friend => (
              <div key={friend.userId} className="flex items-center gap-4 p-3 border rounded-lg bg-card">
                <div className="relative">
                  {friend.profileImageUrl ? (
                    <img 
                      src={friend.profileImageUrl} 
                      alt={friend.displayName || friend.username} 
                      className="w-12 h-12 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center">
                      <span className="text-lg font-medium">
                        {(friend.displayName || friend.username).charAt(0).toUpperCase()}
                      </span>
                    </div>
                  )}
                  <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs">
                    {friend.level}
                  </div>
                </div>
                
                <div className="flex-1">
                  <h4 className="font-medium">{friend.displayName || friend.username}</h4>
                  <div className="flex items-center gap-2 text-sm">
                    <Flame className="h-4 w-4 text-orange-500" />
                    <span>{friend.streakDays} day streak</span>
                  </div>
                </div>
                
                {friend.recentAchievement && (
                  <div className="bg-accent bg-opacity-50 p-2 rounded-lg">
                    <div className="text-xs font-medium">Recently unlocked:</div>
                    <div className="flex items-center gap-1 mt-1">
                      <Award className="h-3 w-3 text-amber-500" />
                      <span className="text-sm">{friend.recentAchievement.name}</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
        <CardFooter>
          <Button variant="outline" className="w-full">Invite Friends</Button>
        </CardFooter>
      </Card>
    </div>
  );
};

// Icons that would be missing in lucide-react but needed for this component
const Moon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

const Thermometer: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" />
  </svg>
);

const Activity: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
  </svg>
);

const Settings: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const Dumbbell: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M6 5 A1 1 0 0 1 5 6 A1 1 0 0 1 4 5 A1 1 0 0 1 6 5 z" />
    <path d="M6 19 A1 1 0 0 1 5 20 A1 1 0 0 1 4 19 A1 1 0 0 1 6 19 z" />
    <path d="M20 5 A1 1 0 0 1 19 6 A1 1 0 0 1 18 5 A1 1 0 0 1 20 5 z" />
    <path d="M20 19 A1 1 0 0 1 19 20 A1 1 0 0 1 18 19 A1 1 0 0 1 20 19 z" />
    <path d="M5 6h14M5 18h14"/>
    <path d="M9 5v14M15 5v14"/>
  </svg>
);

export default Gamification;