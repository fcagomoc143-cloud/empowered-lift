import React, { FC, useState, useRef, useEffect } from 'react';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { 
  Bell, 
  AlertTriangle, 
  Shield, 
  Eye, 
  Battery, 
  AlertCircle, 
  Activity,
  Sliders,
  Zap,
  Save,
  Star,
  Trash,
  Info,
  History,
  Share2
} from 'lucide-react';
import PatternVisualizer from './PatternVisualizer';
import { SafetyEventType } from './HapticFeedbackManager';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';

// Sound files for haptic testing
const SOUND_MAP = {
  'sos_activated': '/sounds/sos_activated.mp3',
  'sos_countdown': '/sounds/sos_countdown.mp3',
  'emergency_alert': '/sounds/emergency_alert.mp3',
  'danger_zone_entry': '/sounds/danger_zone.mp3',
  'boogeyman_nearby': '/sounds/boogeyman_nearby.mp3',
  'battery_critical': '/sounds/battery_critical.mp3',
  'safety_score_low': '/sounds/safety_score.mp3',
  'unusual_activity': '/sounds/unusual_activity.mp3',
  'lift_adjustment': '/sounds/lift_adjustment.mp3',
  'exercise_transition': '/sounds/exercise_transition.mp3',
  'posture_alert': '/sounds/posture_alert.mp3',
  'breathing_reminder': '/sounds/breathing_reminder.mp3',
  'activity_milestone': '/sounds/activity_milestone.mp3',
  'hydration_reminder': '/sounds/hydration_reminder.mp3',
};

// Audio durations for testing
const getAudioDuration = (pattern: string): number => {
  switch(pattern) {
    case 'sos_activated': return 4000; // Match our new SOS audio pattern duration
    case 'sos_countdown': return 4500; // Slightly longer for countdown
    case 'emergency_alert': return 2800;
    case 'danger_zone_entry': return 1500;
    case 'boogeyman_nearby': return 2000;
    case 'battery_critical': return 1000;
    case 'safety_score_low': return 1200;
    case 'unusual_activity': return 1500;
    case 'lift_adjustment': return 500;
    case 'exercise_transition': return 800;
    case 'posture_alert': return 1200;
    case 'breathing_reminder': return 1800;
    case 'activity_milestone': return 2200;
    case 'hydration_reminder': return 1000;
    default: return 1000;
  }
};

// Interface for pattern descriptions to display in the UI
interface PatternDescription {
  name: string;
  icon: React.ReactNode;
  description: string;
  color: string;
}

// Pattern descriptions for the testing panel
const PATTERN_DESCRIPTIONS: Record<string, PatternDescription> = {
  'sos_activated': {
    name: 'SOS Activated',
    icon: <AlertTriangle className="h-5 w-5" />,
    description: 'Urgent SOS alert pattern (... --- ...)',
    color: 'bg-red-500'
  },
  'sos_countdown': {
    name: 'SOS Countdown',
    icon: <AlertTriangle className="h-5 w-5" />,
    description: 'Countdown before SOS activation',
    color: 'bg-red-400'
  },
  'emergency_alert': {
    name: 'Emergency Alert',
    icon: <AlertCircle className="h-5 w-5" />,
    description: 'General emergency notification',
    color: 'bg-red-600'
  },
  'danger_zone_entry': {
    name: 'Danger Zone Entry',
    icon: <Shield className="h-5 w-5" />,
    description: 'Warning when entering unsafe area',
    color: 'bg-orange-500'
  },
  'boogeyman_nearby': {
    name: 'Boogeyman Nearby',
    icon: <Eye className="h-5 w-5" />,
    description: 'Alert for reported threat proximity',
    color: 'bg-purple-600'
  },
  'battery_critical': {
    name: 'Battery Critical',
    icon: <Battery className="h-5 w-5" />,
    description: 'Low battery warning notification',
    color: 'bg-yellow-500'
  },
  'safety_score_low': {
    name: 'Safety Score Low',
    icon: <Shield className="h-5 w-5" />,
    description: 'Warning for reduced safety rating',
    color: 'bg-yellow-600'
  },
  'unusual_activity': {
    name: 'Unusual Activity',
    icon: <Activity className="h-5 w-5" />,
    description: 'Alert for detected abnormal patterns',
    color: 'bg-blue-500'
  },
  'lift_adjustment': {
    name: 'Lift Adjustment',
    icon: <Sliders className="h-5 w-5" />,
    description: 'Notification of automatic lift change',
    color: 'bg-green-500'
  },
  'exercise_transition': {
    name: 'Exercise Transition',
    icon: <Activity className="h-5 w-5" />,
    description: 'Notification when changing exercise type',
    color: 'bg-blue-400'
  },
  'posture_alert': {
    name: 'Posture Alert',
    icon: <AlertCircle className="h-5 w-5" />,
    description: 'Warning about poor posture detected',
    color: 'bg-amber-500'
  },
  'breathing_reminder': {
    name: 'Breathing Reminder',
    icon: <Activity className="h-5 w-5" />,
    description: 'Reminder to maintain proper breathing',
    color: 'bg-teal-500'
  },
  'activity_milestone': {
    name: 'Activity Milestone',
    icon: <Star className="h-5 w-5" />,
    description: 'Celebration of activity achievement',
    color: 'bg-purple-400'
  },
  'hydration_reminder': {
    name: 'Hydration Reminder',
    icon: <Bell className="h-5 w-5" />,
    description: 'Reminder to stay hydrated during activity',
    color: 'bg-cyan-500'
  }
};

