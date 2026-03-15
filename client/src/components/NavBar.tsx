import { SettingsIcon, Award, Heart, Brain, Sparkles, MessageSquareText, ShieldCheck, AlertTriangle, Book } from "lucide-react";
import { FC, useState, useEffect } from "react";
import { Link } from "wouter";
import BatteryStatus from "./BatteryStatus";
import SafetyModePanel from "./SafetyModePanel";

interface NavBarProps {
  onSettingsClick: () => void;
}

const NavBar: FC<NavBarProps> = ({ onSettingsClick }) => {
  const [showSafetyPanel, setShowSafetyPanel] = useState(false);
  const [safetyRiskLevel, setSafetyRiskLevel] = useState<"low" | "medium" | "high" | "unknown">("unknown");
  const [isAssessingArea, setIsAssessingArea] = useState(false);
  
  // Listen for safety risk level changes from SafetyModePanel
  useEffect(() => {
    const handleSafetyLevelChange = (event: CustomEvent) => {
      const { riskLevel } = event.detail;
      setSafetyRiskLevel(riskLevel);
    };
    
    // Check for stored risk level in localStorage
    const storedRiskLevel = localStorage.getItem('safetyRiskLevel') as "low" | "medium" | "high" | "unknown" | null;
    if (storedRiskLevel) {
      setSafetyRiskLevel(storedRiskLevel);
    }
    
    // Listen for custom events from SafetyModePanel
    window.addEventListener('safetyRiskLevelChanged', handleSafetyLevelChange as EventListener);
    
    return () => {
      window.removeEventListener('safetyRiskLevelChanged', handleSafetyLevelChange as EventListener);
    };
  }, []);
  
  // Get background, text colors, and animation styles based on risk level
  const getSafetyButtonStyles = () => {
    switch(safetyRiskLevel) {
      case "high":
        return {
          background: "safety-gradient-high",
          text: "text-red-800",
          hoverClass: "hover:shadow-md hover:shadow-red-200"
        };
      case "medium":
        return {
          background: "safety-gradient-medium",
          text: "text-amber-800", 
          hoverClass: "hover:shadow-md hover:shadow-amber-200"
        };
      case "low":
        return {
          background: "safety-gradient-low",
          text: "text-green-800",
          hoverClass: "hover:shadow-md hover:shadow-green-200"
        };
      default:
        return {
          background: "bg-gradient-to-r from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300",
          text: "text-slate-700",
          hoverClass: ""
        };
    }
  };
  
  const safetyStyles = getSafetyButtonStyles();
  
  return (
    <nav className="bg-white shadow-soft sticky top-0 z-10">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#F8BBD0"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-8 w-8"
          >
            <path d="M12 3a4 4 0 0 0 4 4.5 4 4 0 0 0-4 4.5 4 4 0 0 0-4-4.5 4 4 0 0 0 4-4.5Z" />
            <path d="M20 18a4 4 0 0 0-4.5-4 4 4 0 0 0-4.5 4a4 4 0 0 0 4.5 4 4 4 0 0 0 4.5-4Z" />
            <path d="M4 18a4 4 0 0 0 4.5-4 4 4 0 0 0 4.5 4a4 4 0 0 0-4.5 4 4 4 0 0 0-4.5-4Z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          <h1 className="font-heading font-bold text-2xl ml-2 text-neutral-darkest">
            EmpowerLift
          </h1>
        </div>
        
        {/* Top bar with battery and settings */}
        <div className="flex items-center gap-1">
          <BatteryStatus className="flex-shrink-0" />
          <button
            onClick={onSettingsClick}
            className="ml-1 text-neutral-dark hover:text-neutral-darkest transition-colors flex-shrink-0"
            aria-label="Settings"
          >
            <SettingsIcon className="h-6 w-6" />
          </button>
        </div>
      </div>
      
      {/* Second row with feature buttons */}
      <div className="container mx-auto px-4 py-2 flex flex-wrap gap-2 justify-center">
        {/* Girls Up Safety Mode button with color-coded risk indicator */}
        <button
          onClick={() => setShowSafetyPanel(true)}
          className={`flex items-center gap-1 px-3 py-1 rounded-full ${safetyStyles.background} ${safetyStyles.text} ${safetyStyles.hoverClass} transition-all flex-shrink-0`}
          aria-label="Girls Up Safety"
        >
          {isAssessingArea ? (
            <div className="animate-pulse">
              <AlertTriangle className="h-4 w-4" />
            </div>
          ) : (
            <ShieldCheck className="h-4 w-4" />
          )}
          <span className="text-sm font-medium whitespace-nowrap">
            Girls Up Safety
            {safetyRiskLevel !== "unknown" && (
              <span className="ml-1 text-xs">
                ({safetyRiskLevel.toUpperCase()})
              </span>
            )}
          </span>
        </button>
        
        {/* AI Coach button */}
        <button
          onClick={() => {
            const showPersonalCoachModal = (window as any).showPersonalCoachModal;
            if (typeof showPersonalCoachModal === 'function') {
              showPersonalCoachModal(true);
            }
          }}
          className="flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-purple-100 to-purple-200 text-purple-700 hover:from-purple-200 hover:to-purple-300 transition-colors flex-shrink-0"
          aria-label="AI Coach"
        >
          <Brain className="h-4 w-4" />
          <span className="text-sm font-medium whitespace-nowrap">AI Coach</span>
        </button>
        
        {/* Fun and Sassy button */}
        <button
          onClick={() => {
            const showSassyModeModal = (window as any).showSassyModeModal;
            if (typeof showSassyModeModal === 'function') {
              showSassyModeModal(true);
            }
          }}
          className="flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-fuchsia-100 to-fuchsia-200 text-fuchsia-700 hover:from-fuchsia-200 hover:to-fuchsia-300 transition-colors flex-shrink-0"
          aria-label="Fun and Sassy Mode"
        >
          <Sparkles className="h-4 w-4" />
          <span className="text-sm font-medium whitespace-nowrap">Fun and Sassy</span>
        </button>
        
        {/* Safety Mode Panel */}
        {showSafetyPanel && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4">
            <SafetyModePanel onClose={() => setShowSafetyPanel(false)} />
          </div>
        )}
        
        <Link href="/achievements">
          <button
            className="flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-amber-100 to-amber-200 text-amber-700 hover:from-amber-200 hover:to-amber-300 transition-colors flex-shrink-0"
            aria-label="Achievements"
          >
            <Award className="h-4 w-4" />
            <span className="text-sm font-medium">Achievements</span>
          </button>
        </Link>
        
        <button
          onClick={() => {
            const healthSection = document.getElementById('health-insights-section');
            if (healthSection) {
              healthSection.scrollIntoView({ behavior: 'smooth' });
            }
          }}
          className="flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-rose-100 to-rose-200 text-rose-700 hover:from-rose-200 hover:to-rose-300 transition-colors flex-shrink-0"
          aria-label="Health Insights"
        >
          <Heart className="h-4 w-4" />
          <span className="text-sm font-medium">Health</span>
        </button>
        
        <Link href="/empowerlift-history">
          <button
            className="flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-blue-100 to-indigo-200 text-blue-700 hover:from-blue-200 hover:to-indigo-300 transition-colors flex-shrink-0"
            aria-label="EmpowerLift History"
          >
            <Book className="h-4 w-4" />
            <span className="text-sm font-medium">History</span>
          </button>
        </Link>
      </div>
    </nav>
  );
};

export default NavBar;
