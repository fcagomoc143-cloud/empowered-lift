import React, { FC } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LineChart, BarChart } from "@/components/ui/chart";
import { Badge } from "@/components/ui/badge";

// Generate detailed heart rate data for analysis
const generateHeartRateHistoryData = () => {
  const activitySegments = [];
  
  // Morning walking (7:30 - 8:15 AM)
  activitySegments.push({
    startTime: "07:30",
    endTime: "08:15",
    duration: 45, // minutes
    avgHeartRate: 118,
    peakHeartRate: 132,
    minHeartRate: 98,
    calories: 180,
    leftLift: 45,
    rightLift: 45,
    preset: "Walking",
    activityType: "Walking",
    zone: "Cardio"
  });
  
  // Lunch break walk (12:15 - 12:45 PM)
  activitySegments.push({
    startTime: "12:15",
    endTime: "12:45",
    duration: 30, // minutes
    avgHeartRate: 108,
    peakHeartRate: 125,
    minHeartRate: 95,
    calories: 145,
    leftLift: 45,
    rightLift: 45,
    preset: "Walking",
    activityType: "Walking",
    zone: "Cardio"
  });
  
  // Evening run (5:30 - 6:15 PM)
  activitySegments.push({
    startTime: "17:30",
    endTime: "18:15",
    duration: 45, // minutes
    avgHeartRate: 152,
    peakHeartRate: 178,
    minHeartRate: 130,
    calories: 320,
    leftLift: 80,
    rightLift: 80,
    preset: "Running",
    activityType: "Running",
    zone: "Peak"
  });
  
  // Hourly heart rate data
  const hourlyData = Array(24).fill(0).map((_, hour) => {
    // Morning routine (7-9 AM)
    if (hour >= 7 && hour < 9) {
      return {
        hour: `${hour}:00`,
        heartRate: hour === 7 ? 118 : 105,
        lift: 45,
        preset: "Walking"
      };
    } 
    // Lunch break walk (12-1 PM)
    else if (hour >= 12 && hour < 13) {
      return {
        hour: `${hour}:00`,
        heartRate: 108,
        lift: 45,
        preset: "Walking"
      };
    }
    // Evening exercise (5-7 PM)
    else if (hour >= 17 && hour < 19) {
      return {
        hour: `${hour}:00`,
        heartRate: hour === 17 ? 152 : 130,
        lift: 80,
        preset: "Running"
      };
    }
    // Regular daytime movement (9-5 excluding lunch)
    else if ((hour >= 9 && hour < 12) || (hour >= 13 && hour < 17)) {
      return {
        hour: `${hour}:00`,
        heartRate: 65 + Math.floor(Math.random() * 10),
        lift: 60,
        preset: "Work Day"
      };
    }
    // Evening relaxation
    else if (hour >= 19 && hour < 22) {
      return {
        hour: `${hour}:00`,
        heartRate: 60 + Math.floor(Math.random() * 8),
        lift: 40,
        preset: "Evening Comfort"
      };
    }
    // Sleep/rest
    else {
      return {
        hour: `${hour}:00`,
        heartRate: 55 + Math.floor(Math.random() * 5),
        lift: 20,
        preset: "Relaxation"
      };
    }
  });
  
  // Calculate heart rate zones
  const timeInZones = {
    rest: hourlyData.filter(d => d.heartRate < 60).length,
    light: hourlyData.filter(d => d.heartRate >= 60 && d.heartRate < 100).length,
    cardio: hourlyData.filter(d => d.heartRate >= 100 && d.heartRate < 140).length,
    peak: hourlyData.filter(d => d.heartRate >= 140).length
  };
  
  // Calculate metrics
  const allHeartRates = hourlyData.map(d => d.heartRate);
  const avgHeartRate = Math.round(allHeartRates.reduce((sum, hr) => sum + hr, 0) / 24);
  const maxHeartRate = Math.max(...allHeartRates);
  const minHeartRate = Math.min(...allHeartRates);
  const restingHeartRate = minHeartRate;
  
  return {
    activitySegments,
    hourlyData,
    timeInZones,
    avgHeartRate,
    maxHeartRate,
    minHeartRate,
    restingHeartRate
  };
};

interface HeartRateHistoryDetailProps {
  className?: string;
}

