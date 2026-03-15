import { FC, useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Loader2, AlertTriangle, MapPin, PhoneCall } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { SafetyEventType } from "./HapticFeedbackManager";

interface Contact {
  id: string;
  name: string;
  relationship: string;
  phone: string;
}

const SOSButton: FC = () => {
  const [open, setOpen] = useState(false);
  const [location, setLocation] = useState<GeolocationPosition | null>(null);
  const [locationLoading, setLocationLoading] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [contacts, setContacts] = useState<Contact[]>([
    { id: "1", name: "Jane Smith", relationship: "Mother", phone: "555-123-4567" },
    { id: "2", name: "John Davis", relationship: "Husband", phone: "555-987-6543" },
    { id: "3", name: "Sara Williams", relationship: "Friend", phone: "555-456-7890" }
  ]);
  const [selectedContacts, setSelectedContacts] = useState<string[]>([]);
  const [emergencyType, setEmergencyType] = useState<string>("feeling_unsafe");
  const [customMessage, setCustomMessage] = useState<string>("I don't feel safe. Please check on me.");
  const [alertAuthorities, setAlertAuthorities] = useState<boolean>(false);
  const [locationRadius, setLocationRadius] = useState<number>(100);
  
  const { toast } = useToast();

  const getLocation = () => {
    if (!navigator.geolocation) {
      setLocationError("Geolocation is not supported by your browser");
      return;
    }
    
    setLocationLoading(true);
    setLocationError(null);
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation(position);
        setLocationLoading(false);
      },
      (error) => {
        setLocationError(`Error getting location: ${error.message}`);
        setLocationLoading(false);
      },
      { enableHighAccuracy: true }
    );
  };
  
  const handleSOS = () => {
    // Start countdown from 5 seconds
    setCountdown(5);
    
    // Trigger haptic feedback for SOS countdown
    if ((window as any).triggerSafetyHaptic) {
      (window as any).triggerSafetyHaptic(SafetyEventType.SOS_COUNTDOWN);
    }
    
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev === null || prev <= 1) {
          clearInterval(timer);
          sendSOSAlert();
          return null;
        }
        
        // Trigger small haptic pulse on each countdown step
        if ((window as any).triggerLocalHaptic) {
          (window as any).triggerLocalHaptic([100, 100]);
        }
        
        return prev - 1;
      });
    }, 1000);
  };
  
  const sendSOSAlert = () => {
    // In a real app, this would send the alert via SMS, call emergency services, etc.
    const locationStr = location ? 
      `https://maps.google.com/?q=${location.coords.latitude},${location.coords.longitude}` : 
      "Location not available";
    
    // Trigger strong haptic feedback for emergency alert
    if ((window as any).triggerSafetyHaptic) {
      (window as any).triggerSafetyHaptic(SafetyEventType.SOS_ACTIVATED);
    }
    
    // Log the alert details for demonstration
    console.log({
      message: customMessage,
      location: locationStr,
      alertAuthorities,
      selectedContacts: selectedContacts.map(id => contacts.find(c => c.id === id)?.name),
      emergencyType,
      locationRadius
    });
    
    // Show confirmation toast
    toast({
      title: "SOS Alert Sent",
      description: `Emergency alert sent to ${selectedContacts.length} contacts${alertAuthorities ? " and authorities" : ""}`,
      variant: "destructive",
    });
    
    // Close the dialog
    setOpen(false);
  };
  
  const cancelSOS = () => {
    setCountdown(null);
    toast({
      title: "SOS Alert Cancelled",
      description: "Your emergency alert has been cancelled.",
    });
  };

  return (
    <>
      {/* Floating SOS Button */}
      <div className="fixed bottom-24 right-6 z-[9999]" style={{ filter: "drop-shadow(0 0 10px rgba(255,0,0,0.5))" }}>
        <Button
          className="rounded-full w-24 h-24 bg-red-600 hover:bg-red-700 border-4 border-white dark:border-gray-800"
          onClick={() => {
            setOpen(true);
            getLocation(); // Start getting location as soon as the dialog opens
          }}
          style={{
            animation: "sosButtonPulse 2s infinite"
          }}
        >
          <div className="flex flex-col items-center justify-center">
            <AlertTriangle className="h-10 w-10 text-white mb-1" />
            <span className="text-white text-xs font-bold">SOS</span>
          </div>
        </Button>
      </div>
      
      {/* SOS Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center text-red-600 flex items-center justify-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Emergency SOS Alert
            </DialogTitle>
            <DialogDescription className="text-center">
              Send an emergency alert with your location to selected contacts.
            </DialogDescription>
          </DialogHeader>
          
          {countdown !== null ? (
            <div className="space-y-4 py-4">
              <div className="text-center text-2xl font-bold">
                Sending SOS in {countdown} seconds
              </div>
              <Progress value={(5 - countdown) * 20} className="h-2" />
              <p className="text-center text-muted-foreground text-sm">
                Alert will be sent to {selectedContacts.length} contacts
                {alertAuthorities ? " and authorities" : ""}
              </p>
              <Button 
                variant="outline" 
                className="w-full mt-2" 
                onClick={cancelSOS}
              >
                Cancel SOS Alert
              </Button>
            </div>
          ) : (
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="emergency-type">Emergency Type</Label>
                <Select 
                  value={emergencyType} 
                  onValueChange={setEmergencyType}
                >
                  <SelectTrigger id="emergency-type">
                    <SelectValue placeholder="Select emergency type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="feeling_unsafe">Feeling Unsafe</SelectItem>
                    <SelectItem value="being_followed">Being Followed</SelectItem>
                    <SelectItem value="harassment">Harassment</SelectItem>
                    <SelectItem value="medical">Medical Emergency</SelectItem>
                    <SelectItem value="other">Other Emergency</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  placeholder="Message to send to your emergency contacts"
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  className="resize-none"
                  rows={2}
                />
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label htmlFor="location">Include My Location</Label>
                  {locationLoading && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
                </div>
                
                {locationError ? (
                  <div className="text-red-500 text-sm">{locationError}</div>
                ) : location ? (
                  <div className="bg-muted p-2 rounded-md text-sm flex items-start gap-2">
                    <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0 text-primary" />
                    <div>
                      <p className="font-medium">Location Available</p>
                      <p className="text-muted-foreground text-xs">
                        Lat: {location.coords.latitude.toFixed(4)}, 
                        Lng: {location.coords.longitude.toFixed(4)}
                      </p>
                    </div>
                  </div>
                ) : (
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full" 
                    onClick={getLocation}
                  >
                    <MapPin className="h-4 w-4 mr-2" />
                    Get My Location
                  </Button>
                )}
              </div>
              
              {location && (
                <div className="space-y-2">
                  <Label htmlFor="radius">Sharing Radius (meters)</Label>
                  <div className="flex gap-2 items-center">
                    <Input
                      id="radius"
                      type="range"
                      min="50"
                      max="500"
                      step="50"
                      value={locationRadius}
                      onChange={(e) => setLocationRadius(parseInt(e.target.value))}
                      className="flex-1"
                    />
                    <span className="w-12 text-center text-sm">{locationRadius}m</span>
                  </div>
                </div>
              )}
              
              <div className="space-y-2">
                <Label>Alert Emergency Contacts</Label>
                <div className="space-y-2 mt-1">
                  {contacts.map((contact) => (
                    <div key={contact.id} className="flex items-center space-x-2">
                      <Checkbox 
                        id={`contact-${contact.id}`} 
                        checked={selectedContacts.includes(contact.id)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedContacts(prev => [...prev, contact.id]);
                          } else {
                            setSelectedContacts(prev => prev.filter(id => id !== contact.id));
                          }
                        }}
                      />
                      <Label 
                        htmlFor={`contact-${contact.id}`}
                        className="flex items-center justify-between w-full cursor-pointer"
                      >
                        <span>{contact.name} ({contact.relationship})</span>
                        <span className="text-sm text-muted-foreground">{contact.phone}</span>
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="flex items-center space-x-2 pt-2">
                <Checkbox 
                  id="authorities" 
                  checked={alertAuthorities}
                  onCheckedChange={(checked) => setAlertAuthorities(!!checked)}
                />
                <Label htmlFor="authorities" className="text-sm font-medium">
                  Alert Local Authorities
                </Label>
              </div>
            </div>
          )}
          
          <DialogFooter>
            {countdown === null && (
              <Button 
                variant="destructive" 
                className="w-full" 
                onClick={handleSOS}
                disabled={selectedContacts.length === 0 && !alertAuthorities}
              >
                <PhoneCall className="h-4 w-4 mr-2" />
                {selectedContacts.length === 0 && !alertAuthorities 
                  ? "Select at least one contact" 
                  : "Send SOS Alert"}
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default SOSButton;