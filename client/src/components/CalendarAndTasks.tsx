import { FC, useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarDaysIcon, BellIcon, CheckSquareIcon, AlertCircleIcon } from "lucide-react";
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

// This component fetches and displays calendar events, tasks, and notifications
const CalendarAndTasks: FC = () => {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        
        // Here we would typically fetch data from the APIs
        // For now, we'll use sample data
        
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
  
  // Sort notifications by timestamp (most recent first) and read status
  const sortedNotifications = [...notifications].sort((a, b) => {
    // Unread notifications come first
    if (a.read !== b.read) {
      return a.read ? 1 : -1;
    }
    
    // Then sort by timestamp (most recent first)
    return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
  });
  
  // Get the current time and date formatted for display
  const currentDate = new Date();
  const formattedDate = currentDate.toLocaleDateString('en-US', { 
    weekday: 'long', 
    month: 'long', 
    day: 'numeric', 
    year: 'numeric'
  });
  const formattedTime = currentDate.toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit'
  });
  
  // Get the next event
  const nextEvent = upcomingEvents.length > 0 ? upcomingEvents[0] : null;
  
  return (
    <div className="space-y-6">
      {/* Current Date and Time with Next Event */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-medium flex items-center">
                <CalendarDaysIcon className="h-5 w-5 mr-2" />
                {formattedDate}
              </h3>
              <p className="text-sm text-muted-foreground">{formattedTime}</p>
            </div>
            
            {nextEvent && (
              <div className="bg-primary/10 rounded-lg p-3 max-w-sm">
                <p className="text-sm font-medium mb-1">Next: {nextEvent.title}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    {formatDate(nextEvent.date)}, {nextEvent.time}
                  </span>
                  <Badge 
                    variant="outline" 
                    className={`${
                      nextEvent.type === 'appointment' ? 'bg-blue-50 text-blue-700' : 
                      nextEvent.type === 'workout' ? 'bg-green-50 text-green-700' : 
                      'bg-purple-50 text-purple-700'
                    }`}
                  >
                    {nextEvent.type}
                  </Badge>
                </div>
                {nextEvent.location && (
                  <p className="text-xs mt-1">📍 {nextEvent.location}</p>
                )}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
      
      {/* Calendar Events */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center">
            <CalendarDaysIcon className="h-5 w-5 mr-2" />
            Upcoming Events
          </CardTitle>
          <CardDescription>Your scheduled appointments and activities</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="animate-pulse bg-muted rounded-lg p-4">
                  <div className="h-5 bg-muted-foreground/20 rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-muted-foreground/20 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          ) : upcomingEvents.length > 0 ? (
            <div className="space-y-3">
              {upcomingEvents.slice(0, 3).map(event => (
                <div key={event.id} className="bg-muted rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium">{event.title}</h3>
                    <Badge 
                      variant="outline" 
                      className={`${
                        event.type === 'appointment' ? 'bg-blue-50 text-blue-700' : 
                        event.type === 'workout' ? 'bg-green-50 text-green-700' : 
                        'bg-purple-50 text-purple-700'
                      }`}
                    >
                      {event.type}
                    </Badge>
                  </div>
                  <div className="mt-2 text-sm text-muted-foreground">
                    {formatDate(event.date)} • {event.time}
                    {event.location && (
                      <div className="mt-1">📍 {event.location}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6">
              <p className="text-muted-foreground">No upcoming events</p>
            </div>
          )}
        </CardContent>
      </Card>
      
      {/* Tasks */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center">
            <CheckSquareIcon className="h-5 w-5 mr-2" />
            Tasks
          </CardTitle>
          <CardDescription>Your reminders and to-do list</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="animate-pulse bg-muted rounded-lg p-4">
                  <div className="h-5 bg-muted-foreground/20 rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-muted-foreground/20 rounded w-1/3"></div>
                </div>
              ))}
            </div>
          ) : sortedTasks.length > 0 ? (
            <div className="space-y-3">
              {sortedTasks.map(task => (
                <div 
                  key={task.id} 
                  className={`bg-muted rounded-lg p-4 ${task.completed ? 'opacity-60' : ''}`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`mt-1 w-4 h-4 rounded-full border-2 flex-shrink-0 ${
                      task.completed 
                        ? 'bg-green-500 border-green-500' 
                        : 'border-muted-foreground'
                    }`}>
                      {task.completed && (
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
                        </svg>
                      )}
                    </div>
                    <div className="flex-grow">
                      <h3 className={`font-medium ${task.completed ? 'line-through' : ''}`}>
                        {task.title}
                      </h3>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-xs text-muted-foreground">
                          Due: {formatDate(task.dueDate)}
                        </span>
                        <Badge 
                          variant="outline" 
                          className={`${
                            task.priority === 'high' ? 'bg-red-50 text-red-700' : 
                            task.priority === 'medium' ? 'bg-amber-50 text-amber-700' : 
                            'bg-green-50 text-green-700'
                          }`}
                        >
                          {task.priority}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6">
              <p className="text-muted-foreground">No tasks</p>
            </div>
          )}
        </CardContent>
      </Card>
      
      {/* Notifications */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center">
            <BellIcon className="h-5 w-5 mr-2" />
            Notifications
          </CardTitle>
          <CardDescription>Recent updates and alerts</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="animate-pulse bg-muted rounded-lg p-4">
                  <div className="h-5 bg-muted-foreground/20 rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-muted-foreground/20 rounded w-1/3"></div>
                </div>
              ))}
            </div>
          ) : sortedNotifications.length > 0 ? (
            <div className="space-y-3">
              {sortedNotifications.map(notification => {
                // Format notification timestamp to relative time
                const notificationDate = new Date(notification.timestamp);
                const timeAgo = formatRelativeTime(notificationDate);
                
                return (
                  <div 
                    key={notification.id} 
                    className={`bg-muted rounded-lg p-4 relative ${!notification.read ? 'border-l-4 border-primary' : ''}`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`mt-1 w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${
                        notification.type === 'warning' 
                          ? 'bg-red-100 text-red-600' 
                          : notification.type === 'achievement'
                          ? 'bg-amber-100 text-amber-600'
                          : 'bg-blue-100 text-blue-600'
                      }`}>
                        {notification.type === 'warning' ? (
                          <AlertCircleIcon className="w-5 h-5" />
                        ) : notification.type === 'achievement' ? (
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.783-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
                          </svg>
                        ) : (
                          <BellIcon className="w-5 h-5" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-sm">{notification.message}</p>
                        <span className="text-xs text-muted-foreground">
                          {timeAgo}
                        </span>
                      </div>
                    </div>
                    {!notification.read && (
                      <div className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full"></div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-6">
              <p className="text-muted-foreground">No notifications</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

// Helper function to format relative time (e.g., "2 hours ago")
function formatRelativeTime(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSecs = Math.round(diffMs / 1000);
  const diffMins = Math.round(diffSecs / 60);
  const diffHours = Math.round(diffMins / 60);
  const diffDays = Math.round(diffHours / 24);

  if (diffSecs < 60) {
    return 'Just now';
  } else if (diffMins < 60) {
    return `${diffMins} minute${diffMins !== 1 ? 's' : ''} ago`;
  } else if (diffHours < 24) {
    return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`;
  } else if (diffDays < 7) {
    return `${diffDays} day${diffDays !== 1 ? 's' : ''} ago`;
  } else {
    // For older dates, show the actual date
    return date.toLocaleDateString();
  }
}

export default CalendarAndTasks;