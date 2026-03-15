import { FC, useState, useEffect } from "react";
import { CalendarDaysIcon, ClockIcon, CheckIcon, BellIcon, AlertCircleIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  type: "appointment" | "reminder" | "workout";
  location?: string;
}

interface Task {
  id: string;
  title: string;
  dueDate: string;
  priority: "high" | "medium" | "low";
  completed: boolean;
}

interface Notification {
  id: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: "info" | "warning" | "achievement";
}

const MiniCalendar: FC = () => {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();
  
  // Function to format relative time (like "5 minutes ago")
  const formatRelativeTime = (date: Date): string => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffSec = Math.floor(diffMs / 1000);
    const diffMin = Math.floor(diffSec / 60);
    const diffHour = Math.floor(diffMin / 60);
    const diffDay = Math.floor(diffHour / 24);
    
    if (diffDay > 0) {
      return `${diffDay} day${diffDay > 1 ? 's' : ''} ago`;
    } else if (diffHour > 0) {
      return `${diffHour} hour${diffHour > 1 ? 's' : ''} ago`;
    } else if (diffMin > 0) {
      return `${diffMin} minute${diffMin > 1 ? 's' : ''} ago`;
    } else {
      return 'Just now';
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        
        // Sample calendar events data
        const calendarData: CalendarEvent[] = [
          { 
            id: "evt-001", 
            title: "Fitness Assessment", 
            date: "2025-05-22", 
            time: "10:00 AM", 
            type: "appointment",
            location: "EmpowerLift Fitness Center"
          },
          { 
            id: "evt-002", 
            title: "Yoga Class", 
            date: "2025-05-21", 
            time: "5:30 PM", 
            type: "workout" 
          },
          { 
            id: "evt-003", 
            title: "Bra Fitting Appointment", 
            date: "2025-05-25", 
            time: "2:00 PM", 
            type: "appointment",
            location: "EmpowerLift Boutique"
          }
        ];
        
        // Sample tasks data
        const tasksData: Task[] = [
          {
            id: "task-001",
            title: "Update fitness profile",
            dueDate: "2025-05-20",
            priority: "high",
            completed: false
          },
          {
            id: "task-002",
            title: "Charge EmpowerLift bra",
            dueDate: "2025-05-20",
            priority: "medium",
            completed: true
          },
          {
            id: "task-003",
            title: "Review weekly fitness progress",
            dueDate: "2025-05-23",
            priority: "low",
            completed: false
          }
        ];
        
        // Sample notifications data
        const notificationsData: Notification[] = [
          {
            id: "notif-001",
            message: "Your EmpowerLift bra is due for a firmware update",
            timestamp: "2025-05-20T08:30:00",
            read: false,
            type: "info"
          },
          {
            id: "notif-002",
            message: "Congratulations! You've reached 10,000 steps today",
            timestamp: "2025-05-19T18:45:00",
            read: true,
            type: "achievement"
          },
          {
            id: "notif-003",
            message: "Battery level low (15%). Please charge your EmpowerLift bra",
            timestamp: "2025-05-19T20:10:00",
            read: false,
            type: "warning"
          }
        ];
        
        setEvents(calendarData);
        setTasks(tasksData);
        setNotifications(notificationsData);
      } catch (error) {
        console.error("Error fetching calendar and task data:", error);
        toast({
          title: "Error",
          description: "Failed to load calendar and task data.",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchData();
  }, [toast]);
  
  // Get today's date in YYYY-MM-DD format for comparison
  const today = new Date().toISOString().split('T')[0];
  
  // Function to format the date to a more readable format
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };
  
  // Sort events by date (closest first)
  const sortedEvents = [...events].sort((a, b) => {
    return new Date(a.date).getTime() - new Date(b.date).getTime();
  });
  
  // Get upcoming events (today and future)
  const upcomingEvents = sortedEvents.filter(event => event.date >= today);
  
  // Sort tasks by due date and priority
  const sortedTasks = [...tasks].sort((a, b) => {
    // Sort by completion status first
    if (a.completed !== b.completed) {
      return a.completed ? 1 : -1;
    }
    
    // Then by due date
    if (a.dueDate !== b.dueDate) {
      return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
    }
    
    // Then by priority
    const priorityWeight = { high: 0, medium: 1, low: 2 };
    return priorityWeight[a.priority] - priorityWeight[b.priority];
  });
  
  // Get the next event
  const nextEvent = upcomingEvents.length > 0 ? upcomingEvents[0] : null;
  
  // Get the next uncompleted task
  const nextTask = sortedTasks.find(task => !task.completed);
  
  // Sort notifications by timestamp (most recent first) and read status
  const sortedNotifications = [...notifications].sort((a, b) => {
    // Unread notifications come first
    if (a.read !== b.read) {
      return a.read ? 1 : -1;
    }
    
    // Then sort by timestamp (most recent first)
    return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
  });
  
  // Get the most important notification to display
  const importantNotification = sortedNotifications.length > 0 ? sortedNotifications[0] : null;

  return (
    <div className="mt-4 space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium flex items-center">
          <CalendarDaysIcon className="h-4 w-4 mr-1" />
          Calendar &amp; Tasks
        </h3>
      </div>
      
      {isLoading ? (
        <div className="animate-pulse space-y-2">
          <div className="h-12 bg-muted rounded-md"></div>
          <div className="h-10 bg-muted rounded-md"></div>
        </div>
      ) : (
        <div className="space-y-2">
          {/* Next Event */}
          {nextEvent && (
            <div className="bg-primary/5 rounded-lg p-2 text-sm">
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-0.5">
                  <ClockIcon className="h-3.5 w-3.5 text-primary" />
                </div>
                <div className="ml-2">
                  <div className="font-medium text-xs flex items-center">
                    <span>Next: {nextEvent.title}</span>
                    <Badge 
                      variant="outline" 
                      className={`ml-1 py-0 h-4 text-[0.6rem] ${
                        nextEvent.type === 'appointment' ? 'bg-blue-50 text-blue-700' : 
                        nextEvent.type === 'workout' ? 'bg-green-50 text-green-700' : 
                        'bg-purple-50 text-purple-700'
                      }`}
                    >
                      {nextEvent.type}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {formatDate(nextEvent.date)} • {nextEvent.time}
                    {nextEvent.location && (
                      <span className="ml-1">• {nextEvent.location}</span>
                    )}
                  </p>
                </div>
              </div>
            </div>
          )}
          
          {/* Next Task */}
          {nextTask && (
            <div className="bg-muted rounded-lg p-2 text-sm">
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-0.5">
                  <div className="w-3.5 h-3.5 rounded-full border border-muted-foreground flex items-center justify-center">
                    {nextTask.completed && <CheckIcon className="h-2.5 w-2.5 text-green-600" />}
                  </div>
                </div>
                <div className="ml-2 flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-xs">{nextTask.title}</p>
                    <Badge 
                      variant="outline" 
                      className={`py-0 h-4 text-[0.6rem] ${
                        nextTask.priority === 'high' ? 'bg-red-50 text-red-700' : 
                        nextTask.priority === 'medium' ? 'bg-amber-50 text-amber-700' : 
                        'bg-green-50 text-green-700'
                      }`}
                    >
                      {nextTask.priority}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Due: {formatDate(nextTask.dueDate)}
                  </p>
                </div>
              </div>
            </div>
          )}
          
          {/* Important Notification */}
          {importantNotification && (
            <div className={`rounded-lg p-2 text-sm ${!importantNotification.read ? 'bg-primary/10 border-l-2 border-primary' : 'bg-muted/70'}`}>
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-0.5">
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
                    importantNotification.type === 'warning' 
                      ? 'bg-red-100 text-red-600' 
                      : importantNotification.type === 'achievement'
                      ? 'bg-amber-100 text-amber-600'
                      : 'bg-blue-100 text-blue-600'
                  }`}>
                    {importantNotification.type === 'warning' ? (
                      <AlertCircleIcon className="h-3 w-3" />
                    ) : importantNotification.type === 'achievement' ? (
                      <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.783-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
                      </svg>
                    ) : (
                      <BellIcon className="h-3 w-3" />
                    )}
                  </div>
                </div>
                <div className="ml-2 flex-1">
                  <p className="text-xs">{importantNotification.message}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatRelativeTime(new Date(importantNotification.timestamp))}
                  </p>
                </div>
              </div>
            </div>
          )}
          
          {!nextEvent && !nextTask && !importantNotification && (
            <div className="text-center py-2 text-xs text-muted-foreground">
              No upcoming events, tasks, or notifications
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default MiniCalendar;