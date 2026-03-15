import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { MapPin, Shield, AlertTriangle, Clock, Droplets, Check, X, Search, AlertCircle, Eye, Map } from 'lucide-react';
import { useAccessibility } from '@/lib/AccessibilityContext';

// Mock data for predictions
const MOCK_PREDICTIONS = [
  {
    id: 1,
    location: 'Central Park East',
    riskLevel: 'high',
    reason: 'Multiple reports in last 24 hours, low foot traffic at night',
    timeOfDay: 'Night (10PM-2AM)',
    confidence: 87,
    weatherFactor: 'Rain reduces visibility',
    recentIncidents: 3,
    timestamp: '2025-05-24T12:30:00Z',
    alternativeRoute: true,
    safetyTips: [
      'Avoid isolated paths',
      'Stay in well-lit areas',
      'Share location with trusted contacts'
    ]
  },
  {
    id: 2,
    location: 'Downtown Transit Hub',
    riskLevel: 'medium',
    reason: 'Increased crowd density during rush hours, potential for petty theft',
    timeOfDay: 'Evening Rush (5PM-7PM)',
    confidence: 72,
    weatherFactor: 'Normal conditions',
    recentIncidents: 1,
    timestamp: '2025-05-24T10:15:00Z',
    alternativeRoute: true,
    safetyTips: [
      'Keep valuables secure',
      'Be aware of surroundings',
      'Stay in populated areas'
    ]
  },
  {
    id: 3,
    location: 'University District',
    riskLevel: 'low',
    reason: 'Active campus security, well-lit pathways',
    timeOfDay: 'All Day',
    confidence: 94,
    weatherFactor: 'Clear visibility',
    recentIncidents: 0,
    timestamp: '2025-05-24T09:45:00Z',
    alternativeRoute: false,
    safetyTips: [
      'Standard precautions apply',
      'Campus escort services available'
    ]
  },
  {
    id: 4,
    location: 'Riverside Park Trail',
    riskLevel: 'high',
    reason: 'Isolated areas, limited exit points, poor lighting',
    timeOfDay: 'Dusk and Dawn',
    confidence: 81,
    weatherFactor: 'Dense fog reduces visibility',
    recentIncidents: 2,
    timestamp: '2025-05-24T07:20:00Z',
    alternativeRoute: true,
    safetyTips: [
      'Use alternative route when possible',
      'Exercise with companions only',
      'Carry personal alarm device'
    ]
  },
  {
    id: 5,
    location: 'Shopping District',
    riskLevel: 'low',
    reason: 'High security presence, active monitoring',
    timeOfDay: 'Business Hours (10AM-8PM)',
    confidence: 89,
    weatherFactor: 'Normal conditions',
    recentIncidents: 0,
    timestamp: '2025-05-24T11:10:00Z',
    alternativeRoute: false,
    safetyTips: [
      'Standard precautions apply'
    ]
  }
];

// Helper functions
const getRiskColor = (riskLevel: string, highContrast: boolean = false) => {
  if (highContrast) {
    if (riskLevel === 'high') return 'bg-red-700 text-white';
    if (riskLevel === 'medium') return 'bg-yellow-600 text-white';
    return 'bg-green-700 text-white';
  }
  
  if (riskLevel === 'high') return 'bg-red-100 text-red-800 border-red-200';
  if (riskLevel === 'medium') return 'bg-yellow-100 text-yellow-800 border-yellow-200';
  return 'bg-green-100 text-green-800 border-green-200';
};

const getConfidenceColor = (confidence: number) => {
  if (confidence >= 80) return 'bg-green-500';
  if (confidence >= 60) return 'bg-yellow-500';
  return 'bg-red-500';
};

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  });
};

interface AISecurityPredictionsProps {
  className?: string;
}

