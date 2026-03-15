import React, { FC } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart } from "@/components/ui/chart";
import { Badge } from "@/components/ui/badge";

// Generate detailed step data for analysis
const generateStepHistoryData = () => {
  const today = new Date();
  const activitySegments = [];
  
  // Morning walking (7:30 - 8:15 AM)
  activitySegments.push({
    startTime: "07:30",
    endTime: "08:15",
    duration: 45, // minutes
    steps: 4250,
    pace: 94, // steps per minute
    distance: 3.2, // km
    calories: 180,
    leftLift: 45,
    rightLift: 45,
    preset: "Walking",
    activityType: "Walking"
  });
  
  // Lunch break walk (12:15 - 12:45 PM)
  activitySegments.push({
    startTime: "12:15",
    endTime: "12:45",
    duration: 30, // minutes
    steps: 3400,
    pace: 113, // steps per minute
    distance: 2.6, // km
    calories: 145,
    leftLift: 45,
    rightLift: 45,
    preset: "Walking",
    activityType: "Walking"
  });
  
  // Evening run (5:30 - 6:15 PM)
  activitySegments.push({
    startTime: "17:30",
    endTime: "18:15",
    duration: 45, // minutes
    steps: 5950,
    pace: 132, // steps per minute
    distance: 4.8, // km
    calories: 320,
    leftLift: 80,
    rightLift: 80,
    preset: "Running",
    activityType: "Running"
  });
  
  // Hourly step breakdown
  const hourlySteps = Array(24).fill(0).map((_, hour) => {
    // Morning routine (7-9 AM)
    if (hour >= 7 && hour < 9) {
      return {
        hour: `${hour}:00`,
        steps: hour === 7 ? 2800 : 1450,
        lift: 45,
        preset: "Walking"
      };
    } 
    // Lunch break walk (12-1 PM)
    else if (hour >= 12 && hour < 13) {
      return {
        hour: `${hour}:00`,
        steps: 3400,
        lift: 45,
        preset: "Walking"
      };
    }
    // Evening exercise (5-7 PM)
    else if (hour >= 17 && hour < 19) {
      return {
        hour: `${hour}:00`,
        steps: hour === 17 ? 3200 : 2750,
        lift: 80,
        preset: "Running"
      };
    }
    // Regular daytime movement (9-5 excluding lunch)
    else if ((hour >= 9 && hour < 12) || (hour >= 13 && hour < 17)) {
      return {
        hour: `${hour}:00`,
        steps: 200 + Math.floor(Math.random() * 300),
        lift: 60,
        preset: "Work Day"
      };
    }
    // Evening relaxation
    else if (hour >= 19 && hour < 22) {
      return {
        hour: `${hour}:00`,
        steps: 300 + Math.floor(Math.random() * 200),
        lift: 40,
        preset: "Evening Comfort"
      };
    }
    // Minimal night movement
    else {
      return {
        hour: `${hour}:00`,
        steps: Math.floor(Math.random() * 50),
        lift: 20,
        preset: "Relaxation"
      };
    }
  });
  
  // Calculate totals
  const totalSteps = hourlySteps.reduce((sum, data) => sum + data.steps, 0);
  const totalCalories = Math.round(totalSteps * 0.04);
  const totalDistance = (totalSteps * 0.0007).toFixed(1);
  
  return {
    activitySegments,
    hourlySteps,
    totalSteps,
    totalCalories,
    totalDistance
  };
};

interface StepHistoryDetailProps {
  className?: string;
}

const StepHistoryDetail: FC<StepHistoryDetailProps> = ({ className }) => {
  const { activitySegments, hourlySteps, totalSteps, totalCalories, totalDistance } = generateStepHistoryData();
  
  return (
    <div className={className}>
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Step History & Lift Settings</CardTitle>
          <CardDescription>
            Your activity details and corresponding EmpowerLift support
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="overview">Steps Overview</TabsTrigger>
              <TabsTrigger value="activities">Activity Details</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-muted rounded-lg p-4 text-center">
                  <div className="text-sm text-muted-foreground">Total Steps</div>
                  <div className="text-2xl font-semibold">{totalSteps.toLocaleString()}</div>
                </div>
                <div className="bg-muted rounded-lg p-4 text-center">
                  <div className="text-sm text-muted-foreground">Distance</div>
                  <div className="text-2xl font-semibold">{totalDistance} km</div>
                </div>
                <div className="bg-muted rounded-lg p-4 text-center">
                  <div className="text-sm text-muted-foreground">Calories</div>
                  <div className="text-2xl font-semibold">{totalCalories}</div>
                </div>
              </div>
              
              <div className="h-64 mb-6">
                <BarChart 
                  data={hourlySteps.filter(d => d.steps > 0)} // Only hours with steps
                  index="hour"
                  categories={["steps"]}
                  colors={["#22c55e"]}
                  valueFormatter={(v) => `${v.toLocaleString()} steps`}
                  showLegend={false}
                  showXAxis={true}
                  showYAxis={true}
                />
              </div>
              
              <div>
                <h3 className="text-lg font-medium mb-3">Lift Settings During Activity</h3>
                <div className="space-y-2">
                  {hourlySteps
                    .filter(d => d.steps > 500) // Only significant activity periods
                    .map((segment, idx) => (
                    <div key={idx} className="bg-muted rounded-lg p-3 flex items-center justify-between">
                      <div>
                        <div className="font-medium">{segment.hour}</div>
                        <div className="text-sm text-muted-foreground">
                          {segment.steps.toLocaleString()} steps
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="bg-primary/10 text-primary text-xs px-2 py-1 rounded">
                          {segment.preset}
                        </div>
                        <div className="text-sm font-medium">
                          <span className="text-pink-600">{segment.lift}%</span> lift
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="activities">
              <div className="space-y-4">
                {activitySegments.map((activity, idx) => (
                  <div key={idx} className="border rounded-lg overflow-hidden">
                    <div className="bg-muted p-4 flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">{activity.activityType}</h3>
                        <div className="text-sm text-muted-foreground">
                          {activity.startTime} - {activity.endTime} ({activity.duration} min)
                        </div>
                      </div>
                      <Badge variant="outline" className="text-primary border-primary">
                        {activity.preset} Preset
                      </Badge>
                    </div>
                    
                    <div className="p-4">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <div className="text-center">
                          <div className="text-sm text-muted-foreground">Steps</div>
                          <div className="font-semibold">{activity.steps.toLocaleString()}</div>
                        </div>
                        <div className="text-center">
                          <div className="text-sm text-muted-foreground">Distance</div>
                          <div className="font-semibold">{activity.distance} km</div>
                        </div>
                        <div className="text-center">
                          <div className="text-sm text-muted-foreground">Pace</div>
                          <div className="font-semibold">{activity.pace} steps/min</div>
                        </div>
                        <div className="text-center">
                          <div className="text-sm text-muted-foreground">Calories</div>
                          <div className="font-semibold">{activity.calories}</div>
                        </div>
                      </div>
                      
                      <div className="bg-muted/40 p-3 rounded-lg">
                        <div className="text-sm mb-2">EmpowerLift Setting During Activity:</div>
                        <div className="font-medium text-center">
                          L: <span className="text-pink-600">{activity.leftLift}%</span> | 
                          R: <span className="text-pink-600">{activity.rightLift}%</span>
                        </div>
                        <div className="text-xs text-center text-muted-foreground mt-1">
                          {activity.activityType === "Running" 
                            ? "High support setting - optimal for high-impact activities" 
                            : "Moderate support setting - optimal for walking and daily activities"}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default StepHistoryDetail;