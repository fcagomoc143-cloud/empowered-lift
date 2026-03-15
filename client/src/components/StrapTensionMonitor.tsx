import React, { FC } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

// Generate sample strap tension data
const generateStrapTensionData = () => {
  // Strap modes: 0-Relaxed, 1-Active, 2-Maximum, 3-Dance
  const modes = ['Relaxed', 'Active', 'Maximum', 'Dance'];
  
  // Current mode - randomly selected for demo
  const currentMode = Math.floor(Math.random() * 4);
  
  // Generate tension value based on mode
  let tension;
  switch(currentMode) {
    case 0: // Relaxed
      tension = 15 + Math.floor(Math.random() * 10); // 15-25%
      break;
    case 1: // Active
      tension = 40 + Math.floor(Math.random() * 15); // 40-55%
      break;
    case 2: // Maximum
      tension = 70 + Math.floor(Math.random() * 20); // 70-90%
      break;
    case 3: // Dance
      tension = 50 + Math.floor(Math.random() * 15); // 50-65%
      break;
    default:
      tension = 25;
  }
  
  // Sample historical data for today
  const hourlyData = [];
  for (let i = 0; i < 24; i++) {
    let mode;
    
    // Generate realistic patterns throughout the day
    if (i >= 0 && i < 6) {
      // Night time - Relaxed
      mode = 0;
    } else if (i >= 6 && i < 8) {
      // Morning routine - Active
      mode = 1;
    } else if (i >= 8 && i < 9) {
      // Morning exercise - Maximum
      mode = 2;
    } else if (i >= 9 && i < 17) {
      // Daytime - Active with occasional Dance for exercise
      mode = i === 12 || i === 15 ? 3 : 1;
    } else if (i >= 17 && i < 19) {
      // Evening workout - Maximum
      mode = 2;
    } else if (i >= 19 && i < 21) {
      // Evening dance/yoga - Dance
      mode = 3;
    } else {
      // Evening relaxation - Relaxed
      mode = 0;
    }
    
    // Generate tension value based on the mode
    let tensionValue;
    switch(mode) {
      case 0: tensionValue = 15 + Math.floor(Math.random() * 10); break;
      case 1: tensionValue = 40 + Math.floor(Math.random() * 15); break;
      case 2: tensionValue = 70 + Math.floor(Math.random() * 20); break;
      case 3: tensionValue = 50 + Math.floor(Math.random() * 15); break;
      default: tensionValue = 25;
    }
    
    hourlyData.push({
      hour: i,
      time: `${i}:00`,
      mode,
      modeName: modes[mode],
      tension: tensionValue
    });
  }
  
  // Get distribution of modes
  const modeDistribution = {
    relaxed: hourlyData.filter(d => d.mode === 0).length,
    active: hourlyData.filter(d => d.mode === 1).length,
    maximum: hourlyData.filter(d => d.mode === 2).length,
    dance: hourlyData.filter(d => d.mode === 3).length
  };
  
  return {
    currentMode,
    currentModeName: modes[currentMode],
    tension,
    hourlyData,
    modeDistribution,
    modes
  };
};

// Config for mode colors and descriptions
const modeConfig = {
  'Relaxed': {
    color: 'bg-blue-100 text-blue-800 border-blue-200',
    description: 'Low tension for comfort during rest',
    tensionRange: '15-25%'
  },
  'Active': {
    color: 'bg-green-100 text-green-800 border-green-200',
    description: 'Medium tension for daily activities',
    tensionRange: '40-55%'
  },
  'Maximum': {
    color: 'bg-amber-100 text-amber-800 border-amber-200',
    description: 'High tension for intense workouts',
    tensionRange: '70-90%'
  },
  'Dance': {
    color: 'bg-purple-100 text-purple-800 border-purple-200',
    description: 'Dynamic tension for flexible movement',
    tensionRange: '50-65%'
  }
};

interface StrapTensionMonitorProps {
  className?: string;
}

const StrapTensionMonitor: FC<StrapTensionMonitorProps> = ({ className }) => {
  const { 
    currentMode, 
    currentModeName, 
    tension, 
    hourlyData, 
    modeDistribution 
  } = generateStrapTensionData();
  
  const config = modeConfig[currentModeName];
  
  return (
    <div className={className}>
      <Card>
        <CardHeader>
          <CardTitle className="flex justify-between items-center">
            <span>Under Breast Body Strap</span>
            <Badge className={config.color}>
              {currentModeName}
            </Badge>
          </CardTitle>
          <CardDescription>Under breast body strap tension level and mode</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1">
              <div className="text-center mb-4">
                <div className="text-4xl font-bold text-primary-dark">{tension}%</div>
                <div className="text-sm text-muted-foreground mt-1">{config.description}</div>
              </div>
              
              <Progress value={tension} className="h-3 mb-2" />
              <div className="flex justify-between text-xs text-muted-foreground mb-6">
                <span>0%</span>
                <span>50%</span>
                <span>100%</span>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="bg-muted rounded-lg p-4 text-center">
                  <div className="text-sm text-muted-foreground">Recommended Range</div>
                  <div className="text-lg font-semibold">{config.tensionRange}</div>
                </div>
                <div className="bg-muted rounded-lg p-4 text-center">
                  <div className="text-sm text-muted-foreground">Current Setting</div>
                  <div className="text-lg font-semibold">{currentModeName}</div>
                </div>
              </div>
            </div>
            
            <div className="flex-1">
              <h3 className="text-sm font-medium mb-2 text-muted-foreground">Mode Distribution Today</h3>
              <div className="space-y-2">
                <div className="bg-blue-50 border border-blue-100 rounded-lg p-2 flex justify-between items-center">
                  <span className="text-blue-800 text-sm">Relaxed</span>
                  <div className="flex items-center">
                    <span className="text-sm text-blue-800 font-medium">{modeDistribution.relaxed}h</span>
                    <div className="w-16 h-2 ml-2 bg-blue-100 rounded-full">
                      <div className="h-full bg-blue-600 rounded-full" style={{ width: `${(modeDistribution.relaxed/24)*100}%` }}></div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-green-50 border border-green-100 rounded-lg p-2 flex justify-between items-center">
                  <span className="text-green-800 text-sm">Active</span>
                  <div className="flex items-center">
                    <span className="text-sm text-green-800 font-medium">{modeDistribution.active}h</span>
                    <div className="w-16 h-2 ml-2 bg-green-100 rounded-full">
                      <div className="h-full bg-green-600 rounded-full" style={{ width: `${(modeDistribution.active/24)*100}%` }}></div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-amber-50 border border-amber-100 rounded-lg p-2 flex justify-between items-center">
                  <span className="text-amber-800 text-sm">Maximum</span>
                  <div className="flex items-center">
                    <span className="text-sm text-amber-800 font-medium">{modeDistribution.maximum}h</span>
                    <div className="w-16 h-2 ml-2 bg-amber-100 rounded-full">
                      <div className="h-full bg-amber-600 rounded-full" style={{ width: `${(modeDistribution.maximum/24)*100}%` }}></div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-purple-50 border border-purple-100 rounded-lg p-2 flex justify-between items-center">
                  <span className="text-purple-800 text-sm">Dance</span>
                  <div className="flex items-center">
                    <span className="text-sm text-purple-800 font-medium">{modeDistribution.dance}h</span>
                    <div className="w-16 h-2 ml-2 bg-purple-100 rounded-full">
                      <div className="h-full bg-purple-600 rounded-full" style={{ width: `${(modeDistribution.dance/24)*100}%` }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default StrapTensionMonitor;