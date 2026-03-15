import { FC, useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Activity, 
  Gauge, 
  Waves, 
  Shirt,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  CheckCircle
} from "lucide-react";

interface SmartStatusBarProps {
  className?: string;
}

const SmartStatusBar: FC<SmartStatusBarProps> = ({ className = "" }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [sensorData, setSensorData] = useState({
    sway: { level: 32, status: "Normal", color: "green" },
    tension: { level: 45, status: "Optimal", color: "blue" },
    shoulder: { level: 28, status: "Comfortable", color: "green" },
    temperature: { level: 98.6, status: "Normal", color: "green" },
    moisture: { level: 15, status: "Dry", color: "green" }
  });

  // Simulate real-time sensor updates
  useEffect(() => {
    const interval = setInterval(() => {
      setSensorData(prev => ({
        sway: {
          level: Math.max(10, Math.min(80, prev.sway.level + (Math.random() - 0.5) * 6)),
          status: prev.sway.level > 60 ? "High" : prev.sway.level > 30 ? "Normal" : "Low",
          color: prev.sway.level > 60 ? "red" : prev.sway.level > 30 ? "green" : "blue"
        },
        tension: {
          level: Math.max(15, Math.min(75, prev.tension.level + (Math.random() - 0.5) * 4)),
          status: prev.tension.level > 65 ? "Tight" : prev.tension.level > 25 ? "Optimal" : "Loose",
          color: prev.tension.level > 65 ? "red" : prev.tension.level > 25 ? "blue" : "yellow"
        },
        shoulder: {
          level: Math.max(10, Math.min(70, prev.shoulder.level + (Math.random() - 0.5) * 5)),
          status: prev.shoulder.level > 50 ? "Strained" : prev.shoulder.level > 20 ? "Comfortable" : "Relaxed",
          color: prev.shoulder.level > 50 ? "red" : prev.shoulder.level > 20 ? "green" : "blue"
        },
        temperature: {
          level: Math.max(97, Math.min(100, prev.temperature.level + (Math.random() - 0.5) * 0.4)),
          status: prev.temperature.level > 99 ? "Warm" : "Normal",
          color: prev.temperature.level > 99 ? "red" : "green"
        },
        moisture: {
          level: Math.max(5, Math.min(40, prev.moisture.level + (Math.random() - 0.5) * 3)),
          status: prev.moisture.level > 30 ? "Wet" : prev.moisture.level > 15 ? "Moist" : "Dry",
          color: prev.moisture.level > 30 ? "red" : prev.moisture.level > 15 ? "yellow" : "green"
        }
      }));
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (color: string) => {
    switch (color) {
      case "red": return "text-red-500 bg-red-50 border-red-200";
      case "yellow": return "text-yellow-600 bg-yellow-50 border-yellow-200";
      case "blue": return "text-blue-500 bg-blue-50 border-blue-200";
      default: return "text-green-500 bg-green-50 border-green-200";
    }
  };

  const getStatusIcon = (color: string) => {
    if (color === "red") return <AlertTriangle className="h-3 w-3" />;
    return <CheckCircle className="h-3 w-3" />;
  };

  const overallComfort = Math.round(
    (sensorData.sway.level + sensorData.tension.level + sensorData.shoulder.level) / 3
  );

  return (
    <Card className={`border-gray-300 bg-white shadow-lg ${className}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-bold flex items-center gap-2">
            <Gauge className="h-5 w-5 text-primary" />
            Smart Status
          </CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className="h-8 w-8 p-0"
          >
            {isExpanded ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-3">
        {/* Overall Comfort Score */}
        <div className="bg-background/60 rounded-lg p-3 border border-primary/10">
          <div className="flex items-center justify-between mb-2">
            <span className="font-medium">Overall Comfort</span>
            <Badge className={getStatusColor(overallComfort > 60 ? "red" : overallComfort > 30 ? "green" : "blue")}>
              {overallComfort > 60 ? "High Activity" : overallComfort > 30 ? "Optimal" : "Low Activity"}
            </Badge>
          </div>
          <Progress value={overallComfort} className="h-2" />
        </div>

        {/* Quick Status Indicators */}
        <div className="grid grid-cols-3 gap-2">
          <div className={`p-2 rounded-md border text-center ${getStatusColor(sensorData.sway.color)}`}>
            <Waves className="h-4 w-4 mx-auto mb-1" />
            <div className="text-xs font-medium">Sway</div>
            <div className="text-xs">{sensorData.sway.status}</div>
          </div>
          
          <div className={`p-2 rounded-md border text-center ${getStatusColor(sensorData.tension.color)}`}>
            <Shirt className="h-4 w-4 mx-auto mb-1" />
            <div className="text-xs font-medium">Tension</div>
            <div className="text-xs">{sensorData.tension.status}</div>
          </div>
          
          <div className={`p-2 rounded-md border text-center ${getStatusColor(sensorData.shoulder.color)}`}>
            <Activity className="h-4 w-4 mx-auto mb-1" />
            <div className="text-xs font-medium">Shoulder</div>
            <div className="text-xs">{sensorData.shoulder.status}</div>
          </div>
        </div>

        {/* Expanded Details */}
        {isExpanded && (
          <div className="space-y-3 mt-4 pt-3 border-t border-primary/10">
            {/* Detailed Readings */}
            {Object.entries(sensorData).map(([key, data]) => (
              <div key={key} className="bg-background/60 rounded-lg p-3 border border-primary/10">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {getStatusIcon(data.color)}
                    <span className="font-medium capitalize">{key}</span>
                  </div>
                  <Badge variant="outline" className={getStatusColor(data.color)}>
                    {data.status}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    {key === 'temperature' ? `${data.level.toFixed(1)}°F` : `${Math.round(data.level)}%`}
                  </span>
                  <Progress value={data.level} className="h-1 w-20" />
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default SmartStatusBar;