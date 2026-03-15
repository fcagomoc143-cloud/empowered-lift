import React, { FC } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LineChart, BarChart } from "@/components/ui/chart";
import { Badge } from "@/components/ui/badge";

// Generate detailed history data for shoulder effort
const generateShoulderEffortHistoryData = () => {
  // Effort levels: 0-Heavy, 1-Average, 2-Minimal, 3-Slight to None
  const effortLevels = [
    'Heavy Lifting Effort',
    'Average Paired to Activity',
    'Minimal Paired to Activity',
    'Slight to None Paired to Activity'
  ];
  
  // Sample data for the past 7 days
  const days = ['May 13', 'May 14', 'May 15', 'May 16', 'May 17', 'May 18', 'May 19'];
  const dailyData = [];
  
  // Activity sessions with special effort measurements
  const activitySessions = [
    {
      day: 'May 19',
      name: 'Morning Workout',
      startTime: '08:00',
      endTime: '09:00',
      duration: 60,
      level: 0, // Heavy
      value: 85,
      description: 'Weight training with heavy resistance',
      impact: 'High shoulder engagement during lifting exercises',
      recommendation: 'Consider Extra Strong support setting for weight training'
    },
    {
      day: 'May 19',
      name: 'Office Work',
      startTime: '10:00',
      endTime: '13:00',
      duration: 180,
      level: 2, // Minimal
      value: 25,
      description: 'Desk work with proper posture',
      impact: 'Minimal shoulder strain during seated work',
      recommendation: 'Current support setting is optimal for this activity'
    },
    {
      day: 'May 19',
      name: 'Evening Yoga',
      startTime: '18:30',
      endTime: '19:30',
      duration: 60,
      level: 1, // Average
      value: 50,
      description: 'Yoga with varied poses and stretches',
      impact: 'Moderate shoulder engagement during poses',
      recommendation: 'Ensure flexible support during movement activities'
    },
    {
      day: 'May 18',
      name: 'Grocery Shopping',
      startTime: '16:15',
      endTime: '17:30',
      duration: 75,
      level: 1, // Average
      value: 55,
      description: 'Carrying bags and reaching for items',
      impact: 'Intermittent shoulder strain when carrying loads',
      recommendation: 'Consider medium support for everyday activities with lifting'
    }
  ];
  
  for (const day of days) {
    // Different patterns for different days
    let heavyHours = 2 + Math.floor(Math.random() * 2); // 2-3 hours
    let averageHours = 8 + Math.floor(Math.random() * 3); // 8-10 hours
    let minimalHours = 6 + Math.floor(Math.random() * 2); // 6-7 hours
    let slightToNoneHours = 6 + Math.floor(Math.random() * 2); // 6-7 hours
    
    // Balance the total to 24 hours
    const total = heavyHours + averageHours + minimalHours + slightToNoneHours;
    if (total > 24) {
      const excess = total - 24;
      // Adjust the most common mode down
      averageHours -= excess;
    } else if (total < 24) {
      const deficit = 24 - total;
      // Add to the most common mode
      averageHours += deficit;
    }
    
    // Calculate average values for each level
    const avgValues = {
      heavy: 75 + Math.floor(Math.random() * 15), // 75-90%
      average: 45 + Math.floor(Math.random() * 15), // 45-60%
      minimal: 20 + Math.floor(Math.random() * 15), // 20-35%
      slightToNone: 5 + Math.floor(Math.random() * 10) // 5-15%
    };
    
    dailyData.push({
      day,
      levels: {
        heavy: heavyHours,
        average: averageHours,
        minimal: minimalHours,
        slightToNone: slightToNoneHours
      },
      avgValues,
      // Calculate weighted average effort
      avgEffort: Math.round(
        (heavyHours * avgValues.heavy + 
        averageHours * avgValues.average + 
        minimalHours * avgValues.minimal + 
        slightToNoneHours * avgValues.slightToNone) / 24
      ),
      // Get dominant level for the day
      dominantLevel: [
        { level: 'Heavy Lifting Effort', hours: heavyHours },
        { level: 'Average Paired to Activity', hours: averageHours },
        { level: 'Minimal Paired to Activity', hours: minimalHours },
        { level: 'Slight to None Paired to Activity', hours: slightToNoneHours }
      ].sort((a, b) => b.hours - a.hours)[0].level
    });
  }
  
  // Generate hourly data for today
  const hourlyData = [];
  for (let hour = 0; hour < 24; hour++) {
    let level;
    let value;
    
    // Generate realistic patterns throughout the day
    if (hour >= 0 && hour < 6) {
      // Sleep - Slight to None
      level = 3;
      value = 5 + Math.floor(Math.random() * 10);
    } else if (hour >= 6 && hour < 8) {
      // Morning routine - Average
      level = 1;
      value = 45 + Math.floor(Math.random() * 10);
    } else if (hour >= 8 && hour < 10) {
      // Morning exercise - Heavy (matching activity session)
      level = 0;
      value = 80 + Math.floor(Math.random() * 10);
    } else if (hour >= 10 && hour < 16) {
      // Working - Minimal (matching activity session)
      level = 2;
      value = 20 + Math.floor(Math.random() * 10);
    } else if (hour >= 16 && hour < 18) {
      // Commute/errands - Average
      level = 1;
      value = 50 + Math.floor(Math.random() * 10);
    } else if (hour >= 18 && hour < 20) {
      // Evening yoga - Average (matching activity session)
      level = 1;
      value = 45 + Math.floor(Math.random() * 15);
    } else {
      // Evening relaxation - Slight to None
      level = 3;
      value = 5 + Math.floor(Math.random() * 10);
    }
    
    hourlyData.push({
      hour,
      time: `${hour}:00`,
      level,
      levelName: effortLevels[level],
      value
    });
  }
  
  // Chart data formatted for visualization
  const effortChartData = hourlyData.map(d => ({
    time: d.time,
    effort: d.value,
    level: d.levelName
  }));
  
  // Level distribution for bar chart
  const levelDistributionData = dailyData.map(d => ({
    day: d.day,
    Heavy: d.levels.heavy,
    Average: d.levels.average,
    Minimal: d.levels.minimal,
    SlightToNone: d.levels.slightToNone
  }));
  
  // Correlation data between shoulder effort and other metrics
  const correlationData = [
    { metric: "Step Count", correlation: "Medium", impact: "Higher steps often correlate with moderate shoulder strain" },
    { metric: "Sway Level", correlation: "High", impact: "Exaggerated sway increases shoulder effort significantly" },
    { metric: "Heart Rate", correlation: "Medium", impact: "Higher heart rates during exercise correlate with increased shoulder effort" },
    { metric: "Strap Tension", correlation: "High", impact: "Higher tension reduces perceived shoulder effort" }
  ];
  
  return {
    dailyData,
    hourlyData,
    effortChartData,
    levelDistributionData,
    activitySessions,
    correlationData,
    today: dailyData[dailyData.length - 1],
    effortLevels
  };
};

