import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AccessibilityProvider } from "./lib/AccessibilityContext";
import { SafetyProvider } from "./lib/SafetyContext";
import { VisualPreferenceProvider } from "@/components/VisualPreferenceProvider";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import TestHome from "@/pages/TestHome";
import Stats from "@/pages/StatsNew";
import Profile from "@/pages/Profile";
import Achievements from "@/pages/Achievements";
import GirlsUpSafety from "@/pages/GirlsUpSafety"; // Import the Girls Up Safety page
import Boogeyman from "@/pages/Boogeyman"; // Import the original Boogeyman page
import BoogeymanSimple from "@/pages/BoogeymanSimple"; // Import our new database-connected Boogeyman page
import BoogeymanList from "@/pages/BoogeymanList"; // Import our list-based Boogeyman page
import BoogeymanFixed from "@/pages/BoogeymanFixed"; // Import our fixed Boogeyman page
import BoogeymanSplit from "@/pages/BoogeymanSplit"; // Import our split-screen Boogeyman page
import BoogeymanSimpleSplit from "@/pages/BoogeymanSimpleSplit"; // Import our simplified split-screen Boogeyman page
import BoogeymanFull from "@/pages/BoogeymanFull"; // Import our full Boogeyman page with list below map
import BoogeymanFullList from "@/pages/BoogeymanFullList"; // Import our full Boogeyman page with expanded list
import BoogeymanSimpleLayout from "@/pages/BoogeymanSimpleLayout"; // Import our simplified layout with guaranteed list display
import SafetyReports from "@/pages/SafetyReports"; // Import our new redesigned Safety Reports page
import Users from "@/pages/Users"; // Import the Users Community page
import GoodGuys from "@/pages/GoodGuys"; // Import the Good Guys page
import EyesOn from "@/pages/EyesOn"; // Import the Eyes On camera system page
import AIFriend from "@/pages/AIFriend"; // Import the AI-powered Friend page
import MoodSafety from "@/pages/MoodSafety"; // Import the Mood-Based Safety page
import SafetyCheckInPage from "@/pages/SafetyCheckInPage"; // Import the Safety Check-In page
import EmergencyTracking from "@/pages/EmergencyTracking"; // Import the Emergency Contact Geo-Tracking page
import ComfortIntelligence from "@/pages/ComfortIntelligence"; // Import Real-Time Comfort Intelligence
import SafetyCommand from "@/pages/SafetyCommand"; // Import Safety Prediction System
import HealthDashboard from "@/pages/HealthDashboard"; // Import Health Monitoring Dashboard
import ConfidenceCoaching from "@/pages/ConfidenceCoaching"; // Import Confidence Coaching Center
import EmpowerLiftHistory from "@/pages/EmpowerLiftHistory"; // Import EmpowerLift Development History
import TopNavigation from "@/components/TopNavigation"; // Import our new top navigation
import ExpandableSidebar from "@/components/ExpandableSidebar"; // Import our new expandable sidebar
import HapticFeedbackManager from "@/components/HapticFeedbackManager"; // Import haptic feedback manager
import HapticTestingPanel from "@/components/HapticTestingPanel"; // Import haptic testing panel
import PersonalizedDashboard from "@/components/PersonalizedDashboard"; // Import personalized dashboard
import EnhancedDataVisualization from "@/components/EnhancedDataVisualization"; // Import enhanced data visualization
import AccessibilityPanel from "@/components/AccessibilityPanel"; // Import accessibility panel
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { useLocation } from "wouter";
import { useAccessibility } from "./lib/AccessibilityContext";
import { Button } from "@/components/ui/button";
import { BellRing } from "lucide-react";


// Global theme sync component
function ThemeSync() {
  const { theme } = useTheme();
  
  useEffect(() => {
    if (theme) {
      // Apply theme to body element
      document.body.setAttribute('data-theme', theme);
    }
  }, [theme]);
  
  return null;
}



// Enhanced Stats page with advanced data visualization
const EnhancedStats = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold mb-4">Enhanced Health Statistics</h1>
      <EnhancedDataVisualization />
      <div className="mt-8">
        <Stats />
      </div>
    </div>
  );
};

// Enhanced Safety page with AI predictions and community features
const EnhancedSafety = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold mb-4">EmpowerLift Safety</h1>
      <div className="mt-8">
        <GirlsUpSafety />
      </div>

    </div>
  );
};

// Enhanced Profile page with accessibility settings
const EnhancedProfile = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold mb-4">Profile & Accessibility</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <Profile />
        </div>
        <div className="lg:col-span-2">
          <AccessibilityPanel />
        </div>
      </div>
    </div>
  );
};

function Router() {
  const [_, navigate] = useLocation();
  
  return (
    <>
      <ThemeSync />
      <TopNavigation />
      <ExpandableSidebar />
      <HapticFeedbackManager />
      <div className="app-container min-h-screen pb-24 pl-12 md:pl-12 transition-all duration-300" style={{ marginTop: "-60px" }}>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/stats" component={EnhancedStats} />
          <Route path="/profile" component={EnhancedProfile} />
          <Route path="/achievements" component={Achievements} />
          <Route path="/girls-up" component={EnhancedSafety} />
          <Route path="/boogeyman">
            {() => <BoogeymanFixed initialViewMode="boogeyman" />}
          </Route>
          <Route path="/boogeymansimple" component={BoogeymanSimple} />
          <Route path="/boogeyman-list" component={BoogeymanList} />
          <Route path="/safety-reports" component={SafetyReports} />
          <Route path="/users" component={Users} />
          <Route path="/good-guys">
            {() => <BoogeymanFixed initialViewMode="good-guys" />}
          </Route>
          <Route path="/eyes-on" component={EyesOn} />
          <Route path="/ai-friend" component={AIFriend} />
          <Route path="/mood-safety" component={MoodSafety} />
          <Route path="/safety-check-in" component={SafetyCheckInPage} />
          <Route path="/emergency-tracking" component={EmergencyTracking} />
          <Route path="/empowerlift-history" component={EmpowerLiftHistory} />
          <Route path="/comfort-intelligence" component={ComfortIntelligence} />
          <Route path="/safety-command" component={SafetyCommand} />
          <Route path="/health-dashboard" component={HealthDashboard} />
          <Route path="/confidence-coaching" component={ConfidenceCoaching} />
          <Route component={NotFound} />
        </Switch>
      </div>

      {/* Quick Safety Check-In Button */}
      <div className="fixed bottom-24 right-6 z-50">
        <div className="relative">
          <Button 
            className="h-16 w-16 rounded-full bg-pink-600 hover:bg-pink-700 shadow-lg flex items-center justify-center"
            onClick={() => navigate('/safety-check-in')}
            aria-label="Quick Safety Check-In"
          >
            <BellRing className="h-8 w-8" />
            <span className="sr-only">Safety Check-In</span>
          </Button>
          
          {/* Pulsing effect to draw attention */}
          <div className="absolute -inset-2 bg-pink-500 rounded-full opacity-30 animate-ping"></div>
          
          {/* Label visible on hover */}
          <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-pink-600 text-white text-xs py-1 px-2 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
            Quick Check-In
          </div>
        </div>
      </div>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <VisualPreferenceProvider>
          <AccessibilityProvider>
            <SafetyProvider>
              <Router />
            </SafetyProvider>
          </AccessibilityProvider>
        </VisualPreferenceProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
