import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle, Clock, MapPin, Shield, Users, AlertTriangle, MessageCircle, Check, X, ChevronDown, ChevronUp, Bell, Send, BellRing } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface Contact {
  id: number;
  name: string;
  phone: string;
  email: string;
  avatar?: string;
  relationship: string;
  isEmergencyContact: boolean;
  notificationPreference: 'sms' | 'email' | 'both';
  lastCheckedIn?: string;
}

interface CheckInHistory {
  id: number;
  timestamp: string;
  location: string;
  status: 'safe' | 'help' | 'emergency';
  note?: string;
  contactsNotified: number[];
}

const SafetyCheckIn = () => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [checkInHistory, setCheckInHistory] = useState<CheckInHistory[]>([]);
  const [selectedContacts, setSelectedContacts] = useState<number[]>([]);
  const [customMessage, setCustomMessage] = useState('');
  const [isCheckingIn, setIsCheckingIn] = useState(false);
  const [autoCheckInEnabled, setAutoCheckInEnabled] = useState(false);
  const [autoCheckInInterval, setAutoCheckInInterval] = useState(30);
  const [autoCheckInTimeLeft, setAutoCheckInTimeLeft] = useState<number | null>(null);
  const [quickResponses, setQuickResponses] = useState([
    "I'm safe and heading home now.",
    "Running late, but everything is fine.",
    "At my destination safely.",
    "Need to talk, please call me when you can.",
    "Could use some company, are you free?"
  ]);
  const [activeTab, setActiveTab] = useState('check-in');
  const [lastCheckIn, setLastCheckIn] = useState<CheckInHistory | null>(null);
  const [contactSearchTerm, setContactSearchTerm] = useState('');
  const [newContact, setNewContact] = useState({
    name: '',
    phone: '',
    email: '',
    relationship: 'friend',
    isEmergencyContact: false,
    notificationPreference: 'sms' as 'sms' | 'email' | 'both'
  });
  const [showAddContact, setShowAddContact] = useState(false);
  const [checkInLocation, setCheckInLocation] = useState('');
  const [currentLocation, setCurrentLocation] = useState('');

  // Enhanced contact search with multiple criteria
  const searchFilteredContacts = contacts.filter(contact => {
    const query = contactSearchTerm.toLowerCase().trim();
    if (!query) return true;
    
    return contact.name.toLowerCase().includes(query) ||
           contact.phone.toLowerCase().includes(query) ||
           contact.email.toLowerCase().includes(query) ||
           contact.relationship.toLowerCase().includes(query) ||
           (contact.isEmergencyContact && 'emergency'.includes(query));
  });

  const { toast } = useToast();

  // Mock data for contacts
  useEffect(() => {
    // In a real app, you would fetch this from your backend
    const mockContacts: Contact[] = [
      {
        id: 1,
        name: "Emily Johnson",
        phone: "+1 (555) 123-4567",
        email: "emily.j@example.com",
        avatar: "/avatars/emily.jpg",
        relationship: "Sister",
        isEmergencyContact: true,
        notificationPreference: 'both',
        lastCheckedIn: "2025-05-24T14:30:00Z"
      },
      {
        id: 2,
        name: "Sarah Williams",
        phone: "+1 (555) 987-6543",
        email: "sarah.w@example.com",
        avatar: "/avatars/sarah.jpg",
        relationship: "Friend",
        isEmergencyContact: true,
        notificationPreference: 'sms',
        lastCheckedIn: "2025-05-24T10:15:00Z"
      },
      {
        id: 3,
        name: "Michael Chen",
        phone: "+1 (555) 456-7890",
        email: "michael.c@example.com",
        avatar: "/avatars/michael.jpg",
        relationship: "Roommate",
        isEmergencyContact: false,
        notificationPreference: 'email'
      },
      {
        id: 4,
        name: "David Rodriguez",
        phone: "+1 (555) 234-5678",
        email: "david.r@example.com",
        avatar: "/avatars/david.jpg",
        relationship: "Boyfriend",
        isEmergencyContact: true,
        notificationPreference: 'both',
        lastCheckedIn: "2025-05-24T18:45:00Z"
      },
      {
        id: 5,
        name: "Lisa Thompson",
        phone: "+1 (555) 876-5432",
        email: "lisa.t@example.com",
        avatar: "/avatars/lisa.jpg",
        relationship: "Colleague",
        isEmergencyContact: false,
        notificationPreference: 'sms'
      }
    ];

    const mockHistory: CheckInHistory[] = [
      {
        id: 1,
        timestamp: "2025-05-24T18:45:00Z",
        location: "Downtown Cafe",
        status: 'safe',
        note: "Having coffee with friends, all good!",
        contactsNotified: [1, 4]
      },
      {
        id: 2,
        timestamp: "2025-05-24T14:30:00Z",
        location: "Central Park",
        status: 'safe',
        note: "Going for a run, should be back in an hour",
        contactsNotified: [1, 2]
      },
      {
        id: 3,
        timestamp: "2025-05-24T10:15:00Z",
        location: "Gym",
        status: 'safe',
        contactsNotified: [2, 4]
      },
      {
        id: 4,
        timestamp: "2025-05-23T21:30:00Z",
        location: "Movie Theater",
        status: 'safe',
        note: "Movie just ended, heading home now",
        contactsNotified: [1, 2, 4]
      },
      {
        id: 5,
        timestamp: "2025-05-23T18:00:00Z",
        location: "Work",
        status: 'safe',
        note: "Working late tonight",
        contactsNotified: [4]
      }
    ];

    setContacts(mockContacts);
    setCheckInHistory(mockHistory);
    setLastCheckIn(mockHistory[0]);
    
    // Select emergency contacts by default
    setSelectedContacts(mockContacts.filter(c => c.isEmergencyContact).map(c => c.id));
    
    // Get current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        // In a real app, you would use reverse geocoding to get the address
        setCheckInLocation("Current Location");
      }, (error) => {
        console.error("Error getting location:", error);
        setCheckInLocation("Unknown Location");
      });
    } else {
      setCheckInLocation("Location Unavailable");
    }
  }, []);

  // Auto check-in timer
  useEffect(() => {
    let timer: NodeJS.Timeout;
    
    if (autoCheckInEnabled && autoCheckInTimeLeft !== null && autoCheckInTimeLeft > 0) {
      timer = setInterval(() => {
        setAutoCheckInTimeLeft(prev => {
          if (prev === null || prev <= 1) {
            // Perform auto check-in
            handleCheckIn('safe', true);
            return autoCheckInInterval * 60;
          }
          return prev - 1;
        });
      }, 1000);
    } else if (autoCheckInEnabled && (autoCheckInTimeLeft === null || autoCheckInTimeLeft <= 0)) {
      setAutoCheckInTimeLeft(autoCheckInInterval * 60);
    }
    
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [autoCheckInEnabled, autoCheckInTimeLeft, autoCheckInInterval]);

  // Toggle auto check-in
  const toggleAutoCheckIn = () => {
    const newState = !autoCheckInEnabled;
    setAutoCheckInEnabled(newState);
    
    if (newState) {
      setAutoCheckInTimeLeft(autoCheckInInterval * 60);
      toast({
        title: "Auto Check-In Enabled",
        description: `Will automatically check in every ${autoCheckInInterval} minutes`,
      });
    } else {
      setAutoCheckInTimeLeft(null);
      toast({
        title: "Auto Check-In Disabled",
        description: "Automatic check-ins have been turned off",
      });
    }
  };

  // Format time remaining for display
  const formatTimeRemaining = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Handle contact selection toggle
  const toggleContact = (contactId: number) => {
    setSelectedContacts(prev => 
      prev.includes(contactId) 
        ? prev.filter(id => id !== contactId)
        : [...prev, contactId]
    );
  };

  // Select all emergency contacts
  const selectEmergencyContacts = () => {
    setSelectedContacts(contacts.filter(c => c.isEmergencyContact).map(c => c.id));
  };

  // Select all contacts
  const selectAllContacts = () => {
    setSelectedContacts(contacts.map(c => c.id));
  };

  // Clear all selected contacts
  const clearSelectedContacts = () => {
    setSelectedContacts([]);
  };

  // Handle check-in
  const handleCheckIn = (status: 'safe' | 'help' | 'emergency', isAutoCheckIn: boolean = false) => {
    if (selectedContacts.length === 0) {
      toast({
        title: "No Contacts Selected",
        description: "Please select at least one contact to notify",
        variant: "destructive",
      });
      return;
    }
    
    setIsCheckingIn(true);
    
    // Simulate API call
    setTimeout(() => {
      const newCheckIn: CheckInHistory = {
        id: checkInHistory.length + 1,
        timestamp: new Date().toISOString(),
        location: checkInLocation,
        status,
        note: customMessage || undefined,
        contactsNotified: [...selectedContacts]
      };
      
      setCheckInHistory([newCheckIn, ...checkInHistory]);
      setLastCheckIn(newCheckIn);
      
      // If not an auto check-in, reset the custom message
      if (!isAutoCheckIn) {
        setCustomMessage('');
      }
      
      setIsCheckingIn(false);
      
      const contactNames = selectedContacts
        .map(id => contacts.find(c => c.id === id)?.name)
        .filter(Boolean)
        .join(', ');
      
      const statusText = status === 'safe' 
        ? 'safe' 
        : status === 'help' 
          ? 'needing assistance' 
          : 'having an emergency';
      
      toast({
        title: isAutoCheckIn ? "Auto Check-In Sent" : "Check-In Sent",
        description: `Notified ${contactNames} that you are ${statusText}`,
        variant: status === 'safe' ? "default" : status === 'help' ? "secondary" : "destructive",
      });
      
      // Reset auto check-in timer if this was a manual check-in
      if (!isAutoCheckIn && autoCheckInEnabled) {
        setAutoCheckInTimeLeft(autoCheckInInterval * 60);
      }
    }, 1500);
  };

  // Add quick response to custom message
  const addQuickResponse = (response: string) => {
    setCustomMessage(response);
  };

  // Add new contact
  const handleAddContact = () => {
    if (!newContact.name || !newContact.phone) {
      toast({
        title: "Missing Information",
        description: "Please provide at least a name and phone number",
        variant: "destructive",
      });
      return;
    }
    
    const newContactItem: Contact = {
      id: contacts.length + 1,
      ...newContact
    };
    
    setContacts([...contacts, newContactItem]);
    
    // Reset form
    setNewContact({
      name: '',
      phone: '',
      email: '',
      relationship: 'friend',
      isEmergencyContact: false,
      notificationPreference: 'sms'
    });
    
    setShowAddContact(false);
    
    toast({
      title: "Contact Added",
      description: `${newContact.name} has been added to your contacts`,
    });
  };

  // Remove duplicate declaration - already defined above with enhanced filtering

  return (
    <div className="w-full space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BellRing className="h-5 w-5 text-pink-500" />
            Safety Check-In System
          </CardTitle>
          <CardDescription>
            Keep your trusted contacts informed of your status and location
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="check-in">Check-In</TabsTrigger>
              <TabsTrigger value="contacts">Contacts</TabsTrigger>
              <TabsTrigger value="history">History</TabsTrigger>
            </TabsList>
            
            {/* Check-In Tab */}
            <TabsContent value="check-in" className="pt-4">
              <div className="space-y-6">
                {/* Quick Safety Status */}
                <div className="bg-muted/30 rounded-lg p-4">
                  <h3 className="text-sm font-medium mb-2">Quick Status Update</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <Button 
                      variant="outline" 
                      className="bg-green-50 hover:bg-green-100 text-green-800 border-green-200"
                      onClick={() => handleCheckIn('safe')}
                      disabled={isCheckingIn}
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      I'm Safe
                    </Button>
                    <Button 
                      variant="outline" 
                      className="bg-amber-50 hover:bg-amber-100 text-amber-800 border-amber-200"
                      onClick={() => handleCheckIn('help')}
                      disabled={isCheckingIn}
                    >
                      <Shield className="h-4 w-4 mr-2" />
                      Need Assistance
                    </Button>
                    <Button 
                      variant="outline" 
                      className="bg-red-50 hover:bg-red-100 text-red-800 border-red-200"
                      onClick={() => handleCheckIn('emergency')}
                      disabled={isCheckingIn}
                    >
                      <AlertTriangle className="h-4 w-4 mr-2" />
                      Emergency
                    </Button>
                  </div>
                </div>
                
                {/* Last Check-In Status */}
                {lastCheckIn && (
                  <div className="border rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-sm font-medium">Last Check-In</h3>
                        <div className="text-xs text-muted-foreground">
                          {new Date(lastCheckIn.timestamp).toLocaleString()}
                        </div>
                      </div>
                      <Badge className={
                        lastCheckIn.status === 'safe' 
                          ? 'bg-green-100 text-green-800 border-green-200' 
                          : lastCheckIn.status === 'help'
                            ? 'bg-amber-100 text-amber-800 border-amber-200'
                            : 'bg-red-100 text-red-800 border-red-200'
                      }>
                        {lastCheckIn.status === 'safe' 
                          ? 'Safe' 
                          : lastCheckIn.status === 'help'
                            ? 'Needed Help'
                            : 'Emergency'}
                      </Badge>
                    </div>
                    
                    <div className="mt-2 text-sm flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-gray-500" />
                      <span>{lastCheckIn.location}</span>
                    </div>
                    
                    {lastCheckIn.note && (
                      <div className="mt-2 text-sm">
                        <p className="text-gray-700">"{lastCheckIn.note}"</p>
                      </div>
                    )}
                    
                    <div className="mt-2 text-xs text-gray-500">
                      Notified {lastCheckIn.contactsNotified.length} contacts
                    </div>
                  </div>
                )}
                
                {/* Auto Check-In Settings */}
                <div className="border rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-primary" />
                      <h3 className="text-sm font-medium">Automatic Check-Ins</h3>
                    </div>
                    <Switch 
                      checked={autoCheckInEnabled} 
                      onCheckedChange={toggleAutoCheckIn} 
                    />
                  </div>
                  
                  {autoCheckInEnabled && (
                    <div className="mt-3 space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="text-sm">Check in every</div>
                        <select 
                          className="border rounded p-1 text-sm"
                          value={autoCheckInInterval}
                          onChange={(e) => setAutoCheckInInterval(parseInt(e.target.value))}
                        >
                          <option value="15">15 minutes</option>
                          <option value="30">30 minutes</option>
                          <option value="60">1 hour</option>
                          <option value="120">2 hours</option>
                        </select>
                      </div>
                      
                      {autoCheckInTimeLeft !== null && (
                        <div className="flex items-center justify-between text-sm">
                          <span>Next auto check-in in:</span>
                          <div className="bg-muted px-2 py-1 rounded font-mono">
                            {formatTimeRemaining(autoCheckInTimeLeft)}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
                
                {/* Contact Selection */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-medium">Notify These Contacts</h3>
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={selectEmergencyContacts}
                      >
                        Emergency
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={selectAllContacts}
                      >
                        All
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={clearSelectedContacts}
                      >
                        Clear
                      </Button>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-[200px] overflow-y-auto">
                    {contacts.map(contact => (
                      <div 
                        key={contact.id}
                        className={`border p-2 rounded-md cursor-pointer ${
                          selectedContacts.includes(contact.id) 
                            ? 'bg-primary/10 border-primary' 
                            : 'hover:bg-muted/50'
                        }`}
                        onClick={() => toggleContact(contact.id)}
                      >
                        <div className="flex items-center gap-2">
                          <div className="flex-shrink-0">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={contact.avatar} alt={contact.name} />
                              <AvatarFallback>{contact.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                            </Avatar>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <div className="font-medium text-sm truncate">{contact.name}</div>
                              {contact.isEmergencyContact && (
                                <Badge className="bg-red-100 text-red-800 text-xs">Emergency</Badge>
                              )}
                            </div>
                            <div className="text-xs text-muted-foreground truncate">{contact.relationship}</div>
                          </div>
                          <div className="flex-shrink-0">
                            {selectedContacts.includes(contact.id) ? (
                              <Check className="h-4 w-4 text-primary" />
                            ) : (
                              <div className="h-4 w-4 rounded-full border border-gray-300"></div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Custom Message */}
                <div className="space-y-2">
                  <h3 className="text-sm font-medium">Add Custom Message (Optional)</h3>
                  <Input
                    placeholder="Add a message to your check-in..."
                    value={customMessage}
                    onChange={(e) => setCustomMessage(e.target.value)}
                  />
                  
                  <div>
                    <h4 className="text-xs text-muted-foreground mb-2">Quick Messages</h4>
                    <div className="flex flex-wrap gap-2">
                      {quickResponses.map((response, index) => (
                        <Button 
                          key={index} 
                          variant="outline" 
                          size="sm" 
                          className="text-xs h-7"
                          onClick={() => addQuickResponse(response)}
                        >
                          {response}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
                
                {/* Check-In Button */}
                <Button 
                  className="w-full"
                  onClick={() => handleCheckIn('safe')}
                  disabled={isCheckingIn || selectedContacts.length === 0}
                >
                  <Send className="h-4 w-4 mr-2" />
                  {isCheckingIn ? 'Sending Check-In...' : 'Send Safe Check-In'}
                </Button>
              </div>
            </TabsContent>
            
            {/* Contacts Tab */}
            <TabsContent value="contacts" className="pt-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Input
                    placeholder="Search contacts..."
                    value={contactSearchTerm}
                    onChange={(e) => setContactSearchTerm(e.target.value)}
                    className="max-w-xs"
                  />
                  <Button 
                    size="sm" 
                    onClick={() => setShowAddContact(!showAddContact)}
                  >
                    {showAddContact ? 'Cancel' : 'Add Contact'}
                  </Button>
                </div>
                
                {/* Add Contact Form */}
                {showAddContact && (
                  <Card className="mt-4">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">Add New Contact</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid gap-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label className="text-sm font-medium">Name*</label>
                            <Input 
                              placeholder="Full name"
                              value={newContact.name}
                              onChange={(e) => setNewContact({...newContact, name: e.target.value})}
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-medium">Relationship</label>
                            <select 
                              className="w-full p-2 border rounded-md"
                              value={newContact.relationship}
                              onChange={(e) => setNewContact({...newContact, relationship: e.target.value})}
                            >
                              <option value="friend">Friend</option>
                              <option value="family">Family</option>
                              <option value="partner">Partner</option>
                              <option value="roommate">Roommate</option>
                              <option value="colleague">Colleague</option>
                              <option value="other">Other</option>
                            </select>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label className="text-sm font-medium">Phone*</label>
                            <Input 
                              placeholder="Phone number"
                              value={newContact.phone}
                              onChange={(e) => setNewContact({...newContact, phone: e.target.value})}
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-medium">Email</label>
                            <Input 
                              placeholder="Email address"
                              value={newContact.email}
                              onChange={(e) => setNewContact({...newContact, email: e.target.value})}
                            />
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label className="text-sm font-medium">Notification Preference</label>
                            <select 
                              className="w-full p-2 border rounded-md"
                              value={newContact.notificationPreference}
                              onChange={(e) => setNewContact({
                                ...newContact, 
                                notificationPreference: e.target.value as 'sms' | 'email' | 'both'
                              })}
                            >
                              <option value="sms">SMS Only</option>
                              <option value="email">Email Only</option>
                              <option value="both">Both SMS & Email</option>
                            </select>
                          </div>
                          <div className="flex items-center space-x-2 h-full pt-8">
                            <Switch 
                              id="emergency-contact"
                              checked={newContact.isEmergencyContact}
                              onCheckedChange={(checked) => setNewContact({...newContact, isEmergencyContact: checked})}
                            />
                            <label htmlFor="emergency-contact" className="text-sm font-medium">
                              Emergency Contact
                            </label>
                          </div>
                        </div>
                        
                        <div className="flex justify-end gap-2 mt-2">
                          <Button 
                            variant="outline"
                            onClick={() => setShowAddContact(false)}
                          >
                            Cancel
                          </Button>
                          <Button onClick={handleAddContact}>
                            Add Contact
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
                
                {/* Contacts List */}
                <div className="space-y-3">
                  {filteredContacts.length > 0 ? (
                    filteredContacts.map(contact => (
                      <Card key={contact.id}>
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <Avatar className="h-10 w-10">
                                <AvatarImage src={contact.avatar} alt={contact.name} />
                                <AvatarFallback>{contact.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                              </Avatar>
                              <div>
                                <div className="font-medium">{contact.name}</div>
                                <div className="text-sm text-muted-foreground">{contact.relationship}</div>
                              </div>
                            </div>
                            {contact.isEmergencyContact && (
                              <Badge className="bg-red-100 text-red-800">Emergency Contact</Badge>
                            )}
                          </div>
                          
                          <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                            <div className="flex items-center gap-2">
                              <div className="font-medium">Phone:</div>
                              <div>{contact.phone}</div>
                            </div>
                            {contact.email && (
                              <div className="flex items-center gap-2">
                                <div className="font-medium">Email:</div>
                                <div>{contact.email}</div>
                              </div>
                            )}
                          </div>
                          
                          <div className="mt-3 flex justify-between items-center">
                            <div className="text-xs text-muted-foreground">
                              Notifications: {
                                contact.notificationPreference === 'sms'
                                  ? 'SMS Only'
                                  : contact.notificationPreference === 'email'
                                    ? 'Email Only'
                                    : 'SMS & Email'
                              }
                            </div>
                            {contact.lastCheckedIn && (
                              <div className="text-xs text-muted-foreground">
                                Last notified: {new Date(contact.lastCheckedIn).toLocaleString()}
                              </div>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      {contactSearchTerm
                        ? "No contacts match your search"
                        : "No contacts yet. Add your first contact to get started."}
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>
            
            {/* History Tab */}
            <TabsContent value="history" className="pt-4">
              <div className="space-y-4">
                {checkInHistory.length > 0 ? (
                  checkInHistory.map(checkIn => {
                    const notifiedContacts = contacts.filter(contact => 
                      checkIn.contactsNotified.includes(contact.id)
                    );
                    
                    return (
                      <Card key={checkIn.id}>
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between">
                            <div>
                              <div className="font-medium">{new Date(checkIn.timestamp).toLocaleString()}</div>
                              <div className="text-sm flex items-center gap-1 mt-1">
                                <MapPin className="h-3 w-3 text-gray-500" />
                                <span>{checkIn.location}</span>
                              </div>
                            </div>
                            <Badge className={
                              checkIn.status === 'safe' 
                                ? 'bg-green-100 text-green-800 border-green-200' 
                                : checkIn.status === 'help'
                                  ? 'bg-amber-100 text-amber-800 border-amber-200'
                                  : 'bg-red-100 text-red-800 border-red-200'
                            }>
                              {checkIn.status === 'safe' 
                                ? 'Safe' 
                                : checkIn.status === 'help'
                                  ? 'Needed Help'
                                  : 'Emergency'}
                            </Badge>
                          </div>
                          
                          {checkIn.note && (
                            <div className="mt-3 text-sm">
                              <p className="text-gray-700">"{checkIn.note}"</p>
                            </div>
                          )}
                          
                          <div className="mt-3">
                            <div className="text-xs font-medium mb-1">Notified Contacts:</div>
                            <div className="flex flex-wrap gap-2">
                              {notifiedContacts.map(contact => (
                                <div 
                                  key={contact.id}
                                  className="flex items-center gap-1 bg-muted px-2 py-1 rounded-full text-xs"
                                >
                                  <Avatar className="h-4 w-4">
                                    <AvatarImage src={contact.avatar} alt={contact.name} />
                                    <AvatarFallback>{contact.name.substring(0, 1).toUpperCase()}</AvatarFallback>
                                  </Avatar>
                                  <span>{contact.name}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    No check-in history yet
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
      
      {/* Quick Access Floating Button */}
      <div className="fixed bottom-24 right-6 shadow-lg rounded-full">
        <div className="relative">
          <Button 
            size="lg"
            className="h-16 w-16 rounded-full bg-pink-600 hover:bg-pink-700 shadow-lg"
            onClick={() => {
              setActiveTab('check-in');
              toast({
                title: "Quick Access",
                description: "You can now send a safety check-in quickly",
              });
            }}
          >
            <BellRing className="h-8 w-8" />
          </Button>
          
          {autoCheckInEnabled && autoCheckInTimeLeft !== null && (
            <div className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full h-6 w-6 flex items-center justify-center">
              {Math.ceil(autoCheckInTimeLeft / 60)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SafetyCheckIn;