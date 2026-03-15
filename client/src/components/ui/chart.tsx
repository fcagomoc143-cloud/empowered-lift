import React from "react";
import {
  Line,
  Bar,
  BarChart as RechartsBarChart,
  LineChart as RechartsLineChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface ChartProps {
  data: Record<string, any>[];
  index: string;
  categories: string[];
  colors?: string[];
  valueFormatter?: (value: number) => string;
  showLegend?: boolean;
  showXAxis?: boolean;
  showYAxis?: boolean;
  showTooltip?: boolean;
  showGrid?: boolean;
}

export const LineChart: React.FC<ChartProps> = ({
  data,
  index,
  categories,
  colors = ["primary", "secondary", "accent"],
  valueFormatter = (value: number) => `${value}`,
  showLegend = true,
  showXAxis = true,
  showYAxis = true,
  showTooltip = true,
  showGrid = true,
}) => {
  const getColor = (idx: number) => {
    const colorMap: Record<string, string> = {
      primary: "#F8BBD0",
      secondary: "#E1BEE7",
      accent: "#B3E5FC",
      success: "#81C784",
      warning: "#FFD54F",
      info: "#4FC3F7",
      destructive: "#E57373",
    };
    
    const colorName = colors[idx % colors.length];
    return colorMap[colorName] || colorName;
  };

  return (
    <ResponsiveContainer width="100%" height="100%">
      <RechartsLineChart data={data}>
        {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#eee" />}
        {showXAxis && <XAxis dataKey={index} />}
        {showYAxis && <YAxis />}
        {showTooltip && 
          <Tooltip 
            formatter={(value) => valueFormatter(value as number)} 
            contentStyle={{ 
              backgroundColor: 'white', 
              borderRadius: '8px', 
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              border: 'none'
            }} 
          />
        }
        {showLegend && <Legend />}
        
        {categories.map((category, i) => (
          <Line
            key={category}
            type="monotone"
            dataKey={category}
            stroke={getColor(i)}
            activeDot={{ r: 6 }}
            strokeWidth={2}
            dot={{ strokeWidth: 2 }}
          />
        ))}
      </RechartsLineChart>
    </ResponsiveContainer>
  );
};

export const BarChart: React.FC<ChartProps> = ({
  data,
  index,
  categories,
  colors = ["primary", "secondary", "accent"],
  valueFormatter = (value: number) => `${value}`,
  showLegend = true,
  showXAxis = true,
  showYAxis = true,
  showTooltip = true,
  showGrid = true,
}) => {
  const getColor = (idx: number) => {
    const colorMap: Record<string, string> = {
      primary: "#F8BBD0",
      secondary: "#E1BEE7",
      accent: "#B3E5FC",
      success: "#81C784",
      warning: "#FFD54F",
      info: "#4FC3F7",
      destructive: "#E57373",
    };
    
    const colorName = colors[idx % colors.length];
    return colorMap[colorName] || colorName;
  };

  return (
    <ResponsiveContainer width="100%" height="100%">
      <RechartsBarChart data={data}>
        {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#eee" />}
        {showXAxis && <XAxis dataKey={index} />}
        {showYAxis && <YAxis />}
        {showTooltip && 
          <Tooltip 
            formatter={(value) => valueFormatter(value as number)}
            contentStyle={{ 
              backgroundColor: 'white', 
              borderRadius: '8px', 
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              border: 'none'
            }} 
          />
        }
        {showLegend && <Legend />}
        
        {categories.map((category, i) => (
          <Bar
            key={category}
            dataKey={category}
            fill={getColor(i)}
            radius={[4, 4, 0, 0]}
          />
        ))}
      </RechartsBarChart>
    </ResponsiveContainer>
  );
};