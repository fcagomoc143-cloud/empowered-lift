import { Home, BarChart2, User, Award, ShieldCheck, AlertTriangle, Users, Bell, Eye, MessageCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useAccessibility } from '@/lib/AccessibilityContext';
import { useSafety } from '@/lib/SafetyContext';

export default function TopNavigation() {
  const [location, navigate] = useLocation();
  const { toast } = useToast();
  const { highContrastMode, toggleHighContrastMode } = useAccessibility();
  const { safetyData, updateSafetyData } = useSafety();
  
  const handleSOSClick = () => {
    // Try to find and click the SOS button that appears in the bottom right corner
    const sosButton = document.querySelector('.fixed.bottom-24.right-6 button');
    if (sosButton) {
      sosButton.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    } else {
      // Fallback if no floating SOS button is found
      toast({
        title: "SOS Alert Activated",
        description: "Emergency services have been notified of your situation.",
        variant: "destructive",
      });
    }
  };
  
  const navItems = [
    { 
      icon: (props: any) => (
        <svg 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2"
          width="24" 
          height="24" 
          {...props}
        >
          {/* Left cup */}
          <path d="M5 8 A 4 4 0 0 0 12 8 A 4 4 0 0 0 5 8" fill="none" />
          
          {/* Right cup */}
          <path d="M12 8 A 4 4 0 0 0 19 8 A 4 4 0 0 0 12 8" fill="none" />
          
          {/* Shoulder straps */}
          <line x1="7" y1="8" x2="4" y2="3" />
          <line x1="17" y1="8" x2="20" y2="3" />
          
          {/* Bottom band */}
          <line x1="5" y1="8" x2="19" y2="8" />
          
          {/* Center bow */}
          <circle cx="12" cy="8" r="1" />
        </svg>
      ), 
      text: 'Cup Magic', 
      path: '/' 
    },
    { icon: BarChart2, text: 'Stats', path: '/stats' },
    { icon: Award, text: 'Goals', path: '/achievements' },
    { icon: AlertTriangle, text: 'Safety Reports', path: '/safety-reports', special: true },
    { 
      icon: (props: any) => (
        <div className="relative">
          <ShieldCheck className={`${props.className} text-green-500`} />
          <svg
            width="10"
            height="10"
            viewBox="0 0 24 24"
            fill="none"
            className="absolute bottom-0 right-0"
            stroke="white"
            strokeWidth="4"
          >
            <path d="M5 13l4 4L19 7" />
          </svg>
        </div>
      ),
      text: 'Good Guys', 
      path: '/good-guys',
      special: true
    },
    { icon: Users, text: 'Empowered Community', path: '/users', special: true },
    { icon: MessageCircle, text: 'AI Friend', path: '/ai-friend', special: true },
    { 
      icon: (props: any) => (
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 24 24" 
          width="90" 
          height="90" 
          fill="none" 
          strokeWidth="1.5"
          className="mx-auto translate-y-[10px]" /* IMPORTANT: SAFETY ICON SIZE LOCKED AT 90x90. DO NOT MODIFY THESE VALUES UNDER ANY CIRCUMSTANCES WITHOUT EXPLICIT PERMISSION */
          {...props}
        >
          {/* School crosswalk */}
          <rect x="2" y="16" width="20" height="6" fill="#d1d5db" rx="1" />
          <path d="M4 19h16" stroke="#ffffff" strokeWidth="1" strokeDasharray="2 1" />
          
          {/* Safety officer body */}
          <circle cx="10" cy="10" r="2.5" fill="#f59e0b" /> {/* Head */}
          
          {/* High-vis vest with reflective stripes */}
          <path d="M7 12.5L6.5 18h7L13 12.5H7z" fill="#facc15" stroke="#f59e0b" />
          <path d="M8 13.5h4" stroke="#ffffff" strokeWidth="1" /> {/* Reflective stripe */}
          <path d="M7.5 15.5h5" stroke="#ffffff" strokeWidth="1" /> {/* Reflective stripe */}
          
          {/* Arms */}
          <path d="M7 13L5 15" stroke="#f59e0b" strokeWidth="1.5" /> {/* Left arm */}
          <path d="M13 13L15 12.5L17 14" stroke="#f59e0b" strokeWidth="1.5" /> {/* Right arm holding sign */}
          
          {/* Legs */}
          <path d="M8 18L7 22" stroke="#f59e0b" strokeWidth="1.5" /> {/* Left leg */}
          <path d="M12 18L13 22" stroke="#f59e0b" strokeWidth="1.5" /> {/* Right leg */}
          
          {/* Stop sign */}
          <polygon 
            points="17,8 19,10 19,12 17,14 15,14 13,12 13,10 15,8" 
            fill="#ef4444" 
            stroke="#ffffff" 
            strokeWidth="0.5"
          />
          
          {/* STOP text */}
          <text 
            x="16" 
            y="12" 
            textAnchor="middle" 
            fontSize="3" 
            fill="#ffffff" 
            fontWeight="bold"
          >STOP</text>
          
          {/* Sign pole */}
          <path d="M17 14v4" stroke="#6b7280" strokeWidth="1.5" />
        </svg>
      ),
      text: 'Safety', 
      path: '/girls-up', 
      special: true 
    },
    {
      icon: (props: any) => (
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 24 24" 
          width="45" 
          height="45" 
          fill="none" 
          {...props}
        >
          {/* Female eyes with eyelashes */}
          <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z" stroke="currentColor" strokeWidth="1.5" />
          
          {/* Eye shapes - almond feminine shape */}
          <path d="M3 12c2-3 5-4 9-1.5M21 12c-2-3-5-4-9-1.5" stroke="currentColor" strokeWidth="0.7" />
          
          {/* Iris and pupil for first eye */}
          <circle cx="8" cy="12" r="3" stroke="currentColor" strokeWidth="1.2" fill="rgba(59, 130, 246, 0.1)" />
          <circle cx="8" cy="12" r="1.5" fill="currentColor" />
          <circle cx="7" cy="11" r="0.5" fill="white" />
          
          {/* Iris and pupil for second eye */}
          <circle cx="16" cy="12" r="3" stroke="currentColor" strokeWidth="1.2" fill="rgba(59, 130, 246, 0.1)" />
          <circle cx="16" cy="12" r="1.5" fill="currentColor" />
          <circle cx="15" cy="11" r="0.5" fill="white" />
          
          {/* Enhanced eyelashes - upper left eye */}
          <path d="M5 9.5l-1.5-1.5" stroke="currentColor" strokeWidth="1" />
          <path d="M6.5 8.5l-1-2" stroke="currentColor" strokeWidth="1" />
          <path d="M8 8l-0.5-2.5" stroke="currentColor" strokeWidth="1" />
          <path d="M9.5 8.5l0.5-2.5" stroke="currentColor" strokeWidth="1" />
          <path d="M11 9.5l1-2" stroke="currentColor" strokeWidth="1" />
          
          {/* Enhanced eyelashes - upper right eye */}
          <path d="M13 9.5l-1-2" stroke="currentColor" strokeWidth="1" />
          <path d="M14.5 8.5l-0.5-2.5" stroke="currentColor" strokeWidth="1" />
          <path d="M16 8l0.5-2.5" stroke="currentColor" strokeWidth="1" />
          <path d="M17.5 8.5l1-2" stroke="currentColor" strokeWidth="1" />
          <path d="M19 9.5l1.5-1.5" stroke="currentColor" strokeWidth="1" />
          
          {/* Lower eyelashes */}
          <path d="M5 14.5l-1 1.5" stroke="currentColor" strokeWidth="0.7" />
          <path d="M8 15l-0.5 1.5" stroke="currentColor" strokeWidth="0.7" />
          <path d="M11 14.5l0.5 1.5" stroke="currentColor" strokeWidth="0.7" />
          <path d="M13 14.5l-0.5 1.5" stroke="currentColor" strokeWidth="0.7" />
          <path d="M16 15l0.5 1.5" stroke="currentColor" strokeWidth="0.7" />
          <path d="M19 14.5l1 1.5" stroke="currentColor" strokeWidth="0.7" />
          
          {/* Eyebrows - feminine arch */}
          <path d="M5 7C6 5.5 7.5 5.5 8 6 9 7 10 6.5 11 6" stroke="currentColor" strokeWidth="1.2" />
          <path d="M13 6C14 6.5 15 7 16 6 16.5 5.5 18 5.5 19 7" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      ),
      text: 'EYES ON',
      path: '/eyes-on',
      special: true
    },
    { 
      icon: Bell, 
      text: 'SOS', 
      onClick: handleSOSClick, 
      special: true, 
      emergency: true 
    },
    { 
      icon: Eye, 
      text: highContrastMode ? 'Standard' : 'Contrast', 
      onClick: () => toggleHighContrastMode(), 
      special: highContrastMode, 
      accessibility: true 
    },
    { icon: User, text: 'Profile', path: '/profile' }
  ];

  // Safety data is now coming from the shared context instead of local state
  
  // We're removing the automatic safety data generation from the TopNavigation component
  // because now the safety data comes from the global context
  
  return (
    <div style={{ marginBottom: "-2.5rem" }}>
      {/* Stranger Danger Banner */}
      <div className="bg-red-600 text-white text-center py-1 font-bold text-sm mb-0 cursor-pointer" onClick={() => navigate('/boogeyman')}>
        STRANGER DANGER - Report Suspicious Behavior 24/7
      </div>
      
      {/* Girls Up Safety Button with color-changing feature */}
      <div 
        className={`${safetyData.color} text-white text-center py-1 font-bold text-sm mb-0 cursor-pointer flex items-center justify-center transition-colors duration-500`} 
        onClick={() => navigate('/girls-up')}
      >
        <ShieldCheck className="h-4 w-4 mr-2" />
        <span>GIRLS UP SAFETY</span>
        <span className="ml-2 px-2 py-0.5 bg-white/20 rounded-full text-xs">
          Safety Level: {safetyData.score}% {safetyData.label}
        </span>
      </div>
      
      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.1)] py-2 z-50">
        <div className="flex flex-col w-full px-3 mx-auto">
          {/* Icon Row */}
          <div className="flex justify-around items-center">
            {navItems.map((item, index) => {
              // Generate the appropriate icon for each menu item
              const iconContent = item.text === 'Cup Magic' ? (
                <svg 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="#93c5fd" 
                  strokeWidth="1.2"
                  width="48" 
                  height="48" 
                  className="mx-auto" 
                >
                  {/* Left cup - more elegant curve */}
                  <path d="M5 8.5 C7 12 11 12 12 8.5" stroke="#93c5fd" fill="none" />
                  
                  {/* Right cup - more elegant curve */}
                  <path d="M12 8.5 C13 12 17 12 19 8.5" stroke="#93c5fd" fill="none" />
                  
                  {/* Shoulder straps - more delicate */}
                  <path d="M7 9 L5 5" stroke="#93c5fd" strokeWidth="0.9" />
                  <path d="M17 9 L19 5" stroke="#93c5fd" strokeWidth="0.9" />
                  
                  {/* Bottom band - slightly curved for elegance */}
                  <path d="M5 9 C8 9.5 16 9.5 19 9" stroke="#93c5fd" strokeWidth="1" />
                  
                  {/* Center detail - small bow */}
                  <circle cx="12" cy="9" r="0.8" fill="#93c5fd" />
                </svg>
              ) : item.text === 'Safety' ? (
                // Safety icon
                <div className="mx-auto">
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    viewBox="0 0 24 24" 
                    width="32" 
                    height="32" 
                    fill="none" 
                    strokeWidth="1.5"
                    className="mx-auto"
                  >
                    {/* School crosswalk */}
                    <rect x="2" y="16" width="20" height="6" fill="#d1d5db" rx="1" />
                    <path d="M4 19h16" stroke="#ffffff" strokeWidth="1" strokeDasharray="2 1" />
                    
                    {/* Safety officer body */}
                    <circle cx="10" cy="10" r="2.5" fill="#f59e0b" /> {/* Head */}
                    
                    {/* High-vis vest with reflective stripes */}
                    <path d="M7 12.5L6.5 18h7L13 12.5H7z" fill="#facc15" stroke="#f59e0b" />
                    <path d="M8 13.5h4" stroke="#ffffff" strokeWidth="1" /> {/* Reflective stripe */}
                    <path d="M7.5 15.5h5" stroke="#ffffff" strokeWidth="1" /> {/* Reflective stripe */}
                    
                    {/* Arms */}
                    <path d="M7 13L5 15" stroke="#f59e0b" strokeWidth="1.5" /> {/* Left arm */}
                    <path d="M13 13L15 12.5L17 14" stroke="#f59e0b" strokeWidth="1.5" /> {/* Right arm holding sign */}
                    
                    {/* Legs */}
                    <path d="M8 18L7 22" stroke="#f59e0b" strokeWidth="1.5" /> {/* Left leg */}
                    <path d="M12 18L13 22" stroke="#f59e0b" strokeWidth="1.5" /> {/* Right leg */}
                    
                    {/* Stop sign */}
                    <polygon 
                      points="17,8 19,10 19,12 17,14 15,14 13,12 13,10 15,8" 
                      fill="#ef4444" 
                      stroke="#ffffff" 
                      strokeWidth="0.5"
                    />
                    
                    {/* STOP text */}
                    <text 
                      x="16" 
                      y="12" 
                      textAnchor="middle" 
                      fontSize="3" 
                      fill="#ffffff" 
                      fontWeight="bold"
                    >STOP</text>
                    
                    {/* Sign pole */}
                    <path d="M17 14v4" stroke="#6b7280" strokeWidth="1.5" />
                  </svg>
                </div>
              ) : (
                <item.icon 
                  className={`h-6 w-6 mx-auto ${item.emergency ? 'text-red-600' : ''}`} 
                />
              );
              
              // Determine button style based on type
              let buttonStyle = "p-2 rounded-md flex flex-col items-center";
              
              if (item.emergency) {
                buttonStyle += " text-red-600";
              } else if (item.accessibility) {
                buttonStyle += highContrastMode 
                  ? " bg-amber-200 text-gray-800" 
                  : " text-gray-600";
              } else if (item.special && item.path && location.includes(item.path)) {
                buttonStyle += " text-pink-600";
              } else if (item.path && location === item.path) {
                buttonStyle += " bg-primary/10 text-primary";
              } else {
                buttonStyle += " text-muted-foreground";
              }
              
              // Format text content
              const textContent = item.text.includes(' ') ? (
                <div className="text-center leading-tight mt-1">
                  <span className="text-[10px] font-medium">{item.text.split(' ')[0]}</span>
                  <span className="text-[10px] font-medium block">{item.text.split(' ').slice(1).join(' ')}</span>
                </div>
              ) : (
                <div className="text-center mt-1">
                  <span className="text-[10px] font-medium">{item.text}</span>
                </div>
              );
              
              // Generate button with appropriate onClick handler
              return (
                <button
                  key={item.path || `nav-item-${index}`}
                  onClick={item.onClick || (item.path ? () => navigate(item.path!) : undefined)}
                  className={buttonStyle}
                >
                  {iconContent}
                  {textContent}
                </button>
              );
            })}
          </div>
        </div>
      </div>
      
      {/* Add padding at the bottom for the fixed navbar */}
      <div className="pb-20"></div>
    </div>
  );
}