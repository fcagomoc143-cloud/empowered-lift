import React, { FC } from 'react';
import PatternVisualizer from './PatternVisualizer';
import { Badge } from '@/components/ui/badge';

interface HapticPatternVisualizerProps {
  patternName: string;
  patternKey?: string;
  patternValues: number[];
  onClose?: () => void;
}

/**
 * Component to visualize haptic vibration patterns
 */
const HapticPatternVisualizer: FC<HapticPatternVisualizerProps> = ({
  patternName,
  patternKey,
  patternValues,
  onClose
}) => {
  // Calculate some pattern statistics
  const totalDuration = patternValues.reduce((sum, val) => sum + val, 0);
  const vibrationCount = Math.ceil(patternValues.length / 2);
  const pauseCount = Math.floor(patternValues.length / 2);
  
  // Calculate vibration time vs pause time
  let vibrationTime = 0;
  let pauseTime = 0;
  
  for (let i = 0; i < patternValues.length; i++) {
    if (i % 2 === 0) {
      vibrationTime += patternValues[i];
    } else {
      pauseTime += patternValues[i];
    }
  }
  
  const vibrationPercentage = Math.round((vibrationTime / totalDuration) * 100);
  const pausePercentage = 100 - vibrationPercentage;
  
  return (
    <div className="space-y-4">
      <div className="flex flex-col space-y-1">
        <h3 className="text-lg font-medium">{patternName}</h3>
        {patternKey && (
          <div className="text-sm text-muted-foreground">
            Pattern Key: <code>{patternKey}</code>
          </div>
        )}
      </div>

      <div className="w-full h-32 bg-muted/20 rounded-md p-3">
        <PatternVisualizer 
          pattern={patternValues} 
          color="#007aff"
          height={104}
        />
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-muted/20 p-3 rounded-md">
          <h4 className="text-sm font-medium mb-2">Pattern Details</h4>
          <dl className="grid grid-cols-2 gap-1 text-sm">
            <dt className="text-muted-foreground">Total Duration:</dt>
            <dd>{totalDuration}ms</dd>
            <dt className="text-muted-foreground">Vibration Cycles:</dt>
            <dd>{vibrationCount}</dd>
            <dt className="text-muted-foreground">Pause Cycles:</dt>
            <dd>{pauseCount}</dd>
          </dl>
        </div>
        
        <div className="bg-muted/20 p-3 rounded-md">
          <h4 className="text-sm font-medium mb-2">Time Distribution</h4>
          <div className="flex items-center gap-2 mb-2">
            <div className="h-3 flex-1 bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full bg-blue-500" 
                style={{ width: `${vibrationPercentage}%` }}
              />
            </div>
          </div>
          <div className="flex justify-between text-xs">
            <div>
              <Badge variant="outline" className="bg-blue-500/10">
                Vibration: {vibrationTime}ms ({vibrationPercentage}%)
              </Badge>
            </div>
            <div>
              <Badge variant="outline" className="bg-gray-500/10">
                Pause: {pauseTime}ms ({pausePercentage}%)
              </Badge>
            </div>
          </div>
        </div>
      </div>
      
      <div className="bg-muted/20 p-3 rounded-md">
        <h4 className="text-sm font-medium mb-2">Pattern Structure</h4>
        <div className="flex flex-wrap gap-2">
          {patternValues.map((value, index) => (
            <Badge 
              key={index}
              variant="outline" 
              className={index % 2 === 0 ? "bg-blue-500/10" : "bg-gray-500/10"}
            >
              {index % 2 === 0 ? "Vibrate" : "Pause"}: {value}ms
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HapticPatternVisualizer;