import { FC, useState, useEffect } from "react";
import NavBar from "@/components/NavBar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, AlertTriangle, Map, MapPin, Phone, UsersRound, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import EmergencyContactsPanel from "@/components/EmergencyContactsPanel";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

const EmergencyTracking: FC = () => {
  const { toast } = useToast();
  const [batteryLevel, setBatteryLevel] = useState(75);
  const [recentTrackingEvents, setRecentTrackingEvents] = useState([
    {
      id: 1,
      contact: "Sara Johnson",
      time: "14 minutes ago",
      eventType: "location_update",
      address: "123 Main St, Los Angeles, CA 90012"
    },
    {
      id: 2,
      contact: "Sara Johnson",
      time: "1 hour ago",
      eventType: "tracking_started",
      address: "456 Broadway Ave, Los Angeles, CA 90012"
    }
  ]);

  // Simulate battery drain
  useEffect(() => {
    const interval = setInterval(() => {
      setBatteryLevel(prev => {
        const newLevel = Math.max(prev - Math.random() * 0.5, 0);
        
        // Show low battery warning
        if (newLevel < 20 && prev >= 20) {
          toast({
            title: "Low Battery Warning",
            description: "Your device battery is low. Consider charging to maintain emergency tracking.",
            variant: "destructive",
          });
        }
        
        return newLevel;
      });
    }, 30000);
    
    return () => clearInterval(interval);
  }, []);

  // Get battery level color
  const getBatteryLevelColor = (level: number) => {
    if (level >= 50) return "bg-green-500";
    if (level >= 20) return "bg-amber-500";
    return "bg-red-500";
  };

  return (
    <div className="min-h-screen pb-24">
      <NavBar onSettingsClick={() => console.log('Settings clicked')} />
      
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col space-y-3 mb-6">
          <div className="flex items-center">
            <MapPin className="h-8 w-8 text-pink-600 mr-3" />
            <h1 className="text-2xl font-bold text-pink-600">Emergency Tracking</h1>
          </div>
          <p className="text-muted-foreground">
            Share your real-time location with trusted contacts during emergencies
          </p>
        </div>
        
        {/* Device Battery Status */}
        <Card className="mb-6 border-pink-200 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-md flex items-center">
              <Shield className="h-5 w-5 text-pink-600 mr-2" />
              Device Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm font-medium">Battery Level</span>
              <span className="text-sm font-medium">
                {Math.round(batteryLevel)}%
                {batteryLevel < 20 && (
                  <span className="text-red-500 ml-1">Low</span>
                )}
              </span>
            </div>
            <div className="h-2 rounded-full bg-gray-200">
              <div className={`h-2 rounded-full ${getBatteryLevelColor(batteryLevel)}`} style={{ 
                width: `${batteryLevel}%` 
              }}></div>
            </div>
          </CardContent>
        </Card>
        
        {/* Emergency Contacts Panel */}
        <EmergencyContactsPanel className="mb-6" />
        
        {/* Recent Tracking Activity */}
        <Card className="border-pink-200 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-md flex items-center">
              <Clock className="h-5 w-5 text-pink-600 mr-2" />
              Recent Tracking Activity
            </CardTitle>
            <CardDescription>
              History of location sharing and emergency alerts
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentTrackingEvents.length === 0 ? (
                <div className="text-center py-6 text-sm text-muted-foreground">
                  No recent tracking activity
                </div>
              ) : (
                <div className="space-y-4">
                  {recentTrackingEvents.map((event) => (
                    <div key={event.id} className="flex items-start space-x-3 pb-3 border-b last:border-0">
                      <div className="mt-0.5">
                        {event.eventType === 'location_update' ? (
                          <MapPin className="h-5 w-5 text-green-500" />
                        ) : event.eventType === 'tracking_started' ? (
                          <AlertTriangle className="h-5 w-5 text-amber-500" />
                        ) : (
                          <Phone className="h-5 w-5 text-blue-500" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between">
                          <div className="font-medium text-sm">
                            {event.eventType === 'location_update' ? 'Location Shared' : 
                             event.eventType === 'tracking_started' ? 'Tracking Started' : 'Emergency Alert'}
                          </div>
                          <div className="text-xs text-muted-foreground">{event.time}</div>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Shared with {event.contact}
                        </div>
                        {event.address && (
                          <div className="text-xs mt-1 flex items-center">
                            <MapPin className="h-3 w-3 mr-1 text-muted-foreground" />
                            {event.address}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default EmergencyTracking;