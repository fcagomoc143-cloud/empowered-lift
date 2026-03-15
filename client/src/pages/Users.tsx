import { FC, useState, useEffect } from "react";
import NavBar from "@/components/NavBar";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Award, 
  Star, 
  MessageCircle, 
  Search, 
  Filter, 
  Heart, 
  Settings, 
  Send, 
  Share2, 
  UserPlus, 
  Users as UsersIcon, 
  Image, 
  ChevronRight,
  Edit,
  Mail,
  MapPin,
  Calendar,
  Activity
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Import user profile images
import userProfile1 from "@/assets/user-profile-1.jpg";
import userProfile2 from "@/assets/user-profile-2.jpg";

// User profile interface
interface UserProfile {
  id: number;
  name: string;
  image: string;
  age: number;
  location: string;
  memberSince: string;
  favoriteSettings: { left: number; right: number };
  favoriteActivity: string;
  testimonial: string;
  achievements: string[];
  isPublic: boolean;
  bio: string;
  interests: string[];
}

// Message interface
interface Message {
  id: number;
  senderId: number;
  receiverId: number;
  text: string;
  timestamp: Date;
  read: boolean;
}

const Users: FC = () => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("browse");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterActivity, setFilterActivity] = useState<string | null>(null);
  const [selectedUser, setSelectedUser] = useState<UserProfile | null>(null);
  const [showMessageDialog, setShowMessageDialog] = useState(false);
  const [messageText, setMessageText] = useState("");
  const [editMode, setEditMode] = useState(false);
  const [showMyMessages, setShowMyMessages] = useState(false);
  const [currentChat, setCurrentChat] = useState<number | null>(null);
  
  // Mock user list based on the provided images
  const [users, setUsers] = useState<UserProfile[]>([
    {
      id: 1,
      name: "Sophia Martinez",
      image: userProfile2,
      age: 28,
      location: "New York, NY",
      memberSince: "March 2025",
      favoriteSettings: { left: 35, right: 38 },
      favoriteActivity: "Yoga",
      testimonial: "EmpowerLift has completely transformed my comfort throughout the day. The adjustable lift settings give me perfect support during my yoga sessions!",
      achievements: ["Posture Pro", "Comfort Queen", "30-Day Streak"],
      isPublic: true,
      bio: "Yoga instructor and wellness advocate passionate about helping women find comfort and confidence in their bodies. I've been using EmpowerLift for 3 months now and can't imagine going back!",
      interests: ["Yoga", "Meditation", "Hiking", "Plant-based cooking"]
    },
    {
      id: 2,
      name: "Emma Wilson",
      image: userProfile1,
      age: 31,
      location: "Los Angeles, CA",
      memberSince: "January 2025",
      favoriteSettings: { left: 42, right: 40 },
      favoriteActivity: "Running",
      testimonial: "As a runner, I've always struggled with finding the right support. EmpowerLift has been a game-changer for my morning runs and throughout my workday.",
      achievements: ["5K Champion", "Perfect Balance", "Early Adopter"],
      isPublic: true,
      bio: "Marathon runner and fitness enthusiast. When I'm not training, I'm helping other women find the right sports gear for their active lifestyle. EmpowerLift has been revolutionary for my running routine!",
      interests: ["Running", "Marathon training", "Fitness coaching", "Outdoor sports"]
    },
    // Mock current user
    {
      id: 3,
      name: "Sarah Johnson",
      image: "",
      age: 29,
      location: "Chicago, IL",
      memberSince: "April 2025",
      favoriteSettings: { left: 30, right: 32 },
      favoriteActivity: "Cycling",
      testimonial: "EmpowerLift gives me the perfect balance of support and comfort for both my cycling sessions and daily wear.",
      achievements: ["New Member", "Settings Expert"],
      isPublic: false,
      bio: "Cycling enthusiast and software developer. Always on the lookout for tech that improves everyday life. EmpowerLift has been a surprising discovery that's made a big difference in my comfort!",
      interests: ["Cycling", "Technology", "Coffee brewing", "Reading"]
    }
  ]);

  // Mock messages
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      senderId: 1,
      receiverId: 3,
      text: "Hi Sarah! I noticed you're new to EmpowerLift. How are you liking it so far?",
      timestamp: new Date(2025, 3, 20, 14, 35),
      read: true
    },
    {
      id: 2,
      senderId: 3,
      receiverId: 1,
      text: "Hi Sophia! I'm loving it! The adjustable settings are amazing. I'm still figuring out the perfect balance for cycling though.",
      timestamp: new Date(2025, 3, 20, 15, 42),
      read: true
    },
    {
      id: 3,
      senderId: 1,
      receiverId: 3,
      text: "I'd be happy to share my yoga presets with you! They might work well for cycling too since both need good posture support.",
      timestamp: new Date(2025, 3, 20, 16, 15),
      read: false
    },
    {
      id: 4,
      senderId: 2,
      receiverId: 3,
      text: "Hey there! Welcome to the EmpowerLift community! I saw you're into cycling - have you tried the activity-specific preset feature yet?",
      timestamp: new Date(2025, 3, 21, 9, 10),
      read: false
    }
  ]);

  // Current user (in a real app, this would come from auth context)
  const currentUser = users.find(user => user.id === 3);
  
  // Filter users based on search and activity
  const filteredUsers = users.filter(user => {
    // Exclude current user
    if (user.id === currentUser?.id) return false;
    
    // Only show public profiles
    if (!user.isPublic) return false;
    
    // Apply search filter
    if (searchQuery && !user.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    
    // Apply activity filter
    if (filterActivity && user.favoriteActivity !== filterActivity) {
      return false;
    }
    
    return true;
  });

  // Get conversations for current user
  const conversations = users.filter(user => {
    return messages.some(m => 
      (m.senderId === currentUser?.id && m.receiverId === user.id) || 
      (m.receiverId === currentUser?.id && m.senderId === user.id)
    );
  });

  // Get messages for current chat
  const chatMessages = messages.filter(m => 
    (m.senderId === currentUser?.id && m.receiverId === currentChat) || 
    (m.receiverId === currentUser?.id && m.senderId === currentChat)
  ).sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());

  // Get unread message count
  const unreadCount = messages.filter(m => 
    m.receiverId === currentUser?.id && !m.read
  ).length;

  // Handle send message
  const handleSendMessage = () => {
    if (!messageText.trim() || !selectedUser) return;
    
    const newMessage: Message = {
      id: messages.length + 1,
      senderId: currentUser?.id || 3,
      receiverId: selectedUser.id,
      text: messageText,
      timestamp: new Date(),
      read: false
    };
    
    setMessages([...messages, newMessage]);
    setMessageText("");
    
    toast({
      title: "Message Sent",
      description: `Your message to ${selectedUser.name} has been sent.`,
    });
    
    setShowMessageDialog(false);
  };

  // Handle chat message send
  const handleChatSend = () => {
    if (!messageText.trim() || !currentChat) return;
    
    const newMessage: Message = {
      id: messages.length + 1,
      senderId: currentUser?.id || 3,
      receiverId: currentChat,
      text: messageText,
      timestamp: new Date(),
      read: false
    };
    
    setMessages([...messages, newMessage]);
    setMessageText("");
  };

  // Mark messages as read when opening a chat
  useEffect(() => {
    if (currentChat) {
      setMessages(prev => prev.map(m => 
        m.senderId === currentChat && m.receiverId === currentUser?.id && !m.read
          ? { ...m, read: true }
          : m
      ));
    }
  }, [currentChat]);

  // Toggle profile visibility
  const toggleProfileVisibility = () => {
    if (currentUser) {
      setUsers(prev => prev.map(user => 
        user.id === currentUser.id 
          ? { ...user, isPublic: !user.isPublic }
          : user
      ));
      
      toast({
        title: `Profile ${currentUser.isPublic ? 'Hidden' : 'Public'}`,
        description: currentUser.isPublic 
          ? "Your profile is now hidden from other users." 
          : "Your profile is now visible to other users.",
      });
    }
  };

  // Update user profile
  const updateUserProfile = (updatedProfile: Partial<UserProfile>) => {
    if (currentUser) {
      setUsers(prev => prev.map(user => 
        user.id === currentUser.id 
          ? { ...user, ...updatedProfile }
          : user
      ));
      
      setEditMode(false);
      
      toast({
        title: "Profile Updated",
        description: "Your profile changes have been saved.",
      });
    }
  };

  // Share profile
  const shareProfile = () => {
    toast({
      title: "Profile Shared",
      description: "A link to your profile has been copied to clipboard.",
    });
  };

  // Apply user settings
  const applyUserSettings = (user: UserProfile) => {
    toast({
      title: `Applied ${user.name}'s settings`,
      description: `Left: ${user.favoriteSettings.left}%, Right: ${user.favoriteSettings.right}%`,
    });
  };

  // Format date for messages
  const formatMessageDate = (date: Date) => {
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else if (diffDays === 1) {
      return 'Yesterday';
    } else if (diffDays < 7) {
      return date.toLocaleDateString([], { weekday: 'short' });
    } else {
      return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
    }
  };

  return (
    <div className="min-h-screen pb-24">
      <NavBar onSettingsClick={() => console.log('Settings clicked')} />
      
      <main className="container mx-auto px-4 py-6 pb-16">
        <h1 className="text-2xl font-bold mb-6 flex items-center text-pink-600">
          <UsersIcon className="h-6 w-6 mr-2" />
          Users Community
        </h1>
        
        <Tabs defaultValue={activeTab} value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-3 mb-4">
            <TabsTrigger value="browse">Browse Users</TabsTrigger>
            <TabsTrigger value="profile">My Profile</TabsTrigger>
            <TabsTrigger value="messages" className="relative">
              Messages
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </TabsTrigger>
          </TabsList>
          
          {/* Browse Users Tab */}
          <TabsContent value="browse" className="space-y-4">
            <div className="bg-white p-4 rounded-lg shadow-sm border mb-4">
              <div className="flex gap-2 mb-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input 
                    placeholder="Search users..." 
                    className="pl-9"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="flex items-center">
                      <Filter className="h-4 w-4 mr-2" />
                      Filter
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Filter Users</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 mt-2">
                      <div>
                        <Label>Favorite Activity</Label>
                        <div className="grid grid-cols-2 gap-2 mt-2">
                          {["Yoga", "Running", "Cycling", "Dance", "Weightlifting", "Pilates"].map(activity => (
                            <Button 
                              key={activity}
                              variant={filterActivity === activity ? "default" : "outline"}
                              className={filterActivity === activity ? "bg-pink-600" : ""}
                              onClick={() => setFilterActivity(filterActivity === activity ? null : activity)}
                            >
                              {activity}
                            </Button>
                          ))}
                        </div>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button 
                        variant="outline" 
                        onClick={() => setFilterActivity(null)}
                      >
                        Clear Filters
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
              
              <p className="text-sm text-gray-500">
                Showing {filteredUsers.length} EmpowerLift users
                {filterActivity ? ` who enjoy ${filterActivity}` : ""}
                {searchQuery ? ` matching "${searchQuery}"` : ""}
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredUsers.map(user => (
                <Card key={user.id} className="overflow-hidden">
                  <div className="flex flex-col sm:flex-row">
                    <div className="w-full sm:w-2/5 relative">
                      <img 
                        src={user.image} 
                        alt={user.name} 
                        className="w-full h-48 sm:h-full object-cover"
                      />
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                        <h3 className="text-white font-semibold">{user.name}</h3>
                        <p className="text-white/80 text-sm flex items-center">
                          <MapPin className="h-3 w-3 mr-1" />
                          {user.location}
                        </p>
                      </div>
                    </div>
                    
                    <CardContent className="p-4 flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-500 flex items-center">
                          <Calendar className="h-3 w-3 mr-1" />
                          Member since {user.memberSince}
                        </span>
                        <span className="bg-pink-100 text-pink-800 text-xs px-2 py-1 rounded-full flex items-center">
                          <Activity className="h-3 w-3 mr-1" />
                          {user.favoriteActivity}
                        </span>
                      </div>
                      
                      <p className="text-sm text-gray-700 mb-3">{user.testimonial}</p>
                      
                      <div className="mb-3">
                        <h4 className="text-xs uppercase tracking-wider text-gray-500 mb-1">Favorite Lift Settings</h4>
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center">
                            <span className="text-sm font-semibold text-gray-800">Left:</span>
                            <span className="ml-1 text-sm text-gray-600">{user.favoriteSettings.left}%</span>
                          </div>
                          <div className="flex items-center">
                            <span className="text-sm font-semibold text-gray-800">Right:</span>
                            <span className="ml-1 text-sm text-gray-600">{user.favoriteSettings.right}%</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="mb-4">
                        <h4 className="text-xs uppercase tracking-wider text-gray-500 mb-1 flex items-center">
                          <Award className="h-3 w-3 mr-1 text-pink-500" />
                          Achievements
                        </h4>
                        <div className="flex flex-wrap gap-1">
                          {user.achievements.map((achievement, index) => (
                            <span 
                              key={index} 
                              className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full"
                            >
                              {achievement}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div className="flex space-x-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="text-pink-600 border-pink-200 hover:bg-pink-50"
                          onClick={() => applyUserSettings(user)}
                        >
                          <Star className="h-3 w-3 mr-1" />
                          Apply Settings
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="text-blue-600 border-blue-200 hover:bg-blue-50"
                          onClick={() => {
                            setSelectedUser(user);
                            setShowMessageDialog(true);
                          }}
                        >
                          <MessageCircle className="h-3 w-3 mr-1" />
                          Message
                        </Button>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              ))}
            </div>
            
            {filteredUsers.length === 0 && (
              <div className="text-center p-8 bg-gray-50 rounded-lg border border-dashed">
                <UsersIcon className="h-12 w-12 mx-auto text-gray-300 mb-2" />
                <h3 className="text-lg font-medium text-gray-600 mb-1">No users found</h3>
                <p className="text-gray-500 text-sm max-w-md mx-auto">
                  {searchQuery || filterActivity ? 
                    "Try adjusting your search or filters to find more EmpowerLift users." :
                    "There are no public profiles to display at this time."}
                </p>
              </div>
            )}
          </TabsContent>
          
          {/* My Profile Tab */}
          <TabsContent value="profile">
            {currentUser && (
              <div className="space-y-4">
                <Card>
                  <CardHeader className="pb-0">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center space-x-4">
                        <Avatar className="h-16 w-16 border-2 border-pink-200">
                          {currentUser.image ? (
                            <AvatarImage src={currentUser.image} alt={currentUser.name} />
                          ) : (
                            <AvatarFallback className="bg-pink-100 text-pink-600 text-xl">
                              {currentUser.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          )}
                        </Avatar>
                        <div>
                          <CardTitle>{currentUser.name}</CardTitle>
                          <CardDescription className="flex items-center mt-1">
                            <MapPin className="h-3 w-3 mr-1" />
                            {currentUser.location}
                          </CardDescription>
                        </div>
                      </div>
                      
                      <div className="flex space-x-2">
                        <Button 
                          variant="outline" 
                          className="h-8 text-gray-500"
                          onClick={shareProfile}
                        >
                          <Share2 className="h-4 w-4 mr-1" />
                          Share
                        </Button>
                        
                        <Button 
                          variant={editMode ? "default" : "outline"}
                          className={`h-8 ${editMode ? "bg-pink-600" : "text-pink-600 border-pink-200"}`}
                          onClick={() => setEditMode(!editMode)}
                        >
                          <Edit className="h-4 w-4 mr-1" />
                          {editMode ? "Save" : "Edit"}
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="pt-6">
                    <div className="space-y-6">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center space-x-2">
                          <h3 className="font-semibold">Public Profile</h3>
                          <Badge variant={currentUser.isPublic ? "default" : "outline"} className={currentUser.isPublic ? "bg-green-100 text-green-700 hover:bg-green-100" : "bg-transparent text-gray-500"}>
                            {currentUser.isPublic ? "Visible" : "Hidden"}
                          </Badge>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-gray-600">
                            {currentUser.isPublic ? "Your profile is visible to other users" : "Your profile is hidden"}
                          </span>
                          <Switch 
                            checked={currentUser.isPublic} 
                            onCheckedChange={toggleProfileVisibility}
                          />
                        </div>
                      </div>
                      
                      <Separator />
                      
                      <div>
                        <h3 className="text-sm font-semibold mb-1 uppercase tracking-wider text-gray-500">About Me</h3>
                        {editMode ? (
                          <Textarea 
                            placeholder="Tell other users about yourself..."
                            defaultValue={currentUser.bio}
                            className="resize-none"
                            rows={4}
                            onChange={(e) => updateUserProfile({ bio: e.target.value })}
                          />
                        ) : (
                          <p className="text-gray-700">{currentUser.bio || "No bio provided."}</p>
                        )}
                      </div>
                      
                      <div>
                        <h3 className="text-sm font-semibold mb-2 uppercase tracking-wider text-gray-500">Interests</h3>
                        {editMode ? (
                          <div className="space-y-2">
                            <div className="flex flex-wrap gap-2">
                              {currentUser.interests.map((interest, index) => (
                                <Badge 
                                  key={index} 
                                  variant="outline"
                                  className="px-3 py-1 border-pink-200 text-pink-700 bg-pink-50"
                                >
                                  {interest}
                                </Badge>
                              ))}
                            </div>
                            <Input 
                              placeholder="Add new interest (press Enter to add)"
                              className="mt-2"
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' && e.currentTarget.value.trim()) {
                                  e.preventDefault();
                                  const newInterests = [...currentUser.interests, e.currentTarget.value.trim()];
                                  updateUserProfile({ interests: newInterests });
                                  e.currentTarget.value = '';
                                }
                              }}
                            />
                          </div>
                        ) : (
                          <div className="flex flex-wrap gap-2">
                            {currentUser.interests.map((interest, index) => (
                              <Badge 
                                key={index} 
                                variant="outline"
                                className="px-3 py-1 border-pink-200 text-pink-700 bg-pink-50"
                              >
                                {interest}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>
                      
                      <div>
                        <h3 className="text-sm font-semibold mb-2 uppercase tracking-wider text-gray-500">My Favorite Activity</h3>
                        {editMode ? (
                          <div className="grid grid-cols-3 gap-2">
                            {["Yoga", "Running", "Cycling", "Dance", "Weightlifting", "Pilates"].map(activity => (
                              <Button 
                                key={activity}
                                variant={currentUser.favoriteActivity === activity ? "default" : "outline"}
                                className={currentUser.favoriteActivity === activity ? "bg-pink-600" : ""}
                                onClick={() => updateUserProfile({ favoriteActivity: activity })}
                              >
                                {activity}
                              </Button>
                            ))}
                          </div>
                        ) : (
                          <Badge className="bg-pink-100 text-pink-800 py-1 px-3">
                            {currentUser.favoriteActivity}
                          </Badge>
                        )}
                      </div>
                      
                      <div>
                        <h3 className="text-sm font-semibold mb-2 uppercase tracking-wider text-gray-500">My Favorite Lift Settings</h3>
                        <div className="flex items-center space-x-8">
                          <div>
                            <span className="text-sm text-gray-500">Left Lift</span>
                            <div className="text-2xl font-semibold text-pink-600">{currentUser.favoriteSettings.left}%</div>
                          </div>
                          <div>
                            <span className="text-sm text-gray-500">Right Lift</span>
                            <div className="text-2xl font-semibold text-pink-600">{currentUser.favoriteSettings.right}%</div>
                          </div>
                          {editMode && (
                            <div className="flex items-center space-x-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => updateUserProfile({ 
                                  favoriteSettings: { 
                                    left: currentUser.favoriteSettings.left - 5 > 0 ? currentUser.favoriteSettings.left - 5 : 0,
                                    right: currentUser.favoriteSettings.right
                                  }
                                })}
                              >
                                L-
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => updateUserProfile({ 
                                  favoriteSettings: { 
                                    left: currentUser.favoriteSettings.left + 5 < 100 ? currentUser.favoriteSettings.left + 5 : 100,
                                    right: currentUser.favoriteSettings.right
                                  }
                                })}
                              >
                                L+
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => updateUserProfile({ 
                                  favoriteSettings: { 
                                    left: currentUser.favoriteSettings.left,
                                    right: currentUser.favoriteSettings.right - 5 > 0 ? currentUser.favoriteSettings.right - 5 : 0
                                  }
                                })}
                              >
                                R-
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => updateUserProfile({ 
                                  favoriteSettings: { 
                                    left: currentUser.favoriteSettings.left,
                                    right: currentUser.favoriteSettings.right + 5 < 100 ? currentUser.favoriteSettings.right + 5 : 100
                                  }
                                })}
                              >
                                R+
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <div>
                        <h3 className="text-sm font-semibold mb-2 uppercase tracking-wider text-gray-500 flex items-center">
                          <Award className="h-4 w-4 mr-1 text-pink-500" />
                          My Achievements
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {currentUser.achievements.map((achievement, index) => (
                            <Badge 
                              key={index} 
                              className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-3 py-1"
                            >
                              {achievement}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      
                      {editMode && (
                        <div className="flex justify-end space-x-2 pt-4">
                          <Button 
                            variant="outline" 
                            onClick={() => setEditMode(false)}
                          >
                            Cancel
                          </Button>
                          <Button 
                            onClick={() => setEditMode(false)}
                            className="bg-pink-600"
                          >
                            Save Profile
                          </Button>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Upload Profile Photo</CardTitle>
                    <CardDescription>
                      Choose a photo that represents you to other EmpowerLift users
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-lg">
                      <div className="text-center">
                        <Image className="h-10 w-10 text-gray-400 mx-auto mb-2" />
                        <h3 className="text-gray-700 font-medium mb-1">Upload Photo</h3>
                        <p className="text-gray-500 text-sm mb-3">Drag and drop or click to select</p>
                        <input type="file" className="hidden" id="photo-upload" />
                        <label htmlFor="photo-upload">
                          <Button variant="outline" className="cursor-pointer">Select Photo</Button>
                        </label>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>
          
          {/* Messages Tab */}
          <TabsContent value="messages">
            <Card className="h-[600px] flex flex-col overflow-hidden">
              <CardHeader className="py-3 px-4 border-b">
                <div className="flex justify-between items-center">
                  <CardTitle className="text-lg flex items-center">
                    <MessageCircle className="h-5 w-5 mr-2 text-pink-500" />
                    Messages
                  </CardTitle>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowMyMessages(!showMyMessages)}
                  >
                    {showMyMessages ? "Back to Conversations" : "View All Messages"}
                  </Button>
                </div>
              </CardHeader>
              
              <div className="flex h-full">
                {/* Conversations List */}
                {!showMyMessages && !currentChat && (
                  <CardContent className="p-0 flex-1">
                    {conversations.length > 0 ? (
                      <ScrollArea className="h-[526px]">
                        <div className="divide-y">
                          {conversations.map(conversation => {
                            // Get the last message in this conversation
                            const lastMessage = [...messages]
                              .filter(m => 
                                (m.senderId === currentUser?.id && m.receiverId === conversation.id) || 
                                (m.receiverId === currentUser?.id && m.senderId === conversation.id)
                              )
                              .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())[0];
                              
                            // Calculate unread count for this conversation
                            const conversationUnread = messages.filter(m => 
                              m.senderId === conversation.id && 
                              m.receiverId === currentUser?.id && 
                              !m.read
                            ).length;
                            
                            return (
                              <div 
                                key={conversation.id} 
                                className="flex items-center p-4 hover:bg-gray-50 cursor-pointer"
                                onClick={() => setCurrentChat(conversation.id)}
                              >
                                <Avatar className="h-12 w-12 mr-3">
                                  {conversation.image ? (
                                    <AvatarImage src={conversation.image} alt={conversation.name} />
                                  ) : (
                                    <AvatarFallback className="bg-pink-100 text-pink-600">
                                      {conversation.name.split(' ').map(n => n[0]).join('')}
                                    </AvatarFallback>
                                  )}
                                </Avatar>
                                
                                <div className="flex-1 min-w-0">
                                  <div className="flex justify-between items-center mb-1">
                                    <h4 className="font-medium truncate">{conversation.name}</h4>
                                    <span className="text-xs text-gray-500">
                                      {lastMessage && formatMessageDate(lastMessage.timestamp)}
                                    </span>
                                  </div>
                                  
                                  <p className="text-sm text-gray-600 truncate">
                                    {lastMessage && (
                                      lastMessage.senderId === currentUser?.id ? 
                                        `You: ${lastMessage.text}` : 
                                        lastMessage.text
                                    )}
                                  </p>
                                </div>
                                
                                {conversationUnread > 0 && (
                                  <div className="ml-2 bg-pink-500 text-white rounded-full h-5 w-5 flex items-center justify-center text-xs">
                                    {conversationUnread}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </ScrollArea>
                    ) : (
                      <div className="h-full flex items-center justify-center">
                        <div className="text-center p-8">
                          <MessageCircle className="h-12 w-12 mx-auto text-gray-300 mb-2" />
                          <h3 className="text-lg font-medium text-gray-600 mb-1">No conversations yet</h3>
                          <p className="text-gray-500 text-sm max-w-md mx-auto mb-4">
                            Start chatting with other EmpowerLift users to share tips and experiences
                          </p>
                          <Button
                            onClick={() => setActiveTab("browse")}
                            className="bg-pink-600"
                          >
                            <UserPlus className="h-4 w-4 mr-2" />
                            Find Users
                          </Button>
                        </div>
                      </div>
                    )}
                  </CardContent>
                )}
                
                {/* Messages View */}
                {(showMyMessages || currentChat) && (
                  <div className="flex-1 flex flex-col">
                    {/* Chat Header */}
                    {currentChat && (
                      <div className="border-b px-4 py-3 flex items-center">
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="mr-2"
                          onClick={() => setCurrentChat(null)}
                        >
                          <ChevronRight className="h-4 w-4 rotate-180" />
                        </Button>
                        
                        <Avatar className="h-8 w-8 mr-2">
                          {users.find(u => u.id === currentChat)?.image ? (
                            <AvatarImage 
                              src={users.find(u => u.id === currentChat)?.image} 
                              alt={users.find(u => u.id === currentChat)?.name} 
                            />
                          ) : (
                            <AvatarFallback className="bg-pink-100 text-pink-600">
                              {users.find(u => u.id === currentChat)?.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          )}
                        </Avatar>
                        
                        <div>
                          <h4 className="font-medium">
                            {users.find(u => u.id === currentChat)?.name}
                          </h4>
                          <p className="text-xs text-gray-500">
                            {users.find(u => u.id === currentChat)?.favoriteActivity} enthusiast
                          </p>
                        </div>
                      </div>
                    )}
                    
                    {/* Message Area */}
                    <ScrollArea className="flex-1 p-4">
                      {currentChat ? (
                        <div className="space-y-4">
                          {chatMessages.length > 0 ? (
                            chatMessages.map(message => (
                              <div 
                                key={message.id} 
                                className={`flex ${message.senderId === currentUser?.id ? 'justify-end' : 'justify-start'}`}
                              >
                                <div 
                                  className={`max-w-[80%] px-4 py-2 rounded-lg ${
                                    message.senderId === currentUser?.id 
                                      ? 'bg-pink-600 text-white rounded-tr-none' 
                                      : 'bg-gray-100 text-gray-800 rounded-tl-none'
                                  }`}
                                >
                                  <p className="text-sm">{message.text}</p>
                                  <span className={`text-xs ${message.senderId === currentUser?.id ? 'text-pink-200' : 'text-gray-500'} block text-right mt-1`}>
                                    {formatMessageDate(message.timestamp)}
                                  </span>
                                </div>
                              </div>
                            ))
                          ) : (
                            <div className="text-center py-8 text-gray-500">
                              This is the beginning of your conversation with {users.find(u => u.id === currentChat)?.name}
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {messages
                            .filter(m => m.receiverId === currentUser?.id || m.senderId === currentUser?.id)
                            .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
                            .map(message => {
                              const otherUser = users.find(u => 
                                message.senderId === currentUser?.id ? u.id === message.receiverId : u.id === message.senderId
                              );
                              
                              return (
                                <Card key={message.id} className="overflow-hidden">
                                  <div className="p-4">
                                    <div className="flex items-center justify-between mb-2">
                                      <div className="flex items-center">
                                        <Avatar className="h-8 w-8 mr-2">
                                          {otherUser?.image ? (
                                            <AvatarImage src={otherUser.image} alt={otherUser.name} />
                                          ) : (
                                            <AvatarFallback className="bg-pink-100 text-pink-600">
                                              {otherUser?.name.split(' ').map(n => n[0]).join('')}
                                            </AvatarFallback>
                                          )}
                                        </Avatar>
                                        <div>
                                          <h4 className="font-medium">{otherUser?.name}</h4>
                                          <p className="text-xs text-gray-500">
                                            {formatMessageDate(message.timestamp)}
                                          </p>
                                        </div>
                                      </div>
                                      
                                      <Badge 
                                        variant="outline" 
                                        className={message.senderId === currentUser?.id ? "border-blue-200 text-blue-600" : "border-pink-200 text-pink-600"}
                                      >
                                        {message.senderId === currentUser?.id ? "Sent" : "Received"}
                                      </Badge>
                                    </div>
                                    
                                    <p className="text-gray-700 mt-2">{message.text}</p>
                                    
                                    <div className="flex justify-end mt-3">
                                      <Button 
                                        variant="outline" 
                                        size="sm"
                                        onClick={() => setCurrentChat(message.senderId === currentUser?.id ? message.receiverId : message.senderId)}
                                      >
                                        <MessageCircle className="h-3 w-3 mr-1" />
                                        {message.senderId === currentUser?.id ? "Continue Chat" : "Reply"}
                                      </Button>
                                    </div>
                                  </div>
                                </Card>
                              );
                            })}
                        </div>
                      )}
                    </ScrollArea>
                    
                    {/* Message Input */}
                    {currentChat && (
                      <div className="border-t p-4 flex items-center space-x-2">
                        <Input 
                          placeholder="Type a message..." 
                          value={messageText}
                          onChange={(e) => setMessageText(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && messageText.trim()) {
                              e.preventDefault();
                              handleChatSend();
                            }
                          }}
                          className="flex-1"
                        />
                        <Button 
                          disabled={!messageText.trim()}
                          onClick={handleChatSend}
                          className="bg-pink-600"
                        >
                          <Send className="h-4 w-4" />
                        </Button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
      
      {/* Send Message Dialog */}
      <Dialog open={showMessageDialog} onOpenChange={setShowMessageDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              Message to {selectedUser?.name}
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4 mt-2">
            <Textarea 
              placeholder={`Write a message to ${selectedUser?.name}...`}
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              className="resize-none"
              rows={5}
            />
          </div>
          
          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={() => setShowMessageDialog(false)}>
              Cancel
            </Button>
            <Button 
              className="bg-pink-600"
              disabled={!messageText.trim()}
              onClick={handleSendMessage}
            >
              <Send className="h-4 w-4 mr-2" />
              Send Message
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Users;