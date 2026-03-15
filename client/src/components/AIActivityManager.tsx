import { FC, useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sparkles, BrainCircuit, Settings } from "lucide-react";
import AIRecommendations from "./AIRecommendations";
import { useToast } from "@/hooks/use-toast";

interface AIActivityManagerProps {
  onSettingsChange?: (leftLift: number, rightLift: number) => void;
}

const AIActivityManager: FC<AIActivityManagerProps> = ({ onSettingsChange }) => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<'ai' | 'manual'>('ai');

  const handleAIRecommendation = (leftLift: number, rightLift: number) => {
    if (onSettingsChange) {
      onSettingsChange(leftLift, rightLift);
    }
    
    toast({
      title: "AI settings applied",
      description: `The recommended settings (Left: ${leftLift}%, Right: ${rightLift}%) have been applied.`,
    });
  };

  return (
    <Card className="shadow-soft mb-6">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center">
          <BrainCircuit className="h-5 w-5 mr-2 text-primary" />
          Smart Lift Control
        </CardTitle>
      </CardHeader>

      <CardContent>
        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as 'ai' | 'manual')} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-4">
            <TabsTrigger value="ai" className="flex items-center">
              <Sparkles className="h-4 w-4 mr-1" />
              AI Mode
            </TabsTrigger>
            <TabsTrigger value="manual" className="flex items-center">
              <Settings className="h-4 w-4 mr-1" />
              Manual Mode
            </TabsTrigger>
          </TabsList>

          <TabsContent value="ai" className="mt-0">
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                EmpowerLift's AI analyzes your movement patterns and body metrics to recommend optimal lift settings tailored to your current activity and comfort needs.
              </p>
              
              <AIRecommendations onApplyRecommendation={handleAIRecommendation} />
            </div>
          </TabsContent>

          <TabsContent value="manual" className="mt-0">
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Manual lift control is currently handled in the Manual Mode tab at the bottom of the page.
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default AIActivityManager;