// Interface for saved patterns
interface SavedPattern {
  id: string;
  name: string;
  pattern: string;
  intensity: number;
}

// History entry for pattern testing
interface PatternHistoryEntry {
  id: string;
  patternKey: string;
  patternName: string;
  pattern: number[];
  timestamp: Date;
  color: string;
}

const HapticTestingPanel: FC = () => {
  const { toast } = useToast();
  const [useAudio, setUseAudio] = useState(true);
  const [intensity, setIntensity] = useState(5);
  const [customPattern, setCustomPattern] = useState('100,200,100');
  const [patternName, setPatternName] = useState('');
  const [isTesting, setIsTesting] = useState<string | null>(null);
  const [savedPatterns, setSavedPatterns] = useState<SavedPattern[]>([]);
  const [isEditingPattern, setIsEditingPattern] = useState(false);
  const [activeTab, setActiveTab] = useState('built-in');
  const [editingPattern, setEditingPattern] = useState<string | null>(null);
  const [disabledPatterns, setDisabledPatterns] = useState<string[]>([]);
  const [patternHistory, setPatternHistory] = useState<PatternHistoryEntry[]>([]);
  const [showPatternVisualization, setShowPatternVisualization] = useState(false);
  const [currentVisualizedPattern, setCurrentVisualizedPattern] = useState<number[]>([]);
  const [currentVisualizedName, setCurrentVisualizedName] = useState('');
  const audioRefs = useRef<{ [key: string]: HTMLAudioElement | null }>({});

  // Setup audio elements for each pattern and load user preferences
  useEffect(() => {
    Object.keys(SOUND_MAP).forEach(key => {
      if (!audioRefs.current[key]) {
        const audio = new Audio();
        // In a real app, we would set the audio src to the actual sound file
        // audio.src = SOUND_MAP[key];
        audioRefs.current[key] = audio;
      }
    });

    // Load saved patterns from localStorage
    const savedPatternsJson = localStorage.getItem('savedHapticPatterns');
    if (savedPatternsJson) {
      try {
        const parsed = JSON.parse(savedPatternsJson);
        setSavedPatterns(parsed);
      } catch (error) {
        console.error('Error loading saved patterns:', error);
      }
    }
    
    // Load disabled patterns from localStorage
    const disabledPatternsJson = localStorage.getItem('disabledHapticPatterns');
    if (disabledPatternsJson) {
      try {
        const parsed = JSON.parse(disabledPatternsJson);
        setDisabledPatterns(parsed);
      } catch (error) {
        console.error('Error loading disabled patterns:', error);
      }
    }
    
    // Load pattern history from localStorage
    const patternHistoryJson = localStorage.getItem('hapticPatternHistory');
    if (patternHistoryJson) {
      try {
        const parsed = JSON.parse(patternHistoryJson);
        // Convert date strings back to Date objects
        const historyWithDates = parsed.map((entry: any) => ({
          ...entry,
          timestamp: new Date(entry.timestamp)
        }));
        setPatternHistory(historyWithDates);
      } catch (error) {
        console.error('Error loading pattern history:', error);
      }
    }

    return () => {
      // Cleanup audio elements
      Object.values(audioRefs.current).forEach(audio => {
        if (audio) {
          audio.pause();
          audio.src = '';
        }
      });
    };
  }, []);
  
  // Save patterns to localStorage
  const saveToLocalStorage = (patterns: SavedPattern[]) => {
    localStorage.setItem('savedHapticPatterns', JSON.stringify(patterns));
  };
  
  // Save disabled patterns to localStorage
  const saveDisabledPatterns = (patterns: string[]) => {
    localStorage.setItem('disabledHapticPatterns', JSON.stringify(patterns));
  };
  
  // Toggle a pattern on/off
  const togglePattern = (patternKey: string) => {
    // Check if pattern is an SOS pattern - these cannot be disabled
    if (patternKey.toLowerCase().includes('sos')) {
      toast({
        title: "Cannot Disable SOS Patterns",
        description: "SOS patterns are essential for emergency situations and cannot be disabled",
        variant: "destructive"
      });
      return;
    }
    
    // Toggle the pattern
    if (disabledPatterns.includes(patternKey)) {
      // Enable pattern
      const updated = disabledPatterns.filter(p => p !== patternKey);
      setDisabledPatterns(updated);
      saveDisabledPatterns(updated);
      
      toast({
        title: "Pattern Enabled",
        description: `${PATTERN_DESCRIPTIONS[patternKey]?.name || patternKey} is now active`,
      });
    } else {
      // Disable pattern
      const updated = [...disabledPatterns, patternKey];
      setDisabledPatterns(updated);
      saveDisabledPatterns(updated);
      
      toast({
        title: "Pattern Disabled",
        description: `${PATTERN_DESCRIPTIONS[patternKey]?.name || patternKey} is now inactive`,
      });
    }
  };
  
  // Save custom pattern
  const saveCustomPattern = () => {
    if (!patternName.trim() || !customPattern.trim()) {
      toast({
        title: "Missing Information",
        description: "Please provide both a name and pattern",
        variant: "destructive"
      });
      return;
    }
    
    // Prevent saving patterns with SOS in the name
    if (patternName.toLowerCase().includes('sos')) {
      toast({
        title: "Reserved Pattern Name",
        description: "SOS patterns follow international standards and cannot be customized for safety reasons",
        variant: "destructive"
      });
      return;
    }
    
    // Create new pattern with unique ID
    const newPattern: SavedPattern = {
      id: Date.now().toString(),
      name: patternName,
      pattern: customPattern,
      intensity: intensity
    };
    
    // Add to saved patterns
    const updatedPatterns = [...savedPatterns, newPattern];
    setSavedPatterns(updatedPatterns);
    saveToLocalStorage(updatedPatterns);
    
    // Reset inputs
    setPatternName('');
    
    toast({
      title: "Pattern Saved",
      description: `"${patternName}" has been saved to your patterns`
    });
  };
  
  // Load a saved pattern to the editor
  const loadSavedPattern = (pattern: SavedPattern) => {
    // Prevent modifying SOS patterns
    if (pattern.name.toLowerCase().includes('sos')) {
      toast({
        title: "Cannot Edit SOS Pattern",
        description: "SOS patterns follow international standards and cannot be modified for safety reasons",
        variant: "destructive"
      });
      return;
    }
    
    setCustomPattern(pattern.pattern);
    setIntensity(pattern.intensity);
    setPatternName(pattern.name);
    
    // Navigate to custom tab
    document.querySelector('[value="custom"]')?.dispatchEvent(new Event('click'));
    
    toast({
      title: "Pattern Loaded",
      description: `"${pattern.name}" loaded for editing`
    });
  };
  
  // Test a saved pattern
  const testSavedPattern = (pattern: SavedPattern) => {
    try {
      const vibrationPattern = pattern.pattern.split(',').map(n => parseInt(n.trim()));
      if (vibrationPattern.some(isNaN)) {
        throw new Error("Invalid pattern format");
      }
      
      setIsTesting(pattern.id);
      
      // Trigger pattern
      if ((window as any).triggerLocalHaptic) {
        (window as any).triggerLocalHaptic(vibrationPattern, pattern.intensity / 10);
      }
      
      // Play audio feedback if enabled
      if (useAudio) {
        // If pattern name includes 'sos', use the appropriate sound feedback
        if (pattern.name.toLowerCase().includes('sos')) {
          playAudioFeedback('sos_activated');
        } else if (pattern.name.toLowerCase().includes('emergency') || 
                  pattern.name.toLowerCase().includes('danger')) {
          playAudioFeedback('emergency_alert');
        } else {
          playAudioFeedback('lift_adjustment');
        }
      }
      
      toast({
        title: `Testing: ${pattern.name}`,
        description: `Pattern: [${pattern.pattern}]`
      });
      
      // Reset testing state after duration
      const duration = vibrationPattern.reduce((sum, val) => sum + val, 0);
      setTimeout(() => {
        setIsTesting(null);
      }, Math.max(1000, duration));
      
    } catch (error) {
      toast({
        title: "Error Testing Pattern",
        description: "Invalid pattern format",
        variant: "destructive"
      });
      setIsTesting(null);
    }
  };
  
  // Delete a saved pattern
  const deleteSavedPattern = (id: string) => {
    const updatedPatterns = savedPatterns.filter(pattern => pattern.id !== id);
    setSavedPatterns(updatedPatterns);
    saveToLocalStorage(updatedPatterns);
    
    toast({
      title: "Pattern Deleted",
      description: "Pattern has been removed from your saved patterns"
    });
  };
  
  // Copy a built-in pattern to the custom tab for editing
  const copyPatternToCustom = (patternKey: SafetyEventType, patternName: string) => {
    // Check if trying to edit SOS patterns
    if (patternKey === SafetyEventType.SOS_ACTIVATED || patternKey === SafetyEventType.SOS_COUNTDOWN) {
      toast({
        title: "Cannot Edit SOS Pattern",
        description: "SOS patterns follow international standards and cannot be modified for safety reasons",
        variant: "destructive"
      });
      return;
    }
    
    // SOS patterns defined separately
    const SOS_PATTERN = [200, 200, 200, 200, 200, 600, 600, 200, 600, 200, 600, 600, 200, 200, 200, 200, 200];
    const SOS_COUNTDOWN = [200, 300, 200, 300, 200, 600, 600, 300, 600, 300, 600, 600, 200, 300, 200, 300, 200];
    
    // Default patterns for editing
    const defaultPatterns: Record<string, number[]> = {
      [SafetyEventType.SOS_ACTIVATED]: SOS_PATTERN,
      [SafetyEventType.SOS_COUNTDOWN]: SOS_COUNTDOWN,
      [SafetyEventType.DANGER_ZONE_ENTRY]: [200, 100, 200, 100, 600],
      [SafetyEventType.BOOGEYMAN_NEARBY]: [100, 50, 100, 50, 100, 400, 300, 200],
      [SafetyEventType.BATTERY_CRITICAL]: [50, 100, 50, 800],
      [SafetyEventType.SAFETY_SCORE_LOW]: [70, 80, 70, 80, 200],
      [SafetyEventType.UNUSUAL_ACTIVITY]: [100, 200, 300, 200],
      [SafetyEventType.EMERGENCY_ALERT]: [400, 100, 400, 100, 400, 100, 400],
      [SafetyEventType.LIFT_ADJUSTMENT]: [100, 100, 100],
      [SafetyEventType.EXERCISE_TRANSITION]: [150, 100, 250, 100],
      [SafetyEventType.POSTURE_ALERT]: [300, 200, 300],
      [SafetyEventType.BREATHING_REMINDER]: [200, 400, 200, 400],
      [SafetyEventType.ACTIVITY_MILESTONE]: [100, 100, 300, 100, 100],
      [SafetyEventType.HYDRATION_REMINDER]: [50, 50, 200]
    };
    
    try {
      // Get the pattern by key
      const pattern = defaultPatterns[patternKey];
      
      if (pattern) {
        // Convert the pattern array to a comma-separated string
        const patternString = pattern.join(',');
        
        // Set the pattern in the form
        setCustomPattern(patternString);
        setIntensity(7); // Default medium-high intensity
        setPatternName(patternName); // Keep the original name
        setIsEditingPattern(true); // Flag that we're editing a pattern
        
        // Switch to the custom tab and focus the input field
        setActiveTab('custom');
        setTimeout(() => {
          const inputElement = document.getElementById('pattern-input');
          if (inputElement) inputElement.focus();
        }, 100);
        
        toast({
          title: "Pattern Ready to Edit",
          description: `${patternName} pattern loaded for customization`,
        });
      } else {
        throw new Error("Pattern not available");
      }
    } catch (error) {
      console.error("Error loading pattern:", error);
      toast({
        title: "Could Not Load Pattern",
        description: "The pattern could not be loaded for editing",
        variant: "destructive"
      });
    }
  };

  // Visualize a pattern
  const visualizePattern = (patternKey: string) => {
    // Define SOS patterns specifically
    const SOS_PATTERN = [200, 200, 200, 200, 200, 600, 600, 200, 600, 200, 600, 600, 200, 200, 200, 200, 200];
    const SOS_COUNTDOWN = [200, 300, 200, 300, 200, 600, 600, 300, 600, 300, 600, 600, 200, 300, 200, 300, 200];
    
    let patternToShow: number[] = [];
    let patternDisplayName = '';
    
    // Get the pattern based on the key
    if (patternKey === 'sos_activated') {
      patternToShow = SOS_PATTERN;
      patternDisplayName = 'SOS Activated (International Standard)';
    } else if (patternKey === 'sos_countdown') {
      patternToShow = SOS_COUNTDOWN;
      patternDisplayName = 'SOS Countdown';
    } else if (Object.values(SafetyEventType).includes(patternKey as SafetyEventType)) {
      // Get other built-in patterns
      const pattern = (window as any).VIBRATION_PATTERNS?.[patternKey];
      if (pattern) {
        patternToShow = pattern;
        patternDisplayName = PATTERN_DESCRIPTIONS[patternKey]?.name || patternKey;
      }
    } else {
      // Check for saved patterns
      const savedPattern = savedPatterns.find(p => p.id === patternKey);
      if (savedPattern) {
        patternToShow = savedPattern.pattern.split(',').map(p => parseInt(p.trim())).filter(p => !isNaN(p));
        patternDisplayName = savedPattern.name;
      } else if (patternKey === 'custom') {
        // Custom pattern from input
        patternToShow = customPattern.split(',').map(p => parseInt(p.trim())).filter(p => !isNaN(p));
        patternDisplayName = patternName || 'Custom Pattern';
      }
    }
    
    if (patternToShow.length > 0) {
      setCurrentVisualizedPattern(patternToShow);
      setCurrentVisualizedName(patternDisplayName);
      setShowPatternVisualization(true);
    } else {
      toast({
        title: "Visualization Failed",
        description: "Could not visualize this pattern",
        variant: "destructive"
      });
    }
  };

  // Trigger a test pattern with haptic feedback and optional audio
  const testPattern = (patternKey: string) => {
    // Check if this is an SOS pattern which should always work
    const isSosPattern = patternKey === 'sos_activated' || patternKey === 'sos_countdown';
    
    // Don't test disabled patterns (except SOS which can't be disabled)
    if (disabledPatterns.includes(patternKey) && !isSosPattern) {
      toast({
        title: "Pattern Disabled",
        description: "Enable this pattern first to test it",
        variant: "destructive"
      });
      return;
    }
    
    setIsTesting(patternKey);
    
    // Define SOS patterns directly for reliable testing - more spaced out for better effect
    // This follows international Morse code standard: ···---··· (S = short, O = long)
    const SOS_PATTERN = [
      200, 100,  // S (first dot)
      200, 100,  // S (second dot)
      200, 200,  // S (third dot + letter pause)
      
      500, 100,  // O (first dash)
      500, 100,  // O (second dash)
      500, 200,  // O (third dash + letter pause)
      
      200, 100,  // S (first dot)
      200, 100,  // S (second dot)
      200        // S (third dot)
    ];
    
    const SOS_COUNTDOWN = [
      200, 200,  // S (first dot)
      200, 200,  // S (second dot)
      200, 300,  // S (third dot + letter pause)
      
      500, 200,  // O (first dash)
      500, 200,  // O (second dash)
      500, 300,  // O (third dash + letter pause)
      
      200, 200,  // S (first dot)
      200, 200,  // S (second dot)
      200        // S (third dot)
    ];
    
    // Handle special case for SOS patterns
    if (isSosPattern) {
      // Use direct vibration for SOS patterns to ensure they always work
      try {
        const pattern = patternKey === 'sos_activated' ? SOS_PATTERN : SOS_COUNTDOWN;
        navigator.vibrate(pattern);
        console.log(`SOS Pattern triggered directly: ${patternKey}`, pattern);
      } catch (error) {
        console.error('Error triggering SOS pattern directly:', error);
        
        // Fallback to global function if direct trigger fails
        if ((window as any).triggerSafetyHaptic) {
          (window as any).triggerSafetyHaptic(patternKey as SafetyEventType);
        }
      }
    } 
    // For other patterns, use the global functions
    else if ((window as any).triggerSafetyHaptic && 
        Object.values(SafetyEventType).includes(patternKey as SafetyEventType)) {
      (window as any).triggerSafetyHaptic(patternKey as SafetyEventType);
    } else if ((window as any).triggerLocalHaptic) {
      // Parse and use custom pattern
      let pattern;
      if (patternKey === 'custom') {
        pattern = customPattern.split(',').map(n => parseInt(n.trim()));
      } else if (patternKey === 'lift_adjustment') {
        pattern = customPattern.split(',').map(n => parseInt(n.trim()));
      } else {
        // Check for saved patterns
        const savedPattern = savedPatterns.find(p => p.id === patternKey);
        if (savedPattern) {
          pattern = savedPattern.pattern.split(',').map(n => parseInt(n.trim()));
        } else {
          // Fallback pattern
          pattern = [100, 100, 100, 100];
        }
      }
      (window as any).triggerLocalHaptic(pattern);
    }
    
    // Play audio feedback if enabled
    if (useAudio) {
      playAudioFeedback(patternKey);
    }
    
    // Add to pattern history
    const getPatternArray = () => {
      // Define SOS patterns specifically
      const SOS_PATTERN = [200, 200, 200, 200, 200, 600, 600, 200, 600, 200, 600, 600, 200, 200, 200, 200, 200];
      const SOS_COUNTDOWN = [200, 300, 200, 300, 200, 600, 600, 300, 600, 300, 600, 600, 200, 300, 200, 300, 200];
      
      if (patternKey === 'sos_activated') {
        return SOS_PATTERN;
      } else if (patternKey === 'sos_countdown') {
        return SOS_COUNTDOWN;
      } else if (Object.values(SafetyEventType).includes(patternKey as SafetyEventType)) {
        return (window as any).VIBRATION_PATTERNS?.[patternKey] || [];
      } else if (patternKey === 'custom') {
        return customPattern.split(',').map(p => parseInt(p.trim())).filter(p => !isNaN(p));
      } else {
        // Check for saved patterns
        const savedPattern = savedPatterns.find(p => p.id === patternKey);
        if (savedPattern) {
          return savedPattern.pattern.split(',').map(p => parseInt(p.trim())).filter(p => !isNaN(p));
        }
      }
      return [100, 100, 100, 100]; // Default pattern
    };
    
    const getPatternColor = () => {
      if (patternKey.toLowerCase().includes('sos')) return '#ff3b30';
      if (patternKey.toLowerCase().includes('alert')) return '#ff9500';
      if (patternKey.toLowerCase().includes('warning')) return '#ffcc00';
      if (patternKey.toLowerCase().includes('notification')) return '#34c759';
      return '#007aff';
    };
    
    const getPatternName = () => {
      if (patternKey === 'custom') return patternName || 'Custom Pattern';
      if (Object.values(SafetyEventType).includes(patternKey as SafetyEventType)) {
        return PATTERN_DESCRIPTIONS[patternKey]?.name || patternKey;
      }
      const savedPattern = savedPatterns.find(p => p.id === patternKey);
      if (savedPattern) return savedPattern.name;
      return patternKey;
    };
    
    // Create history entry
    const historyEntry: PatternHistoryEntry = {
      id: Date.now().toString(),
      patternKey,
      patternName: getPatternName(),
      pattern: getPatternArray(),
      timestamp: new Date(),
      color: getPatternColor()
    };
    
    // Add to history and keep only most recent 20 entries
    const updatedHistory = [historyEntry, ...patternHistory].slice(0, 20);
    setPatternHistory(updatedHistory);
    
    // Save to local storage
    localStorage.setItem('hapticPatternHistory', JSON.stringify(updatedHistory));
    
    // Show toast notification
    toast({
      title: `Testing: ${getPatternName()}`,
      description: "Haptic feedback triggered" + (useAudio ? " with audio" : ""),
    });
    
    // Reset testing state after the pattern duration
    setTimeout(() => {
      setIsTesting(null);
    }, getAudioDuration(patternKey));
  };
  
  // Play audio feedback for the selected pattern
  const playAudioFeedback = (patternKey: string) => {
    try {
      // Create audio context
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) {
        console.log("Audio Context not supported in this browser");
        return;
      }
      
      const audioContext = new AudioContext();
      
      // Special handling for SOS patterns
      if (patternKey === 'sos_activated' || patternKey === 'sos_countdown') {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.type = 'sine';
        oscillator.frequency.value = 880; // Higher pitch for emergency
        gainNode.gain.value = 0.2; // Slightly higher volume for emergency
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        console.log(`Playing emergency sound for pattern: ${patternKey}`);
        
        // Play an emergency sound (pulsing tone)
        oscillator.start();
        
        // Pulse the volume to simulate SOS pattern
        const now = audioContext.currentTime;
        
        // SOS is ...---... (3 short, 3 long, 3 short)
        // Create volume envelope for SOS
        gainNode.gain.setValueAtTime(0.2, now); // Start at normal volume
        
        // S (3 short)
        gainNode.gain.setValueAtTime(0.2, now); // First dot
        gainNode.gain.setValueAtTime(0, now + 0.2); // Gap
        gainNode.gain.setValueAtTime(0.2, now + 0.3); // Second dot
        gainNode.gain.setValueAtTime(0, now + 0.5); // Gap
        gainNode.gain.setValueAtTime(0.2, now + 0.6); // Third dot
        gainNode.gain.setValueAtTime(0, now + 0.8); // Letter gap
        
        // O (3 long)
        gainNode.gain.setValueAtTime(0.2, now + 1.0); // First dash
        gainNode.gain.setValueAtTime(0, now + 1.5); // Gap
        gainNode.gain.setValueAtTime(0.2, now + 1.6); // Second dash
        gainNode.gain.setValueAtTime(0, now + 2.1); // Gap
        gainNode.gain.setValueAtTime(0.2, now + 2.2); // Third dash
        gainNode.gain.setValueAtTime(0, now + 2.7); // Letter gap
        
        // S (3 short)
        gainNode.gain.setValueAtTime(0.2, now + 2.9); // First dot
        gainNode.gain.setValueAtTime(0, now + 3.1); // Gap
        gainNode.gain.setValueAtTime(0.2, now + 3.2); // Second dot
        gainNode.gain.setValueAtTime(0, now + 3.4); // Gap
        gainNode.gain.setValueAtTime(0.2, now + 3.5); // Third dot
        gainNode.gain.setValueAtTime(0, now + 3.7); // End
        
        // Stop after complete SOS pattern
        setTimeout(() => {
          oscillator.stop();
          // Close audio context
          setTimeout(() => {
            if (audioContext.state !== 'closed') {
              audioContext.close();
            }
          }, 100);
        }, 4000);
      } 
      // Standard audio for other patterns
      else {
        // Create oscillator for tone generation
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        // Configure tone based on pattern type
        if (patternKey.includes('danger') || patternKey.includes('emergency')) {
          oscillator.type = 'triangle';
          oscillator.frequency.value = 660; // Medium pitch for warnings
          console.log("Playing medium pitch sound for pattern: " + patternKey);
        } else {
          oscillator.type = 'sine';
          oscillator.frequency.value = 440; // Lower pitch for info/normal
          console.log("Playing standard pitch sound for pattern: " + patternKey);
        }
        
        // Set volume and duration
        gainNode.gain.value = 0.1; // Lower volume
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        // Play the tone
        oscillator.start();
        
        // Stop after a short duration
        setTimeout(() => {
          oscillator.stop();
          // Close audio context to free resources
          setTimeout(() => {
            if (audioContext.state !== 'closed') {
              audioContext.close();
            }
          }, 100);
        }, 300);
      }
      
    } catch (error) {
      console.error("Error playing audio:", error);
      // Fallback to visual feedback - we're already providing visual feedback
      // by highlighting the button that was clicked
    }
  };
  
  // Handle custom pattern input change
  const handleCustomPatternChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomPattern(e.target.value);
  };
  
  // Test the custom pattern
  const testCustomPattern = () => {
    try {
      const pattern = customPattern.split(',').map(n => parseInt(n.trim()));
      if (pattern.some(isNaN)) {
        throw new Error("Invalid pattern format");
      }
      
      setIsTesting('custom');
      
      // Trigger haptic feedback if available
      if ((window as any).triggerLocalHaptic) {
        (window as any).triggerLocalHaptic(pattern, intensity / 10);
      }
      
      // Play audio feedback if enabled
      if (useAudio) {
        playAudioFeedback('lift_adjustment');
      }
      
      toast({
        title: "Testing Custom Pattern",
        description: `Pattern: [${pattern.join(', ')}]`,
      });
      
      // Reset testing state after a short delay
      const duration = pattern.reduce((sum, val) => sum + val, 0);
      setTimeout(() => {
        setIsTesting(null);
      }, Math.max(1000, duration));
      
    } catch (error) {
      toast({
        title: "Invalid Pattern Format",
        description: "Please use comma-separated numbers (e.g., 100,200,100)",
        variant: "destructive"
      });
    }
  };
  
  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl flex items-center">
            <Zap className="mr-2 h-5 w-5" />
            Haptic Feedback Testing
          </CardTitle>
          <div className="flex items-center space-x-2">
            <Bell className="h-4 w-4 text-muted-foreground" />
            <Switch
              id="use-audio"
              checked={useAudio}
              onCheckedChange={setUseAudio}
            />
            <Label htmlFor="use-audio" className="text-sm">Audio</Label>
          </div>
        </div>
        <CardDescription>
          Test vibration patterns and audio feedback
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        <Tabs defaultValue="safety">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="safety">
              <Shield className="mr-1 h-4 w-4" />
              Safety Patterns
            </TabsTrigger>
            <TabsTrigger value="custom">
              <Sliders className="mr-1 h-4 w-4" />
              Custom Pattern
            </TabsTrigger>
            <TabsTrigger value="saved">
              <Star className="mr-1 h-4 w-4" />
              Saved Patterns
            </TabsTrigger>
            <TabsTrigger value="history">
              <History className="mr-1 h-4 w-4" />
              History
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="safety" className="space-y-4 pt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {Object.entries(PATTERN_DESCRIPTIONS).map(([key, pattern]) => (
                <div key={key} className="flex flex-col space-y-2">
                  <Button
                    variant="outline"
                    className={`justify-start h-auto py-2 ${isTesting === key ? pattern.color + ' text-white' : 
                    disabledPatterns.includes(key) && !key.toLowerCase().includes('sos') ? 'opacity-50' : ''}`}
                    onClick={() => testPattern(key)}
                    disabled={isTesting !== null}
                  >
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-center">
                        <div className={`mr-2 p-1 rounded-full ${pattern.color} text-white`}>
                          {pattern.icon}
                        </div>
                        <div className="text-left">
                          <div className="font-medium">{pattern.name}</div>
                          <div className="text-xs text-muted-foreground">{pattern.description}</div>
                        </div>
                      </div>
                    </div>
                  </Button>
                  <div className="flex justify-between items-center px-1">
                    <div className="flex items-center">
                      {!key.toLowerCase().includes('sos') && (
                        <>
                          <Label htmlFor={`toggle-${key}`} className="text-xs mr-2">Enabled</Label>
                          <Switch
                            id={`toggle-${key}`}
                            checked={!disabledPatterns.includes(key)}
                            onCheckedChange={() => togglePattern(key)}
                            aria-label={`Enable ${pattern.name}`}
                          />
                        </>
                      )}
                      {key.toLowerCase().includes('sos') && (
                        <div className="text-xs text-amber-600 italic">Always enabled for safety</div>
                      )}
                    </div>
                    
                    {!key.toLowerCase().includes('sos') && (
                      <Button 
                        size="sm" 
                        variant="ghost" 
                        className="h-6 px-2"
                        onClick={() => copyPatternToCustom(key as SafetyEventType, pattern.name)}
                        title="Edit this pattern"
                      >
                        Edit
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="custom" className="space-y-4 pt-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="vibration-intensity">Vibration Intensity</Label>
                <Slider
                  id="vibration-intensity"
                  min={1}
                  max={10}
                  step={1}
                  value={[intensity]}
                  onValueChange={(value) => setIntensity(value[0])}
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Gentle</span>
                  <span>Strong</span>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="custom-pattern">Custom Pattern (ms)</Label>
                <div className="flex space-x-2">
                  <input
                    id="custom-pattern"
                    type="text"
                    value={customPattern}
                    onChange={handleCustomPatternChange}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="Enter comma-separated values (e.g., 100,200,100)"
                  />
                  <Button 
                    onClick={testCustomPattern} 
                    disabled={isTesting !== null}
                    type="button">
                    Test
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">
                  Format: vibrate,pause,vibrate,pause (in milliseconds)
                </p>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="pattern-name">Pattern Name</Label>
                <div className="flex space-x-2">
                  <Input
                    id="pattern-name"
                    type="text"
                    value={patternName}
                    onChange={(e) => setPatternName(e.target.value)}
                    placeholder="Enter a name for this pattern"
                  />
                  <Button
                    type="button"
                    onClick={saveCustomPattern}
                    disabled={!patternName.trim() || !customPattern.trim()}
                    className="flex items-center"
                  >
                    <Save className="h-4 w-4 mr-1" />
                    Save
                  </Button>
                </div>
              </div>
              
              <div className="p-3 bg-muted rounded-md">
                <h4 className="text-sm font-medium mb-2">Example Patterns:</h4>
                <div className="grid grid-cols-2 gap-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="justify-start"
                    onClick={() => setCustomPattern("100,100,100,100,100,100")}
                  >
                    <code className="text-xs">100,100,100,100,100,100</code>
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="justify-start"
                    onClick={() => setCustomPattern("300,200,300,200,300")}
                  >
                    <code className="text-xs">300,200,300,200,300</code>
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="justify-start"
                    onClick={() => setCustomPattern("50,50,50,50,400")}
                  >
                    <code className="text-xs">50,50,50,50,400</code>
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="justify-start"
                    onClick={() => setCustomPattern("500")}
                  >
                    <code className="text-xs">500</code>
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="saved" className="space-y-4 pt-4">
            <div className="space-y-4">
              {savedPatterns.length === 0 ? (
                <div className="flex flex-col items-center justify-center p-8 text-center">
                  <Star className="h-12 w-12 text-muted-foreground mb-2" />
                  <h3 className="font-medium mb-1">No Saved Patterns</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Create and save custom patterns to access them easily later
                  </p>
                  <Button 
                    variant="outline" 
                    onClick={() => document.querySelector('[value="custom"]')?.dispatchEvent(new Event('click'))}
                  >
                    Create New Pattern
                  </Button>
                </div>
              ) : (
                <>
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-lg font-medium">Your Saved Patterns</h3>
                  </div>
                  <div className="grid gap-3">
                    {savedPatterns.map((pattern) => (
                      <div 
                        key={pattern.id} 
                        className="p-3 border rounded-md bg-card"
                      >
                        <div className="flex justify-between items-center">
                          <div>
                            <h4 className="text-base font-medium">{pattern.name}</h4>
                            <code className="text-xs text-muted-foreground">{pattern.pattern}</code>
                          </div>
                          <div className="flex gap-2">
                            <Button 
                              size="sm" 
                              variant="outline"
                              type="button"
                              onClick={() => loadSavedPattern(pattern)}
                              className="h-8"
                            >
                              Load
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline"
                              type="button"
                              onClick={() => testSavedPattern(pattern)}
                              disabled={isTesting !== null}
                              className="h-8"
                            >
                              Test
                            </Button>
                            <Button 
                              size="sm" 
                              variant="ghost"
                              type="button"
                              onClick={() => deleteSavedPattern(pattern.id)}
                              className="text-destructive h-8 w-8 p-0"
                            >
                              <Trash className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        <div className="mt-2">
                          <span className="text-xs font-medium">Intensity: </span>
                          <span className="text-xs">{pattern.intensity}/10</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </TabsContent>
          
          <TabsContent value="history" className="space-y-4 pt-4">
            <div className="space-y-4">
              {patternHistory.length === 0 ? (
                <div className="flex flex-col items-center justify-center p-8 text-center">
                  <History className="h-12 w-12 text-muted-foreground mb-2" />
                  <h3 className="font-medium mb-1">No Testing History</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Test patterns to see your history here
                  </p>
                  <Button 
                    variant="outline" 
                    onClick={() => document.querySelector('[value="safety"]')?.dispatchEvent(new Event('click'))}
                  >
                    Test Patterns
                  </Button>
                </div>
              ) : (
                <>
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-lg font-medium">Recent Testing History</h3>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setPatternHistory([]);
                        localStorage.removeItem('hapticPatternHistory');
                        toast({
                          title: "History Cleared",
                          description: "Pattern testing history has been cleared"
                        });
                      }}
                    >
                      <Trash className="h-4 w-4 mr-1" />
                      Clear History
                    </Button>
                  </div>
                  <div className="grid gap-3">
                    {patternHistory.map((entry) => (
                      <div 
                        key={entry.id} 
                        className="p-3 border rounded-md bg-card"
                      >
                        <div className="flex justify-between items-center">
                          <div className="flex items-center">
                            <div 
                              className="h-8 w-8 rounded-full flex items-center justify-center mr-3"
                              style={{ backgroundColor: `${entry.color}20`, color: entry.color }}
                            >
                              <History className="h-4 w-4" />
                            </div>
                            <div>
                              <h4 className="text-base font-medium">{entry.patternName}</h4>
                              <div className="text-xs text-muted-foreground">
                                {entry.timestamp.toLocaleString()}
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button 
                              size="sm" 
                              variant="outline"
                              type="button"
                              onClick={() => testPattern(entry.patternKey)}
                              disabled={isTesting !== null}
                              className="h-8"
                            >
                              Test Again
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline"
                              type="button"
                              onClick={() => visualizePattern(entry.patternKey)}
                              className="h-8"
                            >
                              Visualize
                            </Button>
                          </div>
                        </div>
                        <div className="mt-3 w-full h-10">
                          <PatternVisualizer 
                            pattern={entry.pattern} 
                            color={entry.color}
                            height={36}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
      
      {showPatternVisualization && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-card p-4 rounded-lg shadow-lg max-w-md w-full">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium">{currentVisualizedName}</h3>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setShowPatternVisualization(false)}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Visual representation of the haptic pattern
            </p>
            <div className="w-full h-36 mb-4">
              <PatternVisualizer 
                pattern={currentVisualizedPattern} 
                color="#007aff" 
                height={144}
              />
            </div>
            <div className="bg-muted/30 p-3 rounded-md mb-4">
              <p className="text-xs mb-1 font-medium">Pattern Values:</p>
              <code className="text-xs">{currentVisualizedPattern.join(', ')}</code>
              <p className="text-xs mt-2 text-muted-foreground">
                Values represent milliseconds of vibration (odd indices) and pause (even indices)
              </p>
            </div>
            <div className="flex justify-end space-x-2">
              <Button
                type="button"
                variant="secondary"
                onClick={() => {
                  navigator.clipboard.writeText(currentVisualizedPattern.join(', '));
                  toast({
                    title: "Pattern Copied",
                    description: "The pattern values have been copied to clipboard"
                  });
                }}
              >
                <Share2 className="h-4 w-4 mr-2" />
                Copy Pattern
              </Button>
              <Button
                type="button"
                onClick={() => setShowPatternVisualization(false)}
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
      
      <CardFooter className="flex justify-between border-t pt-4">
        <div className="text-xs text-muted-foreground">
          {isTesting ? (
            <span className="flex items-center">
              <span className="relative flex h-2 w-2 mr-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Testing pattern...
            </span>
          ) : (
            "Use this panel to test haptic feedback patterns"
          )}
        </div>
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => {
            setUseAudio(true);
            setIntensity(5);
            setCustomPattern("100,200,100");
          }}
        >
          Reset
        </Button>
      </CardFooter>
    </Card>
  );
};

export default HapticTestingPanel;