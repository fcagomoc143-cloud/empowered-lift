import React, { FC } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart, LineChart } from "@/components/ui/chart";
import { Badge } from "@/components/ui/badge";

// Generate detailed breast sway data for historical analysis
const generateSwayHistoryData = () => {
  // Breast Sway states: 0-Exaggerated, 1-Normal, 2-Active
  
  // Generate hourly data for the past 3 days
  const days = ['May 17', 'May 18', 'May 19'];
  const swayData = [];
  
  for (const day of days) {
    for (let hour = 0; hour < 24; hour++) {
      let swayLevel;
      let liftLevel;
      
      // Morning (awakening) - more likely to be exaggerated as user adjusts
      if (hour >= 6 && hour < 8) {
        swayLevel = [0, 0, 1][Math.floor(Math.random() * 3)];
        liftLevel = swayLevel === 0 ? 65 : swayLevel === 1 ? 45 : 35;
      }
      // Active periods - more likely to be active
      else if ((hour >= 8 && hour < 10) || (hour >= 12 && hour < 14) || (hour >= 17 && hour < 19)) {
        swayLevel = [1, 2, 2][Math.floor(Math.random() * 3)];
        liftLevel = swayLevel === 0 ? 80 : swayLevel === 1 ? 60 : 50;
      }
      // Default to normal with occasional variations
      else {
        swayLevel = [0, 1, 1, 1, 2][Math.floor(Math.random() * 5)];
        liftLevel = swayLevel === 0 ? 60 : swayLevel === 1 ? 40 : 30;
      }
      
      swayData.push({
        day,
        hour: `${hour}:00`,
        swayLevel,
        swayState: swayLevel === 0 ? 'Exaggerated' : swayLevel === 1 ? 'Normal' : 'Active',
        liftAdjustment: swayLevel === 0 ? '+15%' : swayLevel === 1 ? '0%' : '-10%',
        liftLevel,
        timeOfDay: hour < 12 ? 'Morning' : hour < 18 ? 'Afternoon' : 'Evening'
      });
    }
  }
  
  // Today's data only for the chart
  const todayData = swayData.filter(d => d.day === 'May 19');
  
  // Calculate sway state distribution by day
  const dailyDistribution = {};
  days.forEach(day => {
    const dayData = swayData.filter(d => d.day === day);
    dailyDistribution[day] = {
      exaggerated: dayData.filter(h => h.swayLevel === 0).length,
      normal: dayData.filter(h => h.swayLevel === 1).length,
      active: dayData.filter(h => h.swayLevel === 2).length,
      date: day
    };
  });
  
  // Calculate correlations between sway states and lift levels
  const swayLiftCorrelation = {
    exaggerated: {
      count: swayData.filter(d => d.swayLevel === 0).length,
      avgLift: Math.round(swayData.filter(d => d.swayLevel === 0).reduce((sum, d) => sum + d.liftLevel, 0) / 
        Math.max(1, swayData.filter(d => d.swayLevel === 0).length))
    },
    normal: {
      count: swayData.filter(d => d.swayLevel === 1).length,
      avgLift: Math.round(swayData.filter(d => d.swayLevel === 1).reduce((sum, d) => sum + d.liftLevel, 0) / 
        Math.max(1, swayData.filter(d => d.swayLevel === 1).length))
    },
    active: {
      count: swayData.filter(d => d.swayLevel === 2).length,
      avgLift: Math.round(swayData.filter(d => d.swayLevel === 2).reduce((sum, d) => sum + d.liftLevel, 0) / 
        Math.max(1, swayData.filter(d => d.swayLevel === 2).length))
    }
  };
  
  // Generate significant sway transition events (changes in sway state)
  const swayTransitions = [];
  let previousState = null;
  
  todayData.forEach(data => {
    if (previousState !== data.swayLevel) {
      swayTransitions.push({
        time: data.hour,
        fromState: previousState !== null ? 
          (previousState === 0 ? 'Exaggerated' : previousState === 1 ? 'Normal' : 'Active') : 
          'Start of day',
        toState: data.swayState,
        liftLevel: data.liftLevel,
        liftAdjustment: data.liftAdjustment
      });
      previousState = data.swayLevel;
    }
  });
  
  // Chart data to show sway states (0, 1, 2) over time
  const chartData = todayData.map(d => ({
    hour: d.hour,
    swayLevel: d.swayLevel,
    liftLevel: d.liftLevel
  }));
  
  // Distribution data for the bar chart
  const distributionData = Object.values(dailyDistribution).map((d: any) => ({
    date: d.date,
    exaggerated: d.exaggerated,
    normal: d.normal,
    active: d.active
  }));
  
  return {
    swayData,
    todayData,
    dailyDistribution,
    swayLiftCorrelation,
    swayTransitions,
    chartData,
    distributionData
  };
};

