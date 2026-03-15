import { FC, useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import MiniCalendar from "./MiniCalendar";
import userProfile1 from "@/assets/user-profile-1.jpg";
import userProfile2 from "@/assets/user-profile-2.jpg";

interface CurrentActivityProps {
  activeActivityId?: number;
}

const CurrentActivity: FC<CurrentActivityProps> = ({ activeActivityId = 1 }) => {
  const [currentDateTime, setCurrentDateTime] = useState(new Date());
  
  // Update the time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 60000);
    
    return () => {
      clearInterval(timer);
    };
  }, []);
  // User profiles
  const userProfiles = [
    {
      id: 1,
      name: "Sophia Martinez",
      image: userProfile2,
      favoriteActivity: "Yoga",
      favoriteSettings: { left: 35, right: 38 }
    },
    {
      id: 2,
      name: "Emma Wilson",
      image: userProfile1,
      favoriteActivity: "Running",
      favoriteSettings: { left: 42, right: 40 }
    }
  ];
  
  // Activities data - this should match the data in ReadingsPanel
  const activities = [
    {
      id: 1,
      name: "Walking",
      detectedTime: "5 min ago",
      leftLift: 40,
      rightLift: 40,
      sweatLevel: 30,
      breastSwayLevel: "Moderate",
      strapTensionMode: "Relaxed",
      imageUrl: "https://images.pexels.com/photos/4149022/pexels-photo-4149022.jpeg",
      userName: userProfiles[0].name,
      userImage: userProfiles[0].image
    },
    {
      id: 2,
      name: "Running",
      detectedTime: "Just now",
      leftLift: 80,
      rightLift: 80,
      sweatLevel: 65,
      breastSwayLevel: "Low",
      strapTensionMode: "Maximum",
      imageUrl: "https://images.pexels.com/photos/2773700/pexels-photo-2773700.jpeg",
      userName: userProfiles[1].name,
      userImage: userProfiles[1].image
    },
    {
      id: 3,
      name: "Posture Support",
      detectedTime: "2 min ago",
      leftLift: 60,
      rightLift: 60,
      sweatLevel: 40,
      breastSwayLevel: "Low",
      strapTensionMode: "Active",
      imageUrl: "https://images.pexels.com/photos/866023/pexels-photo-866023.jpeg",
      userName: userProfiles[0].name,
      userImage: userProfiles[0].image
    },
    {
      id: 4,
      name: "Relaxation",
      detectedTime: "Just now",
      leftLift: 20,
      rightLift: 20,
      sweatLevel: 15,
      breastSwayLevel: "Natural",
      strapTensionMode: "Relaxed",
      imageUrl: "https://images.pexels.com/photos/3765114/pexels-photo-3765114.jpeg",
      userName: userProfiles[1].name,
      userImage: userProfiles[1].image
    }
  ];
  
  // Find the current activity based on the active ID
  const currentActivity = activities.find(a => a.id === activeActivityId) || activities[0];

  // Define activity-specific styling for the profile halos
  const getActivityHaloStyle = (activityId: number) => {
    switch(activityId) {
      case 1: // Walking
        return "activity-halo-walking";
      case 2: // Running
        return "activity-halo-running";
      case 3: // Posture Support
        return "activity-halo-posture";
      case 4: // Relaxation
        return "activity-halo-relaxation";
      default:
        return "activity-halo-default";
    }
  };

  // Use the user's profile image for each activity
  const profileImageUrl = currentActivity?.userImage;

  return (
    <Card className="mb-4">
      <CardContent className="pt-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-heading text-xl">Current Activity</h2>
            <div className="text-pink-600 font-medium">
              {currentActivity.userName}'s Profile 
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm font-medium">
              {currentDateTime.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
            </div>
            <div className="text-xs text-muted-foreground mb-1">
              {currentDateTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
            </div>
            <div className="text-xs flex items-center text-cyan-600">
              <svg className="h-3 w-3 mr-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 16.5a7 7 0 1 0 8 0" />
                <path d="M12 16V4" />
              </svg>
              73°F · Partly Cloudy
            </div>
          </div>
        </div>
        <div className="relative bg-neutral-lightest rounded-xl p-4 flex items-center">
          <div className="mr-4 relative">
            <img 
              src={profileImageUrl} 
              alt={currentActivity.userName || "Current activity"}
              className="w-20 h-20 rounded-full object-cover z-10 relative"
            />
            <span className={`activity-ripple ${getActivityHaloStyle(currentActivity.id)} w-full h-full inset-0 absolute`}></span>
          </div>
          <div className="flex-1">
            <div className="font-medium text-lg">{currentActivity.name}</div>
            <div className="text-sm text-neutral-dark">Detected {currentActivity.detectedTime}</div>
            <div className="grid grid-cols-2 gap-2 mt-2">
              <div className="text-sm bg-primary-light bg-opacity-20 text-primary-dark py-1 px-3 rounded-full inline-block">
                <i className="ri-equalizer-line mr-1"></i> Lift: {currentActivity.leftLift}% / {currentActivity.rightLift}%
              </div>
              <div className="text-sm bg-amber-100 text-amber-800 py-1 px-3 rounded-full inline-block">
                <i className="ri-drop-line mr-1"></i> Sweat: {currentActivity.sweatLevel}%
              </div>
              <div className="text-sm bg-sky-100 text-sky-800 py-1 px-3 rounded-full inline-block">
                <i className="ri-arrow-up-down-line mr-1"></i> Breast Sway: {currentActivity.breastSwayLevel}
              </div>
              <div className="text-sm bg-purple-100 text-purple-800 py-1 px-3 rounded-full inline-block">
                <i className="ri-link-m mr-1"></i> Strap Mode: {currentActivity.strapTensionMode}
              </div>
            </div>
          </div>
        </div>
        
        {/* Mini Calendar and Tasks Integration */}
        <MiniCalendar />
      </CardContent>
    </Card>
  );
};

export default CurrentActivity;