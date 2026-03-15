import React, { FC } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { LineChart } from "@/components/ui/chart";

// Generate mock heart rate data for UI development
const generateHeartRateData = () => {
  const today = new Date();
  const hourlyData = [];
  
  // Current heart rate (this would come from a real sensor in production)
  const currentHeartRate = 72 + Math.floor(Math.random() * 10);
  let totalHeartRate = 0;
  let readingCount = 0;
  let maxHeartRate = 0;
  let minHeartRate = 200;
  
  // Generate hourly heart rate data
  for (let i = 0; i < 24; i++) {
    const hour = i;
    let heartRate = 0;
    let lift = 0;
    
    // Morning routine/exercise (7-9 AM)
    if (hour >= 7 && hour < 9) {
      heartRate = 110 + Math.floor(Math.random() * 25);
      lift = 45; // Walking preset
    } 
    // Lunch break walk (12-1 PM)
    else if (hour >= 12 && hour < 13) {
      heartRate = 100 + Math.floor(Math.random() * 20);
      lift = 45; // Walking preset
    }
    // Evening exercise (5-7 PM)
    else if (hour >= 17 && hour < 19) {
      heartRate = 140 + Math.floor(Math.random() * 30);
      lift = 80; // Running preset
    }
    // Regular daytime (9-5 excluding lunch)
    else if ((hour >= 9 && hour < 12) || (hour >= 13 && hour < 17)) {
      heartRate = 65 + Math.floor(Math.random() * 15);
      lift = 60; // Work Day preset
    }
    // Evening relaxation
    else if (hour >= 19 && hour < 22) {
      heartRate = 60 + Math.floor(Math.random() * 10);
      lift = 40; // Evening Comfort preset
    }
    // Sleep/rest
    else {
      heartRate = 55 + Math.floor(Math.random() * 10);
      lift = 20; // Relaxation preset
    }
    
    if (heartRate > 0) {
      totalHeartRate += heartRate;
      readingCount++;
      maxHeartRate = Math.max(maxHeartRate, heartRate);
      minHeartRate = Math.min(minHeartRate, heartRate);
    }
    
    hourlyData.push({
      hour: `${hour.toString().padStart(2, '0')}:00`,
      heartRate,
      lift,
      timeOfDay: hour < 12 ? 'Morning' : hour < 18 ? 'Afternoon' : 'Evening'
    });
  }
  
  // Calculate metrics
  const avgHeartRate = Math.round(readingCount > 0 ? totalHeartRate / readingCount : 0);
  const restingHeartRate = Math.min(...hourlyData.filter(d => d.heartRate > 0).map(d => d.heartRate));
  
  // Get zone information
  const getZoneInfo = (rate: number) => {
    if (rate < 60) return { zone: 'Rest', color: 'bg-blue-100 text-blue-800' };
    if (rate < 100) return { zone: 'Light Activity', color: 'bg-green-100 text-green-800' };
    if (rate < 140) return { zone: 'Cardio', color: 'bg-yellow-100 text-yellow-800' };
    return { zone: 'Peak', color: 'bg-red-100 text-red-800' };
  };
  
  const currentZone = getZoneInfo(currentHeartRate);
  
  return {
    hourlyData,
    currentHeartRate,
    avgHeartRate,
    maxHeartRate,
    minHeartRate,
    restingHeartRate,
    currentZone
  };
};

interface HeartRateMonitorProps {
  className?: string;
}

const HeartRateMonitor: FC<HeartRateMonitorProps> = ({ className }) => {
  const { 
    hourlyData, 
    currentHeartRate, 
    avgHeartRate, 
    maxHeartRate, 
    minHeartRate,
    restingHeartRate,
    currentZone
  } = generateHeartRateData();
  
  const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  
  // Filter data for active heart rate periods only
  const activeHourData = hourlyData.filter(d => d.heartRate > 0);
  
  // Calculate healthy range for display
  const healthyMin = 60;
  const healthyMax = 100;
  const healthyRange = `${healthyMin}-${healthyMax}`;
  
  // Progress percentage (0-100) out of max possible HR for visualization
  const maxPossibleHR = 220;
  const hrProgress = (currentHeartRate / maxPossibleHR) * 100;
  
  return (
    <div className={className}>
      <Card>
        <CardHeader>
          <CardTitle className="flex justify-between items-center">
            <span>Heart Rate</span>
            <span className="text-sm text-muted-foreground">{currentTime}</span>
          </CardTitle>
          <CardDescription>Real-time heart rate with EmpowerLift support</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1">
              <div className="text-center mb-4">
                <div className="text-4xl font-bold text-primary-dark">{currentHeartRate}</div>
                <div className="text-sm text-muted-foreground">BPM</div>
                <div className={`text-xs font-medium px-2.5 py-1 rounded-full inline-block mt-2 ${currentZone.color}`}>
                  {currentZone.zone}
                </div>
              </div>
              
              <Progress value={hrProgress} className="h-3 mb-2" />
              <div className="flex justify-between text-xs text-muted-foreground mb-6">
                <span>0</span>
                <span>{healthyRange}</span>
                <span>{maxPossibleHR}</span>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="bg-muted rounded-lg p-4 text-center">
                  <div className="text-sm text-muted-foreground">Resting HR</div>
                  <div className="text-2xl font-semibold">{restingHeartRate}</div>
                </div>
                <div className="bg-muted rounded-lg p-4 text-center">
                  <div className="text-sm text-muted-foreground">Average HR</div>
                  <div className="text-2xl font-semibold">{avgHeartRate}</div>
                </div>
              </div>
            </div>
            
            <div className="flex-1 h-40 md:h-auto">
              <LineChart 
                data={activeHourData.slice(-8)} // Last 8 active periods
                index="hour"
                categories={["heartRate"]}
                colors={["#ef4444"]}
                valueFormatter={(v) => `${v} BPM`}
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

export default HeartRateMonitor;