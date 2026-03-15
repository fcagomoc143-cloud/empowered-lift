import React, { FC } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

// Generate sample shoulder effort data
const generateShoulderEffortData = () => {
  // Effort levels: 0-Heavy, 1-Average, 2-Minimal, 3-Slight to None
  const effortLevels = [
    'Heavy Lifting Effort',
    'Average Paired to Activity',
    'Minimal Paired to Activity',
    'Slight to None Paired to Activity'
  ];
  
  // Current level - randomly selected for demo
  const currentLevel = Math.floor(Math.random() * 4);
  
  // Generate effort value based on level
  let effortValue;
  switch(currentLevel) {
    case 0: // Heavy
      effortValue = 75 + Math.floor(Math.random() * 20); // 75-95%
      break;
    case 1: // Average
      effortValue = 45 + Math.floor(Math.random() * 15); // 45-60%
      break;
    case 2: // Minimal
      effortValue = 20 + Math.floor(Math.random() * 15); // 20-35%
      break;
    case 3: // Slight to None
      effortValue = 5 + Math.floor(Math.random() * 10); // 5-15%
      break;
    default:
      effortValue = 50;
  }
  
  // Sample historical data for today
  const hourlyData = [];
  for (let i = 0; i < 24; i++) {
    let level;
    
    // Generate realistic patterns throughout the day
    if (i >= 0 && i < 6) {
      // Sleep - Slight to None
      level = 3;
    } else if (i >= 6 && i < 8) {
      // Morning routine - Average
      level = 1;
    } else if (i >= 8 && i < 10) {
      // Morning exercise - Heavy
      level = 0;
    } else if (i >= 10 && i < 16) {
      // Working - Average/Minimal
      level = i % 2 === 0 ? 1 : 2;
    } else if (i >= 16 && i < 18) {
      // Evening workout - Heavy
      level = 0;
    } else if (i >= 18 && i < 21) {
      // Evening activities - Average/Minimal
      level = i % 2 === 0 ? 1 : 2;
    } else {
      // Evening relaxation - Slight to None
      level = 3;
    }
    
    // Generate effort value based on the level
    let value;
    switch(level) {
      case 0: value = 75 + Math.floor(Math.random() * 20); break;
      case 1: value = 45 + Math.floor(Math.random() * 15); break;
      case 2: value = 20 + Math.floor(Math.random() * 15); break;
      case 3: value = 5 + Math.floor(Math.random() * 10); break;
      default: value = 50;
    }
    
    hourlyData.push({
      hour: i,
      time: `${i}:00`,
      level,
      levelName: effortLevels[level],
      value
    });
  }
  
  // Get distribution of levels
  const levelDistribution = {
    heavy: hourlyData.filter(d => d.level === 0).length,
    average: hourlyData.filter(d => d.level === 1).length,
    minimal: hourlyData.filter(d => d.level === 2).length,
    slightToNone: hourlyData.filter(d => d.level === 3).length
  };
  
  return {
    currentLevel,
    currentLevelName: effortLevels[currentLevel],
    effortValue,
    hourlyData,
    levelDistribution,
    effortLevels
  };
};

// Config for level colors and descriptions
const levelConfig = {
  'Heavy Lifting Effort': {
    color: 'bg-red-100 text-red-800 border-red-200',
    description: 'High shoulder strain during intense activity. Shoulders may be doing much of the work supporting the breasts.',
    valueRange: '75-95%',
    activityExamples: 'Weight lifting, high-impact exercise'
  },
  'Average Paired to Activity': {
    color: 'bg-amber-100 text-amber-800 border-amber-200',
    description: 'Moderate strain appropriate for current activity',
    valueRange: '45-60%',
    activityExamples: 'Daily movement, walking, light exercise'
  },
  'Minimal Paired to Activity': {
    color: 'bg-green-100 text-green-800 border-green-200',
    description: 'Low strain optimized for comfort',
    valueRange: '20-35%',
    activityExamples: 'Office work, seated activities'
  },
  'Slight to None Paired to Activity': {
    color: 'bg-blue-100 text-blue-800 border-blue-200',
    description: 'Negligible shoulder strain',
    valueRange: '5-15%',
    activityExamples: 'Relaxation, sleeping'
  }
};

