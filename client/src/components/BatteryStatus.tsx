import { FC } from "react";
import { useBatteryStatus } from "@/hooks/useBatteryStatus";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const BatteryStatus: FC = () => {
  const { status } = useBatteryStatus();
  
  // Define battery color based on level
  let batteryColor = '#4caf50'; // success color
  if (status.level <= 20) {
    batteryColor = '#f44336'; // destructive color
  } else if (status.level <= 50) {
    batteryColor = '#ff9800'; // warning color
  }

  return (
    <div className="flex items-center">
      <div className="mr-2 text-sm" style={{ color: 'hsl(0, 0%, 46%)' }}>Battery</div>
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger>
            <div className="relative h-6 w-12 rounded-full flex items-center p-1" style={{ backgroundColor: 'hsl(0, 0%, 94%)' }}>
              <div 
                className="h-4 rounded-full transition-all duration-500" 
                style={{ 
                  width: `${status.level}%`,
                  backgroundColor: batteryColor
                }}
              />
              <span className="absolute inset-0 text-xs flex items-center justify-center font-semibold text-white">
                {Math.round(status.level)}%
              </span>
            </div>
          </TooltipTrigger>
          <TooltipContent>
            <p>{status.isCharging ? 'Charging' : 'Battery'}: {Math.round(status.level)}%</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  );
};

export default BatteryStatus;
