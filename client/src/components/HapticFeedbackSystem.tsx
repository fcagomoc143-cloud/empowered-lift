import { FC, useState, useEffect } from "react";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Volume,
  VolumeX,
  AlertTriangle,
  Smartphone,
  Vibrate,
} from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface HapticFeedbackSystemProps {
  enabled?: boolean;
  onEnabledChange?: (enabled: boolean) => void;
}

type VibrationPattern = "single" | "double" | "triple" | "sos" | "custom";
type AlertLevel = "low" | "medium" | "high";

const HapticFeedbackSystem: FC<HapticFeedbackSystemProps> = ({
  enabled = false,
  onEnabledChange,
}) => {
  // State for haptic settings
  const [silentMode, setSilentMode] = useState<boolean>(
    localStorage.getItem("hapticSilentMode") === "true"
  );
  const [intensity, setIntensity] = useState<number>(
    parseInt(localStorage.getItem("hapticIntensity") || "70")
  );
  const [motionDetection, setMotionDetection] = useState<boolean>(
    localStorage.getItem("hapticMotionDetection") === "true"
  );
  const [tripleTapEnabled, setTripleTapEnabled] = useState<boolean>(
    localStorage.getItem("hapticTripleTap") === "true"
  );
  const [alertPattern, setAlertPattern] = useState<VibrationPattern>(
    (localStorage.getItem("hapticAlertPattern") as VibrationPattern) || "double"
  );

  // Handle safety risk level changes from other components
  useEffect(() => {
    const handleSafetyRiskLevelChanged = (event: CustomEvent) => {
      if (!enabled) return;
      
      const { riskLevel } = event.detail;
      
      // Determine the alert level based on the risk level
      let alertLevel: AlertLevel;
      switch (riskLevel) {
        case "high":
          alertLevel = "high";
          break;
        case "medium":
          alertLevel = "medium";
          break;
        case "low":
          alertLevel = "low";
          break;
        default:
          return; // Don't trigger for unknown levels
      }
      
      // Trigger the appropriate haptic feedback
      triggerHapticFeedback(alertLevel);
    };

    // Set up event listener for safety risk level changes
    window.addEventListener(
      "safetyRiskLevelChanged",
      handleSafetyRiskLevelChanged as EventListener
    );

    // Set up device motion detection if enabled
    if (enabled && motionDetection) {
      window.addEventListener("devicemotion", handleDeviceMotion);
    }

    // Clean up event listeners
    return () => {
      window.removeEventListener(
        "safetyRiskLevelChanged",
        handleSafetyRiskLevelChanged as EventListener
      );
      window.removeEventListener("devicemotion", handleDeviceMotion);
    };
  }, [enabled, motionDetection]);

  // Handle device motion for distress detection
  const handleDeviceMotion = (event: DeviceMotionEvent) => {
    if (!enabled || !motionDetection) return;

    // Get acceleration data
    const acceleration = event.acceleration;
    if (!acceleration || !acceleration.x || !acceleration.y || !acceleration.z) return;

    // Calculate total acceleration magnitude
    const magnitude = Math.sqrt(
      acceleration.x * acceleration.x +
      acceleration.y * acceleration.y +
      acceleration.z * acceleration.z
    );

    // Threshold for sudden movement (may need tuning)
    const MOTION_THRESHOLD = 25;
    
    // Detect sudden movements that might indicate distress
    if (magnitude > MOTION_THRESHOLD) {
      // Count consecutive high-magnitude readings
      // This is a simplified detection algorithm - in a real app this would be more sophisticated
      console.log("High motion detected:", magnitude);
      
      // Could be extended to track patterns of motion over time
      // and trigger emergency mode if a distress pattern is detected
    }
  };

  // Function to trigger haptic feedback based on alert level
  const triggerHapticFeedback = (level: AlertLevel) => {
    if (!enabled) return;
    
    // Don't show visual notifications in silent mode
    if (!silentMode) {
      const messages = {
        low: "Low safety risk detected in your area",
        medium: "Medium safety risk - stay alert in this area",
        high: "High safety risk detected - consider leaving this area"
      };
      
      toast({
        title: `Safety Alert: ${level.toUpperCase()}`,
        description: messages[level],
        variant: level === "high" ? "destructive" : level === "medium" ? "warning" : "default",
      });
    }
    
    // Create vibration pattern based on settings
    let vibrationPattern: number[] = [];
    let scaledIntensity = Math.max(20, Math.min(200, intensity * 2));
    
    // Determine pattern based on alert level and selected pattern
    switch (level) {
      case "high":
        if (alertPattern === "triple" || alertPattern === "custom") {
          vibrationPattern = [scaledIntensity, 100, scaledIntensity, 100, scaledIntensity];
        } else {
          // Default to triple pulse for high risk regardless of setting
          vibrationPattern = [scaledIntensity, 100, scaledIntensity, 100, scaledIntensity];
        }
        break;
        
      case "medium":
        if (alertPattern === "single") {
          vibrationPattern = [scaledIntensity];
        } else if (alertPattern === "double" || alertPattern === "custom") {
          vibrationPattern = [scaledIntensity, 100, scaledIntensity];
        } else {
          // Default to double pulse
          vibrationPattern = [scaledIntensity, 100, scaledIntensity];
        }
        break;
        
      case "low":
        // Always use single pulse for low risk to be subtle
        vibrationPattern = [scaledIntensity];
        break;
    }
    
    // Use the Vibration API if available
    if ('vibrate' in navigator) {
      try {
        // @ts-ignore: We're checking for existence before using
        navigator.vibrate(vibrationPattern);
      } catch (error) {
        console.error("Vibration API error:", error);
      }
    }
  };
  
  // Handle silent mode toggle
  const handleSilentModeToggle = (checked: boolean) => {
    setSilentMode(checked);
    localStorage.setItem("hapticSilentMode", checked.toString());
  };
  
  // Handle intensity change
  const handleIntensityChange = (value: number[]) => {
    const newIntensity = value[0];
    setIntensity(newIntensity);
    localStorage.setItem("hapticIntensity", newIntensity.toString());
  };
  
  // Handle motion detection toggle
  const handleMotionDetectionToggle = (checked: boolean) => {
    setMotionDetection(checked);
    localStorage.setItem("hapticMotionDetection", checked.toString());
    
    // Request permission for device motion if browser requires it
    if (checked && typeof DeviceMotionEvent.requestPermission === 'function') {
      DeviceMotionEvent.requestPermission()
        .then(response => {
          if (response !== 'granted') {
            toast({
              title: "Permission Required",
              description: "Motion detection requires sensor access permission",
              variant: "destructive",
            });
            setMotionDetection(false);
            localStorage.setItem("hapticMotionDetection", "false");
          }
        })
        .catch(error => {
          console.error('Permission error:', error);
          setMotionDetection(false);
          localStorage.setItem("hapticMotionDetection", "false");
        });
    }
  };
  
  // Handle triple tap toggle
  const handleTripleTapToggle = (checked: boolean) => {
    setTripleTapEnabled(checked);
    localStorage.setItem("hapticTripleTap", checked.toString());
  };
  
  // Handle alert pattern change
  const handleAlertPatternChange = (value: string) => {
    setAlertPattern(value as VibrationPattern);
    localStorage.setItem("hapticAlertPattern", value);
  };

  return (
    <div className="space-y-4">
      {/* Silent Mode */}
      <div className="flex items-center justify-between">
        <div className="space-y-0.5">
          <Label className="text-sm font-medium flex items-center gap-1">
            <VolumeX className="h-4 w-4 text-purple-700" />
            Silent Mode
          </Label>
          <p className="text-xs text-muted-foreground">
            Only vibrate, no visual notifications
          </p>
        </div>
        <Switch
          checked={silentMode}
          onCheckedChange={handleSilentModeToggle}
          className="data-[state=checked]:bg-purple-600"
        />
      </div>

      {/* Vibration Intensity */}
      <div className="space-y-2">
        <Label className="text-sm font-medium flex items-center gap-1">
          <Vibrate className="h-4 w-4 text-purple-700" />
          Vibration Intensity: {intensity}%
        </Label>
        <Slider
          value={[intensity]}
          min={10}
          max={100}
          step={5}
          onValueChange={handleIntensityChange}
          className="py-2"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Subtle</span>
          <span>Strong</span>
        </div>
      </div>

      {/* Alert Pattern Selection */}
      <div className="space-y-2">
        <Label className="text-sm font-medium flex items-center gap-1">
          <AlertTriangle className="h-4 w-4 text-purple-700" />
          Alert Pattern
        </Label>
        <RadioGroup
          value={alertPattern}
          onValueChange={handleAlertPatternChange}
          className="grid grid-cols-3 gap-2"
        >
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="single" id="single" />
            <Label htmlFor="single" className="text-xs">Single Pulse</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="double" id="double" />
            <Label htmlFor="double" className="text-xs">Double Pulse</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="triple" id="triple" />
            <Label htmlFor="triple" className="text-xs">Triple Pulse</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="sos" id="sos" />
            <Label htmlFor="sos" className="text-xs">SOS Pattern</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="custom" id="custom" />
            <Label htmlFor="custom" className="text-xs">Smart (Varies by Risk)</Label>
          </div>
        </RadioGroup>
      </div>

      {/* Motion Detection */}
      <div className="flex items-center justify-between">
        <div className="space-y-0.5">
          <Label className="text-sm font-medium flex items-center gap-1">
            <Smartphone className="h-4 w-4 text-purple-700" />
            Motion Detection
          </Label>
          <p className="text-xs text-muted-foreground">
            Detect distress from device movement
          </p>
        </div>
        <Switch
          checked={motionDetection}
          onCheckedChange={handleMotionDetectionToggle}
          className="data-[state=checked]:bg-purple-600"
        />
      </div>

      {/* Triple Tap Gesture */}
      <div className="flex items-center justify-between">
        <div className="space-y-0.5">
          <Label className="text-sm font-medium flex items-center gap-1">
            <Volume className="h-4 w-4 text-purple-700" />
            Triple-Tap Gesture
          </Label>
          <p className="text-xs text-muted-foreground">
            Trigger emergency mode with 3 quick taps
          </p>
        </div>
        <Switch
          checked={tripleTapEnabled}
          onCheckedChange={handleTripleTapToggle}
          className="data-[state=checked]:bg-purple-600"
        />
      </div>
    </div>
  );
};

export { HapticFeedbackSystem };