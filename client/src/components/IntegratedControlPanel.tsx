import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link, Sparkles, Lock, Cpu, Sliders, Save, ZapIcon } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import AIRecommendations from './AIRecommendations';

interface IntegratedControlPanelProps {
  initialLeftLift?: number;
  initialRightLift?: number;
  activeActivity?: string;
  onSettingsChange?: (leftLift: number, rightLift: number) => void;
  onPresetSaved?: (preset: { name: string; leftLift: number; rightLift: number }) => void;
}

const IntegratedControlPanel: React.FC<IntegratedControlPanelProps> = ({
  initialLeftLift = 50,
  initialRightLift = 50,
  activeActivity = "Walking",
  onSettingsChange,
  onPresetSaved
}) => {
  const [leftLift, setLeftLift] = useState(initialLeftLift);
  const [rightLift, setRightLift] = useState(initialRightLift);
  const [isAIMode, setIsAIMode] = useState(true);
  const [linked, setLinked] = useState(true);
  const [presetName, setPresetName] = useState("");
  const [isNameInputVisible, setIsNameInputVisible] = useState(false);
  const [showAnimation, setShowAnimation] = useState(false);
  const { toast } = useToast();

  // Handle slider changes
  const handleLeftChange = (values: number[]) => {
    const newValue = values[0];
    setLeftLift(newValue);
    
    if (linked) {
      setRightLift(newValue);
    }
    
    triggerAnimation();
    
    if (onSettingsChange) {
      onSettingsChange(newValue, linked ? newValue : rightLift);
    }
  };

  const handleRightChange = (values: number[]) => {
    const newValue = values[0];
    setRightLift(newValue);
    
    if (linked) {
      setLeftLift(newValue);
    }
    
    triggerAnimation();
    
    if (onSettingsChange) {
      onSettingsChange(linked ? newValue : leftLift, newValue);
    }
  };

  // Toggle between AI and Manual modes
  const toggleMode = () => {
    setIsAIMode(!isAIMode);
    toast({
      title: `Switched to ${!isAIMode ? 'AI' : 'Manual'} Mode`,
      description: !isAIMode 
        ? "AI will now recommend optimal settings based on your activity"
        : "You now have full manual control over lift settings",
    });
  };

  // Toggle linking of sliders
  const toggleLinked = () => {
    setLinked(!linked);
    // If turning on linking, make both sides match the left side
    if (!linked) {
      setRightLift(leftLift);
      if (onSettingsChange) {
        onSettingsChange(leftLift, leftLift);
      }
    }
  };

  // Save current settings as a preset
  const handleSavePreset = () => {
    if (isNameInputVisible && presetName.trim() !== "") {
      if (onPresetSaved) {
        onPresetSaved({
          name: presetName,
          leftLift,
          rightLift
        });
      }
      
      toast({
        title: "Preset Saved",
        description: `Saved "${presetName}" preset successfully`,
      });
      
      setPresetName("");
      setIsNameInputVisible(false);
    } else {
      setIsNameInputVisible(true);
    }
  };

  // Apply AI recommendation
  const handleApplyRecommendation = (leftLift: number, rightLift: number) => {
    setLeftLift(leftLift);
    setRightLift(rightLift);
    
    if (onSettingsChange) {
      onSettingsChange(leftLift, rightLift);
    }
    
    triggerAnimation();
    
    toast({
      title: "AI Settings Applied",
      description: `Left: ${leftLift}%, Right: ${rightLift}%`,
    });
  };

  // Trigger slider highlight animation
  const triggerAnimation = () => {
    setShowAnimation(true);
    setTimeout(() => setShowAnimation(false), 1000);
  };

  return (
    <Card className="mb-6">
      <CardContent className="pt-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <h3 className="text-lg font-semibold">Lift Control Settings</h3>
            <Badge variant="outline" className="font-normal">
              {activeActivity}
            </Badge>
          </div>
          <div className="flex items-center space-x-2">
            <span className={`text-sm ${isAIMode ? 'text-neutral-500' : 'text-purple-600 font-medium'}`}>Manual</span>
            <Switch 
              checked={isAIMode} 
              onCheckedChange={toggleMode}
              className={isAIMode ? 'bg-blue-500' : ''}
            />
            <span className={`text-sm ${isAIMode ? 'text-blue-600 font-medium' : 'text-neutral-500'}`}>AI</span>
          </div>
        </div>
        
        {isAIMode ? (
          <div className="space-y-6">
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center mb-3">
                <Cpu className="text-blue-600 mr-2 h-5 w-5" />
                <h4 className="text-md font-medium text-blue-700">AI Assistance Active</h4>
              </div>
              <p className="text-sm text-blue-600 mb-3">
                The EmpowerLift AI is analyzing your activity patterns to provide optimal lift settings.
              </p>
              <div className="flex justify-between items-center">
                <Badge variant="secondary" className="bg-blue-100 text-blue-800 hover:bg-blue-200">
                  Current Setting: {leftLift}% Left, {rightLift}% Right
                </Badge>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button size="sm" variant="outline" className="text-xs bg-white">
                    <ZapIcon className="mr-1 h-3.5 w-3.5" />
                    Recalibrate
                  </Button>
                </motion.div>
              </div>
            </div>
            
            <AIRecommendations onApplyRecommendation={handleApplyRecommendation} />
          </div>
        ) : (
          <div className="space-y-6">
            {/* Left Lift Control */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <span className="text-sm font-medium mr-2">Left Lift</span>
                  <motion.span 
                    className="text-lg font-bold text-pink-600"
                    animate={showAnimation ? { scale: [1, 1.2, 1] } : {}}
                    transition={{ duration: 0.4 }}
                  >
                    {leftLift}%
                  </motion.span>
                </div>
                <div className="flex items-center">
                  <Button 
                    variant="outline"
                    size="sm"
                    className="h-8 px-2 mr-2"
                    onClick={toggleLinked}
                  >
                    <Link className={`h-4 w-4 ${linked ? 'text-green-600' : 'text-neutral-500'}`} />
                    <span className="ml-1 text-xs">{linked ? 'Linked' : 'Unlinked'}</span>
                  </Button>
                </div>
              </div>
              <motion.div 
                className={`p-4 rounded-lg ${showAnimation ? 'bg-pink-50' : 'bg-neutral-50'}`}
                animate={showAnimation ? { backgroundColor: ['#fdf2f8', '#fce7f3', '#fdf2f8'] } : {}}
                transition={{ duration: 1.5 }}
              >
                <Slider
                  defaultValue={[leftLift]}
                  max={100}
                  step={1}
                  value={[leftLift]} 
                  onValueChange={handleLeftChange}
                  className="py-2"
                />
              </motion.div>
            </div>
            
            {/* Right Lift Control */}
            <div className="space-y-2">
              <div className="flex justify-between">
                <div className="flex items-center">
                  <span className="text-sm font-medium mr-2">Right Lift</span>
                  <motion.span 
                    className="text-lg font-bold text-pink-600"
                    animate={showAnimation ? { scale: [1, 1.2, 1] } : {}}
                    transition={{ duration: 0.4, delay: 0.1 }}
                  >
                    {rightLift}%
                  </motion.span>
                </div>
                {linked && (
                  <Badge variant="outline" className="text-green-600">
                    <Lock className="h-3 w-3 mr-1" /> Synced with Left
                  </Badge>
                )}
              </div>
              <motion.div 
                className={`p-4 rounded-lg ${showAnimation ? 'bg-pink-50' : 'bg-neutral-50'}`}
                animate={showAnimation ? { backgroundColor: ['#fdf2f8', '#fce7f3', '#fdf2f8'] } : {}}
                transition={{ duration: 1.5, delay: 0.1 }}
              >
                <Slider
                  defaultValue={[rightLift]}
                  max={100}
                  step={1}
                  value={[rightLift]} 
                  onValueChange={handleRightChange}
                  disabled={linked}
                  className={`py-2 ${linked ? 'opacity-70' : ''}`}
                />
              </motion.div>
            </div>
            
            {/* Save Preset Controls */}
            <div className="pt-4 border-t border-neutral-200">
              {isNameInputVisible ? (
                <div className="flex space-x-2">
                  <input
                    type="text"
                    placeholder="Preset name"
                    value={presetName}
                    onChange={(e) => setPresetName(e.target.value)}
                    className="flex-1 px-3 py-2 border rounded-md text-sm"
                  />
                  <Button size="sm" onClick={handleSavePreset}>
                    <Save className="h-4 w-4 mr-1" />
                    Save
                  </Button>
                </div>
              ) : (
                <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                  <Button variant="outline" className="w-full" onClick={handleSavePreset}>
                    <Save className="h-4 w-4 mr-2" />
                    Save Current Settings as Preset
                  </Button>
                </motion.div>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default IntegratedControlPanel;