import { FC, useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// Types
type ViewType = 'boogeyman' | 'goodguys' | 'all';

interface Comment {
  id: number;
  userId: number;
  userName: string;
  userImage: string;
  text: string;
  timestamp: string;
  likes: number;
  isModerator?: boolean;
  isStarred?: boolean;
  isDeleted?: boolean;
  flags?: number;
  replies?: Comment[];
}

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
  comments?: Comment[];
  likes?: number;
  liked?: boolean;
  upvoteHistory?: { date: string; count: number }[];
}

// Sample data
// NYC Police Stations data
const policeStations = [
  {
    id: 1,
    name: "1st Precinct",
    location: "16 Ericsson Pl, New York, NY",
    latitude: 40.7169,
    longitude: -74.0039,
    phone: "(212) 334-0611"
  },
  {
    id: 2,
    name: "5th Precinct",
    location: "19 Elizabeth St, New York, NY",
    latitude: 40.7155,
    longitude: -73.9964,
    phone: "(212) 334-0711"
  },
  {
    id: 3,
    name: "Midtown South Precinct",
    location: "357 W 35th St, New York, NY",
    latitude: 40.7536,
    longitude: -73.9935,
    phone: "(212) 239-9811"
  },
  {
    id: 4,
    name: "17th Precinct",
    location: "167 E 51st St, New York, NY",
    latitude: 40.7562,
    longitude: -73.9692,
    phone: "(212) 826-3211"
  },
  {
    id: 5,
    name: "19th Precinct",
    location: "153 E 67th St, New York, NY",
    latitude: 40.7658,
    longitude: -73.9607,
    phone: "(212) 452-0600"
  }
];

