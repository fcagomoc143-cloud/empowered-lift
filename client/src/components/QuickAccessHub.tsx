import { FC } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Brain, 
  Settings, 
  Users, 
  Sparkles,
  Calendar,
  Award,
  ChevronRight,
  Bot,
  Star
} from "lucide-react";

interface QuickAccessHubProps {
  onPersonalCoachClick?: () => void;
  onSettingsClick?: () => void;
  className?: string;
}

const QuickAccessHub: FC<QuickAccessHubProps> = ({ 
  onPersonalCoachClick,
  onSettingsClick,
  className = "" 
}) => {
  const quickActions = [
    {
      title: "Personal AI Coach",
      description: "Get personalized advice",
      icon: Brain,
      color: "text-purple-500",
      bgColor: "bg-purple-50 hover:bg-purple-100",
      action: onPersonalCoachClick,
      badge: "AI"
    },
    {
      title: "Youthful Wellness",
      description: "Anti-aging & beauty tips",
      icon: Sparkles,
      color: "text-pink-500",
      bgColor: "bg-pink-50 hover:bg-pink-100",
      action: () => window.location.href = '/youthful-wellness',
      badge: "NEW"
    },
    {
      title: "Community",
      description: "Connect with others",
      icon: Users,
      color: "text-blue-500",
      bgColor: "bg-blue-50 hover:bg-blue-100",
      action: () => window.location.href = '/good-guys',
      badge: null
    },
    {
      title: "Achievements",
      description: "View your progress",
      icon: Award,
      color: "text-amber-500",
      bgColor: "bg-amber-50 hover:bg-amber-100",
      action: () => window.location.href = '/achievements',
      badge: "3"
    }
  ];

  const settingsActions = [
    {
      title: "App Settings",
      description: "Customize your experience",
      icon: Settings,
      action: onSettingsClick
    },
    {
      title: "Reminder Schedule",
      description: "Set up wellness reminders",
      icon: Calendar,
      action: () => window.location.href = '/reminders'
    }
  ];

  return (
    <Card className={`border-gray-300 bg-white shadow-lg ${className}`}>
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-bold flex items-center gap-2">
          <Bot className="h-5 w-5 text-primary" />
          Quick Access Hub
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Main Quick Actions */}
        <div className="grid grid-cols-2 gap-2">
          {quickActions.map((action, index) => (
            <Button
              key={index}
              variant="ghost"
              className={`h-20 flex flex-col items-center justify-center gap-1 relative ${action.bgColor} border border-primary/10`}
              onClick={action.action}
            >
              {action.badge && (
                <Badge 
                  className="absolute -top-1 -right-1 h-5 px-1.5 text-xs"
                  variant={action.badge === "NEW" ? "destructive" : "default"}
                >
                  {action.badge}
                </Badge>
              )}
              <action.icon className={`h-5 w-5 ${action.color}`} />
              <span className="text-xs font-medium text-center leading-tight">
                {action.title}
              </span>
              <span className="text-xs text-muted-foreground text-center leading-tight">
                {action.description}
              </span>
            </Button>
          ))}
        </div>

        {/* Settings & Configuration */}
        <div className="space-y-2">
          <h3 className="text-sm font-medium text-muted-foreground">Settings & More</h3>
          {settingsActions.map((action, index) => (
            <Button
              key={index}
              variant="ghost"
              className="w-full justify-start h-10 px-3"
              onClick={action.action}
            >
              <action.icon className="h-4 w-4 mr-3 text-muted-foreground" />
              <div className="flex-1 text-left">
                <div className="text-sm font-medium">{action.title}</div>
                <div className="text-xs text-muted-foreground">{action.description}</div>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </Button>
          ))}
        </div>

        {/* Quick Stats */}
        <div className="bg-background/60 rounded-lg p-3 border border-primary/10">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Today's Highlights</span>
            <Star className="h-4 w-4 text-amber-500" />
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div>
              <div className="text-lg font-bold text-primary">7.8k</div>
              <div className="text-xs text-muted-foreground">Steps</div>
            </div>
            <div>
              <div className="text-lg font-bold text-green-500">85%</div>
              <div className="text-xs text-muted-foreground">Safety</div>
            </div>
            <div>
              <div className="text-lg font-bold text-purple-500">3</div>
              <div className="text-xs text-muted-foreground">Goals</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default QuickAccessHub;