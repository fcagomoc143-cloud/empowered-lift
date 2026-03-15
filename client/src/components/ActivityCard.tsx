import { FC } from "react";
import { motion } from "framer-motion";

interface ActivityCardProps {
  name: string;
  description: string;
  liftLevel: number;
  isActive: boolean;
  onClick: () => void;
  imageUrl?: string;
  id?: number;
}

const ActivityCard: FC<ActivityCardProps> = ({ 
  name, 
  description, 
  liftLevel, 
  isActive, 
  onClick,
  imageUrl,
  id = 1
}) => {
  const backgroundClass = isActive 
    ? "bg-primary-light bg-opacity-30 hover:bg-opacity-50"
    : "bg-neutral-light hover:bg-neutral-medium";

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

  // Use a single profile image
  const profileImageUrl = "https://images.pexels.com/photos/1462637/pexels-photo-1462637.jpeg";

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`activity-card ${backgroundClass} rounded-xl p-4 cursor-pointer transition-all`}
      onClick={onClick}
    >
      <div className="flex items-center mb-2">
        <div className="mr-2 relative w-10 h-10">
          <img 
            src={profileImageUrl} 
            alt={name} 
            className="w-10 h-10 rounded-full object-cover z-10 relative"
          />
          {isActive && (
            <span className={`${getActivityHaloStyle(id)} w-full h-full inset-0 absolute`}></span>
          )}
        </div>
        <div className="font-medium">{name}</div>
      </div>
      
      <div className="text-sm text-neutral-dark mb-2">{description}</div>
      <div className="flex justify-between text-xs">
        <span>Lift: {liftLevel}%</span>
        <span>{isActive ? 'Active' : 'Tap to activate'}</span>
      </div>
    </motion.div>
  );
};

export default ActivityCard;
