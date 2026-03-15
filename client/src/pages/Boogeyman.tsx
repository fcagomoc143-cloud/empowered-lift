import { FC, useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import NavBar from "@/components/NavBar";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  Camera, MapPin, ThumbsUp, ThumbsDown, MoreHorizontal, MessageCircle, Share2, 
  AlertTriangle, Flag, Clock, Shield, Image as ImageIcon, Facebook, Twitter, Instagram, Send, Users, XCircle as X,
  BadgeCheck, Calendar
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { queryClient } from "@/lib/queryClient";

// Types for the Boogeyman reports
interface BoogeymanReport {
  id: number;
  image: string;
  userAvatar: string;
  userName: string;
  datePosted: string;
  location: string;
  description: string;
  upvotes: number;
  downvotes: number;
  commentCount: number;
  tags: string[];
  verified: boolean;
  verifiedByAuthorities?: boolean;
  timestamp: string;
  userHasVoted?: 'up' | 'down' | null;
  category: ReportCategory;
  region: string;
  isAnonymous?: boolean;
}

// Categories for safety reports
type ReportCategory = 
  | "Stalking" 
  | "Harassment" 
  | "Inappropriate Photography" 
  | "Following" 
  | "Intimidation" 
  | "Unwanted Attention"
  | "Aggressive Behavior"
  | "Sexual Predator Behavior"
  | "Drink Spiking";

// Mock data for demonstration
const mockReports: BoogeymanReport[] = [
  {
    id: 7,
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80",
    userAvatar: "https://images.unsplash.com/photo-1520635360276-79f3dbd809f6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&q=80",
    userName: "Elena S.",
    datePosted: "Today",
    location: "Southside Nightclub, Central District",
    description: "Saw this man at Club Nova attempting to put something in multiple women's drinks when they weren't looking. Security was notified and escorted him out. Be cautious if you see him in other venues.",
    upvotes: 52,
    downvotes: 0,
    commentCount: 8,
    tags: ["nightclub", "drinks", "security", "alert"],
    verified: true,
    verifiedByAuthorities: true,
    timestamp: "May 22, 2025 - 1:15 AM",
    category: "Drink Spiking",
    region: "Southside"
  },
  {
    id: 8,
    image: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80",
    userAvatar: "https://images.unsplash.com/photo-1534751516642-a1af1ef26a56?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&q=80",
    userName: "Maria C.",
    datePosted: "Yesterday",
    location: "Downtown Gym, Fitness Center",
    description: "This man has been approaching women at the gym claiming to be a trainer. He gets too close, makes inappropriate comments, and has been seen following women to their cars. Management has been notified.",
    upvotes: 38,
    downvotes: 0,
    commentCount: 7,
    tags: ["gym", "inappropriate", "trainer", "stalking"],
    verified: true,
    verifiedByAuthorities: false,
    timestamp: "May 21, 2025 - 5:45 PM",
    category: "Sexual Predator Behavior",
    region: "Downtown"
  },
  {
    id: 9,
    image: "https://images.unsplash.com/photo-1611485988300-b7ef6a1766fa?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80",
    userAvatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&q=80",
    userName: "Rebecca W.",
    datePosted: "2 days ago",
    location: "Bus Terminal, Route 17",
    description: "This individual became extremely aggressive and confrontational when the bus was full. He targeted women specifically, demanding they give up their seats while shouting threats. Bus driver had to call security.",
    upvotes: 42,
    downvotes: 1,
    commentCount: 12,
    tags: ["bus", "aggressive", "public transit", "threats"],
    verified: true,
    verifiedByAuthorities: true,
    timestamp: "May 20, 2025 - 8:20 AM",
    category: "Aggressive Behavior",
    region: "Eastside"
  },
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=880&q=80",
    userAvatar: "https://images.unsplash.com/photo-1601412436009-d964bd02edbc?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&q=80",
    userName: "Sarah J.",
    datePosted: "Yesterday",
    location: "Downtown, near Central Park",
    description: "This man was following me for several blocks. He was wearing a dark jacket and seemed to be watching several women in the area. Be careful if you see him.",
    upvotes: 32,
    downvotes: 2,
    commentCount: 5,
    tags: ["stalking", "following", "downtown"],
    verified: true,
    verifiedByAuthorities: true,
    timestamp: "May 20, 2025 - 7:30 PM",
    category: "Following",
    region: "Downtown"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=876&q=80",
    userAvatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&q=80",
    userName: "Rebecca T.",
    datePosted: "2 days ago",
    location: "Eastside Mall, parking lot",
    description: "This person approached several women in the parking lot offering 'help' with bags, then tried to follow me to my car. Mall security has been notified.",
    upvotes: 45,
    downvotes: 1,
    commentCount: 12,
    tags: ["harassment", "parking lot", "mall"],
    verified: true,
    timestamp: "May 19, 2025 - 3:15 PM",
    category: "Harassment",
    region: "Eastside"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80",
    userAvatar: "https://images.unsplash.com/photo-1592621385612-4d7129426394?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&q=80",
    userName: "Michelle K.",
    datePosted: "3 days ago",
    location: "West Side Transit Station",
    description: "This man was taking photos of women without consent at the transit station. He was confronted by transit police but they let him go. Be aware if you're waiting for the train here.",
    upvotes: 86,
    downvotes: 4,
    commentCount: 23,
    tags: ["photos", "transit", "harassment"],
    verified: false,
    timestamp: "May 18, 2025 - 5:45 PM",
    category: "Inappropriate Photography",
    region: "Westside"
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80",
    userAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&q=80",
    userName: "Jessica M.",
    datePosted: "4 days ago",
    location: "Riverside Park, jogging path",
    description: "This man has been at the park for the last three days, sitting on a bench and staring at female joggers. He sometimes follows them for short distances before returning to the bench.",
    upvotes: 65,
    downvotes: 2,
    commentCount: 18,
    tags: ["stalking", "park", "jogging"],
    verified: true,
    timestamp: "May 17, 2025 - 8:15 AM",
    category: "Stalking",
    region: "Riverside"
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80",
    userAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&q=80",
    userName: "Amanda L.",
    datePosted: "5 days ago",
    location: "North Business District, Coffee Shop",
    description: "This person came into the coffee shop and was extremely aggressive with female staff, raising his voice and making intimidating gestures when they asked him to wait his turn.",
    upvotes: 42,
    downvotes: 3,
    commentCount: 15,
    tags: ["intimidation", "aggressive", "business district"],
    verified: false,
    timestamp: "May 16, 2025 - 3:30 PM",
    category: "Intimidation",
    region: "Northside"
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80",
    userAvatar: "https://images.unsplash.com/photo-1602233158242-3ba0ac4d2167?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&q=80",
    userName: "Olivia T.",
    datePosted: "1 week ago",
    location: "College Campus, Library",
    description: "This individual has been approaching women studying alone in the library, repeatedly asking for phone numbers and social media despite clear rejections. Campus security has been notified.",
    upvotes: 78,
    downvotes: 1,
    commentCount: 27,
    tags: ["unwanted attention", "campus", "persistent"],
    verified: true,
    timestamp: "May 14, 2025 - 2:45 PM",
    category: "Unwanted Attention",
    region: "University District"
  }
];

// Comments mock data
interface Comment {
  id: number;
  reportId: number;
  userAvatar: string;
  userName: string;
  text: string;
  timestamp: string;
  likes: number;
  userHasLiked?: boolean;
}

const mockComments: Comment[] = [
  {
    id: 5,
    reportId: 7,
    userAvatar: "https://images.unsplash.com/photo-1569913486515-b74bf7751574?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&q=80",
    userName: "Maria R.",
    text: "I was at Club Nova last night too and saw this man. He was definitely watching drinks and attempting to approach women who were alone. Security removed him quickly when I reported him.",
    timestamp: "2 hours ago",
    likes: 15
  },
  {
    id: 6,
    reportId: 7,
    userAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&q=80",
    userName: "Officer Wilson",
    text: "Police Department here. We're aware of this individual and have received multiple reports from different nightclubs. We have him in custody and are investigating these incidents.",
    timestamp: "30 minutes ago",
    likes: 38
  },
  {
    id: 7,
    reportId: 8,
    userAvatar: "https://images.unsplash.com/photo-1557862921-37829c790f19?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&q=80",
    userName: "Fitness Coach Taylor",
    text: "I work at this gym and can confirm. We've banned this individual after multiple complaints. He does not work for our gym or any gym in the area. Please report any sightings to management.",
    timestamp: "12 hours ago",
    likes: 22
  },
  {
    id: 8,
    reportId: 9,
    userAvatar: "https://images.unsplash.com/photo-1504199367641-aba8151af406?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&q=80",
    userName: "Transit Security",
    text: "This incident has been recorded in our system. The individual has been issued a warning and we've increased security presence on Route 17. Thank you for your report.",
    timestamp: "1 day ago",
    likes: 17
  },
  {
    id: 1,
    reportId: 1,
    userAvatar: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&q=80",
    userName: "Lisa M.",
    text: "I saw this same person last week in the same area. He was also following women there. I reported him to the police.",
    timestamp: "Yesterday",
    likes: 8
  },
  {
    id: 2,
    reportId: 1,
    userAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&q=80",
    userName: "Jennifer P.",
    text: "Thank you for posting this. I walk through this area every day after work. Will be extra cautious now.",
    timestamp: "12 hours ago",
    likes: 5
  },
  {
    id: 3,
    reportId: 2,
    userAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&q=80",
    userName: "Nora H.",
    text: "I had a similar experience with this person. He tried to grab my shopping bag claiming he wanted to 'help.' Security needs to do more.",
    timestamp: "1 day ago",
    likes: 12
  },
  {
    id: 4,
    reportId: 3,
    userAvatar: "https://images.unsplash.com/photo-1523824921871-d6f1a15151f1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&q=80",
    userName: "Tina L.",
    text: "I can confirm this happened. I witnessed this whole incident and reported it too. They need better security at this station.",
    timestamp: "2 days ago",
    likes: 9
  }
];

// Notification radius options
type NotificationRadius = "Current Location" | "5 Blocks" | "City-wide" | "Province/State";

interface EmergencyAlert {
  id: number;
  userId: number;
  userName: string;
  message: string;
  timestamp: string;
  location: string;
  coordinates: { lat: number; lng: number };
  radius: NotificationRadius;
  expiresAt: string;
}

const Boogeyman: FC = () => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("feed");
  const [comments, setComments] = useState<Comment[]>(mockComments);
  const [selectedReport, setSelectedReport] = useState<BoogeymanReport | null>(null);
  const [newComment, setNewComment] = useState("");
  const [showCamera, setShowCamera] = useState(false);
  const [viewAllLocations, setViewAllLocations] = useState(false);
  const [viewMode, setViewMode] = useState<"full" | "thumbnail" | "map" | "heatmap">("full");
  const [showEmergencyForm, setShowEmergencyForm] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const [alertRadius, setAlertRadius] = useState<NotificationRadius>("5 Blocks");
  const [filterCategory, setFilterCategory] = useState<ReportCategory | "All">("All");
  const [timeFilter, setTimeFilter] = useState<"24h" | "1h" | "1w" | "1m" | "1y">("24h");
  const [mapIsVisible, setMapIsVisible] = useState(true);
  const [selectedMapReport, setSelectedMapReport] = useState<BoogeymanReport | null>(null);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [showSafeTips, setShowSafeTips] = useState(false);
  const [showSafeWalkForm, setShowSafeWalkForm] = useState(false);
  const [safeWalkDate, setSafeWalkDate] = useState<string>("");
  const [safeWalkTime, setSafeWalkTime] = useState<string>("");
  const [safeWalkLocation, setSafeWalkLocation] = useState<string>("");
  const [localReports, setLocalReports] = useState<BoogeymanReport[]>([]);
  
  // Fetch safety reports from the API
  const { data: safetyReportsData, isLoading } = useQuery({
    queryKey: ['/api/safety-reports'],
    retry: false
  });
  
  // Process reports when data is loaded
  useEffect(() => {
    if (safetyReportsData) {
      const transformed = transformReportData(safetyReportsData as any[] || []);
      setLocalReports(transformed);
    }
  }, [safetyReportsData]);
  
  // Transform API data to match our BoogeymanReport interface
  const transformReportData = (apiData: any[]): BoogeymanReport[] => {
    if (!apiData || !Array.isArray(apiData)) return [];
    
    return apiData.map(report => ({
      id: report.id,
      image: report.image,
      userAvatar: report.image, // Using same image as avatar for now
      userName: report.userName,
      datePosted: formatDatePosted(report.datePosted),
      location: report.location,
      description: report.description,
      upvotes: report.upvotes || 0,
      downvotes: report.downvotes || 0,
      commentCount: report.commentCount || 0,
      tags: Array.isArray(report.tags) ? report.tags : [],
      verified: !!report.verified,
      verifiedByAuthorities: !!report.verifiedByAuthorities,
      timestamp: new Date(report.datePosted).toLocaleString(),
      category: report.category as ReportCategory,
      region: report.region,
      isAnonymous: !!report.isAnonymous,
    }));
  };
  
  // Format the date for display
  const formatDatePosted = (dateString: string): string => {
    if (!dateString) return "Recently";
    
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) {
      return "Today";
    } else if (diffDays === 1) {
      return "Yesterday";
    } else if (diffDays < 7) {
      return `${diffDays} days ago`;
    } else if (diffDays < 30) {
      return `${Math.floor(diffDays / 7)} weeks ago`;
    } else {
      return date.toLocaleDateString();
    }
  };
  
  // Function to handle upvoting a report
  const handleUpvote = async (reportId: number) => {
    try {
      // Make API request to update the report in the database
      await fetch(`/api/safety-reports/${reportId}/upvote`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      // Re-fetch the data to make sure we're in sync
      queryClient.invalidateQueries({ queryKey: ['/api/safety-reports'] });
      
      toast({
        title: "Vote recorded",
        description: "Thank you for helping keep our community safe.",
        variant: "default"
      });
    } catch (error) {
      toast({
        title: "Error recording vote",
        description: "There was a problem processing your vote. Please try again.",
        variant: "destructive"
      });
      console.error("Error upvoting report:", error);
    }
  };
  
  // Function to handle downvoting a report
  const handleDownvote = async (reportId: number) => {
    try {
      // Make API request to update the report in the database
      await fetch(`/api/safety-reports/${reportId}/downvote`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      // Re-fetch the data to make sure we're in sync
      queryClient.invalidateQueries({ queryKey: ['/api/safety-reports'] });
      
      toast({
        title: "Vote recorded",
        description: "Thank you for your feedback.",
        variant: "default"
      });
    } catch (error) {
      toast({
        title: "Error recording vote",
        description: "There was a problem processing your vote. Please try again.",
        variant: "destructive"
      });
      console.error("Error downvoting report:", error);
    };
  };
  
  // Function to handle commenting on a report
  const handleComment = () => {
    if (!selectedReport || !newComment.trim()) return;
    
    const newCommentObj: Comment = {
      id: comments.length + 1,
      reportId: selectedReport.id,
      userAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&q=80",
      userName: "You",
      text: newComment,
      timestamp: "Just now",
      likes: 0
    };
    
    setComments([...comments, newCommentObj]);
    setNewComment("");
    
    // Update comment count in reports
    setReports(prevReports =>
      prevReports.map(report =>
        report.id === selectedReport.id
          ? { ...report, commentCount: report.commentCount + 1 }
          : report
      )
    );
    
    toast({
      title: "Comment posted",
      description: "Your comment has been added to this report.",
    });
  };
  
  // Function to simulate taking a photo and creating a new report
  const handleTakePhoto = () => {
    setShowCamera(false);
    toast({
      title: "Photo captured",
      description: "Your safety report is being processed with location data.",
    });
    
    // After a brief delay, show "report created" toast
    setTimeout(() => {
      toast({
        title: "Boogeyman Report Created",
        description: "Thank you for helping keep the community safe. Your report is now live.",
      });
      
      // Add a mock new report
      const newReport: BoogeymanReport = {
        id: reports.length + 1,
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80",
        userAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&q=80",
        userName: "You",
        datePosted: "Just now",
        location: "Current Location - Downtown",
        description: "Suspicious individual loitering near the coffee shop. Has approached several women asking for personal information.",
        upvotes: 1,
        downvotes: 0,
        commentCount: 0,
        tags: ["loitering", "harassment", "downtown"],
        verified: false,
        timestamp: "May 21, 2025 - " + new Date().toLocaleTimeString(),
        userHasVoted: 'up',
        category: "Unwanted Attention",
        region: "Downtown"
      };
      
      setReports([newReport, ...reports]);
    }, 2000);
  };
  
  // Function to send emergency alert
  const handleSendAlert = () => {
    if (!alertMessage.trim()) {
      toast({
        title: "Alert message required",
        description: "Please provide a description of the situation.",
        variant: "destructive"
      });
      return;
    }
    
    setShowEmergencyForm(false);
    
    toast({
      title: "Sending Emergency Alert",
      description: `Notifying users within ${alertRadius} of your location...`,
    });
    
    // After a brief delay, show alert sent confirmation
    setTimeout(() => {
      toast({
        title: "Emergency Alert Sent",
        description: `Your alert has been sent to 27 users in your area. Stay safe.`,
        variant: "default"
      });
      
      // Reset form
      setAlertMessage("");
    }, 1500);
  };
  
  // Function to share a report to social media
  const handleShare = (platform: string, reportId: number) => {
    toast({
      title: `Shared to ${platform}`,
      description: "Thank you for spreading awareness to keep others safe.",
    });
  };
  
  // Function to report inappropriate content
  const handleReportContent = (reportId: number) => {
    toast({
      title: "Content reported",
      description: "Our moderators will review this post. Thank you for helping maintain community standards.",
    });
  };
  
  // Function to like a comment
  const handleLikeComment = (commentId: number) => {
    setComments(prevComments => 
      prevComments.map(comment => 
        comment.id === commentId 
          ? { 
              ...comment, 
              likes: comment.userHasLiked ? comment.likes - 1 : comment.likes + 1,
              userHasLiked: !comment.userHasLiked
            } 
          : comment
      )
    );
  };

  return (
    <div className="min-h-screen pb-24">
      <NavBar onSettingsClick={() => console.log('Settings clicked')} />
      
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center mb-6">
          <Shield className="h-8 w-8 text-pink-600 mr-3" />
          <div>
            <h1 className="text-2xl font-bold text-pink-600">1-800-Boogeyman</h1>
            <p className="text-sm text-gray-600">Community alerts about suspicious individuals</p>
          </div>
        </div>
        
        {/* Real-Time Map */}
        {mapIsVisible && (
          <Card className="mb-6 border-blue-200 overflow-hidden">
            <div className="bg-blue-600 text-white px-4 py-2 flex justify-between items-center">
              <h3 className="font-semibold">Real-Time Boogeyman Map</h3>
              <div className="flex items-center space-x-2">
                <span className="text-sm">Time Period:</span>
                <select 
                  className="text-sm bg-blue-700 text-white border border-blue-400 rounded px-2 py-1"
                  value={timeFilter}
                  onChange={(e) => setTimeFilter(e.target.value as "24h" | "1h" | "1w" | "1m" | "1y")}
                >
                  <option value="1h">Last Hour</option>
                  <option value="24h">Last 24 Hours</option>
                  <option value="1w">Last Week</option>
                  <option value="1m">Last Month</option>
                  <option value="1y">Last Year</option>
                </select>
                <Button size="sm" variant="outline" 
                  className="bg-blue-700 text-white border-blue-400 hover:bg-blue-800"
                  onClick={() => setMapIsVisible(false)}>
                  Hide Map
                </Button>
              </div>
            </div>
            
            <div className="relative">
              {/* Map with city view */}
              <div className="h-80 bg-slate-200 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=40.7128,-74.0060&zoom=12&size=800x600&maptype=roadmap&style=feature:road|color:0xFFFFFF&style=feature:landscape|color:0xEEEEEE&style=feature:poi|color:0xDDDDDD')] bg-cover bg-center"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-white/10 to-transparent"></div>
                
                {/* Map Pins */}
                <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="relative group" onClick={() => setSelectedMapReport(localReports[0] || null)}>
                    <div className="h-8 w-8 bg-red-500 rounded-full animate-pulse cursor-pointer overflow-hidden border-2 border-white">
                      {localReports && localReports.length > 0 && (
                        <img 
                          src={localReports[0].image}
                          alt={localReports[0].userName}
                          className="h-full w-full object-cover"
                        />
                      )}
                    </div>
                    <div className="absolute -bottom-1 left-1/2 h-6 w-1 bg-red-500 transform -translate-x-1/2"></div>
                    <div className="absolute opacity-0 group-hover:opacity-100 -top-20 left-1/2 transform -translate-x-1/2 bg-white p-2 rounded shadow-lg w-48 text-xs transition-opacity">
                      {localReports && localReports.length > 0 ? (
                        <>
                          <p className="font-semibold">{localReports[0].category}</p>
                          <p className="text-gray-600">{localReports[0].location}</p>
                        </>
                      ) : (
                        <p className="font-semibold">Loading data...</p>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="absolute top-1/2 left-1/3 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="relative group" onClick={() => localReports && localReports.length > 1 ? setSelectedMapReport(localReports[1]) : null}>
                    <div className="h-8 w-8 bg-amber-500 rounded-full animate-pulse cursor-pointer overflow-hidden border-2 border-white">
                      {localReports && localReports.length > 1 && (
                        <img 
                          src={localReports[1].image}
                          alt={localReports[1].userName}
                          className="h-full w-full object-cover"
                        />
                      )}
                    </div>
                    <div className="absolute -bottom-1 left-1/2 h-6 w-1 bg-amber-500 transform -translate-x-1/2"></div>
                    <div className="absolute opacity-0 group-hover:opacity-100 -top-20 left-1/2 transform -translate-x-1/2 bg-white p-2 rounded shadow-lg w-48 text-xs transition-opacity">
                      {localReports && localReports.length > 1 ? (
                        <>
                          <p className="font-semibold">{localReports[1].category}</p>
                          <p className="text-gray-600">{localReports[1].location}</p>
                        </>
                      ) : (
                        <p className="font-semibold">Loading data...</p>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="absolute bottom-1/4 right-1/3 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="relative group" onClick={() => localReports && localReports.length > 2 ? setSelectedMapReport(localReports[2]) : null}>
                    <div className="relative">
                      <div className="h-8 w-8 bg-purple-500 rounded-full animate-pulse cursor-pointer overflow-hidden border-2 border-white">
                        {localReports && localReports.length > 2 && (
                          <img 
                            src={localReports[2].image}
                            alt={localReports[2].userName}
                            className="h-full w-full object-cover"
                          />
                        )}
                      </div>
                      <div className="absolute h-12 w-12 bg-purple-500 rounded-full animate-ping opacity-50"></div>
                      <div className="absolute h-16 w-16 bg-purple-500 rounded-full animate-ping opacity-30" style={{animationDelay: '0.3s'}}></div>
                    </div>
                    <div className="absolute -bottom-1 left-1/2 h-6 w-1 bg-purple-500 transform -translate-x-1/2"></div>
                    <div className="absolute opacity-0 group-hover:opacity-100 -top-20 left-1/2 transform -translate-x-1/2 bg-white p-2 rounded shadow-lg w-48 text-xs transition-opacity">
                      {localReports && localReports.length > 2 ? (
                        <>
                          <p className="font-semibold">{localReports[2].category}</p>
                          <p className="text-red-600 font-bold">ACTIVE ALERT</p>
                          <p className="text-gray-600">{localReports[2].location}</p>
                        </>
                      ) : (
                        <p className="font-semibold">Loading data...</p>
                      )}
                    </div>
                  </div>
                </div>
                    {/* This is just placeholder content - our real pins are above */}
                  </div>
                </div>
                
                <div className="absolute top-1/2 left-1/3 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="relative group" onClick={() => setSelectedMapReport(reports[1])}>
                    <div className="h-6 w-6 bg-orange-500 rounded-full animate-pulse cursor-pointer"></div>
                    <div className="absolute -bottom-1 left-1/2 h-8 w-1 bg-orange-500 transform -translate-x-1/2"></div>
                    <div className="absolute opacity-0 group-hover:opacity-100 -top-16 left-1/2 transform -translate-x-1/2 bg-white p-2 rounded shadow-lg w-48 text-xs transition-opacity">
                      <p className="font-semibold">Harassment incident</p>
                      <p className="text-gray-600">Reported 2 days ago at Eastside Mall</p>
                    </div>
                  </div>
                </div>
                
                <div className="absolute bottom-1/4 right-1/3 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="relative group" onClick={() => setSelectedMapReport(reports[2])}>
                    <div className="h-6 w-6 bg-purple-500 rounded-full animate-pulse cursor-pointer"></div>
                    <div className="absolute -bottom-1 left-1/2 h-8 w-1 bg-purple-500 transform -translate-x-1/2"></div>
                    <div className="absolute opacity-0 group-hover:opacity-100 -top-16 left-1/2 transform -translate-x-1/2 bg-white p-2 rounded shadow-lg w-48 text-xs transition-opacity">
                      <p className="font-semibold">Photography incident</p>
                      <p className="text-gray-600">Reported 3 days ago at Transit Station</p>
                    </div>
                  </div>
                </div>
                
                <div className="absolute top-2/3 left-2/3 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="relative group" onClick={() => setSelectedMapReport(reports[3])}>
                    <div className="h-6 w-6 bg-red-500 rounded-full animate-pulse cursor-pointer"></div>
                    <div className="absolute -bottom-1 left-1/2 h-8 w-1 bg-red-500 transform -translate-x-1/2"></div>
                    <div className="absolute opacity-0 group-hover:opacity-100 -top-16 left-1/2 transform -translate-x-1/2 bg-white p-2 rounded shadow-lg w-48 text-xs transition-opacity">
                      <p className="font-semibold">Stalking incident</p>
                      <p className="text-gray-600">Reported 4 days ago at Riverside Park</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Legend */}
              <div className="absolute bottom-2 left-2 bg-white bg-opacity-80 p-2 rounded-md text-xs">
                <div className="flex items-center mb-1">
                  <span className="h-3 w-3 bg-red-500 rounded-full mr-2"></span>
                  <span>Following/Stalking</span>
                </div>
                <div className="flex items-center mb-1">
                  <span className="h-3 w-3 bg-orange-500 rounded-full mr-2"></span>
                  <span>Harassment</span>
                </div>
                <div className="flex items-center">
                  <span className="h-3 w-3 bg-purple-500 rounded-full mr-2"></span>
                  <span>Other Incidents</span>
                </div>
              </div>
              
              {/* Map Stats */}
              <div className="absolute top-2 right-2 bg-white bg-opacity-80 p-2 rounded-md text-xs">
                <div className="font-semibold text-center mb-1">Recent Activity</div>
                <div className="grid grid-cols-2 gap-x-3 gap-y-1">
                  <div>Last Hour:</div><div className="text-right">3 reports</div>
                  <div>Today:</div><div className="text-right">12 reports</div>
                  <div>This Week:</div><div className="text-right">47 reports</div>
                </div>
              </div>
            </div>
            
            {/* Selected Report Detail */}
            {selectedMapReport && (
              <div className="p-4 border-t border-blue-200">
                <div className="flex items-start space-x-3">
                  <div className="shrink-0">
                    <img src={selectedMapReport.image} alt="Reported person" className="h-16 w-16 object-cover rounded-md" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between mb-1">
                      <h4 className="font-semibold">{selectedMapReport.category} Incident</h4>
                      <span className="text-sm text-gray-500">{selectedMapReport.datePosted}</span>
                    </div>
                    <p className="text-sm text-gray-700 mb-2">{selectedMapReport.description}</p>
                    <div className="flex items-center text-sm">
                      <MapPin className="h-4 w-4 text-gray-500 mr-1" />
                      <span className="text-gray-600">{selectedMapReport.location}</span>
                    </div>
                    <div className="flex space-x-2 mt-2">
                      <Button size="sm" variant="outline" onClick={() => setSelectedReport(selectedMapReport)}>
                        View Full Details
                      </Button>
                      <Button size="sm" variant="outline" className="text-green-600 border-green-200">
                        <ThumbsUp className="h-4 w-4 mr-1" />
                        Confirm Sighting
                      </Button>
                      <Button size="sm" variant="outline" className="ml-auto text-blue-600 border-blue-200">
                        <X className="h-4 w-4" onClick={() => setSelectedMapReport(null)} />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </Card>
        )}
        
        {!mapIsVisible && (
          <div className="mb-4 flex justify-center">
            <Button 
              onClick={() => setMapIsVisible(true)}
              className="bg-blue-600 hover:bg-blue-700"
            >
              <MapPin className="h-4 w-4 mr-2" />
              Show Boogeyman Map
            </Button>
          </div>
        )}
        
        {/* Information card */}
        <Card className="mb-6 border-pink-200 bg-pink-50/50">
          <CardContent className="pt-6">
            <div className="flex items-start space-x-4">
              <AlertTriangle className="h-8 w-8 text-pink-600 shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-pink-800 mb-1">Community Safety Network</h3>
                <p className="text-sm text-gray-700 mb-2">
                  This feature allows you to share and view reports of potentially threatening individuals. Please use responsibly and verify information when possible.
                </p>
                <div className="flex space-x-2">
                  <Badge variant="outline" className="bg-white text-pink-600 border-pink-200">145 active reports</Badge>
                  <Badge variant="outline" className="bg-white text-green-600 border-green-200">37 verified</Badge>
                  <Badge variant="outline" className="bg-white text-blue-600 border-blue-200">12 in your area</Badge>
                  <Badge variant="outline" className="bg-white text-purple-600 border-purple-200 cursor-pointer" onClick={() => setViewAllLocations(true)}>View All Locations</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Add Report & Tabs */}
        <div className="flex flex-col mb-6 space-y-4">
          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <Button 
              className="bg-pink-600 hover:bg-pink-700 py-6 text-lg"
              onClick={() => setShowCamera(true)}
            >
              <Camera className="h-5 w-5 mr-2" />
              Upload Photo & Report
            </Button>
            
            <Button
              className="bg-red-600 hover:bg-red-700 py-6 text-lg"
              onClick={() => setShowEmergencyForm(true)}
            >
              <AlertTriangle className="h-5 w-5 mr-2" />
              Send Emergency Alert
            </Button>
            
            <Button
              className="bg-green-600 hover:bg-green-700 py-6 text-lg"
              onClick={() => setShowSafeWalkForm(true)}
            >
              <Users className="h-5 w-5 mr-2" />
              Schedule Safe Walk
            </Button>
          </div>
          
          {/* Safety Tips Section */}
          {showSafeTips && (
            <Card className="mb-4 border-green-200 bg-green-50/50">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-center">
                  <CardTitle className="text-lg text-green-800 flex items-center">
                    <Shield className="h-5 w-5 mr-2 text-green-600" />
                    Safety Tips for Your Area
                  </CardTitle>
                  <Button variant="ghost" size="sm" onClick={() => setShowSafeTips(false)} className="h-8 w-8 p-0">
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                <CardDescription>
                  Based on recent reports in your current location
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start space-x-2">
                    <div className="bg-green-100 text-green-700 rounded-full h-6 w-6 flex items-center justify-center shrink-0 mt-0.5">1</div>
                    <div>
                      <p className="text-sm font-medium">Be aware of individuals following you</p>
                      <p className="text-xs text-gray-600">Several following incidents reported nearby. Vary your routes and be unpredictable in your routines.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-2">
                    <div className="bg-green-100 text-green-700 rounded-full h-6 w-6 flex items-center justify-center shrink-0 mt-0.5">2</div>
                    <div>
                      <p className="text-sm font-medium">Use the buddy system at Eastside Mall</p>
                      <p className="text-xs text-gray-600">The parking lot has had multiple harassment reports. Shop with a friend or use our Safe Walk feature.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-2">
                    <div className="bg-green-100 text-green-700 rounded-full h-6 w-6 flex items-center justify-center shrink-0 mt-0.5">3</div>
                    <div>
                      <p className="text-sm font-medium">Be cautious at the West Side Transit Station</p>
                      <p className="text-xs text-gray-600">Reports of inappropriate photography in this area. Stay in well-lit, populated areas of the station.</p>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="pt-0">
                <Button variant="outline" className="w-full text-green-700 border-green-200">
                  See All Safety Tips
                </Button>
              </CardFooter>
            </Card>
          )}
          
          {!showSafeTips && (
            <div className="mb-4">
              <Button 
                variant="outline" 
                className="w-full border-green-200 text-green-700"
                onClick={() => setShowSafeTips(true)}
              >
                <Shield className="h-4 w-4 mr-2" />
                Show Area Safety Tips
              </Button>
            </div>
          )}
          
          {/* View Controls */}
          <div className="flex justify-between items-center p-2 bg-gray-100 rounded-md">
            <div className="flex space-x-1">
              <Button 
                size="sm" 
                variant={viewMode === "full" ? "default" : "outline"}
                onClick={() => setViewMode("full")}
              >
                Full View
              </Button>
              <Button 
                size="sm" 
                variant={viewMode === "thumbnail" ? "default" : "outline"}
                onClick={() => setViewMode("thumbnail")}
              >
                Thumbnails
              </Button>
              <Button 
                size="sm" 
                variant={viewMode === "map" ? "default" : "outline"}
                onClick={() => setViewMode("map")}
              >
                Map View
              </Button>
              <Button 
                size="sm" 
                variant={viewMode === "heatmap" ? "default" : "outline"}
                onClick={() => setViewMode("heatmap")}
              >
                Danger Heatmap
              </Button>
            </div>
            
            <div>
              <select 
                className="p-1 text-sm border rounded-md"
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value as ReportCategory | "All")}
              >
                <option value="All">All Categories</option>
                <option value="Stalking">Stalking</option>
                <option value="Harassment">Harassment</option>
                <option value="Inappropriate Photography">Inappropriate Photography</option>
                <option value="Following">Following</option>
                <option value="Intimidation">Intimidation</option>
                <option value="Unwanted Attention">Unwanted Attention</option>
              </select>
            </div>
          </div>
          
          {/* Schedule Safe Walk Modal */}
          {showSafeWalkForm && (
            <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
              <Card className="w-full max-w-md">
                <CardHeader>
                  <CardTitle>Schedule a Safe Walk</CardTitle>
                  <CardDescription>
                    Connect with other users to walk together in areas with safety concerns
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium block mb-1">Date</label>
                      <Input 
                        type="date" 
                        value={safeWalkDate}
                        onChange={(e) => setSafeWalkDate(e.target.value)}
                      />
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium block mb-1">Time</label>
                      <Input 
                        type="time" 
                        value={safeWalkTime}
                        onChange={(e) => setSafeWalkTime(e.target.value)}
                      />
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium block mb-1">Location/Route</label>
                      <Textarea 
                        placeholder="Describe your starting point, destination, and preferred route..." 
                        className="h-20"
                        value={safeWalkLocation}
                        onChange={(e) => setSafeWalkLocation(e.target.value)}
                      />
                    </div>
                    
                    <div className="bg-blue-50 rounded-md p-3 text-sm">
                      <h4 className="font-medium text-blue-700 mb-1 flex items-center">
                        <Users className="h-4 w-4 mr-1" />
                        How Safe Walk Works
                      </h4>
                      <ul className="text-blue-600 space-y-1 text-xs list-disc pl-5">
                        <li>Your walk request is shared only with verified users</li>
                        <li>All participants are background-checked for safety</li>
                        <li>Real-time location sharing is enabled during the walk</li>
                        <li>Emergency services are one tap away if needed</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button variant="outline" onClick={() => setShowSafeWalkForm(false)}>Cancel</Button>
                  <Button 
                    className="bg-green-600 hover:bg-green-700" 
                    onClick={() => {
                      setShowSafeWalkForm(false);
                      toast({
                        title: "Safe Walk Scheduled",
                        description: "We'll notify you when a walking partner is found for your route.",
                      });
                    }}
                  >
                    <Calendar className="h-4 w-4 mr-2" />
                    Schedule Walk
                  </Button>
                </CardFooter>
              </Card>
            </div>
          )}
          
          {/* Camera Modal */}
          {showCamera && (
            <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
              <Card className="w-full max-w-md">
                <CardHeader>
                  <CardTitle>Take Photo of Suspicious Person</CardTitle>
                  <CardDescription>
                    This photo and your current location will be shared with the community
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-gray-900 aspect-[3/4] rounded-md flex items-center justify-center mb-4">
                    <Camera className="h-20 w-20 text-white opacity-50" />
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-sm font-medium mb-1">Description</h4>
                      <Textarea 
                        placeholder="Describe the suspicious behavior and any details that might help others stay safe..." 
                        className="h-24"
                      />
                    </div>
                    
                    <div className="flex items-center text-sm text-gray-500 mb-2">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span>Current location will be included automatically</span>
                    </div>
                    
                    <div className="flex items-center">
                      <Checkbox 
                        id="anonymous" 
                        checked={isAnonymous}
                        onCheckedChange={(checked) => setIsAnonymous(checked as boolean)}
                      />
                      <label
                        htmlFor="anonymous"
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ml-2"
                      >
                        Report Anonymously
                      </label>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      Your identity will be hidden from other users, but verified by our system for legitimacy.
                    </p>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button variant="outline" onClick={() => setShowCamera(false)}>Cancel</Button>
                  <Button className="bg-pink-600 hover:bg-pink-700" onClick={handleTakePhoto}>
                    <Camera className="h-4 w-4 mr-2" />
                    Capture & Report
                  </Button>
                </CardFooter>
              </Card>
            </div>
          )}
          
          {/* Tabs */}
          <Tabs defaultValue="feed" value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid grid-cols-4 mb-4">
              <TabsTrigger value="feed">Main Feed</TabsTrigger>
              <TabsTrigger value="nearby">Nearby</TabsTrigger>
              <TabsTrigger value="verified">Verified</TabsTrigger>
              <TabsTrigger value="all-locations">All Locations</TabsTrigger>
            </TabsList>
            
            <TabsContent value="feed" className="space-y-4">
              {/* Map View */}
              {viewMode === "map" && (
                <Card className="overflow-hidden border-blue-200">
                  <CardHeader className="bg-blue-50 border-b border-blue-200 py-3">
                    <CardTitle className="text-lg flex items-center">
                      <MapPin className="h-5 w-5 mr-2 text-blue-500" />
                      Incident Map View
                    </CardTitle>
                    <CardDescription>
                      Click on pins to view report details
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="relative h-[400px] bg-slate-100">
                      {/* Base map */}
                      <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/streets-v11/static/-74.006,40.7128,12,0/800x400?access_token=placeholder')] bg-cover bg-center"></div>
                      
                      {/* Downtown pin with thumbnail - Following */}
                      <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                        <div 
                          className="relative group cursor-pointer"
                          onClick={() => setSelectedMapReport(reports[0])}
                        >
                          {/* Pulsing halo that matches the category */}
                          <div className="absolute -inset-2 bg-red-500/30 rounded-full animate-pulse"></div>
                          <div className="flex flex-col items-center">
                            <div className="relative">
                              <img 
                                src={reports[0].image}
                                alt="Person of concern" 
                                className="h-10 w-10 rounded-full object-cover border-2 border-white shadow-lg" 
                              />
                              <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-red-500 rounded-full border border-white flex items-center justify-center">
                                <span className="text-white text-[8px]">!</span>
                              </div>
                            </div>
                            <div className="h-6 w-1 bg-red-500"></div>
                          </div>
                          <div className="absolute opacity-0 group-hover:opacity-100 -top-20 left-1/2 transform -translate-x-1/2 bg-white p-2 rounded shadow-lg w-56 text-xs transition-opacity border border-red-200">
                            <div className="flex items-center justify-between mb-1">
                              <p className="font-bold text-red-700">{reports[0].category}</p>
                              <Badge className="bg-red-100 text-red-700 text-[8px]">{reports[0].upvotes} reports</Badge>
                            </div>
                            <p className="text-gray-600 mb-1">{reports[0].location}</p>
                            <p className="text-[9px] text-gray-500 truncate">{reports[0].description.substring(0, 60)}...</p>
                          </div>
                        </div>
                      </div>
                      
                      {/* Eastside pin with thumbnail - Harassment */}
                      <div className="absolute top-1/4 left-1/3 transform -translate-x-1/2 -translate-y-1/2">
                        <div 
                          className="relative group cursor-pointer"
                          onClick={() => setSelectedMapReport(reports[1])}
                        >
                          {/* Pulsing halo that matches the category */}
                          <div className="absolute -inset-2 bg-orange-500/30 rounded-full animate-pulse"></div>
                          <div className="flex flex-col items-center">
                            <div className="relative">
                              <img 
                                src={reports[1].image}
                                alt="Person of concern" 
                                className="h-10 w-10 rounded-full object-cover border-2 border-white shadow-lg" 
                              />
                              <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-orange-500 rounded-full border border-white flex items-center justify-center">
                                <span className="text-white text-[8px]">!</span>
                              </div>
                            </div>
                            <div className="h-6 w-1 bg-orange-500"></div>
                          </div>
                          <div className="absolute opacity-0 group-hover:opacity-100 -top-20 left-1/2 transform -translate-x-1/2 bg-white p-2 rounded shadow-lg w-56 text-xs transition-opacity border border-orange-200">
                            <div className="flex items-center justify-between mb-1">
                              <p className="font-bold text-orange-700">{reports[1].category}</p>
                              <Badge className="bg-orange-100 text-orange-700 text-[8px]">{reports[1].upvotes} reports</Badge>
                            </div>
                            <p className="text-gray-600 mb-1">{reports[1].location}</p>
                            <p className="text-[9px] text-gray-500 truncate">{reports[1].description.substring(0, 60)}...</p>
                          </div>
                        </div>
                      </div>
                      
                      {/* Drink Spiking Alert Pin with Thumbnail */}
                      <div className="absolute bottom-1/4 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                        {/* Intensified pulsing halo that matches the drink spiking category */}
                        <div className="absolute -inset-14 bg-red-500/10 rounded-full animate-pulse"></div>
                        <div className="absolute -inset-10 bg-red-500/20 rounded-full animate-pulse"></div>
                        <div className="absolute -inset-6 bg-red-500/30 rounded-full animate-pulse"></div>
                        
                        <div 
                          className="relative group cursor-pointer"
                          onClick={() => setSelectedMapReport(reports.find(r => r.category === "Drink Spiking") || null)}
                        >
                          <div className="flex flex-col items-center">
                            <div className="relative">
                              <img 
                                src={reports.find(r => r.category === "Drink Spiking")?.image}
                                alt="Person of concern" 
                                className="h-14 w-14 rounded-full object-cover border-2 border-white shadow-lg ring-2 ring-red-500 ring-offset-2" 
                              />
                              <div className="absolute -bottom-1 -right-1 h-6 w-6 bg-red-600 rounded-full border-2 border-white flex items-center justify-center animate-pulse">
                                <span className="text-white text-[10px]">⚠️</span>
                              </div>
                            </div>
                            <div className="h-8 w-1.5 bg-red-600"></div>
                          </div>
                          <div className="absolute opacity-0 group-hover:opacity-100 -top-24 left-1/2 transform -translate-x-1/2 bg-white p-2 rounded shadow-lg w-64 text-xs transition-opacity border border-red-300">
                            <div className="flex items-center justify-between mb-1">
                              <p className="font-bold text-red-700">Drink Spiking Alert</p>
                              <Badge className="bg-red-500 text-white text-[8px] px-1 py-0">NEW</Badge>
                            </div>
                            <p className="text-gray-600 mb-1">Southside Nightclub, Central District</p>
                            <p className="text-[9px] text-gray-500 mb-2">Reported today at 1:15 AM</p>
                            <p className="text-[9px] mb-1">{reports.find(r => r.category === "Drink Spiking")?.description.substring(0, 75)}...</p>
                            <p className="text-[9px] text-red-500 font-semibold mt-1">⚠️ Verified by authorities - Suspect in custody</p>
                          </div>
                        </div>
                      </div>
                      
                      {/* Sexual Predator Alert Pin with Thumbnail */}
                      <div className="absolute top-1/3 right-1/3 transform -translate-x-1/2 -translate-y-1/2">
                        {/* Purple pulsing halo that matches sexual predator category */}
                        <div className="absolute -inset-8 bg-purple-500/20 rounded-full animate-pulse"></div>
                        <div className="absolute -inset-4 bg-purple-500/30 rounded-full animate-pulse"></div>
                        
                        <div 
                          className="relative group cursor-pointer"
                          onClick={() => setSelectedMapReport(reports.find(r => r.category === "Sexual Predator Behavior") || null)}
                        >
                          <div className="flex flex-col items-center">
                            <div className="relative">
                              <img 
                                src={reports.find(r => r.category === "Sexual Predator Behavior")?.image}
                                alt="Person of concern" 
                                className="h-12 w-12 rounded-full object-cover border-2 border-white shadow-lg" 
                              />
                              <div className="absolute -bottom-1 -right-1 h-5 w-5 bg-purple-600 rounded-full border border-white flex items-center justify-center">
                                <span className="text-white text-[8px]">⚠️</span>
                              </div>
                            </div>
                            <div className="h-6 w-1 bg-purple-600"></div>
                          </div>
                          <div className="absolute opacity-0 group-hover:opacity-100 -top-20 left-1/2 transform -translate-x-1/2 bg-white p-2 rounded shadow-lg w-56 text-xs transition-opacity border border-purple-200">
                            <div className="flex items-center justify-between mb-1">
                              <p className="font-bold text-purple-700">Sexual Predator Behavior</p>
                              <Badge className="bg-purple-100 text-purple-700 text-[8px]">{reports.find(r => r.category === "Sexual Predator Behavior")?.upvotes || 0} reports</Badge>
                            </div>
                            <p className="text-gray-600 mb-1">Downtown Gym, Fitness Center</p>
                            <p className="text-[9px] mb-1">{reports.find(r => r.category === "Sexual Predator Behavior")?.description.substring(0, 70)}...</p>
                          </div>
                        </div>
                      </div>
                      
                      {/* Aggressive Behavior Alert Pin with Thumbnail */}
                      <div className="absolute bottom-1/3 left-1/4 transform -translate-x-1/2 -translate-y-1/2">
                        {/* Amber pulsing halo that matches aggressive behavior category */}
                        <div className="absolute -inset-8 bg-amber-500/20 rounded-full animate-pulse"></div>
                        <div className="absolute -inset-4 bg-amber-500/30 rounded-full animate-pulse"></div>
                        
                        <div 
                          className="relative group cursor-pointer"
                          onClick={() => setSelectedMapReport(reports.find(r => r.category === "Aggressive Behavior") || null)}
                        >
                          <div className="flex flex-col items-center">
                            <div className="relative">
                              <img 
                                src={reports.find(r => r.category === "Aggressive Behavior")?.image}
                                alt="Person of concern" 
                                className="h-12 w-12 rounded-full object-cover border-2 border-white shadow-lg" 
                              />
                              <div className="absolute -bottom-1 -right-1 h-5 w-5 bg-amber-500 rounded-full border border-white flex items-center justify-center">
                                <span className="text-white text-[8px]">!</span>
                              </div>
                            </div>
                            <div className="h-6 w-1 bg-amber-500"></div>
                          </div>
                          <div className="absolute opacity-0 group-hover:opacity-100 -top-20 left-1/2 transform -translate-x-1/2 bg-white p-2 rounded shadow-lg w-56 text-xs transition-opacity border border-amber-200">
                            <div className="flex items-center justify-between mb-1">
                              <p className="font-bold text-amber-700">Aggressive Behavior</p>
                              <Badge className="bg-amber-100 text-amber-700 text-[8px]">{reports.find(r => r.category === "Aggressive Behavior")?.upvotes || 0} reports</Badge>
                            </div>
                            <p className="text-gray-600 mb-1">Bus Terminal, Route 17</p>
                            <p className="text-[9px] mb-1">{reports.find(r => r.category === "Aggressive Behavior")?.description.substring(0, 70)}...</p>
                            <p className="text-[9px] text-amber-600 font-semibold mt-1">✓ Verified by transit security</p>
                          </div>
                        </div>
                      </div>
                      
                      {/* Westside pin */}
                      <div className="absolute bottom-1/3 right-1/4 transform -translate-x-1/2 -translate-y-1/2">
                        <div 
                          className="relative group cursor-pointer"
                          onClick={() => setSelectedMapReport(reports[2])}
                        >
                          <div className="flex flex-col items-center">
                            <div className="h-8 w-8 bg-purple-500 rounded-full flex items-center justify-center text-white text-xs">
                              1
                            </div>
                            <div className="h-6 w-1 bg-purple-500"></div>
                          </div>
                          <div className="absolute opacity-0 group-hover:opacity-100 -top-16 left-1/2 transform -translate-x-1/2 bg-white p-2 rounded shadow-lg w-48 text-xs transition-opacity">
                            <p className="font-semibold">{reports[2].category}</p>
                            <p className="text-gray-600">{reports[2].location}</p>
                          </div>
                        </div>
                      </div>
                      
                      {/* Selected report details */}
                      {selectedMapReport && (
                        <div className="absolute left-0 right-0 bottom-0 bg-white border-t border-gray-200 p-3">
                          <div className="flex">
                            <div className="w-16 h-16 rounded-md overflow-hidden mr-3">
                              <img 
                                src={selectedMapReport.image}
                                alt="Report"
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="flex-1">
                              <div className="flex justify-between items-start">
                                <div>
                                  <div className="font-medium">{selectedMapReport.category}</div>
                                  <div className="text-xs text-gray-500">{selectedMapReport.location}</div>
                                </div>
                                <Button 
                                  size="sm" 
                                  variant="ghost"
                                  onClick={() => setSelectedMapReport(null)}
                                >
                                  <X className="h-4 w-4" />
                                </Button>
                              </div>
                              <p className="text-xs mt-1 line-clamp-2">{selectedMapReport.description}</p>
                              <div className="flex justify-end mt-1">
                                <Button 
                                  size="sm" 
                                  variant="outline"
                                  className="text-xs h-7"
                                  onClick={() => {
                                    setSelectedReport(selectedMapReport);
                                    setViewMode("full");
                                  }}
                                >
                                  View Full Report
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                      
                      {/* Time filter */}
                      <div className="absolute top-4 left-4 bg-white/90 p-2 rounded-md shadow-md border border-gray-200">
                        <select 
                          className="text-sm border rounded px-2 py-1"
                          value={timeFilter}
                          onChange={(e) => setTimeFilter(e.target.value as "24h" | "1h" | "1w" | "1m" | "1y")}
                        >
                          <option value="1h">Last Hour</option>
                          <option value="24h">Last 24 Hours</option>
                          <option value="1w">Last Week</option>
                          <option value="1m">Last Month</option>
                          <option value="1y">Last Year</option>
                        </select>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
              
              {/* Heatmap View */}
              {viewMode === "heatmap" && (
                <Card className="overflow-hidden border-red-200">
                  <CardHeader className="bg-red-50 border-b border-red-200 py-3">
                    <CardTitle className="text-lg flex items-center">
                      <AlertTriangle className="h-5 w-5 mr-2 text-red-500" />
                      Danger Heatmap View
                    </CardTitle>
                    <CardDescription>
                      Red zones indicate areas with multiple reported incidents
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="relative h-[400px] bg-slate-100">
                      {/* Base map layer */}
                      <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/light-v10/static/-74.006,40.7128,12,0/800x400?access_token=placeholder')] bg-cover bg-center"></div>
                      
                      {/* Heat overlay */}
                      <div className="absolute inset-0">
                        {/* Downtown hotspot - high danger */}
                        <div className="absolute h-32 w-32 rounded-full bg-red-500/50 blur-xl top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
                        
                        {/* Eastside hotspot - medium danger */}
                        <div className="absolute h-24 w-24 rounded-full bg-orange-500/50 blur-xl top-1/4 left-1/3 transform -translate-x-1/2 -translate-y-1/2"></div>
                        
                        {/* Westside hotspot - medium danger */}
                        <div className="absolute h-28 w-28 rounded-full bg-orange-500/50 blur-xl bottom-1/3 right-1/4 transform -translate-x-1/2 -translate-y-1/2"></div>
                        
                        {/* University district - low danger */}
                        <div className="absolute h-20 w-20 rounded-full bg-yellow-500/40 blur-xl bottom-1/4 left-2/3 transform -translate-x-1/2 -translate-y-1/2"></div>
                      </div>
                      
                      {/* Legend */}
                      <div className="absolute bottom-4 right-4 bg-white/90 p-3 rounded-md shadow-md border border-gray-200">
                        <div className="text-sm font-medium mb-2">Danger Levels</div>
                        <div className="flex items-center text-xs mb-1">
                          <div className="h-3 w-3 rounded-full bg-red-500 mr-2"></div>
                          <span>High (5+ reports)</span>
                        </div>
                        <div className="flex items-center text-xs mb-1">
                          <div className="h-3 w-3 rounded-full bg-orange-500 mr-2"></div>
                          <span>Medium (2-4 reports)</span>
                        </div>
                        <div className="flex items-center text-xs">
                          <div className="h-3 w-3 rounded-full bg-yellow-500 mr-2"></div>
                          <span>Low (1 report)</span>
                        </div>
                      </div>
                      
                      {/* Time filter */}
                      <div className="absolute top-4 left-4 bg-white/90 p-2 rounded-md shadow-md border border-gray-200">
                        <select 
                          className="text-sm border rounded px-2 py-1"
                          value={timeFilter}
                          onChange={(e) => setTimeFilter(e.target.value as "24h" | "1h" | "1w" | "1m" | "1y")}
                        >
                          <option value="1h">Last Hour</option>
                          <option value="24h">Last 24 Hours</option>
                          <option value="1w">Last Week</option>
                          <option value="1m">Last Month</option>
                          <option value="1y">Last Year</option>
                        </select>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
              
              {/* Thumbnail View */}
              {viewMode === "thumbnail" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {reports
                    .filter(report => filterCategory === "All" || report.category === filterCategory)
                    .map(report => (
                      <Card key={report.id} className="overflow-hidden hover:shadow-md transition-shadow">
                        <div className="relative h-40">
                          <img 
                            src={report.image} 
                            alt={`Safety report by ${report.userName}`} 
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                          <div className="absolute bottom-0 left-0 right-0 p-3">
                            <div className="flex items-center">
                              <Avatar className="h-6 w-6 mr-2 border border-white/50">
                                {report.isAnonymous ? (
                                  <AvatarFallback className="text-[10px] bg-gray-700 text-white">
                                    Anon
                                  </AvatarFallback>
                                ) : (
                                  <AvatarImage src={report.userAvatar} alt={report.userName} />
                                )}
                              </Avatar>
                              <div className="text-white text-sm font-medium truncate">
                                {report.isAnonymous ? "Anonymous" : report.userName}
                              </div>
                            </div>
                            <div className="flex justify-between items-center mt-1">
                              <Badge 
                                variant="outline" 
                                className="bg-white/20 text-white border-white/40 text-xs"
                              >
                                {report.category}
                              </Badge>
                              <div className="text-white/80 text-xs flex items-center">
                                <MapPin className="h-3 w-3 mr-1" />
                                {report.region}
                              </div>
                            </div>
                          </div>
                        </div>
                        <CardContent className="p-3">
                          <div className="text-xs text-gray-500 mb-1">{report.timestamp}</div>
                          <p className="text-sm line-clamp-2">{report.description}</p>
                          <div className="flex justify-between items-center mt-2">
                            <div className="flex space-x-3 text-xs text-gray-500">
                              <div className="flex items-center">
                                <ThumbsUp className="h-3 w-3 mr-1" /> {report.upvotes}
                              </div>
                              <div className="flex items-center">
                                <MessageCircle className="h-3 w-3 mr-1" /> {report.commentCount}
                              </div>
                            </div>
                            <Button 
                              size="sm" 
                              variant="ghost" 
                              className="h-7 text-xs"
                              onClick={() => setSelectedReport(report)}
                            >
                              View
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                </div>
              )}
              
              {/* Full Report View */}
              {viewMode === "full" && 
                reports
                .filter(report => filterCategory === "All" || report.category === filterCategory)
                .map(report => (
                <Card key={report.id} className="border-gray-200 overflow-hidden">
                  {/* Report Header */}
                  <div className="p-4 flex justify-between items-start">
                    <div className="flex items-center">
                      <Avatar className="h-10 w-10 mr-3 border border-gray-200">
                        <AvatarImage src={report.userAvatar} alt={report.userName} />
                        <AvatarFallback>{report.userName.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center">
                          <h3 className="font-medium">{report.userName}</h3>
                          {report.verified && (
                            <Badge className="ml-2 bg-green-500 hover:bg-green-600">Verified</Badge>
                          )}
                        </div>
                        <div className="flex items-center text-xs text-gray-500 mt-0.5">
                          <Clock className="h-3 w-3 mr-1" />
                          <span>{report.datePosted}</span>
                          <MapPin className="h-3 w-3 ml-2 mr-1" />
                          <span>{report.location}</span>
                        </div>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-full">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  {/* Report Image */}
                  <div className="bg-gray-100 flex justify-center">
                    <img 
                      src={report.image} 
                      alt="Reported person" 
                      className="max-h-80 object-cover" 
                    />
                  </div>
                  
                  {/* Report Description */}
                  <CardContent className="pt-4">
                    <p className="text-sm text-gray-700 mb-3">{report.description}</p>
                    
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1 mb-4">
                      {report.tags.map((tag, i) => (
                        <Badge key={i} variant="outline" className="bg-gray-50">
                          #{tag}
                        </Badge>
                      ))}
                    </div>
                    
                    {/* Timestamp */}
                    <div className="flex items-center text-xs text-gray-500 mb-3">
                      <Clock className="h-3.5 w-3.5 mr-1.5" />
                      <span>Reported: {report.timestamp}</span>
                    </div>
                    
                    {/* Actions */}
                    <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                      <div className="flex space-x-4">
                        <button 
                          className={`flex items-center space-x-1 ${report.userHasVoted === 'up' ? 'text-green-600' : 'text-gray-500'} hover:text-green-600`}
                          onClick={() => handleUpvote(report.id)}
                        >
                          <ThumbsUp className="h-4 w-4" />
                          <span className="text-xs font-medium">{report.upvotes}</span>
                        </button>
                        
                        <button 
                          className={`flex items-center space-x-1 ${report.userHasVoted === 'down' ? 'text-red-600' : 'text-gray-500'} hover:text-red-600`}
                          onClick={() => handleDownvote(report.id)}
                        >
                          <ThumbsDown className="h-4 w-4" />
                          <span className="text-xs font-medium">{report.downvotes}</span>
                        </button>
                        
                        <button 
                          className="flex items-center space-x-1 text-gray-500 hover:text-blue-600"
                          onClick={() => setSelectedReport(report)}
                        >
                          <MessageCircle className="h-4 w-4" />
                          <span className="text-xs font-medium">{report.commentCount}</span>
                        </button>
                      </div>
                      
                      <div className="flex space-x-2">
                        <div className="relative group">
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-full">
                            <Share2 className="h-4 w-4 text-gray-500" />
                          </Button>
                          
                          <div className="absolute right-0 bottom-full mb-2 bg-white shadow-lg rounded-md p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                            <div className="flex space-x-2">
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="h-8 w-8 p-0 rounded-full bg-blue-50 text-blue-600"
                                onClick={() => handleShare("Facebook", report.id)}
                              >
                                <Facebook className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="h-8 w-8 p-0 rounded-full bg-sky-50 text-sky-600"
                                onClick={() => handleShare("Twitter", report.id)}
                              >
                                <Twitter className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="h-8 w-8 p-0 rounded-full bg-fuchsia-50 text-fuchsia-600"
                                onClick={() => handleShare("Instagram", report.id)}
                              >
                                <Instagram className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                        
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="h-8 w-8 p-0 rounded-full"
                          onClick={() => handleReportContent(report.id)}
                        >
                          <Flag className="h-4 w-4 text-gray-500" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
            
            <TabsContent value="nearby" className="space-y-4">
              <Card className="border-gray-200 p-6 text-center">
                <MapPin className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                <h3 className="text-lg font-medium text-gray-700 mb-1">Nearby Reports</h3>
                <p className="text-gray-500 mb-4">View reports of suspicious individuals in your immediate area</p>
                <Button className="bg-pink-600 hover:bg-pink-700 mx-auto">
                  Enable Location Access
                </Button>
              </Card>
            </TabsContent>
            
            <TabsContent value="verified" className="space-y-4">
              {reports.filter(r => r.verified).map(report => (
                <Card key={report.id} className="border-gray-200 overflow-hidden">
                  {/* Report Header */}
                  <div className="p-4 flex justify-between items-start">
                    <div className="flex items-center">
                      <Avatar className="h-10 w-10 mr-3 border border-gray-200">
                        <AvatarImage src={report.userAvatar} alt={report.userName} />
                        <AvatarFallback>{report.userName.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center">
                          <h3 className="font-medium">{report.userName}</h3>
                          <Badge className="ml-2 bg-green-500 hover:bg-green-600">Verified</Badge>
                        </div>
                        <div className="flex items-center text-xs text-gray-500 mt-0.5">
                          <Clock className="h-3 w-3 mr-1" />
                          <span>{report.datePosted}</span>
                          <MapPin className="h-3 w-3 ml-2 mr-1" />
                          <span>{report.location}</span>
                        </div>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-full">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  {/* Report Image */}
                  <div className="bg-gray-100 flex justify-center">
                    <img 
                      src={report.image} 
                      alt="Reported person" 
                      className="max-h-80 object-cover" 
                    />
                  </div>
                  
                  {/* Report Description */}
                  <CardContent className="pt-4">
                    <p className="text-sm text-gray-700 mb-3">{report.description}</p>
                    
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1 mb-4">
                      {report.tags.map((tag, i) => (
                        <Badge key={i} variant="outline" className="bg-gray-50">
                          #{tag}
                        </Badge>
                      ))}
                    </div>
                    
                    {/* Timestamp */}
                    <div className="flex items-center text-xs text-gray-500 mb-3">
                      <Clock className="h-3.5 w-3.5 mr-1.5" />
                      <span>Reported: {report.timestamp}</span>
                    </div>
                    
                    {/* Actions */}
                    <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                      <div className="flex space-x-4">
                        <button 
                          className={`flex items-center space-x-1 ${report.userHasVoted === 'up' ? 'text-green-600' : 'text-gray-500'} hover:text-green-600`}
                          onClick={() => handleUpvote(report.id)}
                        >
                          <ThumbsUp className="h-4 w-4" />
                          <span className="text-xs font-medium">{report.upvotes}</span>
                        </button>
                        
                        <button 
                          className={`flex items-center space-x-1 ${report.userHasVoted === 'down' ? 'text-red-600' : 'text-gray-500'} hover:text-red-600`}
                          onClick={() => handleDownvote(report.id)}
                        >
                          <ThumbsDown className="h-4 w-4" />
                          <span className="text-xs font-medium">{report.downvotes}</span>
                        </button>
                        
                        <button 
                          className="flex items-center space-x-1 text-gray-500 hover:text-blue-600"
                          onClick={() => setSelectedReport(report)}
                        >
                          <MessageCircle className="h-4 w-4" />
                          <span className="text-xs font-medium">{report.commentCount}</span>
                        </button>
                      </div>
                      
                      <div className="flex space-x-2">
                        <div className="relative group">
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-full">
                            <Share2 className="h-4 w-4 text-gray-500" />
                          </Button>
                          
                          <div className="absolute right-0 bottom-full mb-2 bg-white shadow-lg rounded-md p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                            <div className="flex space-x-2">
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="h-8 w-8 p-0 rounded-full bg-blue-50 text-blue-600"
                                onClick={() => handleShare("Facebook", report.id)}
                              >
                                <Facebook className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="h-8 w-8 p-0 rounded-full bg-sky-50 text-sky-600"
                                onClick={() => handleShare("Twitter", report.id)}
                              >
                                <Twitter className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="h-8 w-8 p-0 rounded-full bg-fuchsia-50 text-fuchsia-600"
                                onClick={() => handleShare("Instagram", report.id)}
                              >
                                <Instagram className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                        
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="h-8 w-8 p-0 rounded-full"
                          onClick={() => handleReportContent(report.id)}
                        >
                          <Flag className="h-4 w-4 text-gray-500" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
              
              {reports.filter(r => r.verified).length === 0 && (
                <Card className="border-gray-200 p-6 text-center">
                  <Shield className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                  <h3 className="text-lg font-medium text-gray-700 mb-1">No Verified Reports</h3>
                  <p className="text-gray-500">Reports are verified when multiple community members confirm the same information</p>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </div>
        
        {/* Comments Modal */}
        {selectedReport && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 overflow-y-auto">
            <Card className="w-full max-w-lg max-h-[90vh] flex flex-col">
              <CardHeader className="pb-3 flex-shrink-0">
                <div className="flex justify-between items-center">
                  <CardTitle className="text-lg">Comments & Discussion</CardTitle>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-full" onClick={() => setSelectedReport(null)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                <CardDescription>
                  Join the conversation about this report
                </CardDescription>
              </CardHeader>
              
              <div className="px-6 py-2 bg-gray-50 border-y flex-shrink-0">
                <div className="flex items-center">
                  <Avatar className="h-8 w-8 mr-3 border border-gray-200">
                    <AvatarImage src={selectedReport.userAvatar} alt={selectedReport.userName} />
                    <AvatarFallback>{selectedReport.userName.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center">
                      <h3 className="font-medium text-sm">{selectedReport.userName}</h3>
                      {selectedReport.verified && (
                        <Badge className="ml-2 text-xs py-0 h-5 bg-green-500 hover:bg-green-600">Verified</Badge>
                      )}
                    </div>
                    <p className="text-xs text-gray-500">{selectedReport.location}</p>
                  </div>
                </div>
                <p className="text-sm text-gray-700 mt-2">{selectedReport.description}</p>
              </div>
              
              <CardContent className="overflow-y-auto pt-4 flex-grow">
                <h4 className="font-medium text-sm mb-3 flex items-center">
                  <MessageCircle className="h-4 w-4 mr-1" />
                  <span>Comments ({comments.filter(c => c.reportId === selectedReport.id).length})</span>
                </h4>
                
                <div className="space-y-4">
                  {comments
                    .filter(c => c.reportId === selectedReport.id)
                    .map((comment) => (
                      <div key={comment.id} className="flex gap-3">
                        <Avatar className="h-8 w-8 flex-shrink-0">
                          <AvatarImage src={comment.userAvatar} alt={comment.userName} />
                          <AvatarFallback>{comment.userName.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="bg-gray-50 rounded-lg p-3">
                            <div className="flex justify-between items-start">
                              <h5 className="font-medium text-sm">{comment.userName}</h5>
                              <span className="text-xs text-gray-500">{comment.timestamp}</span>
                            </div>
                            <p className="text-sm text-gray-700 mt-1">{comment.text}</p>
                          </div>
                          <div className="flex items-center mt-1 ml-1">
                            <button 
                              className={`flex items-center text-xs font-medium ${comment.userHasLiked ? 'text-blue-600' : 'text-gray-500'}`}
                              onClick={() => handleLikeComment(comment.id)}
                            >
                              <ThumbsUp className="h-3 w-3 mr-1" />
                              <span>{comment.likes > 0 ? comment.likes : 'Like'}</span>
                            </button>
                            <span className="mx-2 text-gray-300">•</span>
                            <button className="text-xs font-medium text-gray-500">Reply</button>
                          </div>
                        </div>
                      </div>
                    ))}
                    
                  {comments.filter(c => c.reportId === selectedReport.id).length === 0 && (
                    <div className="text-center py-4">
                      <MessageCircle className="h-10 w-10 text-gray-300 mx-auto mb-2" />
                      <p className="text-gray-500">No comments yet. Be the first to comment!</p>
                    </div>
                  )}
                </div>
              </CardContent>
              
              <CardFooter className="pt-4 pb-6 border-t flex-shrink-0">
                <div className="flex items-center gap-3 w-full">
                  <Avatar className="h-8 w-8 flex-shrink-0">
                    <AvatarImage src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&q=80" />
                    <AvatarFallback>Y</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 relative">
                    <Input 
                      placeholder="Add a comment..." 
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      className="pr-10"
                    />
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="h-8 w-8 p-0 rounded-full absolute right-1 top-1/2 transform -translate-y-1/2"
                      onClick={handleComment}
                      disabled={!newComment.trim()}
                    >
                      <Send className={`h-4 w-4 ${newComment.trim() ? 'text-pink-600' : 'text-gray-400'}`} />
                    </Button>
                  </div>
                </div>
              </CardFooter>
            </Card>
          </div>
        )}
        
        {/* Guidelines and AI Verification */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-3 flex items-center">
            <Shield className="h-5 w-5 text-pink-600 mr-2" />
            Safety & Guidelines
          </h2>
          
          <Card className="border-gray-200">
            <CardContent className="pt-6 pb-4">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="bg-pink-100 text-pink-700 rounded-full h-8 w-8 flex items-center justify-center shrink-0">
                    <Users className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-medium">Community Intelligence</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Our AI system cross-references reports from multiple users to verify threats and help keep the entire community informed of potential risks.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="bg-blue-100 text-blue-700 rounded-full h-8 w-8 flex items-center justify-center shrink-0">
                    <ImageIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-medium">Responsible Reporting</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Before sharing a photo, ensure it's of someone exhibiting genuinely suspicious behavior. False reporting harms community trust and may be removed.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="bg-green-100 text-green-700 rounded-full h-8 w-8 flex items-center justify-center shrink-0">
                    <Shield className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-medium">AI-Powered Verification</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Our AI analyzes multiple reports to identify patterns and verify threats. Reports with multiple confirmations receive a "Verified" badge.
                    </p>
                  </div>
                </div>
              </div>
              
              <Separator className="my-4" />
              
              <div className="flex justify-between items-center">
                <h3 className="font-medium text-sm">
                  <span className="text-green-600 font-bold">68%</span> of reports receive community validation
                </h3>
                <Button variant="outline" size="sm" className="text-pink-600 border-pink-200">
                  Learn More
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Boogeyman;