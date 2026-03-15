import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAccessibility } from '@/lib/AccessibilityContext';
import {
  LineChart, Line, BarChart, Bar, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';

// Mock data for visualization demos
const mockTimeSeriesData = [
  { time: '6:00 AM', heartRate: 65, sweatLevel: 10, steps: 0, temperature: 36.5, breastSway: 5, shoulderTension: 10 },
  { time: '8:00 AM', heartRate: 80, sweatLevel: 15, steps: 1200, temperature: 36.7, breastSway: 15, shoulderTension: 25 },
  { time: '10:00 AM', heartRate: 75, sweatLevel: 20, steps: 2500, temperature: 36.9, breastSway: 20, shoulderTension: 30 },
  { time: '12:00 PM', heartRate: 85, sweatLevel: 30, steps: 4000, temperature: 37.0, breastSway: 25, shoulderTension: 40 },
  { time: '2:00 PM', heartRate: 90, sweatLevel: 35, steps: 5500, temperature: 37.1, breastSway: 30, shoulderTension: 45 },
  { time: '4:00 PM', heartRate: 95, sweatLevel: 30, steps: 7200, temperature: 37.0, breastSway: 35, shoulderTension: 35 },
  { time: '6:00 PM', heartRate: 85, sweatLevel: 25, steps: 8500, temperature: 36.8, breastSway: 20, shoulderTension: 30 },
  { time: '8:00 PM', heartRate: 75, sweatLevel: 15, steps: 9200, temperature: 36.6, breastSway: 10, shoulderTension: 20 },
];

const mockActivityData = [
  { name: 'Running', value: 35, color: '#FF8042' },
  { name: 'Walking', value: 40, color: '#0088FE' },
  { name: 'Standing', value: 15, color: '#00C49F' },
  { name: 'Sitting', value: 10, color: '#FFBB28' },
];

// Chart Colors
const COLORS = {
  heartRate: '#FF5252',
  sweatLevel: '#4FC3F7',
  steps: '#66BB6A',
  temperature: '#FFD54F',
  breastSway: '#9575CD',
  shoulderTension: '#F06292',
};

// Data type
type MetricType = 'heartRate' | 'sweatLevel' | 'steps' | 'temperature' | 'breastSway' | 'shoulderTension';

// Human-readable names for metrics
const METRIC_NAMES = {
  heartRate: 'Heart Rate',
  sweatLevel: 'Sweat Level',
  steps: 'Step Count',
  temperature: 'Body Temperature',
  breastSway: 'Breast Sway',
  shoulderTension: 'Shoulder Tension',
};

// Units for metrics
const METRIC_UNITS = {
  heartRate: 'bpm',
  sweatLevel: '%',
  steps: 'steps',
  temperature: '°C',
  breastSway: 'mm',
  shoulderTension: 'N',
};

interface EnhancedDataVisualizationProps {
  className?: string;
}

const EnhancedDataVisualization: React.FC<EnhancedDataVisualizationProps> = ({ className }) => {
  const { highContrastMode } = useAccessibility();
  const [chartType, setChartType] = useState<'line' | 'area' | 'bar' | 'pie'>('line');
  const [timeRange, setTimeRange] = useState<'day' | 'week' | 'month'>('day');
  const [primaryMetric, setPrimaryMetric] = useState<MetricType>('heartRate');
  const [secondaryMetric, setSecondaryMetric] = useState<MetricType | null>('steps');
  
  // Update the secondary metric when none is selected
  const handleSecondaryMetricChange = (value: string) => {
    if (value === "none") {
      setSecondaryMetric(null);
    } else {
      setSecondaryMetric(value as MetricType);
    }
  };
  
  // Filter data based on time range
  // In a real app, this would query different data based on range
  const data = mockTimeSeriesData;
  
  // Chart color configuration
  const getChartColors = () => {
    if (highContrastMode) {
      return {
        heartRate: '#FF0000',
        sweatLevel: '#0000FF',
        steps: '#00FF00',
        temperature: '#FFFF00',
        breastSway: '#FF00FF',
        shoulderTension: '#00FFFF',
      };
    }
    return COLORS;
  };
  
  const chartColors = getChartColors();

  const renderLineChart = () => (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="time" />
        <YAxis yAxisId="left" />
        {secondaryMetric && <YAxis yAxisId="right" orientation="right" />}
        <Tooltip 
          formatter={(value, name) => {
            const metricKey = name as MetricType;
            return [`${value} ${METRIC_UNITS[metricKey]}`, METRIC_NAMES[metricKey]];
          }}
        />
        <Legend />
        <Line 
          yAxisId="left"
          type="monotone" 
          dataKey={primaryMetric} 
          stroke={chartColors[primaryMetric]} 
          activeDot={{ r: 8 }}
          name={METRIC_NAMES[primaryMetric]}
        />
        {secondaryMetric && (
          <Line 
            yAxisId="right"
            type="monotone" 
            dataKey={secondaryMetric} 
            stroke={chartColors[secondaryMetric]} 
            name={METRIC_NAMES[secondaryMetric]}
          />
        )}
      </LineChart>
    </ResponsiveContainer>
  );

  const renderAreaChart = () => (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="time" />
        <YAxis />
        <Tooltip 
          formatter={(value, name) => {
            const metricKey = name as MetricType;
            return [`${value} ${METRIC_UNITS[metricKey]}`, METRIC_NAMES[metricKey]];
          }}
        />
        <Legend />
        <Area 
          type="monotone" 
          dataKey={primaryMetric} 
          stackId="1"
          stroke={chartColors[primaryMetric]} 
          fill={chartColors[primaryMetric]} 
          name={METRIC_NAMES[primaryMetric]}
        />
        {secondaryMetric && (
          <Area 
            type="monotone" 
            dataKey={secondaryMetric} 
            stackId="2"
            stroke={chartColors[secondaryMetric]} 
            fill={chartColors[secondaryMetric]} 
            name={METRIC_NAMES[secondaryMetric]}
          />
        )}
      </AreaChart>
    </ResponsiveContainer>
  );

  const renderBarChart = () => (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="time" />
        <YAxis />
        <Tooltip 
          formatter={(value, name) => {
            const metricKey = name as MetricType;
            return [`${value} ${METRIC_UNITS[metricKey]}`, METRIC_NAMES[metricKey]];
          }}
        />
        <Legend />
        <Bar 
          dataKey={primaryMetric} 
          fill={chartColors[primaryMetric]} 
          name={METRIC_NAMES[primaryMetric]}
        />
        {secondaryMetric && (
          <Bar 
            dataKey={secondaryMetric} 
            fill={chartColors[secondaryMetric]} 
            name={METRIC_NAMES[secondaryMetric]}
          />
        )}
      </BarChart>
    </ResponsiveContainer>
  );

  const renderPieChart = () => (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={mockActivityData}
          cx="50%"
          cy="50%"
          labelLine={false}
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
        >
          {mockActivityData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip formatter={(value) => [`${value}%`, 'Activity']} />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );

  const renderChart = () => {
    switch (chartType) {
      case 'line':
        return renderLineChart();
      case 'area':
        return renderAreaChart();
      case 'bar':
        return renderBarChart();
      case 'pie':
        return renderPieChart();
      default:
        return renderLineChart();
    }
  };

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Health Metrics Visualization</CardTitle>
        <CardDescription>Interactive visualization of your health data from the EmpowerLift bra</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-4 flex flex-wrap gap-2">
          <Tabs value={chartType} onValueChange={(v) => setChartType(v as any)} className="w-full mb-4">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="line">Line Chart</TabsTrigger>
              <TabsTrigger value="area">Area Chart</TabsTrigger>
              <TabsTrigger value="bar">Bar Chart</TabsTrigger>
              <TabsTrigger value="pie">Activity Breakdown</TabsTrigger>
            </TabsList>
          </Tabs>
          
          <div className="flex flex-wrap gap-2 w-full mb-4">
            <div className="flex-1 min-w-[200px]">
              <label className="block text-sm font-medium mb-1">Time Range</label>
              <Select value={timeRange} onValueChange={(v) => setTimeRange(v as any)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select time range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="day">Today</SelectItem>
                  <SelectItem value="week">This Week</SelectItem>
                  <SelectItem value="month">This Month</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            {chartType !== 'pie' && (
              <>
                <div className="flex-1 min-w-[200px]">
                  <label className="block text-sm font-medium mb-1">Primary Metric</label>
                  <Select value={primaryMetric} onValueChange={(v) => setPrimaryMetric(v as MetricType)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select primary metric" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(METRIC_NAMES).map(([key, name]) => (
                        <SelectItem key={key} value={key}>{name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="flex-1 min-w-[200px]">
                  <label className="block text-sm font-medium mb-1">Secondary Metric</label>
                  <Select 
                    value={secondaryMetric || "none"} 
                    onValueChange={handleSecondaryMetricChange}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select secondary metric (optional)" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">None</SelectItem>
                      {Object.entries(METRIC_NAMES)
                        .filter(([key]) => key !== primaryMetric)
                        .map(([key, name]) => (
                          <SelectItem key={key} value={key}>{name}</SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </div>
              </>
            )}
          </div>
        </div>
        
        {renderChart()}
        
        <div className="mt-4">
          <div className="flex justify-between items-center">
            <div>
              {chartType !== 'pie' && (
                <div className="text-sm">
                  <span className="font-medium">Current {METRIC_NAMES[primaryMetric]}:</span>{' '}
                  <span className="text-lg font-bold">
                    {data[data.length - 1][primaryMetric]} {METRIC_UNITS[primaryMetric]}
                  </span>
                  
                  {secondaryMetric && (
                    <>
                      <span className="mx-2">|</span>
                      <span className="font-medium">Current {METRIC_NAMES[secondaryMetric]}:</span>{' '}
                      <span className="text-lg font-bold">
                        {data[data.length - 1][secondaryMetric]} {METRIC_UNITS[secondaryMetric]}
                      </span>
                    </>
                  )}
                </div>
              )}
            </div>
            <Button variant="outline" size="sm">
              Export Data
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default EnhancedDataVisualization;