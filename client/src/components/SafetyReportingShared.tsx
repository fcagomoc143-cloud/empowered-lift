import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Shield, AlertTriangle, Check, MapPin, Clock, ThumbsUp, ThumbsDown, Share } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip as RechartsTooltip 
} from 'recharts';

// Unified types for safety reporting
export interface SafetyReportBase {
  id: number;
  image: string;
  name: string;
  lastSeen: string;
  lastLocation: string;
  description: string;
  reportCount: number;
  category: string;
  verified: boolean;
  upvotes?: number;
  downvotes?: number;
  upvoteHistory?: Array<{date: string, count: number}>;
}

export interface BoogeymanReport extends SafetyReportBase {
  dangerLevel: string;
  feelsLike: string;
}

export interface GoodGuyReport extends SafetyReportBase {
  helpType: string;
  activity: string;
  attractiveness?: number;
  notHardOnEyes?: boolean;
}

interface SafetyReportCardProps {
  report: SafetyReportBase;
  reportType: 'boogeyman' | 'good-guy';
  onViewDetails?: (reportId: number) => void;
  onUpvote?: (reportId: number) => void;
  onDownvote?: (reportId: number) => void;
  onShare?: (reportId: number) => void;
}

export const SafetyReportCard: React.FC<SafetyReportCardProps> = ({ 
  report, 
  reportType, 
  onViewDetails, 
  onUpvote, 
  onDownvote,
  onShare
}) => {
  const { toast } = useToast();
  const [showGraph, setShowGraph] = useState(false);
  
  // Determine if the report is a Boogeyman or Good Guy report
  const isBoogeyman = reportType === 'boogeyman';
  const reportSpecific = isBoogeyman 
    ? report as BoogeymanReport 
    : report as GoodGuyReport;
  
  // Handle upvote
  const handleUpvote = () => {
    if (onUpvote) {
      onUpvote(report.id);
    } else {
      toast({
        title: "Report Upvoted",
        description: `Thank you for confirming this ${isBoogeyman ? 'threat report' : 'helpful person report'}`,
        variant: "default",
      });
    }
  };
  
  // Handle downvote
  const handleDownvote = () => {
    if (onDownvote) {
      onDownvote(report.id);
    } else {
      toast({
        title: "Report Downvoted",
        description: `Thank you for your feedback on this report`,
        variant: "default",
      });
    }
  };
  
  // Handle share
  const handleShare = () => {
    if (onShare) {
      onShare(report.id);
    } else {
      toast({
        title: "Report Shared",
        description: `This ${isBoogeyman ? 'warning' : 'positive experience'} has been shared with your trusted circle`,
        variant: "default",
      });
    }
  };
  
  // Handle view details
  const handleViewDetails = () => {
    if (onViewDetails) {
      onViewDetails(report.id);
    }
  };
  
  // Generate dummy upvote history if not provided
  const getUpvoteHistory = () => {
    if (report.upvoteHistory && report.upvoteHistory.length > 0) {
      return report.upvoteHistory;
    }
    
    // Generate dummy data if upvoteHistory is not provided
    const upvotes = report.upvotes || Math.floor(Math.random() * 100) + 10;
    const daysAgo = 4;
    
    return Array.from({ length: daysAgo + 1 }).map((_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (daysAgo - i));
      const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      
      // Calculate a somewhat random but increasing count
      const factor = i / daysAgo;
      const baseCount = Math.floor(upvotes * factor);
      const randomVariation = Math.floor(Math.random() * 10) - 5;
      const count = Math.max(0, baseCount + randomVariation);
      
      return { date: dateStr, count: i === daysAgo ? upvotes : count };
    });
  };
  
  return (
    <Card className={`overflow-hidden border-${isBoogeyman ? 'red' : 'green'}-200 shadow-sm`}>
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
            {isBoogeyman ? (
              <Badge className="mb-1" variant={(reportSpecific as BoogeymanReport).dangerLevel === "High" ? "destructive" : "outline"}>
                {(reportSpecific as BoogeymanReport).dangerLevel} Risk
              </Badge>
            ) : (
              <Badge className="mb-1 bg-green-50 text-green-700 border-green-200" variant="outline">
                {(reportSpecific as GoodGuyReport).helpType}
              </Badge>
            )}
            <CardDescription className="text-xs">
              {report.reportCount} {report.reportCount === 1 ? "report" : "reports"}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pb-2">
        <div className="mb-2">
          <span className="text-sm font-medium text-muted-foreground">Category: </span>
          <Badge 
            variant="secondary" 
            className={`ml-1 ${isBoogeyman ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}
          >
            {report.category}
          </Badge>
          {report.verified && (
            <Badge variant="outline" className="ml-1 bg-blue-50 text-blue-700">
              Verified
            </Badge>
          )}
        </div>
        <p className="text-sm mt-2">{report.description}</p>
        
        {/* Vote controls */}
        <div className="flex items-center gap-2 mt-3">
          <Button 
            variant="outline" 
            size="sm" 
            className="h-8 px-2 flex items-center gap-1"
            onClick={handleUpvote}
          >
            <ThumbsUp className="h-3.5 w-3.5" />
            <span>{report.upvotes || 0}</span>
          </Button>
          
          <Button 
            variant="outline" 
            size="sm" 
            className="h-8 px-2 flex items-center gap-1"
            onClick={handleDownvote}
          >
            <ThumbsDown className="h-3.5 w-3.5" />
            <span>{report.downvotes || 0}</span>
          </Button>
          
          <Button 
            variant="outline" 
            size="sm" 
            className="h-8 w-8 flex items-center justify-center ml-auto"
            onClick={() => setShowGraph(!showGraph)}
          >
            {showGraph ? <Check className="h-3.5 w-3.5" /> : <AlertTriangle className="h-3.5 w-3.5" />}
          </Button>
          
          <Button 
            variant="outline" 
            size="sm" 
            className="h-8 w-8 flex items-center justify-center"
            onClick={handleShare}
          >
            <Share className="h-3.5 w-3.5" />
          </Button>
        </div>
        
        {/* Vote trend graph */}
        {showGraph && (
          <div className="mt-3 pt-3 border-t">
            <div className="text-xs font-medium text-muted-foreground mb-1">Report Trust Trend</div>
            <div className="h-32">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={getUpvoteHistory()} margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
                  <Line 
                    type="monotone" 
                    dataKey="count" 
                    stroke={isBoogeyman ? "#ef4444" : "#22c55e"} 
                    strokeWidth={2} 
                    dot={false} 
                  />
                  <XAxis dataKey="date" fontSize={10} tickMargin={5} />
                  <YAxis hide domain={['dataMin - 1', 'dataMax + 1']} />
                  <RechartsTooltip 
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
      </CardContent>
      <CardFooter className="pt-2 flex justify-between border-t">
        <Button 
          variant="outline" 
          size="sm" 
          className={`text-${isBoogeyman ? 'red' : 'green'}-600`}
          onClick={handleViewDetails}
        >
          {isBoogeyman ? (
            <>
              <AlertTriangle className="h-4 w-4 mr-1" />
              <span>View Details</span>
            </>
          ) : (
            <>
              <Check className="h-4 w-4 mr-1" />
              <span>View Details</span>
            </>
          )}
        </Button>
        <div className="flex items-center text-xs text-muted-foreground">
          <MapPin className="h-3 w-3 mr-1" />
          <span>{report.lastLocation}</span>
          <Clock className="h-3 w-3 ml-2 mr-1" />
          <span>{report.lastSeen}</span>
        </div>
      </CardFooter>
    </Card>
  );
};

// Create a common filtering system for safety reports
export interface SafetyFilterOptions {
  category?: string;
  dateRange?: 'today' | 'week' | 'month' | 'all';
  verified?: boolean;
  searchTerm?: string;
}

// Helper function to filter reports
export function filterReports<T extends SafetyReportBase>(
  reports: T[],
  options: SafetyFilterOptions
): T[] {
  return reports.filter(report => {
    // Filter by category if specified
    if (options.category && options.category !== 'all' && report.category !== options.category) {
      return false;
    }
    
    // Filter by verification status if specified
    if (options.verified !== undefined && report.verified !== options.verified) {
      return false;
    }
    
    // Filter by search term if specified
    if (options.searchTerm && options.searchTerm.trim() !== '') {
      const searchLower = options.searchTerm.toLowerCase();
      const nameMatch = report.name.toLowerCase().includes(searchLower);
      const descMatch = report.description.toLowerCase().includes(searchLower);
      const locationMatch = report.lastLocation.toLowerCase().includes(searchLower);
      const categoryMatch = report.category.toLowerCase().includes(searchLower);
      
      if (!(nameMatch || descMatch || locationMatch || categoryMatch)) {
        return false;
      }
    }
    
    // Filter by date range if specified
    if (options.dateRange && options.dateRange !== 'all') {
      const reportDate = new Date(report.lastSeen);
      const now = new Date();
      
      if (options.dateRange === 'today') {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (reportDate < today) {
          return false;
        }
      } else if (options.dateRange === 'week') {
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        if (reportDate < weekAgo) {
          return false;
        }
      } else if (options.dateRange === 'month') {
        const monthAgo = new Date();
        monthAgo.setMonth(monthAgo.getMonth() - 1);
        if (reportDate < monthAgo) {
          return false;
        }
      }
    }
    
    return true;
  });
}

export default SafetyReportCard;