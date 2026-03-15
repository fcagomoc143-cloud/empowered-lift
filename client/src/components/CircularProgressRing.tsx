import { FC, useEffect, useState } from "react";
import { motion } from "framer-motion";

interface CircularProgressRingProps {
  value: number;
  maxValue: number;
  size?: number;
  strokeWidth?: number;
  color: string;
  backgroundColor?: string;
  label: string;
  unit: string;
  icon?: React.ReactNode;
  className?: string;
}

const CircularProgressRing: FC<CircularProgressRingProps> = ({
  value,
  maxValue,
  size = 120,
  strokeWidth = 8,
  color,
  backgroundColor = "#F3F4F6",
  label,
  unit,
  icon,
  className = ""
}) => {
  const [animatedValue, setAnimatedValue] = useState(0);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedValue(value);
    }, 300);
    return () => clearTimeout(timer);
  }, [value]);

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = (animatedValue / maxValue) * 100;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  const center = size / 2;

  return (
    <div className={`relative inline-flex flex-col items-center ${className}`}>
      <div className="relative">
        <svg width={size} height={size} className="transform -rotate-90">
          {/* Background circle */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke={backgroundColor}
            strokeWidth={strokeWidth}
            className="opacity-20"
          />
          
          {/* Progress circle */}
          <motion.circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={strokeDasharray}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{
              duration: 1.5,
              ease: "easeInOut",
              delay: 0.2
            }}
            className="drop-shadow-sm"
          />
          
          {/* Glow effect */}
          <motion.circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth + 2}
            strokeLinecap="round"
            strokeDasharray={strokeDasharray}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{
              duration: 1.5,
              ease: "easeInOut",
              delay: 0.2
            }}
            className="opacity-20 blur-sm"
          />
        </svg>
        
        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {icon && (
            <div className="mb-1 text-gray-600">
              {icon}
            </div>
          )}
          <motion.div
            className="text-2xl font-bold"
            style={{ color }}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            {animatedValue.toLocaleString()}
          </motion.div>
          <div className="text-xs text-gray-600 font-medium">
            {unit}
          </div>
        </div>
      </div>
      
      {/* Label */}
      <div className="mt-2 text-sm font-medium text-gray-700 text-center">
        {label}
      </div>
      
      {/* Progress percentage */}
      <div className="text-xs text-gray-500">
        {Math.round(progress)}%
      </div>
    </div>
  );
};

export default CircularProgressRing;