import React from 'react';
import { BarChart } from "@/components/ui/chart";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

// Sample historical setting data
const generateSettingHistory = () => {
  return [
    { date: "May 19", time: "8:00 AM", leftLift: 45, rightLift: 45, preset: "Walking" },
    { date: "May 19", time: "10:30 AM", leftLift: 70, rightLift: 70, preset: "Running" },
    { date: "May 19", time: "1:00 PM", leftLift: 60, rightLift: 60, preset: "Work Day" },
    { date: "May 19", time: "3:45 PM", leftLift: 60, rightLift: 60, preset: "Work Day" },
    { date: "May 19", time: "5:30 PM", leftLift: 80, rightLift: 80, preset: "Running" },
    { date: "May 19", time: "7:15 PM", leftLift: 45, rightLift: 45, preset: "Walking" },
    { date: "May 19", time: "9:00 PM", leftLift: 40, rightLift: 45, preset: "Evening Comfort" },
    { date: "May 18", time: "8:30 AM", leftLift: 45, rightLift: 45, preset: "Walking" },
    { date: "May 18", time: "11:00 AM", leftLift: 60, rightLift: 60, preset: "Work Day" },
    { date: "May 18", time: "2:15 PM", leftLift: 60, rightLift: 60, preset: "Work Day" },
    { date: "May 18", time: "5:00 PM", leftLift: 80, rightLift: 80, preset: "Running" },
    { date: "May 18", time: "7:30 PM", leftLift: 45, rightLift: 45, preset: "Walking" },
    { date: "May 18", time: "9:30 PM", leftLift: 40, rightLift: 45, preset: "Evening Comfort" },
  ];
};

interface SettingHistoryChartProps {
  className?: string;
}

const SettingHistoryChart: React.FC<SettingHistoryChartProps> = ({ className }) => {
  const historyData = generateSettingHistory();
  
  // Format the data for bar chart display - display only today's data
  const todayData = historyData
    .filter(d => d.date === "May 19")
    .map((d, index) => ({
      time: d.time,
      leftLift: d.leftLift,
      rightLift: d.rightLift,
      preset: d.preset
    }));
  
  // Calculate metrics for the summary
  const presetUsage = historyData.reduce((acc: Record<string, number>, item) => {
    acc[item.preset] = (acc[item.preset] || 0) + 1;
    return acc;
  }, {});
  
  const mostUsedPreset = Object.entries(presetUsage)
    .sort((a, b) => b[1] - a[1])[0][0];
  
  const avgLeftLift = Math.round(
    historyData.reduce((sum, item) => sum + item.leftLift, 0) / historyData.length
  );
  
  const avgRightLift = Math.round(
    historyData.reduce((sum, item) => sum + item.rightLift, 0) / historyData.length
  );
  
  const maxLift = Math.max(
    ...historyData.map(item => Math.max(item.leftLift, item.rightLift))
  );

  // Generate time spans for the preset usage
  const getPresetTimeSpans = () => {
    const spans: Array<{preset: string, startTime: string, endTime: string, duration: number}> = [];
    let currentPreset = historyData[0].preset;
    let startTime = historyData[0].time;
    
    for (let i = 1; i < historyData.length; i++) {
      if (historyData[i].preset !== currentPreset) {
        spans.push({
          preset: currentPreset,
          startTime: startTime,
          endTime: historyData[i-1].time,
          duration: 1 // Simplified duration
        });
        currentPreset = historyData[i].preset;
        startTime = historyData[i].time;
      }
    }
    
    // Add the last span
    spans.push({
      preset: currentPreset,
      startTime: startTime,
      endTime: historyData[historyData.length-1].time,
      duration: 1
    });
    
    return spans;
  };
  
  const presetSpans = getPresetTimeSpans().slice(0, 3); // Show the 3 most recent spans

  return (
    <div className={className}>
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Setting History</CardTitle>
          <CardDescription>
            Your lift setting adjustments throughout the day
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-6">
            <h3 className="text-lg font-medium mb-2">Today's Adjustments</h3>
            <div className="h-60">
              <BarChart 
                data={todayData}
                index="time"
                categories={["leftLift", "rightLift"]}
                colors={["#ec4899", "#be185d"]}
                valueFormatter={(v) => `${v}%`}
                showLegend={true}
                showXAxis={true}
                showYAxis={true}
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-muted rounded-lg p-4">
              <div className="text-sm text-muted-foreground">Most Used Preset</div>
              <div className="font-medium text-lg">{mostUsedPreset}</div>
            </div>
            <div className="bg-muted rounded-lg p-4">
              <div className="text-sm text-muted-foreground">Average Lift</div>
              <div className="font-medium text-lg">
                L: {avgLeftLift}% / R: {avgRightLift}%
              </div>
            </div>
            <div className="bg-muted rounded-lg p-4">
              <div className="text-sm text-muted-foreground">Maximum Lift Used</div>
              <div className="font-medium text-lg">{maxLift}%</div>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-medium mb-2">Recent Preset Changes</h3>
            <div className="space-y-2">
              {presetSpans.map((span, i) => (
                <div key={i} className="bg-muted rounded-lg p-3 flex justify-between items-center">
                  <div>
                    <div className="font-medium">{span.preset}</div>
                    <div className="text-sm text-muted-foreground">
                      {span.startTime} - {span.endTime}
                    </div>
                  </div>
                  <div className="bg-primary/10 text-primary text-xs px-2 py-1 rounded">
                    Active
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SettingHistoryChart;