const HeartRateHistoryDetail: FC<HeartRateHistoryDetailProps> = ({ className }) => {
  const { 
    activitySegments, 
    hourlyData, 
    timeInZones,
    avgHeartRate, 
    maxHeartRate,
    minHeartRate,
    restingHeartRate
  } = generateHeartRateHistoryData();
  
  // Helper to get color class for heart rate zone
  const getZoneColorClass = (zone: string) => {
    switch(zone) {
      case 'Rest': return 'bg-blue-100 text-blue-800';
      case 'Light Activity': return 'bg-green-100 text-green-800'; 
      case 'Cardio': return 'bg-yellow-100 text-yellow-800';
      case 'Peak': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };
  
  return (
    <div className={className}>
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Heart Rate History & Lift Settings</CardTitle>
          <CardDescription>
            Your heart rate patterns with corresponding EmpowerLift support
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="overview">HR Overview</TabsTrigger>
              <TabsTrigger value="activities">Activity Details</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-muted rounded-lg p-4 text-center">
                  <div className="text-sm text-muted-foreground">Average HR</div>
                  <div className="text-2xl font-semibold">{avgHeartRate} BPM</div>
                </div>
                <div className="bg-muted rounded-lg p-4 text-center">
                  <div className="text-sm text-muted-foreground">Resting HR</div>
                  <div className="text-2xl font-semibold">{restingHeartRate} BPM</div>
                </div>
                <div className="bg-muted rounded-lg p-4 text-center">
                  <div className="text-sm text-muted-foreground">Max HR</div>
                  <div className="text-2xl font-semibold">{maxHeartRate} BPM</div>
                </div>
                <div className="bg-muted rounded-lg p-4 text-center">
                  <div className="text-sm text-muted-foreground">Min HR</div>
                  <div className="text-2xl font-semibold">{minHeartRate} BPM</div>
                </div>
              </div>
              
              <div className="h-64 mb-6">
                <LineChart 
                  data={hourlyData}
                  index="hour"
                  categories={["heartRate"]}
                  colors={["#ef4444"]}
                  valueFormatter={(v) => `${v} BPM`}
                  showLegend={false}
                  showXAxis={true}
                  showYAxis={true}
                />
              </div>
              
              <div>
                <h3 className="text-lg font-medium mb-3">Time in Heart Rate Zones</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-blue-50 rounded-lg p-4 text-center border border-blue-100">
                    <div className="text-sm text-blue-700">Rest Zone</div>
                    <div className="text-xl font-semibold text-blue-800">{timeInZones.rest} hrs</div>
                    <div className="text-xs text-blue-600">&lt;60 BPM</div>
                  </div>
                  <div className="bg-green-50 rounded-lg p-4 text-center border border-green-100">
                    <div className="text-sm text-green-700">Light Zone</div>
                    <div className="text-xl font-semibold text-green-800">{timeInZones.light} hrs</div>
                    <div className="text-xs text-green-600">60-99 BPM</div>
                  </div>
                  <div className="bg-yellow-50 rounded-lg p-4 text-center border border-yellow-100">
                    <div className="text-sm text-yellow-700">Cardio Zone</div>
                    <div className="text-xl font-semibold text-yellow-800">{timeInZones.cardio} hrs</div>
                    <div className="text-xs text-yellow-600">100-139 BPM</div>
                  </div>
                  <div className="bg-red-50 rounded-lg p-4 text-center border border-red-100">
                    <div className="text-sm text-red-700">Peak Zone</div>
                    <div className="text-xl font-semibold text-red-800">{timeInZones.peak} hrs</div>
                    <div className="text-xs text-red-600">140+ BPM</div>
                  </div>
                </div>
                
                <h3 className="text-lg font-medium mb-3">Lift Settings and Heart Rate</h3>
                <div className="space-y-2">
                  {hourlyData
                    .filter((d, idx) => idx % 3 === 0) // Select a subset for cleaner display
                    .map((segment, idx) => (
                    <div key={idx} className="bg-muted rounded-lg p-3 flex items-center justify-between">
                      <div>
                        <div className="font-medium">{segment.hour}</div>
                        <div className="text-sm text-muted-foreground">
                          {segment.heartRate} BPM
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
                      <Badge className={getZoneColorClass(activity.zone)}>
                        {activity.zone} Zone
                      </Badge>
                    </div>
                    
                    <div className="p-4">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <div className="text-center">
                          <div className="text-sm text-muted-foreground">Avg HR</div>
                          <div className="font-semibold">{activity.avgHeartRate} BPM</div>
                        </div>
                        <div className="text-center">
                          <div className="text-sm text-muted-foreground">Peak HR</div>
                          <div className="font-semibold">{activity.peakHeartRate} BPM</div>
                        </div>
                        <div className="text-center">
                          <div className="text-sm text-muted-foreground">Min HR</div>
                          <div className="font-semibold">{activity.minHeartRate} BPM</div>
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
                            ? "High support setting optimal for high heart rate activities" 
                            : "Moderate support setting appropriate for cardio zone activities"}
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

export default HeartRateHistoryDetail;