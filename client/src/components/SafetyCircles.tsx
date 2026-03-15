import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Users, UserPlus, UserCheck, Bell, BellOff, Phone, 
  MessageSquare, Map, MapPin, Share2, Clock, Lock, Shield
} from 'lucide-react';
import { useAccessibility } from '@/lib/AccessibilityContext';

// Empty contact arrays to prevent orphaned elements
const MOCK_TRUSTED_CONTACTS: any[] = [];

const MOCK_SAFETY_GROUPS = [
  {
    id: 1,
    name: 'Family Circle',
    members: 3,
    isAdmin: true,
    lastActivity: '2025-05-24T12:30:00Z',
    emergencyEnabled: true
  },
  {
    id: 2,
    name: 'University Friends',
    members: 5,
    isAdmin: false,
    lastActivity: '2025-05-24T09:45:00Z',
    emergencyEnabled: true
  },
  {
    id: 3,
    name: 'Running Club',
    members: 8,
    isAdmin: true,
    lastActivity: '2025-05-23T16:20:00Z',
    emergencyEnabled: false
  }
];

// Helper functions
const getInitials = (name: string) => {
  return name.split(' ').map(part => part[0]).join('').toUpperCase();
};

const getStatusColor = (status: string, highContrast: boolean = false) => {
  if (highContrast) {
    if (status === 'active') return 'bg-green-700';
    if (status === 'away') return 'bg-yellow-600';
    return 'bg-gray-600';
  }
  
  if (status === 'active') return 'bg-green-500';
  if (status === 'away') return 'bg-yellow-400';
  return 'bg-gray-400';
};

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInHours = Math.round((now.getTime() - date.getTime()) / (1000 * 60 * 60));
  
  if (diffInHours < 24) {
    return `${diffInHours} hour${diffInHours !== 1 ? 's' : ''} ago`;
  }
  
  const diffInDays = Math.floor(diffInHours / 24);
  return `${diffInDays} day${diffInDays !== 1 ? 's' : ''} ago`;
};

interface SafetyCirclesProps {
  className?: string;
}

