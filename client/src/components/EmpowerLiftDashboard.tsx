import { FC, useState } from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useVisualPreferences } from "@/components/VisualPreferenceProvider";
import InteractiveBraVisualization from "@/components/InteractiveBraVisualization";
import CinematicBraVisualization from "@/components/CinematicBraVisualization";
import FashionRunwayVisualization from "@/components/FashionRunwayVisualization";
import PostureAnalysisCamera from "@/components/PostureAnalysisCamera";
import { 
  Bluetooth, 
  BluetoothConnected, 
  Battery, 
  BatteryLow, 
  Zap, 
  Activity,
  Settings,
  Play,
  Pause,
  Camera,
  Target
} from "lucide-react";
import { useBluetooth } from "@/hooks/useBluetooth";
import { useBatteryStatus } from "@/hooks/useBatteryStatus";
import { useToast } from "@/hooks/use-toast";

interface EmpowerLiftDashboardProps {
  currentLiftSettings: { left: number; right: number };
  onLiftSettingsChange: (left: number, right: number) => void;
  activeActivityId: number;
  className?: string;
}

const EmpowerLiftDashboard: FC<EmpowerLiftDashboardProps> = ({
  currentLiftSettings,
  onLiftSettingsChange,
  activeActivityId,
  className = ""
}) => {
  const [leftLift, setLeftLift] = useState(currentLiftSettings.left);
  const [rightLift, setRightLift] = useState(currentLiftSettings.right);
  const [isAdjusting, setIsAdjusting] = useState(false);
  
  const { isConnected } = useBluetooth();
  const { status: batteryStatus } = useBatteryStatus();
  const { toast } = useToast();

  const presets = [
    { name: "Sitting", left: 28, right: 28, icon: "🪑" },
    { name: "Work", left: 35, right: 35, icon: "💼" },
    { name: "Exercise", left: 45, right: 45, icon: "🏃‍♀️" },
    { name: "Sleep", left: 15, right: 15, icon: "😴" },
    { name: "Date Night", left: 42, right: 40, icon: "💕" }
  ];

  const activities = [
    { id: 1, name: "Office Work", confidence: 85 },
    { id: 2, name: "Walking", confidence: 72 },
    { id: 3, name: "Exercise", confidence: 60 },
    { id: 4, name: "Resting", confidence: 45 }
  ];

  const currentActivity = activities.find(a => a.id === activeActivityId) || activities[0];

  const handlePresetClick = (preset: typeof presets[0]) => {
    setLeftLift(preset.left);
    setRightLift(preset.right);
    onLiftSettingsChange(preset.left, preset.right);
    toast({
      title: `${preset.name} Preset Applied`,
      description: `Left: ${preset.left}%, Right: ${preset.right}%`,
    });
  };

  const handleManualAdjustment = () => {
    setIsAdjusting(true);
    onLiftSettingsChange(leftLift, rightLift);
    setTimeout(() => setIsAdjusting(false), 2000);
  };

  const getBatteryIcon = () => {
    if (batteryStatus.level <= 20) return <BatteryLow className="h-4 w-4 text-red-500" />;
    return <Battery className="h-4 w-4 text-green-500" />;
  };

  return (
    <Card className={`border-primary/30 bg-gradient-to-br from-primary/10 to-secondary/10 shadow-lg ${className}`}>
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-bold flex items-center gap-2">
            <Zap className="h-6 w-6 text-primary" />
            EmpowerLift Control Center
          </CardTitle>
          <div className="flex items-center gap-3">
            {/* Connection Status */}
            <div className="flex items-center gap-1">
              {isConnected ? (
                <BluetoothConnected className="h-4 w-4 text-blue-500" />
              ) : (
                <Bluetooth className="h-4 w-4 text-gray-400" />
              )}
              <Badge variant={isConnected ? "default" : "secondary"} className="text-xs">
                {isConnected ? "Connected" : "Disconnected"}
              </Badge>
            </div>
            
            {/* Battery Status */}
            <div className="flex items-center gap-1">
              {getBatteryIcon()}
              <Badge variant={batteryStatus.level <= 20 ? "destructive" : "default"} className="text-xs">
                {Math.round(batteryStatus.level)}%
              </Badge>
            </div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* AI-Detected Activity */}
        <div className="bg-white rounded-lg p-4 border border-gray-300 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-primary" />
              <span className="font-medium">Detected Activity</span>
            </div>
            <Badge className="bg-primary/10 text-primary">
              {currentActivity.confidence}% confident
            </Badge>
          </div>
          <p className="text-lg font-semibold">{currentActivity.name}</p>
          {currentActivity.confidence > 80 && (
            <p className="text-sm text-muted-foreground mt-1">
              AI suggests optimal lift settings for this activity
            </p>
          )}
        </div>

        {/* Current Lift Settings Display */}
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-4 bg-white rounded-lg border border-gray-300 shadow-sm">
            <div className="text-2xl font-bold text-blue-700">{leftLift}%</div>
            <div className="text-sm text-gray-700 font-medium">Left Lift</div>
          </div>
          <div className="text-center p-4 bg-white rounded-lg border border-gray-300 shadow-sm">
            <div className="text-2xl font-bold text-blue-700">{rightLift}%</div>
            <div className="text-sm text-gray-700 font-medium">Right Lift</div>
          </div>
        </div>

        {/* Quick Presets */}
        <div>
          <h3 className="font-medium mb-3 flex items-center gap-2">
            <Settings className="h-4 w-4" />
            Quick Presets
          </h3>
          <div className="grid grid-cols-3 gap-2">
            {presets.slice(0, 3).map((preset) => (
              <Button
                key={preset.name}
                variant="outline"
                className="h-16 flex flex-col items-center justify-center gap-1 hover:bg-primary/10"
                onClick={() => handlePresetClick(preset)}
              >
                <span className="text-lg">{preset.icon}</span>
                <span className="text-sm font-medium">{preset.name}</span>
                <span className="text-xs text-muted-foreground">{preset.left}% | {preset.right}%</span>
              </Button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {presets.slice(3).map((preset) => (
              <Button
                key={preset.name}
                variant="outline"
                className="h-16 flex flex-col items-center justify-center gap-1 hover:bg-primary/10"
                onClick={() => handlePresetClick(preset)}
              >
                <span className="text-lg">{preset.icon}</span>
                <span className="text-sm font-medium">{preset.name}</span>
                <span className="text-xs text-muted-foreground">{preset.left}% | {preset.right}%</span>
              </Button>
            ))}
          </div>
        </div>

        {/* Dramatic Control Modes */}
        <Tabs defaultValue="cinematic" className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-gradient-to-r from-purple-900/50 to-pink-900/50 border border-purple-300/30">
            <TabsTrigger value="cinematic" className="flex items-center gap-2 text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600">
              <Zap className="h-4 w-4" />
              Cinematic
            </TabsTrigger>
            <TabsTrigger value="runway" className="flex items-center gap-2 text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-yellow-500 data-[state=active]:to-orange-500">
              <Target className="h-4 w-4" />
              Runway
            </TabsTrigger>
            <TabsTrigger value="manual" className="flex items-center gap-2 text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600">
              <Settings className="h-4 w-4" />
              Manual
            </TabsTrigger>
            <TabsTrigger value="ai" className="flex items-center gap-2 text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-600 data-[state=active]:to-blue-600">
              <Camera className="h-4 w-4" />
              AI Analysis
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="cinematic" className="mt-6">
            <CinematicBraVisualization
              leftLift={leftLift}
              rightLift={rightLift}
              onLiftChange={(left, right) => {
                setLeftLift(left);
                setRightLift(right);
                onLiftSettingsChange(left, right);
              }}
              isAdjusting={isAdjusting}
            />
          </TabsContent>
          
          <TabsContent value="runway" className="mt-6">
            <FashionRunwayVisualization
              leftLift={leftLift}
              rightLift={rightLift}
              onLiftChange={(left, right) => {
                setLeftLift(left);
                setRightLift(right);
                onLiftSettingsChange(left, right);
              }}
              isAdjusting={isAdjusting}
            />
          </TabsContent>
          
          <TabsContent value="manual" className="mt-6 space-y-4">
            <h3 className="font-medium flex items-center gap-2">
              <Zap className="h-4 w-4" />
              Precision Control
            </h3>
            
            {/* Left Lift Slider */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium">Left Lift: {leftLift}%</label>
              </div>
              <Slider
                value={[leftLift]}
                onValueChange={(value) => setLeftLift(value[0])}
                max={100}
                min={0}
                step={5}
                className="w-full"
              />
            </div>

            {/* Right Lift Slider */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium">Right Lift: {rightLift}%</label>
              </div>
              <Slider
                value={[rightLift]}
                onValueChange={(value) => setRightLift(value[0])}
                max={100}
                min={0}
                step={5}
                className="w-full"
              />
            </div>

            {/* Apply Button */}
            <Button 
              onClick={handleManualAdjustment}
              className="w-full h-12 text-lg"
              disabled={isAdjusting || !isConnected}
            >
              {isAdjusting ? (
                <>
                  <Pause className="h-5 w-5 mr-2 animate-pulse" />
                  Adjusting...
                </>
              ) : (
                <>
                  <Play className="h-5 w-5 mr-2" />
                  Apply Settings
                </>
              )}
            </Button>
          </TabsContent>
          
          <TabsContent value="ai" className="mt-6">
            <PostureAnalysisCamera
              onPostureChange={(analysis) => {
                // Auto-adjust based on posture analysis
                if (analysis.shoulderAlignment < 70) {
                  const newLeft = Math.min(100, leftLift + 10);
                  const newRight = Math.min(100, rightLift + 10);
                  setLeftLift(newLeft);
                  setRightLift(newRight);
                  onLiftSettingsChange(newLeft, newRight);
                  toast({
                    title: "Auto-adjusted based on posture",
                    description: "Increased lift for better shoulder support",
                  });
                }
              }}
            />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default EmpowerLiftDashboard;