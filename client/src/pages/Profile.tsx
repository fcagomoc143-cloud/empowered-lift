import { FC, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import NavBar from "@/components/NavBar";
import { useAccessibility } from "@/lib/AccessibilityContext";

import { Button } from "@/components/ui/button";
import { useBatteryStatus } from "@/hooks/useBatteryStatus";
import { useBluetooth } from "@/hooks/useBluetooth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { 
  InfoIcon, 
  BatteryMediumIcon, 
  CalendarDaysIcon, 
  CheckIcon, 
  XIcon, 
  SparklesIcon, 
  ZapIcon, 
  StarIcon, 
  BadgeCheckIcon, 
  CrownIcon, 
  ShieldIcon,
  Settings
} from "lucide-react";
import SettingsModal from "@/components/modals/SettingsModal";
import CalendarAndTasks from "@/components/CalendarAndTasks";
import UserProfileManagement from "@/components/UserProfileManagement";
import FirmwareUpdate from "@/components/FirmwareUpdate";
import ProfessionalFittingModal from "@/components/modals/ProfessionalFittingModal";
import HapticTestingPanel from "@/components/HapticTestingPanel";
import EnhancedActivityPanel from "@/components/EnhancedActivityPanel";

const Profile: FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [isProfessionalFittingModalOpen, setIsProfessionalFittingModalOpen] = useState(false);
  const { status: batteryStatus } = useBatteryStatus();
  const { isConnected, deviceName, lastConnected } = useBluetooth();
  const { highContrastMode, toggleHighContrastMode } = useAccessibility();
  
  // Fetch user device data
  const { data: deviceData, isLoading } = useQuery({
    queryKey: ['/api/device'],
    queryFn: () => apiRequest('/api/device'),
  });
  
  // Fetch user presets
  const { data: presets, isLoading: presetsLoading } = useQuery({
    queryKey: ['/api/presets'],
    queryFn: () => apiRequest('/api/presets'),
  });

  return (
    <div className="min-h-screen pb-20">
      <NavBar onSettingsClick={() => setIsSettingsModalOpen(true)} />
      
      {/* Settings Modal */}
      <SettingsModal 
        isOpen={isSettingsModalOpen} 
        onClose={() => setIsSettingsModalOpen(false)} 
      />
      
      {/* Professional Fitting Modal */}
      <ProfessionalFittingModal 
        isOpen={isProfessionalFittingModalOpen}
        onClose={() => setIsProfessionalFittingModalOpen(false)}
      />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          
          {/* Current Setting Status Card */}
          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-medium">Current Setting</h3>
                  <p className="text-sm text-muted-foreground">Walking preset</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-lg font-bold">
                    L: <span className="text-pink-600">45%</span> | R: <span className="text-pink-600">45%</span>
                  </div>
                  <div className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-1 rounded-full">
                    Optimal for current activity
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          {/* Calendar and Tasks have been moved to Home page */}
          
          <Tabs defaultValue="device" className="w-full mt-6">
            <TabsList className="grid w-full max-w-md mx-auto mb-6 grid-cols-5">
              <TabsTrigger value="device">Device</TabsTrigger>
              <TabsTrigger value="presets">Presets</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
              <TabsTrigger value="haptic">
                <ZapIcon className="h-4 w-4 mr-1" />
                Haptic
              </TabsTrigger>
              <TabsTrigger value="subscription">Premium</TabsTrigger>
            </TabsList>
            
            <TabsContent value="device">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <InfoIcon className="h-5 w-5" />
                    Device Information
                  </CardTitle>
                  <CardDescription>Details about your connected EmpowerLift device</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-muted rounded-lg p-4">
                        <h3 className="font-medium text-sm text-muted-foreground mb-2">Device Name</h3>
                        <p className="font-semibold">{isLoading ? "Loading..." : deviceData?.name || "EmpowerLift Device"}</p>
                      </div>
                      
                      <div className="bg-muted rounded-lg p-4">
                        <h3 className="font-medium text-sm text-muted-foreground mb-2">Serial Number</h3>
                        <p className="font-semibold">{isLoading ? "Loading..." : deviceData?.deviceId || "EMPOWERLIFT-001"}</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-muted rounded-lg p-4">
                        <h3 className="font-medium text-sm text-muted-foreground mb-2">
                          <div className="flex items-center gap-1">
                            <BatteryMediumIcon className="h-4 w-4" />
                            Battery Level
                          </div>
                        </h3>
                        <div>
                          <div className="flex items-center gap-2">
                            <div className="font-semibold">{batteryStatus.level}%</div>
                            <div className="text-xs text-muted-foreground">
                              {batteryStatus.isCharging ? '(Charging)' : batteryStatus.isLow ? '(Low)' : ''}
                            </div>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                            <div 
                              className={`h-2 rounded-full ${
                                batteryStatus.isLow ? 'bg-red-500' : batteryStatus.isCharging ? 'bg-green-500' : 'bg-blue-500'
                              }`} 
                              style={{ width: `${batteryStatus.level}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-muted rounded-lg p-4">
                        <h3 className="font-medium text-sm text-muted-foreground mb-2">
                          <div className="flex items-center gap-1">
                            <CalendarDaysIcon className="h-4 w-4" />
                            Last Connected
                          </div>
                        </h3>
                        <p className="font-semibold">
                          {isConnected 
                            ? "Currently Connected" 
                            : lastConnected || (isLoading ? "Loading..." : deviceData?.lastConnected || "Never")}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              {/* Professional Fitting Section */}
              <div className="mt-6">
                <Card>
                  <CardHeader className="bg-gradient-to-r from-primary-50 to-primary-100 rounded-t-lg">
                    <CardTitle className="flex items-center gap-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-primary"
                      >
                        <path d="M12 3a4 4 0 0 0 4 4.5 4 4 0 0 0-4 4.5 4 4 0 0 0-4-4.5 4 4 0 0 0 4-4.5Z" />
                        <path d="M20 18a4 4 0 0 0-4.5-4 4 4 0 0 0-4.5 4a4 4 0 0 0 4.5 4 4 4 0 0 0 4.5-4Z" />
                        <path d="M4 18a4 4 0 0 0 4.5-4 4 4 0 0 0 4.5 4a4 4 0 0 0-4.5 4 4 4 0 0 0-4.5-4Z" />
                      </svg>
                      Professional Fitting
                    </CardTitle>
                    <CardDescription>AI-guided setup for optimal bra fitting</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <div className="space-y-4">
                      <p className="text-sm text-muted-foreground">
                        The Professional Fitting assistant uses AI to guide you through precise measurements to properly fit your EmpowerLift bra based on your unique body dimensions.
                      </p>
                      
                      <div className="bg-primary-50 rounded-lg p-4 border border-primary-100">
                        <h4 className="font-medium text-primary mb-2 flex items-center gap-1">
                          <svg 
                            xmlns="http://www.w3.org/2000/svg" 
                            width="16" 
                            height="16" 
                            viewBox="0 0 24 24" 
                            fill="none" 
                            stroke="currentColor" 
                            strokeWidth="2" 
                            strokeLinecap="round" 
                            strokeLinejoin="round"
                          >
                            <path d="m12 15 2 2 4-4" />
                            <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                            <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                          </svg>
                          Benefits of Professional Fitting:
                        </h4>
                        <ul className="space-y-2 pl-6 text-sm list-disc">
                          <li>Optimized comfort based on your exact measurements</li>
                          <li>Personalized lift settings for better weight distribution</li>
                          <li>Precise nipple reveal control with customized material tension</li>
                          <li>Better support and stability during various activities</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="border-t py-4 bg-muted/30">
                    <Button 
                      className="w-full bg-primary hover:bg-primary/90"
                      onClick={() => setIsProfessionalFittingModalOpen(true)}
                    >
                      Start Professional Fitting
                    </Button>
                  </CardFooter>
                </Card>
              </div>
              
              {/* Firmware Update Section */}
              <div className="mt-6">
                <FirmwareUpdate />
              </div>
            </TabsContent>
            
            <TabsContent value="presets">
              <Card>
                <CardHeader>
                  <CardTitle>Saved Presets</CardTitle>
                  <CardDescription>Your custom EmpowerLift settings</CardDescription>
                </CardHeader>
                <CardContent>
                  {presetsLoading ? (
                    <div className="space-y-4">
                      {[1, 2, 3].map(i => (
                        <div key={i} className="animate-pulse bg-muted rounded-lg p-4 flex items-center justify-between">
                          <div className="h-5 bg-muted-foreground/20 rounded w-1/3"></div>
                          <div className="h-8 bg-muted-foreground/20 rounded w-1/4"></div>
                        </div>
                      ))}
                    </div>
                  ) : presets?.length > 0 ? (
                    <div className="space-y-3">
                      {presets.map((preset: any) => (
                        <div key={preset.id} className="flex items-center justify-between bg-muted rounded-lg p-4">
                          <div>
                            <h3 className="font-medium">{preset.name}</h3>
                            <p className="text-sm text-muted-foreground">
                              Left: {preset.leftLift}% | Right: {preset.rightLift}%
                            </p>
                          </div>
                          <Button variant="outline" size="sm">Apply</Button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground">No presets saved yet.</p>
                      <p className="text-sm mt-2">Create presets in Manual Mode to save your favorite settings.</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="haptic">
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <ZapIcon className="h-5 w-5 text-primary" />
                      Haptic Feedback Testing
                    </CardTitle>
                    <CardDescription>Test and customize your device's haptic feedback patterns</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Your EmpowerLift device includes advanced haptic feedback for critical notifications and alerts.
                      Use this panel to test different patterns and adjust their intensity.
                    </p>
                    <HapticTestingPanel />
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <SparklesIcon className="h-5 w-5 text-primary" />
                      Enhanced Activity Detection
                    </CardTitle>
                    <CardDescription>Advanced AI-powered activity metrics and lift recommendations</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <EnhancedActivityPanel />
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            <TabsContent value="settings">
              <div className="space-y-6">
                <UserProfileManagement userId={1} />
                
                {/* Accessibility Settings Section */}
                <Card className="mt-8 border-primary/20">
                  <CardHeader className="bg-gradient-to-r from-purple-50 to-purple-100">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-600">
                        <circle cx="12" cy="12" r="10" />
                        <path d="m7 9 2 2c0-3.87 3.13-7 7-7" />
                        <path d="M17 15h-2c0 3.87-3.13 7-7 7" />
                      </svg>
                      Accessibility Settings
                    </CardTitle>
                    <CardDescription>Customize your experience for better accessibility</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-medium">High Contrast Mode</h3>
                          <p className="text-sm text-muted-foreground">
                            Increases visibility with high-contrast colors and bold outlines
                          </p>
                        </div>
                        <div>
                          <Switch 
                            id="high-contrast-mode-global" 
                            onCheckedChange={() => toggleHighContrastMode()}
                            checked={highContrastMode}
                          />
                        </div>
                      </div>
                      
                      <Separator />
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-medium">Larger Text</h3>
                          <p className="text-sm text-muted-foreground">
                            Increases font size throughout the application
                          </p>
                        </div>
                        <div>
                          <Switch 
                            id="larger-text" 
                          />
                        </div>
                      </div>
                      
                      <Separator />
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-medium">Reduced Motion</h3>
                          <p className="text-sm text-muted-foreground">
                            Minimizes animations throughout the application
                          </p>
                        </div>
                        <div>
                          <Switch 
                            id="reduced-motion" 
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                {/* Data Usage Agreement Section */}
                <Card className="mt-8 border-primary/20">
                  <CardHeader className="bg-gradient-to-r from-primary-50 to-primary-100">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <ShieldIcon className="h-5 w-5 text-primary" />
                      Data Usage Agreement
                    </CardTitle>
                    <CardDescription>
                      How EmpowerLift uses your data to improve women's experiences
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-5 space-y-4">
                    <div className="prose prose-sm max-w-none text-muted-foreground">
                      <p>
                        At EmpowerLift, we're committed to improving the quality of life for women around the world. 
                        By using our app, you agree that your non-photographic data may be anonymized and used to:
                      </p>
                      <ul className="space-y-2 mt-3">
                        <li className="flex items-start gap-2">
                          <CheckIcon className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                          <span>Enhance activity detection and personalize lift settings for women globally</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckIcon className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                          <span>Improve our AI algorithms to better understand women's unique movement patterns</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckIcon className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                          <span>Advance research on women's health, comfort, and safety</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckIcon className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                          <span>Develop new features based on real-world usage patterns</span>
                        </li>
                      </ul>
                      
                      <div className="bg-blue-50 p-4 rounded-md mt-4 text-blue-800">
                        <p className="font-medium mb-1">Important Privacy Note:</p>
                        <p>Your personal photos and images uploaded for professional fitting are never shared and remain strictly private. Only anonymized sensor data, usage patterns, and settings preferences may be used to improve our services.</p>
                      </div>
                      
                      <div className="bg-amber-50 p-4 rounded-md mt-4 text-amber-800">
                        <h4 className="font-medium">Refer a Friend Program</h4>
                        <p className="mt-1">
                          Share your experience with friends and earn subscription discounts! For each friend who signs up using your referral code, you'll receive a 10% discount on your next month's subscription (up to 50% total discount).
                        </p>
                        <div className="mt-3 flex justify-between items-center bg-white p-3 rounded-md border border-amber-200">
                          <div>
                            <p className="text-xs text-muted-foreground">Your Referral Code</p>
                            <p className="font-mono font-medium text-lg">EMPOWER-2358</p>
                          </div>
                          <Button variant="outline" size="sm" className="text-xs">
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-1">
                              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                            </svg>
                            Copy Code
                          </Button>
                        </div>
                      </div>
                    </div>
                    
                    <div className="border-t pt-4 mt-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Switch id="data-agreement" defaultChecked />
                          <Label htmlFor="data-agreement">I agree to the data usage terms</Label>
                        </div>
                        <Button variant="link" className="text-primary" size="sm">
                          Full Privacy Policy
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            <TabsContent value="subscription">
              {/* Subscription Section */}
              <div className="space-y-6">
                {/* Current Plan Status */}
                <Card>
                  <CardHeader className="bg-gradient-to-r from-violet-100 to-purple-100 rounded-t-lg">
                    <div className="flex justify-between items-center">
                      <div>
                        <CardTitle className="text-lg font-semibold">Your Current Plan</CardTitle>
                        <CardDescription>Free tier with Girls Up safety features</CardDescription>
                      </div>
                      <Badge className="bg-primary text-white py-1 px-3">Free</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-5">
                    <p className="text-sm text-muted-foreground mb-4">
                      Enhance your experience with premium features designed for ultimate comfort, 
                      protection, and personalization.
                    </p>
                    <div className="flex items-center gap-2 text-sm">
                      <ShieldIcon className="h-4 w-4 text-green-500" />
                      <span>Girls Up safety protection included in all plans</span>
                    </div>
                  </CardContent>
                </Card>
                
                {/* Subscription Plans */}
                <div className="grid gap-6 mt-8 md:grid-cols-3">
                  {/* Free Plan */}
                  <Card className="border-2 border-muted relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-muted"></div>
                    <CardHeader>
                      <CardTitle className="text-lg">Free</CardTitle>
                      <CardDescription>
                        <span className="text-xl font-semibold">$0</span>
                        <span className="text-muted-foreground">/month</span>
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2">
                          <CheckIcon className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                          <span className="text-sm">Basic lift control</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckIcon className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                          <span className="text-sm">Girls Up safety features</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckIcon className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                          <span className="text-sm">Emergency help button</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <XIcon className="h-5 w-5 text-gray-300 shrink-0 mt-0.5" />
                          <span className="text-sm text-muted-foreground">Advanced AI coaching</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <XIcon className="h-5 w-5 text-gray-300 shrink-0 mt-0.5" />
                          <span className="text-sm text-muted-foreground">Custom presets (limit 1)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <XIcon className="h-5 w-5 text-gray-300 shrink-0 mt-0.5" />
                          <span className="text-sm text-muted-foreground">Advanced activity detection</span>
                        </li>
                      </ul>
                    </CardContent>
                    <CardFooter>
                      <Button variant="outline" className="w-full">Current Plan</Button>
                    </CardFooter>
                  </Card>
                  
                  {/* Standard Plan */}
                  <Card className="border-2 border-primary relative overflow-hidden shadow-md">
                    <div className="absolute top-0 left-0 w-full h-1 bg-primary"></div>
                    <div className="absolute -right-12 -top-12 overflow-hidden">
                      <div className="bg-primary text-white text-xs px-12 py-1 rotate-45 transform origin-bottom-right">
                        Popular
                      </div>
                    </div>
                    <CardHeader>
                      <CardTitle className="text-lg">Standard</CardTitle>
                      <CardDescription>
                        <span className="text-xl font-semibold">$9.95</span>
                        <span className="text-muted-foreground">/month</span>
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2">
                          <CheckIcon className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                          <span className="text-sm">All Free features</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckIcon className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                          <span className="text-sm">Advanced AI Coaching</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckIcon className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                          <span className="text-sm">Unlimited custom presets</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckIcon className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                          <span className="text-sm">Advanced haptic feedback</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckIcon className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                          <span className="text-sm">30-day activity history</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <XIcon className="h-5 w-5 text-gray-300 shrink-0 mt-0.5" />
                          <span className="text-sm text-muted-foreground">Professional fitting</span>
                        </li>
                      </ul>
                    </CardContent>
                    <CardFooter>
                      <Button className="w-full">Upgrade Now</Button>
                    </CardFooter>
                  </Card>
                  
                  {/* Premium Plan */}
                  <Card className="border-2 border-purple-500 relative overflow-hidden bg-gradient-to-b from-white to-purple-50">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-pink-500"></div>
                    <CardHeader>
                      <CardTitle className="text-lg">Premium</CardTitle>
                      <CardDescription>
                        <span className="text-xl font-semibold">$19.95</span>
                        <span className="text-muted-foreground">/month</span>
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2">
                          <CheckIcon className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                          <span className="text-sm">All Standard features</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckIcon className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                          <span className="text-sm">Professional fitting included</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckIcon className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                          <span className="text-sm">90-day activity history</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckIcon className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                          <span className="text-sm">Premium AI features</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckIcon className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                          <span className="text-sm">Advanced sway analytics</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckIcon className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                          <span className="text-sm">Prioritized firmware updates</span>
                        </li>
                      </ul>
                    </CardContent>
                    <CardFooter>
                      <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 border-none">
                        Upgrade to Premium
                      </Button>
                    </CardFooter>
                  </Card>
                </div>
                
                {/* Special Promotions */}
                <Card className="mt-6 border-dashed border-2 border-primary/30 bg-primary/5">
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <SparklesIcon className="h-5 w-5 text-primary" />
                      <CardTitle className="text-lg">Special Offer</CardTitle>
                    </div>
                    <CardDescription>Limited time promotion available</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                      <div className="space-y-2">
                        <h3 className="font-semibold text-primary">Annual Subscription Discount</h3>
                        <p className="text-sm text-muted-foreground">
                          Get 2 months free when you sign up for an annual plan! 
                          Save up to $39.90 compared to monthly billing.
                        </p>
                      </div>
                      <Button className="shrink-0">View Annual Plans</Button>
                    </div>
                  </CardContent>
                </Card>
                
                {/* Features Comparison */}
                <Card className="mt-8">
                  <CardHeader>
                    <CardTitle className="text-lg">Feature Comparison</CardTitle>
                    <CardDescription>Compare plans in detail</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="border rounded-md overflow-hidden">
                      <table className="w-full">
                        <thead className="bg-muted/50 text-sm">
                          <tr>
                            <th className="text-left p-3 border-r font-medium">Feature</th>
                            <th className="text-center p-3 border-r font-medium">Free</th>
                            <th className="text-center p-3 border-r font-medium text-primary">Standard</th>
                            <th className="text-center p-3 font-medium text-purple-500">Premium</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y text-sm">
                          <tr className="bg-white">
                            <td className="p-3 border-r font-medium">Girls Up Safety</td>
                            <td className="text-center p-3 border-r">✓</td>
                            <td className="text-center p-3 border-r">✓</td>
                            <td className="text-center p-3">✓</td>
                          </tr>
                          <tr className="bg-muted/20">
                            <td className="p-3 border-r font-medium">Basic Lift Control</td>
                            <td className="text-center p-3 border-r">✓</td>
                            <td className="text-center p-3 border-r">✓</td>
                            <td className="text-center p-3">✓</td>
                          </tr>
                          <tr className="bg-white">
                            <td className="p-3 border-r font-medium">Custom Presets</td>
                            <td className="text-center p-3 border-r">1 max</td>
                            <td className="text-center p-3 border-r">Unlimited</td>
                            <td className="text-center p-3">Unlimited</td>
                          </tr>
                          <tr className="bg-muted/20">
                            <td className="p-3 border-r font-medium">AI Coaching</td>
                            <td className="text-center p-3 border-r">Basic</td>
                            <td className="text-center p-3 border-r">Advanced</td>
                            <td className="text-center p-3">Premium</td>
                          </tr>
                          <tr className="bg-white">
                            <td className="p-3 border-r font-medium">Activity History</td>
                            <td className="text-center p-3 border-r">7 days</td>
                            <td className="text-center p-3 border-r">30 days</td>
                            <td className="text-center p-3">90 days</td>
                          </tr>
                          <tr className="bg-muted/20">
                            <td className="p-3 border-r font-medium">Professional Fitting</td>
                            <td className="text-center p-3 border-r">$29.99</td>
                            <td className="text-center p-3 border-r">$19.99</td>
                            <td className="text-center p-3">Included</td>
                          </tr>
                          <tr className="bg-white">
                            <td className="p-3 border-r font-medium">Haptic Feedback</td>
                            <td className="text-center p-3 border-r">Basic</td>
                            <td className="text-center p-3 border-r">Advanced</td>
                            <td className="text-center p-3">Premium</td>
                          </tr>
                          <tr className="bg-muted/20">
                            <td className="p-3 border-r font-medium">Priority Support</td>
                            <td className="text-center p-3 border-r">-</td>
                            <td className="text-center p-3 border-r">Email</td>
                            <td className="text-center p-3">Email + Chat</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
                
                {/* FAQ Section */}
                <Card className="mt-8">
                  <CardHeader>
                    <CardTitle className="text-lg">Frequently Asked Questions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <h3 className="font-medium">Can I cancel my subscription at any time?</h3>
                      <p className="text-sm text-muted-foreground">
                        Yes, you can cancel your subscription at any time. Your features will remain 
                        active until the end of your current billing period.
                      </p>
                    </div>
                    <Separator />
                    <div className="space-y-2">
                      <h3 className="font-medium">Will I lose my data if I downgrade?</h3>
                      <p className="text-sm text-muted-foreground">
                        Your data will be retained, but you'll only have access to view the time period
                        covered by your new plan. Upgrading again will restore access to your historical data.
                      </p>
                    </div>
                    <Separator />
                    <div className="space-y-2">
                      <h3 className="font-medium">Is the Girls Up safety feature really included in all plans?</h3>
                      <p className="text-sm text-muted-foreground">
                        Yes, the Girls Up safety feature is included in all plans, including the free tier. 
                        Your safety is our top priority.
                      </p>
                    </div>
                    <Separator />
                    <div className="space-y-2">
                      <h3 className="font-medium">How do I upgrade to a paid plan?</h3>
                      <p className="text-sm text-muted-foreground">
                        Simply click on the "Upgrade" button under your desired plan. You'll be guided through 
                        a secure payment process to complete your subscription.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            {/* Calendar tab removed and moved to Home page */}
          </Tabs>
        </div>
      </main>
    </div>
  );
};

export default Profile;