const boogeymanData: SafetyReport[] = [
  {
    id: 101,
    userId: 1,
    image: "https://i.pravatar.cc/150?img=1",
    userName: "Jessica Kim",
    datePosted: "2023-09-15T14:30:00Z",
    location: "Central Park, Manhattan",
    description: "Man in red jacket following women near Bethesda Fountain. Very suspicious behavior.",
    upvotes: 45,
    downvotes: 2,
    commentCount: 12,
    tags: ["suspicious", "following", "park"],
    verified: true,
    verifiedByAuthorities: false,
    category: "Suspicious Person",
    region: "Manhattan",
    isAnonymous: false,
    latitude: 40.7736,
    longitude: -73.9712,
    comments: [
      {
        id: 1,
        userId: 5,
        userName: "Olivia Martinez",
        userImage: "https://i.pravatar.cc/150?img=5",
        text: "I saw the same guy yesterday! Red jacket, about 6ft tall?",
        timestamp: "2023-09-15T15:45:00Z",
        likes: 8,
      },
      {
        id: 2,
        userId: 8,
        userName: "Taylor Wilson",
        userImage: "https://i.pravatar.cc/150?img=8",
        text: "I reported this to park security. They said they'd increase patrols in that area.",
        timestamp: "2023-09-15T16:30:00Z",
        likes: 12,
      },
    ],
    upvoteHistory: [
      { date: "Sep 15", count: 10 },
      { date: "Sep 16", count: 25 },
      { date: "Sep 17", count: 35 },
      { date: "Sep 18", count: 45 },
    ]
  },
  {
    id: 102,
    userId: 2,
    image: "https://i.pravatar.cc/150?img=2",
    userName: "Aisha Johnson",
    datePosted: "2023-09-14T18:45:00Z",
    location: "23rd St & 8th Ave, Chelsea",
    description: "Group of men catcalling women outside the subway station. Happens every evening around 6pm.",
    upvotes: 67,
    downvotes: 3,
    commentCount: 8,
    tags: ["harassment", "subway", "evening"],
    verified: true,
    verifiedByAuthorities: false,
    category: "Verbal Harassment",
    region: "Manhattan",
    isAnonymous: false,
    latitude: 40.7448,
    longitude: -73.9967,
    comments: [
      {
        id: 3,
        userId: 9,
        userName: "Emma Garcia",
        userImage: "https://i.pravatar.cc/150?img=9",
        text: "This happens to me all the time at this station. So frustrating!",
        timestamp: "2023-09-14T19:20:00Z",
        likes: 15,
      }
    ],
    upvoteHistory: [
      { date: "Sep 14", count: 15 },
      { date: "Sep 15", count: 30 },
      { date: "Sep 16", count: 45 },
      { date: "Sep 17", count: 60 },
      { date: "Sep 18", count: 67 },
    ]
  },
  {
    id: 103,
    userId: 3,
    image: "https://i.pravatar.cc/150?img=3",
    userName: "Sophia Chen",
    datePosted: "2023-09-13T08:15:00Z",
    location: "Bedford Ave & N 7th St, Williamsburg",
    description: "Man taking photos of women without consent outside coffee shops. Older guy with gray beard, wearing a black hat.",
    upvotes: 38,
    downvotes: 1,
    commentCount: 5,
    tags: ["photos", "consent", "stalking"],
    verified: true,
    verifiedByAuthorities: true,
    category: "Privacy Violation",
    region: "Brooklyn",
    isAnonymous: false,
    latitude: 40.7198,
    longitude: -73.9575,
    comments: [
      {
        id: 4,
        userId: 12,
        userName: "Zoe Wang",
        userImage: "https://i.pravatar.cc/150?img=12",
        text: "I confronted him yesterday and he got really defensive and walked away.",
        timestamp: "2023-09-13T10:30:00Z",
        likes: 22,
      }
    ],
    upvoteHistory: [
      { date: "Sep 13", count: 12 },
      { date: "Sep 14", count: 20 },
      { date: "Sep 15", count: 25 },
      { date: "Sep 16", count: 30 },
      { date: "Sep 17", count: 38 },
    ]
  },
  {
    id: 104,
    userId: 4,
    image: "https://i.pravatar.cc/150?img=4",
    userName: "Maya Thomas",
    datePosted: "2023-09-12T17:30:00Z",
    location: "Union Square, Manhattan",
    description: "Man banned from three local businesses for outrageous behavior - yelling at female employees and making inappropriate comments. Tall, middle-aged with buzzcut.",
    upvotes: 82,
    downvotes: 3,
    commentCount: 14,
    tags: ["banned", "harassment", "aggressive"],
    verified: true,
    verifiedByAuthorities: true,
    category: "Banned for Outrageous Behavior",
    region: "Manhattan",
    isAnonymous: false,
    latitude: 40.7359,
    longitude: -73.9911,
    comments: [
      {
        id: 5,
        userId: 15,
        userName: "Rebecca Foster",
        userImage: "https://i.pravatar.cc/150?img=15",
        text: "I work at one of those cafes and can confirm. Management has his photo posted in our break room as someone not allowed in the establishment.",
        timestamp: "2023-09-12T18:45:00Z",
        likes: 36,
      },
      {
        id: 6,
        userId: 22,
        userName: "Jacob Greene",
        userImage: "https://i.pravatar.cc/150?img=22",
        text: "He tried to come into our shop yesterday and security escorted him out. Very aggressive behavior.",
        timestamp: "2023-09-12T19:20:00Z",
        likes: 29,
        isModerator: true,
      }
    ],
    upvoteHistory: [
      { date: "Sep 12", count: 30 },
      { date: "Sep 13", count: 45 },
      { date: "Sep 14", count: 60 },
      { date: "Sep 15", count: 72 },
      { date: "Sep 16", count: 82 },
    ]
  },
  {
    id: 105,
    userId: 6,
    image: "https://i.pravatar.cc/150?img=6",
    userName: "Kira Williams",
    datePosted: "2023-09-11T12:20:00Z",
    location: "Williamsburg, Brooklyn",
    description: "Warning: Man sending unsolicited explicit photos to women in the area via AirDrop when in coffee shops and co-working spaces. Dark hair, glasses, usually wears gray hoodie.",
    upvotes: 128,
    downvotes: 2,
    commentCount: 18,
    tags: ["explicit", "photos", "airdrop"],
    verified: true,
    verifiedByAuthorities: false,
    category: "Sends Unsolicited Explicit Photos",
    region: "Brooklyn",
    isAnonymous: false,
    latitude: 40.7178,
    longitude: -73.9573,
    comments: [
      {
        id: 7,
        userId: 18,
        userName: "Hannah Lee",
        userImage: "https://i.pravatar.cc/150?img=18",
        text: "This happened to me at Devoción last week! I reported it to the staff but they couldn't figure out who it was.",
        timestamp: "2023-09-11T14:10:00Z",
        likes: 42,
      },
      {
        id: 8,
        userId: 25,
        userName: "Samantha Rodriguez",
        userImage: "https://i.pravatar.cc/150?img=25",
        text: "PSA: Remember to set your AirDrop to 'Contacts Only' when in public places!",
        timestamp: "2023-09-11T15:30:00Z",
        likes: 65,
        isStarred: true,
      },
      {
        id: 9,
        userId: 19,
        userName: "Officer Jenkins",
        userImage: "https://i.pravatar.cc/150?img=19",
        text: "If this happens to you, please report it immediately. This is a criminal offense and we are actively investigating these incidents.",
        timestamp: "2023-09-11T16:45:00Z",
        likes: 89,
        isModerator: true,
        isStarred: true,
      }
    ],
    upvoteHistory: [
      { date: "Sep 11", count: 45 },
      { date: "Sep 12", count: 78 },
      { date: "Sep 13", count: 95 },
      { date: "Sep 14", count: 110 },
      { date: "Sep 15", count: 128 },
    ]
  },
  {
    id: 106,
    userId: 7,
    image: "https://i.pravatar.cc/150?img=7",
    userName: "Layla Johnson",
    datePosted: "2023-09-10T08:45:00Z",
    location: "East Village, Manhattan",
    description: "Aggressive man with history of violence in the area. Has threatened multiple women and was previously arrested for assault. Tall with blonde hair, often wearing black leather jacket. STAY AWAY!",
    upvotes: 156,
    downvotes: 0,
    commentCount: 23,
    tags: ["violent", "aggressive", "arrested", "assault"],
    verified: true,
    verifiedByAuthorities: true,
    category: "Proven Violence Tendencies",
    region: "Manhattan",
    isAnonymous: false,
    latitude: 40.7264,
    longitude: -73.9818,
    comments: [
      {
        id: 10,
        userId: 21,
        userName: "Detective Miller",
        userImage: "https://i.pravatar.cc/150?img=21",
        text: "This individual has a record of violent offenses and is currently under investigation. If you see him, do not approach and call 911 immediately.",
        timestamp: "2023-09-10T10:15:00Z",
        likes: 98,
        isModerator: true,
        isStarred: true,
      },
      {
        id: 11,
        userId: 28,
        userName: "Sarah Thompson",
        userImage: "https://i.pravatar.cc/150?img=28",
        text: "He threatened me last week near Tompkins Square Park. When I ignored him, he followed me for two blocks shouting. Terrifying experience.",
        timestamp: "2023-09-10T12:30:00Z",
        likes: 45,
      },
      {
        id: 12,
        userId: 32,
        userName: "Community Watch",
        userImage: "https://i.pravatar.cc/150?img=32",
        text: "We've increased patrols in this area due to multiple reports. Please use the EYES ON feature and walk with others when possible.",
        timestamp: "2023-09-10T14:20:00Z",
        likes: 67,
        isModerator: true,
      }
    ],
    upvoteHistory: [
      { date: "Sep 10", count: 58 },
      { date: "Sep 11", count: 89 },
      { date: "Sep 12", count: 115 },
      { date: "Sep 13", count: 138 },
      { date: "Sep 14", count: 156 },
    ]
  }
];

const goodGuysData: SafetyReport[] = [
  {
    id: 201,
    userId: 4,
    image: "https://i.pravatar.cc/150?img=11",
    userName: "Michael Rodriguez",
    datePosted: "2023-09-15T12:15:00Z",
    location: "Times Square, Manhattan",
    description: "Security guard helped me when a group of men were following me. He walked me to the subway and made sure I was safe.",
    upvotes: 89,
    downvotes: 0,
    commentCount: 7,
    tags: ["helpful", "security", "escort"],
    verified: true,
    verifiedByAuthorities: false,
    category: "Helpful Security",
    region: "Manhattan",
    isAnonymous: false,
    latitude: 40.7580,
    longitude: -73.9855,
    comments: [
      {
        id: 5,
        userId: 7,
        userName: "Leila Patel",
        userImage: "https://i.pravatar.cc/150?img=7",
        text: "The security team there is always so responsive. They helped me find my lost phone last week!",
        timestamp: "2023-09-15T13:20:00Z",
        likes: 18,
      }
    ],
    upvoteHistory: [
      { date: "Sep 15", count: 25 },
      { date: "Sep 16", count: 45 },
      { date: "Sep 17", count: 70 },
      { date: "Sep 18", count: 89 },
    ]
  },
  {
    id: 202,
    userId: 5,
    image: "https://i.pravatar.cc/150?img=14",
    userName: "David Thompson",
    datePosted: "2023-09-14T19:30:00Z",
    location: "Atlantic Terminal, Brooklyn",
    description: "Subway worker noticed someone bothering me on the platform and intervened. He stayed with me until my train arrived.",
    upvotes: 124,
    downvotes: 1,
    commentCount: 15,
    tags: ["subway", "intervention", "mta"],
    verified: true,
    verifiedByAuthorities: true,
    category: "Public Transit Hero",
    region: "Brooklyn",
    isAnonymous: false,
    latitude: 40.6845,
    longitude: -73.9799,
    comments: [
      {
        id: 6,
        userId: 6,
        userName: "Rachel Brown",
        userImage: "https://i.pravatar.cc/150?img=6",
        text: "That's James! He's always looking out for people. MTA needs more employees like him.",
        timestamp: "2023-09-14T20:15:00Z",
        likes: 35,
      }
    ],
    upvoteHistory: [
      { date: "Sep 14", count: 30 },
      { date: "Sep 15", count: 65 },
      { date: "Sep 16", count: 90 },
      { date: "Sep 17", count: 110 },
      { date: "Sep 18", count: 124 },
    ]
  },
  {
    id: 203,
    userId: 6,
    image: "https://i.pravatar.cc/150?img=15",
    userName: "Alex Winters",
    datePosted: "2023-09-13T21:45:00Z",
    location: "Washington Square Park, Manhattan",
    description: "Group of students walked me home after I felt uncomfortable with someone following me after a late class. NYU students are amazing!",
    upvotes: 76,
    downvotes: 0,
    commentCount: 9,
    tags: ["students", "walking", "nyu"],
    verified: true,
    verifiedByAuthorities: false,
    category: "Community Support",
    region: "Manhattan",
    isAnonymous: false,
    latitude: 40.7308,
    longitude: -73.9973,
    comments: [
      {
        id: 7,
        userId: 10,
        userName: "Nina Rodriguez",
        userImage: "https://i.pravatar.cc/150?img=10",
        text: "NYU has a great volunteer walk home program! You can request it through their safety app.",
        timestamp: "2023-09-13T22:30:00Z",
        likes: 28,
      }
    ],
    upvoteHistory: [
      { date: "Sep 13", count: 15 },
      { date: "Sep 14", count: 35 },
      { date: "Sep 15", count: 50 },
      { date: "Sep 16", count: 60 },
      { date: "Sep 17", count: 76 },
    ]
  }
];

// Utility functions
const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric'
  }).format(date);
};

