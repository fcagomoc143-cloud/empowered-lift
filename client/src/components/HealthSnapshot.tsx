import { FC, useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import CircularProgressRing from "@/components/CircularProgressRing";
import LuxuryHealthRings from "@/components/LuxuryHealthRings";
import { 
  Heart, 
  Footprints, 
  Moon, 
  Target, 
  TrendingUp,
  Clock,
  Award
} from "lucide-react";

interface HealthSnapshotProps {
  className?: string;
}

const HealthSnapshot: FC<HealthSnapshotProps> = ({ className = "" }) => {
  const [healthData, setHealthData] = useState({
    steps: { current: 7834, goal: 10000, trend: "+12%" },
    heartRate: { current: 72, zone: "Resting", trend: "stable" },
    sleep: { hours: 7.2, quality: "Good", efficiency: 89 },
    achievements: 3
  });

  // Simulate real-time health data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setHealthData(prev => ({
        ...prev,
        steps: {
          ...prev.steps,
          current: prev.steps.current + Math.floor(Math.random() * 5)
        },
        heartRate: {
          ...prev.heartRate,
          current: 70 + Math.floor(Math.random() * 10)
        }
      }));
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const stepProgress = (healthData.steps.current / healthData.steps.goal) * 100;
  const sleepProgress = (healthData.sleep.hours / 8) * 100;

  const getHeartRateColor = (rate: number) => {
    if (rate < 60) return "text-blue-500";
    if (rate > 100) return "text-red-500";
    return "text-green-500";
  };

  const getSleepQualityColor = (quality: string) => {
    switch (quality) {
      case "Excellent": return "text-green-500";
      case "Good": return "text-blue-500";
      case "Fair": return "text-yellow-500";
      default: return "text-gray-500";
    }
  };

  return (
    <Card className={`border-gray-300 bg-white shadow-lg ${className}`}>
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-bold flex items-center gap-2">
          <Heart className="h-5 w-5 text-primary" />
          Today's Health Snapshot
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Luxury Health Constellation */}
        <LuxuryHealthRings
          stepsData={healthData.steps}
          heartRateData={healthData.heartRate}
          sleepData={healthData.sleep}
        />

        {/* Daily Achievements */}
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-4 border border-amber-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-amber-500" />
              <span className="font-medium">Today's Achievements</span>
            </div>
            <Badge className="bg-amber-500 text-white">
              {healthData.achievements}
            </Badge>
          </div>
          <div className="flex items-center gap-4 mt-2">
            <div className="flex items-center gap-1">
              <Target className="h-3 w-3 text-amber-500" />
              <span className="text-xs text-muted-foreground">Steps Goal</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3 text-amber-500" />
              <span className="text-xs text-muted-foreground">Active Hours</span>
            </div>
            <div className="flex items-center gap-1">
              <Heart className="h-3 w-3 text-amber-500" />
              <span className="text-xs text-muted-foreground">Heart Zone</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default HealthSnapshot;