interface ShoulderEffortMonitorProps {
  className?: string;
}

const ShoulderEffortMonitor: FC<ShoulderEffortMonitorProps> = ({ className }) => {
  const { 
    currentLevel, 
    currentLevelName, 
    effortValue, 
    hourlyData, 
    levelDistribution 
  } = generateShoulderEffortData();
  
  const config = levelConfig[currentLevelName];
  
  return (
    <div className={className}>
      <Card>
        <CardHeader>
          <CardTitle className="flex justify-between items-center">
            <span>Over Shoulder Strap</span>
            <Badge className={config.color}>
              {currentLevelName}
            </Badge>
          </CardTitle>
          <CardDescription>Over shoulder strap effort level during activities</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1">
              <div className="text-center mb-4">
                <div className="text-4xl font-bold text-primary-dark">{effortValue}%</div>
                <div className="text-sm text-muted-foreground mt-1">{config.description}</div>
              </div>
              
              <Progress value={effortValue} className="h-3 mb-2" />
              <div className="flex justify-between text-xs text-muted-foreground mb-6">
                <span>0%</span>
                <span>50%</span>
                <span>100%</span>
              </div>
              
              <div className="bg-muted rounded-lg p-4 text-center">
                <div className="text-sm text-muted-foreground">Typical Activities</div>
                <div className="text-base font-medium mt-1">{config.activityExamples}</div>
              </div>
            </div>
            
            <div className="flex-1">
              <h3 className="text-sm font-medium mb-2 text-muted-foreground">Today's Distribution</h3>
              <div className="space-y-2">
                <div className="bg-red-50 border border-red-100 rounded-lg p-2 flex justify-between items-center">
                  <span className="text-red-800 text-sm">Heavy Lifting</span>
                  <div className="flex items-center">
                    <span className="text-sm text-red-800 font-medium">{levelDistribution.heavy}h</span>
                    <div className="w-16 h-2 ml-2 bg-red-100 rounded-full">
                      <div className="h-full bg-red-600 rounded-full" style={{ width: `${(levelDistribution.heavy/24)*100}%` }}></div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-amber-50 border border-amber-100 rounded-lg p-2 flex justify-between items-center">
                  <span className="text-amber-800 text-sm">Average</span>
                  <div className="flex items-center">
                    <span className="text-sm text-amber-800 font-medium">{levelDistribution.average}h</span>
                    <div className="w-16 h-2 ml-2 bg-amber-100 rounded-full">
                      <div className="h-full bg-amber-600 rounded-full" style={{ width: `${(levelDistribution.average/24)*100}%` }}></div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-green-50 border border-green-100 rounded-lg p-2 flex justify-between items-center">
                  <span className="text-green-800 text-sm">Minimal</span>
                  <div className="flex items-center">
                    <span className="text-sm text-green-800 font-medium">{levelDistribution.minimal}h</span>
                    <div className="w-16 h-2 ml-2 bg-green-100 rounded-full">
                      <div className="h-full bg-green-600 rounded-full" style={{ width: `${(levelDistribution.minimal/24)*100}%` }}></div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-blue-50 border border-blue-100 rounded-lg p-2 flex justify-between items-center">
                  <span className="text-blue-800 text-sm">Slight to None</span>
                  <div className="flex items-center">
                    <span className="text-sm text-blue-800 font-medium">{levelDistribution.slightToNone}h</span>
                    <div className="w-16 h-2 ml-2 bg-blue-100 rounded-full">
                      <div className="h-full bg-blue-600 rounded-full" style={{ width: `${(levelDistribution.slightToNone/24)*100}%` }}></div>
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

export default ShoulderEffortMonitor;