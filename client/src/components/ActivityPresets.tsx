import { FC, useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import ActivityCard from "./ActivityCard";
import { useToast } from "@/hooks/use-toast";

interface ActivityProps {
  id: number;
  name: string;
  description: string;
  liftLevel: number;
  imageUrl?: string;
}

interface ActivityPresetsProps {
  activeActivityId?: number;
  onActivityChange?: (id: number) => void;
}

// Mock activity data - in a real app, this would come from the backend
const activities: ActivityProps[] = [
  {
    id: 1,
    name: "Walking",
    description: "Light support, natural movement",
    liftLevel: 40,
    imageUrl: "https://pixabay.com/get/g880351c2dbed320616ff74798982001f04da6f3c089a168d73879a671541894d2b811f63f5ec02c780a9533bfbf3e7d775a765f10c8adc26e6f5e0d6bf507e4f_1280.jpg"
  },
  {
    id: 2,
    name: "Running",
    description: "High support, minimal bounce",
    liftLevel: 80
  },
  {
    id: 3,
    name: "Posture Support",
    description: "Balanced support for good posture",
    liftLevel: 60
  },
  {
    id: 4,
    name: "Relaxation",
    description: "Minimal support for comfort",
    liftLevel: 20
  }
];

const ActivityPresets: FC<ActivityPresetsProps> = ({ activeActivityId = 1, onActivityChange }) => {
  // Use provided activeActivityId from props or default to local state
  const [localActiveActivity, setLocalActiveActivity] = useState<number>(activeActivityId);
  const { toast } = useToast();
  
  // Keep local state in sync with props
  useEffect(() => {
    if (activeActivityId !== undefined) {
      setLocalActiveActivity(activeActivityId);
    }
  }, [activeActivityId]);

  const handleActivityClick = (id: number) => {
    setLocalActiveActivity(id);
    
    // Notify parent component if callback provided
    if (onActivityChange) {
      onActivityChange(id);
    }
    
    toast({
      title: "Activity Changed",
      description: `${activities.find(a => a.id === id)?.name} mode activated`,
    });
  };

  return (
    <Card className="mb-4 mt-6">
      <CardContent className="pt-6">
        <h2 className="font-heading text-xl mb-4">Activity Presets</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activities.map(activity => (
            <ActivityCard 
              key={activity.id}
              name={activity.name}
              description={activity.description}
              liftLevel={activity.liftLevel}
              isActive={activity.id === localActiveActivity}
              onClick={() => handleActivityClick(activity.id)}
              imageUrl={activity.imageUrl}
              id={activity.id}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default ActivityPresets;