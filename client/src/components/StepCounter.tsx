import React, { FC } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { BarChart, LineChart } from "@/components/ui/chart";

// Sample step data generation - in production, this would come from an actual fitness API
const generateStepData = () => {
  const today = new Date();
  const hourlyData = [];
  
  // Goal: 10,000 steps per day
  const dailyGoal = 10000;
  let totalSteps = 0;
  let totalCalories = 0;
  
  // Generate hourly step data
  for (let i = 0; i < 24; i++) {
    const hour = i;
    let steps = 0;
    let lift = 0;
    
    // Morning routine (7-9 AM)
    if (hour >= 7 && hour < 9) {
      steps = 800 + Math.floor(Math.random() * 400);
      lift = 45; // Walking preset
    } 
    // Lunch break walk (12-1 PM)
    else if (hour >= 12 && hour < 13) {
      steps = 1200 + Math.floor(Math.random() * 600);
      lift = 45; // Walking preset
    }
    // Evening exercise (5-7 PM)
    else if (hour >= 17 && hour < 19) {
      steps = 2000 + Math.floor(Math.random() * 1000);
      lift = 80; // Running preset
    }
    // Regular daytime movement (9-5 excluding lunch)
    else if ((hour >= 9 && hour < 12) || (hour >= 13 && hour < 17)) {
      steps = 200 + Math.floor(Math.random() * 300);
      lift = 60; // Work Day preset
    }
    // Evening relaxation
    else if (hour >= 19 && hour < 22) {
      steps = 300 + Math.floor(Math.random() * 200);
      lift = 40; // Evening Comfort preset
    }
    // Minimal night movement
    else {
      steps = Math.floor(Math.random() * 50);
      lift = 20; // Relaxation preset
    }
    
    // Calculate calories (simplified formula)
    const calories = Math.round(steps * 0.04);
    totalSteps += steps;
    totalCalories += calories;
    
    hourlyData.push({
      hour: `${hour.toString().padStart(2, '0')}:00`,
      steps,
      calories,
      lift,
      timeOfDay: hour < 12 ? 'Morning' : hour < 18 ? 'Afternoon' : 'Evening'
    });
  }
  
  // For the current hour, only count a portion of the steps based on current minute
  const currentHour = today.getHours();
  const currentMin = today.getMinutes();
  const currentHourIndex = hourlyData.findIndex(d => parseInt(d.hour) === currentHour);
  
  if (currentHourIndex !== -1) {
    const ratio = currentMin / 60;
    hourlyData[currentHourIndex].steps = Math.floor(hourlyData[currentHourIndex].steps * ratio);
    hourlyData[currentHourIndex].calories = Math.floor(hourlyData[currentHourIndex].calories * ratio);
    
    // Adjust totals
    totalSteps = hourlyData.reduce((sum, data) => sum + data.steps, 0);
    totalCalories = hourlyData.reduce((sum, data) => sum + data.calories, 0);
  }
  
  return {
    hourlyData,
    totalSteps,
    totalCalories,
    dailyGoal,
    progress: (totalSteps / dailyGoal) * 100
  };
};

interface StepCounterProps {
  className?: string;
}

const StepCounter: FC<StepCounterProps> = ({ className }) => {
  const { hourlyData, totalSteps, totalCalories, dailyGoal, progress } = generateStepData();
  
  const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  
  // Get data for active hours only (steps > 0)
  const activeHourData = hourlyData.filter(d => d.steps > 0);
  
  // Find the current lifting setting
  const currentHour = new Date().getHours();
  const currentHourData = hourlyData.find(d => parseInt(d.hour) === currentHour) || hourlyData[0];
  const currentLift = currentHourData.lift;
  
  return (
    <div className={className}>
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex justify-between items-center">
            <span>Today's Steps</span>
            <span className="text-sm text-muted-foreground">{currentTime}</span>
          </CardTitle>
          <CardDescription>Your daily activity with EmpowerLift support</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1">
              <div className="text-center mb-4">
                <div className="text-3xl font-bold text-primary">{totalSteps.toLocaleString()}</div>
                <div className="text-sm text-muted-foreground">of {dailyGoal.toLocaleString()} steps</div>
              </div>
              
              <Progress value={progress} className="h-3 mb-2" />
              
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="bg-muted rounded-lg p-4 text-center">
                  <div className="text-sm text-muted-foreground">Calories</div>
                  <div className="text-2xl font-semibold">{totalCalories}</div>
                </div>
                <div className="bg-muted rounded-lg p-4 text-center">
                  <div className="text-sm text-muted-foreground">Current Setting</div>
                  <div className="text-2xl font-semibold text-pink-600">{currentLift}%</div>
                </div>
              </div>
            </div>
            
            <div className="flex-1 h-40 md:h-auto">
              <LineChart 
                data={activeHourData.slice(-8)} // Last 8 active periods
                index="hour"
                categories={["steps"]}
                colors={["#22c55e"]}
                valueFormatter={(v) => `${v.toLocaleString()} steps`}
                showLegend={false}
                showXAxis={true}
                showYAxis={true}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default StepCounter;