const AISecurityPredictions: React.FC<AISecurityPredictionsProps> = ({ className }) => {
  const { highContrastMode } = useAccessibility();
  const [activeTab, setActiveTab] = useState<'all' | 'high' | 'medium' | 'low'>('all');
  const [searchLocation, setSearchLocation] = useState('');
  
  // Filter predictions based on active tab and search
  const filteredPredictions = MOCK_PREDICTIONS.filter(prediction => {
    const matchesTab = activeTab === 'all' || prediction.riskLevel === activeTab;
    const matchesSearch = searchLocation === '' || 
      prediction.location.toLowerCase().includes(searchLocation.toLowerCase());
    return matchesTab && matchesSearch;
  });
  
  // Handle real-time scanning
  const [scanning, setScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  
  const handleStartScan = () => {
    setScanning(true);
    setScanProgress(0);
    
    // Simulate scanning progress
    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setScanning(false);
          return 100;
        }
        return prev + 10;
      });
    }, 300);
  };
  
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Shield className="mr-2 h-5 w-5" />
          AI Safety Predictions
        </CardTitle>
        <CardDescription>
          Proactive safety insights based on location, time, and community data
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Removed incomplete Real-time Safety Scan - documented for future development */}
        
        {/* Removed incomplete location search - documented for future development */}
        
        {/* Risk level tabs */}
        <Tabs defaultValue="all" value={activeTab} onValueChange={(v) => setActiveTab(v as any)}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all">All Areas</TabsTrigger>
            <TabsTrigger value="high" className={highContrastMode ? "data-[state=active]:bg-red-700 data-[state=active]:text-white" : ""}>High Risk</TabsTrigger>
            <TabsTrigger value="medium" className={highContrastMode ? "data-[state=active]:bg-yellow-600 data-[state=active]:text-white" : ""}>Medium</TabsTrigger>
            <TabsTrigger value="low" className={highContrastMode ? "data-[state=active]:bg-green-700 data-[state=active]:text-white" : ""}>Low Risk</TabsTrigger>
          </TabsList>
          
          <TabsContent value="all" className="mt-4">
            <h3 className="text-lg font-medium mb-3">All Safety Predictions</h3>
            {renderPredictionList(filteredPredictions, highContrastMode)}
          </TabsContent>
          
          <TabsContent value="high" className="mt-4">
            <h3 className="text-lg font-medium mb-3">High Risk Areas</h3>
            {renderPredictionList(filteredPredictions, highContrastMode)}
          </TabsContent>
          
          <TabsContent value="medium" className="mt-4">
            <h3 className="text-lg font-medium mb-3">Medium Risk Areas</h3>
            {renderPredictionList(filteredPredictions, highContrastMode)}
          </TabsContent>
          
          <TabsContent value="low" className="mt-4">
            <h3 className="text-lg font-medium mb-3">Low Risk Areas</h3>
            {renderPredictionList(filteredPredictions, highContrastMode)}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

// Helper function to render prediction cards
function renderPredictionList(predictions: typeof MOCK_PREDICTIONS, highContrast: boolean) {
  if (predictions.length === 0) {
    return (
      <div className="text-center py-6 text-gray-500">
        <Search className="h-12 w-12 mx-auto text-gray-400 mb-3" />
        <p>No predictions match your current filters</p>
      </div>
    );
  }
  
  return (
    <div className="space-y-4">
      {predictions.map(prediction => (
        <div 
          key={prediction.id} 
          className={`p-4 border rounded-lg ${highContrast ? 'border-2' : ''}`}
        >
          <div className="flex justify-between items-start mb-3">
            <div>
              <h4 className="font-medium">{prediction.location}</h4>
              <div className="flex items-center text-sm text-gray-500 mt-1">
                <Clock className="h-3.5 w-3.5 mr-1" />
                {prediction.timeOfDay}
              </div>
            </div>
            <Badge className={`${getRiskColor(prediction.riskLevel, highContrast)} ${highContrast ? 'font-bold' : ''}`}>
              {prediction.riskLevel.charAt(0).toUpperCase() + prediction.riskLevel.slice(1)} Risk
            </Badge>
          </div>
          
          <p className="text-sm mb-3">{prediction.reason}</p>
          
          <div className="grid grid-cols-2 gap-2 text-xs mb-3">
            <div>
              <span className="text-gray-500">Updated:</span>{' '}
              {formatDate(prediction.timestamp)}
            </div>
            <div>
              <span className="text-gray-500">Recent incidents:</span>{' '}
              {prediction.recentIncidents}
            </div>
            <div>
              <span className="text-gray-500">Weather factor:</span>{' '}
              {prediction.weatherFactor}
            </div>
            <div>
              <span className="text-gray-500">Alternative route:</span>{' '}
              {prediction.alternativeRoute ? (
                <Check className="inline h-3 w-3 text-green-500" />
              ) : (
                <X className="inline h-3 w-3 text-red-500" />
              )}
            </div>
          </div>
          
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center">
              <span className="mr-2">AI Confidence:</span>
              <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full ${getConfidenceColor(prediction.confidence)}`}
                  style={{ width: `${prediction.confidence}%` }}
                ></div>
              </div>
              <span className="ml-2">{prediction.confidence}%</span>
            </div>
            
            <div className="flex space-x-2">
              <Button variant="outline" size="sm" className="h-7 px-2 py-0">
                <Map className="h-3.5 w-3.5 mr-1" />
                Map
              </Button>
              <Button variant="outline" size="sm" className="h-7 px-2 py-0">
                <Eye className="h-3.5 w-3.5 mr-1" />
                Details
              </Button>
            </div>
          </div>
          
          {prediction.riskLevel !== 'low' && (
            <div className="mt-3 pt-3 border-t">
              <h5 className="text-xs font-medium flex items-center mb-1.5">
                <AlertCircle className="h-3.5 w-3.5 mr-1 text-orange-500" />
                Safety Recommendations
              </h5>
              <ul className="text-xs space-y-1">
                {prediction.safetyTips.map((tip, index) => (
                  <li key={index} className="flex items-start">
                    <span className="mr-1.5">•</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default AISecurityPredictions;