// Config for level colors and descriptions
const levelConfig = {
  'Heavy Lifting Effort': {
    color: 'bg-red-100 text-red-800 border-red-200',
    description: 'High shoulder strain during intense activity. Shoulders may be doing much of the work supporting the breasts.',
    valueRange: '75-95%',
    activityExamples: 'Weight lifting, high-impact exercise'
  },
  'Average Paired to Activity': {
    color: 'bg-amber-100 text-amber-800 border-amber-200',
    description: 'Moderate strain appropriate for current activity',
    valueRange: '45-60%',
    activityExamples: 'Daily movement, walking, light exercise'
  },
  'Minimal Paired to Activity': {
    color: 'bg-green-100 text-green-800 border-green-200',
    description: 'Low strain optimized for comfort',
    valueRange: '20-35%',
    activityExamples: 'Office work, seated activities'
  },
  'Slight to None Paired to Activity': {
    color: 'bg-blue-100 text-blue-800 border-blue-200',
    description: 'Negligible shoulder strain',
    valueRange: '5-15%',
    activityExamples: 'Relaxation, sleeping'
  }
};

interface ShoulderEffortHistoryDetailProps {
  className?: string;
}

const ShoulderEffortHistoryDetail: FC<ShoulderEffortHistoryDetailProps> = ({ className }) => {
  const { 
    dailyData,
    hourlyData,
    effortChartData,
    levelDistributionData,
    activitySessions,
    correlationData,
    today
  } = generateShoulderEffortHistoryData();
  
  // Helper to get level badge color
  const getLevelColor = (level: string) => {
    return levelConfig[level]?.color || 'bg-gray-100 text-gray-800';
  };
  
  return (
    <div className={className}>
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Shoulder Strap Effort History</CardTitle>
          <CardDescription>
            Shoulder strain patterns and activity correlations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="overview">Effort Overview</TabsTrigger>
              <TabsTrigger value="activities">Activity Analysis</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview">
              <div className="h-64 mb-6">
                <LineChart 
                  data={effortChartData}
                  index="time"
                  categories={["effort"]}
                  colors={["#dc2626"]}
                  valueFormatter={(v) => `${v}%`}
                  showLegend={true}
                  showXAxis={true}
                  showYAxis={true}
                  showGrid={true}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className={`rounded-lg p-4 text-center ${getLevelColor('Heavy Lifting Effort')}`}>
                  <div className="text-sm">Heavy Effort</div>
                  <div className="text-xl font-semibold">{today.levels.heavy} hrs</div>
                  <div className="text-xs mt-1">Avg: {today.avgValues.heavy}%</div>
                </div>
                <div className={`rounded-lg p-4 text-center ${getLevelColor('Average Paired to Activity')}`}>
                  <div className="text-sm">Average Effort</div>
                  <div className="text-xl font-semibold">{today.levels.average} hrs</div>
                  <div className="text-xs mt-1">Avg: {today.avgValues.average}%</div>
                </div>
                <div className={`rounded-lg p-4 text-center ${getLevelColor('Minimal Paired to Activity')}`}>
                  <div className="text-sm">Minimal Effort</div>
                  <div className="text-xl font-semibold">{today.levels.minimal} hrs</div>
                  <div className="text-xs mt-1">Avg: {today.avgValues.minimal}%</div>
                </div>
                <div className={`rounded-lg p-4 text-center ${getLevelColor('Slight to None Paired to Activity')}`}>
                  <div className="text-sm">Slight to None</div>
                  <div className="text-xl font-semibold">{today.levels.slightToNone} hrs</div>
                  <div className="text-xs mt-1">Avg: {today.avgValues.slightToNone}%</div>
                </div>
              </div>
              
              <h3 className="text-lg font-medium mb-3">Weekly Effort Distribution</h3>
              <div className="h-64 mb-6">
                <BarChart 
                  data={levelDistributionData}
                  index="day"
                  categories={["Heavy", "Average", "Minimal", "SlightToNone"]}
                  colors={["#dc2626", "#f59e0b", "#10b981", "#3b82f6"]}
                  valueFormatter={(v) => `${v} hrs`}
                  showLegend={true}
                  showXAxis={true}
                  showYAxis={true}
                />
              </div>
              
              <h3 className="text-lg font-medium mb-3">Today's Effort Transitions</h3>
              <div className="space-y-2 max-h-80 overflow-y-auto">
                {hourlyData.filter((_, i) => i % 3 === 0).map((hour, idx) => (
                  <div key={idx} className="bg-muted/40 rounded-lg p-3 flex items-center justify-between">
                    <div>
                      <div className="font-medium">{hour.time}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge className={getLevelColor(hour.levelName)}>
                        {hour.levelName}
                      </Badge>
                      <div className="text-sm font-medium">
                        <span className="text-red-600">{hour.value}%</span> effort
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="activities">
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium mb-3">Activity Analysis</h3>
                  <div className="space-y-4">
                    {activitySessions.map((session, idx) => (
                      <div key={idx} className="border rounded-lg overflow-hidden">
                        <div className="bg-muted p-4 flex items-center justify-between">
                          <div>
                            <h3 className="font-medium">{session.name}</h3>
                            <div className="text-sm text-muted-foreground">
                              {session.day} • {session.startTime} - {session.endTime} ({session.duration} min)
                            </div>
                          </div>
                          <Badge className={getLevelColor(session.level === 0 ? 'Heavy Lifting Effort' : 
                                                          session.level === 1 ? 'Average Paired to Activity' : 
                                                          session.level === 2 ? 'Minimal Paired to Activity' : 'Slight to None Paired to Activity')}>
                            {session.level === 0 ? 'Heavy Effort' : 
                             session.level === 1 ? 'Average Effort' : 
                             session.level === 2 ? 'Minimal Effort' : 'Slight to None'}
                          </Badge>
                        </div>
                        
                        <div className="p-4">
                          <div className="flex items-center justify-between mb-4">
                            <div className="text-sm text-muted-foreground">Shoulder Effort Level</div>
                            <div className="font-semibold text-red-600">{session.value}%</div>
                          </div>
                          
                          <div className="relative pt-1">
                            <div className="flex mb-2 items-center justify-between">
                              <div>
                                <span className="text-xs font-semibold text-blue-600">
                                  Slight
                                </span>
                              </div>
                              <div>
                                <span className="text-xs font-semibold text-green-600">
                                  Minimal
                                </span>
                              </div>
                              <div>
                                <span className="text-xs font-semibold text-amber-600">
                                  Average
                                </span>
                              </div>
                              <div>
                                <span className="text-xs font-semibold text-red-600">
                                  Heavy
                                </span>
                              </div>
                            </div>
                            <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-gray-200">
                              <div className="w-1/4 h-full bg-blue-500"></div>
                              <div className="w-1/4 h-full bg-green-500"></div>
                              <div className="w-1/4 h-full bg-amber-500"></div>
                              <div className="w-1/4 h-full bg-red-500"></div>
                            </div>
                            <div 
                              className={`h-4 w-4 rounded-full border-2 border-white absolute top-0 ${
                                session.level === 0 ? 'bg-red-600' :
                                session.level === 1 ? 'bg-amber-600' :
                                session.level === 2 ? 'bg-green-600' :
                                'bg-blue-600'
                              }`}
                              style={{ left: `${session.value}%`, marginLeft: '-8px', marginTop: '12px' }}
                            ></div>
                          </div>
                          
                          <div className="mt-6 space-y-2">
                            <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                              <div className="text-sm font-medium text-gray-800">Activity Description</div>
                              <div className="text-sm text-gray-700 mt-1">{session.description}</div>
                            </div>
                            
                            <div className="bg-red-50 rounded-lg p-3 border border-red-100">
                              <div className="text-sm font-medium text-red-800">Shoulder Impact</div>
                              <div className="text-sm text-red-700 mt-1">{session.impact}</div>
                            </div>
                            
                            <div className="bg-indigo-50 rounded-lg p-3 border border-indigo-100">
                              <div className="text-sm font-medium text-indigo-800">Recommendation</div>
                              <div className="text-sm text-indigo-700 mt-1">{session.recommendation}</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-medium mb-3">Metric Correlations</h3>
                  <div className="bg-muted rounded-lg p-4">
                    <p className="text-sm text-muted-foreground mb-4">
                      How shoulder effort relates to other EmpowerLift metrics
                    </p>
                    
                    <div className="space-y-3">
                      {correlationData.map((corr, idx) => (
                        <div key={idx} className="bg-white rounded-lg p-3 border flex justify-between items-center">
                          <div>
                            <div className="font-medium">{corr.metric}</div>
                            <div className="text-sm text-muted-foreground">{corr.impact}</div>
                          </div>
                          <Badge className={
                            corr.correlation === "High" ? "bg-red-100 text-red-800 border-red-200" :
                            corr.correlation === "Medium" ? "bg-amber-100 text-amber-800 border-amber-200" :
                            "bg-green-100 text-green-800 border-green-200"
                          }>
                            {corr.correlation} Correlation
                          </Badge>
                        </div>
                      ))}
                    </div>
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

export default ShoulderEffortHistoryDetail;