const SafetyReports: FC = () => {
  const { toast } = useToast();
  const [viewType, setViewType] = useState<ViewType>('boogeyman');
  const [showComments, setShowComments] = useState<number | null>(null);
  const [newComment, setNewComment] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Direct handlers for view switching
  const switchToBoogeyman = () => {
    console.log("Switching to Boogeyman view");
    setViewType('boogeyman');
    setShowComments(null);
    setNewComment('');
    
    toast({
      title: 'Viewing Boogeyman Reports',
      description: 'Showing safety warning reports',
    });
  };
  
  const switchToGoodGuys = () => {
    console.log("Switching to Good Guys view");
    setViewType('goodguys');
    setShowComments(null);
    setNewComment('');
    
    toast({
      title: 'Viewing Good Guys Reports',
      description: 'Showing positive community experiences',
    });
  };
  
  const switchToAllReports = () => {
    console.log("Switching to All Reports view");
    setViewType('all');
    setShowComments(null);
    setNewComment('');
    
    toast({
      title: 'Viewing All Reports',
      description: 'Showing both safety warnings and positive experiences',
    });
  };

  // Toggle comments visibility
  const toggleComments = (reportId: number) => {
    if (showComments === reportId) {
      setShowComments(null);
    } else {
      setShowComments(reportId);
    }
  };

  // Handle comment submission
  const handleSubmitComment = (reportId: number) => {
    if (!newComment.trim()) return;
    
    toast({
      title: 'Comment Posted',
      description: 'Your comment has been added to the report',
    });
    
    setNewComment('');
  };

  // Handle upvote/downvote
  const handleVote = (reportId: number, isUpvote: boolean) => {
    toast({
      title: isUpvote ? 'Upvoted' : 'Downvoted',
      description: `You have ${isUpvote ? 'upvoted' : 'downvoted'} this safety report`,
    });
  };

  // Map reference for updating markers
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef({
    boogeyman: [],
    goodguys: [],
    police: []
  });

  // Initialize and update map based on view type
  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Function to initialize the map
    const initializeMap = () => {
      const mapContainer = mapContainerRef.current;
      if (!mapContainer) return;

      console.log("Initializing map with view type:", viewType);

      // Create a simple map representation
      const mapElement = document.createElement('div');
      mapElement.className = 'relative w-full h-full overflow-hidden rounded-lg';
      mapElement.style.backgroundColor = '#e5e7eb';
      mapContainer.innerHTML = '';
      mapContainer.appendChild(mapElement);
      mapRef.current = mapElement;

      // Create the map image (NYC map background)
      const mapImage = document.createElement('div');
      mapImage.className = 'absolute inset-0 bg-cover bg-center';
      mapImage.style.backgroundImage = "url('https://maps.googleapis.com/maps/api/staticmap?center=40.7128,-74.0060&zoom=12&size=600x400&key=demo&style=feature:water%7Celement:geometry%7Ccolor:0xb1d1e4&style=feature:landscape%7Celement:geometry%7Ccolor:0xdadbd3&style=feature:road%7Celement:geometry%7Ccolor:0xffffff&style=feature:road%7Celement:labels%7Cvisibility:off&style=feature:poi%7Cvisibility:off')";
      mapElement.appendChild(mapImage);

      // Add markers based on the current view type
      updateMapMarkers();
    };

    // Function to update map markers based on view type
    const updateMapMarkers = () => {
      if (!mapRef.current) return;

      // Clear existing markers
      const existingMarkers = mapRef.current.querySelectorAll('.map-marker');
      existingMarkers.forEach(marker => marker.remove());
      
      // Function to add a marker to the map
      const addMarker = (report, type) => {
        if (!report.latitude || !report.longitude) return;
        
        // Calculate position based on latitude/longitude
        // This is a simplified calculation for demo purposes
        const lat = report.latitude;
        const lng = report.longitude;
        
        // Convert lat/lng to relative position on the map
        // NYC bounds approximation
        const northBound = 40.85;  // Upper Manhattan
        const southBound = 40.55;  // Lower Staten Island
        const westBound = -74.1;   // Western Jersey City
        const eastBound = -73.7;   // Eastern Queens
        
        const mapWidth = mapRef.current.offsetWidth;
        const mapHeight = mapRef.current.offsetHeight;
        
        const x = ((lng - westBound) / (eastBound - westBound)) * mapWidth;
        const y = ((northBound - lat) / (northBound - southBound)) * mapHeight;
        
        // Create marker element
        const marker = document.createElement('div');
        marker.className = `map-marker absolute transform -translate-x-1/2 -translate-y-1/2 z-10 ${
          type === 'boogeyman' ? 'boogeyman-marker' : 'goodguy-marker'
        }`;
        marker.style.left = `${x}px`;
        marker.style.top = `${y}px`;

        // Marker appearance based on type
        if (type === 'boogeyman') {
          marker.innerHTML = `
            <div class="h-6 w-6 flex items-center justify-center rounded-full bg-red-500 text-white border-2 border-white shadow-md ${
              viewType === 'boogeyman' || viewType === 'all' ? 'animate-pulse' : 'opacity-40'
            }">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <div class="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full mt-1">
              <div class="text-xs font-semibold bg-white px-1 rounded shadow-sm whitespace-nowrap">${report.category}</div>
            </div>
          `;
        } else {
          marker.innerHTML = `
            <div class="h-6 w-6 flex items-center justify-center rounded-full bg-green-500 text-white border-2 border-white shadow-md ${
              viewType === 'goodguys' || viewType === 'all' ? 'animate-pulse' : 'opacity-40'
            }">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </div>
            <div class="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full mt-1">
              <div class="text-xs font-semibold bg-white px-1 rounded shadow-sm whitespace-nowrap">${report.category}</div>
            </div>
          `;
        }

        // Add tooltip behavior
        marker.title = `${report.userName}: ${report.description}`;
        
        // Add click behavior
        marker.addEventListener('click', () => {
          toast({
            title: report.userName,
            description: report.description,
          });
        });
        
        // Add marker to map
        mapRef.current.appendChild(marker);
        
        // Store marker reference
        if (type === 'boogeyman') {
          markersRef.current.boogeyman.push(marker);
        } else {
          markersRef.current.goodguys.push(marker);
        }
      };

      // Add markers based on the current view type
      if (viewType === 'boogeyman' || viewType === 'all') {
        boogeymanData.forEach(report => addMarker(report, 'boogeyman'));
      }
      
      if (viewType === 'goodguys' || viewType === 'all') {
        goodGuysData.forEach(report => addMarker(report, 'goodguy'));
      }
      
      // Always add police station markers
      policeStations.forEach(station => {
        const marker = document.createElement('div');
        marker.className = 'map-marker police-marker absolute';
        
        // Position marker
        const x = ((station.longitude + 74.0060) * 600) / 0.1;
        const y = ((40.7128 - station.latitude) * 400) / 0.1;
        marker.style.left = `${x}px`;
        marker.style.top = `${y}px`;
        
        // Add marker content
        marker.innerHTML = `
          <div class="w-7 h-7 bg-blue-700 rounded-full flex items-center justify-center shadow-lg border-2 border-white relative z-10">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
            <div class="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full mt-1">
              <div class="text-xs font-semibold bg-white px-1 rounded shadow-sm whitespace-nowrap">${station.name}</div>
            </div>
          </div>
        `;
        
        // Add tooltip behavior
        marker.title = `${station.name}: ${station.phone}`;
        
        // Add click behavior
        marker.addEventListener('click', () => {
          toast({
            title: `${station.name} - Police Station`,
            description: `${station.location} | ${station.phone}`,
            variant: "default",
          });
        });
        
        // Add marker to map
        mapRef.current.appendChild(marker);
        
        // Store marker reference
        markersRef.current.police.push(marker);
      });
    };

    // Initialize map
    initializeMap();

    // Update when view type changes
    return () => {
      // Cleanup markers when component unmounts
      markersRef.current = { boogeyman: [], goodguys: [], police: [] };
    };
  }, [viewType, boogeymanData, goodGuysData, toast]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Safety Reports</h1>
        <p className="text-gray-600 mb-4">
          Browse community safety reports and positive experiences
        </p>
        
        {/* View toggle buttons */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg">
          <div>
            <span className="text-sm font-medium text-gray-700 mr-3">
              Viewing:
            </span>
          </div>
          <div className="flex space-x-2">
            {/* Three separate buttons for clear state selection */}
            <Button 
              variant={viewType === 'boogeyman' ? "default" : "outline"}
              size="sm"
              className="flex items-center gap-1"
              onClick={switchToBoogeyman}
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="18" 
                height="18" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke={viewType === 'boogeyman' ? "white" : "red"} 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              <span>Boogeyman</span>
            </Button>
            
            <Button 
              variant={viewType === 'goodguys' ? "default" : "outline"}
              size="sm"
              className="flex items-center gap-1"
              onClick={switchToGoodGuys}
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="18" 
                height="18" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke={viewType === 'goodguys' ? "white" : "green"} 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
              <span>Good Guys</span>
            </Button>
            
            <Button 
              variant={viewType === 'all' ? "default" : "outline"}
              size="sm"
              className="flex items-center gap-1"
              onClick={switchToAllReports}
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="18" 
                height="18" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke={viewType === 'all' ? "white" : "purple"} 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
              <span>All Reports</span>
            </Button>
          </div>
        </div>

        {/* Map and Reports Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Map Section */}
          <div className="lg:col-span-2">
            <Card className="h-[400px] overflow-hidden">
              <CardContent className="p-4 h-full">
                <div className="flex justify-between items-center mb-4">
                  <h2 className={`text-xl font-bold ${
                    viewType === 'goodguys' ? 'text-green-600' : 
                    viewType === 'boogeyman' ? 'text-red-600' : 
                    'text-purple-600'
                  }`}>
                    {viewType === 'goodguys' ? 'Good Guys Map' : 
                     viewType === 'boogeyman' ? 'Safety Alerts Map' : 
                     'Community Safety Map'}
                  </h2>
                  <Badge variant="outline">New York City</Badge>
                </div>
                
                {/* Map Container */}
                <div 
                  ref={mapContainerRef} 
                  className="w-full h-[320px] bg-gray-100 rounded-lg overflow-hidden"
                ></div>
              </CardContent>
            </Card>
          </div>
          
          {/* Sidebar Report List */}
          <div className="lg:col-span-1">
            <Card className="h-[400px] overflow-auto">
              <CardContent className="p-4">
                <h3 className={`text-lg font-bold mb-4 ${
                  viewType === 'goodguys' ? 'text-green-600' : 
                  viewType === 'boogeyman' ? 'text-red-600' : 
                  'text-purple-600'
                }`}>
                  {viewType === 'goodguys' ? 'Recent Good Guy Reports' : 
                   viewType === 'boogeyman' ? 'Recent Safety Alerts' : 
                   'Recent Community Reports'}
                </h3>
                
                <div className="space-y-4">
                  {viewType === 'boogeyman' && boogeymanData.slice(0, 2).map(report => (
                    <div key={`sidebar-boogeyman-${report.id}`} className="p-3 rounded-lg border-l-4 border-l-red-500 bg-white shadow-sm">
                      <div className="flex items-start gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={report.image} alt={report.userName} />
                          <AvatarFallback>{report.userName.substring(0, 2).toUpperCase()}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex justify-between">
                            <span className="text-sm font-semibold">{report.userName}</span>
                            <span className="text-xs text-gray-500">{formatDate(report.datePosted).split(',')[0]}</span>
                          </div>
                          <p className="text-xs text-gray-500 mb-1">{report.location}</p>
                          <p className="text-sm line-clamp-2">{report.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {viewType === 'goodguys' && goodGuysData.slice(0, 2).map(report => (
                    <div key={`sidebar-goodguy-${report.id}`} className="p-3 rounded-lg border-l-4 border-l-green-500 bg-white shadow-sm">
                      <div className="flex items-start gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={report.image} alt={report.userName} />
                          <AvatarFallback>{report.userName.substring(0, 2).toUpperCase()}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex justify-between">
                            <span className="text-sm font-semibold">{report.userName}</span>
                            <span className="text-xs text-gray-500">{formatDate(report.datePosted).split(',')[0]}</span>
                          </div>
                          <p className="text-xs text-gray-500 mb-1">{report.location}</p>
                          <p className="text-sm line-clamp-2">{report.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {viewType === 'all' && (
                    <>
                      {goodGuysData.slice(0, 1).map(report => (
                        <div key={`sidebar-goodguy-all-${report.id}`} className="p-3 rounded-lg border-l-4 border-l-green-500 bg-white shadow-sm">
                          <div className="flex items-start gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={report.image} alt={report.userName} />
                              <AvatarFallback>{report.userName.substring(0, 2).toUpperCase()}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <div className="flex justify-between">
                                <span className="text-sm font-semibold">{report.userName}</span>
                                <span className="text-xs text-gray-500">{formatDate(report.datePosted).split(',')[0]}</span>
                              </div>
                              <p className="text-xs text-gray-500 mb-1">{report.location}</p>
                              <p className="text-sm line-clamp-2">{report.description}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                      
                      {boogeymanData.slice(0, 1).map(report => (
                        <div key={`sidebar-boogeyman-all-${report.id}`} className="p-3 rounded-lg border-l-4 border-l-red-500 bg-white shadow-sm">
                          <div className="flex items-start gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={report.image} alt={report.userName} />
                              <AvatarFallback>{report.userName.substring(0, 2).toUpperCase()}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <div className="flex justify-between">
                                <span className="text-sm font-semibold">{report.userName}</span>
                                <span className="text-xs text-gray-500">{formatDate(report.datePosted).split(',')[0]}</span>
                              </div>
                              <p className="text-xs text-gray-500 mb-1">{report.location}</p>
                              <p className="text-sm line-clamp-2">{report.description}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Safety Reports List */}
        <div className="space-y-6">
          <Card className="overflow-auto max-h-[800px]">
            <CardContent className="p-4">
              <div className="flex justify-between items-center mb-4">
                <h2 className={`text-2xl font-bold ${
                  viewType === 'goodguys' ? 'text-green-600' : 
                  viewType === 'boogeyman' ? 'text-red-600' : 
                  'text-purple-600'
                }`}>
                  {viewType === 'goodguys' ? 'Good Guys Reports' : 
                   viewType === 'boogeyman' ? 'Boogeyman Reports' : 
                   'All Safety Reports'}
                </h2>
                <Badge className={`${
                  viewType === 'goodguys' ? 'bg-green-100 text-green-600 hover:bg-green-200' : 
                  viewType === 'boogeyman' ? 'bg-red-100 text-red-600 hover:bg-red-200' : 
                  'bg-purple-100 text-purple-600 hover:bg-purple-200'
                }`}>
                  New York Area
                </Badge>
              </div>
              
              {isLoading ? (
                <div className="py-12 flex items-center justify-center">
                  <div className="animate-spin h-8 w-8 border-4 border-purple-500 border-t-transparent rounded-full"></div>
                </div>
              ) : viewType === 'all' ? (
                <div className="space-y-6">
                  {/* Good Guys section header */}
                  <div className="border-b pb-2">
                    <h3 className="text-lg font-medium text-green-700">Good Guys Reports</h3>
                  </div>
                  
                  {/* Good Guys Reports */}
                  <div className="space-y-4">
                    {goodGuysData.map((report) => (
                      <div key={`goodguy-${report.id}`} className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md border-l-4 border-l-green-500">
                        <div className="p-4">
                          <div className="flex items-start gap-3">
                            <Avatar className="h-10 w-10">
                              <AvatarImage src={report.image} alt={report.userName} />
                              <AvatarFallback>{report.userName.substring(0, 2).toUpperCase()}</AvatarFallback>
                            </Avatar>
                            
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <h3 className="font-semibold">{report.userName}</h3>
                                <span className="text-xs text-gray-500">{formatDate(report.datePosted)}</span>
                              </div>
                              
                              <div className="flex items-center mt-1 mb-2">
                                <Badge variant="outline" className="mr-2 bg-green-50 text-green-700 border-green-200">
                                  {report.category}
                                </Badge>
                                <span className="text-xs text-gray-500">{report.location}</span>
                              </div>
                              
                              <p className="text-sm mb-3">{report.description}</p>
                              
                              <div className="mt-3">
                                <div className="h-[100px] w-full">
                                  <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart
                                      data={report.upvoteHistory}
                                      margin={{ top: 5, right: 5, left: 0, bottom: 5 }}
                                    >
                                      <CartesianGrid strokeDasharray="3 3" />
                                      <XAxis dataKey="date" tick={{ fontSize: 10 }} />
                                      <YAxis tick={{ fontSize: 10 }} />
                                      <Tooltip />
                                      <Area type="monotone" dataKey="count" stroke="#16a34a" fill="#dcfce7" />
                                    </AreaChart>
                                  </ResponsiveContainer>
                                </div>
                              </div>
                              
                              <div className="flex items-center justify-between mt-4">
                                <div className="flex space-x-4">
                                  <button 
                                    className="flex items-center space-x-1 text-green-600"
                                    onClick={() => handleVote(report.id, true)}
                                  >
                                    <svg 
                                      xmlns="http://www.w3.org/2000/svg" 
                                      width="16" 
                                      height="16" 
                                      viewBox="0 0 24 24" 
                                      fill="none" 
                                      stroke="currentColor" 
                                      strokeWidth="2" 
                                      strokeLinecap="round" 
                                      strokeLinejoin="round"
                                    >
                                      <path d="m19 14-7-7-7 7" />
                                    </svg>
                                    <span>{report.upvotes}</span>
                                  </button>
                                  
                                  <button 
                                    className="flex items-center space-x-1 text-red-600"
                                    onClick={() => handleVote(report.id, false)}
                                  >
                                    <svg 
                                      xmlns="http://www.w3.org/2000/svg" 
                                      width="16" 
                                      height="16" 
                                      viewBox="0 0 24 24" 
                                      fill="none" 
                                      stroke="currentColor" 
                                      strokeWidth="2" 
                                      strokeLinecap="round" 
                                      strokeLinejoin="round"
                                    >
                                      <path d="m5 10 7 7 7-7" />
                                    </svg>
                                    <span>{report.downvotes}</span>
                                  </button>
                                </div>
                                
                                <button 
                                  className="flex items-center space-x-1 text-gray-600"
                                  onClick={() => toggleComments(report.id)}
                                >
                                  <svg 
                                    xmlns="http://www.w3.org/2000/svg" 
                                    width="16" 
                                    height="16" 
                                    viewBox="0 0 24 24" 
                                    fill="none" 
                                    stroke="currentColor" 
                                    strokeWidth="2" 
                                    strokeLinecap="round" 
                                    strokeLinejoin="round"
                                  >
                                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                                  </svg>
                                  <span>{report.commentCount}</span>
                                </button>
                              </div>
                              
                              {showComments === report.id && report.comments && (
                                <div className="mt-4 space-y-3">
                                  <div className="pt-3 border-t">
                                    {report.comments.map((comment) => (
                                      <div key={comment.id} className="mb-3 bg-gray-50 p-3 rounded-md">
                                        <div className="flex items-start gap-2">
                                          <Avatar className="h-7 w-7">
                                            <AvatarImage src={comment.userImage} alt={comment.userName} />
                                            <AvatarFallback>{comment.userName.substring(0, 2).toUpperCase()}</AvatarFallback>
                                          </Avatar>
                                          <div>
                                            <div className="flex items-center">
                                              <span className="text-sm font-medium">{comment.userName}</span>
                                              <span className="text-xs text-gray-500 ml-2">{formatDate(comment.timestamp)}</span>
                                            </div>
                                            <p className="text-sm mt-1">{comment.text}</p>
                                          </div>
                                        </div>
                                      </div>
                                    ))}
                                    
                                    <div className="mt-3">
                                      <Textarea
                                        placeholder="Add a comment..."
                                        value={newComment}
                                        onChange={(e) => setNewComment(e.target.value)}
                                        className="min-h-[80px]"
                                      />
                                      <Button 
                                        size="sm" 
                                        className="mt-2"
                                        onClick={() => handleSubmitComment(report.id)}
                                      >
                                        Post Comment
                                      </Button>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Boogeyman section header */}
                  <div className="border-b pb-2 pt-4">
                    <h3 className="text-lg font-medium text-red-700">Boogeyman Reports</h3>
                  </div>
                  
                  {/* Boogeyman Reports */}
                  <div className="space-y-4">
                    {boogeymanData.map((report) => (
                      <div key={`boogeyman-${report.id}`} className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md border-l-4 border-l-red-500">
                        <div className="p-4">
                          <div className="flex items-start gap-3">
                            <Avatar className="h-10 w-10">
                              <AvatarImage src={report.image} alt={report.userName} />
                              <AvatarFallback>{report.userName.substring(0, 2).toUpperCase()}</AvatarFallback>
                            </Avatar>
                            
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <h3 className="font-semibold">{report.userName}</h3>
                                <span className="text-xs text-gray-500">{formatDate(report.datePosted)}</span>
                              </div>
                              
                              <div className="flex items-center mt-1 mb-2">
                                <Badge variant="outline" className="mr-2 bg-red-50 text-red-700 border-red-200">
                                  {report.category}
                                </Badge>
                                <span className="text-xs text-gray-500">{report.location}</span>
                              </div>
                              
                              <p className="text-sm mb-3">{report.description}</p>
                              
                              <div className="mt-3">
                                <div className="h-[100px] w-full">
                                  <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart
                                      data={report.upvoteHistory}
                                      margin={{ top: 5, right: 5, left: 0, bottom: 5 }}
                                    >
                                      <CartesianGrid strokeDasharray="3 3" />
                                      <XAxis dataKey="date" tick={{ fontSize: 10 }} />
                                      <YAxis tick={{ fontSize: 10 }} />
                                      <Tooltip />
                                      <Area type="monotone" dataKey="count" stroke="#dc2626" fill="#fee2e2" />
                                    </AreaChart>
                                  </ResponsiveContainer>
                                </div>
                              </div>
                              
                              <div className="flex items-center justify-between mt-4">
                                <div className="flex space-x-4">
                                  <button 
                                    className="flex items-center space-x-1 text-green-600"
                                    onClick={() => handleVote(report.id, true)}
                                  >
                                    <svg 
                                      xmlns="http://www.w3.org/2000/svg" 
                                      width="16" 
                                      height="16" 
                                      viewBox="0 0 24 24" 
                                      fill="none" 
                                      stroke="currentColor" 
                                      strokeWidth="2" 
                                      strokeLinecap="round" 
                                      strokeLinejoin="round"
                                    >
                                      <path d="m19 14-7-7-7 7" />
                                    </svg>
                                    <span>{report.upvotes}</span>
                                  </button>
                                  
                                  <button 
                                    className="flex items-center space-x-1 text-red-600"
                                    onClick={() => handleVote(report.id, false)}
                                  >
                                    <svg 
                                      xmlns="http://www.w3.org/2000/svg" 
                                      width="16" 
                                      height="16" 
                                      viewBox="0 0 24 24" 
                                      fill="none" 
                                      stroke="currentColor" 
                                      strokeWidth="2" 
                                      strokeLinecap="round" 
                                      strokeLinejoin="round"
                                    >
                                      <path d="m5 10 7 7 7-7" />
                                    </svg>
                                    <span>{report.downvotes}</span>
                                  </button>
                                </div>
                                
                                <button 
                                  className="flex items-center space-x-1 text-gray-600"
                                  onClick={() => toggleComments(report.id)}
                                >
                                  <svg 
                                    xmlns="http://www.w3.org/2000/svg" 
                                    width="16" 
                                    height="16" 
                                    viewBox="0 0 24 24" 
                                    fill="none" 
                                    stroke="currentColor" 
                                    strokeWidth="2" 
                                    strokeLinecap="round" 
                                    strokeLinejoin="round"
                                  >
                                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                                  </svg>
                                  <span>{report.commentCount}</span>
                                </button>
                              </div>
                              
                              {showComments === report.id && report.comments && (
                                <div className="mt-4 space-y-3">
                                  <div className="pt-3 border-t">
                                    {report.comments.map((comment) => (
                                      <div key={comment.id} className="mb-3 bg-gray-50 p-3 rounded-md">
                                        <div className="flex items-start gap-2">
                                          <Avatar className="h-7 w-7">
                                            <AvatarImage src={comment.userImage} alt={comment.userName} />
                                            <AvatarFallback>{comment.userName.substring(0, 2).toUpperCase()}</AvatarFallback>
                                          </Avatar>
                                          <div>
                                            <div className="flex items-center">
                                              <span className="text-sm font-medium">{comment.userName}</span>
                                              <span className="text-xs text-gray-500 ml-2">{formatDate(comment.timestamp)}</span>
                                            </div>
                                            <p className="text-sm mt-1">{comment.text}</p>
                                          </div>
                                        </div>
                                      </div>
                                    ))}
                                    
                                    <div className="mt-3">
                                      <Textarea
                                        placeholder="Add a comment..."
                                        value={newComment}
                                        onChange={(e) => setNewComment(e.target.value)}
                                        className="min-h-[80px]"
                                      />
                                      <Button 
                                        size="sm" 
                                        className="mt-2"
                                        onClick={() => handleSubmitComment(report.id)}
                                      >
                                        Post Comment
                                      </Button>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : viewType === 'goodguys' ? (
                <div className="space-y-4">
                  {goodGuysData.map((report) => (
                    <div key={`goodguy-${report.id}`} className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md border-l-4 border-l-green-500">
                      <div className="p-4">
                        <div className="flex items-start gap-3">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={report.image} alt={report.userName} />
                            <AvatarFallback>{report.userName.substring(0, 2).toUpperCase()}</AvatarFallback>
                          </Avatar>
                          
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <h3 className="font-semibold">{report.userName}</h3>
                              <span className="text-xs text-gray-500">{formatDate(report.datePosted)}</span>
                            </div>
                            
                            <div className="flex items-center mt-1 mb-2">
                              <Badge variant="outline" className="mr-2 bg-green-50 text-green-700 border-green-200">
                                {report.category}
                              </Badge>
                              <span className="text-xs text-gray-500">{report.location}</span>
                            </div>
                            
                            <p className="text-sm mb-3">{report.description}</p>
                            
                            <div className="mt-3">
                              <div className="h-[100px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                  <AreaChart
                                    data={report.upvoteHistory}
                                    margin={{ top: 5, right: 5, left: 0, bottom: 5 }}
                                  >
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="date" tick={{ fontSize: 10 }} />
                                    <YAxis tick={{ fontSize: 10 }} />
                                    <Tooltip />
                                    <Area type="monotone" dataKey="count" stroke="#16a34a" fill="#dcfce7" />
                                  </AreaChart>
                                </ResponsiveContainer>
                              </div>
                            </div>
                            
                            <div className="flex items-center justify-between mt-4">
                              <div className="flex space-x-4">
                                <button 
                                  className="flex items-center space-x-1 text-green-600"
                                  onClick={() => handleVote(report.id, true)}
                                >
                                  <svg 
                                    xmlns="http://www.w3.org/2000/svg" 
                                    width="16" 
                                    height="16" 
                                    viewBox="0 0 24 24" 
                                    fill="none" 
                                    stroke="currentColor" 
                                    strokeWidth="2" 
                                    strokeLinecap="round" 
                                    strokeLinejoin="round"
                                  >
                                    <path d="m19 14-7-7-7 7" />
                                  </svg>
                                  <span>{report.upvotes}</span>
                                </button>
                                
                                <button 
                                  className="flex items-center space-x-1 text-red-600"
                                  onClick={() => handleVote(report.id, false)}
                                >
                                  <svg 
                                    xmlns="http://www.w3.org/2000/svg" 
                                    width="16" 
                                    height="16" 
                                    viewBox="0 0 24 24" 
                                    fill="none" 
                                    stroke="currentColor" 
                                    strokeWidth="2" 
                                    strokeLinecap="round" 
                                    strokeLinejoin="round"
                                  >
                                    <path d="m5 10 7 7 7-7" />
                                  </svg>
                                  <span>{report.downvotes}</span>
                                </button>
                              </div>
                              
                              <button 
                                className="flex items-center space-x-1 text-gray-600"
                                onClick={() => toggleComments(report.id)}
                              >
                                <svg 
                                  xmlns="http://www.w3.org/2000/svg" 
                                  width="16" 
                                  height="16" 
                                  viewBox="0 0 24 24" 
                                  fill="none" 
                                  stroke="currentColor" 
                                  strokeWidth="2" 
                                  strokeLinecap="round" 
                                  strokeLinejoin="round"
                                >
                                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                                </svg>
                                <span>{report.commentCount}</span>
                              </button>
                            </div>
                            
                            {showComments === report.id && report.comments && (
                              <div className="mt-4 space-y-3">
                                <div className="pt-3 border-t">
                                  {report.comments.map((comment) => (
                                    <div key={comment.id} className="mb-3 bg-gray-50 p-3 rounded-md">
                                      <div className="flex items-start gap-2">
                                        <Avatar className="h-7 w-7">
                                          <AvatarImage src={comment.userImage} alt={comment.userName} />
                                          <AvatarFallback>{comment.userName.substring(0, 2).toUpperCase()}</AvatarFallback>
                                        </Avatar>
                                        <div>
                                          <div className="flex items-center">
                                            <span className="text-sm font-medium">{comment.userName}</span>
                                            <span className="text-xs text-gray-500 ml-2">{formatDate(comment.timestamp)}</span>
                                          </div>
                                          <p className="text-sm mt-1">{comment.text}</p>
                                        </div>
                                      </div>
                                    </div>
                                  ))}
                                  
                                  <div className="mt-3">
                                    <Textarea
                                      placeholder="Add a comment..."
                                      value={newComment}
                                      onChange={(e) => setNewComment(e.target.value)}
                                      className="min-h-[80px]"
                                    />
                                    <Button 
                                      size="sm" 
                                      className="mt-2"
                                      onClick={() => handleSubmitComment(report.id)}
                                    >
                                      Post Comment
                                    </Button>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {boogeymanData.map((report) => (
                    <div key={`boogeyman-${report.id}`} className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md border-l-4 border-l-red-500">
                      <div className="p-4">
                        <div className="flex items-start gap-3">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={report.image} alt={report.userName} />
                            <AvatarFallback>{report.userName.substring(0, 2).toUpperCase()}</AvatarFallback>
                          </Avatar>
                          
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <h3 className="font-semibold">{report.userName}</h3>
                              <span className="text-xs text-gray-500">{formatDate(report.datePosted)}</span>
                            </div>
                            
                            <div className="flex items-center mt-1 mb-2">
                              <Badge variant="outline" className="mr-2 bg-red-50 text-red-700 border-red-200">
                                {report.category}
                              </Badge>
                              <span className="text-xs text-gray-500">{report.location}</span>
                            </div>
                            
                            <p className="text-sm mb-3">{report.description}</p>
                            
                            <div className="mt-3">
                              <div className="h-[100px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                  <AreaChart
                                    data={report.upvoteHistory}
                                    margin={{ top: 5, right: 5, left: 0, bottom: 5 }}
                                  >
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="date" tick={{ fontSize: 10 }} />
                                    <YAxis tick={{ fontSize: 10 }} />
                                    <Tooltip />
                                    <Area type="monotone" dataKey="count" stroke="#dc2626" fill="#fee2e2" />
                                  </AreaChart>
                                </ResponsiveContainer>
                              </div>
                            </div>
                            
                            <div className="flex items-center justify-between mt-4">
                              <div className="flex space-x-4">
                                <button 
                                  className="flex items-center space-x-1 text-green-600"
                                  onClick={() => handleVote(report.id, true)}
                                >
                                  <svg 
                                    xmlns="http://www.w3.org/2000/svg" 
                                    width="16" 
                                    height="16" 
                                    viewBox="0 0 24 24" 
                                    fill="none" 
                                    stroke="currentColor" 
                                    strokeWidth="2" 
                                    strokeLinecap="round" 
                                    strokeLinejoin="round"
                                  >
                                    <path d="m19 14-7-7-7 7" />
                                  </svg>
                                  <span>{report.upvotes}</span>
                                </button>
                                
                                <button 
                                  className="flex items-center space-x-1 text-red-600"
                                  onClick={() => handleVote(report.id, false)}
                                >
                                  <svg 
                                    xmlns="http://www.w3.org/2000/svg" 
                                    width="16" 
                                    height="16" 
                                    viewBox="0 0 24 24" 
                                    fill="none" 
                                    stroke="currentColor" 
                                    strokeWidth="2" 
                                    strokeLinecap="round" 
                                    strokeLinejoin="round"
                                  >
                                    <path d="m5 10 7 7 7-7" />
                                  </svg>
                                  <span>{report.downvotes}</span>
                                </button>
                              </div>
                              
                              <button 
                                className="flex items-center space-x-1 text-gray-600"
                                onClick={() => toggleComments(report.id)}
                              >
                                <svg 
                                  xmlns="http://www.w3.org/2000/svg" 
                                  width="16" 
                                  height="16" 
                                  viewBox="0 0 24 24" 
                                  fill="none" 
                                  stroke="currentColor" 
                                  strokeWidth="2" 
                                  strokeLinecap="round" 
                                  strokeLinejoin="round"
                                >
                                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                                </svg>
                                <span>{report.commentCount}</span>
                              </button>
                            </div>
                            
                            {showComments === report.id && report.comments && (
                              <div className="mt-4 space-y-3">
                                <div className="pt-3 border-t">
                                  {report.comments.map((comment) => (
                                    <div key={comment.id} className="mb-3 bg-gray-50 p-3 rounded-md">
                                      <div className="flex items-start gap-2">
                                        <Avatar className="h-7 w-7">
                                          <AvatarImage src={comment.userImage} alt={comment.userName} />
                                          <AvatarFallback>{comment.userName.substring(0, 2).toUpperCase()}</AvatarFallback>
                                        </Avatar>
                                        <div>
                                          <div className="flex items-center">
                                            <span className="text-sm font-medium">{comment.userName}</span>
                                            <span className="text-xs text-gray-500 ml-2">{formatDate(comment.timestamp)}</span>
                                          </div>
                                          <p className="text-sm mt-1">{comment.text}</p>
                                        </div>
                                      </div>
                                    </div>
                                  ))}
                                  
                                  <div className="mt-3">
                                    <Textarea
                                      placeholder="Add a comment..."
                                      value={newComment}
                                      onChange={(e) => setNewComment(e.target.value)}
                                      className="min-h-[80px]"
                                    />
                                    <Button 
                                      size="sm" 
                                      className="mt-2"
                                      onClick={() => handleSubmitComment(report.id)}
                                    >
                                      Post Comment
                                    </Button>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SafetyReports;