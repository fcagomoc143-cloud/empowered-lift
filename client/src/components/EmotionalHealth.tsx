import React, { useState, useEffect } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { CircularProgressbarWithChildren, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { useQuery } from '@tanstack/react-query';
import { getMockLatestReading } from './MockData';

interface EmotionalState {
  name: string;
  description: string;
  color: string;
  icon: string;
  range: [number, number]; // Min and max values for this state
}

const EmotionalHealth: React.FC = () => {
  // Define emotional states from stress to ecstasy
  const emotionalStates: EmotionalState[] = [
    {
      name: "Sweet Release",
      description: "Pure bliss and euphoria - you're experiencing life at its fullest!",
      color: "#ff6ec7",
      icon: "✨",
      range: [85, 100]
    },
    {
      name: "Butterfly Frenzy",
      description: "Excitement and anticipation - your heart is fluttering with joy!",
      color: "#c77dff",
      icon: "🦋",
      range: [65, 84]
    },
    {
      name: "Calm Waters",
      description: "Centered and peaceful - you're in your flow state.",
      color: "#7b2cbf",
      icon: "🌊",
      range: [40, 64]
    },
    {
      name: "Pressure Cooker",
      description: "High stress or tension - time to take a deep breath.",
      color: "#5a189a",
      icon: "🔥",
      range: [0, 39]
    }
  ];

  // Get mock data (in a real app, this would come from sensor readings)
  const mockReading = getMockLatestReading();
  
  // Calculate emotional health score based on device readings
  // This is a placeholder algorithm that would be refined based on actual data correlations
  const calculateEmotionalScore = (): number => {
    // Simplified algorithm - in a real app this would be more sophisticated
    // and based on multiple signals like heart rate variability, temperature variations,
    // movement patterns, tension readings, etc.
    
    // Get values from mock data
    const heartRate = mockReading.heartRate || 70;
    const swayLevel = mockReading.swayLevel || 30;
    const shoulderEffort = mockReading.shoulderEffortLevel || 25;
    const strapTension = mockReading.strapTension || 40;
    const isResting = mockReading.isAtRest;
    
    // Higher heart rate generally correlates with stress unless during activity
    let heartRateScore = isResting 
      ? Math.max(0, 100 - (heartRate - 60) * 2) 
      : 50; // During activity, heart rate is not as strongly correlated
    
    // Lower sway can indicate tension (unless specific activity requires it)
    let swayScore = Math.min(100, swayLevel * 2);
    
    // Higher shoulder effort often correlates with stress
    let shoulderScore = Math.max(0, 100 - shoulderEffort * 2);
    
    // Higher strap tension often means tightness/stress
    let tensionScore = Math.max(0, 100 - strapTension * 1.5);
    
    // Calculate weighted average
    const overallScore = (
      (heartRateScore * 0.3) + 
      (swayScore * 0.2) + 
      (shoulderScore * 0.25) + 
      (tensionScore * 0.25)
    );
    
    return Math.round(overallScore);
  };

  const [emotionalScore, setEmotionalScore] = useState(calculateEmotionalScore());
  
  // Every 5 seconds, recalculate the emotional score (simulating real-time updates)
  useEffect(() => {
    const intervalId = setInterval(() => {
      // Add a little randomness to make it interesting for the demo
      const baseScore = calculateEmotionalScore();
      const randomVariation = Math.floor(Math.random() * 10) - 5; // -5 to +5
      setEmotionalScore(Math.min(100, Math.max(0, baseScore + randomVariation)));
    }, 5000);
    
    return () => clearInterval(intervalId);
  }, []);
  
  // Find the current emotional state based on the score
  const getCurrentEmotionalState = (): EmotionalState => {
    return emotionalStates.find(state => 
      emotionalScore >= state.range[0] && emotionalScore <= state.range[1]
    ) || emotionalStates[0]; // Fallback to first state
  };
  
  const currentState = getCurrentEmotionalState();
  
  return (
    <Card className="mb-4">
      <CardContent className="pt-6">
        <h3 className="text-lg font-medium mb-3">Estimated Emotional Health</h3>
        <div className="flex items-center">
          <div className="w-24 h-24 mr-4">
            <CircularProgressbarWithChildren 
              value={emotionalScore} 
              strokeWidth={10}
              styles={buildStyles({
                strokeLinecap: 'round',
                pathColor: currentState.color,
                trailColor: '#f3e8ff',
              })}
            >
              <div className="text-2xl">{currentState.icon}</div>
            </CircularProgressbarWithChildren>
          </div>
          
          <div className="flex-1">
            <div className="flex justify-between items-center mb-1">
              <div className="font-semibold text-lg" style={{ color: currentState.color }}>
                {currentState.name}
              </div>
              <div className="text-sm font-medium bg-purple-100 text-purple-800 px-2 py-1 rounded-full">
                {emotionalScore}%
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              {currentState.description}
            </p>
            <div className="mt-2 text-xs text-muted-foreground">
              Based on heart rate, body movements, and strap tension
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default EmotionalHealth;