import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, Shield, AlertTriangle, Heart } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface MoodMetrics {
  anxietyLevel: number;
  moodStability: number;
  stressResilience: number;
}

interface SafetyRecommendation {
  id: number;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  actionSteps: string[];
  moodImpact: string;
}

export default function MoodBasedSafetyEngine() {
  const [moodMetrics, setMoodMetrics] = useState<MoodMetrics>({
    anxietyLevel: 50,
    moodStability: 50,
    stressResilience: 50
  });
  
  const [recommendations, setRecommendations] = useState<SafetyRecommendation[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [safetyScore, setSafetyScore] = useState<number | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  
  const { toast } = useToast();

  // Generate safety recommendations based on mood metrics
  const generateRecommendations = () => {
    setIsAnalyzing(true);
    
    // Simulate API call with timeout
    setTimeout(() => {
      // Calculate overall safety score (0-100)
      const calculatedScore = calculateSafetyScore(moodMetrics);
      setSafetyScore(calculatedScore);
      
      // Generate personalized recommendations based on mood metrics
      const newRecommendations = getRecommendationsForMood(moodMetrics, calculatedScore);
      setRecommendations(newRecommendations);
      
      setLastUpdated(new Date());
      setIsAnalyzing(false);
      
      toast({
        title: "Mood Analysis Complete",
        description: "Your safety recommendations have been updated based on your current emotional state.",
        duration: 3000,
      });
    }, 1500);
  };
  
  // Calculate safety score based on mood metrics
  const calculateSafetyScore = (metrics: MoodMetrics): number => {
    // Higher anxiety lowers score, higher stability and resilience raise score
    const anxietyFactor = 100 - metrics.anxietyLevel; // Invert so higher is better
    const stabilityFactor = metrics.moodStability;
    const resilienceFactor = metrics.stressResilience;
    
    // Weighted average with anxiety having higher impact
    const score = (anxietyFactor * 0.5) + (stabilityFactor * 0.25) + (resilienceFactor * 0.25);
    return Math.round(score);
  };
  
  // Get safety recommendations based on mood and safety score
  const getRecommendationsForMood = (metrics: MoodMetrics, score: number): SafetyRecommendation[] => {
    const recommendations: SafetyRecommendation[] = [];
    
    // High Anxiety Recommendations
    if (metrics.anxietyLevel > 70) {
      recommendations.push({
        id: 1,
        title: "Activate EYES ON Feature",
        description: "Your anxiety level indicates potential concern. Consider activating the EYES ON feature for enhanced monitoring.",
        priority: 'high',
        actionSteps: [
          "Navigate to the EYES ON tab",
          "Press 'Start Monitoring'",
          "Set alert threshold to 'Immediate'"
        ],
        moodImpact: "Reduces anxiety by 15-20% through increased sense of security"
      });
      
      recommendations.push({
        id: 2,
        title: "Share Location with Trusted Contact",
        description: "During high anxiety periods, share your location with a trusted contact from your Good Guys list.",
        priority: 'high',
        actionSteps: [
          "Open Good Guys tab",
          "Select a trusted contact",
          "Tap 'Share Location' option",
          "Set duration to match your activity"
        ],
        moodImpact: "Reduces anxiety by providing connection to support network"
      });
    }
    
    // Low Mood Stability Recommendations
    if (metrics.moodStability < 40) {
      recommendations.push({
        id: 3,
        title: "Consult AI Friend for Emotional Support",
        description: "Your mood stability indicates potential distress. The AI Friend can provide immediate emotional support.",
        priority: 'medium',
        actionSteps: [
          "Navigate to AI Friend tab",
          "Begin conversation about your feelings",
          "Follow breathing exercise prompts if offered"
        ],
        moodImpact: "Can increase mood stability through guided emotional processing"
      });
    }
    
    // Low Stress Resilience Recommendations
    if (metrics.stressResilience < 30) {
      recommendations.push({
        id: 4,
        title: "Activate Emergency Protocol",
        description: "Your stress resilience is currently very low. Consider emergency protocols for maximum safety.",
        priority: 'high',
        actionSteps: [
          "Contact a trusted person immediately",
          "Consider using the SOS feature if in immediate danger",
          "Move to a public, well-lit area if possible"
        ],
        moodImpact: "Provides structure during high-stress periods when decision-making is impaired"
      });
    }
    
    // Based on overall safety score
    if (score < 40) {
      recommendations.push({
        id: 5,
        title: "Full Safety Mode Activation",
        description: "Your overall safety score indicates significant vulnerability. Activate full safety protocols.",
        priority: 'high',
        actionSteps: [
          "Enable EYES ON monitoring",
          "Share location with 3+ trusted contacts",
          "Activate periodic check-in alerts",
          "Consider using public transportation or ride services"
        ],
        moodImpact: "Comprehensive safety protocol to address multiple emotional vulnerabilities"
      });
    } else if (score < 70) {
      recommendations.push({
        id: 6,
        title: "Enhanced Awareness Mode",
        description: "Your safety score indicates moderate vulnerability. Remain aware of surroundings.",
        priority: 'medium',
        actionSteps: [
          "Avoid isolated areas",
          "Keep phone charged and accessible",
          "Pre-plan your route to avoid unknown areas"
        ],
        moodImpact: "Balanced approach that acknowledges emotional state without escalating anxiety"
      });
    } else {
      recommendations.push({
        id: 7,
        title: "Standard Safety Practices",
        description: "Your emotional state indicates good resilience. Maintain standard safety practices.",
        priority: 'low',
        actionSteps: [
          "Stay aware of surroundings",
          "Keep phone charged",
          "Check in with contacts as needed"
        ],
        moodImpact: "Reinforces positive emotional state while maintaining appropriate safety"
      });
    }
    
    // Randomize an additional recommendation based on score to add variety
    const additionalRecs: SafetyRecommendation[] = [
      {
        id: 8,
        title: "Environmental Safety Check",
        description: "Assess your environment for potential safety issues.",
        priority: score < 50 ? 'medium' : 'low' as 'medium' | 'low',
        actionSteps: [
          "Check lighting conditions",
          "Verify access to exits",
          "Identify safe public spaces nearby"
        ],
        moodImpact: "Creates sense of control and preparedness"
      },
      {
        id: 9,
        title: "Digital Safety Review",
        description: "Review your digital safety settings and location sharing.",
        priority: score < 60 ? 'medium' : 'low' as 'medium' | 'low',
        actionSteps: [
          "Check privacy settings on social media",
          "Review location sharing settings",
          "Update emergency contacts"
        ],
        moodImpact: "Reduces anxiety about digital vulnerability"
      },
      {
        id: 10,
        title: "Community Safety Network",
        description: "Engage with community safety resources and networks.",
        priority: score < 40 ? 'high' : 'low' as 'high' | 'low',
        actionSteps: [
          "Check local safety reports in your area",
          "Review recent Boogeyman reports nearby",
          "Connect with community safety groups"
        ],
        moodImpact: "Builds sense of community support and belonging"
      }
    ];
    
    // Add one random additional recommendation
    const randomRec = additionalRecs[Math.floor(Math.random() * additionalRecs.length)];
    recommendations.push(randomRec);
    
    return recommendations;
  };
  
  // Get color based on safety score
  const getSafetyScoreColor = (score: number | null): string => {
    if (score === null) return 'bg-gray-200 text-gray-700';
    if (score < 40) return 'bg-red-100 text-red-800 border-red-200';
    if (score < 70) return 'bg-amber-100 text-amber-800 border-amber-200';
    return 'bg-green-100 text-green-800 border-green-200';
  };
  
  // Get priority badge style
  const getPriorityBadgeStyle = (priority: string): string => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'medium':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'low':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };
  
  // Handle slider change
  const handleSliderChange = (metric: keyof MoodMetrics, value: number[]) => {
    setMoodMetrics(prev => ({
      ...prev,
      [metric]: value[0]
    }));
  };
  
  // Format date for display
  const formatDate = (date: Date | null): string => {
    if (!date) return 'Never';
    return date.toLocaleString();
  };

  return (
    <div className="w-full space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-pink-500" />
            Mood-Based Safety Recommendation Engine
          </CardTitle>
          <CardDescription>
            Adjust the sliders to reflect your current emotional state for personalized safety recommendations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Anxiety Level Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Anxiety Level</label>
                <span className="text-xs text-gray-500">{moodMetrics.anxietyLevel}%</span>
              </div>
              <Slider
                value={[moodMetrics.anxietyLevel]}
                min={0}
                max={100}
                step={1}
                onValueChange={(value) => handleSliderChange('anxietyLevel', value)}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>Calm</span>
                <span>Very Anxious</span>
              </div>
            </div>
            
            {/* Mood Stability Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Mood Stability</label>
                <span className="text-xs text-gray-500">{moodMetrics.moodStability}%</span>
              </div>
              <Slider
                value={[moodMetrics.moodStability]}
                min={0}
                max={100}
                step={1}
                onValueChange={(value) => handleSliderChange('moodStability', value)}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>Volatile</span>
                <span>Stable</span>
              </div>
            </div>
            
            {/* Stress Resilience Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Stress Resilience</label>
                <span className="text-xs text-gray-500">{moodMetrics.stressResilience}%</span>
              </div>
              <Slider
                value={[moodMetrics.stressResilience]}
                min={0}
                max={100}
                step={1}
                onValueChange={(value) => handleSliderChange('stressResilience', value)}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>Low Resilience</span>
                <span>High Resilience</span>
              </div>
            </div>
            
            <Button 
              onClick={generateRecommendations}
              className="w-full"
              disabled={isAnalyzing}
            >
              {isAnalyzing ? 'Analyzing Mood...' : 'Generate Safety Recommendations'}
            </Button>
            
            {safetyScore !== null && (
              <div className="mt-4 p-4 rounded-md bg-gray-50">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-sm font-medium">Overall Safety Score</h3>
                    <p className="text-xs text-gray-500">Last updated: {formatDate(lastUpdated)}</p>
                  </div>
                  <Badge className={`text-sm px-3 py-1 ${getSafetyScoreColor(safetyScore)}`}>
                    {safetyScore}/100
                  </Badge>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
      
      {/* Safety Recommendations */}
      {recommendations.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Your Personalized Safety Recommendations</h2>
          
          {recommendations.map((rec) => (
            <Card key={rec.id} className="overflow-hidden">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <CardTitle className="text-lg">{rec.title}</CardTitle>
                  <Badge className={getPriorityBadgeStyle(rec.priority)}>
                    {rec.priority.charAt(0).toUpperCase() + rec.priority.slice(1)} Priority
                  </Badge>
                </div>
                <CardDescription>{rec.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <h4 className="text-sm font-medium mb-1 flex items-center">
                      <Shield className="h-4 w-4 mr-1 text-blue-500" />
                      Action Steps
                    </h4>
                    <ul className="list-disc pl-5 space-y-1">
                      {rec.actionSteps.map((step, i) => (
                        <li key={i} className="text-sm">{step}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-2 border-t">
                    <h4 className="text-sm font-medium mb-1 flex items-center">
                      <Heart className="h-4 w-4 mr-1 text-pink-500" />
                      Emotional Impact
                    </h4>
                    <p className="text-sm">{rec.moodImpact}</p>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="bg-gray-50 pt-3 pb-3">
                <div className="flex items-center text-sm">
                  <AlertCircle className="h-4 w-4 mr-2 text-blue-500" />
                  Following these recommendations may help improve your safety score.
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}