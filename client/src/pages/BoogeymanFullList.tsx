import { FC, useState, useEffect } from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

// Add more sample data to ensure we have a good full list to display
const generateMoreBoogeymen = () => {
  const baseBoogeymen = [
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
    },
    {
      id: 7,
      image: "https://randomuser.me/api/portraits/men/85.jpg",
      name: "Unknown Male #341",
      lastSeen: "2025-05-20T23:32:11.000Z",
      lastLocation: "East Village, Bar District",
      description: "Young male, college age, carrying backpack, seen dropping pills in multiple drinks. Wearing university logo hat.",
      dangerLevel: "High",
      reportCount: 5,
      category: "Drink Spiking",
      verified: true,
    },
    {
      id: 8,
      image: "https://randomuser.me/api/portraits/men/29.jpg",
      name: "Unknown Male #118",
      lastSeen: "2025-05-20T15:20:33.000Z",
      lastLocation: "Central Park, Jogging Path",
      description: "Middle-aged man in running clothes following female joggers, changing pace to match theirs. Wearing bright orange shoes.",
      dangerLevel: "Low",
      reportCount: 2,
      category: "Following",
      verified: false,
    }
  ];
  
  return baseBoogeymen;
};

const BoogeymanFullList: FC = () => {
  // Generate boogeyman data
  const [boogeymen, setBoogeymen] = useState(generateMoreBoogeymen());
  const [loading, setLoading] = useState(false);
  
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

  // Format time for display
  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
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
            <Button variant="outline" size="sm" className="border-purple-300 text-purple-600 hover:bg-purple-50">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2"><path d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9Z"></path><path d="m3 9 2.45-4.9A2 2 0 0 1 7.24 3h9.52a2 2 0 0 1 1.8 1.1L21 9"></path><path d="M12 3v6"></path></svg>
              Report
            </Button>
          </div>
        </div>
      </nav>
      
      <div className="container mx-auto px-4 py-6">
        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Map Section - Spans 2 columns */}
          <div className="lg:col-span-2">
            <Card className="h-full overflow-hidden mb-6">
              <CardContent className="p-0 h-full flex flex-col">
                {/* Map Header */}
                <div className="bg-purple-600 text-white p-3 flex items-center justify-between">
                  <h3 className="font-semibold">Safety Map</h3>
                  <span className="text-xs">New York Area</span>
                </div>
                
                {/* Map with grid */}
                <div className="h-[300px] relative bg-blue-50">
                  {/* Grid Map */}
                  <div className="w-full h-full grid grid-cols-4 grid-rows-4">
                    {Array.from({ length: 16 }).map((_, i) => (
                      <div 
                        key={i} 
                        className={`
                          ${i === 5 || i === 6 || i === 9 || i === 10 
                            ? 'bg-blue-200 border border-blue-300' 
                            : 'bg-blue-100 border border-blue-200'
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
                  
                  {/* Map Markers */}
                  <div className="absolute top-[30%] left-[55%] z-10">
                    <div className="relative">
                      <img 
                        src="https://randomuser.me/api/portraits/men/32.jpg"
                        alt="User"
                        className="h-10 w-10 rounded-full border-2 border-white shadow-md"
                      />
                      <div className="absolute -inset-2 rounded-full border-2 border-amber-500 animate-pulse opacity-70"></div>
                    </div>
                  </div>
                  
                  <div className="absolute bottom-[25%] left-[45%] z-10">
                    <div className="relative">
                      <img 
                        src="https://randomuser.me/api/portraits/men/44.jpg"
                        alt="User"
                        className="h-10 w-10 rounded-full border-2 border-white shadow-md"
                      />
                      <div className="absolute -inset-2 rounded-full border-2 border-purple-500 animate-pulse opacity-70"></div>
                    </div>
                  </div>
                  
                  <div className="absolute top-[45%] right-[35%] z-10">
                    <div className="relative">
                      <img 
                        src="https://randomuser.me/api/portraits/men/67.jpg"
                        alt="User"
                        className="h-10 w-10 rounded-full border-2 border-white shadow-md"
                      />
                      <div className="absolute -inset-2 rounded-full border-2 border-red-500 animate-pulse opacity-70"></div>
                    </div>
                  </div>
                  
                  <div className="absolute top-[25%] left-[25%] z-10">
                    <div className="relative">
                      <img 
                        src="https://randomuser.me/api/portraits/men/22.jpg"
                        alt="User"
                        className="h-10 w-10 rounded-full border-2 border-white shadow-md"
                      />
                      <div className="absolute -inset-2 rounded-full border-2 border-blue-500 animate-pulse opacity-70"></div>
                    </div>
                  </div>
                </div>
                
                {/* Map Legend */}
                <div className="p-3 bg-white border-t">
                  <div className="flex flex-wrap gap-2">
                    <div className="flex items-center">
                      <div className="w-3 h-3 rounded-full bg-purple-500 mr-1"></div>
                      <span className="text-xs">Drink Spiking</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 rounded-full bg-red-500 mr-1"></div>
                      <span className="text-xs">Aggressive Behavior</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 rounded-full bg-pink-500 mr-1"></div>
                      <span className="text-xs">Sexual Predator</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 rounded-full bg-amber-500 mr-1"></div>
                      <span className="text-xs">Following</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 rounded-full bg-blue-500 mr-1"></div>
                      <span className="text-xs">Inappropriate Photos</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Full Reports List - Below Map */}
            <div>
              <h2 className="text-xl font-bold text-purple-600 mb-4">All Safety Reports</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {loading ? (
                  <div className="col-span-2 py-12 flex items-center justify-center">
                    <div className="animate-spin h-8 w-8 border-4 border-purple-500 border-t-transparent rounded-full"></div>
                  </div>
                ) : (
                  <>
                    {boogeymen.map(boogeyman => (
                      <Card key={boogeyman.id} className="overflow-hidden cursor-pointer hover:shadow-md">
                        <CardContent className="p-4">
                          <div className="flex items-start">
                            <div className="mr-3 relative">
                              <img 
                                src={boogeyman.image} 
                                alt={boogeyman.name}
                                className="h-12 w-12 rounded-full object-cover border-2 border-white"
                              />
                              <div className={`absolute -inset-2 rounded-full border-2 animate-pulse opacity-70 ${
                                boogeyman.category === "Drink Spiking" ? "border-purple-500" : 
                                boogeyman.category === "Aggressive Behavior" ? "border-red-500" :
                                boogeyman.category === "Sexual Predator Behavior" ? "border-pink-500" :
                                boogeyman.category === "Following" ? "border-amber-500" :
                                boogeyman.category === "Inappropriate Photography" ? "border-blue-500" : "border-gray-500"
                              }`}></div>
                            </div>
                            
                            <div className="flex-1">
                              <div className="flex justify-between items-start mb-1">
                                <h3 className="font-semibold">{boogeyman.name}</h3>
                                <span className="text-xs text-gray-500">{formatDate(boogeyman.lastSeen)}</span>
                              </div>
                              
                              <div className="flex items-center mb-2">
                                <span 
                                  className={`text-xs px-2 py-1 rounded-full font-medium ${
                                    boogeyman.category === "Drink Spiking" ? "bg-purple-100 text-purple-800" : 
                                    boogeyman.category === "Aggressive Behavior" ? "bg-red-100 text-red-800" :
                                    boogeyman.category === "Sexual Predator Behavior" ? "bg-pink-100 text-pink-800" :
                                    boogeyman.category === "Following" ? "bg-amber-100 text-amber-800" :
                                    boogeyman.category === "Inappropriate Photography" ? "bg-blue-100 text-blue-800" : "bg-gray-100 text-gray-800"
                                  }`}
                                >
                                  {boogeyman.category}
                                </span>
                                <span className="text-xs text-gray-500 ml-2">{boogeyman.lastLocation}</span>
                              </div>
                              
                              <p className="text-sm text-gray-700 mb-3">{boogeyman.description}</p>
                              
                              <div className="flex items-center justify-between text-xs text-gray-500">
                                <div className="flex gap-3">
                                  <div className="flex items-center gap-1">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12h20"/><path d="M12 2v20"/></svg>
                                    <span>{boogeyman.reportCount} Reports</span>
                                  </div>
                                  
                                  <div className="flex items-center gap-1">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11v3a1 1 0 0 0 1 1h1v-6H4a1 1 0 0 0-1 1Z"/><path d="M4 9h1V3"/><path d="M18 9h1V3"/><path d="M18 11v3a1 1 0 0 1-1 1h-1v-6h1a1 1 0 0 1 1 1Z"/><rect width="8" height="8" x="8" y="9" rx="1"/><path d="m9 9 1-6 4 6 1-6"/></svg>
                                    <span>Danger: {boogeyman.dangerLevel}</span>
                                  </div>
                                </div>
                                
                                <Button 
                                  variant="outline" 
                                  size="sm" 
                                  className="text-xs py-1 h-7"
                                >
                                  View History
                                </Button>
                                
                                {boogeyman.verified && (
                                  <div className="flex items-center text-green-600">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-1"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                                    Verified
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </>
                )}
              </div>
            </div>
          </div>
          
          {/* Good Guys Panel - Right Side */}
          <div className="lg:col-span-1">
            <Card className="h-full">
              <CardContent className="p-4">
                <h2 className="text-xl font-bold text-green-600 mb-4">Good Guys</h2>
                
                <div className="space-y-4 overflow-auto">
                  {/* Show only the first 2 most recent boogeymen */}
                  {boogeymen.slice(0, 2).map(boogeyman => (
                    <Card key={boogeyman.id} className="overflow-hidden cursor-pointer hover:shadow-md bg-purple-50">
                      <CardContent className="p-4">
                        <div className="flex items-center mb-2">
                          <div className="mr-3 relative">
                            <img 
                              src={boogeyman.image} 
                              alt={boogeyman.name}
                              className="h-14 w-14 rounded-full object-cover border-2 border-white"
                            />
                            <div className={`absolute -inset-2 rounded-full border-2 animate-pulse opacity-70 ${
                              boogeyman.category === "Drink Spiking" ? "border-purple-500" : 
                              boogeyman.category === "Aggressive Behavior" ? "border-red-500" :
                              boogeyman.category === "Sexual Predator Behavior" ? "border-pink-500" :
                              boogeyman.category === "Following" ? "border-amber-500" :
                              boogeyman.category === "Inappropriate Photography" ? "border-blue-500" : "border-gray-500"
                            }`}></div>
                          </div>
                          
                          <div>
                            <h3 className="font-semibold">{boogeyman.name}</h3>
                            <div className="flex items-center mt-1">
                              <Badge variant="outline" className={`${
                                boogeyman.dangerLevel === "High" ? "border-red-500 text-red-600" : 
                                boogeyman.dangerLevel === "Medium" ? "border-amber-500 text-amber-600" : 
                                "border-yellow-500 text-yellow-600"
                              }`}>
                                {boogeyman.dangerLevel} Risk
                              </Badge>
                              <span className="text-xs text-gray-500 ml-2">
                                {formatTime(boogeyman.lastSeen)}
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="mb-2">
                          <span 
                            className={`text-xs px-2 py-1 rounded-full font-medium ${
                              boogeyman.category === "Drink Spiking" ? "bg-purple-100 text-purple-800" : 
                              boogeyman.category === "Aggressive Behavior" ? "bg-red-100 text-red-800" :
                              boogeyman.category === "Sexual Predator Behavior" ? "bg-pink-100 text-pink-800" :
                              boogeyman.category === "Following" ? "bg-amber-100 text-amber-800" :
                              boogeyman.category === "Inappropriate Photography" ? "bg-blue-100 text-blue-800" : "bg-gray-100 text-gray-800"
                            }`}
                          >
                            {boogeyman.category}
                          </span>
                          <span className="text-xs font-medium block mt-1">{boogeyman.lastLocation}</span>
                        </div>
                        
                        <div className="text-sm text-gray-700 mb-2 bg-white p-2 rounded border border-gray-100">
                          {boogeyman.description}
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-1 text-xs text-gray-500">
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12h20"/><path d="M12 2v20"/></svg>
                            <span>{boogeyman.reportCount} Reports</span>
                          </div>
                          
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="text-xs py-1 h-7"
                          >
                            View Details
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  
                  {/* Notification Widget */}
                  <Card className="mt-6 bg-purple-100 border-purple-200">
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-purple-800 mb-2">Safety Notifications</h3>
                      <p className="text-sm text-purple-700 mb-3">Get real-time alerts about new Boogeyman reports in your area</p>
                      <Button className="w-full bg-purple-600 hover:bg-purple-700">Enable Notifications</Button>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BoogeymanFullList;