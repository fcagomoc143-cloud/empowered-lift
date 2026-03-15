import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAccessibility } from '@/lib/AccessibilityContext';

interface VoteData {
  date: string;
  upvotes: number;
  downvotes: number;
  total: number;
}

interface VoteTrendChartProps {
  data: VoteData[];
  type: 'boogeyman' | 'good-guys';
}

const VoteTrendChart: React.FC<VoteTrendChartProps> = ({ data, type }) => {
  const { highContrastMode } = useAccessibility();
  
  // Colors for the chart
  const colors = type === 'good-guys' 
    ? {
        upvotes: highContrastMode ? '#007700' : '#10b981',
        downvotes: highContrastMode ? '#cc0000' : '#ef4444',
        total: highContrastMode ? '#000077' : '#3b82f6',
        background: highContrastMode ? '#e6ffe6' : '#f0fdf4',
        border: highContrastMode ? '#004400' : '#10b981'
      }
    : {
        upvotes: highContrastMode ? '#007700' : '#10b981',
        downvotes: highContrastMode ? '#cc0000' : '#ef4444',
        total: highContrastMode ? '#000077' : '#3b82f6',
        background: highContrastMode ? '#ffe6e6' : '#fef2f2',
        border: highContrastMode ? '#770000' : '#ef4444'
      };
  
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className={`p-2 rounded shadow-md ${type === 'good-guys' ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
          <p className="text-xs font-medium">{label}</p>
          <div className="text-xs">
            <p className="text-green-600">
              <span className="font-medium">Upvotes:</span> {payload[0].value}
            </p>
            <p className="text-red-600">
              <span className="font-medium">Downvotes:</span> {payload[1].value}
            </p>
            <p className="text-blue-600">
              <span className="font-medium">Net Score:</span> {payload[2].value}
            </p>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className={`mt-4 ${type === 'good-guys' ? 'border-green-200' : 'border-red-200'}`}>
      <CardHeader className={`py-3 px-4 ${type === 'good-guys' ? 'bg-green-50' : 'bg-red-50'}`}>
        <CardTitle className={`text-sm font-medium ${type === 'good-guys' ? 'text-green-700' : 'text-red-700'}`}>
          Vote Trend History
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4">
        <div className="h-[200px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 10, right: 10, left: 0, bottom: 5 }}
            >
              <defs>
                <linearGradient id="colorUpvotes" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={colors.upvotes} stopOpacity={0.8}/>
                  <stop offset="95%" stopColor={colors.upvotes} stopOpacity={0.1}/>
                </linearGradient>
                <linearGradient id="colorDownvotes" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={colors.downvotes} stopOpacity={0.8}/>
                  <stop offset="95%" stopColor={colors.downvotes} stopOpacity={0.1}/>
                </linearGradient>
                <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={colors.total} stopOpacity={0.8}/>
                  <stop offset="95%" stopColor={colors.total} stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={highContrastMode ? "#aaaaaa" : "#e5e7eb"} />
              <XAxis 
                dataKey="date" 
                tick={{ fontSize: 10 }} 
                stroke={highContrastMode ? "#000000" : "#6b7280"} 
              />
              <YAxis 
                tick={{ fontSize: 10 }} 
                stroke={highContrastMode ? "#000000" : "#6b7280"} 
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend 
                wrapperStyle={{ fontSize: '11px' }} 
                verticalAlign="top" 
                height={36} 
              />
              <Area 
                type="monotone" 
                dataKey="upvotes" 
                name="Upvotes" 
                stroke={colors.upvotes} 
                fillOpacity={1} 
                fill="url(#colorUpvotes)" 
                strokeWidth={highContrastMode ? 2 : 1.5}
              />
              <Area 
                type="monotone" 
                dataKey="downvotes" 
                name="Downvotes" 
                stroke={colors.downvotes} 
                fillOpacity={1} 
                fill="url(#colorDownvotes)" 
                strokeWidth={highContrastMode ? 2 : 1.5}
              />
              <Area 
                type="monotone" 
                dataKey="total" 
                name="Net Score" 
                stroke={colors.total} 
                fillOpacity={1} 
                fill="url(#colorTotal)" 
                strokeWidth={highContrastMode ? 2 : 1.5}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-2 text-xs text-center text-gray-500">
          {type === 'good-guys' 
            ? "Historical data showing community sentiment towards this person" 
            : "Historical data showing reported danger level over time"}
        </div>
      </CardContent>
    </Card>
  );
};

export default VoteTrendChart;