import { FC, useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { User, UserSettings } from "@shared/schema";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

interface UserProfileManagementProps {
  userId: number;
  className?: string;
}

const UserProfileManagement: FC<UserProfileManagementProps> = ({ userId, className }) => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Define state for form values
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [profileImageUrl, setProfileImageUrl] = useState("");
  const [theme, setTheme] = useState<string>("watercolor");
  const [temperatureUnit, setTemperatureUnit] = useState<string>("celsius");
  const [isEditing, setIsEditing] = useState(false);
  
  // Notification settings
  const [notificationSettings, setNotificationSettings] = useState({
    temperatureAlerts: true,
    moistureAlerts: true,
    batteryAlerts: true,
    activityReminders: true,
    syncAlerts: true
  });

  // Sync settings
  const [syncSettings, setSyncSettings] = useState({
    syncOnConnect: true,
    syncInterval: 15,
    autoSync: true
  });

  // Fetch user data
  const { data: userData, isLoading: userLoading } = useQuery({
    queryKey: ['/api/users', userId],
    queryFn: () => apiRequest(`/api/users/${userId}`),
    enabled: !!userId,
    staleTime: 30000 // Keep data fresh for 30 seconds
  });

  // Fetch user settings
  const { data: userSettings, isLoading: settingsLoading } = useQuery({
    queryKey: ['/api/users', userId, 'settings'],
    queryFn: () => apiRequest(`/api/users/${userId}/settings`),
    enabled: !!userId,
    staleTime: 30000 // Keep data fresh for 30 seconds
  });

  // Update user profile mutation
  const updateUserMutation = useMutation({
    mutationFn: (updatedData: Partial<User>) => 
      apiRequest(`/api/users/${userId}`, {
        method: 'PATCH',
        data: updatedData
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/users', userId] });
      toast({
        title: "Profile Updated",
        description: "Your profile information has been updated successfully.",
        variant: "default"
      });
      setIsEditing(false);
    },
    onError: (error) => {
      toast({
        title: "Update Failed",
        description: "There was an error updating your profile. Please try again.",
        variant: "destructive"
      });
    }
  });

  // Update user settings mutation
  const updateSettingsMutation = useMutation({
    mutationFn: (updatedSettings: Partial<UserSettings>) => 
      apiRequest(`/api/users/${userId}/settings`, {
        method: 'PATCH',
        data: updatedSettings
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/users', userId, 'settings'] });
      toast({
        title: "Settings Updated",
        description: "Your settings have been updated successfully.",
        variant: "default"
      });
    },
    onError: (error) => {
      toast({
        title: "Update Failed",
        description: "There was an error updating your settings. Please try again.",
        variant: "destructive"
      });
    }
  });

  // Sync user data mutation
  const syncUserDataMutation = useMutation({
    mutationFn: () => 
      apiRequest(`/api/users/${userId}/sync`, {
        method: 'POST',
        data: {}
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/users', userId, 'settings'] });
      toast({
        title: "Sync Successful",
        description: "Your data has been synchronized successfully.",
        variant: "default"
      });
    },
    onError: (error) => {
      toast({
        title: "Sync Failed",
        description: "There was an error synchronizing your data. Please try again.",
        variant: "destructive"
      });
    }
  });

  // Update form values when user data loads
  useEffect(() => {
    console.log("User data loaded:", userData);
    if (userData) {
      setDisplayName(userData.displayName || "");
      setEmail(userData.email || "");
      setProfileImageUrl(userData.profileImageUrl || "");
    }
  }, [userData]);

  // Update settings values when user settings load
  useEffect(() => {
    console.log("User settings loaded:", userSettings);
    if (userSettings) {
      setTheme(userSettings.theme || "watercolor");
      setTemperatureUnit(userSettings.temperatureUnit || "celsius");
      
      if (userSettings.notificationPreferences) {
        console.log("Notification prefs:", userSettings.notificationPreferences);
        setNotificationSettings(userSettings.notificationPreferences);
      }
      
      if (userSettings.syncSettings) {
        console.log("Sync settings:", userSettings.syncSettings);
        setSyncSettings(userSettings.syncSettings);
      }
    }
  }, [userSettings]);

  // Handle profile form submission
  const handleProfileSubmit = () => {
    updateUserMutation.mutate({
      displayName,
      email,
      profileImageUrl
    });
  };

  // Handle theme change
  const handleThemeChange = (value: string) => {
    setTheme(value);
    updateSettingsMutation.mutate({
      theme: value
    });
  };

  // Handle temperature unit change
  const handleTemperatureUnitChange = (value: string) => {
    setTemperatureUnit(value);
    updateSettingsMutation.mutate({
      temperatureUnit: value
    });
  };

  // Handle notification settings change
  const handleNotificationChange = (key: string, value: boolean) => {
    const updatedSettings = {
      ...notificationSettings,
      [key]: value
    };
    
    setNotificationSettings(updatedSettings);
    updateSettingsMutation.mutate({
      notificationPreferences: updatedSettings
    });
  };

  // Handle sync settings change
  const handleSyncSettingChange = (key: string, value: any) => {
    const updatedSettings = {
      ...syncSettings,
      [key]: value
    };
    
    setSyncSettings(updatedSettings);
    updateSettingsMutation.mutate({
      syncSettings: updatedSettings
    });
  };

  // Handle manual sync
  const handleManualSync = () => {
    syncUserDataMutation.mutate();
  };

  // Generate avatar fallback from display name
  const getAvatarFallback = (name: string) => {
    if (!name) return "User";
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  // Only show loading state if both user data and settings are loading
  // If we have one but not the other, we can still show partial information
  if (userLoading && settingsLoading) {
    return (
      <Card className={`${className} animate-pulse`}>
        <CardHeader>
          <div className="h-6 w-1/3 bg-gray-200 dark:bg-gray-700 rounded"></div>
          <div className="h-4 w-1/2 bg-gray-200 dark:bg-gray-700 rounded"></div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded"></div>
            <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded"></div>
            <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className={className}>
      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Avatar className="h-20 w-20">
                <AvatarImage src={profileImageUrl} alt={displayName} />
                <AvatarFallback className="bg-primary text-white text-xl">
                  {getAvatarFallback(displayName)}
                </AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-2xl">{displayName}</CardTitle>
                <CardDescription>{email}</CardDescription>
                <div className="flex gap-2 mt-2">
                  <Badge variant="outline" className="bg-pink-50">Premium Member</Badge>
                  <Badge variant="outline" className="bg-green-50">Connected</Badge>
                </div>
              </div>
            </div>
            <Button 
              variant={isEditing ? "default" : "outline"} 
              onClick={() => setIsEditing(!isEditing)}
            >
              {isEditing ? "Cancel" : "Edit Profile"}
            </Button>
          </div>
        </CardHeader>

        {isEditing && (
          <CardContent>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="displayName">Display Name</Label>
                  <Input 
                    id="displayName"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input 
                    id="email" 
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="profileImageUrl">Profile Image URL</Label>
                <Input 
                  id="profileImageUrl"
                  value={profileImageUrl}
                  onChange={(e) => setProfileImageUrl(e.target.value)}
                />
              </div>
              
              <div className="flex justify-end">
                <Button 
                  type="button" 
                  onClick={handleProfileSubmit}
                  disabled={updateUserMutation.isPending}
                >
                  {updateUserMutation.isPending ? "Updating..." : "Save Changes"}
                </Button>
              </div>
            </form>
          </CardContent>
        )}
      </Card>
      
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>App Settings</CardTitle>
          <CardDescription>Customize your EmpowerLift experience</CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div>
            <h3 className="text-lg font-medium mb-2">Display</h3>
            <Separator className="mb-4" />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="theme">Theme</Label>
                <Select value={theme} onValueChange={handleThemeChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select theme" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="watercolor">Watercolor</SelectItem>
                    <SelectItem value="floral">Floral</SelectItem>
                    <SelectItem value="minimal">Minimal</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="temperatureUnit">Temperature Unit</Label>
                <Select value={temperatureUnit} onValueChange={handleTemperatureUnitChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select unit" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="celsius">Celsius (°C)</SelectItem>
                    <SelectItem value="fahrenheit">Fahrenheit (°F)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-medium mb-2">Notifications</h3>
            <Separator className="mb-4" />
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="temperatureAlerts" className="font-medium">Temperature Alerts</Label>
                  <p className="text-sm text-muted-foreground">Notify when temperature exceeds normal range</p>
                </div>
                <Switch 
                  id="temperatureAlerts"
                  checked={notificationSettings.temperatureAlerts}
                  onCheckedChange={(checked) => handleNotificationChange('temperatureAlerts', checked)}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="moistureAlerts" className="font-medium">Moisture Alerts</Label>
                  <p className="text-sm text-muted-foreground">Notify when moisture level is too high</p>
                </div>
                <Switch 
                  id="moistureAlerts"
                  checked={notificationSettings.moistureAlerts}
                  onCheckedChange={(checked) => handleNotificationChange('moistureAlerts', checked)}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="batteryAlerts" className="font-medium">Battery Alerts</Label>
                  <p className="text-sm text-muted-foreground">Notify when battery is getting low</p>
                </div>
                <Switch 
                  id="batteryAlerts"
                  checked={notificationSettings.batteryAlerts}
                  onCheckedChange={(checked) => handleNotificationChange('batteryAlerts', checked)}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="activityReminders" className="font-medium">Activity Reminders</Label>
                  <p className="text-sm text-muted-foreground">Get reminders for scheduled activities</p>
                </div>
                <Switch 
                  id="activityReminders"
                  checked={notificationSettings.activityReminders}
                  onCheckedChange={(checked) => handleNotificationChange('activityReminders', checked)}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="syncAlerts" className="font-medium">Sync Alerts</Label>
                  <p className="text-sm text-muted-foreground">Notify when data sync is required</p>
                </div>
                <Switch 
                  id="syncAlerts"
                  checked={notificationSettings.syncAlerts}
                  onCheckedChange={(checked) => handleNotificationChange('syncAlerts', checked)}
                />
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-medium mb-2">Synchronization</h3>
            <Separator className="mb-4" />
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="syncOnConnect" className="font-medium">Sync on Connect</Label>
                  <p className="text-sm text-muted-foreground">Automatically sync when device connects</p>
                </div>
                <Switch 
                  id="syncOnConnect"
                  checked={syncSettings.syncOnConnect}
                  onCheckedChange={(checked) => handleSyncSettingChange('syncOnConnect', checked)}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="autoSync" className="font-medium">Auto Sync</Label>
                  <p className="text-sm text-muted-foreground">Periodically sync data automatically</p>
                </div>
                <Switch 
                  id="autoSync"
                  checked={syncSettings.autoSync}
                  onCheckedChange={(checked) => handleSyncSettingChange('autoSync', checked)}
                />
              </div>
              
              <div className="flex flex-col">
                <Label htmlFor="syncInterval" className="font-medium mb-1">Sync Interval (minutes)</Label>
                <div className="flex items-center gap-2">
                  <Input 
                    id="syncInterval"
                    type="number"
                    min={5}
                    max={60}
                    value={syncSettings.syncInterval}
                    onChange={(e) => handleSyncSettingChange('syncInterval', parseInt(e.target.value) || 15)}
                    className="w-24"
                  />
                  <Label className="text-sm text-muted-foreground">minutes</Label>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
        
        <CardFooter className="flex justify-between border-t px-6 py-4">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="px-3 py-1">
              {userSettings?.lastSyncedAt 
                ? `Last synced: ${new Date(userSettings.lastSyncedAt).toLocaleString()}` 
                : 'Never synced'}
            </Badge>
          </div>
          <Button 
            onClick={handleManualSync}
            disabled={syncUserDataMutation.isPending}
            className="gap-2"
          >
            {syncUserDataMutation.isPending ? "Syncing..." : "Sync Now"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default UserProfileManagement;