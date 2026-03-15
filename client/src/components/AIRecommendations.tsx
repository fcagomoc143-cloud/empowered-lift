import { FC, useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Activity, ActivityIcon, Sparkles, Zap, BarChart, CheckCircle } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface AIRecommendationsProps {
  onApplyRecommendation?: (leftLift: number, rightLift: number) => void;
}

interface ActivityRecommendation {
  activityId: number;
  activityName: string;
  confidence: number;
  description: string;
}

interface LiftRecommendation {
  leftLift: number;
  rightLift: number;
  reason: string;
  confidence: number;
}

interface AIRecommendation {
  activityRecommendation: ActivityRecommendation | null;
  liftRecommendation: LiftRecommendation | null;
}

const AIRecommendations: FC<AIRecommendationsProps> = ({ onApplyRecommendation }) => {
  const { toast } = useToast();
  const [isApplying, setIsApplying] = useState(false);
  
  // Mock device ID (in a real app, get this from user context or API)
  const deviceId = 1;
  
  // Fetch AI recommendations from the API
  const { data: aiRecommendation, isLoading, isError, error, refetch } = useQuery<AIRecommendation>({
    queryKey: ['/api/ai/recommendations', deviceId],
    queryFn: () => apiRequest(`/api/ai/recommendations/${deviceId}`),
    refetchOnWindowFocus: false,
    refetchInterval: 60000, // Refetch every minute
  });
  
  // Handle applying the recommendation
  const handleApplyRecommendation = () => {
    if (!aiRecommendation?.liftRecommendation) return;
    
    setIsApplying(true);
    
    const { leftLift, rightLift } = aiRecommendation.liftRecommendation;
    
    // Call the parent component's callback
    if (onApplyRecommendation) {
      onApplyRecommendation(leftLift, rightLift);
    }
    
    // Show success toast
    toast({
      title: "AI Recommendation Applied",
      description: `Left: ${leftLift}%, Right: ${rightLift}%`,
    });
    
    setIsApplying(false);
  };
  
  // Format confidence as percentage
  const formatConfidence = (confidence: number) => {
    return `${Math.round(confidence * 100)}%`;
  };
  
  // Get the confidence color based on the value
  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.8) return "bg-green-100 text-green-800";
    if (confidence >= 0.6) return "bg-emerald-100 text-emerald-800";
    if (confidence >= 0.4) return "bg-amber-100 text-amber-800";
    return "bg-rose-100 text-rose-800";
  };
  
  return (
    <Card className="mb-6">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Sparkles className="h-5 w-5 mr-2 text-primary" />
            <CardTitle className="text-lg">AI Recommendations</CardTitle>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => refetch()}
            className="text-xs"
          >
            <Activity className="h-3 w-3 mr-1" />
            Refresh
          </Button>
        </div>
        <CardDescription>
          Smart optimization based on your current activity and metrics
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        {isLoading ? (
          <div className="p-4 flex items-center justify-center">
            <div className="animate-pulse flex flex-col items-center">
              <div className="h-8 w-8 rounded-full bg-primary/20 mb-2"></div>
              <div className="h-4 w-40 bg-muted rounded"></div>
            </div>
          </div>
        ) : isError ? (
          <div className="p-4 text-center">
            <p className="text-muted-foreground">Couldn't fetch recommendations</p>
            <Button variant="ghost" onClick={() => refetch()} className="mt-2">
              Try Again
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Activity Recommendation */}
            <div className="bg-muted/50 rounded-lg p-4">
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center">
                  <Activity className="h-5 w-5 mr-2 text-primary" />
                  <h3 className="font-medium">Detected Activity</h3>
                </div>
                
                {aiRecommendation?.activityRecommendation && (
                  <Badge className={getConfidenceColor(aiRecommendation.activityRecommendation.confidence)}>
                    {formatConfidence(aiRecommendation.activityRecommendation.confidence)} confidence
                  </Badge>
                )}
              </div>
              
              {aiRecommendation?.activityRecommendation ? (
                <div>
                  <div className="font-semibold text-lg">
                    {aiRecommendation.activityRecommendation.activityName}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    {aiRecommendation.activityRecommendation.description}
                  </p>
                  
                  <div className="mt-2">
                    <div className="flex justify-between text-xs mb-1">
                      <span>Confidence</span>
                      <span>{formatConfidence(aiRecommendation.activityRecommendation.confidence)}</span>
                    </div>
                    <Progress 
                      value={aiRecommendation.activityRecommendation.confidence * 100} 
                      className="h-1.5"
                    />
                  </div>
                </div>
              ) : (
                <div className="text-muted-foreground text-sm">
                  No activity detected. Try moving around with your EmpowerLift device.
                </div>
              )}
            </div>
            
            {/* Lift Settings Recommendation */}
            <div className="bg-muted/50 rounded-lg p-4">
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center">
                  <Zap className="h-5 w-5 mr-2 text-primary" />
                  <h3 className="font-medium">Recommended Settings</h3>
                </div>
                
                {aiRecommendation?.liftRecommendation && (
                  <Badge className={getConfidenceColor(aiRecommendation.liftRecommendation.confidence)}>
                    {formatConfidence(aiRecommendation.liftRecommendation.confidence)} confidence
                  </Badge>
                )}
              </div>
              
              {aiRecommendation?.liftRecommendation ? (
                <div>
                  <div className="flex items-center justify-between">
                    <div className="text-sm">
                      <span className="text-muted-foreground">Left: </span>
                      <span className="font-medium text-primary">
                        {aiRecommendation.liftRecommendation.leftLift}%
                      </span>
                    </div>
                    <div className="text-sm">
                      <span className="text-muted-foreground">Right: </span>
                      <span className="font-medium text-primary">
                        {aiRecommendation.liftRecommendation.rightLift}%
                      </span>
                    </div>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mt-2">
                    {aiRecommendation.liftRecommendation.reason}
                  </p>
                  
                  <Button 
                    onClick={handleApplyRecommendation} 
                    className="w-full mt-3"
                    disabled={isApplying}
                  >
                    <CheckCircle className="h-4 w-4 mr-1" />
                    Apply Recommendation
                  </Button>
                </div>
              ) : (
                <div className="text-muted-foreground text-sm">
                  No lift recommendations available at this time.
                </div>
              )}
            </div>
            
            <div className="text-xs text-muted-foreground text-center mt-2">
              Last updated: {new Date().toLocaleTimeString()}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default AIRecommendations;