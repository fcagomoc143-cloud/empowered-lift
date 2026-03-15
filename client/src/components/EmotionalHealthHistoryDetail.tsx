import { FC, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { LineChart } from "@/components/ui/chart";

interface EmotionalState {
  id: number;
  name: string;
  description: string;
  color: string;
  icon: string;
  score: number;
  timestamp: string;
}

interface EmotionalHealthHistoryDetailProps {
  className?: string;
}

const EmotionalHealthHistoryDetail: FC<EmotionalHealthHistoryDetailProps> = ({ className }) => {
  // Mock data for emotional health history - in a real app, this would come from the backend
  const emotionalHealthHistory: EmotionalState[] = [
    // Today's data (last 24h)
    ...Array.from({ length: 8 }).map((_, i) => ({
      id: i,
      name: i < 2 ? "Pressure Cooker" : i < 4 ? "Calm Waters" : i < 6 ? "Butterfly Frenzy" : "Sweet Release",
      description: i < 2 ? "High stress or tension" : i < 4 ? "Centered and peaceful" : i < 6 ? "Excitement and anticipation" : "Pure bliss and euphoria",
      color: i < 2 ? "#5a189a" : i < 4 ? "#7b2cbf" : i < 6 ? "#c77dff" : "#ff6ec7",
      icon: i < 2 ? "🔥" : i < 4 ? "🌊" : i < 6 ? "🦋" : "✨",
      score: i < 2 ? 30 + Math.random() * 9 : i < 4 ? 50 + Math.random() * 14 : i < 6 ? 70 + Math.random() * 14 : 85 + Math.random() * 15,
      timestamp: new Date(Date.now() - (7 - i) * 3600000).toISOString()
    })),
    
    // Yesterday's data
    ...Array.from({ length: 8 }).map((_, i) => ({
      id: i + 8,
      name: i < 3 ? "Calm Waters" : i < 6 ? "Butterfly Frenzy" : i === 6 ? "Sweet Release" : "Calm Waters",
      description: i < 3 ? "Centered and peaceful" : i < 6 ? "Excitement and anticipation" : i === 6 ? "Pure bliss and euphoria" : "Centered and peaceful",
      color: i < 3 ? "#7b2cbf" : i < 6 ? "#c77dff" : i === 6 ? "#ff6ec7" : "#7b2cbf",
      icon: i < 3 ? "🌊" : i < 6 ? "🦋" : i === 6 ? "✨" : "🌊",
      score: i < 3 ? 50 + Math.random() * 14 : i < 6 ? 70 + Math.random() * 14 : i === 6 ? 85 + Math.random() * 15 : 50 + Math.random() * 14,
      timestamp: new Date(Date.now() - (24 + (7 - i)) * 3600000).toISOString()
    })),
    
    // Data from two days ago
    ...Array.from({ length: 8 }).map((_, i) => ({
      id: i + 16,
      name: i < 2 ? "Pressure Cooker" : i < 5 ? "Calm Waters" : i < 7 ? "Butterfly Frenzy" : "Calm Waters",
      description: i < 2 ? "High stress or tension" : i < 5 ? "Centered and peaceful" : i < 7 ? "Excitement and anticipation" : "Centered and peaceful",
      color: i < 2 ? "#5a189a" : i < 5 ? "#7b2cbf" : i < 7 ? "#c77dff" : "#7b2cbf",
      icon: i < 2 ? "🔥" : i < 5 ? "🌊" : i < 7 ? "🦋" : "🌊",
      score: i < 2 ? 30 + Math.random() * 9 : i < 5 ? 50 + Math.random() * 14 : i < 7 ? 70 + Math.random() * 14 : 50 + Math.random() * 14,
      timestamp: new Date(Date.now() - (48 + (7 - i)) * 3600000).toISOString()
    }))
  ];

  // Format dates to make them more readable
  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    return {
      day: date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
      time: date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    };
  };

  // Group data by day
  const groupedByDay = useMemo(() => {
    const grouped: Record<string, EmotionalState[]> = {};
    
    emotionalHealthHistory.forEach((record) => {
      const date = new Date(record.timestamp);
      const day = date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
      
      if (!grouped[day]) {
        grouped[day] = [];
      }
      
      grouped[day].push(record);
    });
    
    return grouped;
  }, [emotionalHealthHistory]);

  // Calculate daily averages
  const dailyAverages = useMemo(() => {
    return Object.entries(groupedByDay).map(([day, records]) => {
      const avgScore = records.reduce((sum, record) => sum + record.score, 0) / records.length;
      const dominantState = (() => {
        const states: Record<string, number> = {};
        records.forEach(r => {
          if (!states[r.name]) states[r.name] = 0;
          states[r.name]++;
        });
        
        let maxCount = 0;
        let dominantName = "";
        
        Object.entries(states).forEach(([name, count]) => {
          if (count > maxCount) {
            maxCount = count;
            dominantName = name;
          }
        });
        
        return records.find(r => r.name === dominantName);
      })();
      
      return {
        day,
        avgScore: Math.round(avgScore),
        dominantState: dominantState || records[0],
        records
      };
    });
  }, [groupedByDay]);

  // Prepare data for line chart
  const chartData = useMemo(() => {
    return emotionalHealthHistory.map(record => {
      const { time } = formatDate(record.timestamp);
      return {
        time,
        emotionalScore: Math.round(record.score),
        state: record.name
      };
    });
  }, [emotionalHealthHistory]);

  // Get color class based on emotional state name
  const getEmotionalStateColor = (name: string) => {
    switch (name) {
      case "Sweet Release":
        return "bg-pink-400 hover:bg-pink-500";
      case "Butterfly Frenzy":
        return "bg-purple-400 hover:bg-purple-500";
      case "Calm Waters":
        return "bg-indigo-400 hover:bg-indigo-500";
      case "Pressure Cooker":
        return "bg-purple-900 hover:bg-purple-950 text-white";
      default:
        return "bg-gray-400 hover:bg-gray-500";
    }
  };

  return (
    <div className={className}>
      <Card>
        <CardHeader>
          <CardTitle>Emotional Health History</CardTitle>
          <CardDescription>
            Track your emotional health patterns based on EmpowerLift's advanced sensing
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="chart">
            <TabsList className="w-full mb-4">
              <TabsTrigger value="chart">Trend Chart</TabsTrigger>
              <TabsTrigger value="daily">Daily Summary</TabsTrigger>
              <TabsTrigger value="insights">Emotional Insights</TabsTrigger>
            </TabsList>
            
            <TabsContent value="chart">
              <div className="h-80 mb-4">
                <LineChart 
                  data={chartData}
                  index="time"
                  categories={["emotionalScore"]}
                  colors={["#c77dff"]}
                  valueFormatter={(v) => `${v}%`}
                  showLegend={true}
                  showXAxis={true}
                  showYAxis={true}
                  showGrid={true}
                />
              </div>
              
              <div className="p-4 bg-muted/40 rounded-lg mb-4">
                <h4 className="font-medium mb-2">Understanding Your Emotional Score</h4>
                <div className="grid grid-cols-4 gap-2 text-sm">
                  <div className="text-center">
                    <Badge variant="outline" className="bg-purple-900/20 mb-1">0-39%</Badge>
                    <div className="text-xs">Pressure Cooker 🔥</div>
                  </div>
                  <div className="text-center">
                    <Badge variant="outline" className="bg-indigo-400/20 mb-1">40-64%</Badge>
                    <div className="text-xs">Calm Waters 🌊</div>
                  </div>
                  <div className="text-center">
                    <Badge variant="outline" className="bg-purple-400/20 mb-1">65-84%</Badge>
                    <div className="text-xs">Butterfly Frenzy 🦋</div>
                  </div>
                  <div className="text-center">
                    <Badge variant="outline" className="bg-pink-400/20 mb-1">85-100%</Badge>
                    <div className="text-xs">Sweet Release ✨</div>
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="daily">
              <div className="space-y-4">
                {dailyAverages.map((day, idx) => (
                  <div key={idx} className="border rounded-lg overflow-hidden">
                    <div className="bg-muted p-4 flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">{day.day}</h3>
                        <div className="text-sm text-muted-foreground">
                          {day.records.length} recorded states
                        </div>
                      </div>
                      <Badge className={getEmotionalStateColor(day.dominantState.name)}>
                        {day.dominantState.name} {day.dominantState.icon}
                      </Badge>
                    </div>
                    
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-4">
                        <div className="text-sm text-muted-foreground">Avg Emotional Score</div>
                        <div className="font-semibold text-purple-600">{day.avgScore}%</div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-medium">Emotional States</h4>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          {day.records.map((record, i) => {
                            const { time } = formatDate(record.timestamp);
                            return (
                              <div key={i} className="flex items-center p-2 border rounded-md">
                                <div className="mr-2 text-lg">{record.icon}</div>
                                <div className="flex-1">
                                  <div className="font-medium">{record.name}</div>
                                  <div className="text-muted-foreground">{time} • {Math.round(record.score)}%</div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="insights">
              <div className="space-y-6">
                <div className="p-4 bg-muted/20 rounded-lg">
                  <h3 className="text-lg font-medium flex items-center mb-2">
                    <span className="text-xl mr-2">🦋</span>
                    Emotional Patterns
                  </h3>
                  <p className="text-sm mb-4">
                    Your emotional state tends to improve throughout the day, starting in a more
                    focused "Calm Waters" state and reaching moments of "Butterfly Frenzy" in the afternoons.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="border rounded-md p-3">
                      <h4 className="font-medium mb-1">Peak Emotional State</h4>
                      <div className="text-sm text-muted-foreground">
                        Usually occurs between 3pm - 6pm, often during "Sweet Release" moments
                      </div>
                    </div>
                    <div className="border rounded-md p-3">
                      <h4 className="font-medium mb-1">Stress Periods</h4>
                      <div className="text-sm text-muted-foreground">
                        Typically in early mornings and during commute times (8am, 5pm)
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="p-4 bg-muted/20 rounded-lg">
                  <h3 className="text-lg font-medium flex items-center mb-2">
                    <span className="text-xl mr-2">✨</span>
                    Activity Correlations
                  </h3>
                  <p className="text-sm mb-4">
                    Based on your data, we've identified correlations between your emotional states and activities.
                  </p>
                  <div className="space-y-3">
                    <div className="border rounded-md p-3">
                      <div className="flex items-center">
                        <Badge className="bg-pink-400 mr-2">Sweet Release ✨</Badge>
                        <div className="text-sm">Often during leisure activities and after workouts</div>
                      </div>
                    </div>
                    <div className="border rounded-md p-3">
                      <div className="flex items-center">
                        <Badge className="bg-purple-400 mr-2">Butterfly Frenzy 🦋</Badge>
                        <div className="text-sm">Common during social interactions and active recreation</div>
                      </div>
                    </div>
                    <div className="border rounded-md p-3">
                      <div className="flex items-center">
                        <Badge className="bg-indigo-400 mr-2">Calm Waters 🌊</Badge>
                        <div className="text-sm">Typical during focused work and morning routines</div>
                      </div>
                    </div>
                    <div className="border rounded-md p-3">
                      <div className="flex items-center">
                        <Badge className="bg-purple-900 text-white mr-2">Pressure Cooker 🔥</Badge>
                        <div className="text-sm">During stressful meetings and high-intensity activities</div>
                      </div>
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

export default EmotionalHealthHistoryDetail;