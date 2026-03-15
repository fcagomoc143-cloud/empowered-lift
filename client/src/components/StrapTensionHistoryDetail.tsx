import React, { FC } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LineChart, BarChart } from "@/components/ui/chart";
import { Badge } from "@/components/ui/badge";

// Generate detailed history data for strap tension
const generateStrapTensionHistoryData = () => {
  // Strap modes: 0-Relaxed, 1-Active, 2-Maximum, 3-Dance
  const modes = ['Relaxed', 'Active', 'Maximum', 'Dance'];
  
  // Sample data for the past 7 days
  const days = ['May 13', 'May 14', 'May 15', 'May 16', 'May 17', 'May 18', 'May 19'];
  const dailyData = [];
  
  // Activity sessions with special tension settings
  const activitySessions = [
    {
      day: 'May 19',
      name: 'Morning Yoga',
      startTime: '07:30',
      endTime: '08:15',
      duration: 45,
      mode: 3, // Dance
      tension: 55,
      description: 'Flexible support for yoga postures',
      benefit: 'Enhanced mobility while maintaining support'
    },
    {
      day: 'May 19',
      name: 'Afternoon Run',
      startTime: '12:45',
      endTime: '13:30',
      duration: 45,
      mode: 2, // Maximum
      tension: 85,
      description: 'High support for intense cardio',
      benefit: 'Minimized movement during high-impact activity'
    },
    {
      day: 'May 19',
      name: 'Evening Dance Class',
      startTime: '18:30',
      endTime: '19:45',
      duration: 75,
      mode: 3, // Dance
      tension: 60,
      description: 'Specialized setting for dance movements',
      benefit: 'Balance between freedom and support'
    },
    {
      day: 'May 18',
      name: 'HIIT Workout',
      startTime: '17:15',
      endTime: '18:00',
      duration: 45,
      mode: 2, // Maximum
      tension: 80,
      description: 'Maximum support for intense activity',
      benefit: 'Superior stability during varied movements'
    }
  ];
  
  for (const day of days) {
    // Different patterns for different days
    let relaxedHours = 9 + Math.floor(Math.random() * 3); // 9-11 hours
    let activeHours = 8 + Math.floor(Math.random() * 3); // 8-10 hours
    let maximumHours = 2 + Math.floor(Math.random() * 2); // 2-3 hours
    let danceHours = 1 + Math.floor(Math.random() * 2); // 1-2 hours
    
    // Balance the total to 24 hours
    const total = relaxedHours + activeHours + maximumHours + danceHours;
    if (total > 24) {
      const excess = total - 24;
      // Adjust the most common mode down
      relaxedHours -= excess;
    } else if (total < 24) {
      const deficit = 24 - total;
      // Add to the most common mode
      relaxedHours += deficit;
    }
    
    // Calculate average tension for each mode
    const avgTensions = {
      relaxed: 15 + Math.floor(Math.random() * 10), // 15-25%
      active: 40 + Math.floor(Math.random() * 15), // 40-55%
      maximum: 70 + Math.floor(Math.random() * 20), // 70-90%
      dance: 50 + Math.floor(Math.random() * 15) // 50-65%
    };
    
    dailyData.push({
      day,
      modes: {
        relaxed: relaxedHours,
        active: activeHours,
        maximum: maximumHours,
        dance: danceHours
      },
      avgTensions,
      // Calculate weighted average tension
      avgTension: Math.round(
        (relaxedHours * avgTensions.relaxed + 
        activeHours * avgTensions.active + 
        maximumHours * avgTensions.maximum + 
        danceHours * avgTensions.dance) / 24
      ),
      // Get dominant mode for the day
      dominantMode: [
        { mode: 'Relaxed', hours: relaxedHours },
        { mode: 'Active', hours: activeHours },
        { mode: 'Maximum', hours: maximumHours },
        { mode: 'Dance', hours: danceHours }
      ].sort((a, b) => b.hours - a.hours)[0].mode
    });
  }
  
  // Generate hourly data for today
  const hourlyData = [];
  for (let hour = 0; hour < 24; hour++) {
    let mode;
    let tension;
    
    // Generate realistic patterns throughout the day
    if (hour >= 0 && hour < 6) {
      // Night time - Relaxed
      mode = 0;
      tension = 15 + Math.floor(Math.random() * 10);
    } else if (hour >= 6 && hour < 9) {
      // Morning routine and exercise - varies between Active and Dance (for yoga)
      mode = hour === 7 || hour === 8 ? 3 : 1;
      tension = mode === 3 ? 55 : 45;
    } else if (hour >= 9 && hour < 12) {
      // Morning work - Active
      mode = 1;
      tension = 45 + Math.floor(Math.random() * 10);
    } else if (hour >= 12 && hour < 14) {
      // Lunch workout - Maximum
      mode = hour === 13 ? 2 : 1;
      tension = mode === 2 ? 85 : 50;
    } else if (hour >= 14 && hour < 18) {
      // Afternoon work - Active
      mode = 1;
      tension = 45 + Math.floor(Math.random() * 10);
    } else if (hour >= 18 && hour < 20) {
      // Evening dance class - Dance
      mode = 3;
      tension = 60;
    } else if (hour >= 20 && hour < 24) {
      // Evening relaxation - Relaxed
      mode = 0;
      tension = 20;
    } else {
      mode = 1;
      tension = 45;
    }
    
    hourlyData.push({
      hour,
      time: `${hour}:00`,
      mode,
      modeName: modes[mode],
      tension
    });
  }
  
  // Chart data formatted for visualization
  const tensionChartData = hourlyData.map(d => ({
    time: d.time,
    tension: d.tension,
    mode: d.modeName
  }));
  
  // Mode distribution for bar chart
  const modeDistributionData = dailyData.map(d => ({
    day: d.day,
    Relaxed: d.modes.relaxed,
    Active: d.modes.active,
    Maximum: d.modes.maximum,
    Dance: d.modes.dance
  }));
  
  return {
    dailyData,
    hourlyData,
    tensionChartData,
    modeDistributionData,
    activitySessions,
    today: dailyData[dailyData.length - 1],
    modes
  };
};

// Config for mode colors and descriptions
const modeConfig = {
  'Relaxed': {
    color: 'bg-blue-100 text-blue-800 border-blue-200',
    description: 'Low tension for comfort during rest',
    tensionRange: '15-25%'
  },
  'Active': {
    color: 'bg-green-100 text-green-800 border-green-200',
    description: 'Medium tension for daily activities',
    tensionRange: '40-55%'
  },
  'Maximum': {
    color: 'bg-amber-100 text-amber-800 border-amber-200',
    description: 'High tension for intense workouts',
    tensionRange: '70-90%'
  },
  'Dance': {
    color: 'bg-purple-100 text-purple-800 border-purple-200',
    description: 'Dynamic tension for flexible movement',
    tensionRange: '50-65%'
  }
};

interface StrapTensionHistoryDetailProps {
  className?: string;
}

const StrapTensionHistoryDetail: FC<StrapTensionHistoryDetailProps> = ({ className }) => {
  const { 
    dailyData,
    hourlyData,
    tensionChartData,
    modeDistributionData,
    activitySessions,
    today
  } = generateStrapTensionHistoryData();
  
  // Helper to get mode badge color
  const getModeColor = (mode: string) => {
    return modeConfig[mode]?.color || 'bg-gray-100 text-gray-800';
  };
  
  return (
    <div className={className}>
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Under Breast Body Strap History</CardTitle>
          <CardDescription>
            Under breast body strap patterns and activity settings
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="overview">Tension Overview</TabsTrigger>
              <TabsTrigger value="activities">Activity Settings</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview">
              <div className="h-64 mb-6">
                <LineChart 
                  data={tensionChartData}
                  index="time"
                  categories={["tension"]}
                  colors={["#ec4899"]}
                  valueFormatter={(v) => `${v}%`}
                  showLegend={true}
                  showXAxis={true}
                  showYAxis={true}
                  showGrid={true}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className={`rounded-lg p-4 text-center ${getModeColor('Relaxed')}`}>
                  <div className="text-sm">Relaxed Mode</div>
                  <div className="text-xl font-semibold">{today.modes.relaxed} hrs</div>
                  <div className="text-xs mt-1">Avg: {today.avgTensions.relaxed}%</div>
                </div>
                <div className={`rounded-lg p-4 text-center ${getModeColor('Active')}`}>
                  <div className="text-sm">Active Mode</div>
                  <div className="text-xl font-semibold">{today.modes.active} hrs</div>
                  <div className="text-xs mt-1">Avg: {today.avgTensions.active}%</div>
                </div>
                <div className={`rounded-lg p-4 text-center ${getModeColor('Maximum')}`}>
                  <div className="text-sm">Maximum Mode</div>
                  <div className="text-xl font-semibold">{today.modes.maximum} hrs</div>
                  <div className="text-xs mt-1">Avg: {today.avgTensions.maximum}%</div>
                </div>
                <div className={`rounded-lg p-4 text-center ${getModeColor('Dance')}`}>
                  <div className="text-sm">Dance Mode</div>
                  <div className="text-xl font-semibold">{today.modes.dance} hrs</div>
                  <div className="text-xs mt-1">Avg: {today.avgTensions.dance}%</div>
                </div>
              </div>
              
              <h3 className="text-lg font-medium mb-3">Weekly Mode Distribution</h3>
              <div className="h-64 mb-6">
                <BarChart 
                  data={modeDistributionData}
                  index="day"
                  categories={["Relaxed", "Active", "Maximum", "Dance"]}
                  colors={["#3b82f6", "#10b981", "#f59e0b", "#8b5cf6"]}
                  valueFormatter={(v) => `${v} hrs`}
                  showLegend={true}
                  showXAxis={true}
                  showYAxis={true}
                />
              </div>
              
              <h3 className="text-lg font-medium mb-3">Today's Mode Transitions</h3>
              <div className="space-y-2 max-h-80 overflow-y-auto">
                {hourlyData.filter((_, i) => i % 2 === 0).map((hour, idx) => (
                  <div key={idx} className="bg-muted/40 rounded-lg p-3 flex items-center justify-between">
                    <div>
                      <div className="font-medium">{hour.time}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge className={getModeColor(hour.modeName)}>
                        {hour.modeName}
                      </Badge>
                      <div className="text-sm font-medium">
                        <span className="text-pink-600">{hour.tension}%</span> tension
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="activities">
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
                      <Badge className={getModeColor(session.mode === 0 ? 'Relaxed' : 
                                                      session.mode === 1 ? 'Active' : 
                                                      session.mode === 2 ? 'Maximum' : 'Dance')}>
                        {session.mode === 0 ? 'Relaxed' : 
                         session.mode === 1 ? 'Active' : 
                         session.mode === 2 ? 'Maximum' : 'Dance'} Mode
                      </Badge>
                    </div>
                    
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-4">
                        <div className="text-sm text-muted-foreground">Tension Level</div>
                        <div className="font-semibold text-pink-600">{session.tension}%</div>
                      </div>
                      
                      <div className="relative pt-1">
                        <div className="flex mb-2 items-center justify-between">
                          <div>
                            <span className="text-xs font-semibold inline-block text-blue-600">
                              Relaxed
                            </span>
                          </div>
                          <div>
                            <span className="text-xs font-semibold inline-block text-green-600">
                              Active
                            </span>
                          </div>
                          <div>
                            <span className="text-xs font-semibold inline-block text-purple-600">
                              Dance
                            </span>
                          </div>
                          <div>
                            <span className="text-xs font-semibold inline-block text-amber-600">
                              Maximum
                            </span>
                          </div>
                        </div>
                        <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-gray-200">
                          <div className="w-1/4 h-full bg-blue-500"></div>
                          <div className="w-1/4 h-full bg-green-500"></div>
                          <div className="w-1/4 h-full bg-purple-500"></div>
                          <div className="w-1/4 h-full bg-amber-500"></div>
                        </div>
                        <div 
                          className="h-4 w-4 rounded-full bg-pink-600 border-2 border-white absolute top-0"
                          style={{ left: `${session.tension}%`, marginLeft: '-8px', marginTop: '12px' }}
                        ></div>
                      </div>
                      
                      <div className="mt-6 space-y-2">
                        <div className="bg-pink-50 rounded-lg p-3 border border-pink-100">
                          <div className="text-sm font-medium text-pink-800">Setting Description</div>
                          <div className="text-sm text-pink-700 mt-1">{session.description}</div>
                        </div>
                        
                        <div className="bg-indigo-50 rounded-lg p-3 border border-indigo-100">
                          <div className="text-sm font-medium text-indigo-800">Benefit</div>
                          <div className="text-sm text-indigo-700 mt-1">{session.benefit}</div>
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

export default StrapTensionHistoryDetail;