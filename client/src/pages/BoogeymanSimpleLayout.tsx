import { FC, useState, useRef, useEffect } from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const BoogeymanSimpleLayout: FC = () => {
  // State for filtering and map focusing
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"list" | "thumbnail">("list");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [focusedBoogeyman, setFocusedBoogeyman] = useState<number | null>(null);
  const [isReportDialogOpen, setIsReportDialogOpen] = useState(false);
  const [mapFilter, setMapFilter] = useState<string>("all");
  const [feelsLikeOpen, setFeelsLikeOpen] = useState<boolean>(false);
  const feelsLikeRef = useRef<HTMLDivElement>(null);
  
  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (feelsLikeRef.current && !feelsLikeRef.current.contains(event.target as Node)) {
        setFeelsLikeOpen(false);
      }
    }
    
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [feelsLikeRef]);
  const [mapArea, setMapArea] = useState<string>("all");
  const [mapZoom, setMapZoom] = useState<number>(1);
  const [customAreaDialogOpen, setCustomAreaDialogOpen] = useState(false);
  const [customLocation, setCustomLocation] = useState("");
  const [newReport, setNewReport] = useState({
    name: "",
    location: "",
    description: "",
    category: "",
    reportType: "emotional",
    approachMethod: "verbal",
    customApproach: "",
    feelsLike: "",
    actualCategory: ""
  });
  
  // Extra sample data to ensure we have a good list to display
  const boogeymenData = [
    {
      id: 1,
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      name: "Unknown Male #247",
      lastSeen: "2025-05-22T01:15:34.856Z",
      lastLocation: "Central Park, Near Fountain",
      description: "Tall, slim build, approximately 30-40 years old. Usually wears a dark hoodie and jeans.",
      dangerLevel: "Medium",
      reportCount: 7,
      category: "Following",
      verified: true,
      feelsLike: "Made me feel unsafe and watched",
      actualCategory: "Following",
      reportType: "factual",
    },
    {
      id: 2,
      image: "https://randomuser.me/api/portraits/men/44.jpg",
      name: "Unknown Male #118",
      lastSeen: "2025-05-22T00:45:34.817Z",
      lastLocation: "Club Apex, Downtown",
      description: "Mid 20s, medium height, athletic build. Often pretends to be a promoter.",
      dangerLevel: "High",
      reportCount: 12,
      category: "Drink Spiking",
      verified: true,
      feelsLike: "Made me feel scared and violated",
      actualCategory: "Drink Spiking",
      reportType: "factual",
    },
    {
      id: 3,
      image: "https://randomuser.me/api/portraits/men/67.jpg",
      name: "Unknown Male #392",
      lastSeen: "2025-05-22T01:30:34.778Z",
      lastLocation: "Subway Station 42nd Street",
      description: "40-50 years old, gray business suit with blue tie, balding. Well-dressed but aggressive behavior.",
      dangerLevel: "Medium",
      reportCount: 5,
      category: "Aggressive Behavior",
      verified: false,
      feelsLike: "Made me feel intimidated and cornered",
      actualCategory: "Aggressive Behavior",
      reportType: "emotional",
    },
    {
      id: 4,
      image: "https://randomuser.me/api/portraits/men/22.jpg",
      name: "Unknown Male #156",
      lastSeen: "2025-05-22T02:00:34.740Z",
      lastLocation: "Riverside Park, North Section",
      description: "30s, average build, drives a white van with partial plate ABC-12**. Often carries a professional camera.",
      dangerLevel: "Medium",
      reportCount: 8,
      category: "Inappropriate Photography",
      verified: true,
      feelsLike: "Made me feel objectified and uncomfortable",
      actualCategory: "Inappropriate Photography",
      reportType: "factual",
    },
    {
      id: 5,
      image: "https://randomuser.me/api/portraits/men/75.jpg",
      name: "Unknown Male #183",
      lastSeen: "2025-05-21T22:15:00.000Z",
      lastLocation: "Bryant Park, Main Lawn",
      description: "Early 30s, muscular build, buzz cut, multiple tattoos on arms. Offering free drinks to women alone.",
      dangerLevel: "High",
      reportCount: 3,
      category: "Suspicious Behavior",
      verified: false,
      feelsLike: "Made me feel targeted and suspicious",
      actualCategory: "Unknown",
      reportType: "emotional",
    },
    {
      id: 6,
      image: "https://randomuser.me/api/portraits/men/60.jpg",
      name: "Unknown Male #276",
      lastSeen: "2025-05-21T18:45:10.000Z",
      lastLocation: "Union Square Subway, Platform B",
      description: "Older man, 50-60s, wearing dark coat, taking upskirt photos on crowded train. Tall with white beard.",
      dangerLevel: "Medium",
      reportCount: 2,
      category: "Inappropriate Photography",
      verified: true,
      feelsLike: "Made me feel violated and disgusted",
      actualCategory: "Inappropriate Photography",
      reportType: "factual",
    },
    {
      id: 7,
      image: "https://randomuser.me/api/portraits/men/85.jpg",
      name: "Unknown Male #195",
      lastSeen: "2025-05-22T00:20:00.000Z",
      lastLocation: "Washington Square Park",
      description: "Feels like sexual predator. Muscular build, mid-30s, follows women walking alone. Has a distinctive snake tattoo on neck.",
      dangerLevel: "High",
      reportCount: 14,
      category: "Sexual Predator Behavior",
      verified: true,
      feelsLike: "Made me feel terrified and in danger",
      actualCategory: "Following",
      reportType: "emotional",
    }
  ];

  // Format date for display
  const formatDate = (dateString: string) => {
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
  
  // Format time from date string
  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };
  
  // Generate a realistic temperature based on location and date
  const getTemperature = (dateString: string, location: string) => {
    // Simple hash function to generate consistent temperature for same location+date
    const hash = (str: string) => {
      let hash = 0;
      for (let i = 0; i < str.length; i++) {
        hash = ((hash << 5) - hash) + str.charCodeAt(i);
        hash = hash & hash;
      }
      return Math.abs(hash);
    };
    
    // Parse date
    const date = new Date(dateString);
    const month = date.getMonth(); // 0-11
    
    // Base temperature by season (NYC climate as reference)
    let baseTemp: number;
    if (month >= 11 || month <= 1) { // Winter
      baseTemp = 35; // Fahrenheit
    } else if (month >= 2 && month <= 4) { // Spring
      baseTemp = 55;
    } else if (month >= 5 && month <= 8) { // Summer
      baseTemp = 80;
    } else { // Fall
      baseTemp = 60;
    }
    
    // Add some variety based on location hash
    const locationHash = hash(location + dateString);
    const tempVariation = (locationHash % 15) - 7; // -7 to +7 degree variation
    
    // Return temperature in Fahrenheit
    return Math.round(baseTemp + tempVariation);
  };
  
  // Filter Boogeyman data based on category and search term
  const filteredBoogeymen = boogeymenData.filter(boogeyman => {
    const matchesCategory = selectedCategory === "all" || boogeyman.category === selectedCategory;
    const matchesSearch = searchTerm === "" || 
                         boogeyman.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         boogeyman.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         boogeyman.lastLocation.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });
  
  // Handle form submission for new reports
  const handleReportSubmit = () => {
    // In a real app, this would send data to your backend
    console.log("Submitted report:", newReport);
    setIsReportDialogOpen(false);
    // Reset form
    setNewReport({
      name: "",
      location: "",
      description: "",
      category: "",
      reportType: "emotional",
      approachMethod: "verbal",
      customApproach: "",
      feelsLike: "",
      actualCategory: ""
    });
  };
  
  // Focus a boogeyman on the map when clicked
  const handleBoogeymanFocus = (id: number) => {
    setFocusedBoogeyman(id);
  };
  
  // Handle area selection changes
  const handleAreaChange = (value: string) => {
    if (value === "custom") {
      setCustomAreaDialogOpen(true);
    } else {
      setMapArea(value);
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
            <span className="text-lg font-bold text-purple-600">Boogeyman Reports</span>
          </div>
          <div className="flex space-x-2">
            <Dialog open={isReportDialogOpen} onOpenChange={setIsReportDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm" className="border-purple-300 text-purple-600 hover:bg-purple-50">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2"><path d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9Z"></path><path d="m3 9 2.45-4.9A2 2 0 0 1 7.24 3h9.52a2 2 0 0 1 1.8 1.1L21 9"></path><path d="M12 3v6"></path></svg>
                  Report
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[650px] max-h-[85vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Report Boogeyman</DialogTitle>
                  <DialogDescription>
                    Submit a new safety report about suspicious behavior. This information will be shared with the community.
                  </DialogDescription>
                </DialogHeader>
                
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-md text-amber-800 text-sm mb-2">
                  <p className="font-medium">Important Community Notice:</p>
                  <p className="mt-1">Your report will be relied upon by other community members. Please use discretion and radical candor, attempting to distinguish between emotional feelings and factual observations. This helps ensure accurate community awareness.</p>
                </div>
                
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <label htmlFor="name" className="text-right text-sm">Description</label>
                    <Input
                      id="name"
                      className="col-span-3" 
                      placeholder="Brief description of the person"
                      value={newReport.name}
                      onChange={(e) => setNewReport({...newReport, name: e.target.value})}
                    />
                  </div>
                  
                  <div className="grid grid-cols-4 items-center gap-4">
                    <label htmlFor="location" className="text-right text-sm">Location</label>
                    <Input
                      id="location"
                      className="col-span-3"
                      placeholder="Where did you see them?"
                      value={newReport.location}
                      onChange={(e) => setNewReport({...newReport, location: e.target.value})}
                    />
                  </div>
                  
                  <div className="grid grid-cols-4 items-center gap-4">
                    <label htmlFor="feelsLike" className="text-right text-sm">Feels Like</label>
                    <Input
                      id="feelsLike"
                      className="col-span-3"
                      placeholder="How did this person make you feel?"
                      value={newReport.feelsLike}
                      onChange={(e) => setNewReport({...newReport, feelsLike: e.target.value})}
                    />
                  </div>

                  <div className="grid grid-cols-4 items-center gap-4">
                    <label htmlFor="category" className="text-right text-sm">Initial Category</label>
                    <Select 
                      value={newReport.category}
                      onValueChange={(value) => setNewReport({...newReport, category: value})}
                    >
                      <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select initial category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Following">Following</SelectItem>
                        <SelectItem value="Drink Spiking">Drink Spiking</SelectItem>
                        <SelectItem value="Aggressive Behavior">Aggressive Behavior</SelectItem>
                        <SelectItem value="Inappropriate Photography">Inappropriate Photography</SelectItem>
                        <SelectItem value="Sexual Predator Behavior">Feels like Sexual Predator</SelectItem>
                        <SelectItem value="Suspicious Behavior">Suspicious Behavior</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="grid grid-cols-4 items-center gap-4">
                    <label htmlFor="actualCategory" className="text-right text-sm">Actual Category</label>
                    <Select 
                      value={newReport.actualCategory}
                      onValueChange={(value) => setNewReport({...newReport, actualCategory: value})}
                    >
                      <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select actual category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Following">Following</SelectItem>
                        <SelectItem value="Drink Spiking">Drink Spiking</SelectItem>
                        <SelectItem value="Aggressive Behavior">Aggressive Behavior</SelectItem>
                        <SelectItem value="Inappropriate Photography">Inappropriate Photography</SelectItem>
                        <SelectItem value="Sexual Predator Behavior">Sexual Predator Behavior</SelectItem>
                        <SelectItem value="Suspicious Behavior">Suspicious Behavior</SelectItem>
                        <SelectItem value="Unknown">Unknown/Unsure</SelectItem>
                        <SelectItem value="Misunderstanding">Possible Misunderstanding</SelectItem>
                        <SelectItem value="NotAggressive">Not Aggressive Behavior</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="grid grid-cols-4 items-center gap-4">
                    <label htmlFor="reportType" className="text-right text-sm">Report Type</label>
                    <Select 
                      value={newReport.reportType}
                      onValueChange={(value) => setNewReport({...newReport, reportType: value})}
                    >
                      <SelectTrigger id="reportType" className="col-span-3">
                        <SelectValue placeholder="Select report type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="emotional">Emotional Feeling</SelectItem>
                        <SelectItem value="factual">Factual Observation</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="grid grid-cols-4 items-center gap-4">
                    <label htmlFor="approach" className="text-right text-sm">Method of Approach</label>
                    <Select 
                      value={newReport.approachMethod}
                      onValueChange={(value) => setNewReport({...newReport, approachMethod: value})}
                    >
                      <SelectTrigger id="approach" className="col-span-3">
                        <SelectValue placeholder="How did they approach?" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="verbal">Verbal Approach</SelectItem>
                        <SelectItem value="physical">Physical Approach</SelectItem>
                        <SelectItem value="following">Following/Stalking</SelectItem>
                        <SelectItem value="drinks">Tampering with Drinks</SelectItem>
                        <SelectItem value="photography">Taking Unwanted Photos</SelectItem>
                        <SelectItem value="waiting">Waiting/Lingering</SelectItem>
                        <SelectItem value="vehicle">Vehicle-based Approach</SelectItem>
                        <SelectItem value="online">Online Contact First</SelectItem>
                        <SelectItem value="custom">Custom (Describe Below)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="grid grid-cols-4 items-center gap-4">
                    <label htmlFor="customApproach" className="text-right text-sm">Custom Approach</label>
                    <Input 
                      id="customApproach" 
                      className="col-span-3"
                      placeholder="Describe the specific approach method used" 
                      value={newReport.customApproach}
                      onChange={(e) => setNewReport({...newReport, customApproach: e.target.value})}
                      disabled={newReport.approachMethod !== "custom"}
                    />
                  </div>
                  
                  <div className="grid grid-cols-4 items-start gap-4">
                    <label htmlFor="description" className="text-right text-sm pt-2">Details</label>
                    <textarea 
                      id="description"
                      className="col-span-3 border rounded-md p-2 min-h-[100px]"
                      placeholder="Please provide detailed information about what you saw"
                      value={newReport.description}
                      onChange={(e) => setNewReport({...newReport, description: e.target.value})}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit" onClick={handleReportSubmit}>Submit Report</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </nav>
      
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Section (2/3 width) */}
          <div className="col-span-1 lg:col-span-2">
            {/* Map Section */}
            <Card className="mb-6">
              <CardContent className="p-0">
                {/* Map Header */}
                <div className="bg-purple-600 text-white p-3">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center flex-1">
                      <h3 className="font-semibold mr-2">Safety Map</h3>
                      <div className="bg-amber-50 border border-amber-200 rounded px-1.5 py-0.5 text-[8px] text-amber-800 flex-1">
                        <span className="font-medium">Important:</span> Reports show unverified "Feels Like" impressions, not proven allegations. Check individual reports for verification details.
                      </div>
                    </div>
                    <span className="text-xs ml-2">New York Area</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {/* Feels Like Filter Dropdown */}
                    <div className="relative" ref={feelsLikeRef}>
                      <button
                        onClick={() => setFeelsLikeOpen(!feelsLikeOpen)}
                        className={`h-7 text-xs px-3 py-1 rounded-md font-medium flex items-center gap-1 ${
                          mapFilter.includes('feels-like') 
                          ? 'bg-amber-400 text-amber-900 border border-amber-500' 
                          : 'bg-purple-700 border-purple-500 text-white hover:bg-purple-600'
                        }`}
                      >
                        {mapFilter.includes('feels-like') ? '✓' : ''} Filter By Reported Categories ▼
                      </button>
                      {feelsLikeOpen && (
                        <div className="absolute top-full left-0 mt-1 bg-white shadow-lg rounded-md border border-gray-200 w-64 z-50">
                          <div className="p-2 text-xs font-medium text-purple-700 border-b bg-purple-50">Filter by reported categories:</div>
                          <div className={`p-2.5 hover:bg-amber-50 cursor-pointer text-xs flex items-center ${mapFilter === "feels-like-scared" ? "bg-amber-50" : ""}`}
                               onClick={() => { setMapFilter("feels-like-scared"); setFeelsLikeOpen(false); }}>
                            <div className="flex items-center justify-center w-6 h-6 rounded-full mr-2 bg-amber-100 border border-amber-300">
                              <div className={`w-4 h-4 rounded-full ${mapFilter === "feels-like-scared" ? "bg-amber-500" : "bg-amber-300"}`}></div>
                            </div>
                            <div className="flex-1">
                              <div className="font-medium text-amber-900">Following/Stalking Incidents</div>
                              <div className="text-amber-700 text-[10px] mt-0.5">Reports categorized as unwanted following or surveillance</div>
                            </div>
                            {mapFilter === "feels-like-scared" && <div className="ml-1 text-amber-600">✓</div>}
                          </div>
                          
                          <div className={`p-2.5 hover:bg-red-50 cursor-pointer text-xs flex items-center ${mapFilter === "feels-like-threatened" ? "bg-red-50" : ""}`}
                               onClick={() => { setMapFilter("feels-like-threatened"); setFeelsLikeOpen(false); }}>
                            <div className="flex items-center justify-center w-6 h-6 rounded-full mr-2 bg-red-100 border border-red-300">
                              <div className={`w-4 h-4 rounded-full ${mapFilter === "feels-like-threatened" ? "bg-red-500" : "bg-red-300"}`}></div>
                            </div>
                            <div className="flex-1">
                              <div className="font-medium text-red-900">Aggressive Behavior</div>
                              <div className="text-red-700 text-[10px] mt-0.5">Reports categorized as verbal or physical aggression</div>
                            </div>
                            {mapFilter === "feels-like-threatened" && <div className="ml-1 text-red-600">✓</div>}
                          </div>

                          <div className={`p-2.5 hover:bg-emerald-50 cursor-pointer text-xs flex items-center ${mapFilter === "feels-like-emergency" ? "bg-emerald-50" : ""}`}
                               onClick={() => { setMapFilter("feels-like-emergency"); setFeelsLikeOpen(false); }}>
                            <div className="flex items-center justify-center w-6 h-6 rounded-full mr-2 bg-emerald-100 border border-emerald-300">
                              <div className={`w-4 h-4 rounded-full ${mapFilter === "feels-like-emergency" ? "bg-emerald-500" : "bg-emerald-300"}`}></div>
                            </div>
                            <div className="flex-1">
                              <div className="font-medium text-emerald-900">Emergency Reports</div>
                              <div className="text-emerald-700 text-[10px] mt-0.5">SOS, Girls Up, or Skunk Spray emergency alerts</div>
                            </div>
                            {mapFilter === "feels-like-emergency" && <div className="ml-1 text-emerald-600">✓</div>}
                          </div>
                          
                          <div className={`p-2.5 hover:bg-purple-50 cursor-pointer text-xs flex items-center ${mapFilter === "feels-like-all" ? "bg-purple-50" : ""}`}
                               onClick={() => { setMapFilter("feels-like-all"); setFeelsLikeOpen(false); }}>
                            <div className="flex items-center justify-center w-6 h-6 rounded-full mr-2 bg-purple-100 border border-purple-300">
                              <div className={`w-4 h-4 rounded-full ${mapFilter === "feels-like-all" ? "bg-purple-600" : "bg-purple-300"}`}></div>
                            </div>
                            <div className="flex-1">
                              <div className="font-medium text-purple-900">All "Feels Like" Categories</div>
                              <div className="text-purple-700 text-[10px] mt-0.5">Show all reports with subjective category data</div>
                            </div>
                            {mapFilter === "feels-like-all" && <div className="ml-1 text-purple-600">✓</div>}
                          </div>
                          
                          <div className="border-t border-gray-200 mt-1"></div>
                          
                          <div className={`p-2.5 hover:bg-gray-50 cursor-pointer text-xs flex items-center ${mapFilter === "all" ? "bg-gray-50" : ""}`}
                               onClick={() => { setMapFilter("all"); setFeelsLikeOpen(false); }}>
                            <div className="flex items-center justify-center w-6 h-6 rounded-full mr-2 bg-gray-100 border border-gray-300">
                              <div className={`w-4 h-4 rounded-full ${mapFilter === "all" ? "bg-gray-600" : "bg-gray-300"}`}></div>
                            </div>
                            <div className="flex-1">
                              <div className="font-medium">Reset Filters</div>
                              <div className="text-gray-500 text-[10px] mt-0.5">Show all safety reports regardless of emotional content</div>
                            </div>
                            {mapFilter === "all" && <div className="ml-1 text-gray-600">✓</div>}
                          </div>
                        </div>
                      )}
                    </div>
                    
                    <Select
                      value={mapFilter}
                      onValueChange={setMapFilter}
                    >
                      <SelectTrigger className="h-7 text-xs bg-purple-700 border-purple-500 text-white w-[130px]">
                        <SelectValue placeholder="Filter by type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Reports</SelectItem>
                        <SelectItem value="recent">Recent (24h)</SelectItem>
                        <SelectItem value="verified">Verified Only</SelectItem>
                        <SelectItem value="high">High Danger</SelectItem>
                      </SelectContent>
                    </Select>
                    
                    <Select
                      value={mapArea}
                      onValueChange={handleAreaChange}
                    >
                      <SelectTrigger className="h-7 text-xs bg-purple-700 border-purple-500 text-white w-[130px]">
                        <SelectValue placeholder="Area" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Areas</SelectItem>
                        <SelectItem value="midtown">Midtown</SelectItem>
                        <SelectItem value="downtown">Downtown</SelectItem>
                        <SelectItem value="uptown">Uptown</SelectItem>
                        <SelectItem value="east">East Side</SelectItem>
                        <SelectItem value="west">West Side</SelectItem>
                        <SelectItem value="custom">Custom Area...</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                {/* Map Area */}
                <div className="h-[300px] relative bg-blue-50 overflow-hidden">
                  {/* Map Background Image */}
                  <div className="absolute inset-0 z-0" style={{
                    background: `url("data:image/svg+xml,%3Csvg width='800' height='600' viewBox='0 0 800 600' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='800' height='600' fill='%23e6f2ff' /%3E%3Cline x1='100' y1='0' x2='100' y2='600' stroke='%23b3b3cc' stroke-width='8' /%3E%3Cline x1='300' y1='0' x2='300' y2='600' stroke='%23b3b3cc' stroke-width='8' /%3E%3Cline x1='500' y1='0' x2='500' y2='600' stroke='%23b3b3cc' stroke-width='8' /%3E%3Cline x1='700' y1='0' x2='700' y2='600' stroke='%23b3b3cc' stroke-width='8' /%3E%3Cline x1='0' y1='100' x2='800' y2='100' stroke='%23b3b3cc' stroke-width='8' /%3E%3Cline x1='0' y1='300' x2='800' y2='300' stroke='%23b3b3cc' stroke-width='8' /%3E%3Cline x1='0' y1='500' x2='800' y2='500' stroke='%23b3b3cc' stroke-width='8' /%3E%3Cline x1='200' y1='0' x2='200' y2='600' stroke='%23ccccdd' stroke-width='4' /%3E%3Cline x1='400' y1='0' x2='400' y2='600' stroke='%23ccccdd' stroke-width='4' /%3E%3Cline x1='600' y1='0' x2='600' y2='600' stroke='%23ccccdd' stroke-width='4' /%3E%3Cline x1='0' y1='200' x2='800' y2='200' stroke='%23ccccdd' stroke-width='4' /%3E%3Cline x1='0' y1='400' x2='800' y2='400' stroke='%23ccccdd' stroke-width='4' /%3E%3Crect x='600' y='100' width='200' height='150' fill='%23a3c2eb' rx='20' ry='20' /%3E%3Crect x='0' y='400' width='150' height='200' fill='%23a3c2eb' rx='20' ry='20' /%3E%3Crect x='150' y='150' width='100' height='100' fill='%23b8d8ba' rx='10' ry='10' /%3E%3Crect x='400' y='350' width='120' height='120' fill='%23b8d8ba' rx='10' ry='10' /%3E%3Ctext x='200' y='200' font-family='Arial' font-size='20' fill='%235a5a8a'%3EMidtown%3C/text%3E%3Ctext x='400' y='400' font-family='Arial' font-size='20' fill='%235a5a8a'%3EDowntown%3C/text%3E%3C/svg%3E")`,
                    backgroundSize: `${100 * mapZoom}%`,
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    transform: `scale(${mapZoom})`,
                    transformOrigin: 'center'
                  }}>
                  </div>
                  
                  {/* Zoom Controls */}
                  <div className="absolute top-3 right-3 z-50 flex flex-col gap-1">
                    <button 
                      className="w-8 h-8 bg-white rounded-md shadow-md flex items-center justify-center text-purple-600 hover:bg-purple-50"
                      onClick={() => setMapZoom(prev => Math.min(prev + 0.2, 2))}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="12" y1="5" x2="12" y2="19"></line>
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                      </svg>
                    </button>
                    <button 
                      className="w-8 h-8 bg-white rounded-md shadow-md flex items-center justify-center text-purple-600 hover:bg-purple-50"
                      onClick={() => setMapZoom(prev => Math.max(prev - 0.2, 0.6))}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                      </svg>
                    </button>
                    <button 
                      className="w-8 h-8 bg-white rounded-md shadow-md flex items-center justify-center text-purple-600 hover:bg-purple-50"
                      onClick={() => setMapZoom(1)}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="12" y1="8" x2="12" y2="16"></line>
                        <line x1="8" y1="12" x2="16" y2="12"></line>
                      </svg>
                    </button>
                  </div>
                  
                  {/* Grid Map - Kept exactly as before */}
                  <div className="w-full h-full grid grid-cols-4 grid-rows-4 relative z-10">
                    {Array.from({ length: 16 }).map((_, i) => (
                      <div 
                        key={i} 
                        className={`
                          ${i === 5 || i === 6 || i === 9 || i === 10 
                            ? 'bg-blue-200 border border-blue-300 bg-opacity-30' 
                            : 'bg-blue-100 border border-blue-200 bg-opacity-30'
                          }
                          ${i === 5 || i === 10 ? 'relative' : ''}
                        `}
                      >
                        {i === 5 && (
                          <div className="absolute inset-0 flex items-center justify-center text-blue-800 font-medium">
                            Midtown
                          </div>
                        )}
                        {i === 10 && (
                          <div className="absolute inset-0 flex items-center justify-center text-blue-800 font-medium">
                            Downtown
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  
                  {/* Map Markers - When clicking on a profile in the list, it updates these positions */}
                  {boogeymenData
                    .filter(boogeyman => {
                      // Filter based on mapFilter
                      if (mapFilter === "all") return true;
                      if (mapFilter === "recent") {
                        const reportDate = new Date(boogeyman.lastSeen);
                        const now = new Date();
                        const hoursDiff = (now.getTime() - reportDate.getTime()) / (1000 * 60 * 60);
                        return hoursDiff <= 24;
                      }
                      if (mapFilter === "verified") return boogeyman.verified;
                      if (mapFilter === "high") return typeof boogeyman.dangerLevel === 'number' && boogeyman.dangerLevel >= 7 || parseInt(boogeyman.dangerLevel as string) >= 7;
                      if (mapFilter === "feels-like-all") return boogeyman.feelsLike && boogeyman.feelsLike.length > 0;
                      if (mapFilter === "feels-like-scared") return boogeyman.category === "Following";
                      if (mapFilter === "feels-like-threatened") return boogeyman.category === "Aggressive Behavior";
                      if (mapFilter === "feels-like-emergency") return boogeyman.reportType === "emergency";
                      return true;
                    })
                    .map(boogeyman => (
                    <div 
                      key={boogeyman.id}
                      className={`absolute z-10 ${
                        focusedBoogeyman === boogeyman.id ? 'scale-110 shadow-lg' : ''
                      } ${
                        boogeyman.id === 1 ? 'top-[30%] left-[55%]' : 
                        boogeyman.id === 2 ? 'bottom-[25%] left-[45%]' :
                        boogeyman.id === 3 ? 'top-[45%] right-[35%]' :
                        boogeyman.id === 4 ? 'top-[25%] left-[25%]' :
                        boogeyman.id === 5 ? 'bottom-[15%] right-[25%]' :
                        boogeyman.id === 6 ? 'top-[60%] left-[35%]' :
                        boogeyman.id === 7 ? 'top-[40%] left-[15%]' :
                        'top-[50%] left-[50%]'
                      }`}
                      style={{
                        transition: 'all 0.3s ease',
                        display: (focusedBoogeyman === null || focusedBoogeyman === boogeyman.id) ? 'block' : 'none'
                      }}
                    >
                      <div className="relative">
                        <img 
                          src={boogeyman.image}
                          alt={boogeyman.name}
                          className="h-10 w-10 rounded-full border-2 border-white shadow-md"
                        />
                        <div className={`absolute -inset-2 rounded-full border-2 ${
                          boogeyman.category === "Following" ? "border-amber-500" :
                          boogeyman.category === "Drink Spiking" ? "border-purple-500" :
                          boogeyman.category === "Aggressive Behavior" ? "border-red-500" :
                          boogeyman.category === "Inappropriate Photography" ? "border-blue-500" :
                          boogeyman.category === "Sexual Predator Behavior" ? "border-pink-500" :
                          "border-green-500"
                        } animate-pulse opacity-70`}></div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Map Legend */}
                <div className="p-3 bg-white border-t">
                  <div className="flex flex-wrap gap-2">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <div className="flex items-center cursor-help">
                            <div className="w-3 h-3 rounded-full bg-purple-500 mr-1"></div>
                            <span className="text-xs">Drink Spiking</span>
                          </div>
                        </TooltipTrigger>
                        <TooltipContent className="max-w-[250px] p-3 text-xs">
                          <p>This is a "Feels Like" declaration from the reporting individual unless verified by police. EmpowerLift does not independently verify these reports.</p>
                          <p className="mt-1 font-medium">Reported by community members</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                    
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <div className="flex items-center cursor-help">
                            <div className="w-3 h-3 rounded-full bg-amber-500 mr-1"></div>
                            <span className="text-xs">Following</span>
                          </div>
                        </TooltipTrigger>
                        <TooltipContent className="max-w-[250px] p-3 text-xs">
                          <p>This is a "Feels Like" declaration from the reporting individual unless verified by police. EmpowerLift does not independently verify these reports.</p>
                          <p className="mt-1 font-medium">Reported by community members</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                    
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <div className="flex items-center cursor-help">
                            <div className="w-3 h-3 rounded-full bg-red-500 mr-1"></div>
                            <span className="text-xs">Aggressive</span>
                          </div>
                        </TooltipTrigger>
                        <TooltipContent className="max-w-[250px] p-3 text-xs">
                          <p>This is a "Feels Like" declaration from the reporting individual unless verified by police. EmpowerLift does not independently verify these reports.</p>
                          <p className="mt-1 font-medium">Reported by community members</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                    
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <div className="flex items-center cursor-help">
                            <div className="w-3 h-3 rounded-full bg-pink-500 mr-1"></div>
                            <span className="text-xs">Feels like Sexual Predator</span>
                          </div>
                        </TooltipTrigger>
                        <TooltipContent className="max-w-[250px] p-3 text-xs">
                          <p>This is a "Feels Like" declaration from the reporting individual unless verified by police. EmpowerLift does not independently verify these reports.</p>
                          <p className="mt-1 font-medium">Reported by community members</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                    
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <div className="flex items-center cursor-help">
                            <div className="w-3 h-3 rounded-full bg-blue-500 mr-1"></div>
                            <span className="text-xs">Inappropriate Photos</span>
                          </div>
                        </TooltipTrigger>
                        <TooltipContent className="max-w-[250px] p-3 text-xs">
                          <p>This is a "Feels Like" declaration from the reporting individual unless verified by police. EmpowerLift does not independently verify these reports.</p>
                          <p className="mt-1 font-medium">Reported by community members</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Full Reports List with Filtering */}
            <div>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
                <h2 className="text-xl font-bold text-purple-600">All Safety Reports</h2>
                <div className="flex flex-wrap gap-2 mt-2 sm:mt-0">
                  {/* Search */}
                  <div className="relative w-full sm:w-auto">
                    <Input
                      placeholder="Search reports..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full sm:w-[180px] pr-8"
                    />
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400"
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  
                  {/* Category Filter */}
                  <Select
                    value={selectedCategory}
                    onValueChange={setSelectedCategory}
                  >
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Filter by category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="Following">Following</SelectItem>
                      <SelectItem value="Drink Spiking">Drink Spiking</SelectItem>
                      <SelectItem value="Aggressive Behavior">Aggressive Behavior</SelectItem>
                      <SelectItem value="Inappropriate Photography">Inappropriate Photography</SelectItem>
                      <SelectItem value="Sexual Predator Behavior">Feels like Sexual Predator</SelectItem>
                      <SelectItem value="Suspicious Behavior">Suspicious Behavior</SelectItem>
                    </SelectContent>
                  </Select>
                  
                  {/* View Mode Switch */}
                  <div className="flex bg-gray-100 rounded-md p-1">
                    <button
                      className={`px-3 py-1 text-xs rounded-md ${viewMode === 'list' ? 'bg-white shadow-sm' : 'text-gray-600'}`}
                      onClick={() => setViewMode('list')}
                    >
                      List
                    </button>
                    <button
                      className={`px-3 py-1 text-xs rounded-md ${viewMode === 'thumbnail' ? 'bg-white shadow-sm' : 'text-gray-600'}`}
                      onClick={() => setViewMode('thumbnail')}
                    >
                      Thumbnails
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Filtered Report List */}
              <div className={viewMode === 'list' ? 'grid grid-cols-1 md:grid-cols-2 gap-4 mb-6' : 'grid grid-cols-2 md:grid-cols-4 gap-4 mb-6'}>
                {filteredBoogeymen.map(boogeyman => (
                  <Card key={boogeyman.id} className="overflow-hidden">
                    <CardContent className="p-4">
                      <div className={viewMode === 'list' ? "flex items-start" : "flex flex-col items-center"}>
                        {/* Profile Image with Category Halo */}
                        <div 
                          className={`relative ${viewMode === 'list' ? 'mr-4' : 'mb-3'}`}
                          onClick={() => handleBoogeymanFocus(boogeyman.id)}
                        >
                          <img 
                            src={boogeyman.image}
                            alt={boogeyman.name}
                            className={`${viewMode === 'list' ? 'h-14 w-14' : 'h-20 w-20'} rounded-full border-2 border-white shadow-md cursor-pointer hover:opacity-90 transition-opacity`}
                          />
                          <div className={`absolute -inset-1 rounded-full border-2 ${
                            boogeyman.category === "Following" ? "border-amber-500" :
                            boogeyman.category === "Drink Spiking" ? "border-purple-500" :
                            boogeyman.category === "Aggressive Behavior" ? "border-red-500" :
                            boogeyman.category === "Inappropriate Photography" ? "border-blue-500" :
                            boogeyman.category === "Sexual Predator Behavior" ? "border-pink-500" :
                            "border-green-500"
                          }`}></div>
                        </div>
                        
                        {/* Report Details */}
                        <div className={viewMode === 'thumbnail' ? "text-center" : "flex-1"}>
                          <div className="flex items-center justify-between mb-1">
                            <h3 className="font-semibold">{boogeyman.name}</h3>
                            <Badge variant="outline" className={`text-xs ${
                              boogeyman.category === "Following" ? "bg-amber-100 text-amber-800" :
                              boogeyman.category === "Drink Spiking" ? "bg-purple-100 text-purple-800" :
                              boogeyman.category === "Aggressive Behavior" ? "bg-red-100 text-red-800" :
                              boogeyman.category === "Inappropriate Photography" ? "bg-blue-100 text-blue-800" :
                              boogeyman.category === "Sexual Predator Behavior" ? "bg-pink-100 text-pink-800" :
                              "bg-green-100 text-green-800"
                            }`}>
                              <TooltipProvider>
                                <Tooltip>
                                  <TooltipTrigger className="cursor-help">
                                    {boogeyman.category === "Sexual Predator Behavior" ? "Feels like Sexual Predator" : boogeyman.category}
                                  </TooltipTrigger>
                                  <TooltipContent className="max-w-[250px] p-3 text-xs">
                                    <p>This is a "Feels Like" declaration from the reporting individual unless verified by police. EmpowerLift does not independently verify these reports.</p>
                                    <p className="mt-1 font-medium">Reported by: {boogeyman.name.includes("Unknown") ? "Anonymous" : "Community member #" + (boogeyman.id + 241)}</p>
                                    <p className="mt-1">
                                      <span className="font-medium">Report Type:</span> {boogeyman.reportType === "factual" ? "Factual Observation" : "Emotional Feeling"}
                                    </p>
                                    <p>
                                      <span className="font-medium">Method of Approach:</span> {
                                        boogeyman.category === "Following" ? "Following/Stalking" :
                                        boogeyman.category === "Drink Spiking" ? "Tampering with Drinks" :
                                        boogeyman.category === "Aggressive Behavior" ? "Verbal Approach" :
                                        boogeyman.category === "Sexual Predator Behavior" ? "Physical Approach" :
                                        "Taking Unwanted Photos"
                                      }
                                    </p>
                                    <p className="mt-1 pt-1 border-t border-gray-200">
                                      <span className="font-medium">"Feels Like":</span> {boogeyman.feelsLike}
                                    </p>
                                    <p>
                                      <span className="font-medium">Actual Category:</span> {boogeyman.actualCategory === boogeyman.category ? 
                                        boogeyman.actualCategory : 
                                        <span className="text-orange-600">{boogeyman.actualCategory}</span>}
                                    </p>
                                  </TooltipContent>
                                </Tooltip>
                              </TooltipProvider>
                            </Badge>
                          </div>
                          
                          {viewMode === 'list' && (
                            <>
                              <p className="text-sm text-gray-600 mb-1">
                                {boogeyman.description}
                                {boogeyman.category === "Sexual Predator Behavior" && !boogeyman.description.toLowerCase().includes("feels like sexual predator") && (
                                  <span className="font-medium text-pink-600"> Feels like sexual predator.</span>
                                )}
                              </p>
                              <div className="flex items-center justify-between text-xs text-gray-500">
                                <span>{boogeyman.lastLocation}</span>
                                <span>
                                  {formatDate(boogeyman.lastSeen)} {formatTime(boogeyman.lastSeen)}
                                  <span className="ml-1 text-blue-500">
                                    ({getTemperature(boogeyman.lastSeen, boogeyman.lastLocation)}°F)
                                  </span>
                                </span>
                              </div>
                            </>
                          )}
                          
                          {viewMode === 'thumbnail' && (
                            <div className="mt-2">
                              <div className="text-xs text-center mb-1">{boogeyman.lastLocation}</div>
                              <div className="text-xs text-gray-500 text-center">
                                {formatDate(boogeyman.lastSeen)} at {formatTime(boogeyman.lastSeen)}
                                <span className="ml-1 text-blue-500">
                                  ({getTemperature(boogeyman.lastSeen, boogeyman.lastLocation)}°F)
                                </span>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
          
          {/* Right Section (1/3 width) */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardContent className="p-4">
                <h2 className="text-lg font-bold text-green-600 mb-3">Good Guys</h2>
                <div className="bg-amber-50 border border-amber-200 rounded px-3 py-2 text-xs text-amber-800 mb-4">
                  <p className="font-medium">Disclaimer: All reports include both "Feels Like" and "Actual Category" designations</p>
                  <p className="mt-1">Reports may reflect emotional responses and personal interpretations. "Feels Like" shows how the individual felt, while "Actual Category" represents their assessment of the factual situation. Police verification is noted when available.</p>
                </div>
                <div className="space-y-4">
                  {boogeymenData
                    .sort((a, b) => new Date(b.lastSeen).getTime() - new Date(a.lastSeen).getTime())
                    .slice(0, 3)
                    .map(boogeyman => (
                      <div key={boogeyman.id} className="flex items-start border-b border-gray-100 pb-3 last:border-0 last:pb-0">
                        <div 
                          className="relative mr-3 cursor-pointer" 
                          onClick={() => handleBoogeymanFocus(boogeyman.id)}
                        >
                          <img 
                            src={boogeyman.image} 
                            alt={boogeyman.name}
                            className="h-12 w-12 rounded-full border-2 border-white shadow-sm"
                          />
                          <div className={`absolute -inset-1 rounded-full border-2 ${
                            boogeyman.category === "Following" ? "border-amber-500" :
                            boogeyman.category === "Drink Spiking" ? "border-purple-500" :
                            boogeyman.category === "Aggressive Behavior" ? "border-red-500" :
                            boogeyman.category === "Inappropriate Photography" ? "border-blue-500" :
                            boogeyman.category === "Sexual Predator Behavior" ? "border-pink-500" :
                            "border-green-500"
                          }`}></div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <h3 className="font-medium text-sm">{boogeyman.name}</h3>
                            <Badge className={`text-xs ml-1 ${
                              boogeyman.dangerLevel === "High" ? "bg-red-100 text-red-800 border-red-200" :
                              boogeyman.dangerLevel === "Medium" ? "bg-amber-100 text-amber-800 border-amber-200" :
                              "bg-blue-100 text-blue-800 border-blue-200"
                            }`}>
                              {boogeyman.dangerLevel}
                            </Badge>
                          </div>
                          <div className="text-xs text-gray-600 mt-1">
                            <TooltipProvider>
                              <Tooltip>
                                <TooltipTrigger className="cursor-help">
                                  {boogeyman.category === "Sexual Predator Behavior" ? (
                                    <span className="font-medium text-pink-600">Feels like Sexual Predator</span>
                                  ) : (
                                    boogeyman.category
                                  )}
                                </TooltipTrigger>
                                <TooltipContent className="max-w-[250px] p-3 text-xs">
                                  <p>This is a "Feels Like" declaration from the reporting individual unless verified by police. EmpowerLift does not independently verify these reports.</p>
                                </TooltipContent>
                              </Tooltip>
                            </TooltipProvider>
                          </div>
                          <div className="flex items-center justify-between mt-1">
                            <span className="text-xs text-gray-500">
                              {formatDate(boogeyman.lastSeen)} at {formatTime(boogeyman.lastSeen)}
                              <span className="ml-1 text-xs text-blue-500">
                                ({getTemperature(boogeyman.lastSeen, boogeyman.lastLocation)}°F)
                              </span>
                            </span>
                            <span className="text-xs font-medium">{boogeyman.lastLocation}</span>
                          </div>
                          <div className="mt-1 text-xs text-gray-500 border-t border-gray-100 pt-1">
                            <span className="font-medium">Reported by:</span> {boogeyman.name.includes("Unknown") ? "Anonymous" : "Community member #" + (boogeyman.id + 241)}
                          </div>
                          <div className="grid grid-cols-2 gap-1 text-xs text-gray-500 mt-1">
                            <div>
                              <span className="font-medium">Report Type:</span> {boogeyman.reportType === "factual" ? "Factual Observation" : "Emotional Feeling"}
                            </div>
                            <div>
                              <span className="font-medium">Approach:</span> {
                                boogeyman.category === "Following" ? "Following/Stalking" :
                                boogeyman.category === "Drink Spiking" ? "Tampering with Drinks" :
                                boogeyman.category === "Aggressive Behavior" ? "Verbal Approach" :
                                boogeyman.category === "Sexual Predator Behavior" ? "Physical Approach" :
                                "Taking Unwanted Photos"
                              }
                            </div>
                            <div className="col-span-2 mt-1 border-t border-gray-100 pt-1">
                              <span className="font-medium">"Feels Like":</span> {boogeyman.feelsLike}
                            </div>
                            <div className="col-span-2">
                              <span className="font-medium">Actual Category:</span> {boogeyman.actualCategory === boogeyman.category ? 
                                boogeyman.actualCategory : 
                                <span className="text-orange-600">{boogeyman.actualCategory}</span>}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  }
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <h3 className="text-sm font-semibold mb-2">Safety Tips</h3>
                  <ul className="text-xs text-gray-600 space-y-1">
                    <li>• Share your location with trusted friends when going out</li>
                    <li>• Don't accept drinks from strangers</li>
                    <li>• Use the SOS button if you feel threatened</li>
                    <li>• Report suspicious behavior immediately</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      
      {/* Custom Area Dialog */}
      <Dialog open={customAreaDialogOpen} onOpenChange={setCustomAreaDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Filter By Custom Location</DialogTitle>
            <DialogDescription>
              Enter any location to filter safety reports in that area.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <label htmlFor="location" className="text-right text-sm">Location</label>
              <Input
                id="location"
                className="col-span-3"
                placeholder="Any city, country, or area name"
                value={customLocation}
                onChange={(e) => setCustomLocation(e.target.value)}
              />
            </div>
            <div className="grid grid-cols-1 gap-2">
              <div className="text-sm text-gray-500">
                <p>Popular Locations:</p>
                <div className="flex flex-wrap gap-1 mt-1">
                  {["New York", "London", "Tokyo", "Paris", "Sydney", "Berlin", "Mumbai", "Cairo", "Rio de Janeiro", "Toronto"].map(location => (
                    <Badge 
                      key={location} 
                      variant="outline" 
                      className="cursor-pointer hover:bg-gray-100"
                      onClick={() => setCustomLocation(location)}
                    >
                      {location}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button 
              onClick={() => {
                setMapArea("custom");
                setCustomAreaDialogOpen(false);
              }}
            >
              Apply Filter
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default BoogeymanSimpleLayout;