import React, { FC, useEffect, useRef } from 'react';

interface PatternVisualizerProps {
  pattern: number[];
  color?: string;
  height?: number;
}

/**
 * A simple component to visualize haptic vibration patterns
 */
const PatternVisualizer: FC<PatternVisualizerProps> = ({ 
  pattern, 
  color = '#007aff', 
  height = 60 
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Draw the pattern visualization on the canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || pattern.length === 0) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Clear the canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Calculate total pattern duration
    const totalDuration = pattern.reduce((a, b) => a + b, 0);
    const pixelsPerMs = canvas.width / totalDuration;
    
    // Set up styles
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.strokeStyle = color;
    
    let x = 0;
    let isVibration = true; // First value is vibration duration, second is pause
    
    for (let i = 0; i < pattern.length; i++) {
      const width = pattern[i] * pixelsPerMs;
      
      if (isVibration) {
        // Draw vibration segment (actual vibration)
        const centerY = canvas.height / 2;
        const amplitude = canvas.height * 0.35; // 35% of height
        
        // Draw a sine wave for vibration
        ctx.beginPath();
        const frequency = Math.min(10, width / 20); // Adjust frequency based on width
        const step = 1; // Smaller step for smoother curve
        
        for (let j = 0; j <= width; j += step) {
          const y = centerY + Math.sin(j * (frequency / width) * Math.PI * 2) * amplitude;
          
          if (j === 0) {
            ctx.moveTo(x + j, y);
          } else {
            ctx.lineTo(x + j, y);
          }
        }
        
        ctx.stroke();
      } else {
        // Draw pause segment (straight line)
        ctx.beginPath();
        ctx.moveTo(x, canvas.height / 2);
        ctx.lineTo(x + width, canvas.height / 2);
        ctx.stroke();
      }
      
      // Move x position for the next segment
      x += width;
      // Toggle between vibration and pause
      isVibration = !isVibration;
    }
    
    // Add pattern timing markers
    ctx.fillStyle = color + '60'; // Semi-transparent version of color
    ctx.font = '10px sans-serif';
    ctx.textAlign = 'center';
    
    // Add start and end labels
    ctx.fillText('0ms', 10, canvas.height - 5);
    ctx.fillText(`${totalDuration}ms`, canvas.width - 20, canvas.height - 5);
    
  }, [pattern, color]);
  
  return (
    <canvas 
      ref={canvasRef} 
      width={600} 
      height={height}
      className="w-full"
      style={{ height }}
    />
  );
};

export default PatternVisualizer;