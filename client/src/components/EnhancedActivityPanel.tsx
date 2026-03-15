import { FC, useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Activity, FileText, BarChart3, Zap, Brain, Cpu } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

interface ActivityMetrics {
  activityName: string;
  confidence: number;
  intensity: number;
  rhythmScore: number;
  movementSmoothness: number;
  bodyAsymmetry: number;
  description: string;
}

interface LiftRecommendation {
  leftLift: number;
  rightLift: number;
  reason: string;
  confidence: number;
}

const EnhancedActivityPanel: FC = () => {
  const { toast } = useToast();
  const [isAiMode, setIsAiMode] = useState(true);
  
  // Fetch current activity recommendation
  const { data: activityData, isLoading: isActivityLoading } = useQuery({
    queryKey: ['/api/ai/detect-activity/1'],
    refetchInterval: 10000, // Refresh every 10 seconds
  });
  
  // Fetch lift recommendations
  const { data: liftData, isLoading: isLiftLoading } = useQuery({
    queryKey: ['/api/ai/lift-recommendations/1'],
    refetchInterval: 10000, // Refresh every 10 seconds
  });
  
  // Sample data for when the API isn't available yet
  const sampleActivityMetrics: ActivityMetrics = {
    activityName: activityData?.activityName || 'Walking',
    confidence: activityData?.confidence || 0.85,
    intensity: 0.67,
    rhythmScore: 0.82,
    movementSmoothness: 0.75,
    bodyAsymmetry: 0.2,
    description: activityData?.description || 'Moderate pace walking with regular gait pattern'
  };
  
  const sampleLiftRecommendation: LiftRecommendation = {
    leftLift: liftData?.leftLift || 42,
    rightLift: liftData?.rightLift || 45,
    reason: liftData?.reason || 'Optimized for walking, adjusted for body asymmetry',
    confidence: liftData?.confidence || 0.9
  };
  
  // Apply AI recommendations
  const applyAiRecommendations = () => {
    const leftLift = liftData?.leftLift || sampleLiftRecommendation.leftLift;
    const rightLift = liftData?.rightLift || sampleLiftRecommendation.rightLift;
    
    // In a real app, this would communicate with the device
    toast({
      title: "AI Settings Applied",
      description: `Left: ${leftLift}%, Right: ${rightLift}%`,
    });
    
    // Trigger haptic feedback for lift adjustment
    if ((window as any).triggerLocalHaptic) {
      (window as any).triggerLocalHaptic([40, 40, 40]);
    }
  };
  
  // Generate color based on confidence level
  const getConfidenceColor = (confidence: number): string => {
    if (confidence >= 0.8) return 'bg-green-500';
    if (confidence >= 0.6) return 'bg-yellow-500';
    return 'bg-red-500';
  };
  
  const getAsymmetryColor = (asymmetry: number): string => {
    if (asymmetry <= 0.2) return 'bg-green-500';
    if (asymmetry <= 0.4) return 'bg-yellow-500';
    return 'bg-red-500';
  };
  
  return (
    <Card className="w-full">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl flex items-center">
            <Brain className="mr-2 h-5 w-5" />
            Enhanced Activity Detection
          </CardTitle>
          <Badge className={getConfidenceColor(sampleActivityMetrics.confidence)}>
            {Math.round(sampleActivityMetrics.confidence * 100)}% Confidence
          </Badge>
        </div>
        <CardDescription>
          Advanced pattern recognition for optimal support
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        <Tabs defaultValue="activity">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="activity">
              <Activity className="mr-1 h-4 w-4" />
              Activity
            </TabsTrigger>
            <TabsTrigger value="metrics">
              <BarChart3 className="mr-1 h-4 w-4" />
              Metrics
            </TabsTrigger>
            <TabsTrigger value="recommendations">
              <Zap className="mr-1 h-4 w-4" />
              Lift Settings
            </TabsTrigger>
          </TabsList>
          
          {/* Activity Detection Tab */}
          <TabsContent value="activity" className="pt-4">
            <div className="space-y-4">
              <div className="flex flex-col">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-medium">
                    {sampleActivityMetrics.activityName}
                  </h3>
                  <Badge variant="outline" className="font-mono">
                    {isActivityLoading ? "Analyzing..." : "Detected"}
                  </Badge>
                </div>
                
                <p className="text-sm text-muted-foreground mt-1">
                  {sampleActivityMetrics.description}
                </p>
                
                <div className="mt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Intensity</span>
                    <span className="font-mono">{Math.round(sampleActivityMetrics.intensity * 100)}%</span>
                  </div>
                  <Progress value={sampleActivityMetrics.intensity * 100} className="h-2" />
                  
                  <div className="flex justify-between text-sm mt-2">
                    <span>Rhythm Score</span>
                    <span className="font-mono">{Math.round(sampleActivityMetrics.rhythmScore * 100)}%</span>
                  </div>
                  <Progress value={sampleActivityMetrics.rhythmScore * 100} className="h-2" />
                </div>
              </div>
              
              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center space-x-2">
                  <Cpu className="h-4 w-4 text-blue-500" />
                  <span className="text-sm font-medium">AI-powered analysis</span>
                </div>
                <span className="text-xs text-muted-foreground">Updates every 10s</span>
              </div>
            </div>
          </TabsContent>
          
          {/* Detailed Metrics Tab */}
          <TabsContent value="metrics" className="pt-4">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h3 className="text-sm font-medium">Movement Smoothness</h3>
                  <Progress value={sampleActivityMetrics.movementSmoothness * 100} className="h-2" />
                  <span className="text-xs text-muted-foreground">
                    {sampleActivityMetrics.movementSmoothness >= 0.7 ? 'Smooth' : 'Choppy'} motion pattern
                  </span>
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-sm font-medium">Body Asymmetry</h3>
                  <Progress 
                    value={sampleActivityMetrics.bodyAsymmetry * 100} 
                    className={`h-2 ${getAsymmetryColor(sampleActivityMetrics.bodyAsymmetry)}`} 
                  />
                  <span className="text-xs text-muted-foreground">
                    {sampleActivityMetrics.bodyAsymmetry <= 0.2 ? 'Balanced' : 'Unbalanced'} weight distribution
                  </span>
                </div>
              </div>
              
              <Separator className="my-4" />
              
              <div className="space-y-2">
                <h3 className="text-sm font-medium">Pattern Recognition Analysis</h3>
                <div className="bg-muted p-2 rounded-md">
                  <ul className="text-xs space-y-1">
                    <li>• Regular gait pattern with consistent stride length</li>
                    <li>• Moderate shoulder movement detected</li>
                    <li>• Slight right-side dominance in movement</li>
                    <li>• Moderate moisture level indicates mild exertion</li>
                    <li>• Heart rate suggests aerobic activity zone</li>
                  </ul>
                </div>
              </div>
            </div>
          </TabsContent>
          
          {/* Lift Recommendations Tab */}
          <TabsContent value="recommendations" className="pt-4">
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-medium">Optimal Lift Settings</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {sampleLiftRecommendation.reason}
                  </p>
                </div>
                <Badge className={getConfidenceColor(sampleLiftRecommendation.confidence)}>
                  {Math.round(sampleLiftRecommendation.confidence * 100)}% Match
                </Badge>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Left Lift</span>
                    <span className="font-mono text-sm">{sampleLiftRecommendation.leftLift}%</span>
                  </div>
                  <Progress value={sampleLiftRecommendation.leftLift} className="h-3" />
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Right Lift</span>
                    <span className="font-mono text-sm">{sampleLiftRecommendation.rightLift}%</span>
                  </div>
                  <Progress value={sampleLiftRecommendation.rightLift} className="h-3" />
                </div>
              </div>
              
              <div className="flex justify-between items-center mt-2">
                <div className="text-xs text-muted-foreground">
                  {isLiftLoading ? "Calculating optimal settings..." : "Ready to apply"}
                </div>
                
                <Button 
                  size="sm" 
                  onClick={applyAiRecommendations}
                  disabled={isLiftLoading}
                >
                  <Zap className="mr-1 h-3 w-3" />
                  Apply Settings
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default EnhancedActivityPanel;