const SafetyCircles: React.FC<SafetyCirclesProps> = ({ className }) => {
  const { highContrastMode } = useAccessibility();
  const [activeTab, setActiveTab] = useState('contacts');
  const [searchQuery, setSearchQuery] = useState('');
  const [shareLocationActive, setShareLocationActive] = useState(true);
  
  // No orphaned contacts - removed all mock data
  const filteredContacts: any[] = [];
  const filteredGroups: any[] = [];
  const emergencyContacts: any[] = [];
  
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Users className="mr-2 h-5 w-5" />
          Safety Circles
        </CardTitle>
        <CardDescription>
          Connect with trusted contacts for enhanced safety and support
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Location sharing status */}
        <div className={`p-3 rounded-lg mb-4 ${highContrastMode ? 'bg-blue-100 border-2 border-blue-700' : 'bg-blue-50 border border-blue-200'}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${shareLocationActive ? (highContrastMode ? 'bg-green-700' : 'bg-green-100') : (highContrastMode ? 'bg-gray-600' : 'bg-gray-100')}`}>
                <MapPin className={`h-4 w-4 ${shareLocationActive ? (highContrastMode ? 'text-white' : 'text-green-700') : 'text-gray-500'}`} />
              </div>
              <div className="ml-3">
                <h4 className={`text-sm font-medium ${highContrastMode ? 'text-blue-900' : 'text-blue-800'}`}>
                  {shareLocationActive ? 'Location Sharing Active' : 'Location Sharing Paused'}
                </h4>
                <p className={`text-xs ${highContrastMode ? 'text-blue-800' : 'text-blue-600'}`}>
                  {shareLocationActive 
                    ? 'Your trusted contacts can see your location' 
                    : 'Your location is currently private'}
                </p>
              </div>
            </div>
            <Switch 
              checked={shareLocationActive} 
              onCheckedChange={setShareLocationActive} 
              className={highContrastMode ? 'data-[state=checked]:bg-green-700' : ''}
            />
          </div>
        </div>
        
        {/* Removed orphaned search field as requested */}
        
        {/* Tabs for contacts and groups */}
        <Tabs defaultValue="contacts" value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="contacts">Trusted Contacts</TabsTrigger>
            <TabsTrigger value="groups">Safety Groups</TabsTrigger>
          </TabsList>
          
          {/* Contacts tab */}
          <TabsContent value="contacts" className="mt-4 space-y-4">
            {filteredContacts.length > 0 ? (
              <div className="space-y-3">
                {filteredContacts.map(contact => (
                  <div key={contact.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center">
                      <div className="relative">
                        <Avatar>
                          {contact.avatar ? (
                            <AvatarImage src={contact.avatar} alt={contact.name} />
                          ) : (
                            <AvatarFallback>{getInitials(contact.name)}</AvatarFallback>
                          )}
                        </Avatar>
                        <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full ${getStatusColor(contact.status, highContrastMode)} border-2 border-white`}></div>
                      </div>
                      
                      <div className="ml-3">
                        <h4 className="text-sm font-medium flex items-center">
                          {contact.name}
                          {contact.emergencyContact && (
                            <Badge variant="outline" className="ml-2 text-xs py-0 h-5">
                              <Phone className="h-3 w-3 mr-1" />
                              Emergency
                            </Badge>
                          )}
                        </h4>
                        <div className="flex items-center text-xs text-gray-500 mt-0.5">
                          <span className="mr-2">{contact.relationship}</span>
                          <span className="flex items-center">
                            <Clock className="h-3 w-3 mr-1" />
                            Last active {formatDate(contact.lastCheckin)}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MessageSquare className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Phone className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Map className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
                
                <Button variant="outline" className="w-full">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Add New Contact
                </Button>
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Users className="h-12 w-12 mx-auto text-gray-400 mb-3" />
                <p>No contacts found matching "{searchQuery}"</p>
                <Button variant="outline" className="mt-4">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Add New Contact
                </Button>
              </div>
            )}
          </TabsContent>
          
          {/* Groups tab */}
          <TabsContent value="groups" className="mt-4 space-y-4">
            {filteredGroups.length > 0 ? (
              <div className="space-y-3">
                {filteredGroups.map(group => (
                  <div key={group.id} className="p-3 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium flex items-center">
                        {group.name}
                        {group.isAdmin && (
                          <Badge variant="outline" className="ml-2 text-xs py-0 h-5">Admin</Badge>
                        )}
                      </h4>
                      <Badge variant={group.emergencyEnabled ? "default" : "outline"} className={`${highContrastMode && group.emergencyEnabled ? 'bg-blue-700' : ''}`}>
                        {group.emergencyEnabled ? (
                          <>
                            <Bell className="h-3 w-3 mr-1" />
                            Alerts On
                          </>
                        ) : (
                          <>
                            <BellOff className="h-3 w-3 mr-1" />
                            Alerts Off
                          </>
                        )}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center text-gray-500">
                        <Users className="h-4 w-4 mr-1" />
                        {group.members} members
                        <span className="mx-2">•</span>
                        <Clock className="h-4 w-4 mr-1" />
                        Active {formatDate(group.lastActivity)}
                      </div>
                      
                      <div className="flex gap-1">
                        <Button variant="ghost" size="sm" className="h-8 px-2">
                          <MessageSquare className="h-4 w-4 mr-1" />
                          Chat
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 px-2">
                          <Map className="h-4 w-4 mr-1" />
                          Map
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
                
                <Button variant="outline" className="w-full">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Create New Group
                </Button>
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Users className="h-12 w-12 mx-auto text-gray-400 mb-3" />
                <p>No groups found matching "{searchQuery}"</p>
                <Button variant="outline" className="mt-4">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Create New Group
                </Button>
              </div>
            )}
          </TabsContent>
        </Tabs>
        
        {/* Emergency contacts section */}
        <div className={`mt-6 p-4 rounded-lg border ${highContrastMode ? 'border-2 border-red-700 bg-red-50' : 'border-red-200 bg-red-50'}`}>
          <h3 className={`text-base font-medium mb-3 flex items-center ${highContrastMode ? 'text-red-800' : 'text-red-700'}`}>
            <Shield className="mr-2 h-5 w-5" />
            Emergency Contacts
          </h3>
          
          {emergencyContacts.length > 0 ? (
            <div className="space-y-2">
              {emergencyContacts.map(contact => (
                <div key={contact.id} className="flex items-center justify-between py-2 border-b border-red-100 last:border-0">
                  <div className="flex items-center">
                    <Avatar className="h-8 w-8">
                      {contact.avatar ? (
                        <AvatarImage src={contact.avatar} alt={contact.name} />
                      ) : (
                        <AvatarFallback className="text-xs">{getInitials(contact.name)}</AvatarFallback>
                      )}
                    </Avatar>
                    <div className="ml-3">
                      <div className="text-sm font-medium">{contact.name}</div>
                      <div className="text-xs">{contact.phone}</div>
                    </div>
                  </div>
                  
                  <Button variant="ghost" size="sm" className="h-8 px-3">
                    <Phone className="h-4 w-4 mr-1" />
                    Call
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-4 text-gray-500">
              <p className="text-sm">No emergency contacts set</p>
              <Button variant="outline" size="sm" className="mt-2">
                <UserCheck className="h-4 w-4 mr-1" />
                Add Emergency Contact
              </Button>
            </div>
          )}
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <div className="flex items-center text-sm">
          <Lock className="h-4 w-4 mr-1 text-gray-500" />
          <span className="text-gray-500">Privacy Protected</span>
        </div>
        
        <Button variant="outline" size="sm">
          <Share2 className="h-4 w-4 mr-1" />
          Share Safety Status
        </Button>
      </CardFooter>
    </Card>
  );
};

export default SafetyCircles;