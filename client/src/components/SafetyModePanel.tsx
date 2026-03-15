import { FC, useState } from "react";
import { 
  ShieldCheck, 
  AlertTriangle, 
  LifeBuoy, 
  Phone, 
  Send, 
  X, 
  Info,
  Smartphone,
  HelpCircle,
  Zap,
  Volume2,
  VolumeX,
  Waves,
  Bell
} from "lucide-react";
import {
  RadioGroup,
  RadioGroupItem
} from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Slider
} from "@/components/ui/slider";
import {
  Alert,
  AlertTitle,
  AlertDescription
} from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { HapticFeedbackSystem } from "./HapticFeedbackSystem";
import { toast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card";

interface SafetyModePanelProps {
  onClose: () => void;
}

const SafetyModePanel: FC<SafetyModePanelProps> = ({ onClose }) => {
  // Safety mode settings
  const [safeModeEnabled, setSafeModeEnabled] = useState<boolean>(
    localStorage.getItem('safetyModeEnabled') === 'true'
  );
  const [selectedContact, setSelectedContact] = useState<string>(
    localStorage.getItem('emergencyContact') || "friend1"
  );
  const [areaRiskLevel, setAreaRiskLevel] = useState<"low" | "medium" | "high" | "unknown">(
    (localStorage.getItem('areaRiskLevel') as "low" | "medium" | "high") || "unknown"
  );
  const [isAssessing, setIsAssessing] = useState(false);
  const [showInfoDialog, setShowInfoDialog] = useState(false);
  const [showEmergencyDialog, setShowEmergencyDialog] = useState(false);
  const [emergencyCountdown, setEmergencyCountdown] = useState(5);
  const [sendingEmergency, setSendingEmergency] = useState(false);
  const [contactPolice, setContactPolice] = useState(
    localStorage.getItem('contactPolice') === 'true'
  );
  const [hapticEnabled, setHapticEnabled] = useState(
    localStorage.getItem('hapticEnabled') === 'true'
  );
  const [showHapticSettings, setShowHapticSettings] = useState(false);
  const [showHapticDetailsDialog, setShowHapticDetailsDialog] = useState(false);
  const [showSprayDialog, setShowSprayDialog] = useState(false);
  const [sprayReleaseModes, setSprayReleaseModes] = useState<{
    manual: boolean;
    auto: boolean;
    delayed: boolean;
    nipplePinch: boolean;
  }>({
    manual: true,
    auto: false,
    delayed: false,
    nipplePinch: false
  });
  const [sprayDelaySeconds, setSprayDelaySeconds] = useState(30);
  const [activationBreast, setActivationBreast] = useState<'left' | 'right' | 'both'>('right');
  const [forcedRemovalDetection, setForcedRemovalDetection] = useState(false);
  
  // Handle safety mode toggle
  const handleSafetyModeToggle = (enabled: boolean) => {
    setSafeModeEnabled(enabled);
    localStorage.setItem('safetyModeEnabled', enabled.toString());
    
    if (enabled) {
      // Show toast notification when enabling safety mode
      toast({
        title: "Safety Mode Activated",
        description: "Your safety features are now active.",
      });
      
      // Update global safety status based on current assessment
      updateGlobalSafetyStatus(areaRiskLevel);
      
      // Automatically trigger area assessment when enabling
      if (areaRiskLevel === "unknown") {
        checkAreaRisk();
      }
    } else {
      // Reset to unknown when disabled
      setAreaRiskLevel("unknown");
      updateGlobalSafetyStatus("unknown");
      
      toast({
        title: "Safety Mode Deactivated",
        description: "Your safety features have been turned off.",
      });
    }
  };
  
  // Handle emergency contact selection
  const handleContactChange = (contact: string) => {
    setSelectedContact(contact);
    localStorage.setItem('emergencyContact', contact);
    
    toast({
      title: "Emergency Contact Updated",
      description: `Your primary emergency contact is now set to ${contact === 'friend1' ? 'Sarah' : 'Emily'}.`,
      variant: "default",
    });
  };
  
  // Function to share safety risk level with rest of the app
  const updateGlobalSafetyStatus = (level: "low" | "medium" | "high" | "unknown") => {
    // Store in localStorage for global state
    localStorage.setItem('safetyRiskLevel', level);
    
    // Dispatch a custom event for components to listen to
    const event = new CustomEvent('safetyRiskLevelChanged', { 
      detail: { riskLevel: level } 
    });
    window.dispatchEvent(event);
  };
  
  // Function to test haptic feedback
  const testHapticFeedback = (pattern: string) => {
    // For demo purposes, we'll show a toast notification
    toast({
      title: "Testing Haptic Pattern",
      description: `Vibration pattern: ${pattern}`,
    });
    
    // Create vibration patterns
    let vibrationPattern: number[] = [];
    
    switch(pattern) {
      case "single":
        vibrationPattern = [200];
        break;
      case "double":
        vibrationPattern = [200, 100, 200];
        break;
      case "triple":
        vibrationPattern = [200, 100, 200, 100, 200];
        break;
      case "sos":
        // SOS pattern (... --- ...)
        vibrationPattern = [
          100, 100, 100, 100, 100, 100, 
          300, 100, 300, 100, 300,
          100, 100, 100, 100, 100, 100
        ];
        break;
      case "emergency":
        vibrationPattern = [500, 100, 500, 100, 500, 100, 500];
        break;
      default:
        vibrationPattern = [200];
    }
    
    // Use the Vibration API if available
    if ('vibrate' in navigator) {
      try {
        // @ts-ignore: We're checking for existence before using
        navigator.vibrate(vibrationPattern);
      } catch (error) {
        console.error("Vibration API error:", error);
      }
    } else {
      console.log("Vibration API not supported on this device");
      toast({
        title: "Vibration Not Supported",
        description: "Your device doesn't support vibration functionality",
        variant: "destructive",
      });
    }
  };
  
  const checkAreaRisk = () => {
    // Show AI is processing assessment
    setIsAssessing(true);
    
    // Simulate API call delay
    setTimeout(() => {
      // Randomly choose risk level for demo (would be determined by real data in production)
      const riskLevels: ("low" | "medium" | "high")[] = ["low", "medium", "high"];
      const newRiskLevel = riskLevels[Math.floor(Math.random() * riskLevels.length)];
      
      // Update states
      setAreaRiskLevel(newRiskLevel);
      setIsAssessing(false);
      localStorage.setItem('areaRiskLevel', newRiskLevel);
      
      // Update global state
      updateGlobalSafetyStatus(newRiskLevel);
      
      // Show notification
      const messages = {
        low: "Your current area appears to be low risk.",
        medium: "Your current area has some potential safety concerns.",
        high: "Your current area has elevated safety risks. Stay alert."
      };
      
      toast({
        title: `Area Safety: ${newRiskLevel.toUpperCase()}`,
        description: messages[newRiskLevel],
        variant: newRiskLevel === "high" ? "destructive" : "default",
      });
    }, 2000);
  };
  
  // Handle police toggle
  const handlePoliceToggle = (checked: boolean) => {
    setContactPolice(checked);
    localStorage.setItem('contactPolice', checked.toString());
  };
  
  // Handle haptic feedback toggle
  const handleHapticToggle = (checked: boolean) => {
    setHapticEnabled(checked);
    localStorage.setItem('hapticEnabled', checked.toString());
    
    if (checked) {
      toast({
        title: "Haptic Feedback Enabled",
        description: "You'll receive discreet vibration alerts based on safety conditions.",
      });
    }
  };
  
  // Trigger emergency action
  const triggerEmergency = () => {
    setShowEmergencyDialog(true);
  };
  
  // Cancel emergency action  
  const cancelEmergency = () => {
    setShowEmergencyDialog(false);
    setEmergencyCountdown(5);
  };
  
  // Complete emergency action
  const completeEmergency = () => {
    setSendingEmergency(true);
    
    // Simulate sending emergency alert
    setTimeout(() => {
      setSendingEmergency(false);
      setShowEmergencyDialog(false);
      setEmergencyCountdown(5);
      
      toast({
        title: "Emergency Alert Sent",
        description: `${selectedContact === 'friend1' ? 'Sarah' : 'Emily'} has been notified of your situation${contactPolice ? ' and police have been contacted' : ''}.`,
        variant: "destructive",
      });
    }, 2000);
  };

  return (
    <>
      {/* Haptic Details Dialog */}
      {showHapticDetailsDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-lg">
            <div className="sticky top-0 bg-white p-4 border-b flex items-center justify-between z-10">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <Smartphone className="h-5 w-5 text-purple-600" />
                Haptic Feedback System - Detailed Explanation
              </h2>
              <button
                onClick={() => setShowHapticDetailsDialog(false)}
                className="text-gray-500 hover:text-gray-700"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div className="bg-purple-50 p-4 rounded-md border border-purple-200">
                <h3 className="font-semibold text-lg text-purple-800 mb-3">Understanding Haptic Feedback for Safety</h3>
                <p className="mb-4">
                  The Haptic Feedback System provides discreet vibration alerts to keep you informed about safety risks without requiring you to check your phone screen. This is especially useful in situations where checking your phone could attract unwanted attention.
                </p>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-purple-700 flex items-center gap-1">
                      <Zap className="h-4 w-4" />
                      Vibration Patterns
                    </h4>
                    <p className="text-sm mt-1">
                      Different vibration patterns communicate different types of alerts:
                    </p>
                    <ul className="list-disc pl-5 text-sm mt-2 space-y-1">
                      <li><strong>Single Pulse:</strong> Low-risk notification</li>
                      <li><strong>Double Pulse:</strong> Medium-risk alert</li>
                      <li><strong>Triple Pulse:</strong> High-risk warning</li>
                      <li><strong>SOS Pattern:</strong> Emergency signal (... --- ...)</li>
                      <li><strong>Custom Pattern:</strong> Personalized alert sequence</li>
                    </ul>
                    
                    {/* Test Vibration Patterns Section */}
                    <div className="mt-4 bg-white rounded-md border border-purple-200 p-3">
                      <h5 className="font-medium text-sm mb-2 text-purple-800">Test Vibration Patterns</h5>
                      <div className="grid grid-cols-2 gap-2">
                        <Button 
                          size="sm"
                          variant="outline" 
                          className="border-purple-200 hover:bg-purple-50"
                          onClick={() => testHapticFeedback("single")}
                        >
                          Test Single Pulse
                        </Button>
                        <Button 
                          size="sm"
                          variant="outline" 
                          className="border-purple-200 hover:bg-purple-50"
                          onClick={() => testHapticFeedback("double")}
                        >
                          Test Double Pulse
                        </Button>
                        <Button 
                          size="sm"
                          variant="outline" 
                          className="border-purple-200 hover:bg-purple-50"
                          onClick={() => testHapticFeedback("triple")}
                        >
                          Test Triple Pulse
                        </Button>
                        <Button 
                          size="sm"
                          variant="outline" 
                          className="border-purple-200 hover:bg-purple-50"
                          onClick={() => testHapticFeedback("sos")}
                        >
                          Test SOS Pattern
                        </Button>
                        <Button 
                          size="sm"
                          variant="outline" 
                          className="border-purple-200 hover:bg-purple-50 col-span-2"
                          onClick={() => testHapticFeedback("emergency")}
                        >
                          Test Emergency Pattern
                        </Button>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        Note: Vibration requires hardware support and may not work on all devices
                      </p>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-purple-700 flex items-center gap-1">
                      <VolumeX className="h-4 w-4" />
                      Silent Mode
                    </h4>
                    <p className="text-sm mt-1">
                      When enabled, alerts are sent only through vibration without visual notifications or sounds. This allows you to receive safety information discreetly in public situations where you may not want others to know you're receiving alerts.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-purple-700 flex items-center gap-1">
                      <Waves className="h-4 w-4" />
                      Motion Detection
                    </h4>
                    <p className="text-sm mt-1">
                      The system uses your device's accelerometer to detect sudden movements that might indicate distress. If the system detects a pattern resembling a struggle or fall, it can automatically trigger emergency protocols based on your configuration.
                    </p>
                    <p className="text-sm mt-2">
                      <strong>How it works:</strong> The accelerometer in your phone measures sudden changes in movement. When these changes match patterns associated with distress situations (like shaking, falling, or erratic movements), the system can automatically activate your emergency contacts.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-purple-700 flex items-center gap-1">
                      <Volume2 className="h-4 w-4" />
                      Triple-Tap Gesture
                    </h4>
                    <p className="text-sm mt-1">
                      This feature allows you to send emergency alerts without unlocking your phone. Simply tap your phone three times in quick succession (through your pocket or bag) to activate the emergency protocol.
                    </p>
                    <p className="text-sm mt-2">
                      <strong>How it works:</strong> The gesture recognition is designed to ignore accidental taps but respond to the deliberate triple-tap pattern. This provides a way to call for help discreetly in threatening situations.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-purple-700 flex items-center gap-1">
                      <HelpCircle className="h-4 w-4" />
                      Why This Feature Matters
                    </h4>
                    <p className="text-sm mt-1">
                      The Haptic Feedback System adds a crucial layer of safety in situations where checking your phone might not be possible or could escalate a dangerous situation. It allows you to:
                    </p>
                    <ul className="list-disc pl-5 text-sm mt-2 space-y-1">
                      <li>Remain aware of safety risks without needing to look at your phone</li>
                      <li>Receive progressive alerts as risk levels change</li>
                      <li>Communicate with emergency contacts without making it obvious</li>
                      <li>Send distress signals discretely through physical movements</li>
                      <li>Get confirmation when help has been contacted</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end">
                <Button
                  onClick={() => setShowHapticDetailsDialog(false)}
                  className="bg-purple-600 hover:bg-purple-700"
                >
                  Close Information
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      <div className="bg-card w-full max-w-xl rounded-lg shadow-xl overflow-hidden border border-green-300">
        <div className="p-4 flex justify-between items-center border-b bg-gradient-to-r from-green-50 to-emerald-50">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-green-500" />
            <span className="bg-gradient-to-r from-green-500 to-emerald-500 text-transparent bg-clip-text">
              Girls Up Safety Mode
            </span>
          </h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>
      
        <div className="p-6 overflow-y-auto max-h-[70vh]">
          <div className="space-y-6">
            {/* Emergency Button - Moved to the top */}
            <div>
              <Button 
                variant="destructive" 
                className="w-full py-6 text-lg font-bold flex items-center justify-center gap-2"
                onClick={() => setShowEmergencyDialog(true)}
                disabled={!safeModeEnabled}
              >
                <AlertTriangle className="h-5 w-5" />
                EMERGENCY HELP
              </Button>
              <p className="text-xs text-center text-muted-foreground mt-2 mb-4">
                Press in emergency situations to alert your contacts
              </p>
              
              {/* Skunk/Bear Spray Button */}
              <Button 
                variant="destructive" 
                className="w-full py-6 text-lg font-bold flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-700"
                onClick={() => setShowSprayDialog(true)}
                disabled={!safeModeEnabled}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                  <path d="M10 2v7.31" />
                  <path d="M14 9.3V1.99" />
                  <path d="M8.36 15.71l-.57-.57a2.97 2.97 0 0 1-.72-3.37l2.31-5.66" />
                  <path d="M16.62 15.71l.57-.57a2.97 2.97 0 0 0 .72-3.37l-2.31-5.66" />
                  <path d="M8 22l4-10 4 10" />
                </svg>
                SKUNK/BEAR SPRAY BURST
              </Button>
              <p className="text-xs text-center text-muted-foreground mt-2 mb-4">
                Releases defense spray from the center of your EmpowerLift device
              </p>
              
              {/* SOS Alert Button */}
              <Button 
                variant="destructive" 
                className="w-full py-6 text-lg font-bold flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700"
                onClick={() => {
                  // Try to find and click the SOS button that appears in the bottom right corner
                  const sosButton = document.querySelector('.fixed.bottom-24.right-6 button');
                  if (sosButton) {
                    sosButton.dispatchEvent(new MouseEvent('click', { bubbles: true }));
                  } else {
                    // Fallback if no floating SOS button is found
                    toast({
                      title: "SOS Alert Activated",
                      description: "Emergency services have been notified of your situation.",
                      variant: "destructive",
                    });
                  }
                }}
                disabled={!safeModeEnabled}
              >
                <AlertTriangle className="h-5 w-5" />
                SOS EMERGENCY ALERT
              </Button>
              <p className="text-xs text-center text-muted-foreground mt-2">
                Activates immediate emergency response and location sharing
              </p>
            </div>
            
            <Separator />
            
            {/* Main Safety Mode Toggle */}
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="safetyMode" className="text-lg font-medium">
                  Safety Mode
                </Label>
                <p className="text-sm text-muted-foreground">
                  When enabled, we'll actively monitor your safety and alert your emergency contacts if needed.
                </p>
              </div>
              <Switch
                id="safetyMode"
                checked={safeModeEnabled}
                onCheckedChange={handleSafetyModeToggle}
                className="data-[state=checked]:bg-green-500"
              />
            </div>
            
            <Separator />
            
            {/* Risk Assessment Section */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-medium">Area Risk Assessment</h3>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={checkAreaRisk}
                  disabled={!safeModeEnabled || isAssessing}
                  className="text-xs"
                >
                  {isAssessing ? "Assessing..." : "Check Now"}
                </Button>
              </div>
              
              <div className="grid grid-cols-3 gap-2">
                <div 
                  className={`p-3 rounded-md border text-center ${
                    areaRiskLevel === "low" && safeModeEnabled
                      ? "bg-green-100 border-green-300 shadow-sm"
                      : "bg-card border-muted"
                  }`}
                >
                  <div className="font-medium">Low</div>
                  <div className={`h-2 w-2 mx-auto mt-1 rounded-full ${
                    areaRiskLevel === "low" && safeModeEnabled
                      ? "bg-green-500"
                      : "bg-muted"
                  }`}></div>
                </div>
                
                <div 
                  className={`p-3 rounded-md border text-center ${
                    areaRiskLevel === "medium" && safeModeEnabled
                      ? "bg-yellow-100 border-yellow-300 shadow-sm"
                      : "bg-card border-muted"
                  }`}
                >
                  <div className="font-medium">Medium</div>
                  <div className={`h-2 w-2 mx-auto mt-1 rounded-full ${
                    areaRiskLevel === "medium" && safeModeEnabled
                      ? "bg-yellow-500"
                      : "bg-muted"
                  }`}></div>
                </div>
                
                <div 
                  className={`p-3 rounded-md border text-center ${
                    areaRiskLevel === "high" && safeModeEnabled
                      ? "bg-red-100 border-red-300 shadow-sm"
                      : "bg-card border-muted"
                  }`}
                >
                  <div className="font-medium">High</div>
                  <div className={`h-2 w-2 mx-auto mt-1 rounded-full ${
                    areaRiskLevel === "high" && safeModeEnabled
                      ? "bg-red-500"
                      : "bg-muted"
                  }`}></div>
                </div>
              </div>
              
              <p className="text-xs text-muted-foreground mt-2">
                {safeModeEnabled ? "Safety assessment based on location, time, and regional data." : "Enable Safety Mode to perform risk assessment."}
              </p>
            </div>
            
            <Separator />
            
            {/* Emergency Contact Selection */}
            <div>
              <h3 className="font-medium mb-2">Emergency Contact</h3>
              <div className="space-y-2">
                <div 
                  className={`p-3 border rounded-md cursor-pointer ${
                    selectedContact === "friend1" && safeModeEnabled
                      ? "bg-blue-50 border-blue-200"
                      : "bg-card hover:bg-accent"
                  }`}
                  onClick={() => safeModeEnabled && handleContactChange("friend1")}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`h-4 w-4 rounded-full ${
                        selectedContact === "friend1" && safeModeEnabled
                          ? "bg-blue-500"
                          : "bg-muted"
                      }`}></div>
                      <div className="font-medium">Sarah Johnson</div>
                    </div>
                    <Phone className="h-4 w-4 text-muted-foreground" />
                  </div>
                </div>
                
                <div 
                  className={`p-3 border rounded-md cursor-pointer ${
                    selectedContact === "friend2" && safeModeEnabled
                      ? "bg-blue-50 border-blue-200"
                      : "bg-card hover:bg-accent"
                  }`}
                  onClick={() => safeModeEnabled && handleContactChange("friend2")}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`h-4 w-4 rounded-full ${
                        selectedContact === "friend2" && safeModeEnabled
                          ? "bg-blue-500"
                          : "bg-muted"
                      }`}></div>
                      <div className="font-medium">Emily Williams</div>
                    </div>
                    <Phone className="h-4 w-4 text-muted-foreground" />
                  </div>
                </div>
                
                <div className="flex items-center gap-2 mt-3">
                  <Switch
                    id="contactPolice"
                    checked={contactPolice}
                    onCheckedChange={handlePoliceToggle}
                    disabled={!safeModeEnabled}
                  />
                  <Label htmlFor="contactPolice" className="text-sm">
                    Also contact police in emergency
                  </Label>
                </div>
              </div>
            </div>
            
            <Separator />
            
            {/* Haptic Feedback System */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="font-medium">Haptic Feedback System</h3>
                  <p className="text-sm text-muted-foreground">
                    Receive discreet vibrations when safety risks are detected
                  </p>
                </div>
                <Switch
                  id="haptic"
                  checked={hapticEnabled}
                  onCheckedChange={handleHapticToggle}
                  disabled={!safeModeEnabled}
                />
              </div>
              
              <div className="flex gap-2 mt-3">
                <Button 
                  variant="outline" 
                  className="flex-1 border-purple-300 hover:bg-purple-100 hover:text-purple-900 flex items-center justify-center gap-1"
                  onClick={() => setShowHapticSettings(!showHapticSettings)}
                  disabled={!safeModeEnabled || !hapticEnabled}
                >
                  {showHapticSettings ? "Hide Settings" : "Configure Haptic Alerts"}
                </Button>
                
                <Button 
                  variant="outline" 
                  className="flex-1 border-purple-300 hover:bg-purple-100 hover:text-purple-900"
                  onClick={() => setShowHapticDetailsDialog(true)}
                  disabled={!safeModeEnabled}
                >
                  Further Details & Explanation
                </Button>
              </div>
              
              {showHapticSettings && hapticEnabled && (
                <div className="mt-3 pt-3 border-t border-purple-200">
                  <HapticFeedbackSystem 
                    enabled={hapticEnabled} 
                    onEnabledChange={setHapticEnabled} 
                  />
                </div>
              )}
            </div>
            

            
            <div className="mt-6 pt-4 flex justify-end">
              <Button variant="outline" onClick={onClose}>
                Close
              </Button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Information Dialog */}
      <Dialog open={showInfoDialog} onOpenChange={setShowInfoDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>How Safety Mode Works</DialogTitle>
            <DialogDescription>
              The Girls Up Safety Mode uses several features to keep you safe:
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="flex gap-2">
              <div className="bg-green-100 p-2 rounded-full h-fit">
                <ShieldCheck className="h-4 w-4 text-green-600" />
              </div>
              <div>
                <h4 className="font-medium">Area Risk Assessment</h4>
                <p className="text-sm text-muted-foreground">
                  Uses location data, time of day, and local crime statistics to determine risk level.
                </p>
              </div>
            </div>
            
            <div className="flex gap-2">
              <div className="bg-blue-100 p-2 rounded-full h-fit">
                <Phone className="h-4 w-4 text-blue-600" />
              </div>
              <div>
                <h4 className="font-medium">Emergency Contacts</h4>
                <p className="text-sm text-muted-foreground">
                  Send automated alerts with your location to trusted contacts when needed.
                </p>
              </div>
            </div>
            
            <div className="flex gap-2">
              <div className="bg-purple-100 p-2 rounded-full h-fit">
                <LifeBuoy className="h-4 w-4 text-purple-600" />
              </div>
              <div>
                <h4 className="font-medium">Triple-Tap Alert</h4>
                <p className="text-sm text-muted-foreground">
                  Quickly tap your phone 3 times (even through a pocket) to send an emergency alert.
                </p>
              </div>
            </div>
            
            <div className="flex gap-2">
              <div className="bg-amber-100 p-2 rounded-full h-fit">
                <Info className="h-4 w-4 text-amber-600" />
              </div>
              <div>
                <h4 className="font-medium">Personalized Risk Tips</h4>
                <p className="text-sm text-muted-foreground">
                  Receive contextual safety recommendations based on your specific situation.
                </p>
              </div>
            </div>
          </div>
          
          <DialogFooter>
            <Button type="button" onClick={() => setShowInfoDialog(false)}>
              Got it
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {/* Emergency Dialog */}
      <Dialog open={showEmergencyDialog} onOpenChange={setShowEmergencyDialog}>
        <DialogContent className="max-w-sm mx-auto">
          {!sendingEmergency ? (
            <>
              <div className="text-center space-y-2 py-4">
                <div className="h-20 w-20 bg-red-100 mx-auto rounded-full flex items-center justify-center">
                  <AlertTriangle className="h-10 w-10 text-red-600" />
                </div>
                <h2 className="text-xl font-bold">Emergency Alert</h2>
                <p className="text-muted-foreground">
                  This will notify {selectedContact === "friend1" ? "Sarah" : "Emily"}
                  {contactPolice ? " and local police" : ""} of your emergency.
                </p>
                <div className="text-4xl font-bold py-4 text-red-600">
                  {emergencyCountdown}
                </div>
                <p className="text-sm">Alert will be sent automatically in {emergencyCountdown} seconds</p>
              </div>
              <div className="flex gap-2 mt-4">
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={cancelEmergency}
                >
                  Cancel
                </Button>
                <Button 
                  variant="destructive" 
                  className="flex-1"
                  onClick={completeEmergency}
                >
                  Send Now
                </Button>
              </div>
            </>
          ) : (
            <div className="text-center space-y-4 py-6">
              <div className="animate-spin h-10 w-10 border-4 border-red-600 border-opacity-50 border-t-red-600 rounded-full mx-auto"></div>
              <h2 className="text-lg font-bold">Sending Emergency Alert</h2>
              <p className="text-sm text-muted-foreground">
                Please wait while we contact your emergency contacts...
              </p>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Skunk/Bear Spray Dialog */}
      <Dialog open={showSprayDialog} onOpenChange={setShowSprayDialog}>
        <DialogContent className="max-w-sm mx-auto">
          <DialogHeader>
            <DialogTitle>Configure Spray Release</DialogTitle>
            <DialogDescription>
              Control how your EmpowerLift's defense spray activates in emergency situations
            </DialogDescription>
          </DialogHeader>
          
          <div className="py-4 space-y-4">
            <div className="space-y-2">
              <Label>Release Mode</Label>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="manual" 
                    checked={sprayReleaseModes.manual}
                    onCheckedChange={(checked) => 
                      setSprayReleaseModes(prev => ({...prev, manual: checked === true}))
                    }
                  />
                  <Label htmlFor="manual" className="font-normal cursor-pointer">Manual activation (button press)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="auto" 
                    checked={sprayReleaseModes.auto}
                    onCheckedChange={(checked) => 
                      setSprayReleaseModes(prev => ({...prev, auto: checked === true}))
                    }
                  />
                  <Label htmlFor="auto" className="font-normal cursor-pointer">Automatic with emergency call</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="delayed" 
                    checked={sprayReleaseModes.delayed}
                    onCheckedChange={(checked) => 
                      setSprayReleaseModes(prev => ({...prev, delayed: checked === true}))
                    }
                  />
                  <Label htmlFor="delayed" className="font-normal cursor-pointer">Delayed release after call</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="nipplePinch" 
                    checked={sprayReleaseModes.nipplePinch}
                    onCheckedChange={(checked) => 
                      setSprayReleaseModes(prev => ({...prev, nipplePinch: checked === true}))
                    }
                  />
                  <Label htmlFor="nipplePinch" className="font-normal cursor-pointer">Nipple pinch activation</Label>
                </div>
              </div>
            </div>
            
            {sprayReleaseModes.delayed && (
              <div className="space-y-2 mt-2 p-3 bg-secondary/30 rounded-md">
                <Label className="font-semibold">Delayed Release Settings</Label>
                <div className="flex items-center space-x-2">
                  <Slider
                    value={[sprayDelaySeconds]}
                    min={10}
                    max={60}
                    step={5}
                    onValueChange={(value) => setSprayDelaySeconds(value[0])}
                    className="flex-1"
                  />
                  <span className="w-10 text-center">{sprayDelaySeconds}s</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  The spray will deploy automatically {sprayDelaySeconds} seconds after an emergency call is made
                </p>
              </div>
            )}
            
            {sprayReleaseModes.nipplePinch && (
              <div className="space-y-2 mt-2 p-3 bg-secondary/30 rounded-md">
                <Label className="font-semibold">Nipple Pinch Settings</Label>
                <RadioGroup 
                  value={activationBreast}
                  onValueChange={(value) => setActivationBreast(value as 'left' | 'right' | 'both')}
                  className="space-y-2 mt-2"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="left" id="leftBreast" />
                    <Label htmlFor="leftBreast" className="font-normal cursor-pointer">Left breast nipple pinch</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="right" id="rightBreast" />
                    <Label htmlFor="rightBreast" className="font-normal cursor-pointer">Right breast nipple pinch</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="both" id="bothBreasts" />
                    <Label htmlFor="bothBreasts" className="font-normal cursor-pointer">Either nipple pinch (more sensitive)</Label>
                  </div>
                </RadioGroup>
                <p className="text-xs text-muted-foreground mt-1">
                  A firm pinch and hold for 2 seconds will activate the spray for emergency situations. 
                  The system requires deliberate pressure to avoid accidental activation.
                </p>
              </div>
            )}
            
            {/* Forced Removal Detection */}
            <div className="space-y-2 mt-2 p-3 bg-secondary/30 rounded-md">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="forcedRemoval" className="font-semibold">Forced Removal Detection</Label>
                  <p className="text-xs text-muted-foreground">
                    Release spray if the EmpowerLift is forcibly removed by someone else
                  </p>
                </div>
                <Switch
                  id="forcedRemoval"
                  checked={forcedRemovalDetection}
                  onCheckedChange={setForcedRemovalDetection}
                />
              </div>
              
              {forcedRemovalDetection && (
                <div className="mt-2 rounded-md bg-muted p-3 text-sm">
                  <p><strong>How does this work?</strong></p>
                  <p className="mt-1 text-xs">
                    The EmpowerLift uses advanced biometric sensors to distinguish between you 
                    removing the device normally versus forcible removal by someone else. The 
                    system analyzes tension patterns, skin contact changes, and sudden motion 
                    signatures to detect unauthorized removal.
                  </p>
                  <p className="mt-2 text-xs">
                    <strong>Key indicators of forcible removal:</strong>
                  </p>
                  <ul className="mt-1 text-xs list-disc pl-4 space-y-1">
                    <li>Sudden, jerky movements unlike your typical removal pattern</li>
                    <li>Rapid changes in skin contact across multiple sensors simultaneously</li>
                    <li>Unusual pressure patterns detected by the pressure-sensitive fabric</li>
                    <li>Atypical acceleration and orientation changes</li>
                  </ul>
                </div>
              )}
            </div>
                  
            <Alert variant="warning" className="mt-4">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>Safety Warning</AlertTitle>
              <AlertDescription>
                The spray contains a powerful irritant that can cause temporary discomfort. 
                Use only in genuine emergency situations.
              </AlertDescription>
            </Alert>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowSprayDialog(false)}>Cancel</Button>
            <Button 
              onClick={() => {
                const getDescriptionText = () => {
                  const enabledModes = [];
                  
                  // Collect all enabled modes
                  if (sprayReleaseModes.manual) {
                    enabledModes.push('manual activation');
                  }
                  
                  if (sprayReleaseModes.auto) {
                    enabledModes.push('automatic with emergency call');
                  }
                  
                  if (sprayReleaseModes.delayed) {
                    enabledModes.push(`delayed release (${sprayDelaySeconds}s)`);
                  }
                  
                  if (sprayReleaseModes.nipplePinch) {
                    enabledModes.push(`nipple pinch (${activationBreast === 'both' ? 'either breast' : activationBreast + ' breast only'})`);
                  }
                  
                  // Format the text based on number of modes
                  let text = '';
                  if (enabledModes.length === 0) {
                    text = 'No release modes selected';
                  } else if (enabledModes.length === 1) {
                    text = `Release mode: ${enabledModes[0]}`;
                  } else {
                    text = `Multiple release modes: ${enabledModes.join(', ')}`;
                  }
                  
                  // Add forced removal detection info
                  if (forcedRemovalDetection) {
                    text += '. Forced removal detection is enabled.';
                  }
                  
                  return text;
                };
                
                // Validate at least one mode is selected
                const hasActiveMode = Object.values(sprayReleaseModes).some(mode => mode === true);
                if (!hasActiveMode) {
                  toast({
                    title: "Warning",
                    description: "Please select at least one release mode",
                    variant: "destructive"
                  });
                  return;
                }
                
                toast({
                  title: "Spray settings updated",
                  description: getDescriptionText(),
                });
                setShowSprayDialog(false);
              }}
            >
              Save Settings
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default SafetyModePanel;