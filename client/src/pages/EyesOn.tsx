import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Eye, EyeOff, Camera, Video, BellRing, Shield, Lock, Unlock, Zap, Crosshair, PlayCircle, StopCircle, FileVideo, Save, PieChart, Target, Clock } from 'lucide-react';
import { useAccessibility } from '@/lib/AccessibilityContext';

const EyesOn: React.FC = () => {
  const { highContrastMode } = useAccessibility();
  const [cameraActive, setCameraActive] = useState(false);
  const [recordingMode, setRecordingMode] = useState('manual');
  const [nightVision, setNightVision] = useState(false);
  const [sensitivity, setSensitivity] = useState([50]);
  const [viewMode, setViewMode] = useState('live');
  const [privacyMode, setPrivacyMode] = useState('standard');
  const [safetyAlerts, setSafetyAlerts] = useState(true);
  const [isRecording, setIsRecording] = useState(false);
  const [isTracking, setIsTracking] = useState(false);
  const [trackingTarget, setTrackingTarget] = useState<'breasts' | 'other'>('breasts');
  const [staringData, setStaringData] = useState({
    breastStares: 0,
    otherStares: 0,
    duration: 0,
    lastRecording: '2025-05-24 13:45'
  });
  const [recordingTime, setRecordingTime] = useState(0);
  
  // Mock functions for camera control
  const handleToggleCamera = () => {
    setCameraActive(!cameraActive);
  };
  
  const handleEmergencyRecording = () => {
    setCameraActive(true);
    setRecordingMode('emergency');
    // In a real app, this would trigger an emergency recording protocol
  };
  
  // Staring tracking functions
  const handleStartTracking = () => {
    if (!cameraActive) {
      setCameraActive(true);
    }
    setIsTracking(true);
    // In a real app, this would activate AI-based gaze tracking
  };
  
  const handleStopTracking = () => {
    setIsTracking(false);
    // In a real app, this would save the tracking data
    setStaringData(prev => ({
      ...prev,
      breastStares: prev.breastStares + Math.floor(Math.random() * 5) + 2,
      otherStares: prev.otherStares + Math.floor(Math.random() * 3),
      duration: prev.duration + recordingTime,
      lastRecording: new Date().toLocaleString()
    }));
  };
  
  const handleStartRecording = () => {
    setIsRecording(true);
    setRecordingTime(0);
    
    // Simulate recording timer
    const interval = setInterval(() => {
      setRecordingTime(prevTime => prevTime + 1);
    }, 1000);
    
    // Store the interval ID to clear it later
    return () => clearInterval(interval);
  };
  
  const handleStopRecording = () => {
    setIsRecording(false);
    // In a real app, this would save the video recording
  };
  
  // Format seconds to MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="container mx-auto px-4 py-6 max-w-7xl">
      <h1 className="text-3xl font-bold mb-6">EYES ON Camera System</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left sidebar with camera controls */}
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Camera Controls</CardTitle>
              <CardDescription>Manage your EmpowerLift camera settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="camera-toggle" className="font-medium">Camera Status</Label>
                  <p className="text-sm text-gray-500">Enable or disable the camera</p>
                </div>
                <Switch 
                  id="camera-toggle" 
                  checked={cameraActive} 
                  onCheckedChange={handleToggleCamera}
                />
              </div>
              
              <Separator />
              
              <div>
                <Label className="font-medium mb-2 block">Recording Mode</Label>
                <Select value={recordingMode} onValueChange={setRecordingMode}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select recording mode" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="manual">Manual Recording</SelectItem>
                    <SelectItem value="motion">Motion-Activated</SelectItem>
                    <SelectItem value="scheduled">Scheduled Recording</SelectItem>
                    <SelectItem value="continuous">Continuous Recording</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="night-vision" className="font-medium">Night Vision</Label>
                  <p className="text-sm text-gray-500">Enhanced visibility in low light</p>
                </div>
                <Switch 
                  id="night-vision" 
                  checked={nightVision} 
                  onCheckedChange={setNightVision}
                />
              </div>
              
              <div>
                <div className="flex justify-between mb-2">
                  <Label className="font-medium">Motion Sensitivity</Label>
                  <span className="text-sm">{sensitivity[0]}%</span>
                </div>
                <Slider
                  value={sensitivity}
                  onValueChange={setSensitivity}
                  max={100}
                  step={1}
                />
                <p className="text-sm text-gray-500 mt-1">Adjust how sensitive the motion detection is</p>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="safety-alerts" className="font-medium">Safety Alerts</Label>
                  <p className="text-sm text-gray-500">Send alerts on suspicious activity</p>
                </div>
                <Switch 
                  id="safety-alerts" 
                  checked={safetyAlerts} 
                  onCheckedChange={setSafetyAlerts}
                />
              </div>
              
              <div>
                <Label className="font-medium mb-2 block">Privacy Mode</Label>
                <Select value={privacyMode} onValueChange={setPrivacyMode}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select privacy mode" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="standard">Standard Protection</SelectItem>
                    <SelectItem value="enhanced">Enhanced Privacy</SelectItem>
                    <SelectItem value="maximum">Maximum Security</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-sm text-gray-500 mt-1">Controls who can access your camera feed</p>
              </div>
              
              <Button 
                variant="destructive" 
                className="w-full"
                onClick={handleEmergencyRecording}
              >
                <BellRing className="mr-2 h-4 w-4" />
                Emergency Recording
              </Button>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Storage Management</CardTitle>
              <CardDescription>Review and manage your recordings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Used Storage</span>
                  <span className="text-sm">1.2 GB / 5 GB</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="bg-blue-500 h-full rounded-full" style={{ width: '24%' }}></div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" size="sm" className="w-full">
                  Download All
                </Button>
                <Button variant="outline" size="sm" className="w-full">
                  Clean Storage
                </Button>
              </div>
              
              <Separator />
              
              <div>
                <Label className="font-medium mb-2 block">Retention Policy</Label>
                <Select defaultValue="30days">
                  <SelectTrigger>
                    <SelectValue placeholder="Select retention period" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7days">Keep for 7 days</SelectItem>
                    <SelectItem value="14days">Keep for 14 days</SelectItem>
                    <SelectItem value="30days">Keep for 30 days</SelectItem>
                    <SelectItem value="90days">Keep for 90 days</SelectItem>
                    <SelectItem value="forever">Keep indefinitely</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Main camera display area */}
        <div className="lg:col-span-2 space-y-6">
          <Card className={cameraActive ? "" : "border-red-300"}>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Camera View</CardTitle>
                <div className="hidden sm:block">
                  <Button 
                    variant={viewMode === 'live' ? 'default' : 'outline'} 
                    size="sm" 
                    className="mr-2"
                    onClick={() => setViewMode('live')}
                    disabled={!cameraActive && viewMode !== 'live'}
                  >
                    <Eye className="mr-2 h-4 w-4" /> Live
                  </Button>
                  <Button 
                    variant={viewMode === 'recordings' ? 'default' : 'outline'} 
                    size="sm"
                    onClick={() => setViewMode('recordings')}
                  >
                    <Video className="mr-2 h-4 w-4" /> Recordings
                  </Button>
                </div>
              </div>
              <div className="sm:hidden flex space-x-2 mt-2">
                <Button 
                  variant={viewMode === 'live' ? 'default' : 'outline'} 
                  size="sm" 
                  className="flex-1"
                  onClick={() => setViewMode('live')}
                  disabled={!cameraActive && viewMode !== 'live'}
                >
                  <Eye className="mr-2 h-4 w-4" /> Live
                </Button>
                <Button 
                  variant={viewMode === 'recordings' ? 'default' : 'outline'} 
                  size="sm"
                  className="flex-1"
                  onClick={() => setViewMode('recordings')}
                >
                  <Video className="mr-2 h-4 w-4" /> Recordings
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {viewMode === 'live' ? (
                <div className="m-0">
                  {cameraActive ? (
                    <div className="relative aspect-video bg-gray-900 rounded-md overflow-hidden">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Camera className="h-16 w-16 text-gray-600" />
                        <p className="absolute text-white mt-24">Camera feed will appear here</p>
                      </div>
                      
                      {/* Camera status overlay */}
                      <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                        Live
                      </div>
                      
                      {/* Privacy indicator */}
                      <div className="absolute top-4 right-4 flex items-center gap-2 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                        {privacyMode === 'maximum' ? (
                          <>
                            <Lock className="h-3 w-3" />
                            Maximum Privacy
                          </>
                        ) : privacyMode === 'enhanced' ? (
                          <>
                            <Shield className="h-3 w-3" />
                            Enhanced Privacy
                          </>
                        ) : (
                          <>
                            <Unlock className="h-3 w-3" />
                            Standard Privacy
                          </>
                        )}
                      </div>
                      
                      {/* Night vision indicator */}
                      {nightVision && (
                        <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                          <Zap className="h-3 w-3" />
                          Night Vision
                        </div>
                      )}
                      
                      {/* Recording indicator */}
                      {recordingMode !== 'manual' && (
                        <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-red-600/80 text-white px-3 py-1 rounded-full text-sm">
                          <div className="w-2 h-2 rounded-full bg-white animate-pulse"></div>
                          {recordingMode === 'emergency' ? 'Emergency Recording' : 
                            recordingMode === 'motion' ? 'Motion Recording' : 
                            recordingMode === 'scheduled' ? 'Scheduled Recording' : 
                            'Recording'}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="aspect-video bg-gray-100 rounded-md flex flex-col items-center justify-center">
                      <EyeOff className="h-16 w-16 text-gray-400 mb-4" />
                      <h3 className="text-lg font-medium text-gray-700 mb-2">Camera is currently disabled</h3>
                      <p className="text-gray-500 text-center max-w-md mb-6">
                        Enable the camera to view the live feed from your EmpowerLift bra camera system.
                      </p>
                      <Button onClick={handleToggleCamera}>
                        <Eye className="mr-2 h-4 w-4" />
                        Enable Camera
                      </Button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-medium">Recent Recordings</h3>
                    <Select defaultValue="all">
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Filter recordings" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Recordings</SelectItem>
                        <SelectItem value="manual">Manual Recordings</SelectItem>
                        <SelectItem value="emergency">Emergency Events</SelectItem>
                        <SelectItem value="motion">Motion Detected</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Placeholder for recording items */}
                    {[1, 2, 3, 4].map((item) => (
                      <Card key={item} className="overflow-hidden">
                        <div className="aspect-video bg-gray-800 relative">
                          <div className="absolute inset-0 flex items-center justify-center">
                            <Video className="h-8 w-8 text-gray-600" />
                          </div>
                        </div>
                        <CardContent className="p-3">
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="text-sm font-medium">Recording #{item}</h4>
                              <p className="text-xs text-gray-500">May {20 + item}, 2024 • {item + 1}:30 PM</p>
                            </div>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                              <span className="sr-only">Download</span>
                              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                <polyline points="7 10 12 15 17 10" />
                                <line x1="12" y1="15" x2="12" y2="3" />
                              </svg>
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                  
                  <div className="flex justify-center">
                    <Button variant="outline">Load More Recordings</Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
          
          {/* What is he staring at section */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Target className="h-5 w-5 mr-2 text-pink-500" />
                What is he staring at? My girls or my cookies?
              </CardTitle>
              <CardDescription>
                Track and record when someone is staring inappropriately
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-gray-50 p-4 rounded-lg border">
                <div className="flex justify-between mb-3">
                  <div>
                    <h3 className="text-base font-medium">Staring Analysis</h3>
                    <p className="text-sm text-gray-500">AI-powered gaze tracking and documentation</p>
                  </div>
                  <Badge className={isTracking ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}>
                    {isTracking ? "Tracking Active" : "Tracking Inactive"}
                  </Badge>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="p-3 bg-white rounded-lg border">
                    <div className="flex items-center mb-2">
                      <Crosshair className="h-4 w-4 text-red-500 mr-2" />
                      <span className="text-sm font-medium">Breast Staring Incidents</span>
                    </div>
                    <div className="flex items-end">
                      <span className="text-2xl font-bold">{staringData.breastStares}</span>
                      <span className="text-sm text-gray-500 ml-2">detected</span>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-white rounded-lg border">
                    <div className="flex items-center mb-2">
                      <Crosshair className="h-4 w-4 text-orange-500 mr-2" />
                      <span className="text-sm font-medium">Other Staring Incidents</span>
                    </div>
                    <div className="flex items-end">
                      <span className="text-2xl font-bold">{staringData.otherStares}</span>
                      <span className="text-sm text-gray-500 ml-2">detected</span>
                    </div>
                  </div>
                </div>
                
                <div className="mb-4">
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium">Total Recording Time</span>
                    <span className="text-sm font-medium">{Math.floor(staringData.duration / 60)} minutes</span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="bg-blue-500 h-full rounded-full" 
                      style={{ width: `${Math.min(staringData.duration / 6, 100)}%` }}
                    ></div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <Button 
                    variant={isTracking ? "destructive" : "default"}
                    onClick={isTracking ? handleStopTracking : handleStartTracking}
                    className="w-full"
                  >
                    {isTracking ? (
                      <>
                        <StopCircle className="mr-2 h-4 w-4" />
                        Stop Tracking
                      </>
                    ) : (
                      <>
                        <PlayCircle className="mr-2 h-4 w-4" />
                        Start Tracking
                      </>
                    )}
                  </Button>
                  
                  <Button 
                    variant={isRecording ? "destructive" : "outline"}
                    onClick={isRecording ? handleStopRecording : handleStartRecording}
                    className="w-full"
                    disabled={!cameraActive}
                  >
                    {isRecording ? (
                      <>
                        <StopCircle className="mr-2 h-4 w-4" />
                        Stop Recording {formatTime(recordingTime)}
                      </>
                    ) : (
                      <>
                        <FileVideo className="mr-2 h-4 w-4" />
                        Record Encounter
                      </>
                    )}
                  </Button>
                </div>
              </div>
              
              <div>
                <h3 className="text-base font-medium mb-3">Recorded Encounters</h3>
                <div className="space-y-3">
                  {/* Example recorded sessions */}
                  <div className="p-3 border rounded-lg bg-white">
                    <div className="flex justify-between mb-1">
                      <div className="flex items-center">
                        <FileVideo className="h-4 w-4 mr-2 text-blue-500" />
                        <span className="font-medium">Coffee Shop Encounter</span>
                      </div>
                      <Badge variant="outline">7 stares</Badge>
                    </div>
                    <div className="flex text-sm text-gray-500 mb-2">
                      <Clock className="h-3.5 w-3.5 mr-1" />
                      <span>May 24, 2025 • 11:23 AM • 2:45 duration</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <Button variant="ghost" size="sm">
                        <PieChart className="h-4 w-4 mr-1" />
                        View Analysis
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Save className="h-4 w-4 mr-1" />
                        Download
                      </Button>
                    </div>
                  </div>
                  
                  <div className="p-3 border rounded-lg bg-white">
                    <div className="flex justify-between mb-1">
                      <div className="flex items-center">
                        <FileVideo className="h-4 w-4 mr-2 text-blue-500" />
                        <span className="font-medium">Bus Ride Incident</span>
                      </div>
                      <Badge variant="outline" className="bg-red-50 text-red-700">13 stares</Badge>
                    </div>
                    <div className="flex text-sm text-gray-500 mb-2">
                      <Clock className="h-3.5 w-3.5 mr-1" />
                      <span>May 22, 2025 • 5:45 PM • 4:12 duration</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <Button variant="ghost" size="sm">
                        <PieChart className="h-4 w-4 mr-1" />
                        View Analysis
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Save className="h-4 w-4 mr-1" />
                        Download
                      </Button>
                    </div>
                  </div>
                  
                  {staringData.lastRecording !== '2025-05-24 13:45' && (
                    <div className="p-3 border rounded-lg bg-white">
                      <div className="flex justify-between mb-1">
                        <div className="flex items-center">
                          <FileVideo className="h-4 w-4 mr-2 text-blue-500" />
                          <span className="font-medium">New Recording</span>
                        </div>
                        <Badge variant="outline">
                          {staringData.breastStares + staringData.otherStares} stares
                        </Badge>
                      </div>
                      <div className="flex text-sm text-gray-500 mb-2">
                        <Clock className="h-3.5 w-3.5 mr-1" />
                        <span>{staringData.lastRecording} • {formatTime(staringData.duration)} duration</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <Button variant="ghost" size="sm">
                          <PieChart className="h-4 w-4 mr-1" />
                          View Analysis
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Save className="h-4 w-4 mr-1" />
                          Download
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              
              <Alert className="bg-blue-50 border-blue-200">
                <div className="flex items-start">
                  <div className="bg-blue-100 p-1 rounded-full mr-3">
                    <Eye className="h-4 w-4 text-blue-700" />
                  </div>
                  <div>
                    <AlertTitle className="text-blue-800">Legal Evidence</AlertTitle>
                    <AlertDescription className="text-blue-700 text-sm">
                      Recordings and gaze tracking data can be exported in a court-admissible format for legal proceedings related to sexual harassment or inappropriate behavior.
                    </AlertDescription>
                  </div>
                </div>
              </Alert>
            </CardContent>
          </Card>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Safety Detection</CardTitle>
                <CardDescription>AI-powered safety insights</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <Alert className={highContrastMode ? "border-green-700 bg-green-100" : "border-green-200 bg-green-50"}>
                    <Shield className="h-4 w-4 text-green-600" />
                    <AlertTitle className="text-green-800">No threats detected</AlertTitle>
                    <AlertDescription className="text-green-700">
                      Your surroundings appear safe based on recent camera analysis.
                    </AlertDescription>
                  </Alert>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Last scan completed:</span>
                      <span className="font-medium">2 minutes ago</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Objects identified:</span>
                      <span className="font-medium">15</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>People detected:</span>
                      <span className="font-medium">0</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Suspicious activity:</span>
                      <span className="font-medium">None</span>
                    </div>
                  </div>
                  
                  <Button variant="outline" className="w-full">
                    Run Safety Scan
                  </Button>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Integration Settings</CardTitle>
                <CardDescription>Connect with other safety features</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="font-medium">Stranger Danger Alerts</Label>
                      <p className="text-sm text-gray-500">Match camera data with Stranger Danger reports</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="font-medium">SOS Integration</Label>
                      <p className="text-sm text-gray-500">Auto-record when SOS is activated</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="font-medium">Safety Circles</Label>
                      <p className="text-sm text-gray-500">Share alerts with trusted contacts</p>
                    </div>
                    <Switch />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="font-medium">Law Enforcement</Label>
                      <p className="text-sm text-gray-500">Emergency sharing with authorities</p>
                    </div>
                    <Switch />
                  </div>
                  
                  <Button variant="outline" className="w-full">
                    Manage Integrations
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EyesOn;