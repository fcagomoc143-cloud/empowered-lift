import { FC, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, BarChart } from "@/components/ui/chart";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { getMockReadingsHistory } from "./MockData";

interface SleepHistoryDetailProps {
  className?: string;
}

const SleepHistoryDetail: FC<SleepHistoryDetailProps> = ({ className }) => {
  const [timeRange, setTimeRange] = useState<"week" | "month" | "3months" | "year">("week");
  
  // Mock sleep data
  const sleepData = [
    { date: "May 13", quality: 87, duration: 7.2 },
    { date: "May 14", quality: 92, duration: 7.8 },
    { date: "May 15", quality: 76, duration: 6.5 },
    { date: "May 16", quality: 84, duration: 7.1 },
    { date: "May 17", quality: 68, duration: 5.8 },
    { date: "May 18", quality: 91, duration: 8.2 },
    { date: "May 19", quality: 85, duration: 7.5 },
    { date: "May 20", quality: 79, duration: 6.9 },
  ];
  
  // Mock sleep phase data
  const sleepPhaseData = [
    { date: "May 13", deep: 27, rem: 22, light: 51 },
    { date: "May 14", deep: 32, rem: 25, light: 43 },
    { date: "May 15", deep: 21, rem: 19, light: 60 },
    { date: "May 16", deep: 28, rem: 24, light: 48 },
    { date: "May 17", deep: 18, rem: 15, light: 67 },
    { date: "May 18", deep: 34, rem: 26, light: 40 },
    { date: "May 19", deep: 29, rem: 25, light: 46 },
    { date: "May 20", deep: 24, rem: 22, light: 54 },
  ];
  
  // Mock sleep related metrics
  const sleepMetricsData = [
    { date: "May 13", heartRate: 62, motion: 12, breathing: 14, temperature: 36.1 },
    { date: "May 14", heartRate: 58, motion: 8, breathing: 13, temperature: 36.2 },
    { date: "May 15", heartRate: 65, motion: 18, breathing: 16, temperature: 36.4 },
    { date: "May 16", heartRate: 60, motion: 14, breathing: 14, temperature: 36.3 },
    { date: "May 17", heartRate: 68, motion: 22, breathing: 18, temperature: 36.5 },
    { date: "May 18", heartRate: 55, motion: 7, breathing: 12, temperature: 36.0 },
    { date: "May 19", heartRate: 63, motion: 15, breathing: 15, temperature: 36.3 },
    { date: "May 20", heartRate: 61, motion: 13, breathing: 14, temperature: 36.2 },
  ];
  
  // Mock sleep insights
  const sleepInsights = [
    "Your sleep quality averages 82.8% over the past week",
    "Deep sleep duration has improved by 12% this week",
    "Temperature variations correlate with REM sleep quality",
    "Reduced motion during sleep on days with higher lift settings",
    "Optimal sleep quality is achieved with 35-45% magnetic lift",
    "Breast temperature decreases by 0.8°C during deep sleep phases",
  ];
  
  // Sleep influencers
  const sleepInfluencers = [
    { factor: "Lift Setting", correlation: "High", impact: "Positive", description: "Higher lift settings (35-45%) correlate with better sleep quality" },
    { factor: "Activity Level", correlation: "Medium", impact: "Varies", description: "Moderate activity improves sleep, high intensity can disrupt it" },
    { factor: "Body Temperature", correlation: "High", impact: "Negative", description: "Elevated breast temperature before bed decreases sleep quality" },
    { factor: "Moisture Level", correlation: "Medium", impact: "Negative", description: "Higher moisture levels correlate with more disrupted sleep" },
    { factor: "Under Breast Strap", correlation: "High", impact: "Positive", description: "Relaxed strap mode during sleep increases comfort and quality" },
    { factor: "Over Shoulder Strap", correlation: "Medium", impact: "Positive", description: "Minimal effort mode during sleep improves deep sleep duration" },
  ];
  
  // Calculate sleep analytics
  const sleepAnalytics = {
    avgQuality: sleepData.reduce((sum, day) => sum + day.quality, 0) / sleepData.length,
    avgDuration: sleepData.reduce((sum, day) => sum + day.duration, 0) / sleepData.length,
    bestQualityDay: sleepData.reduce((best, day) => day.quality > best.quality ? day : best, sleepData[0]),
    worstQualityDay: sleepData.reduce((worst, day) => day.quality < worst.quality ? day : worst, sleepData[0]),
    avgDeepSleep: sleepPhaseData.reduce((sum, day) => sum + day.deep, 0) / sleepPhaseData.length,
    avgRemSleep: sleepPhaseData.reduce((sum, day) => sum + day.rem, 0) / sleepPhaseData.length,
    avgLightSleep: sleepPhaseData.reduce((sum, day) => sum + day.light, 0) / sleepPhaseData.length,
  };

  return (
    <div className={className}>
      <div className="flex flex-col space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Sleep Health History</h2>
          
          <div className="flex space-x-2">
            <button 
              className={`px-3 py-1 rounded-full text-xs font-medium ${timeRange === 'week' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700'}`}
              onClick={() => setTimeRange('week')}
            >
              Week
            </button>
            <button 
              className={`px-3 py-1 rounded-full text-xs font-medium ${timeRange === 'month' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700'}`}
              onClick={() => setTimeRange('month')}
            >
              Month
            </button>
            <button 
              className={`px-3 py-1 rounded-full text-xs font-medium ${timeRange === '3months' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700'}`}
              onClick={() => setTimeRange('3months')}
            >
              3 Months
            </button>
            <button 
              className={`px-3 py-1 rounded-full text-xs font-medium ${timeRange === 'year' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700'}`}
              onClick={() => setTimeRange('year')}
            >
              Year
            </button>
          </div>
        </div>
        
        {/* Sleep Quality Analytics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="py-4">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Average Sleep Quality</p>
                <h3 className="text-3xl font-bold text-primary mt-1">{sleepAnalytics.avgQuality.toFixed(1)}%</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  {sleepAnalytics.avgQuality > 85 ? 'Excellent' : 
                   sleepAnalytics.avgQuality > 75 ? 'Good' : 
                   sleepAnalytics.avgQuality > 65 ? 'Fair' : 'Needs Improvement'}
                </p>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="py-4">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Average Duration</p>
                <h3 className="text-3xl font-bold text-primary mt-1">{sleepAnalytics.avgDuration.toFixed(1)}h</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  {sleepAnalytics.avgDuration >= 8 ? 'Optimal' : 
                   sleepAnalytics.avgDuration >= 7 ? 'Good' : 
                   sleepAnalytics.avgDuration >= 6 ? 'Adequate' : 'Insufficient'}
                </p>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="py-4">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Sleep Phases</p>
                <div className="flex justify-center items-center gap-2 mt-2">
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground">Deep</p>
                    <p className="text-md font-bold text-blue-600">{sleepAnalytics.avgDeepSleep.toFixed(0)}%</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground">REM</p>
                    <p className="text-md font-bold text-purple-600">{sleepAnalytics.avgRemSleep.toFixed(0)}%</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground">Light</p>
                    <p className="text-md font-bold text-cyan-600">{sleepAnalytics.avgLightSleep.toFixed(0)}%</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="py-4">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Best Quality</p>
                <h3 className="text-2xl font-bold text-green-500 mt-1">{sleepAnalytics.bestQualityDay.quality}%</h3>
                <p className="text-xs text-muted-foreground mt-1">{sleepAnalytics.bestQualityDay.date}</p>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <Tabs defaultValue="quality" className="w-full">
          <TabsList className="grid grid-cols-3 mb-4">
            <TabsTrigger value="quality">Sleep Quality</TabsTrigger>
            <TabsTrigger value="phases">Sleep Phases</TabsTrigger>
            <TabsTrigger value="insights">Sleep Insights</TabsTrigger>
          </TabsList>
          
          <TabsContent value="quality">
            <div className="grid grid-cols-1 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Sleep Duration and Quality</CardTitle>
                </CardHeader>
                <CardContent className="h-80">
                  <LineChart 
                    data={sleepData}
                    index="date"
                    categories={["quality", "duration"]}
                    colors={["#8b5cf6", "#3b82f6"]}
                    valueFormatter={(v) => v.toString().includes('.') ? `${v}h` : `${v}%`}
                    showLegend={true}
                    showXAxis={true}
                    showYAxis={true}
                    showGrid={true}
                  />
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Sleep Metrics Correlation</CardTitle>
                </CardHeader>
                <CardContent className="h-80">
                  <LineChart 
                    data={sleepMetricsData}
                    index="date"
                    categories={["heartRate", "motion", "breathing", "temperature"]}
                    colors={["#ef4444", "#10b981", "#6366f1", "#f59e0b"]}
                    valueFormatter={(v) => v.toString()}
                    showLegend={true}
                    showXAxis={true}
                    showYAxis={true}
                    showGrid={true}
                  />
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          
          <TabsContent value="phases">
            <div className="grid grid-cols-1 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Sleep Phase Distribution</CardTitle>
                </CardHeader>
                <CardContent className="h-80">
                  <BarChart 
                    data={sleepPhaseData}
                    index="date"
                    categories={["deep", "rem", "light"]}
                    colors={["#2563eb", "#9333ea", "#06b6d4"]}
                    valueFormatter={(v) => `${v}%`}
                    showLegend={true}
                    showXAxis={true}
                    showYAxis={true}
                  />
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Sleep Phase Trends</CardTitle>
                </CardHeader>
                <CardContent className="h-80">
                  <LineChart 
                    data={sleepPhaseData}
                    index="date"
                    categories={["deep", "rem", "light"]}
                    colors={["#2563eb", "#9333ea", "#06b6d4"]}
                    valueFormatter={(v) => `${v}%`}
                    showLegend={true}
                    showXAxis={true}
                    showYAxis={true}
                    showGrid={true}
                  />
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          
          <TabsContent value="insights">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Sleep Insights</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {sleepInsights.map((insight, index) => (
                      <li key={index} className="flex items-start">
                        <div className="flex-shrink-0 h-5 w-5 rounded-full bg-violet-100 text-violet-500 flex items-center justify-center mt-0.5 mr-2">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3">
                            <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span className="text-sm">{insight}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Sleep Influencers</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="min-w-full text-sm">
                      <thead>
                        <tr>
                          <th className="text-left font-medium py-2">Factor</th>
                          <th className="text-left font-medium py-2">Impact</th>
                          <th className="text-left font-medium py-2">Correlation</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {sleepInfluencers.map((factor, index) => (
                          <tr key={index}>
                            <td className="py-2">{factor.factor}</td>
                            <td className="py-2">
                              <Badge variant={factor.impact === 'Positive' ? 'default' : factor.impact === 'Negative' ? 'destructive' : 'outline'} 
                                className={factor.impact === 'Positive' ? 'bg-green-100 text-green-800' : ''}>
                                {factor.impact}
                              </Badge>
                            </td>
                            <td className="py-2">
                              <Badge variant="outline" className={
                                factor.correlation === 'High' ? 'bg-green-100 text-green-800' : 
                                factor.correlation === 'Medium' ? 'bg-amber-100 text-amber-800' : 
                                'bg-blue-100 text-blue-800'
                              }>
                                {factor.correlation}
                              </Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default SleepHistoryDetail;