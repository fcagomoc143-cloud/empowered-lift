import React, { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart } from "@/components/ui/chart";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { getMockLatestReading, getMockReadingsHistory } from './MockData';
import EmotionalHealth from './EmotionalHealth';
import ActivityCard from './ActivityCard';
import ActivityPresets from './ActivityPresets';
import { useToast } from "@/hooks/use-toast";
import { Cpu, ZapIcon } from 'lucide-react';

interface ReadingsPanelProps {
  // Optional props can be passed to customize initial values or behavior
  initialTemp?: { left: number; right: number };
  initialSweat?: number;
  activeActivityId?: number;
  onActivityChange?: (id: number) => void;
  onLiftSettingsChange?: (leftLift: number, rightLift: number) => void;
}

const ReadingsPanel: React.FC<ReadingsPanelProps> = ({ 
  initialTemp = { left: 34.5, right: 34.2 },
  initialSweat = 25,
  activeActivityId = 1,
  onActivityChange,
  onLiftSettingsChange
}) => {
  // Use mock data temporarily while we're fixing the API endpoints
  const mockLatestReading = getMockLatestReading();
  const mockReadingsHistory = getMockReadingsHistory(12);
  
  // For when the API endpoints are working correctly
  const { data: latestReading, isLoading: isLoadingLatest } = useQuery({
    queryKey: ['/api/readings/latest'],
    queryFn: () => apiRequest('/api/readings/latest'),
    enabled: false, // Temporarily disable while fixing API
  });

  // Fetch history for charts
  const { data: readingsHistory, isLoading: isLoadingHistory } = useQuery({
    queryKey: ['/api/readings/history'],
    queryFn: () => apiRequest('/api/readings/history'),
    enabled: false, // Temporarily disable while fixing API
  });

  // Fetch AI recommendations
  const { data: aiRecommendations, isLoading: isLoadingAI } = useQuery({
    queryKey: ['/api/ai/recommendations', activeActivityId],
    queryFn: () => apiRequest(`/api/ai/recommendations/${activeActivityId}`),
    enabled: true,
  });

  const [tempLeft, setTempLeft] = useState(initialTemp.left);
  const [tempRight, setTempRight] = useState(initialTemp.right);
  const [sweatLevel, setSweatLevel] = useState(initialSweat);
  // Use the activeActivityId from props or default to 1
  const [activeActivity, setActiveActivity] = useState<number>(activeActivityId);
  const [isAIMode, setIsAIMode] = useState<boolean>(true);
  const [customLeftLift, setCustomLeftLift] = useState<number>(40);
  const [customRightLift, setCustomRightLift] = useState<number>(40);
  const { toast } = useToast();

  // Mock activity data for Activity Presets
  const activities = [
    {
      id: 1,
      name: "Walking",
      description: "Light support, natural movement",
      liftLevel: 40,
      imageUrl: "https://images.pexels.com/photos/4149022/pexels-photo-4149022.jpeg"
    },
    {
      id: 2,
      name: "Running",
      description: "High support, minimal bounce",
      liftLevel: 80,
      imageUrl: "https://images.pexels.com/photos/2773700/pexels-photo-2773700.jpeg"
    },
    {
      id: 3,
      name: "Posture Support",
      description: "Balanced support for good posture",
      liftLevel: 60,
      imageUrl: "https://images.pexels.com/photos/866023/pexels-photo-866023.jpeg"
    },
    {
      id: 4,
      name: "Relaxation",
      description: "Minimal support for comfort",
      liftLevel: 20,
      imageUrl: "https://images.pexels.com/photos/3765114/pexels-photo-3765114.jpeg"
    }
  ];

  // Handle activity selection
  const handleActivityClick = (id: number) => {
    setActiveActivity(id);
    
    // Update body metrics based on the selected activity
    updateMetricsForActivity(id);
    
    // Notify parent component to update Current Activity
    if (onActivityChange) {
      onActivityChange(id);
    }
    
  };
  
  // Helper function to update metrics based on activity
  const updateMetricsForActivity = (activityId: number) => {
    const activity = activities.find(a => a.id === activityId);
    if (!activity) return;
    
    switch(activity.name) {
      case "Walking":
        setTempLeft(35.2);
        setTempRight(35.0);
        setSweatLevel(30);
        break;
      case "Running":
        setTempLeft(36.8);
        setTempRight(36.6);
        setSweatLevel(65);
        break;
      case "Posture Support":
        setTempLeft(35.8);
        setTempRight(35.7);
        setSweatLevel(40);
        break;
      case "Relaxation":
        setTempLeft(34.8);
        setTempRight(34.6);
        setSweatLevel(15);
        break;
      default:
        setTempLeft(initialTemp.left);
        setTempRight(initialTemp.right);
        setSweatLevel(initialSweat);
    }
    toast({
      title: "Activity Changed",
      description: `${activities.find(a => a.id === activityId)?.name} mode activated`,
    });
  };

  // Update state when readings are fetched - only run this effect once on mount
  useEffect(() => {
    // Use mockLatestReading while the API is being developed
    const readingData = getMockLatestReading();
    
    setTempLeft(readingData.leftTemperature || initialTemp.left);
    setTempRight(readingData.rightTemperature || initialTemp.right);
    setSweatLevel(readingData.moistureLevel || initialSweat);
    // Empty dependency array means this only runs once on mount
  }, []);
  
  // Keep internal state in sync with prop
  useEffect(() => {
    setActiveActivity(activeActivityId);
  }, [activeActivityId]);

  // Format data for charts - using mock data for now
  // Define data only once to prevent re-renders
  // Format data for charts - using memo to prevent infinite re-renders
  const chartData = useMemo(() => {
    // Process the data once for both charts to prevent flickering
    return mockReadingsHistory.map((reading: any) => ({
      time: new Date(reading.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      leftTemp: reading.leftTemperature,
      rightTemp: reading.rightTemperature,
      leftMoisture: reading.leftMoistureLevel,
      rightMoisture: reading.rightMoistureLevel,
    }));
  }, [mockReadingsHistory]); // Add proper dependency

  // Use the same data source for both charts
  const temperatureData = chartData;
  const moistureData = chartData;

  return (
    <div className="space-y-6 mt-4">
      <h2 className="text-2xl font-semibold text-center mb-4">Body Metrics</h2>
      
      {/* Current Setting Status Card with AI/Manual Toggle */}
      <Card className="mb-4">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-medium">Current Setting</h3>
              <p className="text-sm text-muted-foreground">{activities.find(a => a.id === activeActivity)?.name} preset</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="text-lg font-bold">
                L: <span className="text-pink-600">{isAIMode ? activities.find(a => a.id === activeActivity)?.liftLevel : customLeftLift}%</span> | 
                R: <span className="text-pink-600">{isAIMode ? activities.find(a => a.id === activeActivity)?.liftLevel : customRightLift}%</span>
              </div>
              {isAIMode && (
                <div className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-1 rounded-full">
                  Optimal for current activity
                </div>
              )}
            </div>
          </div>
          
          {/* AI/Manual Mode Toggle */}
          <div className="border-t pt-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Switch 
                  id="ai-mode" 
                  checked={isAIMode}
                  onCheckedChange={(checked) => {
                    setIsAIMode(checked);
                    
                    if (checked) {
                      // Switching to AI Mode
                      const liftLevel = activities.find(a => a.id === activeActivity)?.liftLevel || 40;
                      if (onLiftSettingsChange) {
                        onLiftSettingsChange(liftLevel, liftLevel);
                      }
                      toast({
                        title: "AI Mode Activated",
                        description: "Settings will be automatically optimized",
                      });
                    } else {
                      // Switching to Manual Mode
                      if (onLiftSettingsChange) {
                        onLiftSettingsChange(customLeftLift, customRightLift);
                      }
                      toast({
                        title: "Manual Mode Activated",
                        description: "You have full control over the settings",
                      });
                    }
                  }}
                />
                <div>
                  <label 
                    htmlFor="ai-mode" 
                    className="text-sm font-medium flex items-center cursor-pointer"
                  >
                    {isAIMode ? (
                      <Cpu className="mr-1 h-4 w-4 text-blue-600" />
                    ) : (
                      <ZapIcon className="mr-1 h-4 w-4 text-amber-600" />
                    )}
                    {isAIMode ? "AI Mode" : "Manual Mode"}
                  </label>
                  <p className="text-xs text-muted-foreground">
                    {isAIMode 
                      ? "Smart settings based on activity and metrics" 
                      : "Full control over lift settings"}
                  </p>
                </div>
              </div>
              {isAIMode ? (
                <Badge variant="outline" className="bg-blue-50 text-blue-800 border-blue-200">
                  Auto-adjusting
                </Badge>
              ) : (
                <motion.div
                  whileTap={{ scale: 0.97 }}
                  className="text-xs"
                >
                  <Button 
                    size="sm" 
                    variant="outline"
                    className="text-xs"
                    onClick={() => {
                      if (aiRecommendations?.liftRecommendation) {
                        const { leftLift, rightLift } = aiRecommendations.liftRecommendation;
                        setCustomLeftLift(leftLift);
                        setCustomRightLift(rightLift);
                        if (onLiftSettingsChange) {
                          onLiftSettingsChange(leftLift, rightLift);
                        }
                        toast({
                          title: "Applied AI Recommendation",
                          description: `Set to L: ${leftLift}%, R: ${rightLift}%`,
                        });
                      }
                    }}
                  >
                    <Cpu className="h-3 w-3 mr-1" />
                    Apply AI Suggestion
                  </Button>
                </motion.div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Activity Presets Section - placed before Emotional Health */}
      <ActivityPresets
        activeActivityId={activeActivity}
        onActivityChange={onActivityChange}
      />
      
      {/* Emotional Health Section */}
      <EmotionalHealth />
      
      {/* Under Breast Strap Tension Status Card */}
      <Card className="mb-4">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-medium">Under Breast Strap Tension</h3>
              <p className="text-sm text-muted-foreground">Current tension mode</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="text-lg font-bold">
                <span className="text-purple-600">55%</span> tension
              </div>
              <div className="bg-purple-100 text-purple-800 text-xs font-medium px-2.5 py-1 rounded-full">
                Dance Mode
              </div>
            </div>
          </div>
          <div className="mt-4">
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
                className="h-4 w-4 rounded-full bg-purple-600 border-2 border-white absolute top-0"
                style={{ left: `55%`, marginLeft: '-8px', marginTop: '12px' }}
              ></div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Temperature Card */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Temperature</CardTitle>
            <CardDescription>Current skin temperature readings</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between text-center mb-4">
              <div className="w-1/2 p-2">
                <div className="text-sm text-muted-foreground">Left Cup</div>
                <div className="text-2xl font-bold text-pink-600">
                  {isLoadingLatest ? "--.-" : tempLeft.toFixed(1)}°C
                </div>
              </div>
              <div className="w-1/2 p-2">
                <div className="text-sm text-muted-foreground">Right Cup</div>
                <div className="text-2xl font-bold text-pink-600">
                  {isLoadingLatest ? "--.-" : tempRight.toFixed(1)}°C
                </div>
              </div>
            </div>
            
            {/* Temperature Chart */}
            {isLoadingHistory ? (
              <div className="w-full h-40 bg-muted animate-pulse rounded-md"></div>
            ) : (
              <div className="w-full h-40">
                <LineChart 
                  data={temperatureData}
                  index="time"
                  categories={["leftTemp", "rightTemp"]}
                  colors={["#ec4899", "#be185d"]}
                  valueFormatter={(v) => `${v.toFixed(1)}°C`}
                  showLegend={true}
                />
              </div>
            )}
          </CardContent>
        </Card>
        
        {/* Moisture Card */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Moisture Level</CardTitle>
            <CardDescription>Current perspiration levels</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center mb-4">
              <div className="text-3xl font-bold text-blue-600">
                {isLoadingLatest ? "--" : sweatLevel}%
              </div>
              <div className="text-sm text-muted-foreground mt-1">
                {sweatLevel < 20 ? "Low" : sweatLevel < 50 ? "Normal" : "High"} moisture
              </div>
              <div className="text-sm bg-green-50 text-green-700 px-2 py-1 rounded-full inline-block mt-2">
                Normal at rest
              </div>
            </div>
            
            {/* Moisture Chart */}
            {isLoadingHistory ? (
              <div className="w-full h-40 bg-muted animate-pulse rounded-md"></div>
            ) : (
              <div className="w-full h-40">
                <LineChart 
                  data={moistureData}
                  index="time"
                  categories={["leftMoisture", "rightMoisture"]}
                  colors={["#8b5cf6", "#ec4899"]}
                  valueFormatter={(v) => `${v}%`}
                  showLegend={true}
                />
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ReadingsPanel;