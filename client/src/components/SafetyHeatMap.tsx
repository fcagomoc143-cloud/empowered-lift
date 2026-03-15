import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { AlertCircle, MapPin, ThumbsUp, ThumbsDown, Shield, Users, AlertTriangle, Check, X, ChevronDown, ChevronUp, Flag, Eye } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface SafetyReport {
  id: number;
  latitude: number;
  longitude: number;
  location: string;
  description: string;
  category: string;
  reportType: string;
  timestamp: string;
  upvotes: number;
  downvotes: number;
  verified: boolean;
  submittedBy: string;
  comments: Comment[];
  status: 'active' | 'resolved' | 'investigating';
  imageUrl?: string;
  dangerLevel: 'high' | 'medium' | 'low';
}

interface Comment {
  id: number;
  username: string;
  text: string;
  timestamp: string;
  upvotes: number;
}

const SafetyHeatMap = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [heatmap, setHeatmap] = useState<google.maps.visualization.HeatmapLayer | null>(null);
  const [reports, setReports] = useState<SafetyReport[]>([]);
  const [selectedReport, setSelectedReport] = useState<SafetyReport | null>(null);
  const [newReportLocation, setNewReportLocation] = useState<{lat: number, lng: number} | null>(null);
  const [isSubmittingReport, setIsSubmittingReport] = useState(false);
  const [reportFilter, setReportFilter] = useState('all');
  const [mapLoaded, setMapLoaded] = useState(false);
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null);
  const [mapType, setMapType] = useState<'heatmap' | 'markers'>('markers');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [newReportData, setNewReportData] = useState({
    description: '',
    category: 'harassment',
    dangerLevel: 'medium' as 'high' | 'medium' | 'low',
    reportType: 'boogeyman'
  });
  const [newComment, setNewComment] = useState('');
  const [isLoadingReports, setIsLoadingReports] = useState(true);

  const { toast } = useToast();

  // Categories for safety reports
  const reportCategories = [
    { value: 'all', label: 'All Categories' },
    { value: 'harassment', label: 'Verbal Harassment' },
    { value: 'following', label: 'Following/Stalking' },
    { value: 'suspicious', label: 'Suspicious Behavior' },
    { value: 'assault', label: 'Physical Assault' },
    { value: 'sexual', label: 'Sexual Harassment' },
    { value: 'goodguy', label: 'Good Guy Report' },
    { value: 'police', label: 'Police Activity' },
    { value: 'other', label: 'Other Safety Concern' }
  ];

  // Mock data for safety reports
  const mockReports: SafetyReport[] = [
    {
      id: 1,
      latitude: 34.0522,
      longitude: -118.2437,
      location: "Downtown LA",
      description: "Man aggressively following women near the metro station",
      category: "following",
      reportType: "boogeyman",
      timestamp: "2025-05-24T14:30:00Z",
      upvotes: 32,
      downvotes: 2,
      verified: true,
      submittedBy: "sarah_j",
      status: "active",
      dangerLevel: "high",
      comments: [
        {
          id: 1,
          username: "emma_walker",
          text: "I saw this person too. He was wearing a red hoodie and dark jeans.",
          timestamp: "2025-05-24T15:10:00Z",
          upvotes: 8
        },
        {
          id: 2,
          username: "safety_first",
          text: "Police have been notified and are sending someone to check.",
          timestamp: "2025-05-24T15:45:00Z",
          upvotes: 12
        }
      ]
    },
    {
      id: 2,
      latitude: 34.0615,
      longitude: -118.3006,
      location: "Wilshire Blvd & Vermont Ave",
      description: "Helpful store owner walked me to my car when I felt unsafe",
      category: "goodguy",
      reportType: "goodguy",
      timestamp: "2025-05-24T18:15:00Z",
      upvotes: 45,
      downvotes: 0,
      verified: true,
      submittedBy: "taylor_m",
      status: "active",
      dangerLevel: "low",
      comments: [
        {
          id: 3,
          username: "neighborhood_watch",
          text: "The store owner's name is Mike and he's known for looking out for women in the area!",
          timestamp: "2025-05-24T19:20:00Z",
          upvotes: 15
        }
      ]
    },
    {
      id: 3,
      latitude: 34.0825,
      longitude: -118.2598,
      location: "Echo Park",
      description: "Group of men making inappropriate comments to female joggers",
      category: "harassment",
      reportType: "boogeyman",
      timestamp: "2025-05-24T07:45:00Z",
      upvotes: 28,
      downvotes: 3,
      verified: false,
      submittedBy: "runner_girl",
      status: "investigating",
      dangerLevel: "medium",
      comments: [
        {
          id: 4,
          username: "daily_jogger",
          text: "They're usually there between 7-9am. I've changed my route to avoid them.",
          timestamp: "2025-05-24T08:30:00Z",
          upvotes: 6
        }
      ]
    },
    {
      id: 4,
      latitude: 34.0741,
      longitude: -118.2923,
      location: "Silver Lake Blvd",
      description: "Security guard offered to escort me to my car after late shift",
      category: "goodguy",
      reportType: "goodguy",
      timestamp: "2025-05-24T23:10:00Z",
      upvotes: 39,
      downvotes: 0,
      verified: true,
      submittedBy: "night_shift",
      status: "active",
      dangerLevel: "low",
      comments: []
    },
    {
      id: 5,
      latitude: 34.0455,
      longitude: -118.2380,
      location: "Arts District",
      description: "Man staring and taking photos of women without consent",
      category: "suspicious",
      reportType: "boogeyman",
      timestamp: "2025-05-24T16:20:00Z",
      upvotes: 17,
      downvotes: 1,
      verified: false,
      submittedBy: "art_lover",
      status: "active",
      dangerLevel: "medium",
      comments: []
    },
    {
      id: 6,
      latitude: 34.0930,
      longitude: -118.3292,
      location: "Hollywood Blvd",
      description: "Uber driver took alternate safe route when I felt uncomfortable",
      category: "goodguy",
      reportType: "goodguy",
      timestamp: "2025-05-24T22:05:00Z",
      upvotes: 51,
      downvotes: 2,
      verified: true,
      submittedBy: "la_visitor",
      status: "active",
      dangerLevel: "low",
      comments: []
    },
    {
      id: 7,
      latitude: 34.0420,
      longitude: -118.2660,
      location: "USC Area",
      description: "Campus security increased presence after recent incidents",
      category: "police",
      reportType: "goodguy",
      timestamp: "2025-05-24T14:00:00Z",
      upvotes: 72,
      downvotes: 0,
      verified: true,
      submittedBy: "campus_safety",
      status: "active",
      dangerLevel: "low",
      comments: []
    },
    {
      id: 8,
      latitude: 34.0522,
      longitude: -118.2800,
      location: "MacArthur Park",
      description: "Multiple reports of purse snatching in this area",
      category: "assault",
      reportType: "boogeyman",
      timestamp: "2025-05-24T13:15:00Z",
      upvotes: 48,
      downvotes: 1,
      verified: true,
      submittedBy: "community_watch",
      status: "investigating",
      dangerLevel: "high",
      comments: []
    }
  ];

  // Load Google Maps API
  useEffect(() => {
    // Check if Google Maps script is already loaded
    if (window.google && window.google.maps) {
      initializeMap();
      return;
    }

    // Load Google Maps API script
    const loadGoogleMapsApi = () => {
      // For a real implementation, use your own API key
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&libraries=visualization`;
      script.async = true;
      script.defer = true;
      script.onload = () => {
        initializeMap();
      };
      document.head.appendChild(script);
    };

    // For this demo, we'll simulate the map loading
    setTimeout(() => {
      setMapLoaded(true);
      // In a real implementation, call loadGoogleMapsApi() here
      setIsLoadingReports(false);
      setReports(mockReports);
    }, 1000);
  }, []);

  // Get user's current location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.error("Error getting location:", error);
          // Default to LA downtown if location access is denied
          setUserLocation({ lat: 34.0522, lng: -118.2437 });
        }
      );
    } else {
      // Default to LA downtown if geolocation is not supported
      setUserLocation({ lat: 34.0522, lng: -118.2437 });
    }
  }, []);

  // Initialize the map
  const initializeMap = () => {
    if (!mapRef.current) return;

    // In a real implementation, create an actual Google Map here
    setMapLoaded(true);
  };

  // Update the heatmap when reports change
  useEffect(() => {
    if (!mapLoaded || !reports.length) return;

    // In a real implementation, update the heatmap with the points from reports
    // Example:
    // const heatmapData = reports.map(report => {
    //   return new google.maps.LatLng(report.latitude, report.longitude);
    // });
    // 
    // if (heatmap) {
    //   heatmap.setData(heatmapData);
    // } else {
    //   const newHeatmap = new google.maps.visualization.HeatmapLayer({
    //     data: heatmapData,
    //     map: map
    //   });
    //   setHeatmap(newHeatmap);
    // }
  }, [reports, mapLoaded, mapType]);

  // Filter reports based on selected category and search term
  const filteredReports = reports.filter(report => {
    const matchesCategory = selectedCategory === 'all' || report.category === selectedCategory;
    const matchesSearch = !searchTerm || 
      report.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = reportFilter === 'all' || 
      (reportFilter === 'boogeyman' && report.reportType === 'boogeyman') ||
      (reportFilter === 'goodguy' && report.reportType === 'goodguy');
    
    return matchesCategory && matchesSearch && matchesType;
  });

  // Submit a new report
  const handleSubmitReport = () => {
    if (!newReportLocation || !newReportData.description) {
      toast({
        title: "Missing Information",
        description: "Please provide a location and description for your report.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmittingReport(true);
    
    // Simulate API call
    setTimeout(() => {
      const newReport: SafetyReport = {
        id: reports.length + 1,
        latitude: newReportLocation.lat,
        longitude: newReportLocation.lng,
        location: "Selected Location", // In a real app, use reverse geocoding to get the address
        description: newReportData.description,
        category: newReportData.category,
        reportType: newReportData.reportType,
        timestamp: new Date().toISOString(),
        upvotes: 0,
        downvotes: 0,
        verified: false,
        submittedBy: "current_user", // In a real app, use the authenticated user's username
        status: 'active',
        dangerLevel: newReportData.dangerLevel,
        comments: []
      };
      
      setReports([...reports, newReport]);
      setNewReportLocation(null);
      setNewReportData({
        description: '',
        category: 'harassment',
        dangerLevel: 'medium',
        reportType: 'boogeyman'
      });
      setIsSubmittingReport(false);
      
      toast({
        title: "Report Submitted",
        description: "Thank you for contributing to community safety!",
      });
    }, 1500);
  };

  // Add a comment to a report
  const addComment = (reportId: number) => {
    if (!newComment.trim()) return;
    
    const updatedReports = reports.map(report => {
      if (report.id === reportId) {
        return {
          ...report,
          comments: [
            ...report.comments,
            {
              id: report.comments.length + 1,
              username: "current_user", // In a real app, use the authenticated user's username
              text: newComment,
              timestamp: new Date().toISOString(),
              upvotes: 0
            }
          ]
        };
      }
      return report;
    });
    
    setReports(updatedReports);
    setNewComment('');
    
    toast({
      title: "Comment Added",
      description: "Your comment has been added to the report.",
    });
  };

  // Vote on a report
  const voteOnReport = (reportId: number, voteType: 'up' | 'down') => {
    const updatedReports = reports.map(report => {
      if (report.id === reportId) {
        return {
          ...report,
          upvotes: voteType === 'up' ? report.upvotes + 1 : report.upvotes,
          downvotes: voteType === 'down' ? report.downvotes + 1 : report.downvotes
        };
      }
      return report;
    });
    
    setReports(updatedReports);
    
    toast({
      title: "Vote Recorded",
      description: `Your ${voteType === 'up' ? 'upvote' : 'downvote'} has been recorded.`,
    });
  };

  // Get badge color based on danger level
  const getDangerLevelColor = (dangerLevel: string) => {
    switch (dangerLevel) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'medium':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'low':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  // Get report type icon
  const getReportTypeIcon = (reportType: string) => {
    return reportType === 'goodguy' ? (
      <Shield className="h-4 w-4 text-green-500" />
    ) : (
      <AlertTriangle className="h-4 w-4 text-red-500" />
    );
  };

  return (
    <div className="w-full space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex justify-between items-center">
            <span className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-pink-500" />
              Community Safety Map
            </span>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm"
                className={`${reportFilter === 'all' ? 'bg-muted' : ''}`}
                onClick={() => setReportFilter('all')}
              >
                All Reports
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                className={`${reportFilter === 'boogeyman' ? 'bg-pink-100 text-pink-800' : ''}`}
                onClick={() => setReportFilter('boogeyman')}
              >
                <AlertTriangle className="h-4 w-4 mr-1" />
                Boogeyman
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                className={`${reportFilter === 'goodguy' ? 'bg-green-100 text-green-800' : ''}`}
                onClick={() => setReportFilter('goodguy')}
              >
                <Shield className="h-4 w-4 mr-1" />
                Good Guys
              </Button>
            </div>
          </CardTitle>
          <CardDescription>
            View and contribute to safety reports in your community
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Map Section */}
            <div className="lg:col-span-2">
              <div className="border rounded-lg overflow-hidden mb-4">
                <div className="p-4 bg-muted flex justify-between items-center">
                  <div className="flex gap-3">
                    <Button 
                      variant="outline" 
                      size="sm"
                      className={`${mapType === 'markers' ? 'bg-muted' : ''}`}
                      onClick={() => setMapType('markers')}
                    >
                      <MapPin className="h-4 w-4 mr-1" />
                      Markers
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      className={`${mapType === 'heatmap' ? 'bg-muted' : ''}`}
                      onClick={() => setMapType('heatmap')}
                    >
                      Heat Map
                    </Button>
                  </div>
                  <div>
                    <select 
                      className="bg-background border rounded-md p-1 text-sm"
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                    >
                      {reportCategories.map(category => (
                        <option key={category.value} value={category.value}>
                          {category.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div 
                  ref={mapRef} 
                  className="h-[400px] bg-gray-100 relative"
                >
                  {isLoadingReports ? (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full"></div>
                    </div>
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-gray-500">
                        {mapLoaded ? (
                          <div className="text-center">
                            <p>Map visualization would appear here</p>
                            <p className="text-xs mt-2">{filteredReports.length} safety reports shown</p>
                          </div>
                        ) : (
                          <div className="text-center">
                            <p>Loading map...</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                  
                  {/* Map controls overlay */}
                  <div className="absolute bottom-4 right-4 bg-white p-2 rounded-md shadow-md">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="mb-2"
                      onClick={() => setNewReportLocation(userLocation || { lat: 34.0522, lng: -118.2437 })}
                    >
                      Add Report
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => {
                        // Center map on user location
                        toast({
                          title: "Location Centered",
                          description: "Map centered on your current location",
                        });
                      }}
                    >
                      <MapPin className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* New Report Form */}
              {newReportLocation && (
                <Card className="mb-4">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Submit New Safety Report</CardTitle>
                    <CardDescription>
                      Share information about safety concerns or positive experiences
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">Report Type</label>
                        <div className="flex gap-2">
                          <Button 
                            type="button" 
                            variant="outline"
                            className={`flex-1 ${newReportData.reportType === 'boogeyman' ? 'bg-pink-100 text-pink-800 border-pink-300' : ''}`}
                            onClick={() => setNewReportData({...newReportData, reportType: 'boogeyman'})}
                          >
                            <AlertTriangle className="h-4 w-4 mr-1" />
                            Boogeyman
                          </Button>
                          <Button 
                            type="button" 
                            variant="outline"
                            className={`flex-1 ${newReportData.reportType === 'goodguy' ? 'bg-green-100 text-green-800 border-green-300' : ''}`}
                            onClick={() => setNewReportData({...newReportData, reportType: 'goodguy'})}
                          >
                            <Shield className="h-4 w-4 mr-1" />
                            Good Guy
                          </Button>
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium mb-1">Category</label>
                        <select 
                          className="w-full p-2 border rounded-md"
                          value={newReportData.category}
                          onChange={(e) => setNewReportData({...newReportData, category: e.target.value})}
                        >
                          {reportCategories.slice(1).map(category => (
                            <option key={category.value} value={category.value}>
                              {category.label}
                            </option>
                          ))}
                        </select>
                      </div>
                      
                      {newReportData.reportType === 'boogeyman' && (
                        <div>
                          <label className="block text-sm font-medium mb-1">Danger Level</label>
                          <div className="flex gap-2">
                            <Button 
                              type="button" 
                              variant="outline"
                              className={`flex-1 ${newReportData.dangerLevel === 'low' ? 'bg-green-100 text-green-800 border-green-300' : ''}`}
                              onClick={() => setNewReportData({...newReportData, dangerLevel: 'low'})}
                            >
                              Low
                            </Button>
                            <Button 
                              type="button" 
                              variant="outline"
                              className={`flex-1 ${newReportData.dangerLevel === 'medium' ? 'bg-amber-100 text-amber-800 border-amber-300' : ''}`}
                              onClick={() => setNewReportData({...newReportData, dangerLevel: 'medium'})}
                            >
                              Medium
                            </Button>
                            <Button 
                              type="button" 
                              variant="outline"
                              className={`flex-1 ${newReportData.dangerLevel === 'high' ? 'bg-red-100 text-red-800 border-red-300' : ''}`}
                              onClick={() => setNewReportData({...newReportData, dangerLevel: 'high'})}
                            >
                              High
                            </Button>
                          </div>
                        </div>
                      )}
                      
                      <div>
                        <label className="block text-sm font-medium mb-1">Description</label>
                        <Textarea 
                          placeholder="Describe what happened in detail..."
                          className="resize-none min-h-[100px]"
                          value={newReportData.description}
                          onChange={(e) => setNewReportData({...newReportData, description: e.target.value})}
                        />
                      </div>
                      
                      <div className="flex justify-end gap-2">
                        <Button 
                          variant="outline"
                          onClick={() => setNewReportLocation(null)}
                        >
                          Cancel
                        </Button>
                        <Button 
                          onClick={handleSubmitReport}
                          disabled={isSubmittingReport}
                        >
                          {isSubmittingReport ? 'Submitting...' : 'Submit Report'}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
              
              {/* Selected Report Details */}
              {selectedReport && (
                <Card className="mb-4">
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          {getReportTypeIcon(selectedReport.reportType)}
                          <span>{selectedReport.location}</span>
                          {selectedReport.verified && (
                            <Badge variant="outline" className="bg-blue-100 text-blue-800 ml-2">Verified</Badge>
                          )}
                        </CardTitle>
                        <CardDescription>
                          Reported {new Date(selectedReport.timestamp).toLocaleString()}
                        </CardDescription>
                      </div>
                      <Badge className={getDangerLevelColor(selectedReport.dangerLevel)}>
                        {selectedReport.dangerLevel.charAt(0).toUpperCase() + selectedReport.dangerLevel.slice(1)} Risk
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <p className="text-gray-700">{selectedReport.description}</p>
                      
                      <div className="flex items-center gap-4">
                        <div className="flex items-center">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            className="text-green-600"
                            onClick={() => voteOnReport(selectedReport.id, 'up')}
                          >
                            <ThumbsUp className="h-4 w-4 mr-1" />
                            {selectedReport.upvotes}
                          </Button>
                        </div>
                        <div className="flex items-center">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            className="text-red-600"
                            onClick={() => voteOnReport(selectedReport.id, 'down')}
                          >
                            <ThumbsDown className="h-4 w-4 mr-1" />
                            {selectedReport.downvotes}
                          </Button>
                        </div>
                        <Badge className="bg-gray-100 text-gray-800">
                          {selectedReport.category}
                        </Badge>
                        <div className="text-xs text-gray-500">
                          by {selectedReport.submittedBy}
                        </div>
                      </div>
                      
                      <div className="border-t pt-4">
                        <h4 className="font-medium mb-2">Comments ({selectedReport.comments.length})</h4>
                        
                        {selectedReport.comments.length > 0 ? (
                          <div className="space-y-3">
                            {selectedReport.comments.map(comment => (
                              <div key={comment.id} className="bg-gray-50 p-3 rounded-md">
                                <div className="flex justify-between items-start">
                                  <div className="font-medium text-sm">{comment.username}</div>
                                  <div className="text-xs text-gray-500">
                                    {new Date(comment.timestamp).toLocaleString()}
                                  </div>
                                </div>
                                <p className="text-sm mt-1">{comment.text}</p>
                                <div className="flex items-center mt-1">
                                  <Button variant="ghost" size="sm" className="h-6 text-xs">
                                    <ThumbsUp className="h-3 w-3 mr-1" />
                                    {comment.upvotes}
                                  </Button>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="text-gray-500 text-sm">No comments yet</div>
                        )}
                        
                        <div className="mt-3 flex gap-2">
                          <Input 
                            placeholder="Add a comment..." 
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            className="flex-1"
                          />
                          <Button 
                            size="sm"
                            onClick={() => addComment(selectedReport.id)}
                            disabled={!newComment.trim()}
                          >
                            Post
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
            
            {/* Reports List Section */}
            <div>
              <div className="mb-4">
                <Input
                  placeholder="Search reports..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full"
                />
              </div>
              
              <div className="space-y-3 max-h-[800px] overflow-y-auto pr-2">
                {isLoadingReports ? (
                  <div className="flex justify-center py-8">
                    <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full"></div>
                  </div>
                ) : filteredReports.length > 0 ? (
                  filteredReports.map(report => (
                    <div 
                      key={report.id}
                      className={`border rounded-lg overflow-hidden cursor-pointer transition-colors ${selectedReport?.id === report.id ? 'border-primary' : 'hover:bg-gray-50'}`}
                      onClick={() => setSelectedReport(report)}
                    >
                      <div className="p-3">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-2">
                            {getReportTypeIcon(report.reportType)}
                            <div>
                              <div className="font-medium text-sm">{report.location}</div>
                              <div className="text-xs text-gray-500">
                                {new Date(report.timestamp).toLocaleString()}
                              </div>
                            </div>
                          </div>
                          <Badge className={getDangerLevelColor(report.dangerLevel)}>
                            {report.dangerLevel.charAt(0).toUpperCase() + report.dangerLevel.slice(1)}
                          </Badge>
                        </div>
                        
                        <p className="text-sm mt-2 line-clamp-2">{report.description}</p>
                        
                        <div className="mt-2 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="flex items-center text-green-600 text-xs">
                              <ThumbsUp className="h-3 w-3 mr-1" />
                              {report.upvotes}
                            </div>
                            <div className="flex items-center text-red-600 text-xs">
                              <ThumbsDown className="h-3 w-3 mr-1" />
                              {report.downvotes}
                            </div>
                            <div className="flex items-center text-gray-500 text-xs">
                              <MessageCircle className="h-3 w-3 mr-1" />
                              {report.comments.length}
                            </div>
                          </div>
                          <Badge className="bg-gray-100 text-gray-800 text-xs">
                            {report.category}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    No reports match your search criteria
                  </div>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            Community Contribution Statistics
          </CardTitle>
          <CardDescription>
            Impact of community-driven safety reporting
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-muted/20 rounded-lg p-4 text-center">
              <div className="text-3xl font-bold text-primary mb-1">{reports.length}</div>
              <div className="text-sm text-muted-foreground">Total Reports</div>
            </div>
            <div className="bg-muted/20 rounded-lg p-4 text-center">
              <div className="text-3xl font-bold text-green-600 mb-1">
                {reports.filter(r => r.reportType === 'goodguy').length}
              </div>
              <div className="text-sm text-muted-foreground">Good Guy Reports</div>
            </div>
            <div className="bg-muted/20 rounded-lg p-4 text-center">
              <div className="text-3xl font-bold text-red-600 mb-1">
                {reports.filter(r => r.reportType === 'boogeyman').length}
              </div>
              <div className="text-sm text-muted-foreground">Boogeyman Reports</div>
            </div>
            <div className="bg-muted/20 rounded-lg p-4 text-center">
              <div className="text-3xl font-bold text-blue-600 mb-1">
                {reports.filter(r => r.verified).length}
              </div>
              <div className="text-sm text-muted-foreground">Verified Reports</div>
            </div>
          </div>
          
          <div className="mt-6">
            <h3 className="text-lg font-medium mb-4">Safety Tips</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border rounded-md p-3">
                <div className="flex items-start">
                  <Eye className="h-5 w-5 text-primary mr-2 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-sm">Stay Alert</h4>
                    <p className="text-sm text-gray-600">Keep your head up and be aware of your surroundings at all times.</p>
                  </div>
                </div>
              </div>
              <div className="border rounded-md p-3">
                <div className="flex items-start">
                  <Users className="h-5 w-5 text-primary mr-2 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-sm">Use the Buddy System</h4>
                    <p className="text-sm text-gray-600">Whenever possible, walk with a friend or colleague, especially at night.</p>
                  </div>
                </div>
              </div>
              <div className="border rounded-md p-3">
                <div className="flex items-start">
                  <Shield className="h-5 w-5 text-primary mr-2 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-sm">Trust Your Instincts</h4>
                    <p className="text-sm text-gray-600">If something feels wrong, it probably is. Don't hesitate to remove yourself from uncomfortable situations.</p>
                  </div>
                </div>
              </div>
              <div className="border rounded-md p-3">
                <div className="flex items-start">
                  <MapPin className="h-5 w-5 text-primary mr-2 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-sm">Plan Your Route</h4>
                    <p className="text-sm text-gray-600">Know where you're going and stick to well-lit, populated areas whenever possible.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SafetyHeatMap;