import { FC, useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { Link } from 'wouter';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface SafetyReport {
  id: number;
  userId: number;
  image: string;
  userName: string;
  datePosted: string;
  location: string;
  description: string;
  upvotes: number;
  downvotes: number;
  commentCount: number;
  tags: string[];
  verified: boolean;
  verifiedByAuthorities: boolean;
  category: string;
  region: string;
  isAnonymous: boolean;
  latitude?: number;
  longitude?: number;
}

const BoogeymanSimple: FC = () => {
  const { toast } = useToast();
  const [selectedReport, setSelectedReport] = useState<SafetyReport | null>(null);
  const [mapVisible, setMapVisible] = useState(true);
  
  // Get category color class - using static classes to avoid string interpolation
  const getCategoryColor = (category: string): string => {
    switch (category) {
      case "Drink Spiking":
        return "purple";
      case "Aggressive Behavior":
        return "red";
      case "Sexual Predator Behavior":
        return "pink";
      case "Following":
        return "amber";
      case "Inappropriate Photography":
        return "blue";
      default:
        return "gray";
    }
  };
  
  // Get category color class with tailwind format
  const getCategoryColorClass = (category: string): string => {
    const color = getCategoryColor(category);
    return `bg-${color}-500`;
  };
  
  // Get badge style for category display
  const getBadgeColorClass = (category: string): string => {
    switch (category) {
      case "Drink Spiking":
        return "border-purple-200 bg-purple-50 text-purple-600";
      case "Aggressive Behavior":
        return "border-red-200 bg-red-50 text-red-600";
      case "Sexual Predator Behavior":
        return "border-pink-200 bg-pink-50 text-pink-600";
      case "Following":
        return "border-amber-200 bg-amber-50 text-amber-600";
      case "Inappropriate Photography":
        return "border-blue-200 bg-blue-50 text-blue-600";
      default:
        return "border-gray-200 bg-gray-50 text-gray-600";
    }
  };
  
  // Fetch safety reports from our API
  const { data: safetyReports, isLoading } = useQuery({
    queryKey: ['/api/safety/safety-reports'],
    retry: 3,
    staleTime: 30000 // Refresh every 30 seconds
  });
  
  // Add logging for debugging
  if (safetyReports) {
    console.log("Safety reports data:", safetyReports);
  }
  
  // Format date for display
  const formatDate = (dateString: string) => {
    if (!dateString) return "Recently";
    
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return date.toLocaleDateString();
  };
  
  // Handle upvote action
  const handleUpvote = async (reportId: number) => {
    try {
      await apiRequest(`/api/safety/safety-reports/${reportId}/upvote`, { 
        method: "POST" 
      });
      toast({
        title: "Upvoted",
        description: "Thank you for your feedback."
      });
    } catch (error) {
      console.error("Error upvoting report:", error);
      toast({
        title: "Error",
        description: "Unable to record your vote.",
        variant: "destructive"
      });
    }
  };
  
  // Handle downvote action
  const handleDownvote = async (reportId: number) => {
    try {
      await apiRequest(`/api/safety/safety-reports/${reportId}/downvote`, { 
        method: "POST" 
      });
      toast({
        title: "Downvoted",
        description: "Thank you for your feedback."
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Unable to record your vote.",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center">
            <Link href="/">
                <div className="flex items-center cursor-pointer">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-purple-500"
                >
                  <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
                </svg>
                <span className="ml-2 text-lg font-bold text-purple-600">EmpowerLift</span>
              </div>
            </Link>
          </div>
          <div>
            <span className="text-lg font-bold text-purple-600">Boogeyman Sightings</span>
          </div>
          <div className="flex space-x-2">
            <Button variant="ghost" size="sm">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2"><path d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9Z"></path><path d="m3 9 2.45-4.9A2 2 0 0 1 7.24 3h9.52a2 2 0 0 1 1.8 1.1L21 9"></path><path d="M12 3v6"></path></svg>
              Report
            </Button>
          </div>
        </div>
      </nav>
      
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Left Column - Safety Map */}
          <div className="md:col-span-2">
            <Card className="overflow-hidden h-[600px]">
              <CardContent className="p-0 h-full">
                <div className="relative h-full">
                  {mapVisible ? (
                    <>
                      {/* Map Background - Simplified reliable version */}
                      <div className="relative h-full bg-blue-50 flex items-center justify-center">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-full h-full bg-blue-50 p-4 text-center flex flex-col items-center justify-center">
                            <div className="text-2xl font-bold text-purple-600 mb-4">Safety Map</div>
                            <div className="text-sm text-gray-600 mb-8">New York City Area</div>
                            {/* Simplified map grid */}
                            <div className="w-full h-64 border border-gray-300 bg-white grid grid-cols-3 grid-rows-3 gap-px">
                              <div className="bg-blue-50"></div>
                              <div className="bg-blue-50"></div>
                              <div className="bg-blue-50"></div>
                              <div className="bg-blue-50"></div>
                              <div className="bg-blue-50 flex items-center justify-center text-gray-400 font-light">New York City</div>
                              <div className="bg-blue-50"></div>
                              <div className="bg-blue-50"></div>
                              <div className="bg-blue-50"></div>
                              <div className="bg-blue-50"></div>
                            </div>
                          </div>
                        </div>
                        
                        {/* Map Pins */}
                        {isLoading ? (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full"></div>
                          </div>
                        ) : safetyReports && Array.isArray(safetyReports) ? (
                          <>
                            {/* North Pin */}
                            {safetyReports.length > 0 && (
                              <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 z-10 group cursor-pointer">
                                <div className="relative">
                                  <img 
                                    src={safetyReports[0].image}
                                    alt={safetyReports[0].userName}
                                    className="h-8 w-8 rounded-full object-cover border-2 border-white shadow-lg"
                                  />
                                <div 
                                  className="absolute inset-0 rounded-full animate-pulse opacity-60 -m-1 bg-purple-500"
                                ></div>
                                <>
                                  <div className="absolute inset-0 rounded-full animate-ping bg-purple-500 opacity-40 -m-2"></div>
                                  <div className="absolute inset-0 rounded-full animate-ping bg-purple-500 opacity-20 -m-3" 
                                    style={{animationDelay: '0.3s'}}></div>
                                </>
                              </div>
                              <div 
                                className={`absolute -bottom-1 left-1/2 h-6 w-1 transform -translate-x-1/2 ${getCategoryColorClass(safetyReports[0].category)}`}
                              ></div>
                              <div className="absolute opacity-0 group-hover:opacity-100 -top-24 left-1/2 transform -translate-x-1/2 bg-white p-2 rounded shadow-lg w-56 text-xs transition-opacity z-20">
                                <p className="font-bold">{safetyReports[0].category}</p>
                                <p className="font-semibold text-sm">{safetyReports[0].location}</p>
                                <p className="text-gray-600 text-xs line-clamp-2 mt-1">{safetyReports[0].description}</p>
                                <div className="flex justify-between text-xs mt-2">
                                  <span>Reported {formatDate(safetyReports[0].datePosted)}</span>
                                  <span className="flex items-center gap-1">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 10v12"></path><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2h0a3.13 3.13 0 0 1 3 3.88Z"></path></svg>
                                    {safetyReports[0].upvotes}
                                  </span>
                                </div>
                              </div>
                            </div>
                            )}
                            
                            {/* East Pin */}
                            {safetyReports.length > 1 && (
                              <div className="absolute top-1/2 right-1/4 -translate-x-1/2 -translate-y-1/2 z-10 group cursor-pointer">
                                <div className="relative">
                                  <img 
                                    src={safetyReports[1].image}
                                    alt={safetyReports[1].userName}
                                    className="h-8 w-8 rounded-full object-cover border-2 border-white shadow-lg"
                                  />
                                  <div 
                                    className={`absolute inset-0 rounded-full animate-pulse opacity-60 -m-1 ${getCategoryColorClass(safetyReports[1].category)}`}
                                  ></div>
                                  {safetyReports[1].category === "Drink Spiking" && (
                                    <>
                                      <div className="absolute inset-0 rounded-full animate-ping bg-purple-500 opacity-40 -m-2"></div>
                                      <div className="absolute inset-0 rounded-full animate-ping bg-purple-500 opacity-20 -m-3" 
                                        style={{animationDelay: '0.3s'}}></div>
                                    </>
                                  )}
                                </div>
                                <div 
                                  className={`absolute -bottom-1 left-1/2 h-6 w-1 transform -translate-x-1/2 ${getCategoryColorClass(safetyReports[1].category)}`}
                                ></div>
                                <div className="absolute opacity-0 group-hover:opacity-100 -top-24 left-1/2 transform -translate-x-1/2 bg-white p-2 rounded shadow-lg w-56 text-xs transition-opacity z-20">
                                  <p className="font-bold">{safetyReports[1].category}</p>
                                  <p className="font-semibold text-sm">{safetyReports[1].location}</p>
                                  <p className="text-gray-600 text-xs line-clamp-2 mt-1">{safetyReports[1].description}</p>
                                  <div className="flex justify-between text-xs mt-2">
                                    <span>Reported {formatDate(safetyReports[1].datePosted)}</span>
                                    <span className="flex items-center gap-1">
                                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 10v12"></path><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2h0a3.13 3.13 0 0 1 3 3.88Z"></path></svg>
                                      {safetyReports[1].upvotes}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            )}
                            
                            {/* South Pin */}
                            {safetyReports.length > 2 && (
                              <div className="absolute bottom-1/4 left-2/4 -translate-x-1/2 -translate-y-1/2 z-10 group cursor-pointer">
                                <div className="relative">
                                  <img 
                                    src={safetyReports[2].image}
                                    alt={safetyReports[2].userName}
                                    className="h-8 w-8 rounded-full object-cover border-2 border-white shadow-lg"
                                  />
                                  <div 
                                    className={`absolute inset-0 rounded-full animate-pulse opacity-60 -m-1 ${getCategoryColorClass(safetyReports[2].category)}`}
                                  ></div>
                                  {safetyReports[2].category === "Drink Spiking" && (
                                    <>
                                      <div className="absolute inset-0 rounded-full animate-ping bg-purple-500 opacity-40 -m-2"></div>
                                      <div className="absolute inset-0 rounded-full animate-ping bg-purple-500 opacity-20 -m-3" 
                                        style={{animationDelay: '0.3s'}}></div>
                                    </>
                                  )}
                                </div>
                                <div 
                                  className={`absolute -bottom-1 left-1/2 h-6 w-1 transform -translate-x-1/2 ${getCategoryColorClass(safetyReports[2].category)}`}
                                ></div>
                                <div className="absolute opacity-0 group-hover:opacity-100 -top-24 left-1/2 transform -translate-x-1/2 bg-white p-2 rounded shadow-lg w-56 text-xs transition-opacity z-20">
                                  <p className="font-bold">{safetyReports[2].category}</p>
                                  <p className="font-semibold text-sm">{safetyReports[2].location}</p>
                                  <p className="text-gray-600 text-xs line-clamp-2 mt-1">{safetyReports[2].description}</p>
                                  <div className="flex justify-between text-xs mt-2">
                                    <span>Reported {formatDate(safetyReports[2].datePosted)}</span>
                                    <span className="flex items-center gap-1">
                                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 10v12"></path><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2h0a3.13 3.13 0 0 1 3 3.88Z"></path></svg>
                                      {safetyReports[2].upvotes}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            )}
                          </>
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <p>No safety reports available</p>
                          </div>
                        )}
                        
                        {/* Map Controls */}
                        <div className="absolute top-4 right-4 flex flex-col gap-2">
                          <button className="bg-white/90 p-2 rounded-full shadow hover:bg-white">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 8v8"></path><path d="M8 12h8"></path></svg>
                          </button>
                          <button className="bg-white/90 p-2 rounded-full shadow hover:bg-white">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M8 12h8"></path></svg>
                          </button>
                          <button className="bg-white/90 p-2 rounded-full shadow hover:bg-white" onClick={() => setMapVisible(!mapVisible)}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12c1-4.12 4.562-7 8.5-7 3.938 0 7.5 2.88 8.5 7-1 4.12-4.562 7-8.5 7-3.938 0-7.5-2.88-8.5-7z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                          </button>
                        </div>
                        
                        {/* Legend */}
                        <div className="absolute bottom-4 left-4 bg-white/90 p-2 rounded shadow">
                          <div className="text-xs font-bold mb-1">Threat Categories</div>
                          <div className="flex flex-col gap-1">
                            <div className="flex items-center gap-2">
                              <div className="h-3 w-3 rounded-full bg-purple-500"></div>
                              <span className="text-xs">Drink Spiking</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="h-3 w-3 rounded-full bg-red-500"></div>
                              <span className="text-xs">Aggressive Behavior</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="h-3 w-3 rounded-full bg-pink-500"></div>
                              <span className="text-xs">Sexual Predator</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="h-3 w-3 rounded-full bg-amber-500"></div>
                              <span className="text-xs">Following</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <div className="text-center p-8">
                        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mx-auto mb-4 text-gray-400"><path d="M2 12c1-4.12 4.562-7 8.5-7 3.938 0 7.5 2.88 8.5 7-1 4.12-4.562 7-8.5 7-3.938 0-7.5-2.88-8.5-7z"></path><circle cx="12" cy="12" r="3"></circle><path d="m22 2-20 20"></path></svg>
                        <h3 className="text-lg font-semibold mb-2">Map Hidden</h3>
                        <p className="text-gray-600 mb-4">You have temporarily hidden the safety map.</p>
                        <Button onClick={() => setMapVisible(true)}>Show Map</Button>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Right Column - Safety Report Listings */}
          <div>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-bold">Recent Reports</h2>
              <div className="flex gap-2">
                <Badge variant="outline" className="cursor-pointer hover:bg-purple-50">All</Badge>
                <Badge variant="outline" className="cursor-pointer hover:bg-purple-50">Verified</Badge>
              </div>
            </div>
            
            {isLoading ? (
              <div className="flex justify-center p-12">
                <div className="animate-spin h-8 w-8 border-4 border-purple-500 border-t-transparent rounded-full"></div>
              </div>
            ) : safetyReports && Array.isArray(safetyReports) ? (
              <div className="space-y-4 max-h-[520px] overflow-y-auto pr-2">
                {safetyReports.map((report) => (
                  <Card key={report.id} className="overflow-hidden">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <img 
                          src={report.image} 
                          alt={report.isAnonymous ? "Anonymous" : report.userName}
                          className="h-10 w-10 rounded-full object-cover"
                        />
                        <div className="flex-1">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-semibold">{report.isAnonymous ? "Anonymous" : report.userName}</p>
                              <p className="text-xs text-gray-500">{formatDate(report.datePosted)} · {report.location}</p>
                            </div>
                            <Badge 
                              variant="outline" 
                              className={getBadgeColorClass(report.category)}
                            >
                              {report.category}
                            </Badge>
                          </div>
                          
                          <p className="text-sm my-2 line-clamp-2">{report.description}</p>
                          
                          <div className="flex justify-between items-center mt-2">
                            <div className="flex gap-3">
                              <button 
                                className="flex items-center gap-1 text-xs text-gray-500 hover:text-green-600"
                                onClick={() => handleUpvote(report.id)}
                              >
                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 10v12"></path><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2h0a3.13 3.13 0 0 1 3 3.88Z"></path></svg>
                                {report.upvotes}
                              </button>
                              <button 
                                className="flex items-center gap-1 text-xs text-gray-500 hover:text-red-600"
                                onClick={() => handleDownvote(report.id)}
                              >
                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 14V2"></path><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22h0a3.13 3.13 0 0 1-3-3.88Z"></path></svg>
                                {report.downvotes}
                              </button>
                              <button className="flex items-center gap-1 text-xs text-gray-500 hover:text-blue-600">
                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z"></path><path d="M12 7c1-.88 2.67-1.33 4-1a3 3 0 0 1 3 3c0 1.77-.67 3.77-1 5"></path></svg>
                                {report.commentCount || 0}
                              </button>
                            </div>
                            {report.verified && (
                              <div className="flex items-center text-xs text-green-600">
                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-1"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path><path d="m9 12 2 2 4-4"></path></svg>
                                Verified
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="flex justify-center p-12">
                <p>No safety reports available</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BoogeymanSimple;