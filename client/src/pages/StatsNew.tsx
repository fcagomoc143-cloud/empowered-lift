import { FC, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { getMockReadingsHistory } from "@/components/MockData";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, BarChart } from "@/components/ui/chart";
import { Badge } from "@/components/ui/badge";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SettingHistoryChart from "@/components/SettingHistoryChart";
import StepHistoryDetail from "@/components/StepHistoryDetail";
import HeartRateHistoryDetail from "@/components/HeartRateHistoryDetail";
import SwayHistoryDetail from "@/components/SwayHistoryDetail";
import StrapTensionHistoryDetail from "@/components/StrapTensionHistoryDetail";
import ShoulderEffortHistoryDetail from "@/components/ShoulderEffortHistoryDetail";
import EmotionalHealthHistoryDetail from "@/components/EmotionalHealthHistoryDetail";
import SleepHistoryDetail from "@/components/SleepHistoryDetail";
import SettingsModal from "@/components/modals/SettingsModal";

const Stats: FC = () => {
  // State for Settings modal
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  
  // Using mock data for now
  const mockData = getMockReadingsHistory(24);
  
  // API query (disabled for now)
  const { data: readingsHistory, isLoading } = useQuery({
    queryKey: ['/api/readings/history'],
    queryFn: () => apiRequest('/api/readings/history'),
    enabled: false, // Temporarily disabled
  });

  // Process data for charts
  const temperatureData = mockData.map((reading: any) => ({
    time: new Date(reading.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    leftTemp: reading.leftTemperature,
    rightTemp: reading.rightTemperature,
  }));

  const moistureData = mockData.map((reading: any) => ({
    time: new Date(reading.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    moisture: reading.moistureLevel,
  }));

  // Group data by hour for the bar chart (average by hour)
  const hourlyData = Array.from(Array(24).keys()).map(hour => {
    const hourReadings = mockData.filter((r: any) => 
      new Date(r.timestamp).getHours() === hour
    );
    
    const avgLeftTemp = hourReadings.length > 0 
      ? hourReadings.reduce((sum: number, r: any) => sum + r.leftTemperature, 0) / hourReadings.length
      : 0;
    
    const avgRightTemp = hourReadings.length > 0 
      ? hourReadings.reduce((sum: number, r: any) => sum + r.rightTemperature, 0) / hourReadings.length
      : 0;
    
    const avgMoisture = hourReadings.length > 0 
      ? hourReadings.reduce((sum: number, r: any) => sum + r.moistureLevel, 0) / hourReadings.length
      : 0;
    
    return {
      hour: `${hour}:00`,
      avgLeftTemp: parseFloat(avgLeftTemp.toFixed(1)),
      avgRightTemp: parseFloat(avgRightTemp.toFixed(1)),
      avgMoisture: Math.round(avgMoisture)
    };
  });

  // Rest stats including averages, peaks and analysis
  const statsData = {
    avgLeftTemp: parseFloat((mockData.reduce((sum: number, r: any) => sum + r.leftTemperature, 0) / mockData.length).toFixed(1)),
    avgRightTemp: parseFloat((mockData.reduce((sum: number, r: any) => sum + r.rightTemperature, 0) / mockData.length).toFixed(1)),
    avgMoisture: Math.round(mockData.reduce((sum: number, r: any) => sum + r.moistureLevel, 0) / mockData.length),
    peakTemp: Math.max(...mockData.map((r: any) => Math.max(r.leftTemperature, r.rightTemperature))),
    peakMoisture: Math.max(...mockData.map((r: any) => r.moistureLevel)),
    restHours: mockData.filter((r: any) => r.isAtRest).length,
    totalReadings: mockData.length
  };

  return (
    <div className="min-h-screen pb-20">
      <NavBar onSettingsClick={() => setIsSettingsModalOpen(true)} />
      
      {/* Settings Modal */}
      <SettingsModal 
        isOpen={isSettingsModalOpen} 
        onClose={() => setIsSettingsModalOpen(false)} 
      />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-primary-dark mb-8 text-center">Health Statistics</h1>
        
        {/* 1. Emotional Health Estimate Panel - At the top */}
        <Card className="mb-8">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2">
              <div className="text-xl mr-1">🦋</div>
              Emotional Health Estimate
            </CardTitle>
            <CardDescription>
              Real-time assessment of your emotional state based on biometric data
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between bg-purple-50 p-3 rounded-lg">
                <div className="flex items-center gap-2">
                  <div className="text-2xl">🦋</div>
                  <div>
                    <h3 className="font-medium text-purple-800">Butterfly Frenzy</h3>
                    <p className="text-sm text-purple-600">Excitement and anticipation</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-xl font-bold text-purple-700">78%</div>
                  <Badge className="bg-purple-400 hover:bg-purple-500">
                    Current State
                  </Badge>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-3">
                <div className="flex flex-col items-center justify-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-lg font-bold text-purple-900">72%</div>
                  <div className="text-xs text-center text-gray-600">Anxiety Level</div>
                </div>
                <div className="flex flex-col items-center justify-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-lg font-bold text-indigo-600">85%</div>
                  <div className="text-xs text-center text-gray-600">Mood Stability</div>
                </div>
                <div className="flex flex-col items-center justify-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-lg font-bold text-pink-600">76%</div>
                  <div className="text-xs text-center text-gray-600">Stress Resilience</div>
                </div>
              </div>
              
              <div className="text-xs text-center text-gray-500 mt-1">
                For detailed analysis, visit the Emotional Health tab below
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* 2. Current Setting Status Card - Second position */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-medium">Current Setting</h3>
                <p className="text-sm text-muted-foreground">Walking preset</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="text-lg font-bold">
                  L: <span className="text-pink-600">45%</span> | R: <span className="text-pink-600">45%</span>
                </div>
                <div className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-1 rounded-full">
                  Optimal for current activity
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 4. Health Metrics Visualization - Moved to bottom of page */}
        <div className="mt-10 mb-10">
          <h2 className="text-2xl font-bold text-primary-dark mb-6 text-center">Health Metrics Visualization</h2>
          
          <Tabs defaultValue="emotional" className="w-full">
            <div className="pb-4">
              <TabsList className="flex flex-wrap bg-gray-200 dark:bg-gray-800 p-1 rounded-md w-full">
                <TabsTrigger className="flex-1 bg-gray-100 dark:bg-gray-700 hover:bg-white dark:hover:bg-gray-600 data-[state=active]:bg-white dark:data-[state=active]:bg-gray-900 data-[state=active]:text-primary" value="emotional">Emotional Health</TabsTrigger>
                <TabsTrigger className="flex-1 bg-gray-100 dark:bg-gray-700 hover:bg-white dark:hover:bg-gray-600 data-[state=active]:bg-white dark:data-[state=active]:bg-gray-900 data-[state=active]:text-primary" value="temperature">Temperature</TabsTrigger>
                <TabsTrigger className="flex-1 bg-gray-100 dark:bg-gray-700 hover:bg-white dark:hover:bg-gray-600 data-[state=active]:bg-white dark:data-[state=active]:bg-gray-900 data-[state=active]:text-primary" value="moisture">Moisture</TabsTrigger>
                <TabsTrigger className="flex-1 bg-gray-100 dark:bg-gray-700 hover:bg-white dark:hover:bg-gray-600 data-[state=active]:bg-white dark:data-[state=active]:bg-gray-900 data-[state=active]:text-primary" value="settings">Settings</TabsTrigger>
                <TabsTrigger className="flex-1 bg-gray-100 dark:bg-gray-700 hover:bg-white dark:hover:bg-gray-600 data-[state=active]:bg-white dark:data-[state=active]:bg-gray-900 data-[state=active]:text-primary" value="steps">Steps</TabsTrigger>
                <TabsTrigger className="flex-1 bg-gray-100 dark:bg-gray-700 hover:bg-white dark:hover:bg-gray-600 data-[state=active]:bg-white dark:data-[state=active]:bg-gray-900 data-[state=active]:text-primary" value="heartrate">Heart Rate</TabsTrigger>
                <TabsTrigger className="flex-1 bg-gray-100 dark:bg-gray-700 hover:bg-white dark:hover:bg-gray-600 data-[state=active]:bg-white dark:data-[state=active]:bg-gray-900 data-[state=active]:text-primary" value="breastsway">Breast Sway</TabsTrigger>
                <TabsTrigger className="flex-1 bg-gray-100 dark:bg-gray-700 hover:bg-white dark:hover:bg-gray-600 data-[state=active]:bg-white dark:data-[state=active]:bg-gray-900 data-[state=active]:text-primary" value="straptension">Under Breast</TabsTrigger>
                <TabsTrigger className="flex-1 bg-gray-100 dark:bg-gray-700 hover:bg-white dark:hover:bg-gray-600 data-[state=active]:bg-white dark:data-[state=active]:bg-gray-900 data-[state=active]:text-primary" value="shouldereffort">Over Shoulder</TabsTrigger>
                <TabsTrigger className="flex-1 bg-gray-100 dark:bg-gray-700 hover:bg-white dark:hover:bg-gray-600 data-[state=active]:bg-white dark:data-[state=active]:bg-gray-900 data-[state=active]:text-primary" value="sleep">Sleep</TabsTrigger>
              </TabsList>
            </div>
            
            <TabsContent value="emotional" className="mt-6">
              <EmotionalHealthHistoryDetail />
            </TabsContent>
            
            <TabsContent value="temperature" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>24-Hour Temperature History</CardTitle>
                  <CardDescription>
                    Temperature readings throughout the day
                  </CardDescription>
                </CardHeader>
                <CardContent className="h-80">
                  {isLoading ? (
                    <div className="w-full h-full bg-muted animate-pulse rounded-md"></div>
                  ) : (
                    <LineChart 
                      data={temperatureData}
                      index="time"
                      categories={["leftTemp", "rightTemp"]}
                      colors={["#ec4899", "#be185d"]}
                      valueFormatter={(v) => `${v.toFixed(1)}°C`}
                      showLegend={true}
                      showXAxis={true}
                      showYAxis={true}
                      showGrid={true}
                    />
                  )}
                </CardContent>
              </Card>
              
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Hourly Average Temperature</CardTitle>
                  <CardDescription>
                    Average temperature by hour of day
                  </CardDescription>
                </CardHeader>
                <CardContent className="h-80">
                  {isLoading ? (
                    <div className="w-full h-full bg-muted animate-pulse rounded-md"></div>
                  ) : (
                    <BarChart 
                      data={hourlyData}
                      index="hour"
                      categories={["avgLeftTemp", "avgRightTemp"]}
                      colors={["#ec4899", "#be185d"]}
                      valueFormatter={(v) => `${v.toFixed(1)}°C`}
                      showLegend={true}
                      showXAxis={true}
                      showYAxis={true}
                    />
                  )}
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="moisture" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>24-Hour Moisture History</CardTitle>
                  <CardDescription>
                    Moisture readings throughout the day
                  </CardDescription>
                </CardHeader>
                <CardContent className="h-80">
                  {isLoading ? (
                    <div className="w-full h-full bg-muted animate-pulse rounded-md"></div>
                  ) : (
                    <LineChart 
                      data={moistureData}
                      index="time"
                      categories={["moisture"]}
                      colors={["#3b82f6"]}
                      valueFormatter={(v) => `${v}%`}
                      showLegend={true}
                      showXAxis={true}
                      showYAxis={true}
                      showGrid={true}
                    />
                  )}
                </CardContent>
              </Card>
              
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Hourly Average Moisture</CardTitle>
                  <CardDescription>
                    Average moisture by hour of day
                  </CardDescription>
                </CardHeader>
                <CardContent className="h-80">
                  {isLoading ? (
                    <div className="w-full h-full bg-muted animate-pulse rounded-md"></div>
                  ) : (
                    <BarChart 
                      data={hourlyData}
                      index="hour"
                      categories={["avgMoisture"]}
                      colors={["#3b82f6"]}
                      valueFormatter={(v) => `${v}%`}
                      showLegend={true}
                      showXAxis={true}
                      showYAxis={true}
                    />
                  )}
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="settings" className="mt-6">
              <SettingHistoryChart />
            </TabsContent>
            
            <TabsContent value="steps" className="mt-6">
              <StepHistoryDetail />
            </TabsContent>
            
            <TabsContent value="heartrate" className="mt-6">
              <HeartRateHistoryDetail />
            </TabsContent>
            
            <TabsContent value="breastsway" className="mt-6">
              <SwayHistoryDetail />
            </TabsContent>
            
            <TabsContent value="straptension" className="mt-6">
              <StrapTensionHistoryDetail />
            </TabsContent>
            
            <TabsContent value="shouldereffort" className="mt-6">
              <ShoulderEffortHistoryDetail />
            </TabsContent>
            
            <TabsContent value="sleep" className="mt-6">
              <SleepHistoryDetail />
            </TabsContent>
          </Tabs>
        </div>
        
        {/* 3. Health data summary cards - Moved to bottom of page */}
        <h2 className="text-2xl font-bold text-primary-dark mb-6 text-center">Health Data Summary</h2>
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[1, 2, 3, 4].map(i => (
              <Card key={i} className="animate-pulse">
                <CardHeader className="pb-2">
                  <div className="h-4 bg-muted rounded w-1/2"></div>
                </CardHeader>
                <CardContent>
                  <div className="h-12 bg-muted rounded"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Avg Temperature</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-center">
                  <div className="text-3xl font-bold text-pink-600">{statsData.avgLeftTemp}°C</div>
                  <span className="mx-2 text-muted-foreground">/</span>
                  <div className="text-3xl font-bold text-pink-800">{statsData.avgRightTemp}°C</div>
                </div>
                <p className="text-sm text-center text-muted-foreground">Left / Right</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Avg Moisture</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-blue-600 text-center">
                  {statsData.avgMoisture}%
                </div>
                <p className="text-sm text-center text-muted-foreground">
                  {statsData.avgMoisture < 20 ? 'Low' : statsData.avgMoisture < 50 ? 'Normal' : 'High'} Average
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Peak Values</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2 text-center">
                  <div>
                    <div className="text-xl font-bold text-pink-600">{statsData.peakTemp}°C</div>
                    <p className="text-xs text-muted-foreground">Max Temp</p>
                  </div>
                  <div>
                    <div className="text-xl font-bold text-blue-600">{statsData.peakMoisture}%</div>
                    <p className="text-xs text-muted-foreground">Max Moisture</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2 text-center">
                  <div>
                    <div className="text-xl font-bold text-green-600">{statsData.restHours}</div>
                    <p className="text-xs text-muted-foreground">Rest Hours</p>
                  </div>
                  <div>
                    <div className="text-xl font-bold text-purple-600">{statsData.totalReadings}</div>
                    <p className="text-xs text-muted-foreground">Total Readings</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  );
};

export default Stats;