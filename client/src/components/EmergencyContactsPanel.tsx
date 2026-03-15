import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { AlertTriangle, Phone, Trash2, Plus, MapPin, UserCheck, UserPlus, Clock, Shield, Send, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";

// Types
interface EmergencyContact {
  id: number;
  name: string;
  phoneNumber: string;
  relationship: string;
  image?: string;
  isTracking: boolean;
  lastUpdated?: string;
  trackingEnabled: boolean;
}

interface EmergencyContactsPanelProps {
  className?: string;
}

const EmergencyContactsPanel: React.FC<EmergencyContactsPanelProps> = ({ className }) => {
  const { toast } = useToast();
  const [contacts, setContacts] = useState<EmergencyContact[]>([
    {
      id: 1,
      name: "Sara Johnson",
      phoneNumber: "+1 (555) 123-4567",
      relationship: "Sister",
      image: "https://randomuser.me/api/portraits/women/12.jpg",
      isTracking: true,
      lastUpdated: "2 minutes ago",
      trackingEnabled: true
    },
    {
      id: 2,
      name: "David Martinez",
      phoneNumber: "+1 (555) 987-6543",
      relationship: "Friend",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      isTracking: false,
      lastUpdated: "1 hour ago",
      trackingEnabled: true
    },
    {
      id: 3,
      name: "Mom",
      phoneNumber: "+1 (555) 234-5678",
      relationship: "Parent",
      image: "https://randomuser.me/api/portraits/women/65.jpg",
      isTracking: false,
      trackingEnabled: false
    }
  ]);
  
  const [isEmergencyActive, setIsEmergencyActive] = useState(false);
  const [newContact, setNewContact] = useState<Partial<EmergencyContact>>({
    name: "",
    phoneNumber: "",
    relationship: "",
    trackingEnabled: true
  });
  const [locationUpdateInterval, setLocationUpdateInterval] = useState<NodeJS.Timeout | null>(null);
  const [currentLocation, setCurrentLocation] = useState({ lat: 0, lng: 0, address: "" });
  const [userConsent, setUserConsent] = useState(false);
  
  // Simulate location updates
  useEffect(() => {
    // Simulate getting initial location
    simulateLocationUpdate();
    
    return () => {
      if (locationUpdateInterval) {
        clearInterval(locationUpdateInterval);
      }
    };
  }, []);
  
  // Start/stop location tracking based on emergency status
  useEffect(() => {
    if (isEmergencyActive) {
      // Simulate location updates every 30 seconds
      const interval = setInterval(() => {
        simulateLocationUpdate();
      }, 30000);
      setLocationUpdateInterval(interval);
      
      // Send initial emergency alert
      sendEmergencyAlert();
    } else {
      // Stop location updates
      if (locationUpdateInterval) {
        clearInterval(locationUpdateInterval);
        setLocationUpdateInterval(null);
      }
    }
    
    return () => {
      if (locationUpdateInterval) {
        clearInterval(locationUpdateInterval);
      }
    };
  }, [isEmergencyActive]);
  
  // Simulate location update
  const simulateLocationUpdate = () => {
    // Simulate a location near downtown area
    const lat = 34.0522 + (Math.random() * 0.01 - 0.005);
    const lng = -118.2437 + (Math.random() * 0.01 - 0.005);
    
    // Get address from geocoding API (simulated)
    const address = "123 Main St, Los Angeles, CA 90012";
    
    setCurrentLocation({ lat, lng, address });
    
    // If emergency is active, send location to tracking contacts
    if (isEmergencyActive) {
      sendLocationToContacts();
    }
  };
  
  // Handle emergency activation
  const toggleEmergency = () => {
    const newState = !isEmergencyActive;
    setIsEmergencyActive(newState);
    
    toast({
      title: newState ? "Emergency Mode Activated" : "Emergency Mode Deactivated",
      description: newState ? 
        "Your trusted contacts will be notified and can track your location" : 
        "Location tracking has been stopped",
      variant: newState ? "destructive" : "default",
    });
  };
  
  // Send emergency alert to contacts
  const sendEmergencyAlert = () => {
    // Get active tracking contacts
    const trackingContacts = contacts.filter(contact => contact.trackingEnabled);
    
    if (trackingContacts.length === 0) {
      toast({
        title: "No Tracking Contacts",
        description: "Add emergency contacts who can track your location",
        variant: "destructive",
      });
      return;
    }
    
    // Update contacts with tracking status
    const updatedContacts = contacts.map(contact => ({
      ...contact,
      isTracking: contact.trackingEnabled,
      lastUpdated: contact.trackingEnabled ? "Just now" : contact.lastUpdated
    }));
    
    setContacts(updatedContacts);
    
    toast({
      title: "Emergency Alert Sent",
      description: `Alert sent to ${trackingContacts.length} contact${trackingContacts.length !== 1 ? 's' : ''}`,
      variant: "default",
    });
  };
  
  // Send location updates to tracking contacts
  const sendLocationToContacts = () => {
    // Get active tracking contacts
    const trackingContacts = contacts.filter(contact => contact.isTracking);
    
    if (trackingContacts.length === 0) return;
    
    // Update contacts with last updated time
    const updatedContacts = contacts.map(contact => ({
      ...contact,
      lastUpdated: contact.isTracking ? "Just now" : contact.lastUpdated
    }));
    
    setContacts(updatedContacts);
  };
  
  // Add new contact
  const handleAddContact = () => {
    if (!newContact.name || !newContact.phoneNumber) {
      toast({
        title: "Invalid Contact",
        description: "Name and phone number are required",
        variant: "destructive",
      });
      return;
    }
    
    const newContactWithId: EmergencyContact = {
      id: contacts.length > 0 ? Math.max(...contacts.map(c => c.id)) + 1 : 1,
      name: newContact.name || "",
      phoneNumber: newContact.phoneNumber || "",
      relationship: newContact.relationship || "",
      isTracking: false,
      trackingEnabled: newContact.trackingEnabled || false
    };
    
    setContacts([...contacts, newContactWithId]);
    
    setNewContact({
      name: "",
      phoneNumber: "",
      relationship: "",
      trackingEnabled: true
    });
    
    toast({
      title: "Contact Added",
      description: `${newContactWithId.name} has been added to your emergency contacts`,
      variant: "default",
    });
  };
  
  // Delete contact
  const handleDeleteContact = (id: number) => {
    const updatedContacts = contacts.filter(contact => contact.id !== id);
    setContacts(updatedContacts);
    
    toast({
      title: "Contact Removed",
      description: "Emergency contact has been removed",
      variant: "default",
    });
  };
  
  // Toggle tracking for a contact
  const toggleContactTracking = (id: number, enabled: boolean) => {
    const updatedContacts = contacts.map(contact => 
      contact.id === id ? { ...contact, trackingEnabled: enabled } : contact
    );
    setContacts(updatedContacts);
    
    const contactName = contacts.find(c => c.id === id)?.name;
    
    toast({
      title: enabled ? "Tracking Enabled" : "Tracking Disabled",
      description: `${contactName} will ${enabled ? 'now' : 'no longer'} receive your location updates`,
      variant: "default",
    });
  };
  
  // Manually send current location
  const sendCurrentLocation = (contactId?: number) => {
    if (contactId) {
      // Send to specific contact
      const updatedContacts = contacts.map(contact => 
        contact.id === contactId ? { ...contact, lastUpdated: "Just now" } : contact
      );
      setContacts(updatedContacts);
      
      const contactName = contacts.find(c => c.id === contactId)?.name;
      
      toast({
        title: "Location Shared",
        description: `Your location has been shared with ${contactName}`,
        variant: "default",
      });
    } else {
      // Send to all tracking contacts
      const trackingContacts = contacts.filter(contact => contact.trackingEnabled);
      
      if (trackingContacts.length === 0) {
        toast({
          title: "No Tracking Contacts",
          description: "Enable tracking for at least one contact",
          variant: "destructive",
        });
        return;
      }
      
      const updatedContacts = contacts.map(contact => ({
        ...contact,
        lastUpdated: contact.trackingEnabled ? "Just now" : contact.lastUpdated
      }));
      
      setContacts(updatedContacts);
      
      toast({
        title: "Location Shared",
        description: `Your location has been shared with ${trackingContacts.length} contact${trackingContacts.length !== 1 ? 's' : ''}`,
        variant: "default",
      });
    }
  };

  return (
    <Card className={className}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2">
          <MapPin className="h-5 w-5 text-pink-500" />
          Emergency Contact Geo-Tracking
        </CardTitle>
        <CardDescription>
          Share your real-time location with trusted contacts during emergencies
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Emergency Activation Button */}
        <div className="w-full">
          <Button 
            variant={isEmergencyActive ? "destructive" : "outline"} 
            className={`w-full h-14 gap-2 ${isEmergencyActive ? 'animate-pulse' : ''}`}
            onClick={toggleEmergency}
          >
            {isEmergencyActive ? (
              <>
                <AlertTriangle className="h-5 w-5" />
                <span className="font-bold">EMERGENCY ACTIVE - TAP TO DEACTIVATE</span>
              </>
            ) : (
              <>
                <Shield className="h-5 w-5" />
                <span>Activate Emergency Location Tracking</span>
              </>
            )}
          </Button>
        </div>
        
        {/* Current Location */}
        {isEmergencyActive && (
          <div className="rounded-md border p-3 bg-pink-50">
            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-pink-500 mt-0.5" />
              <div>
                <div className="font-medium text-sm">Currently Sharing Location</div>
                <div className="text-sm text-muted-foreground">{currentLocation.address}</div>
                <div className="flex items-center gap-2 mt-2">
                  <Badge variant="outline" className="bg-white">
                    <Clock className="h-3 w-3 mr-1" /> Auto-updating
                  </Badge>
                  <Button 
                    size="sm" 
                    variant="outline"
                    className="h-7 text-xs"
                    onClick={() => sendCurrentLocation()}
                  >
                    <Send className="h-3 w-3 mr-1" /> 
                    Share Now
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* Emergency Contacts List */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-medium">Your Emergency Contacts</h3>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm" className="flex items-center gap-1">
                  <UserPlus className="h-3.5 w-3.5" />
                  <span>Add</span>
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add Emergency Contact</DialogTitle>
                  <DialogDescription>
                    Add someone you trust to receive your location during emergencies.
                  </DialogDescription>
                </DialogHeader>
                
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Name</Label>
                    <Input 
                      id="name" 
                      value={newContact.name} 
                      onChange={(e) => setNewContact({...newContact, name: e.target.value})}
                      placeholder="Contact name"
                    />
                  </div>
                  
                  <div className="grid gap-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input 
                      id="phone" 
                      value={newContact.phoneNumber} 
                      onChange={(e) => setNewContact({...newContact, phoneNumber: e.target.value})}
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                  
                  <div className="grid gap-2">
                    <Label htmlFor="relationship">Relationship</Label>
                    <Input 
                      id="relationship" 
                      value={newContact.relationship} 
                      onChange={(e) => setNewContact({...newContact, relationship: e.target.value})}
                      placeholder="Friend, Family, etc."
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="tracking">Enable Location Tracking</Label>
                      <div className="text-xs text-muted-foreground">
                        Allow this contact to receive your location
                      </div>
                    </div>
                    <Switch 
                      id="tracking"
                      checked={newContact.trackingEnabled}
                      onCheckedChange={(checked) => setNewContact({...newContact, trackingEnabled: checked})}
                    />
                  </div>
                </div>
                
                <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="outline">Cancel</Button>
                  </DialogClose>
                  <DialogClose asChild>
                    <Button onClick={handleAddContact}>Add Contact</Button>
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
          
          <div className="space-y-3">
            {contacts.length === 0 ? (
              <div className="text-center py-4 text-sm text-muted-foreground">
                No emergency contacts added yet
              </div>
            ) : (
              contacts.map((contact) => (
                <div key={contact.id} className="flex items-center justify-between p-3 border rounded-md">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      {contact.image ? (
                        <AvatarImage src={contact.image} alt={contact.name} />
                      ) : (
                        <AvatarFallback>{contact.name.charAt(0)}</AvatarFallback>
                      )}
                    </Avatar>
                    
                    <div>
                      <div className="font-medium text-sm flex items-center">
                        {contact.name}
                        {contact.isTracking && (
                          <Badge variant="outline" className="ml-2 bg-green-50 text-green-600 text-xs">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Active
                          </Badge>
                        )}
                      </div>
                      <div className="text-xs text-muted-foreground flex flex-col">
                        <span>{contact.relationship}</span>
                        <span className="flex items-center">
                          <Phone className="h-3 w-3 mr-1" /> 
                          {contact.phoneNumber}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {contact.lastUpdated && (
                      <div className="text-xs text-muted-foreground hidden md:block">
                        Updated: {contact.lastUpdated}
                      </div>
                    )}
                    
                    <div className="flex items-center">
                      <Label htmlFor={`tracking-${contact.id}`} className="sr-only">
                        Enable tracking
                      </Label>
                      <Switch 
                        id={`tracking-${contact.id}`}
                        checked={contact.trackingEnabled}
                        onCheckedChange={(checked) => toggleContactTracking(contact.id, checked)}
                        className="mr-2"
                      />
                    </div>
                    
                    <Button 
                      variant="ghost" 
                      size="icon"
                      onClick={() => handleDeleteContact(contact.id)}
                      className="h-8 w-8 text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="flex justify-between pt-0">
        <div className="text-xs text-muted-foreground">
          {contacts.filter(c => c.trackingEnabled).length} of {contacts.length} contacts enabled for tracking
        </div>
        
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => sendCurrentLocation()}
          disabled={contacts.filter(c => c.trackingEnabled).length === 0}
        >
          <Send className="h-4 w-4 mr-1" />
          Share Location Now
        </Button>
      </CardFooter>
    </Card>
  );
};

export default EmergencyContactsPanel;