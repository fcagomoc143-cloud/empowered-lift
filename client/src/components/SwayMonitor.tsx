import React, { FC } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Generate breast sway data for development
const generateSwayData = () => {
  const now = new Date();
  
  // Breast Sway states: 0-Exaggerated, 1-Normal, 2-Active
  // Random weighted selection for demo - most commonly Normal
  const swayOptions = [0, 1, 1, 1, 2, 2];
  const currentSwayLevel = swayOptions[Math.floor(Math.random() * swayOptions.length)];
  
  // Generate hourly data for the day
  const hourlyData = Array(24).fill(0).map((_, hour) => {
    let swayLevel;
    
    // Morning (awakening) - more likely to be exaggerated as user adjusts
    if (hour >= 6 && hour < 8) {
      swayLevel = [0, 0, 1][Math.floor(Math.random() * 3)];
    }
    // Active periods - more likely to be active
    else if ((hour >= 8 && hour < 10) || (hour >= 12 && hour < 14) || (hour >= 17 && hour < 19)) {
      swayLevel = [1, 2, 2][Math.floor(Math.random() * 3)];
    }
    // Default to normal with occasional variations
    else {
      swayLevel = [0, 1, 1, 1, 2][Math.floor(Math.random() * 5)];
    }
    
    return {
      hour: `${hour}:00`,
      swayLevel,
      swayState: swayLevel === 0 ? 'Exaggerated' : swayLevel === 1 ? 'Normal' : 'Active',
      liftAdjustment: swayLevel === 0 ? '+15%' : swayLevel === 1 ? '0%' : '-10%',
      timeOfDay: hour < 12 ? 'Morning' : hour < 18 ? 'Afternoon' : 'Evening'
    };
  });
  
  // Calculate metrics
  const swayDistribution = {
    exaggerated: hourlyData.filter(h => h.swayLevel === 0).length,
    normal: hourlyData.filter(h => h.swayLevel === 1).length,
    active: hourlyData.filter(h => h.swayLevel === 2).length
  };
  
  // Get current sway state information
  const getSwayInfo = (level: number) => {
    if (level === 0) {
      return { 
        state: 'Exaggerated', 
        color: 'bg-amber-100 text-amber-800 border-amber-200',
        description: 'Increased support recommended',
        liftAdjustment: '+15%'
      };
    }
    if (level === 1) {
      return { 
        state: 'Normal', 
        color: 'bg-green-100 text-green-800 border-green-200',
        description: 'Standard support optimal',
        liftAdjustment: '0%'  
      };
    }
    return { 
      state: 'Active', 
      color: 'bg-blue-100 text-blue-800 border-blue-200',
      description: 'Reduced support may be more comfortable',
      liftAdjustment: '-10%'
    };
  };
  
  const currentState = getSwayInfo(currentSwayLevel);
  
  return {
    currentSwayLevel,
    currentState,
    hourlyData,
    swayDistribution
  };
};

interface SwayMonitorProps {
  className?: string;
}

const SwayMonitor: FC<SwayMonitorProps> = ({ className }) => {
  const { currentSwayLevel, currentState, hourlyData, swayDistribution } = generateSwayData();
  
  return (
    <div className={className}>
      <Card>
        <CardHeader>
          <CardTitle className="flex justify-between items-center">
            <span>Breast Sway Level</span>
            <Badge className={`${currentState.color}`}>
              {currentState.state}
            </Badge>
          </CardTitle>
          <CardDescription>Breast sway pattern with lift support recommendations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1">
              <div className="text-center mb-6">
                <div className="font-medium text-lg">{currentState.description}</div>
                <div className="text-sm text-muted-foreground mt-1">
                  Recommended lift adjustment: <span className="font-medium">{currentState.liftAdjustment}</span>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-2 mt-4">
                <div className="bg-amber-50 rounded-lg p-3 text-center border border-amber-100">
                  <div className="text-sm text-amber-700">Exaggerated Breast Sway</div>
                  <div className="text-xl font-semibold text-amber-800">{swayDistribution.exaggerated}h</div>
                </div>
                <div className="bg-green-50 rounded-lg p-3 text-center border border-green-100">
                  <div className="text-sm text-green-700">Normal Breast Sway</div>
                  <div className="text-xl font-semibold text-green-800">{swayDistribution.normal}h</div>
                </div>
                <div className="bg-blue-50 rounded-lg p-3 text-center border border-blue-100">
                  <div className="text-sm text-blue-700">Active Breast Sway</div>
                  <div className="text-xl font-semibold text-blue-800">{swayDistribution.active}h</div>
                </div>
              </div>
              
              <div className="mt-4 p-3 bg-purple-50 rounded-lg border border-purple-100">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-purple-800">Provocative Sway KPI</h4>
                    <p className="text-xs text-purple-700 mt-1">Centered lift for natural motion</p>
                  </div>
                  <div className="flex gap-2 items-center">
                    <span className="text-xs bg-purple-200 text-purple-800 px-2 py-1 rounded-full">Enabled</span>
                    <span className="text-sm font-medium text-purple-800">60%</span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Lift centered on each side to allow breasts to sway more easily to the outside and back to center during natural movement
                </p>
              </div>
            </div>
            
            <div className="flex-1">
              <h3 className="text-sm font-medium mb-2 text-muted-foreground">Recent Breast Sway Pattern</h3>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {hourlyData.slice(-6).reverse().map((hour, idx) => (
                  <div key={idx} className="flex items-center justify-between bg-muted/40 rounded-lg p-2">
                    <span className="text-sm">{hour.hour}</span>
                    <Badge className={
                      hour.swayLevel === 0 ? 'bg-amber-100 text-amber-800 border-amber-200' :
                      hour.swayLevel === 1 ? 'bg-green-100 text-green-800 border-green-200' :
                      'bg-blue-100 text-blue-800 border-blue-200'
                    }>
                      {hour.swayState}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SwayMonitor;