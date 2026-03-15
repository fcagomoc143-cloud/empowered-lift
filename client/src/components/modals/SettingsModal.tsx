import { FC, useState, useEffect } from "react";
import { X, Bluetooth, Settings, Link, LogOut, User, UserCog, Sparkles } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { useTheme } from "next-themes";
import ProfessionalFittingModal from "./ProfessionalFittingModal";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SettingsModal: FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const { theme: currentTheme, setTheme } = useTheme();
  const [localTheme, setLocalTheme] = useState<string>(currentTheme || 'floral');
  const [showProfessionalFitting, setShowProfessionalFitting] = useState(false);
  const [notifications, setNotifications] = useState({
    lowBattery: true,
    activityDetection: true,
    connectionStatus: true
  });
  const { toast } = useToast();
  
  // Sync the local theme state with the global theme when the modal opens
  useEffect(() => {
    if (isOpen && currentTheme) {
      setLocalTheme(currentTheme);
    }
  }, [isOpen, currentTheme]);
  
  // Log theme changes for debugging
  useEffect(() => {
    console.log("Current theme from provider:", currentTheme);
    console.log("Local theme state:", localTheme);
  }, [currentTheme, localTheme]);

  const handleThemeChange = (newTheme: 'floral' | 'minimal' | 'watercolor') => {
    setLocalTheme(newTheme);
    setTheme(newTheme);
    
    // Apply theme directly to body for immediate visual feedback
    document.body.setAttribute('data-theme', newTheme);
    
    // Force theme update by adding and removing a class
    document.body.classList.add('theme-transition');
    setTimeout(() => {
      document.body.classList.remove('theme-transition');
    }, 50);
    
    toast({
      title: "Theme Changed",
      description: `Theme set to ${newTheme}`,
    });
  };

  const handleNotificationToggle = (type: keyof typeof notifications) => {
    setNotifications(prev => ({
      ...prev,
      [type]: !prev[type]
    }));
  };

  const handleDeviceAction = (action: string) => {
    if (action === "Professional Fitting") {
      setShowProfessionalFitting(true);
      return;
    }
    
    toast({
      title: action,
      description: `${action} functionality would be implemented here`,
    });
    if (action === "Sign Out") {
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={() => onClose()}>
      <DialogContent className="bg-white rounded-2xl p-0 w-11/12 max-w-md shadow-lg max-h-[90vh] overflow-auto custom-scrollbar">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <DialogTitle className="font-heading text-xl font-medium">Settings</DialogTitle>
              <DialogDescription className="text-sm text-neutral-dark mt-1">
                Customize your EmpowerLift experience
              </DialogDescription>
            </div>
            <button
              onClick={onClose}
              className="text-neutral-dark hover:text-neutral-darkest"
              aria-label="Close"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          
          <div className="space-y-6">
            {/* App Theme */}
            <div>
              <h4 className="font-medium mb-3">App Theme</h4>
              <div className="grid grid-cols-3 gap-3">
                {/* Floral theme */}
                <div 
                  className={`theme-option bg-neutral-lightest rounded-xl p-2 ${localTheme === 'floral' ? 'border-2 border-primary' : 'border border-neutral-light'} cursor-pointer overflow-hidden h-24 relative`}
                  onClick={() => handleThemeChange('floral')}
                >
                  <div 
                    className="w-full h-full rounded-lg bg-center bg-cover"
                    style={{ 
                      backgroundImage: 'radial-gradient(#F8BBD0 1px, transparent 1px), radial-gradient(#E1BEE7 1px, transparent 1px)',
                      backgroundSize: '20px 20px',
                      backgroundPosition: '0 0, 10px 10px',
                      opacity: 0.4
                    }}
                  />
                  <div className="absolute bottom-2 left-0 right-0 text-center text-xs font-medium">Floral</div>
                </div>
                
                {/* Minimal theme */}
                <div 
                  className={`theme-option bg-neutral-lightest rounded-xl p-2 ${localTheme === 'minimal' ? 'border-2 border-primary' : 'border border-neutral-light'} cursor-pointer overflow-hidden h-24 relative`}
                  onClick={() => handleThemeChange('minimal')}
                >
                  <div 
                    className="w-full h-full rounded-lg bg-center bg-cover bg-white"
                  />
                  <div className="absolute bottom-2 left-0 right-0 text-center text-xs font-medium">Minimal</div>
                </div>
                
                {/* Watercolor theme */}
                <div 
                  className={`theme-option bg-neutral-lightest rounded-xl p-2 ${localTheme === 'watercolor' ? 'border-2 border-primary' : 'border border-neutral-light'} cursor-pointer overflow-hidden h-24 relative`}
                  onClick={() => handleThemeChange('watercolor')}
                >
                  <div 
                    className="w-full h-full rounded-lg bg-center bg-cover"
                    style={{ 
                      backgroundImage: 'linear-gradient(120deg, rgba(173, 216, 230, 0.3) 0%, rgba(221, 160, 221, 0.3) 100%)',
                      backgroundSize: '100% 100%'
                    }}
                  />
                  <div className="absolute bottom-2 left-0 right-0 text-center text-xs font-medium">Watercolor</div>
                </div>
              </div>
            </div>
            
            {/* Notification Settings */}
            <div>
              <h4 className="font-medium mb-3">Notifications</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Low Battery Alerts</div>
                    <div className="text-sm text-neutral-dark">Notify when battery is below 20%</div>
                  </div>
                  <Switch
                    checked={notifications.lowBattery}
                    onCheckedChange={() => handleNotificationToggle('lowBattery')}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Activity Detection</div>
                    <div className="text-sm text-neutral-dark">Notify when activity changes</div>
                  </div>
                  <Switch
                    checked={notifications.activityDetection}
                    onCheckedChange={() => handleNotificationToggle('activityDetection')}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Connection Status</div>
                    <div className="text-sm text-neutral-dark">Notify on connection changes</div>
                  </div>
                  <Switch
                    checked={notifications.connectionStatus}
                    onCheckedChange={() => handleNotificationToggle('connectionStatus')}
                  />
                </div>
              </div>
            </div>
            
            {/* Device Settings */}
            <div>
              <h4 className="font-medium mb-3">Device</h4>
              <div className="space-y-3">
                <button 
                  className="w-full flex items-center justify-between p-3 bg-neutral-lightest rounded-xl hover:bg-neutral-light transition-colors"
                  onClick={() => handleDeviceAction('Pair New Device')}
                >
                  <span className="font-medium">Pair New Device</span>
                  <Bluetooth className="h-5 w-5" />
                </button>
                
                <button 
                  className="w-full flex items-center justify-between p-3 bg-neutral-lightest rounded-xl hover:bg-neutral-light transition-colors"
                  onClick={() => handleDeviceAction('Calibrate Device')}
                >
                  <span className="font-medium">Calibrate Device</span>
                  <Settings className="h-5 w-5" />
                </button>
                
                <button 
                  className="w-full flex items-center justify-between p-3 bg-neutral-lightest rounded-xl hover:bg-neutral-light transition-colors"
                  onClick={() => handleDeviceAction('Professional Fitting')}
                >
                  <div>
                    <span className="font-medium">Professional Fitting</span>
                    <div className="text-xs text-neutral-dark">AI-guided setup for optimal fit</div>
                  </div>
                  <span className="text-xs bg-primary text-white py-1 px-2 rounded-full flex-shrink-0">New</span>
                </button>
                
                <button 
                  className="w-full flex items-center justify-between p-3 bg-neutral-lightest rounded-xl hover:bg-neutral-light transition-colors"
                  onClick={() => handleDeviceAction('Firmware Update')}
                >
                  <span className="font-medium">Firmware Update</span>
                  <span className="text-xs bg-info text-white py-1 px-2 rounded-full">New</span>
                </button>
              </div>
            </div>
            
            {/* Account */}
            <div>
              <h4 className="font-medium mb-3">Account</h4>
              <div className="space-y-3">
                <button 
                  className="w-full flex items-center justify-between p-3 bg-neutral-lightest rounded-xl hover:bg-neutral-light transition-colors"
                  onClick={() => handleDeviceAction('Profile Settings')}
                >
                  <span className="font-medium">Profile Settings</span>
                  <UserCog className="h-5 w-5" />
                </button>
                
                <button 
                  className="w-full flex items-center justify-between p-3 bg-neutral-lightest rounded-xl hover:bg-neutral-light transition-colors"
                  onClick={() => handleDeviceAction('Linked Accounts')}
                >
                  <span className="font-medium">Linked Accounts</span>
                  <Link className="h-5 w-5" />
                </button>
                
                <button 
                  className="w-full flex items-center justify-between p-3 bg-neutral-lightest rounded-xl hover:bg-neutral-light transition-colors text-destructive"
                  onClick={() => handleDeviceAction('Sign Out')}
                >
                  <span className="font-medium">Sign Out</span>
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <DialogFooter className="p-4 border-t border-neutral-light bg-neutral-lightest">
          <button 
            onClick={() => {
              // Apply current theme to body - this ensures the theme stays applied when modal closes
              document.body.setAttribute('data-theme', localTheme);
              
              // Force a repaint to apply theme styles fully
              document.body.style.display = 'none';
              setTimeout(() => {
                document.body.style.display = '';
              }, 10);
              
              // Close the modal
              onClose();
              
              toast({
                title: "Settings Saved",
                description: "Your preferences have been updated",
              });
            }}
            className="w-full py-3 bg-primary text-white font-medium rounded-xl hover:bg-primary-dark transition-colors"
          >
            Save Changes
          </button>
        </DialogFooter>
      </DialogContent>

      {/* Professional Fitting Modal */}
      <ProfessionalFittingModal 
        isOpen={showProfessionalFitting}
        onClose={() => setShowProfessionalFitting(false)}
      />
    </Dialog>
  );
};

export default SettingsModal;
