import { FC } from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const BoogeymanBasic: FC = () => {
  // Sample safety reports data
  const safetyReports = [
    {
      id: 1,
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      userName: "David Johnson",
      datePosted: "2025-05-22T01:15:34.856Z",
      location: "Central Park, Near Fountain",
      description: "A man in a dark hoodie was following people for about 15 minutes. When someone stopped, he would stop too. He left when approached by a group. Tall, slim build, approximately 30-40 years old.",
      upvotes: 24,
      downvotes: 2,
      commentCount: 12,
      verified: true,
      category: "Following"
    },
    {
      id: 2,
      image: "https://randomuser.me/api/portraits/men/44.jpg",
      userName: "Michael Rodriguez",
      datePosted: "2025-05-22T00:45:34.817Z",
      location: "Club Apex, Downtown",
      description: "I noticed a man dropping something into someone's drink when they weren't looking. I alerted the bartender and security immediately. The man was removed from the club. Be careful at Club Apex!",
      upvotes: 56,
      downvotes: 1,
      commentCount: 23,
      verified: true,
      category: "Drink Spiking"
    },
    {
      id: 3,
      image: "https://randomuser.me/api/portraits/men/67.jpg",
      userName: "Thomas Wilson",
      datePosted: "2025-05-22T01:30:34.778Z",
      location: "Subway Station 42nd Street",
      description: "A man was aggressively approaching people waiting for the train, getting too close and making inappropriate comments. He was wearing a gray business suit with a blue tie. Police were called but he left before they arrived.",
      upvotes: 37,
      downvotes: 4,
      commentCount: 15,
      verified: false,
      category: "Aggressive Behavior"
    },
    {
      id: 4,
      image: "https://randomuser.me/api/portraits/men/22.jpg",
      userName: "James Chen",
      datePosted: "2025-05-22T02:00:34.740Z",
      location: "Riverside Park, North Section",
      description: "A man in a dark van was slowly driving alongside the running path taking photos of joggers. White van, partial plate ABC-12**. Police have been notified and said they would increase patrols in the area.",
      upvotes: 42,
      downvotes: 1,
      commentCount: 18,
      verified: true,
      category: "Inappropriate Photography"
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
        <div className="flex flex-col md:flex-row gap-4">
          {/* Map Section - Left Side */}
          <div className="w-full md:w-1/2">
            <Card className="overflow-hidden h-full">
              <CardContent className="p-0 h-full flex flex-col">
                {/* Map Header */}
                <div className="bg-purple-600 text-white p-3 flex items-center justify-between">
                  <h3 className="font-semibold">Safety Map</h3>
                  <span className="text-xs">New York Area</span>
                </div>
                
                {/* Simple Map with Fixed Markers */}
                <div className="flex-grow bg-blue-50 relative">
                {/* Map background */}
                <div className="w-full h-full grid grid-cols-4 grid-rows-4">
                  {Array.from({ length: 16 }).map((_, i) => (
                    <div key={i} className={`${
                      i === 5 || i === 6 || i === 9 || i === 10 
                        ? 'bg-blue-200 border border-blue-300' 
                        : 'bg-blue-100 border border-blue-200'
                    }`}>
                      {i === 5 && <div className="h-full flex items-center justify-center text-blue-800 font-medium">Midtown</div>}
                      {i === 10 && <div className="h-full flex items-center justify-center text-blue-800 font-medium">Downtown</div>}
                    </div>
                  ))}
                </div>
                
                {/* Fixed Map Markers */}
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
        </div>
        
        {/* Safety Reports Section */}
        <div>
          <h2 className="text-2xl font-bold text-purple-600 mb-4">Recent Safety Reports</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {safetyReports.map(report => (
              <Card key={report.id} className="overflow-hidden">
                <CardContent className="p-4">
                  <div className="flex items-start">
                    <div className="mr-3 relative">
                      <img 
                        src={report.image} 
                        alt={report.userName}
                        className="h-12 w-12 rounded-full object-cover border-2 border-white"
                      />
                      <div className={`absolute -inset-2 rounded-full border-2 animate-pulse opacity-70 ${
                        report.category === "Drink Spiking" ? "border-purple-500" : 
                        report.category === "Aggressive Behavior" ? "border-red-500" :
                        report.category === "Sexual Predator Behavior" ? "border-pink-500" :
                        report.category === "Following" ? "border-amber-500" :
                        report.category === "Inappropriate Photography" ? "border-blue-500" : "border-gray-500"
                      }`}></div>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="font-semibold">{report.userName}</h3>
                        <span className="text-xs text-gray-500">{formatDate(report.datePosted)}</span>
                      </div>
                      
                      <div className="flex items-center mb-2">
                        <span 
                          className="text-xs px-2 py-1 rounded-full font-medium"
                          style={{
                            backgroundColor: `${
                              report.category === "Drink Spiking" ? "#f3e8ff" : 
                              report.category === "Aggressive Behavior" ? "#fee2e2" :
                              report.category === "Sexual Predator Behavior" ? "#fce7f3" :
                              report.category === "Following" ? "#fef3c7" :
                              report.category === "Inappropriate Photography" ? "#dbeafe" : "#f3f4f6"
                            }`,
                            color: `${
                              report.category === "Drink Spiking" ? "#7e22ce" : 
                              report.category === "Aggressive Behavior" ? "#b91c1c" :
                              report.category === "Sexual Predator Behavior" ? "#be185d" :
                              report.category === "Following" ? "#b45309" :
                              report.category === "Inappropriate Photography" ? "#1d4ed8" : "#4b5563"
                            }`
                          }}
                        >
                          {report.category}
                        </span>
                        <span className="text-xs text-gray-500 ml-2">{report.location}</span>
                      </div>
                      
                      <p className="text-sm text-gray-700 mb-3">{report.description}</p>
                      
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <div className="flex gap-3">
                          <button className="flex items-center gap-1 text-gray-500 hover:text-purple-600">
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 10v12"></path><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2h0a3.13 3.13 0 0 1 3 3.88Z"></path></svg>
                            <span>{report.upvotes}</span>
                          </button>
                          
                          <button className="flex items-center gap-1 text-gray-500 hover:text-red-600">
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 14V2"></path><path d="M15 18.12 14 14h5.83a2 2 0 0 0 1.92-2.56l-2.33-8A2 2 0 0 0 17.5 2H4a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2.76a2 2 0 0 1 1.79 1.11L12 22h0a3.13 3.13 0 0 0 3-3.88Z"></path></svg>
                            <span>{report.downvotes}</span>
                          </button>
                        </div>
                        
                        {report.verified && (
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
        </div>
      </div>
      
      {/* We'll use Tailwind's pulse animation instead */}
    </div>
  );
};

export default BoogeymanBasic;