import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Check, ChevronDown, ChevronUp, X, Shield, Settings, Play } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Types for presets
interface BraSetting {
  leftLift: number;
  rightLift: number;
  tensionLevel: number;
  supportLevel: number;
  safetyModeEnabled: boolean;
}

interface GirlsUpPreset {
  id: number;
  name: string;
  description: string;
  settings: BraSetting;
  activationMode: 'automatic' | 'manual';
  safetyLevel: 'standard' | 'enhanced' | 'maximum';
  isActive: boolean;
}

interface GirlsUpPresetPanelProps {
  className?: string;
}

const GirlsUpPresetPanel: React.FC<GirlsUpPresetPanelProps> = ({ className }) => {
  const { toast } = useToast();
  const [selectedPreset, setSelectedPreset] = useState<GirlsUpPreset | null>(null);
  const [activationMode, setActivationMode] = useState<'automatic' | 'manual'>('automatic');
  const [showDetails, setShowDetails] = useState(false);
  const [isApplying, setIsApplying] = useState(false);
  
  // Sample presets
  const [presets, setPresets] = useState<GirlsUpPreset[]>([
    {
      id: 1,
      name: "Safe Urban Walk",
      description: "Optimized for walking through urban areas with balanced support and mobility",
      settings: {
        leftLift: 65,
        rightLift: 65,
        tensionLevel: 70,
        supportLevel: 80,
        safetyModeEnabled: true
      },
      activationMode: 'automatic' as 'automatic',
      safetyLevel: 'enhanced',
      isActive: false
    },
    {
      id: 2,
      name: "Night Out Protection",
      description: "Maximum support and safety for evening social activities",
      settings: {
        leftLift: 75,
        rightLift: 75,
        tensionLevel: 85,
        supportLevel: 90,
        safetyModeEnabled: true
      },
      activationMode: 'automatic' as 'automatic',
      safetyLevel: 'maximum',
      isActive: false
    },
    {
      id: 3,
      name: "Public Transit",
      description: "Designed for crowded public transportation with enhanced safety features",
      settings: {
        leftLift: 70,
        rightLift: 70,
        tensionLevel: 80,
        supportLevel: 85,
        safetyModeEnabled: true
      },
      activationMode: 'manual' as 'manual',
      safetyLevel: 'maximum',
      isActive: false
    },
    {
      id: 4,
      name: "Campus Mode",
      description: "Balanced comfort and security for university environments",
      settings: {
        leftLift: 60,
        rightLift: 60,
        tensionLevel: 65,
        supportLevel: 75,
        safetyModeEnabled: true
      },
      activationMode: 'automatic' as 'automatic',
      safetyLevel: 'enhanced',
      isActive: false
    }
  ]);

  // Set first preset as selected by default
  useEffect(() => {
    if (presets.length > 0 && !selectedPreset) {
      setSelectedPreset(presets[0]);
      setActivationMode(presets[0].activationMode);
    }
  }, [presets, selectedPreset]);

  // Handle preset selection
  const handlePresetSelect = (preset: GirlsUpPreset) => {
    setSelectedPreset(preset);
    setActivationMode(preset.activationMode);
  };

  // Toggle activation mode
  const handleActivationModeToggle = (checked: boolean) => {
    const newMode = checked ? 'automatic' : 'manual';
    setActivationMode(newMode as 'automatic' | 'manual');
    
    if (selectedPreset) {
      // Update the preset's activation mode
      const updatedPresets = presets.map(p => 
        p.id === selectedPreset.id 
          ? { ...p, activationMode: newMode as 'automatic' | 'manual' } 
          : p
      );
      setPresets(updatedPresets);
      
      // Also update the selected preset
      setSelectedPreset({ ...selectedPreset, activationMode: newMode as 'automatic' | 'manual' });
      
      toast({
        title: `Activation Mode Updated`,
        description: `${selectedPreset.name} will now be ${newMode === 'automatic' ? 'automatically applied' : 'applied manually with Go button'}`,
      });
    }
  };

  // Apply preset
  const handleApplyPreset = () => {
    if (!selectedPreset) return;
    
    setIsApplying(true);
    
    // Simulate API call to update device settings
    setTimeout(() => {
      // Deactivate all presets
      const updatedPresets = presets.map(p => ({
        ...p,
        isActive: p.id === selectedPreset.id
      }));
      
      setPresets(updatedPresets);
      setSelectedPreset({ ...selectedPreset, isActive: true });
      setIsApplying(false);
      
      toast({
        title: "Girls Up Mode Activated",
        description: `${selectedPreset.name} preset has been applied successfully`,
      });
    }, 1000);
  };

  // Get safety level badge color
  const getSafetyLevelColor = (level: string) => {
    switch (level) {
      case 'standard': return 'bg-blue-100 text-blue-800 hover:bg-blue-200';
      case 'enhanced': return 'bg-purple-100 text-purple-800 hover:bg-purple-200';
      case 'maximum': return 'bg-pink-100 text-pink-800 hover:bg-pink-200';
      default: return 'bg-gray-100 text-gray-800 hover:bg-gray-200';
    }
  };

  return (
    <Card className={className}>
      <CardHeader className="pb-3">
        <div className="flex justify-between items-center">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-pink-500" />
              Girls Up Presets
            </CardTitle>
            <CardDescription>
              Activate safety-optimized bra settings for different environments
            </CardDescription>
          </div>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => setShowDetails(!showDetails)}
          >
            {showDetails ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </Button>
        </div>
      </CardHeader>
      
      <CardContent>
        {/* Preset Selection */}
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            {presets.map(preset => (
              <Button
                key={preset.id}
                variant={selectedPreset?.id === preset.id ? "default" : "outline"}
                size="sm"
                className={`justify-start ${preset.isActive ? 'border-pink-300' : ''}`}
                onClick={() => handlePresetSelect(preset)}
              >
                <div className="flex items-center w-full">
                  <div className="flex-1 text-left truncate">{preset.name}</div>
                  {preset.isActive && (
                    <Badge variant="outline" className="ml-2 bg-pink-50 text-pink-600 border-pink-200">
                      Active
                    </Badge>
                  )}
                </div>
              </Button>
            ))}
          </div>
          
          {/* Expanded Details Section */}
          {showDetails && selectedPreset && (
            <div className="pt-3 space-y-4">
              <div className="text-sm text-muted-foreground">
                {selectedPreset.description}
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="text-sm font-medium">Lift Settings</div>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Left: {selectedPreset.settings.leftLift}%</span>
                    <span>Right: {selectedPreset.settings.rightLift}%</span>
                  </div>
                  <Slider 
                    disabled
                    defaultValue={[selectedPreset.settings.leftLift]} 
                    max={100} 
                    step={1}
                  />
                </div>
                
                <div className="space-y-2">
                  <div className="text-sm font-medium">Support Level</div>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Tension: {selectedPreset.settings.tensionLevel}%</span>
                    <span>Support: {selectedPreset.settings.supportLevel}%</span>
                  </div>
                  <Slider 
                    disabled
                    defaultValue={[selectedPreset.settings.supportLevel]} 
                    max={100} 
                    step={1}
                  />
                </div>
              </div>
              
              <div className="pt-2">
                <Badge 
                  className={`${getSafetyLevelColor(selectedPreset.safetyLevel)}`}
                >
                  {selectedPreset.safetyLevel.charAt(0).toUpperCase() + selectedPreset.safetyLevel.slice(1)} Safety Level
                </Badge>
              </div>
            </div>
          )}
          
          {/* Activation Mode Toggle */}
          {selectedPreset && (
            <div className="pt-3 flex items-center justify-between">
              <div className="space-y-1">
                <div className="text-sm font-medium">Activation Mode</div>
                <div className="text-xs text-muted-foreground">
                  {activationMode === 'automatic' 
                    ? 'Settings apply automatically when preset is selected' 
                    : 'Settings apply only when Go button is clicked'}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Label htmlFor="activation-mode" className="text-xs">
                  {activationMode === 'automatic' ? 'Auto' : 'Manual'}
                </Label>
                <Switch 
                  id="activation-mode"
                  checked={activationMode === 'automatic'}
                  onCheckedChange={handleActivationModeToggle}
                />
              </div>
            </div>
          )}
        </div>
      </CardContent>
      
      <CardFooter className="pt-0">
        {selectedPreset && (
          <div className="w-full flex gap-2">
            {activationMode === 'manual' ? (
              <Button 
                className="w-full flex items-center gap-2"
                onClick={handleApplyPreset}
                disabled={isApplying || (selectedPreset.isActive && selectedPreset.activationMode === 'manual')}
              >
                <Play className="h-4 w-4" />
                {isApplying ? 'Applying...' : selectedPreset.isActive ? 'Active' : 'Go in Girls Up Mode'}
              </Button>
            ) : (
              <Button 
                className="w-full"
                onClick={handleApplyPreset}
                disabled={isApplying || selectedPreset.isActive}
              >
                {isApplying ? 'Applying...' : selectedPreset.isActive ? 'Active' : 'Activate Girls Up Mode'}
              </Button>
            )}
          </div>
        )}
      </CardFooter>
    </Card>
  );
};

export default GirlsUpPresetPanel;