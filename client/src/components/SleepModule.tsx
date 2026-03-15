import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Moon, Sun, BedDouble, Clock, Sparkles, BarChart3 } from 'lucide-react';
import { LineChart } from "@/components/ui/chart";

interface SleepData {
  date: string;
  sleepQuality: number;
  sleepDuration: number;
  deepSleepPercentage: number;
  remSleepPercentage: number;
  bedtime: string;
  wakeUpTime: string;
}

interface SleepModuleProps {
  className?: string;
}

const SleepModule: React.FC<SleepModuleProps> = ({ className }) => {
  const [selectedTab, setSelectedTab] = useState<'overview' | 'details'>('overview');
  const [sleepScore, setSleepScore] = useState<number>(78);
  const [sleepData, setSleepData] = useState<SleepData[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [showTooltip, setShowTooltip] = useState<boolean>(false);
  const [tooltipInfo, setTooltipInfo] = useState<{x: number, y: number, data: any}>({x: 0, y: 0, data: null});
  const [activeAnimation, setActiveAnimation] = useState<boolean>(false);

  // Simulating API fetch for sleep data
  useEffect(() => {
    // This would be replaced with an actual API call
    setTimeout(() => {
      const mockSleepData = generateMockSleepData();
      setSleepData(mockSleepData);
      setIsLoading(false);
    }, 1000);
  }, []);

  // Function to generate mock sleep data
  const generateMockSleepData = (): SleepData[] => {
    const data: SleepData[] = [];
    const now = new Date();
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      
      // Generate random sleep metrics
      const sleepQuality = Math.floor(60 + Math.random() * 40); // 60-100
      const sleepDuration = 6 + Math.random() * 3; // 6-9 hours
      const deepSleepPercentage = 15 + Math.random() * 15; // 15-30%
      const remSleepPercentage = 20 + Math.random() * 10; // 20-30%
      
      // Generate bedtime between 10:00 PM and 11:30 PM
      const bedtimeHour = 22 + Math.floor(Math.random() * 2);
      const bedtimeMinute = Math.floor(Math.random() * 60);
      const bedtime = `${bedtimeHour}:${bedtimeMinute.toString().padStart(2, '0')}`;
      
      // Generate wake-up time between 6:00 AM and 8:00 AM
      const wakeUpHour = 6 + Math.floor(Math.random() * 2);
      const wakeUpMinute = Math.floor(Math.random() * 60);
      const wakeUpTime = `${wakeUpHour}:${wakeUpMinute.toString().padStart(2, '0')}`;
      
      data.push({
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        sleepQuality,
        sleepDuration,
        deepSleepPercentage,
        remSleepPercentage,
        bedtime,
        wakeUpTime
      });
    }
    
    return data;
  };

  // Format chart data for sleep quality
  const chartData = sleepData.map((day) => ({
    date: day.date,
    quality: day.sleepQuality,
    duration: day.sleepDuration
  }));

  // Format for sleep phases doughnut chart
  const getLatestSleepData = () => {
    if (sleepData.length === 0) return null;
    return sleepData[sleepData.length - 1];
  };

  const latestSleepData = getLatestSleepData();

  // Handle animation triggers for micro-interactions
  const triggerAnimation = () => {
    setActiveAnimation(true);
    setTimeout(() => setActiveAnimation(false), 1500);
  };

  // Determine sleep quality description
  const getSleepQualityDescription = (score: number): string => {
    if (score >= 90) return "Excellent";
    if (score >= 80) return "Very Good";
    if (score >= 70) return "Good";
    if (score >= 60) return "Fair";
    if (score >= 50) return "Poor";
    return "Very Poor";
  };

  // Determine sleep quality color
  const getSleepQualityColor = (score: number): string => {
    if (score >= 90) return "text-emerald-600";
    if (score >= 80) return "text-green-600";
    if (score >= 70) return "text-lime-600";
    if (score >= 60) return "text-amber-600";
    if (score >= 50) return "text-orange-600";
    return "text-red-600";
  };

  return (
    <Card className={`overflow-hidden ${className}`}>
      <CardHeader className="pb-2">
        <div className="flex justify-between items-center">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Moon className="h-5 w-5 text-indigo-500" />
              Sleep Quality & Patterns
            </CardTitle>
            <CardDescription>Track your sleep habits and quality</CardDescription>
          </div>
          <div className="flex space-x-1">
            <motion.button
              whileTap={{ scale: 0.95 }}
              whileHover={{ backgroundColor: selectedTab === 'overview' ? '#e0e7ff' : '#f3f4f6' }}
              onClick={() => setSelectedTab('overview')}
              className={`px-3 py-1 rounded-l-md text-sm font-medium transition-colors ${
                selectedTab === 'overview' ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-600'
              }`}
            >
              Overview
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.95 }}
              whileHover={{ backgroundColor: selectedTab === 'details' ? '#e0e7ff' : '#f3f4f6' }}
              onClick={() => setSelectedTab('details')}
              className={`px-3 py-1 rounded-r-md text-sm font-medium transition-colors ${
                selectedTab === 'details' ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-600'
              }`}
            >
              Details
            </motion.button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex items-center justify-center h-48">
            <div className="w-8 h-8 border-4 border-indigo-200 border-t-indigo-500 rounded-full animate-spin"></div>
          </div>
        ) : (
          <>
            {selectedTab === 'overview' ? (
              <div className="space-y-4">
                {/* Sleep Score Section */}
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-sm text-gray-500">Last Night's Sleep Score</span>
                    <motion.div 
                      className="flex items-end gap-2"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                    >
                      <span className={`text-3xl font-bold ${getSleepQualityColor(sleepScore)}`}>{sleepScore}</span>
                      <span className="text-sm text-gray-500 mb-1">/100</span>
                      <span className={`text-sm font-medium mb-1 ${getSleepQualityColor(sleepScore)}`}>
                        {getSleepQualityDescription(sleepScore)}
                      </span>
                    </motion.div>
                  </div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={triggerAnimation}
                    className="flex items-center gap-1 px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs cursor-pointer"
                  >
                    <Sparkles className="h-3 w-3" />
                    <span>Insights</span>
                  </motion.div>
                </div>

                {/* Sleep Duration & Time Section */}
                <div className="grid grid-cols-2 gap-4 py-2">
                  <motion.div 
                    className="flex flex-col items-center p-3 bg-purple-50 rounded-lg"
                    whileHover={{ scale: 1.02 }}
                    animate={activeAnimation ? { y: [0, -5, 0] } : {}}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="flex items-center gap-1 text-sm text-purple-600 mb-1">
                      <BedDouble className="h-4 w-4" />
                      <span>Bedtime</span>
                    </div>
                    <span className="text-xl font-semibold text-purple-700">
                      {latestSleepData?.bedtime.startsWith('22') || latestSleepData?.bedtime.startsWith('23') 
                        ? latestSleepData?.bedtime.replace(/^(\d{1,2}):/, (_, h) => `${parseInt(h) - 12}:`) + ' PM'
                        : latestSleepData?.bedtime + ' AM'}
                    </span>
                  </motion.div>

                  <motion.div 
                    className="flex flex-col items-center p-3 bg-amber-50 rounded-lg"
                    whileHover={{ scale: 1.02 }}
                    animate={activeAnimation ? { y: [0, -5, 0] } : {}}
                    transition={{ duration: 0.4, delay: 0.1 }}
                  >
                    <div className="flex items-center gap-1 text-sm text-amber-600 mb-1">
                      <Sun className="h-4 w-4" />
                      <span>Wake Time</span>
                    </div>
                    <span className="text-xl font-semibold text-amber-700">
                      {latestSleepData?.wakeUpTime + ' AM'}
                    </span>
                  </motion.div>
                </div>

                {/* Sleep Duration */}
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-blue-600" />
                    <span className="text-sm text-blue-700">Sleep Duration</span>
                  </div>
                  <motion.div
                    className="text-xl font-semibold text-blue-700"
                    animate={activeAnimation ? { scale: [1, 1.1, 1] } : {}}
                    transition={{ duration: 0.5 }}
                  >
                    {latestSleepData?.sleepDuration.toFixed(1)} hours
                  </motion.div>
                </div>

                {/* Sleep Quality Chart */}
                <div className="mt-4 pt-4 border-t">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-600">7-Day Sleep Quality</span>
                    <motion.div 
                      className="flex items-center gap-1 text-xs text-indigo-600"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                    >
                      <BarChart3 className="h-3 w-3" />
                      <span>Weekly Average: {Math.round(sleepData.reduce((acc, day) => acc + day.sleepQuality, 0) / sleepData.length)}</span>
                    </motion.div>
                  </div>
                  <div className="h-40">
                    <LineChart 
                      data={chartData}
                      index="date"
                      categories={["quality"]}
                      colors={["#6366f1"]}
                      valueFormatter={(v) => `${v}`}
                      showLegend={false}
                      yAxisWidth={25}
                      onValueChange={(v) => {
                        setTooltipInfo({
                          x: v.x,
                          y: v.y,
                          data: v
                        });
                        setShowTooltip(true);
                      }}
                      onMouseLeave={() => setShowTooltip(false)}
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Sleep Phases */}
                <div>
                  <h3 className="text-sm font-medium text-gray-600 mb-2">Sleep Phases</h3>
                  <div className="flex gap-4">
                    <motion.div 
                      className="flex-1 p-3 bg-blue-50 rounded-lg"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="text-sm text-blue-600 mb-1">Deep Sleep</div>
                      <div className="text-xl font-semibold text-blue-700">
                        {latestSleepData?.deepSleepPercentage.toFixed(1)}%
                      </div>
                      <div className="w-full bg-blue-200 rounded-full h-2 mt-2">
                        <motion.div 
                          className="bg-blue-600 h-2 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${latestSleepData?.deepSleepPercentage || 0}%` }}
                          transition={{ duration: 1, delay: 0.2 }}
                        ></motion.div>
                      </div>
                    </motion.div>
                    <motion.div 
                      className="flex-1 p-3 bg-purple-50 rounded-lg"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="text-sm text-purple-600 mb-1">REM Sleep</div>
                      <div className="text-xl font-semibold text-purple-700">
                        {latestSleepData?.remSleepPercentage.toFixed(1)}%
                      </div>
                      <div className="w-full bg-purple-200 rounded-full h-2 mt-2">
                        <motion.div 
                          className="bg-purple-600 h-2 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${latestSleepData?.remSleepPercentage || 0}%` }}
                          transition={{ duration: 1, delay: 0.3 }}
                        ></motion.div>
                      </div>
                    </motion.div>
                  </div>
                  <div className="mt-2 text-xs text-gray-500">
                    Optimal: 20-25% Deep Sleep, 20-25% REM Sleep
                  </div>
                </div>

                {/* Sleep Consistency */}
                <div className="mt-4">
                  <h3 className="text-sm font-medium text-gray-600 mb-2">Sleep Consistency</h3>
                  <div className="grid grid-cols-7 gap-1 text-center">
                    {sleepData.map((day, i) => (
                      <motion.div 
                        key={i} 
                        className="flex flex-col"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                      >
                        <span className="text-xs text-gray-600">{day.date}</span>
                        <div className="h-20 flex items-end mt-1">
                          <motion.div 
                            className={`w-full rounded-t-sm ${day.sleepQuality >= 80 ? 'bg-green-500' : day.sleepQuality >= 60 ? 'bg-amber-500' : 'bg-red-500'}`}
                            initial={{ height: 0 }}
                            animate={{ height: `${(day.sleepDuration / 10) * 100}%` }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            whileHover={{ scale: 1.05 }}
                            onHoverStart={() => {
                              setTooltipInfo({
                                x: i,
                                y: 0,
                                data: day
                              });
                              setShowTooltip(true);
                            }}
                            onHoverEnd={() => setShowTooltip(false)}
                          ></motion.div>
                        </div>
                        <span className="text-xs mt-1">{day.sleepDuration.toFixed(1)}h</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Insights & Recommendations */}
                <div className="mt-4 pt-4 border-t">
                  <h3 className="text-sm font-medium text-gray-600 mb-2">Sleep Insights</h3>
                  <ul className="space-y-2 text-sm">
                    <AnimatePresence>
                      <motion.li 
                        key="insight-1"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-start gap-2 p-2 bg-indigo-50 rounded-md"
                      >
                        <Sparkles className="h-4 w-4 text-indigo-600 mt-0.5" />
                        <span>Your deep sleep is 2% below optimal range. Limit screen time 1 hour before bed.</span>
                      </motion.li>
                      <motion.li 
                        key="insight-2"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex items-start gap-2 p-2 bg-green-50 rounded-md"
                      >
                        <Sparkles className="h-4 w-4 text-green-600 mt-0.5" />
                        <span>Your bedtime consistency has improved 15% this week - keep it up!</span>
                      </motion.li>
                      <motion.li 
                        key="insight-3"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className="flex items-start gap-2 p-2 bg-amber-50 rounded-md"
                      >
                        <Sparkles className="h-4 w-4 text-amber-600 mt-0.5" />
                        <span>Bra usage during sleep shows 12% reduction in night movement.</span>
                      </motion.li>
                    </AnimatePresence>
                  </ul>
                </div>
              </div>
            )}

            {/* Tooltip with additional context */}
            <AnimatePresence>
              {showTooltip && tooltipInfo.data && (
                <motion.div 
                  className="absolute bg-white p-2 rounded-md shadow-md border border-gray-200 z-10 max-w-[200px] text-xs"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  style={{ 
                    top: typeof tooltipInfo.y === 'number' ? tooltipInfo.y - 80 : 0,
                    left: typeof tooltipInfo.x === 'number' ? tooltipInfo.x - 50 : 0
                  }}
                >
                  {selectedTab === 'overview' ? (
                    <div>
                      <div className="font-medium">{tooltipInfo.data.date || tooltipInfo.data.dataKey}</div>
                      <div>Quality: {tooltipInfo.data.value || tooltipInfo.data.quality}/100</div>
                      <div>Duration: {tooltipInfo.data.duration?.toFixed(1) || '--'} hours</div>
                    </div>
                  ) : (
                    <div>
                      <div className="font-medium">{tooltipInfo.data.date}</div>
                      <div>Went to bed: {tooltipInfo.data.bedtime} PM</div>
                      <div>Woke up: {tooltipInfo.data.wakeUpTime} AM</div>
                      <div>Quality: {tooltipInfo.data.sleepQuality}/100</div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default SleepModule;