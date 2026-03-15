import React from 'react';
import { Link } from "wouter";
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Award, Medal, Flame, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';

// Simple achievement highlight widget for the Home page
interface AchievementWidgetProps {
  className?: string;
}

const AchievementWidget: React.FC<AchievementWidgetProps> = ({ className }) => {
  // Mock data for the widget
  const streak = {
    current: 21,
    active: true
  };
  
  const recentAchievements = [
    {
      id: 1,
      name: 'First Steps',
      description: 'Wear your EmpowerLift for a full day',
      progress: 100,
      unlocked: true
    },
    {
      id: 9,
      name: 'Preset Master',
      description: 'Create 5 custom presets for different activities',
      progress: 100,
      unlocked: true
    }
  ];
  
  const inProgressAchievements = [
    {
      id: 2,
      name: 'Perfect Posture',
      description: 'Maintain optimal shoulder effort level for 7 days',
      progress: 57, // 4/7 = 57%
      unlocked: false
    },
    {
      id: 8,
      name: 'Yoga Pro',
      description: 'Complete 20 yoga sessions with optimal comfort',
      progress: 85, // 17/20 = 85%
      unlocked: false
    }
  ];

  return (
    <Card className={`overflow-hidden ${className || ""}`}>
      <CardContent className="p-0">
        <div className="p-4 bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-950 dark:to-purple-950">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Medal className="h-5 w-5 text-amber-500" />
              <h3 className="font-semibold">Your Progress</h3>
            </div>
            
            <div className="flex items-center gap-2">
              <Flame className="h-5 w-5 text-orange-500" />
              <span className="font-semibold">{streak.current} day streak</span>
              {streak.active && (
                <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100">
                  Active
                </Badge>
              )}
            </div>
          </div>
        </div>
        
        <div className="p-4">
          {/* Recently unlocked */}
          {recentAchievements.length > 0 && (
            <div className="mb-4">
              <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
                <Award className="h-4 w-4 text-amber-500" />
                Recent Achievements
              </h4>
              <div className="space-y-2">
                {recentAchievements.map(achievement => (
                  <motion.div 
                    key={achievement.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-accent bg-opacity-30 p-2 rounded-lg flex justify-between items-center"
                  >
                    <div>
                      <div className="font-medium text-sm">{achievement.name}</div>
                      <div className="text-xs text-muted-foreground">{achievement.description}</div>
                    </div>
                    <Badge className="bg-green-500">Unlocked</Badge>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
          
          {/* In progress */}
          {inProgressAchievements.length > 0 && (
            <div>
              <h4 className="text-sm font-medium mb-2">In Progress</h4>
              <div className="space-y-3">
                {inProgressAchievements.map(achievement => (
                  <div key={achievement.id} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span>{achievement.name}</span>
                      <span>{achievement.progress}%</span>
                    </div>
                    <Progress value={achievement.progress} className="h-1.5" />
                  </div>
                ))}
              </div>
            </div>
          )}
          
          <div className="mt-4">
            <Link href="/achievements">
              <Button variant="ghost" className="w-full flex justify-between items-center" asChild>
                <div>
                  <span>View all achievements</span>
                  <ArrowRight className="h-4 w-4 ml-2" />
                </div>
              </Button>
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AchievementWidget;