import { FC, useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Shield, 
  AlertTriangle, 
  Eye,
  Brain,
  MapPin,
  Phone,
  Heart,
  TrendingUp
} from "lucide-react";
import { useSafety } from "@/lib/SafetyContext";

interface SafetyIntelligenceProps {
  className?: string;
}

const SafetyIntelligence: FC<SafetyIntelligenceProps> = ({ className = "" }) => {
  const { safetyData, updateSafetyData } = useSafety();
  const [moodData, setMoodData] = useState({
    anxiety: 25,
    mood: 75,
    stress: 30
  });
  const [threatLevel, setThreatLevel] = useState("Low");
  const [aiPredictions, setAiPredictions] = useState([
    "Safe environment detected",
    "Recommend staying in well-lit areas",
    "Contact frequency normal"
  ]);

  // Calculate overall safety score based on multiple factors
  const overallSafetyScore = Math.round(
    (safetyData.score + (100 - moodData.anxiety) + moodData.mood + (100 - moodData.stress)) / 4
  );

  const getSafetyColor = (score: number) => {
    if (score >= 80) return "text-green-500 bg-green-50 border-green-200";
    if (score >= 60) return "text-yellow-600 bg-yellow-50 border-yellow-200";
    if (score >= 40) return "text-orange-500 bg-orange-50 border-orange-200";
    return "text-red-500 bg-red-50 border-red-200";
  };

  const getSafetyIcon = (score: number) => {
    if (score >= 80) return <Shield className="h-4 w-4 text-green-500" />;
    if (score >= 60) return <Eye className="h-4 w-4 text-yellow-600" />;
    return <AlertTriangle className="h-4 w-4 text-red-500" />;
  };

  const handleEmergencySOS = () => {
    // In a real app, this would trigger emergency protocols
    alert("Emergency SOS activated! Notifying emergency contacts and authorities.");
  };

  // Simulate mood and safety updates
  useEffect(() => {
    const interval = setInterval(() => {
      setMoodData(prev => ({
        anxiety: Math.max(10, Math.min(90, prev.anxiety + (Math.random() - 0.5) * 10)),
        mood: Math.max(20, Math.min(100, prev.mood + (Math.random() - 0.5) * 8)),
        stress: Math.max(10, Math.min(80, prev.stress + (Math.random() - 0.5) * 12))
      }));

      // Update threat level based on overall safety
      const currentSafety = overallSafetyScore;
      if (currentSafety >= 80) setThreatLevel("Low");
      else if (currentSafety >= 60) setThreatLevel("Medium");
      else setThreatLevel("High");
    }, 15000);

    return () => clearInterval(interval);
  }, [overallSafetyScore]);

  return (
    <Card className={`border-gray-300 bg-white shadow-lg ${className}`}>
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-bold flex items-center gap-2">
          <Brain className="h-5 w-5 text-primary" />
          Safety Intelligence
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Overall Safety Score */}
        <div className={`rounded-lg p-4 border ${getSafetyColor(overallSafetyScore)}`}>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              {getSafetyIcon(overallSafetyScore)}
              <span className="font-medium">Safety Level</span>
            </div>
            <Badge className="bg-primary text-white">
              {overallSafetyScore}% {safetyData.label}
            </Badge>
          </div>
          <Progress value={overallSafetyScore} className="h-3 mb-2" />
          <p className="text-sm">
            Current environment and emotional state analysis
          </p>
        </div>

        {/* Mood-Based Safety Factors */}
        <div className="bg-background/60 rounded-lg p-4 border border-primary/10">
          <h3 className="font-medium mb-3 flex items-center gap-2">
            <Heart className="h-4 w-4 text-pink-500" />
            Emotional Safety Factors
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm">Anxiety Level</span>
              <div className="flex items-center gap-2">
                <Progress value={moodData.anxiety} className="h-2 w-20" />
                <span className="text-xs text-muted-foreground">{moodData.anxiety}%</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Mood Stability</span>
              <div className="flex items-center gap-2">
                <Progress value={moodData.mood} className="h-2 w-20" />
                <span className="text-xs text-muted-foreground">{moodData.mood}%</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Stress Level</span>
              <div className="flex items-center gap-2">
                <Progress value={moodData.stress} className="h-2 w-20" />
                <span className="text-xs text-muted-foreground">{moodData.stress}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* AI Predictions */}
        <div className="bg-background/60 rounded-lg p-4 border border-primary/10">
          <h3 className="font-medium mb-3 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-blue-500" />
            AI Recommendations
          </h3>
          <div className="space-y-2">
            {aiPredictions.map((prediction, index) => (
              <div key={index} className="flex items-start gap-2 text-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                <span className="text-muted-foreground">{prediction}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Safety Actions */}
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="outline"
            className="flex items-center gap-2 h-12"
            onClick={() => window.location.href = '/safety-reports'}
          >
            <MapPin className="h-4 w-4" />
            <span className="text-sm">Report Incident</span>
          </Button>
          
          <Button
            variant="destructive"
            className="flex items-center gap-2 h-12"
            onClick={handleEmergencySOS}
          >
            <Phone className="h-4 w-4" />
            <span className="text-sm">Emergency SOS</span>
          </Button>
        </div>

        {/* Threat Level Indicator */}
        <div className="flex items-center justify-between p-3 rounded-lg bg-background/60 border border-primary/10">
          <span className="text-sm font-medium">Threat Level</span>
          <Badge 
            variant={threatLevel === "Low" ? "default" : threatLevel === "Medium" ? "secondary" : "destructive"}
            className="text-xs"
          >
            {threatLevel}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
};

export default SafetyIntelligence;