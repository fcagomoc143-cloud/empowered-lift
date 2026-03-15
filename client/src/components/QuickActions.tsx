import { FC, useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Heart, 
  Footprints, 
  Thermometer, 
  Droplets,
  ArrowUpDown,
  Dumbbell,
  BatteryCharging,
  Zap,
  Moon,
  AlertTriangle,
  Shield
} from "lucide-react";
import { motion } from "framer-motion";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";

interface QuickActionButtonProps {
  icon: React.ReactNode;
  label: string;
  color: string;
  onClick: () => void;
}

const QuickActionButton: FC<QuickActionButtonProps> = ({ 
  icon, 
  label, 
  color,
  onClick 
}) => {
  // Special treatment for Boogeyman button
  const isBoogeyman = label === "Report Boogeyman";
  const [showBurst, setShowBurst] = useState(true);
  
  // Effect to periodically show/hide the name burst
  useEffect(() => {
    if (isBoogeyman) {
      const interval = setInterval(() => {
        setShowBurst(prev => !prev);
      }, 5000); // Toggle every 5 seconds
      
      return () => clearInterval(interval);
    }
  }, [isBoogeyman]);
  
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <motion.button
            className={`relative flex items-center justify-center w-12 h-12 rounded-full ${color} shadow-md
              ${isBoogeyman ? 'animate-pulse z-10 scale-110' : ''}
            `}
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.05 }}
            onClick={onClick}
          >
            {isBoogeyman && (
              <>
                <span className="absolute inset-0 rounded-full bg-purple-600 opacity-30 blur-md animate-ping"></span>
                {showBurst && (
                  <motion.span 
                    initial={{ opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 3 }}
                    className="absolute top-12 inset-x-0 mx-auto w-fit bg-purple-800 text-white text-[9px] px-1.5 py-0.5 rounded-full whitespace-nowrap font-medium shadow-sm"
                  >
                    Boogeyman
                  </motion.span>
                )}
              </>
            )}
            <div className="text-white relative">
              {icon}
            </div>
            {!isBoogeyman && (
              <span className="absolute top-12 inset-x-0 mx-auto w-fit text-[9px] text-gray-600 font-medium mt-1 whitespace-nowrap">
                {label.length > 10 ? label.split(' ')[0] : label}
              </span>
            )}
          </motion.button>
        </TooltipTrigger>
        <TooltipContent>
          <p>{label}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

const QuickActions: FC = () => {
  const { toast } = useToast();
  const [isRecording, setIsRecording] = useState(false);
  
  const handleQuickAction = (action: string) => {
    // Handle navigation actions
    if (action === "boogeyman") {
      window.location.href = "/boogeyman";
      return;
    }
    
    if (action === "safety") {
      window.location.href = "/girls-up";
      return;
    }
    
    // Health monitoring actions
    if (action === "heart_rate" && isRecording) {
      setIsRecording(false);
      toast({
        title: "Heart Rate Recorded",
        description: "Your heart rate measurement has been saved.",
      });
    } else if (action === "heart_rate") {
      setIsRecording(true);
      toast({
        title: "Recording Heart Rate",
        description: "Please remain still while measuring...",
      });
      
      // Simulate a heart rate measurement
      setTimeout(() => {
        setIsRecording(false);
        toast({
          title: "Heart Rate Recorded",
          description: "72 BPM - Normal heart rate detected.",
        });
      }, 3000);
    } else {
      toast({
        title: `${action.replace("_", " ").replace(/\b\w/g, c => c.toUpperCase())} Recorded`,
        description: "Your health data has been saved successfully.",
      });
    }
  };
  
  const quickActions = [
    { 
      icon: (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2Z" fill="currentColor" fillOpacity="0.2"/>
          <path d="M15 9C15 7.34 13.66 6 12 6C10.34 6 9 7.34 9 9C9 10.66 10.34 12 12 12C13.66 12 15 10.66 15 9Z" fill="currentColor"/>
          <path d="M9 15C7.8 15 7 15.9 7 17H17C17 15.9 16.2 15 15 15H9Z" fill="currentColor"/>
          <path d="M17 17H7M9 15H15C16.2 15 17 15.9 17 17M9 15C7.8 15 7 15.9 7 17M15 9C15 10.66 13.66 12 12 12C10.34 12 9 10.66 9 9C9 7.34 10.34 6 12 6C13.66 6 15 7.34 15 9Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M6 9L4 7M18 9L20 7M12 16V17M15 18L16 19M9 18L8 19" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M8 13C7.33 13 6.67 12.67 6 12C5.33 11.33 5 10.67 5 10" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M16 13C16.67 13 17.33 12.67 18 12C18.67 11.33 19 10.67 19 10" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ), 
      label: "Report Boogeyman", 
      color: "bg-purple-900 shadow-[0_0_15px_rgba(147,51,234,0.7)] hover:shadow-[0_0_20px_rgba(147,51,234,0.9)] transition-shadow",
      action: "boogeyman" 
    },
    { 
      icon: <Shield className="h-5 w-5" />, 
      label: "Safety Alert", 
      color: "bg-red-600",
      action: "safety" 
    },
    { 
      icon: <Heart className="h-5 w-5" />, 
      label: "Record Heart Rate", 
      color: "bg-red-500",
      action: "heart_rate" 
    },
    { 
      icon: <Footprints className="h-5 w-5" />, 
      label: "Log Steps", 
      color: "bg-green-500",
      action: "steps" 
    },
    { 
      icon: <Thermometer className="h-5 w-5" />, 
      label: "Check Temperature", 
      color: "bg-orange-500",
      action: "temperature" 
    },
    { 
      icon: <Droplets className="h-5 w-5" />, 
      label: "Record Moisture", 
      color: "bg-blue-500",
      action: "moisture" 
    },
    { 
      icon: <ArrowUpDown className="h-5 w-5" />, 
      label: "Log Breast Sway", 
      color: "bg-purple-500",
      action: "breast_sway" 
    },
    { 
      icon: <Dumbbell className="h-5 w-5" />, 
      label: "Log Workout", 
      color: "bg-indigo-500",
      action: "workout" 
    },
    { 
      icon: <BatteryCharging className="h-5 w-5" />, 
      label: "Check Battery", 
      color: "bg-yellow-500",
      action: "battery" 
    },
    { 
      icon: <Zap className="h-5 w-5" />, 
      label: "Optimize Settings", 
      color: "bg-cyan-500",
      action: "optimize" 
    },
    { 
      icon: <Moon className="h-5 w-5" />, 
      label: "Start Sleep Track", 
      color: "bg-slate-500",
      action: "sleep" 
    },
  ];

  return (
    <Card className="mb-4">
      <CardContent className="pt-6">
        <h2 className="font-heading text-xl mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-4 justify-between">
          {quickActions.map((action, index) => (
            <QuickActionButton
              key={index}
              icon={action.icon}
              label={action.label}
              color={action.color}
              onClick={() => handleQuickAction(action.action)}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default QuickActions;