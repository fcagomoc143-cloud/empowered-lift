import { FC, useState } from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const BoogeymanSplit: FC = () => {
  // Sample boogeyman data
  const boogeymen = [
    {
      id: 1,
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      name: "Unknown Male #247",
      lastSeen: "2025-05-22T01:15:34.856Z",
      lastLocation: "Central Park, Near Fountain",
      description: "Tall, slim build, approximately 30-40 years old. Usually wears a dark hoodie and jeans.",
      dangerLevel: "Medium",
      reportCount: 7,
      recentActivity: "Following women who are alone",
      category: "Following",
      mapPosition: { top: "30%", left: "55%" },
      verified: true,
      sightings: [
        {
          date: "2025-05-22T01:15:34.856Z",
          location: "Central Park, Near Fountain",
          reportedBy: "Sarah Johnson",
          description: "A man in a dark hoodie was following people for about 15 minutes. When someone stopped, he would stop too. He left when approached by a group."
        },
        {
          date: "2025-05-21T14:22:12.000Z",
          location: "Central Park, West Entrance",
          reportedBy: "Emily Rodriguez",
          description: "Same man seen loitering near the west entrance for over an hour, watching women jogging alone."
        },
        {
          date: "2025-05-19T17:45:00.000Z",
          location: "5th Avenue, Near Park",
          reportedBy: "Jessica Martinez",
          description: "Man matching description followed me for 4 blocks before I entered a store and called a friend."
        }
      ]
    },
    {
      id: 2,
      image: "https://randomuser.me/api/portraits/men/44.jpg",
      name: "Unknown Male #118",
      lastSeen: "2025-05-22T00:45:34.817Z",
      lastLocation: "Club Apex, Downtown",
      description: "Mid 20s, medium height, athletic build. Typically wearing designer clothes and gold watch. Often pretends to be a promoter.",
      dangerLevel: "High",
      reportCount: 12,
      recentActivity: "Drink spiking at nightclubs",
      category: "Drink Spiking",
      mapPosition: { top: "65%", left: "45%" },
      verified: true,
      sightings: [
        {
          date: "2025-05-22T00:45:34.817Z",
          location: "Club Apex, Downtown",
          reportedBy: "Taylor Wilson",
          description: "I noticed a man dropping something into someone's drink when they weren't looking. I alerted the bartender and security immediately. The man was removed from the club."
        },
        {
          date: "2025-05-18T23:12:45.000Z",
          location: "Pulse Nightclub, Downtown",
          reportedBy: "Club Security",
          description: "Same individual was identified by security cameras attempting to access the bar area without authorization."
        },
        {
          date: "2025-05-15T01:33:22.000Z",
          location: "The Loft Bar, Midtown",
          reportedBy: "Alexis Parker",
          description: "Man attempted to hand my friend a drink that she didn't order. When questioned, he quickly left the area."
        }
      ]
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
      recentActivity: "Verbally harassing women in transit",
      category: "Aggressive Behavior",
      mapPosition: { top: "45%", left: "65%" },
      verified: false,
      sightings: [
        {
          date: "2025-05-22T01:30:34.778Z",
          location: "Subway Station 42nd Street",
          reportedBy: "Madison Lee",
          description: "A man was aggressively approaching people waiting for the train, getting too close and making inappropriate comments. Police were called but he left before they arrived."
        },
        {
          date: "2025-05-20T08:15:00.000Z",
          location: "Grand Central Terminal",
          reportedBy: "Rachel Cohen",
          description: "Same man was yelling at women who wouldn't respond to his comments. Station security approached him."
        },
        {
          date: "2025-05-17T17:40:12.000Z",
          location: "34th Street Station",
          reportedBy: "Anonymous",
          description: "Business-suited man matching description was following a young woman through multiple subway cars until she exited at 34th Street."
        }
      ]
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
      recentActivity: "Taking unwanted photos of women",
      category: "Inappropriate Photography",
      mapPosition: { top: "25%", left: "25%" },
      verified: true,
      sightings: [
        {
          date: "2025-05-22T02:00:34.740Z",
          location: "Riverside Park, North Section",
          reportedBy: "Olivia Thompson",
          description: "A man in a dark van was slowly driving alongside the running path taking photos of joggers. Police have been notified and said they would increase patrols in the area."
        },
        {
          date: "2025-05-21T15:30:45.000Z",
          location: "Washington Square Park",
          reportedBy: "Hannah Miller",
          description: "Man with professional camera taking photos of women in yoga class without permission. Left when confronted."
        },
        {
          date: "2025-05-19T12:15:33.000Z",
          location: "Chelsea Waterfront",
          reportedBy: "Park Security",
          description: "White van matching description was reported by multiple visitors for suspicious behavior. Driver was taking photos of sunbathers."
        }
      ]
    }
  ];

  // States for user interaction
  const [selectedBoogeyman, setSelectedBoogeyman] = useState<number | null>(null);
  const [showSightings, setShowSightings] = useState(false);
  const [mapFocus, setMapFocus] = useState<{top: string, left: string} | null>(null);
  const [highlightedSighting, setHighlightedSighting] = useState<number | null>(null);

  // Find the selected boogeyman data
  const selectedBoogeymanData = selectedBoogeyman 
    ? boogeymen.find(b => b.id === selectedBoogeyman) 
    : null;

  // Handle boogeyman selection
  const handleBoogeymanSelect = (id: number) => {
    const boogeyman = boogeymen.find(b => b.id === id);
    setSelectedBoogeyman(id);
    
    // Set map focus to the last known position
    if (boogeyman) {
      setMapFocus(boogeyman.mapPosition);
    }
  };

  // Toggle sightings view
  const toggleSightings = () => {
    setShowSightings(!showSightings);
    setHighlightedSighting(null);
  };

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

  // Get category color for styling
  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Drink Spiking": return "purple";
      case "Aggressive Behavior": return "red";
      case "Sexual Predator Behavior": return "pink";
      case "Following": return "amber";
      case "Inappropriate Photography": return "blue";
      default: return "gray";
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
            <Button variant="outline" size="sm" className="border-purple-300 text-purple-600 hover:bg-purple-50">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2"><path d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9Z"></path><path d="m3 9 2.45-4.9A2 2 0 0 1 7.24 3h9.52a2 2 0 0 1 1.8 1.1L21 9"></path><path d="M12 3v6"></path></svg>
              Report
            </Button>
          </div>
        </div>
      </nav>
      
      <div className="container mx-auto px-4 py-6">
        {/* Split Screen Layout */}
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Map Section - Left Side */}
          <div className="w-full lg:w-2/3">
            <Card className="h-full overflow-hidden">
              <CardContent className="p-0 h-full flex flex-col">
                {/* Map Header */}
                <div className="bg-purple-600 text-white p-3 flex items-center justify-between">
                  <h3 className="font-semibold">Safety Map</h3>
                  <span className="text-xs">New York Area</span>
                </div>
                
                {/* Map with grid */}
                <div className="flex-grow relative bg-blue-50">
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
                  {boogeymen.map((boogeyman) => {
                    const isSelected = selectedBoogeyman === boogeyman.id;
                    const isFocused = mapFocus && mapFocus.top === boogeyman.mapPosition.top && mapFocus.left === boogeyman.mapPosition.left;
                    const categoryColor = 
                      boogeyman.category === "Drink Spiking" ? "purple" : 
                      boogeyman.category === "Aggressive Behavior" ? "red" :
                      boogeyman.category === "Sexual Predator Behavior" ? "pink" :
                      boogeyman.category === "Following" ? "amber" :
                      boogeyman.category === "Inappropriate Photography" ? "blue" : "gray";
                    
                    return (
                      <div 
                        key={boogeyman.id}
                        className={`absolute z-10 transition-all duration-500 ${isFocused ? 'scale-125 z-20' : ''}`}
                        style={{ 
                          top: boogeyman.mapPosition.top, 
                          left: boogeyman.mapPosition.left
                        }}
                        onClick={() => handleBoogeymanSelect(boogeyman.id)}
                      >
                        <div className={`relative cursor-pointer transition-transform ${isSelected ? 'scale-110' : 'hover:scale-110'}`}>
                          <img 
                            src={boogeyman.image}
                            alt={boogeyman.name}
                            className={`h-10 w-10 rounded-full border-2 ${isSelected ? 'border-purple-500' : 'border-white'} shadow-md`}
                          />
                          <div className={`absolute -inset-2 rounded-full border-2 border-${categoryColor}-500 ${isSelected ? 'animate-ping' : 'animate-pulse'} opacity-70`}></div>
                        </div>
                        
                        {/* Last seen indicator when selected */}
                        {isSelected && (
                          <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                            Last seen: {formatTime(boogeyman.lastSeen)}
                          </div>
                        )}
                      </div>
                    );
                  })}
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
          </div>
          
          {/* Reports Section - Right Side */}
          <div className="w-full lg:w-1/3">
            <Card className="h-full">
              <CardContent className="p-4 h-full flex flex-col">
                {showSightings && selectedBoogeymanData ? (
                  // Historical Sightings View
                  <>
                    <div className="flex justify-between items-center mb-4">
                      <h2 className="text-xl font-bold text-purple-600">Historical Sightings</h2>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={toggleSightings}
                        className="text-purple-600"
                      >
                        Back to Reports
                      </Button>
                    </div>
                    
                    <div className="mb-4 bg-purple-50 p-3 rounded-md">
                      <div className="flex items-center mb-2">
                        <img 
                          src={selectedBoogeymanData.image} 
                          alt={selectedBoogeymanData.name}
                          className="h-12 w-12 rounded-full mr-3 border-2 border-white shadow"
                        />
                        <div>
                          <h3 className="font-bold">{selectedBoogeymanData.name}</h3>
                          <p className="text-sm text-purple-700">Last seen: {formatDate(selectedBoogeymanData.lastSeen)} at {formatTime(selectedBoogeymanData.lastSeen)}</p>
                        </div>
                      </div>
                      <p className="text-sm mb-1"><span className="font-semibold">Description:</span> {selectedBoogeymanData.description}</p>
                      <p className="text-sm mb-1"><span className="font-semibold">Activity:</span> {selectedBoogeymanData.recentActivity}</p>
                      <p className="text-sm"><span className="font-semibold">Danger Level:</span> <span className={`font-medium ${
                        selectedBoogeymanData.dangerLevel === "High" ? "text-red-600" : 
                        selectedBoogeymanData.dangerLevel === "Medium" ? "text-amber-600" : "text-yellow-600"
                      }`}>{selectedBoogeymanData.dangerLevel}</span></p>
                    </div>
                    
                    <h3 className="font-semibold text-gray-700 mb-2">All Reported Sightings ({selectedBoogeymanData.sightings.length})</h3>
                    
                    <div className="space-y-3 overflow-auto flex-grow">
                      {selectedBoogeymanData.sightings.map((sighting, index) => (
                        <Card key={index} className="overflow-hidden">
                          <CardContent className="p-3">
                            <div className="flex justify-between items-start mb-2">
                              <p className="font-medium text-sm">{formatDate(sighting.date)} at {formatTime(sighting.date)}</p>
                              <Badge variant="outline" className="text-xs">{sighting.location}</Badge>
                            </div>
                            <p className="text-sm mb-2">{sighting.description}</p>
                            <p className="text-xs text-gray-500">Reported by: {sighting.reportedBy}</p>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </>
                ) : (
                  // Reports List View
                  <>
                    <h2 className="text-xl font-bold text-purple-600 mb-4">Recent Safety Reports</h2>
                    
                    <div className="space-y-4 overflow-auto flex-grow">
                      {boogeymen.map(boogeyman => (
                        <Card 
                          key={boogeyman.id} 
                          className={`overflow-hidden cursor-pointer transition-all ${selectedBoogeyman === boogeyman.id ? 'ring-2 ring-purple-500' : ''}`}
                          onClick={() => handleBoogeymanSelect(boogeyman.id)}
                        >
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
                                    className="text-xs px-2 py-1 rounded-full font-medium"
                                    style={{
                                      backgroundColor: `${
                                        boogeyman.category === "Drink Spiking" ? "#f3e8ff" : 
                                        boogeyman.category === "Aggressive Behavior" ? "#fee2e2" :
                                        boogeyman.category === "Sexual Predator Behavior" ? "#fce7f3" :
                                        boogeyman.category === "Following" ? "#fef3c7" :
                                        boogeyman.category === "Inappropriate Photography" ? "#dbeafe" : "#f3f4f6"
                                      }`,
                                      color: `${
                                        boogeyman.category === "Drink Spiking" ? "#7e22ce" : 
                                        boogeyman.category === "Aggressive Behavior" ? "#b91c1c" :
                                        boogeyman.category === "Sexual Predator Behavior" ? "#be185d" :
                                        boogeyman.category === "Following" ? "#b45309" :
                                        boogeyman.category === "Inappropriate Photography" ? "#1d4ed8" : "#4b5563"
                                      }`
                                    }}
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
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleBoogeymanSelect(boogeyman.id);
                                      setShowSightings(true);
                                    }}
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
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BoogeymanSplit;