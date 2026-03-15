import { useState, useMemo, useEffect, useRef } from 'react';
import { Link } from 'wouter';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { ThumbsUp, MessageCircle, Share2, Heart, Shield, Filter, MapPin, Star, Clock, Eye, PlusCircle, Map, List, Grid, Maximize, X, ChevronUp, ChevronDown, Search, LayoutGrid, ListFilter } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend, LineChart, Line } from 'recharts';
import { useToast } from '@/hooks/use-toast';

// Types for good guys reports
interface Comment {
  id: number;
  userId: number;
  userName: string;
  userImage: string;
  text: string;
  timestamp: string;
  likes: number;
}

interface GoodGuyReport {
  id: number;
  name: string;
  image: string;
  lastSeen: string;
  lastLocation: string;
  description: string;
  helpType: string;
  reportCount: number;
  category: string;
  verified: boolean;
  upvotes: number;
  activity: string; // What they were doing when spotted
  attractiveness?: number; // Rating from 1-5 stars
  notHardOnEyes?: boolean;
  location?: { lat: number; lng: number }; // Geographic coordinates
  upvoteHistory?: { date: string; count: number }[]; // For vote trend charts
  createdAt?: string; // When the report was created
  comments?: Comment[]; // Comments on this report
  liked?: boolean; // Whether the current user has liked this report
  likes?: number; // Total number of likes
}

// Good Guy Card Component
interface GoodGuyCardProps {
  report: GoodGuyReport;
  onUpvote: (id: number) => void;
  onShare: (report: GoodGuyReport) => void;
  renderStars: (rating?: number) => JSX.Element;
}

const GoodGuyCard: React.FC<GoodGuyCardProps> = ({ report, onUpvote, onShare, renderStars }) => {
  const { toast } = useToast();
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [isLiked, setIsLiked] = useState(report.liked || false);
  const [likesCount, setLikesCount] = useState(report.likes || 0);
  const [comments, setComments] = useState<Comment[]>(report.comments || []);
  
  // Handle liking a report
  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikesCount(prev => isLiked ? prev - 1 : prev + 1);
    toast({
      title: isLiked ? "Removed like" : "Added like",
      description: isLiked ? `You no longer like ${report.name}'s report` : `You liked ${report.name}'s report`,
    });
  };
  
  // Handle adding a new comment
  const handleAddComment = () => {
    if (!newComment.trim()) return;
    
    // Create a new comment
    const newCommentObj: Comment = {
      id: Math.floor(Math.random() * 10000),
      userId: 1,
      userName: "Current User",
      userImage: "/user-profile.jpg",
      text: newComment,
      timestamp: new Date().toLocaleString(),
      likes: 0
    };
    
    setComments([...comments, newCommentObj]);
    setNewComment('');
    
    toast({
      title: "Comment added",
      description: "Your comment has been added to the report",
    });
  };
  
  // Handle liking a comment
  const handleLikeComment = (commentId: number) => {
    setComments(comments.map(comment => 
      comment.id === commentId 
        ? { ...comment, likes: comment.likes + 1 } 
        : comment
    ));
    
    toast({
      title: "Liked comment",
      description: "You liked this comment",
    });
  };
  
  return (
    <Card key={report.id} className="overflow-hidden">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <div className="flex items-center space-x-3">
            <Avatar className="h-12 w-12 border-2 border-white shadow-sm">
              <AvatarImage src={report.image} />
              <AvatarFallback>{report.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-lg">{report.name}</CardTitle>
              <CardDescription className="text-xs">
                {report.lastSeen} at {report.lastLocation}
              </CardDescription>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <Badge className="mb-1" variant={report.verified ? "default" : "outline"}>
              {report.verified ? "Verified" : "Unverified"}
            </Badge>
            <CardDescription className="text-xs">
              {report.reportCount} {report.reportCount === 1 ? "report" : "reports"}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pb-2">
        <div className="mb-2 flex flex-wrap gap-1">
          <span className="text-sm font-medium text-muted-foreground">Category: </span>
          <Badge variant="secondary" className="ml-1">{report.category}</Badge>
          <Badge variant="outline" className="ml-1">{report.helpType}</Badge>
        </div>
        
        <div className="mb-2">
          <span className="text-sm font-medium text-muted-foreground">Activity: </span>
          <span className="text-sm">{report.activity}</span>
        </div>
        
        {report.notHardOnEyes && (
          <div className="mb-2 flex items-center">
            <Badge variant="outline" className="ml-1 bg-pink-50 text-pink-700 hover:bg-pink-100 flex items-center gap-1">
              <Eye className="h-3 w-3" />
              <span>Not Hard on Eyes</span>
            </Badge>
            <span className="ml-2">{renderStars(report.attractiveness)}</span>
          </div>
        )}
        
        <p className="text-sm mt-2">{report.description}</p>
        
        {/* Upvote Trend Chart (if history exists) */}
        {report.upvoteHistory && report.upvoteHistory.length > 1 && (
          <div className="mt-3">
            <p className="text-xs font-medium mb-1">Upvote Trend</p>
            <div className="h-24">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={report.upvoteHistory} margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
                  <Line type="monotone" dataKey="count" stroke="#3b82f6" strokeWidth={2} dot={false} />
                  <XAxis dataKey="date" hide />
                  <YAxis hide domain={['dataMin - 1', 'dataMax + 1']} />
                  <Tooltip 
                    contentStyle={{ 
                      background: 'rgba(255, 255, 255, 0.9)', 
                      border: '1px solid #e2e8f0',
                      borderRadius: '4px',
                      fontSize: '11px',
                      padding: '4px 8px'
                    }} 
                    labelStyle={{ color: '#6b7280', marginBottom: '2px' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
        
        {/* Comments section */}
        {showComments && (
          <div className="mt-4 pt-3 border-t">
            <h4 className="text-sm font-medium mb-2">Comments</h4>
            
            {/* Comment input */}
            <div className="flex gap-2 mb-3">
              <Input 
                placeholder="Write a comment..." 
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="text-sm"
              />
              <Button size="sm" onClick={handleAddComment}>Post</Button>
            </div>
            
            {/* Comments list */}
            {comments.length > 0 ? (
              <div className="space-y-3">
                {comments.map(comment => (
                  <div key={comment.id} className="bg-gray-50 p-2 rounded-md">
                    <div className="flex items-start gap-2">
                      <Avatar className="h-6 w-6">
                        <AvatarImage src={comment.userImage} />
                        <AvatarFallback>{comment.userName.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex justify-between">
                          <span className="text-xs font-medium">{comment.userName}</span>
                          <span className="text-xs text-gray-500">{comment.timestamp}</span>
                        </div>
                        <p className="text-xs mt-1">{comment.text}</p>
                        <div className="flex items-center mt-1">
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="h-6 px-2 text-xs"
                            onClick={() => handleLikeComment(comment.id)}
                          >
                            <Heart className="h-3 w-3 mr-1" />
                            <span>{comment.likes}</span>
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-gray-500">No comments yet. Be the first to comment!</p>
            )}
          </div>
        )}
      </CardContent>
      <CardFooter className="pt-2 flex justify-between border-t">
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={handleLike} 
          className={isLiked ? "text-pink-600" : ""}
        >
          <Heart className={`h-4 w-4 mr-1 ${isLiked ? "fill-pink-600" : ""}`} />
          <span>{likesCount}</span>
        </Button>
        
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => onUpvote(report.id)} 
          className="text-green-600"
        >
          <ThumbsUp className="h-4 w-4 mr-1" />
          <span>{report.upvotes}</span>
        </Button>
        
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => setShowComments(!showComments)}
          className={showComments ? "text-blue-600" : ""}
        >
          <MessageCircle className="h-4 w-4 mr-1" />
          <span>{showComments ? "Hide" : "Comment"}</span>
        </Button>
        
        <Button variant="ghost" size="sm" onClick={() => onShare(report)}>
          <Share2 className="h-4 w-4 mr-1" />
          <span>Share</span>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default function GoodGuys() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("all");
  const [showReportForm, setShowReportForm] = useState(false);
  const [viewMode, setViewMode] = useState<"list" | "grid" | "map" | "stats">("list");
  const [mapIsVisible, setMapIsVisible] = useState(true);
  const [selectedReport, setSelectedReport] = useState<GoodGuyReport | null>(null);
  const [mapZoom, setMapZoom] = useState(12);
  const [mapCenter, setMapCenter] = useState({ lat: 40.7128, lng: -74.0060 }); // NYC default
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const mapRef = useRef<HTMLDivElement>(null);
  
  const [reportForm, setReportForm] = useState({
    name: '',
    location: '',
    description: '',
    activity: '',
    helpType: 'Assistance',
    category: 'Helpful Stranger',
    notHardOnEyes: false,
    attractiveness: 0
  });
  
  const [reports, setReports] = useState<GoodGuyReport[]>([
    {
      id: 1,
      name: "Michael Thompson",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      lastSeen: "Today at 2:30 PM",
      lastLocation: "Central Park, Near Fountain",
      description: "Helped an elderly woman who fell on the sidewalk. Called ambulance and waited until it arrived.",
      helpType: "Medical Assistance",
      reportCount: 3,
      category: "First Aid Hero",
      verified: true,
      upvotes: 14,
      likes: 27,
      comments: [
        {
          id: 101,
          userId: 2,
          userName: "Sarah Miller",
          userImage: "https://randomuser.me/api/portraits/women/23.jpg",
          text: "I saw him too! Such a kind person who really took his time to make sure the woman was okay.",
          timestamp: "Today at 3:15 PM",
          likes: 4
        },
        {
          id: 102,
          userId: 3,
          userName: "James Wilson",
          userImage: "https://randomuser.me/api/portraits/men/45.jpg",
          text: "We need more people like him in our community!",
          timestamp: "Today at 4:02 PM",
          likes: 2
        }
      ],
      upvoteHistory: [
        { date: "May 20", count: 3 },
        { date: "May 21", count: 5 },
        { date: "May 22", count: 8 },
        { date: "May 23", count: 11 },
        { date: "May 24", count: 14 }
      ],
      activity: "Walking dog",
      attractiveness: 4,
      notHardOnEyes: true
    },
    {
      id: 2,
      name: "James Wilson",
      image: "https://randomuser.me/api/portraits/men/47.jpg",
      lastSeen: "Yesterday at 8:15 PM",
      lastLocation: "Main Street Coffee Shop",
      description: "This gentleman stopped a purse snatcher and returned the stolen bag to an elderly woman. Very brave!",
      helpType: "Protection",
      reportCount: 5,
      category: "Everyday Hero",
      verified: true,
      upvotes: 27,
      activity: "Having coffee",
      attractiveness: 3,
      likes: 42,
      notHardOnEyes: true,
      comments: [
        {
          id: 201,
          userId: 5,
          userName: "Emily Johnson",
          userImage: "https://randomuser.me/api/portraits/women/33.jpg",
          text: "He was so quick to react! The thief didn't know what hit him.",
          timestamp: "Yesterday at 9:30 PM",
          likes: 7
        },
        {
          id: 202,
          userId: 6,
          userName: "Thomas Lee",
          userImage: "https://randomuser.me/api/portraits/men/22.jpg",
          text: "I was there too. He made sure the woman was okay before leaving. True gentleman.",
          timestamp: "Yesterday at 10:15 PM",
          likes: 5
        },
        {
          id: 203,
          userId: 7,
          userName: "Lisa Garcia",
          userImage: "https://randomuser.me/api/portraits/women/41.jpg",
          text: "That coffee shop has had issues before. Glad someone stepped up!",
          timestamp: "Today at 8:22 AM",
          likes: 3
        }
      ],
      upvoteHistory: [
        { date: "May 19", count: 8 },
        { date: "May 20", count: 12 },
        { date: "May 21", count: 17 },
        { date: "May 22", count: 22 },
        { date: "May 23", count: 27 }
      ],
      location: { lat: 40.7231, lng: -73.9982 }
    },
    {
      id: 3,
      name: "Robert Chen",
      image: "https://randomuser.me/api/portraits/men/28.jpg",
      lastSeen: "May 21, 2025 at 5:45 PM",
      lastLocation: "Downtown Transit Station",
      description: "Helped multiple people navigate the complex transit system during a major delay. Was patient and kind to everyone.",
      helpType: "Assistance",
      reportCount: 2,
      category: "Community Helper",
      verified: false,
      upvotes: 8,
      activity: "Commuting",
      likes: 15,
      comments: [
        {
          id: 301,
          userId: 8,
          userName: "Olivia Smith",
          userImage: "https://randomuser.me/api/portraits/women/28.jpg",
          text: "I was stuck at the station that day too. He was so helpful explaining the alternate routes!",
          timestamp: "May 21, 2025 at 7:20 PM",
          likes: 2
        }
      ],
      upvoteHistory: [
        { date: "May 21", count: 3 },
        { date: "May 22", count: 5 },
        { date: "May 23", count: 8 }
      ],
      location: { lat: 40.7342, lng: -74.0031 },
      attractiveness: 5,
      notHardOnEyes: true
    },
    {
      id: 4,
      name: "Daniel Martinez",
      image: "https://randomuser.me/api/portraits/men/62.jpg",
      lastSeen: "May 20, 2025 at 1:20 PM",
      lastLocation: "Riverside Park",
      description: "Rescued a child who was struggling in the water. Jumped in without hesitation and brought them safely to shore.",
      helpType: "Rescue",
      reportCount: 7,
      category: "Lifesaver",
      verified: true,
      upvotes: 42,
      activity: "Jogging",
      attractiveness: 4,
      notHardOnEyes: true
    },
    {
      id: 5,
      name: "Alexander Johnson",
      image: "https://randomuser.me/api/portraits/men/18.jpg",
      lastSeen: "May 19, 2025 at 12:10 PM",
      lastLocation: "Downtown Shopping Center",
      description: "Helped a woman whose car had broken down. Fixed a minor issue and got her back on the road quickly.",
      helpType: "Technical Assistance",
      reportCount: 1,
      category: "Helpful Stranger",
      verified: false,
      upvotes: 5,
      activity: "Shopping",
      attractiveness: 2
    },
    // Female good guys for diversity
    {
      id: 6,
      name: "Sophia Rodriguez",
      image: "https://randomuser.me/api/portraits/women/22.jpg",
      lastSeen: "Today at 10:15 AM",
      lastLocation: "River Street Grocery",
      description: "Helped a lost child find their parents in the grocery store. Stayed calm and professional throughout.",
      helpType: "Assistance",
      reportCount: 2,
      category: "Community Helper",
      verified: true,
      upvotes: 18,
      activity: "Shopping",
      attractiveness: 5,
      notHardOnEyes: true
    },
    {
      id: 7,
      name: "Emma Patel",
      image: "https://randomuser.me/api/portraits/women/65.jpg",
      lastSeen: "Yesterday at 4:30 PM",
      lastLocation: "City Library",
      description: "Stopped a theft by calling security when someone tried to steal a laptop. Very attentive and brave.",
      helpType: "Protection",
      reportCount: 3,
      category: "Alert Citizen",
      verified: true,
      upvotes: 24,
      activity: "Studying",
      attractiveness: 4,
      notHardOnEyes: true
    },
    {
      id: 8,
      name: "Olivia Kim",
      image: "https://randomuser.me/api/portraits/women/33.jpg",
      lastSeen: "May 20, 2025 at 9:20 AM",
      lastLocation: "Downtown Bus Terminal",
      description: "Helped an elderly man with his heavy luggage and ensured he got on the right bus. Very kind and patient.",
      helpType: "Assistance",
      reportCount: 1,
      category: "Helpful Stranger",
      verified: false,
      upvotes: 7,
      activity: "Commuting",
      attractiveness: 3
    }
  ]);

  const handleUpvote = (id: number) => {
    setReports(reports.map(report => 
      report.id === id ? {...report, upvotes: report.upvotes + 1} : report
    ));
    toast({
      title: "Upvoted",
      description: "Thank you for acknowledging this good person!",
    });
  };

  const handleShare = (report: GoodGuyReport) => {
    const text = `Spotted a Good Guy! ${report.name} at ${report.lastLocation} - ${report.description}`;
    if (navigator.share) {
      navigator.share({
        title: 'Good Guy Report',
        text: text,
        url: window.location.href,
      })
      .catch((error) => console.log('Error sharing', error));
    } else {
      // Fallback for browsers that don't support the Web Share API
      toast({
        title: "Share Link Copied",
        description: "Link copied to clipboard. Share it with your friends!",
      });
      navigator.clipboard.writeText(`${window.location.origin}/good-guys?id=${report.id}`);
    }
  };

  const handleSubmitReport = () => {
    if (!reportForm.name || !reportForm.location || !reportForm.description) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }
    
    const newReport: GoodGuyReport = {
      id: reports.length + 1,
      name: reportForm.name,
      image: reportForm.notHardOnEyes ? 
        `https://randomuser.me/api/portraits/${Math.random() > 0.5 ? 'men' : 'women'}/${Math.floor(Math.random() * 70)}.jpg` : 
        "https://randomuser.me/api/portraits/lego/1.jpg",
      lastSeen: "Just now",
      lastLocation: reportForm.location,
      description: reportForm.description,
      helpType: reportForm.helpType,
      reportCount: 1,
      category: reportForm.category,
      verified: false,
      upvotes: 0,
      activity: reportForm.activity,
      attractiveness: reportForm.notHardOnEyes ? reportForm.attractiveness : 0,
      notHardOnEyes: reportForm.notHardOnEyes
    };
    
    setReports([newReport, ...reports]);
    setShowReportForm(false);
    setReportForm({
      name: '',
      location: '',
      description: '',
      activity: '',
      helpType: 'Assistance',
      category: 'Helpful Stranger',
      notHardOnEyes: false,
      attractiveness: 0
    });
    
    toast({
      title: "Good Guy Reported",
      description: "Thank you for acknowledging a helpful person in our community!",
    });
  };
  
  // Add random locations and upvote history to reports that don't have them
  useEffect(() => {
    const updatedReports = reports.map(report => {
      if (!report.location) {
        // Random location around Manhattan
        const lat = 40.7128 + (Math.random() - 0.5) * 0.05;
        const lng = -74.0060 + (Math.random() - 0.5) * 0.05;
        report.location = { lat, lng };
      }
      
      if (!report.upvoteHistory) {
        // Generate sample upvote history for the past 7 days
        const today = new Date();
        const upvoteHistory = [];
        let cumulativeUpvotes = 0;
        
        for (let i = 6; i >= 0; i--) {
          const date = new Date(today);
          date.setDate(date.getDate() - i);
          const dateStr = date.toISOString().split('T')[0];
          
          // Random upvotes for that day (more likely for verified reports)
          const dailyUpvotes = report.verified ? 
            Math.floor(Math.random() * 5) : 
            Math.floor(Math.random() * 2);
            
          cumulativeUpvotes += dailyUpvotes;
          
          upvoteHistory.push({
            date: dateStr,
            count: cumulativeUpvotes
          });
        }
        
        report.upvoteHistory = upvoteHistory;
      }
      
      if (!report.createdAt) {
        // Random creation date in the last 30 days
        const today = new Date();
        const daysAgo = Math.floor(Math.random() * 30) + 1;
        const creationDate = new Date(today);
        creationDate.setDate(creationDate.getDate() - daysAgo);
        report.createdAt = creationDate.toISOString();
      }
      
      return report;
    });
    
    setReports(updatedReports);
  }, []);
  
  // Handle map marker click
  const handleMarkerClick = (report: GoodGuyReport) => {
    setSelectedReport(report);
    if (report.location) {
      setMapCenter(report.location);
      setMapZoom(15); // Zoom in when a marker is clicked
    }
  };
  
  // Close selected report panel
  const handleCloseReport = () => {
    setSelectedReport(null);
    setMapZoom(12); // Zoom back out
  };
  
  // Filter reports based on active tab and category filter
  const filteredReports: GoodGuyReport[] = useMemo(() => {
    let filtered = reports;
    
    // Apply tab filters
    if (activeTab === "all") {
      // No additional filtering
    } else if (activeTab === "not-hard-on-eyes") {
      filtered = filtered.filter(report => report.notHardOnEyes);
    } else if (activeTab === "verified") {
      filtered = filtered.filter(report => report.verified);
    } else if (activeTab === "heroes") {
      filtered = filtered.filter(report => ["Lifesaver", "First Aid Hero", "Everyday Hero"].includes(report.category));
    }
    
    // Apply category filter
    if (filterCategory !== "all") {
      filtered = filtered.filter(report => report.category === filterCategory);
    }
    
    return filtered;
  }, [reports, activeTab, filterCategory]);
  
  // Render star rating based on attractiveness
  const renderStars = (rating: number = 0) => {
    return (
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star 
            key={star} 
            className={`h-3 w-3 ${star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
          />
        ))}
      </div>
    );
  };

  // Function to render the upvote trend chart for a report
  const renderUpvoteTrendChart = (report: GoodGuyReport) => {
    if (!report.upvoteHistory || report.upvoteHistory.length < 2) return null;
    
    return (
      <div className="mt-3 h-28">
        <p className="text-xs font-medium text-muted-foreground mb-1">Upvote Trend</p>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={report.upvoteHistory}
            margin={{ top: 5, right: 5, left: 0, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="date" 
              tick={{fontSize: 10}}
              tickFormatter={(date) => {
                const d = new Date(date);
                return `${d.getMonth()+1}/${d.getDate()}`;
              }}
            />
            <YAxis tick={{fontSize: 10}} />
            <Tooltip 
              formatter={(value) => [`${value} upvotes`, 'Total']}
              labelFormatter={(date) => {
                const d = new Date(date);
                return `${d.toLocaleDateString()}`;
              }}
            />
            <Area type="monotone" dataKey="count" stroke="#059669" fill="#059669" fillOpacity={0.2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    );
  };

  return (
    <div className={`container mx-auto py-6 ${viewMode === "map" || viewMode === "stats" ? "max-w-6xl" : "max-w-md"}`}>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-2">
        <h1 className="text-2xl font-bold">Good Guys</h1>
        
        <div className="flex flex-wrap gap-2">
          {/* Toggle to Boogeyman View */}
          <Link href="/boogeyman-list">
            <Button variant="outline" className="flex items-center gap-1 border-red-500 text-red-600 hover:bg-red-50 mr-2">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="18" 
                height="18" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                <line x1="12" y1="9" x2="12" y2="13"/>
                <line x1="12" y1="17" x2="12.01" y2="17"/>
              </svg>
              Switch to Boogeyman
            </Button>
          </Link>
          {/* View mode toggles */}
          <div className="flex border rounded-md overflow-hidden mr-2">
            <Button 
              variant={viewMode === "list" ? "default" : "ghost"}
              size="sm"
              className="rounded-none"
              onClick={() => setViewMode("list")}
            >
              <List className="h-4 w-4 mr-1" />
              <span className="hidden sm:inline">List</span>
            </Button>
            <Button 
              variant={viewMode === "grid" ? "default" : "ghost"}
              size="sm"
              className="rounded-none"
              onClick={() => setViewMode("grid")}
            >
              <Grid className="h-4 w-4 mr-1" />
              <span className="hidden sm:inline">Grid</span>
            </Button>
            <Button 
              variant={viewMode === "map" ? "default" : "ghost"}
              size="sm"
              className="rounded-none"
              onClick={() => setViewMode("map")}
            >
              <Map className="h-4 w-4 mr-1" />
              <span className="hidden sm:inline">Map</span>
            </Button>
            <Button 
              variant={viewMode === "stats" ? "default" : "ghost"}
              size="sm"
              className="rounded-none"
              onClick={() => setViewMode("stats")}
            >
              <BarChart className="h-4 w-4 mr-1" />
              <span className="hidden sm:inline">Stats</span>
            </Button>
          </div>
          
          <Button onClick={() => setShowReportForm(true)} className="bg-green-600 hover:bg-green-700 flex items-center gap-1">
            <PlusCircle className="h-4 w-4" />
            <span>Report Good Person</span>
          </Button>
          
          <Link href="/boogeyman">
            <Button variant="destructive" className="flex items-center gap-1">
              <Shield className="h-4 w-4" />
              <span>Boogeyman</span>
            </Button>
          </Link>
        </div>
      </div>
      
      {/* Category filter for all views */}
      <div className="mb-4">
        <Select defaultValue="all" onValueChange={setFilterCategory}>
          <SelectTrigger className="w-full md:w-[200px]">
            <SelectValue placeholder="Filter by category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="Helpful Stranger">Helpful Stranger</SelectItem>
            <SelectItem value="First Aid Hero">First Aid Hero</SelectItem>
            <SelectItem value="Everyday Hero">Everyday Hero</SelectItem>
            <SelectItem value="Lifesaver">Lifesaver</SelectItem>
            <SelectItem value="Community Helper">Community Helper</SelectItem>
            <SelectItem value="Alert Citizen">Alert Citizen</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      {/* Map View */}
      {viewMode === "map" && (
        <div className="relative w-full h-[70vh] mb-6 rounded-lg overflow-hidden border">
          {mapIsVisible && (
            <div ref={mapRef} className="relative w-full h-full">
              {/* Base map */}
              <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/streets-v11/static/-74.006,40.7128,12,0/1000x800?access_token=placeholder')] bg-cover bg-center"></div>
              
              {/* Map markers */}
              {filteredReports.map((report) => (
                report.location && (
                  <div 
                    key={report.id}
                    className={`absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 z-10 transition-all duration-200 ${
                      selectedReport?.id === report.id ? 'scale-150 z-20' : 'hover:scale-125'
                    }`}
                    style={{
                      top: `${50 - (report.location.lat - mapCenter.lat) * 1000}%`,
                      left: `${50 + (report.location.lng - mapCenter.lng) * 1000}%`,
                    }}
                    onClick={() => handleMarkerClick(report)}
                  >
                    <div className={`w-4 h-4 rounded-full ${
                      report.verified ? 'bg-emerald-500' : 'bg-emerald-300'
                    } ring-2 ring-white shadow-md`}></div>
                  </div>
                )
              ))}
              
              {/* Selected report card */}
              {selectedReport && (
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-md px-4">
                  <Card className="shadow-lg">
                    <CardHeader className="pb-2 flex flex-row justify-between items-start">
                      <div className="flex items-center space-x-3">
                        <Avatar className="h-12 w-12 border-2 border-white shadow-sm">
                          <AvatarImage src={selectedReport.image} />
                          <AvatarFallback>{selectedReport.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <CardTitle className="text-lg">{selectedReport.name}</CardTitle>
                          <CardDescription className="text-xs">
                            {selectedReport.lastSeen} at {selectedReport.lastLocation}
                          </CardDescription>
                        </div>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-8 w-8 p-0" 
                        onClick={handleCloseReport}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </CardHeader>
                    <CardContent className="pb-2">
                      <div className="mb-2 flex flex-wrap gap-1">
                        <Badge variant="secondary" className="mr-1">{selectedReport.category}</Badge>
                        <Badge variant="outline">{selectedReport.helpType}</Badge>
                        {selectedReport.verified && (
                          <Badge className="bg-green-100 text-green-800 hover:bg-green-200">Verified</Badge>
                        )}
                      </div>
                      
                      <p className="text-sm">{selectedReport.description}</p>
                      
                      {selectedReport.notHardOnEyes && (
                        <div className="mt-2 flex items-center">
                          <Badge variant="outline" className="bg-pink-50 text-pink-700 hover:bg-pink-100 flex items-center gap-1">
                            <Eye className="h-3 w-3" />
                            <span>Not Hard on Eyes</span>
                          </Badge>
                          <span className="ml-2">{renderStars(selectedReport.attractiveness)}</span>
                        </div>
                      )}
                      
                      {renderUpvoteTrendChart(selectedReport)}
                    </CardContent>
                    <CardFooter className="pt-2 flex justify-between border-t">
                      <Button variant="ghost" size="sm" onClick={() => handleUpvote(selectedReport.id)} className="text-green-600">
                        <ThumbsUp className="h-4 w-4 mr-1" />
                        <span>{selectedReport.upvotes}</span>
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => toast({ title: "Feature Coming Soon" })}>
                        <MessageCircle className="h-4 w-4 mr-1" />
                        <span>Comment</span>
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleShare(selectedReport)}>
                        <Share2 className="h-4 w-4 mr-1" />
                        <span>Share</span>
                      </Button>
                    </CardFooter>
                  </Card>
                </div>
              )}
              
              {/* Map controls */}
              <div className="absolute top-4 right-4 flex flex-col gap-2">
                <Button 
                  variant="secondary" 
                  size="sm" 
                  className="h-8 w-8 p-0 rounded-full bg-white" 
                  onClick={() => setMapZoom(Math.min(mapZoom + 1, 18))}
                >
                  <ChevronUp className="h-4 w-4" />
                </Button>
                <Button 
                  variant="secondary" 
                  size="sm" 
                  className="h-8 w-8 p-0 rounded-full bg-white" 
                  onClick={() => setMapZoom(Math.max(mapZoom - 1, 10))}
                >
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </div>
      )}
      
      {/* Stats View */}
      {viewMode === "stats" && (
        <div className="mb-6">
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Good Guys Activity Statistics</CardTitle>
              <CardDescription>Analysis of good guys reports and community engagement</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-medium mb-2">Reports by Category</h3>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={[
                          { category: "Helpful Stranger", count: reports.filter(r => r.category === "Helpful Stranger").length },
                          { category: "First Aid Hero", count: reports.filter(r => r.category === "First Aid Hero").length },
                          { category: "Everyday Hero", count: reports.filter(r => r.category === "Everyday Hero").length },
                          { category: "Lifesaver", count: reports.filter(r => r.category === "Lifesaver").length },
                          { category: "Community Helper", count: reports.filter(r => r.category === "Community Helper").length },
                          { category: "Alert Citizen", count: reports.filter(r => r.category === "Alert Citizen").length },
                        ]}
                        margin={{ top: 20, right: 30, left: 20, bottom: 80 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="category" angle={-45} textAnchor="end" height={80} />
                        <YAxis />
                        <Tooltip formatter={(value) => [`${value} reports`, 'Count']} />
                        <Bar dataKey="count" fill="#059669" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium mb-2">Upvotes Over Time</h3>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={reports
                          .filter(r => r.upvoteHistory && r.upvoteHistory.length > 0)
                          .flatMap(r => r.upvoteHistory || [])
                          .reduce((acc, item) => {
                            const existingItem = acc.find(i => i.date === item.date);
                            if (existingItem) {
                              existingItem.count += item.count;
                            } else {
                              acc.push({ ...item });
                            }
                            return acc;
                          }, [] as { date: string, count: number }[])
                          .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
                        }
                        margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" tickFormatter={(date) => {
                          const d = new Date(date);
                          return `${d.getMonth()+1}/${d.getDate()}`;
                        }} />
                        <YAxis />
                        <Tooltip 
                          formatter={(value) => [`${value} upvotes`, 'Total']}
                          labelFormatter={(date) => new Date(date).toLocaleDateString()}
                        />
                        <Legend />
                        <Line type="monotone" dataKey="count" stroke="#059669" activeDot={{ r: 8 }} name="Total Upvotes" />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
      
      {/* Grid View */}
      {viewMode === "grid" && (
        <div className="mb-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {filteredReports.length > 0 ? 
            filteredReports.map((report) => (
              <GoodGuyCard key={report.id} report={report} onUpvote={handleUpvote} onShare={handleShare} renderStars={renderStars} />
            )) : 
            <div className="col-span-full text-center py-12 bg-neutral-50 rounded-lg">
              <Shield className="mx-auto h-12 w-12 text-neutral-300 mb-3" />
              <h3 className="text-lg font-medium">No reports found</h3>
              <p className="text-neutral-500 mt-1">No good guys reports match your current filters.</p>
            </div>
          }
        </div>
      )}
      
      {/* List View */}
      {viewMode === "list" && (
        <div className="mb-6">
          <Tabs defaultValue="all" onValueChange={setActiveTab}>
            <TabsList className="grid grid-cols-4 mb-4">
              <TabsTrigger value="all" className="flex items-center gap-1">
                <Filter className="h-4 w-4" />
                <span>All</span>
              </TabsTrigger>
              <TabsTrigger value="not-hard-on-eyes" className="flex items-center gap-1">
                <Eye className="h-4 w-4" />
                <span>Not Hard on Eyes</span>
              </TabsTrigger>
              <TabsTrigger value="verified" className="flex items-center gap-1">
                <Shield className="h-4 w-4" />
                <span>Verified</span>
              </TabsTrigger>
              <TabsTrigger value="heroes" className="flex items-center gap-1">
                <Heart className="h-4 w-4" />
                <span>Heroes</span>
              </TabsTrigger>
            </TabsList>
          
          <TabsContent value="all" className="space-y-4">
            {filteredReports.map((report) => (
              <GoodGuyCard key={report.id} report={report} onUpvote={handleUpvote} onShare={handleShare} renderStars={renderStars} />
            ))}
          </TabsContent>
          
          <TabsContent value="not-hard-on-eyes" className="space-y-4">
            {filteredReports.length > 0 ? 
              filteredReports.map((report) => (
                <GoodGuyCard key={report.id} report={report} onUpvote={handleUpvote} onShare={handleShare} renderStars={renderStars} />
              )) : 
              <div className="text-center py-12 bg-neutral-50 rounded-lg">
                <Eye className="mx-auto h-12 w-12 text-neutral-300 mb-3" />
                <h3 className="text-lg font-medium">No rated individuals found</h3>
                <p className="text-neutral-500 mt-1">There are no "Not Hard on Eyes" reports yet.</p>
              </div>
            }
          </TabsContent>
          
          <TabsContent value="verified" className="space-y-4">
            {filteredReports.length > 0 ? 
              filteredReports.map((report) => (
                <GoodGuyCard key={report.id} report={report} onUpvote={handleUpvote} onShare={handleShare} renderStars={renderStars} />
              )) : 
              <div className="text-center py-12 bg-neutral-50 rounded-lg">
                <Shield className="mx-auto h-12 w-12 text-neutral-300 mb-3" />
                <h3 className="text-lg font-medium">No verified reports</h3>
                <p className="text-neutral-500 mt-1">There are no verified good guys reports yet.</p>
              </div>
            }
          </TabsContent>
          
          <TabsContent value="heroes" className="space-y-4">
            {filteredReports.length > 0 ? 
              filteredReports.map((report) => (
                <GoodGuyCard key={report.id} report={report} onUpvote={handleUpvote} onShare={handleShare} renderStars={renderStars} />
              )) : 
              <div className="text-center py-12 bg-neutral-50 rounded-lg">
                <Heart className="mx-auto h-12 w-12 text-neutral-300 mb-3" />
                <h3 className="text-lg font-medium">No heroes found</h3>
                <p className="text-neutral-500 mt-1">There are no hero category reports yet.</p>
              </div>
            }
          </TabsContent>
        </Tabs>
      </div>
      
      {/* Report Form Dialog */}
      <Dialog open={showReportForm} onOpenChange={setShowReportForm}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Report a Good Guy</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">Name</Label>
              <Input
                id="name"
                value={reportForm.name}
                onChange={(e) => setReportForm({...reportForm, name: e.target.value})}
                className="col-span-3"
                placeholder="Enter name"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="location" className="text-right">Location</Label>
              <Input
                id="location"
                value={reportForm.location}
                onChange={(e) => setReportForm({...reportForm, location: e.target.value})}
                className="col-span-3"
                placeholder="Where did you see them?"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="activity" className="text-right">Activity</Label>
              <Input
                id="activity"
                value={reportForm.activity}
                onChange={(e) => setReportForm({...reportForm, activity: e.target.value})}
                className="col-span-3"
                placeholder="What were they doing?"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="description" className="text-right">Description</Label>
              <Textarea
                id="description"
                value={reportForm.description}
                onChange={(e) => setReportForm({...reportForm, description: e.target.value})}
                className="col-span-3"
                placeholder="Describe how they helped"
                rows={3}
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="category" className="text-right">Category</Label>
              <Select 
                value={reportForm.category} 
                onValueChange={(value) => setReportForm({...reportForm, category: value})}
              >
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Helpful Stranger">Helpful Stranger</SelectItem>
                  <SelectItem value="First Aid Hero">First Aid Hero</SelectItem>
                  <SelectItem value="Community Helper">Community Helper</SelectItem>
                  <SelectItem value="Everyday Hero">Everyday Hero</SelectItem>
                  <SelectItem value="Lifesaver">Lifesaver</SelectItem>
                  <SelectItem value="Alert Citizen">Alert Citizen</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="helpType" className="text-right">Help Type</Label>
              <Select 
                value={reportForm.helpType} 
                onValueChange={(value) => setReportForm({...reportForm, helpType: value})}
              >
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select help type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Assistance">General Assistance</SelectItem>
                  <SelectItem value="Protection">Protection</SelectItem>
                  <SelectItem value="Medical Assistance">Medical Assistance</SelectItem>
                  <SelectItem value="Technical Assistance">Technical Assistance</SelectItem>
                  <SelectItem value="Rescue">Rescue</SelectItem>
                  <SelectItem value="Emotional Support">Emotional Support</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2 col-span-4 mt-2">
              <input
                type="checkbox"
                id="notHardOnEyes"
                checked={reportForm.notHardOnEyes}
                onChange={(e) => setReportForm({...reportForm, notHardOnEyes: e.target.checked})}
                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <Label htmlFor="notHardOnEyes" className="inline-flex items-center text-sm text-gray-700">
                <Eye className="h-4 w-4 mr-1" />
                <span>Mark as "Not Hard on Eyes"</span>
              </Label>
            </div>
            
            {reportForm.notHardOnEyes && (
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="attractiveness" className="text-right">Rate Looks</Label>
                <div className="col-span-3 flex items-center">
                  <input
                    type="range"
                    min="1"
                    max="5"
                    value={reportForm.attractiveness}
                    onChange={(e) => setReportForm({...reportForm, attractiveness: parseInt(e.target.value)})}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <span className="ml-2 flex items-center">
                    {reportForm.attractiveness}/5 {renderStars(reportForm.attractiveness)}
                  </span>
                </div>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowReportForm(false)}>Cancel</Button>
            <Button onClick={handleSubmitReport}>Submit Report</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}