interface SwayHistoryDetailProps {
  className?: string;
}

const SwayHistoryDetail: FC<SwayHistoryDetailProps> = ({ className }) => {
  const { 
    swayData,
    todayData,
    dailyDistribution,
    swayLiftCorrelation,
    swayTransitions,
    chartData,
    distributionData
  } = generateSwayHistoryData();
  
  // Helper function to get color class based on sway state
  const getSwayColorClass = (state: string) => {
    switch(state) {
      case 'Exaggerated': return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Normal': return 'bg-green-100 text-green-800 border-green-200';
      case 'Active': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };
  
  return (
    <div className={className}>
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Sway History & Lift Settings</CardTitle>
          <CardDescription>
            Your body sway patterns and corresponding EmpowerLift adjustments
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="overview">Sway Overview</TabsTrigger>
              <TabsTrigger value="analysis">Impact Analysis</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview">
              <div className="h-64 mb-6">
                <LineChart 
                  data={chartData}
                  index="hour"
                  categories={["swayLevel", "liftLevel"]}
                  colors={["#0ea5e9", "#ec4899"]}
                  valueFormatter={(v, category) => category === "swayLevel" ? 
                    (v === 0 ? "Exaggerated" : v === 1 ? "Normal" : "Active") : 
                    `${v}% lift`
                  }
                  showLegend={true}
                  showXAxis={true}
                  showYAxis={true}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-amber-50 rounded-lg p-4 text-center border border-amber-100">
                  <div className="text-sm text-amber-700">Exaggerated Sway</div>
                  <div className="text-xl font-semibold text-amber-800">
                    {dailyDistribution['May 19'].exaggerated} hours
                  </div>
                  <div className="text-xs text-amber-600 mt-1">Avg lift: {swayLiftCorrelation.exaggerated.avgLift}%</div>
                </div>
                <div className="bg-green-50 rounded-lg p-4 text-center border border-green-100">
                  <div className="text-sm text-green-700">Normal Sway</div>
                  <div className="text-xl font-semibold text-green-800">
                    {dailyDistribution['May 19'].normal} hours
                  </div>
                  <div className="text-xs text-green-600 mt-1">Avg lift: {swayLiftCorrelation.normal.avgLift}%</div>
                </div>
                <div className="bg-blue-50 rounded-lg p-4 text-center border border-blue-100">
                  <div className="text-sm text-blue-700">Active Sway</div>
                  <div className="text-xl font-semibold text-blue-800">
                    {dailyDistribution['May 19'].active} hours
                  </div>
                  <div className="text-xs text-blue-600 mt-1">Avg lift: {swayLiftCorrelation.active.avgLift}%</div>
                </div>
              </div>
              
              <h3 className="text-lg font-medium mb-3">Daily Sway Pattern (3-Day View)</h3>
              <div className="h-64 mb-6">
                <BarChart 
                  data={distributionData}
                  index="date"
                  categories={["exaggerated", "normal", "active"]}
                  colors={["#f59e0b", "#10b981", "#3b82f6"]}
                  valueFormatter={(v) => `${v} hrs`}
                  showLegend={true}
                  showXAxis={true}
                  showYAxis={true}
                />
              </div>
              
              <h3 className="text-lg font-medium mb-3">Sway Transitions Today</h3>
              <div className="space-y-2">
                {swayTransitions.map((transition, idx) => (
                  <div key={idx} className="bg-muted rounded-lg p-3 flex items-center justify-between">
                    <div>
                      <div className="font-medium">{transition.time}</div>
                      <div className="text-sm text-muted-foreground">
                        {transition.fromState} → <Badge className={getSwayColorClass(transition.toState)}>
                          {transition.toState}
                        </Badge>
                      </div>
                    </div>
                    <div className="text-sm font-medium">
                      <span className="text-pink-600">{transition.liftLevel}%</span> lift
                      <span className="text-xs ml-1 text-muted-foreground">({transition.liftAdjustment})</span>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="analysis">
              <div className="space-y-6">
                <div className="bg-muted/30 rounded-lg p-4">
                  <h3 className="text-lg font-medium mb-2">Breast Sway and Support Correlation</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Analysis of how EmpowerLift support settings correlate with different breast sway patterns
                  </p>
                  
                  <div className="mb-4 p-4 bg-purple-50 rounded-lg border border-purple-100">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-purple-800">Provocative Sway KPI</h4>
                        <p className="text-xs text-purple-700 mt-1">Natural movement profile</p>
                      </div>
                      <div className="flex gap-2 items-center">
                        <span className="text-xs bg-purple-200 text-purple-800 px-2 py-1 rounded-full">Active</span>
                        <span className="text-sm font-medium text-purple-800">60%</span>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      Lift centered on each side allows breasts to sway more easily to the outside and back to center during natural movement, enhancing comfort and natural body dynamics
                    </p>
                    <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
                      <div className="bg-purple-100 rounded p-1 text-purple-800">Morning: 65%</div>
                      <div className="bg-purple-100 rounded p-1 text-purple-800">Afternoon: 55%</div>
                      <div className="bg-purple-100 rounded p-1 text-purple-800">Evening: 60%</div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-amber-50 rounded-lg p-4 border border-amber-100">
                      <div className="text-amber-800 font-semibold">Exaggerated Breast Sway</div>
                      <div className="text-sm text-amber-700 mt-1">Recommended lift: +15%</div>
                      <div className="text-sm mt-3">
                        <div className="flex justify-between mb-1">
                          <span className="text-muted-foreground">Your average setting:</span>
                          <span className="font-medium">{swayLiftCorrelation.exaggerated.avgLift}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Occurrence:</span>
                          <span className="font-medium">{swayLiftCorrelation.exaggerated.count} hours</span>
                        </div>
                      </div>
                      <div className="mt-4 text-xs text-amber-700">
                        Increased support helps stabilize body during exaggerated sway periods
                      </div>
                    </div>
                    
                    <div className="bg-green-50 rounded-lg p-4 border border-green-100">
                      <div className="text-green-800 font-semibold">Normal Breast Sway</div>
                      <div className="text-sm text-green-700 mt-1">Recommended lift: Standard</div>
                      <div className="text-sm mt-3">
                        <div className="flex justify-between mb-1">
                          <span className="text-muted-foreground">Your average setting:</span>
                          <span className="font-medium">{swayLiftCorrelation.normal.avgLift}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Occurrence:</span>
                          <span className="font-medium">{swayLiftCorrelation.normal.count} hours</span>
                        </div>
                      </div>
                      <div className="mt-4 text-xs text-green-700">
                        Default support settings provide optimal comfort during normal activity
                      </div>
                    </div>
                    
                    <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
                      <div className="text-blue-800 font-semibold">Active Breast Sway</div>
                      <div className="text-sm text-blue-700 mt-1">Recommended lift: -10%</div>
                      <div className="text-sm mt-3">
                        <div className="flex justify-between mb-1">
                          <span className="text-muted-foreground">Your average setting:</span>
                          <span className="font-medium">{swayLiftCorrelation.active.avgLift}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Occurrence:</span>
                          <span className="font-medium">{swayLiftCorrelation.active.count} hours</span>
                        </div>
                      </div>
                      <div className="mt-4 text-xs text-blue-700">
                        Reduced support allows more natural movement during active periods
                      </div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-medium mb-3">Sway Patterns by Time of Day</h3>
                  
                  <div className="space-y-3">
                    {['Morning', 'Afternoon', 'Evening'].map(timeOfDay => {
                      const timeData = todayData.filter(d => d.timeOfDay === timeOfDay);
                      const exaggeratedCount = timeData.filter(d => d.swayLevel === 0).length;
                      const normalCount = timeData.filter(d => d.swayLevel === 1).length;
                      const activeCount = timeData.filter(d => d.swayLevel === 2).length;
                      const totalHours = timeData.length;
                      const dominantType = 
                        exaggeratedCount >= normalCount && exaggeratedCount >= activeCount ? 'Exaggerated' :
                        normalCount >= exaggeratedCount && normalCount >= activeCount ? 'Normal' : 'Active';
                      
                      return (
                        <div key={timeOfDay} className="bg-muted rounded-lg p-4">
                          <div className="flex justify-between items-center mb-2">
                            <h4 className="font-medium">{timeOfDay}</h4>
                            <Badge className={getSwayColorClass(dominantType)}>
                              Mostly {dominantType}
                            </Badge>
                          </div>
                          
                          <div className="grid grid-cols-3 gap-2 text-center text-sm">
                            <div>
                              <div className="text-amber-700">{Math.round((exaggeratedCount/totalHours)*100)}%</div>
                              <div className="text-xs text-muted-foreground">Exaggerated</div>
                            </div>
                            <div>
                              <div className="text-green-700">{Math.round((normalCount/totalHours)*100)}%</div>
                              <div className="text-xs text-muted-foreground">Normal</div>
                            </div>
                            <div>
                              <div className="text-blue-700">{Math.round((activeCount/totalHours)*100)}%</div>
                              <div className="text-xs text-muted-foreground">Active</div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default SwayHistoryDetail;