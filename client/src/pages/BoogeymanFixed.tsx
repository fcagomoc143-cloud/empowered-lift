/**
 * IMPORTANT: LOCKED LAYOUT TEMPLATE
 * --------------------------------
 * This file contains the locked split-screen layout for the Boogeyman page.
 * The core layout structure (2/3 and 1/3 split) must NOT be modified without explicit approval.
 * 
 * The following elements are considered part of the core layout and should NOT be changed:
 * - The grid-cols-3 container with col-span-2 for left section 
 * - The grid-cols-1 / lg:grid-cols-3 responsive behavior
 * - The overall structure of map container, safety reports, and recent offenders
 * 
 * New features should be added WITHIN these containers, not by altering the containers themselves.
 */

import { FC, useState, useMemo } from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import SOSButton from '@/components/SOSButton';
import { useAccessibility } from '@/lib/AccessibilityContext';
import { AlertTriangle, Heart, Shield, Eye, Star, ThumbsUp, TrendingUp, BarChart, MessageCircle } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import VoteTrendChart from '@/components/VoteTrendChart';
import VoteTrendButton from '@/components/VoteTrendButton';

interface BoogeymanFixedProps {
  initialViewMode?: 'all' | 'boogeyman' | 'good-guys';
}

const BoogeymanFixed: FC<BoogeymanFixedProps> = ({ initialViewMode = 'boogeyman' }) => {
  // Note: This component uses the term 'boogeyman' in its internal state but displays 'Stranger Danger' to the user
  // Simplified state for this demo
  const [mapFilter, setMapFilter] = useState<string>("all");
  const [mapZoom, setMapZoom] = useState<number>(1);
  const [selectedOffenderId, setSelectedOffenderId] = useState<number | null>(null);
  const [displayMode, setDisplayMode] = useState<'list' | 'thumbnails'>('list');
  const [sortBy, setSortBy] = useState<'recent' | 'danger' | 'reports'>('recent');
  const [filterBy, setFilterBy] = useState<'all' | 'scared' | 'threatened' | 'emergency'>('all');
  const [zoomedImageId, setZoomedImageId] = useState<number | null>(null);
  const [showSafetyRecommendation, setShowSafetyRecommendation] = useState<boolean>(false);
  const [showReportForm, setShowReportForm] = useState<boolean>(false);
  const [reportForm, setReportForm] = useState({
    name: '',
    location: '',
    description: '',
    activity: '', // New field for capturing what the person was doing
    feelsLike: 'Uncomfortable',
    category: 'Verbal Harassment'
  });
  // View mode toggle for switching between different report types
  const [viewMode, setViewMode] = useState<'all' | 'boogeyman' | 'good-guys'>(initialViewMode);
  const [showCommentsFor, setShowCommentsFor] = useState<number | null>(null);
  const [activeCommentBox, setActiveCommentBox] = useState<number | null>(null);
  const [newComment, setNewComment] = useState<string>('');
  const [newReply, setNewReply] = useState<{commentId: number, text: string}>({commentId: 0, text: ''});
  // Track which report is showing vote trends
  const [showVoteTrendsFor, setShowVoteTrendsFor] = useState<{id: number, type: 'boogeyman' | 'good-guys'} | null>(null);
  const [goodGuysFilter, setGoodGuysFilter] = useState<'all' | 'kind' | 'generous' | 'polite' | 'competent' | 'selfAware' | 'attractive'>('all');
  const [goodGuysSortBy, setGoodGuysSortBy] = useState<'recent' | 'upvotes' | 'reports'>('recent');
  const [goodGuysReportForm, setGoodGuysReportForm] = useState({
    name: '',
    location: '',
    description: '',
    activity: '',
    helpType: 'Assistance',
    category: 'Helpful Stranger',
    notHardOnEyes: false,
    attractiveness: 0,
    personalityRatings: {
      kind: 0,
      generous: 0,
      polite: 0,
      competent: 0,
      selfAware: 0
    }
  });
  const { highContrastMode, toggleHighContrastMode } = useAccessibility();
  
  // Toggle offender highlight
  const toggleOffenderHighlight = (id: number) => {
    setSelectedOffenderId(selectedOffenderId === id ? null : id);
  };
  
  // Handle form input changes
  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setReportForm(prev => ({ ...prev, [name]: value }));
  };
  
  // Toggle between view modes
  const handleViewModeChange = (mode: 'all' | 'boogeyman' | 'good-guys') => {
    setViewMode(mode);
  };
  
  // Sample data for Boogeyman reports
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
      verified: false,
      feelsLike: "Scared/Uncomfortable",
      actualCategory: "Following/Stalking",
      reportType: "emotional",
      activityType: "Unknown",
      upvotes: 12,
      downvotes: 2,
      comments: [
        {
          id: 2001,
          userId: 205,
          userName: "Rachel Green",
          userImage: "https://randomuser.me/api/portraits/women/19.jpg",
          text: "I saw this person near the fountain yesterday too. Definitely suspicious behavior.",
          timestamp: "2025-05-22T08:30:00.000Z",
          likes: 8,
          replies: [
            {
              id: 20001,
              userId: 206,
              userName: "Michael Scott",
              userImage: "https://randomuser.me/api/portraits/men/36.jpg",
              text: "I've reported him to park security. Please be careful everyone.",
              timestamp: "2025-05-22T09:15:00.000Z",
              likes: 10
            }
          ]
        }
      ]
    },
    {
      id: 2,
      image: "https://randomuser.me/api/portraits/men/44.jpg",
      name: "Unknown Male #118",
      lastSeen: "2025-05-22T00:45:34.817Z",
      lastLocation: "Club Apex, Downtown",
      description: "Mid 20s, medium height, athletic build. Typically wearing designer clothes and gold watch.",
      dangerLevel: "High",
      reportCount: 12,
      category: "Aggressive Behavior",
      verified: true,
      feelsLike: "Threatened",
      actualCategory: "Aggressive Behavior",
      reportType: "physical",
      activityType: "Unknown",
      upvotes: 25,
      downvotes: 1,
      comments: [
        {
          id: 2002,
          userId: 207,
          userName: "Lisa Thompson",
          userImage: "https://randomuser.me/api/portraits/women/52.jpg",
          text: "He's been banned from multiple clubs downtown for aggressive behavior. Watch out for this one.",
          timestamp: "2025-05-22T10:20:00.000Z",
          likes: 15,
          replies: []
        },
        {
          id: 2003,
          userId: 208,
          userName: "Jessica Miller",
          userImage: "https://randomuser.me/api/portraits/women/25.jpg",
          text: "He tried to follow me to my car last week. Security had to intervene.",
          timestamp: "2025-05-22T12:45:00.000Z",
          likes: 18,
          replies: [
            {
              id: 20002,
              userId: 209,
              userName: "Emma Wilson",
              userImage: "https://randomuser.me/api/portraits/women/33.jpg",
              text: "So scary! Glad security was there to help. Always use the buddy system!",
              timestamp: "2025-05-22T13:30:00.000Z",
              likes: 12
            }
          ]
        }
      ]
    },
    {
      id: 3,
      image: "https://randomuser.me/api/portraits/men/68.jpg",
      name: "Unknown Male #305",
      lastSeen: "2025-05-21T22:10:34.817Z",
      lastLocation: "Subway Line 6, Downtown",
      description: "Early 30s, tall with muscular build. Frequently seen in the downtown area subway stations.",
      dangerLevel: "High",
      reportCount: 5,
      category: "Harassment",
      verified: false,
      feelsLike: "Threatened",
      actualCategory: "Verbal Harassment",
      reportType: "emergency",
      activityType: "Public Transit",
      upvotes: 20,
      downvotes: 3,
      comments: [
        {
          id: 2004,
          userId: 210,
          userName: "Sarah Johnson",
          userImage: "https://randomuser.me/api/portraits/women/41.jpg",
          text: "He's been harassing women on the subway for weeks. Transit police are looking for him.",
          timestamp: "2025-05-22T06:15:00.000Z",
          likes: 22,
          replies: []
        }
      ]
    },
    {
      id: 4,
      image: "https://randomuser.me/api/portraits/men/41.jpg",
      name: "Unknown Male #126",
      lastSeen: "2025-05-22T03:30:00.000Z",
      lastLocation: "Transit Center, East Side",
      description: "Early 40s, heavyset. Wearing business casual clothing with a distinctive red tie.",
      dangerLevel: "Medium",
      reportCount: 3,
      category: "Verbal Harassment",
      verified: false,
      feelsLike: "Uncomfortable",
      actualCategory: "Verbal Harassment",
      reportType: "verbal",
      activityType: "Commuting",
      upvotes: 8,
      downvotes: 1,
      comments: []
    },
    {
      id: 5,
      image: "https://randomuser.me/api/portraits/men/55.jpg",
      name: "Unknown Male #418",
      lastSeen: "2025-05-21T19:45:00.000Z",
      lastLocation: "Financial District, Building Plaza",
      description: "Late 20s, fit build, clean cut appearance. Usually in business attire.",
      dangerLevel: "Low",
      reportCount: 2,
      category: "Following",
      verified: false,
      feelsLike: "Scared",
      actualCategory: "Loitering",
      reportType: "emotional",
      activityType: "Working",
      upvotes: 5,
      downvotes: 2,
      comments: [
        {
          id: 2005,
          userId: 211,
          userName: "Jennifer Lopez",
          userImage: "https://randomuser.me/api/portraits/women/15.jpg",
          text: "I think he might just be waiting for someone. Not sure if he's actually a threat.",
          timestamp: "2025-05-22T09:40:00.000Z",
          likes: 3,
          replies: [
            {
              id: 20003,
              userId: 212,
              userName: "Amanda Clark",
              userImage: "https://randomuser.me/api/portraits/women/22.jpg",
              text: "Better safe than sorry though. He was standing there for over an hour.",
              timestamp: "2025-05-22T10:15:00.000Z",
              likes: 7
            }
          ]
        }
      ]
    },
    {
      id: 6,
      image: "https://randomuser.me/api/portraits/men/22.jpg",
      name: "Car Driver #092",
      lastSeen: "2025-05-21T21:15:00.000Z",
      lastLocation: "Junction Ave & 42nd Street",
      description: "Unknown age, seen only in vehicle. Black sedan with tinted windows.",
      dangerLevel: "Medium",
      reportCount: 4,
      category: "Following",
      verified: true,
      feelsLike: "Threatened",
      actualCategory: "Suspicious Driving",
      reportType: "physical",
      activityType: "Driving",
      upvotes: 14,
      downvotes: 0,
      comments: []
    }
  ];

  // Sample data for Good Guys reports
  const goodGuysData = [
    {
      id: 101,
      name: "Michael Thompson",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      lastSeen: "2025-05-24T14:30:00.000Z",
      lastLocation: "Central Park, Near Fountain",
      description: "Helped an elderly woman who fell on the sidewalk. Called ambulance and waited until it arrived.",
      helpType: "Medical Assistance",
      reportCount: 3,
      category: "First Aid Hero",
      verified: true,
      upvotes: 14,
      downvotes: 1,
      activityType: "Walking dog",
      attractiveness: 4,
      notHardOnEyes: true,
      personalityRatings: {
        kind: 5,
        generous: 4,
        polite: 5,
        competent: 4,
        selfAware: 3
      },
      comments: [
        {
          id: 1001,
          userId: 201,
          userName: "Sarah Johnson",
          userImage: "https://randomuser.me/api/portraits/women/41.jpg",
          text: "I saw him helping that woman too! So kind and patient.",
          timestamp: "2025-05-24T16:30:00.000Z",
          likes: 5,
          replies: [
            {
              id: 10001,
              userId: 202,
              userName: "Jessica Miller",
              userImage: "https://randomuser.me/api/portraits/women/25.jpg",
              text: "We need more people like him in our community!",
              timestamp: "2025-05-24T17:15:00.000Z",
              likes: 2
            }
          ]
        },
        {
          id: 1002,
          userId: 203,
          userName: "Emma Wilson",
          userImage: "https://randomuser.me/api/portraits/women/33.jpg",
          text: "He also helped me find my way when I was lost last month. Definitely a good guy!",
          timestamp: "2025-05-24T18:45:00.000Z",
          likes: 3,
          replies: []
        }
      ]
    },
    {
      id: 102,
      name: "Sophia Rodriguez",
      image: "https://randomuser.me/api/portraits/women/22.jpg",
      lastSeen: "2025-05-23T10:15:00.000Z",
      lastLocation: "River Street Grocery",
      description: "Helped a lost child find their parents in the grocery store. Stayed calm and professional throughout.",
      helpType: "Assistance",
      reportCount: 2,
      category: "Community Helper",
      verified: true,
      upvotes: 18,
      downvotes: 0,
      activityType: "Shopping",
      attractiveness: 5,
      notHardOnEyes: true,
      personalityRatings: {
        kind: 5,
        generous: 3,
        polite: 5,
        competent: 4,
        selfAware: 4
      },
      comments: [
        {
          id: 1003,
          userId: 204,
          userName: "John Davis",
          userImage: "https://randomuser.me/api/portraits/men/52.jpg",
          text: "She works at the store. Always helps customers find what they need.",
          timestamp: "2025-05-23T14:20:00.000Z",
          likes: 7,
          replies: []
        }
      ]
    },
    {
      id: 103,
      name: "David Chen",
      image: "https://randomuser.me/api/portraits/men/45.jpg",
      lastSeen: "2025-05-23T18:20:00.000Z",
      lastLocation: "City Center Bus Stop",
      description: "Intervened when a woman was being harassed at the bus stop. Stayed with her until she got safely on her bus.",
      helpType: "Protection",
      reportCount: 5,
      category: "Intervention Hero",
      verified: true,
      upvotes: 27,
      downvotes: 2,
      activityType: "Commuting",
      attractiveness: 3,
      notHardOnEyes: true,
      personalityRatings: {
        kind: 4,
        generous: 4,
        polite: 3,
        competent: 5,
        selfAware: 4
      },
      comments: [
        {
          id: 1004,
          userId: 205,
          userName: "Rachel Green",
          userImage: "https://randomuser.me/api/portraits/women/19.jpg",
          text: "I was the woman he helped. Can't thank him enough for stepping in.",
          timestamp: "2025-05-23T19:10:00.000Z",
          likes: 12,
          replies: [
            {
              id: 10002,
              userId: 206,
              userName: "Michael Scott",
              userImage: "https://randomuser.me/api/portraits/men/36.jpg",
              text: "Glad you're safe! We need more people willing to help like this.",
              timestamp: "2025-05-23T20:05:00.000Z",
              likes: 5
            }
          ]
        }
      ]
    },
    {
      id: 104,
      name: "Emily Watson",
      image: "https://randomuser.me/api/portraits/women/28.jpg",
      lastSeen: "2025-05-23T20:15:00.000Z",
      lastLocation: "Riverside Park",
      description: "Off-duty nurse who helped a jogger who had fallen and sprained her ankle. Provided first aid and helped her get home.",
      helpType: "Medical Assistance",
      reportCount: 1,
      category: "Healthcare Hero",
      verified: false,
      upvotes: 8,
      downvotes: 0,
      activityType: "Jogging",
      attractiveness: 4,
      notHardOnEyes: true,
      personalityRatings: {
        kind: 5,
        generous: 5,
        polite: 4,
        competent: 5,
        selfAware: 3
      },
      comments: []
    },
    {
      id: 105,
      name: "James Wilson",
      image: "https://randomuser.me/api/portraits/men/35.jpg",
      lastSeen: "2025-05-22T16:45:00.000Z",
      lastLocation: "Downtown Coffee Shop",
      description: "Paid for a homeless person's meal and sat with them to have a conversation. Very kind and compassionate.",
      helpType: "Kindness",
      reportCount: 3,
      category: "Everyday Hero",
      verified: true,
      upvotes: 15,
      downvotes: 1,
      activityType: "Having coffee",
      attractiveness: 4,
      notHardOnEyes: true,
      personalityRatings: {
        kind: 5,
        generous: 5,
        polite: 4,
        competent: 3,
        selfAware: 4
      },
      comments: [
        {
          id: 1005,
          userId: 207,
          userName: "Lisa Thompson",
          userImage: "https://randomuser.me/api/portraits/women/52.jpg",
          text: "I've seen him do this several times. He's a regular at that coffee shop and always kind to everyone.",
          timestamp: "2025-05-22T19:30:00.000Z",
          likes: 6,
          replies: []
        }
      ]
    }
  ];

  // Format date helper
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (date.getTime() >= today.getTime()) {
      return 'Today';
    }
    
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    if (date.getTime() >= yesterday.getTime()) {
      return 'Yesterday';
    }
    
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  // Toggle zoom image
  const toggleZoom = (id: number | null) => {
    setZoomedImageId(id);
  };
  
  // Find zoomed image data
  const zoomedImage = useMemo(() => {
    if (!zoomedImageId) return null;
    return viewMode === 'good-guys' 
      ? goodGuysData.find(g => g.id === zoomedImageId)
      : boogeymenData.find(b => b.id === zoomedImageId);
  }, [zoomedImageId, boogeymenData, goodGuysData, viewMode]);
  
  // Sample historical vote data for reports
  const getVoteHistory = (reportId: number, type: 'boogeyman' | 'good-guys') => {
    // This would normally come from a database with actual historical tracking
    // For demo purposes, we'll generate synthetic data based on the current votes
    const today = new Date();
    const startDate = new Date(today);
    startDate.setDate(today.getDate() - 7); // Go back 7 days
    
    const report = type === 'boogeyman' 
      ? boogeymenData.find(r => r.id === reportId)
      : goodGuysData.find(r => r.id === reportId);
      
    if (!report) return [];
    
    const currentUpvotes = report.upvotes;
    const currentDownvotes = report.downvotes;
    
    // Generate daily data points with a slight random variation
    const data = [];
    for (let i = 0; i < 8; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);
      
      // Calculate votes based on percentage of current total
      // Earlier days have fewer votes
      const factor = i / 7; // 0 to 1 based on day
      const upvoteFactor = Math.min(0.1 + factor * 0.9, 1); // Start with at least 10%
      const downvoteFactor = Math.min(0.2 + factor * 0.8, 1); // Start with at least 20%
      
      // Add some randomness
      const randomVariation = () => (Math.random() * 0.1 - 0.05); // -5% to +5%
      
      const upvotes = Math.round(currentUpvotes * (upvoteFactor + randomVariation()));
      const downvotes = Math.round(currentDownvotes * (downvoteFactor + randomVariation()));
      
      data.push({
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        upvotes: Math.max(0, upvotes),
        downvotes: Math.max(0, downvotes),
        total: Math.max(0, upvotes - downvotes)
      });
    }
    
    return data;
  };
  
  // Handle upvote action
  const handleUpvote = (id: number, type: 'boogeyman' | 'good-guys') => {
    if (type === 'boogeyman') {
      const newData = boogeymenData.map(report => 
        report.id === id ? {...report, upvotes: report.upvotes + 1} : report
      );
      // In a real app, we would send this to the server
      // For now, just console log it
      console.log(`Upvoted Boogeyman #${id}`);
    } else {
      const newData = goodGuysData.map(report => 
        report.id === id ? {...report, upvotes: report.upvotes + 1} : report
      );
      console.log(`Upvoted Good Guy #${id}`);
    }
  };
  
  // Handle downvote action
  const handleDownvote = (id: number, type: 'boogeyman' | 'good-guys') => {
    if (type === 'boogeyman') {
      const newData = boogeymenData.map(report => 
        report.id === id ? {...report, downvotes: report.downvotes + 1} : report
      );
      console.log(`Downvoted Boogeyman #${id}`);
    } else {
      const newData = goodGuysData.map(report => 
        report.id === id ? {...report, downvotes: report.downvotes + 1} : report
      );
      console.log(`Downvoted Good Guy #${id}`);
    }
  };
  
  // Toggle comments section
  const toggleComments = (id: number) => {
    setShowCommentsFor(showCommentsFor === id ? null : id);
    setActiveCommentBox(null);
    setNewComment('');
    setNewReply({commentId: 0, text: ''});
  };
  
  // Handle add comment
  const handleAddComment = (id: number, type: 'boogeyman' | 'good-guys') => {
    if (!newComment.trim()) return;
    
    const comment = {
      id: Math.floor(Math.random() * 10000),
      userId: 999, // Current user ID would come from auth in a real app
      userName: "Current User", // Would come from auth
      userImage: "https://randomuser.me/api/portraits/women/72.jpg", // Would come from user profile
      text: newComment,
      timestamp: new Date().toISOString(),
      likes: 0,
      replies: []
    };
    
    console.log(`Added comment to ${type} #${id}: ${newComment}`);
    
    // Reset form
    setNewComment('');
    setActiveCommentBox(null);
  };
  
  // Handle reply to comment
  const handleAddReply = (reportId: number, commentId: number, type: 'boogeyman' | 'good-guys') => {
    if (!newReply.text.trim()) return;
    
    const reply = {
      id: Math.floor(Math.random() * 100000),
      userId: 999, // Current user ID
      userName: "Current User", // Would come from auth
      userImage: "https://randomuser.me/api/portraits/women/72.jpg", // Would come from user profile
      text: newReply.text,
      timestamp: new Date().toISOString(),
      likes: 0
    };
    
    console.log(`Added reply to comment #${commentId} on ${type} #${reportId}: ${newReply.text}`);
    
    // Reset form
    setNewReply({commentId: 0, text: ''});
  };
  
  // Handle like on comment
  const handleLikeComment = (reportId: number, commentId: number, type: 'boogeyman' | 'good-guys') => {
    console.log(`Liked comment #${commentId} on ${type} #${reportId}`);
  };
  
  return (
    <div className={`min-h-screen ${highContrastMode ? 'bg-gray-200' : 'bg-gray-50'}`}>
      <SOSButton />
      
      {/* Safety Recommendations Modal */}
      {showSafetyRecommendation && (
        <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4" onClick={() => setShowSafetyRecommendation(false)}>
          <div className={`${highContrastMode ? 'bg-gray-100' : 'bg-white'} rounded-lg overflow-hidden max-w-2xl w-full max-h-[90vh] flex flex-col`} onClick={(e) => e.stopPropagation()}>
            <div className={`p-4 border-b ${highContrastMode ? 'border-gray-400 bg-blue-700 text-white' : 'border-gray-100'} flex justify-between items-center`}>
              <h3 className="font-semibold text-lg flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                Personalized Safety Recommendations
              </h3>
              <button onClick={() => setShowSafetyRecommendation(false)} className={`${highContrastMode ? 'text-white hover:text-gray-200' : 'text-gray-500 hover:text-gray-700'}`}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="overflow-auto p-6">
              <div className={`mb-6 p-4 rounded-lg ${highContrastMode ? 'bg-yellow-200 border-2 border-yellow-800 text-black' : 'bg-yellow-50 border border-yellow-200'}`}>
                <h4 className="font-bold text-lg mb-2 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-yellow-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  Based on Your Location
                </h4>
                <p className={`mb-3 ${highContrastMode ? 'text-black' : 'text-gray-700'}`}>There have been 3 reports in your current area within the last 24 hours. Exercise increased caution.</p>
                <ul className={`list-disc pl-5 space-y-2 ${highContrastMode ? 'text-black' : 'text-gray-700'}`}>
                  <li><strong>High Alert Areas:</strong> Central Park after 9pm, Downtown Transit Hub</li>
                  <li><strong>Safer Routes:</strong> Consider using Main Street instead of Junction Ave</li>
                </ul>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className={`p-4 rounded-lg ${highContrastMode ? 'bg-blue-200 border-2 border-blue-800 text-black' : 'bg-blue-50 border border-blue-200'}`}>
                  <h4 className="font-bold mb-2 flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-blue-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                    Quick Action Plan
                  </h4>
                  <ul className={`list-disc pl-5 space-y-1.5 text-sm ${highContrastMode ? 'text-black' : 'text-gray-700'}`}>
                    <li>Share your location with a trusted contact</li>
                    <li>Keep your phone charged and accessible</li>
                    <li>Use the SOS button for immediate assistance</li>
                    <li>Travel in groups when possible, especially at night</li>
                  </ul>
                </div>
                
                <div className={`p-4 rounded-lg ${highContrastMode ? 'bg-green-200 border-2 border-green-800 text-black' : 'bg-green-50 border border-green-200'}`}>
                  <h4 className="font-bold mb-2 flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-green-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                    Safety Resources
                  </h4>
                  <ul className={`list-disc pl-5 space-y-1.5 text-sm ${highContrastMode ? 'text-black' : 'text-gray-700'}`}>
                    <li>Local Police: 555-123-4567</li>
                    <li>Women's Safety Helpline: 800-555-6789</li>
                    <li>Rideshare Safety Partner: Use code SAFE20</li>
                    <li>Campus Security: 555-987-6543</li>
                  </ul>
                </div>
              </div>
              
              <div className={`p-4 rounded-lg ${highContrastMode ? 'bg-purple-200 border-2 border-purple-800 text-black' : 'bg-purple-50 border border-purple-200'}`}>
                <h4 className="font-bold mb-2 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-purple-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Scheduled Safety Workshops
                </h4>
                <ul className={`list-disc pl-5 space-y-1.5 text-sm ${highContrastMode ? 'text-black' : 'text-gray-700'}`}>
                  <li><strong>Self-Defense Basics:</strong> Thursday, 6pm at Community Center</li>
                  <li><strong>Urban Safety Awareness:</strong> Saturday, 10am at Library Hall</li>
                  <li><strong>Digital Safety & Privacy:</strong> Online Webinar, Sunday 2pm</li>
                </ul>
              </div>
            </div>
            <div className={`p-4 border-t ${highContrastMode ? 'border-gray-400' : 'border-gray-100'} flex justify-end`}>
              <Button 
                variant="outline" 
                className={`mr-2 ${highContrastMode ? 'border-2 border-gray-900 text-black' : 'text-gray-600 border-gray-300'}`}
                onClick={() => setShowSafetyRecommendation(false)}
              >
                Close
              </Button>
              <Button
                className={highContrastMode ? 'bg-blue-700 hover:bg-blue-800 text-white' : 'bg-purple-600 hover:bg-purple-700 text-white'}
                onClick={() => setShowSafetyRecommendation(false)}
              >
                Enable Daily Alerts
              </Button>
            </div>
          </div>
        </div>
      )}
      
      {/* Image Zoom Modal */}
      {zoomedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4" onClick={() => toggleZoom(null)}>
          <div className="bg-white rounded-lg overflow-hidden max-w-2xl w-full max-h-[90vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
            <div className="p-4 border-b flex justify-between items-center">
              <h3 className="font-semibold text-lg">{zoomedImage.name}</h3>
              <button onClick={() => toggleZoom(null)} className="text-gray-500 hover:text-gray-700">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="relative aspect-[4/3] w-full">
              <img 
                src={zoomedImage.image} 
                alt={zoomedImage.name} 
                className="w-full h-full object-contain"
              />
            </div>
            <div className="p-4 border-t">
              <div className="mb-2 flex items-center justify-between">
                <div className="text-sm text-gray-500">Last seen: {new Date(zoomedImage.lastSeen).toLocaleString()}</div>
                <Badge className={`${
                  zoomedImage.dangerLevel === "High" ? "bg-red-100 text-red-800" :
                  zoomedImage.dangerLevel === "Medium" ? "bg-amber-100 text-amber-800" :
                  "bg-blue-100 text-blue-800"
                }`}>
                  {zoomedImage.dangerLevel} Risk
                </Badge>
              </div>
              <div className="text-sm text-gray-700 mb-2">{zoomedImage.lastLocation}</div>
              <p className="text-gray-700">{zoomedImage.description}</p>
              
              <div className="mt-4 flex flex-wrap gap-2">
                <div className="bg-purple-50 px-2 py-1 rounded-md text-xs">
                  <span className="font-medium text-purple-700">Feels Like:</span> {" "}
                  <span className="text-purple-900">{zoomedImage.feelsLike}</span>
                </div>
                <div className="bg-blue-50 px-2 py-1 rounded-md text-xs">
                  <span className="font-medium text-blue-700">Actual Category:</span> {" "}
                  <span className="text-blue-900">{zoomedImage.actualCategory}</span>
                </div>
                {zoomedImage.verified && (
                  <div className="bg-green-50 px-2 py-1 rounded-md text-xs text-green-700">
                    ✓ Police Verified
                  </div>
                )}
              </div>
              
              <div className="mt-3 flex justify-end">
                <Button 
                  variant="outline" 
                  className="mr-2 text-gray-600 border-gray-300"
                  onClick={() => toggleZoom(null)}
                >
                  Close
                </Button>
                <Button
                  onClick={() => {
                    toggleOffenderHighlight(zoomedImage.id);
                    toggleZoom(null);
                  }}
                  className="bg-purple-600 hover:bg-purple-700 text-white"
                >
                  Show on Map
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
      <nav className="bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link href="/" className="text-purple-600 font-semibold text-lg">
                EmpowerLift
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/profile" className="text-gray-600 hover:text-purple-600">
                Profile
              </Link>
              <Link href="/girls-up" className="text-gray-600 hover:text-purple-600">
                Safety
              </Link>
            </div>
          </div>
        </div>
      </nav>
      
      {/* Main Content - Split Screen Layout */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-purple-600">Community Safety Reports</h1>
          
          {/* View Mode Toggle Buttons - Centered in banner */}
          <div className="flex items-center space-x-2">
            <Button 
              variant={viewMode === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => handleViewModeChange('all')}
              className={viewMode === 'all' ? 'bg-purple-600 hover:bg-purple-700' : 'text-purple-600 border-purple-200 hover:bg-purple-50'}
            >
              <Shield className="h-4 w-4 mr-1" />
              <span className="text-xs">All</span>
            </Button>
            <Button 
              variant={viewMode === 'boogeyman' ? 'default' : 'outline'}
              size="sm"
              onClick={() => handleViewModeChange('boogeyman')}
              className={viewMode === 'boogeyman' ? 'bg-red-600 hover:bg-red-700' : 'text-red-600 border-red-200 hover:bg-red-50'}
            >
              <AlertTriangle className="h-4 w-4 mr-1" />
              <span className="text-xs">Boogeyman</span>
            </Button>
            <Button 
              variant={viewMode === 'good-guys' ? 'default' : 'outline'}
              size="sm"
              onClick={() => handleViewModeChange('good-guys')}
              className={viewMode === 'good-guys' ? 'bg-green-600 hover:bg-green-700' : 'text-green-600 border-green-200 hover:bg-green-50'}
            >
              <Heart className="h-4 w-4 mr-1" />
              <span className="text-xs">Good Guys</span>
            </Button>
          </div>
          
          {/* Emergency buttons with title */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-purple-600 mr-1">Emergency:</span>
            
            {/* SOS Alert Button */}
            <button 
              className="bg-red-600 hover:bg-red-700 w-8 h-8 rounded-full flex items-center justify-center text-white shadow-md transition-colors"
              title="SOS Alert"
              onClick={() => {
                const sosButton = document.querySelector('.fixed.bottom-24.right-6 button');
                if (sosButton) {
                  sosButton.dispatchEvent(new MouseEvent('click', { bubbles: true }));
                } else {
                  alert('SOS Alert: Help has been requested');
                }
              }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </button>
            
            {/* Skunk Spray Button */}
            <button 
              className="bg-amber-500 hover:bg-amber-600 w-8 h-8 rounded-full flex items-center justify-center text-white shadow-md transition-colors"
              title="Skunk Bear Spray Burst"
              onClick={() => {
                try {
                  if ((window as any).triggerSafetyHaptic) {
                    (window as any).triggerSafetyHaptic('skunkSpray');
                  }
                } catch (err) {
                  console.log('Haptic feedback not available');
                }
                
                const sosButton = document.querySelector('.fixed.bottom-24.right-6 button');
                if (sosButton) {
                  sosButton.dispatchEvent(new MouseEvent('click', { bubbles: true }));
                } else {
                  alert('Skunk Bear Spray: Defense mechanism activated');
                }
              }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </button>
            
            {/* Girls Up Button */}
            <button 
              className="bg-green-500 hover:bg-green-600 w-8 h-8 rounded-full flex items-center justify-center text-white shadow-md transition-colors"
              title="Girls Up Safety Mode"
              onClick={() => {
                window.location.href = "/girls-up";
              }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </button>
          </div>
        </div>
        

        
        {/* Split Screen Container */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* LEFT SECTION - 2/3 Width */}
          <div className="lg:col-span-2">
            
            {/* Map Section */}
            <Card className="mb-6">
              <CardContent className="p-0">
                {/* Map Header */}
                <div className="bg-purple-600 text-white p-3">
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-lg font-semibold">Safety Map</h2>
                    <Select value={mapFilter} onValueChange={setMapFilter}>
                      <SelectTrigger className="w-[180px] bg-white text-purple-900 border-purple-300">
                        <SelectValue placeholder="Filter reports" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Reports</SelectItem>
                        <SelectItem value="feels-like-scared">Scared/Uncomfortable</SelectItem>
                        <SelectItem value="feels-like-threatened">Threatened</SelectItem>
                        <SelectItem value="feels-like-emergency">Emergency Reports</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="text-sm text-purple-200">
                    <span>New York Area</span>
                    <span className="mx-2">•</span>
                    <span className="italic text-xs">
                      Reports represent community perceptions, not verified police allegations
                    </span>
                  </div>
                </div>
                
                {/* Map Area */}
                <div className="h-[300px] relative bg-blue-50 overflow-hidden">
                  {/* Map Background Image with Street Names and Landmarks */}
                  <div className="absolute inset-0 z-0" style={{
                    background: `url("data:image/svg+xml,%3Csvg width='800' height='600' viewBox='0 0 800 600' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='800' height='600' fill='%23e6f2ff' /%3E%3C!-- Major Streets --%3E%3Cline x1='100' y1='0' x2='100' y2='600' stroke='%23b3b3cc' stroke-width='8' /%3E%3Cline x1='300' y1='0' x2='300' y2='600' stroke='%23b3b3cc' stroke-width='8' /%3E%3Cline x1='500' y1='0' x2='500' y2='600' stroke='%23b3b3cc' stroke-width='8' /%3E%3Cline x1='700' y1='0' x2='700' y2='600' stroke='%23b3b3cc' stroke-width='8' /%3E%3Cline x1='0' y1='100' x2='800' y2='100' stroke='%23b3b3cc' stroke-width='8' /%3E%3Cline x1='0' y1='300' x2='800' y2='300' stroke='%23b3b3cc' stroke-width='8' /%3E%3Cline x1='0' y1='500' x2='800' y2='500' stroke='%23b3b3cc' stroke-width='8' /%3E%3C!-- Minor Streets --%3E%3Cline x1='200' y1='0' x2='200' y2='600' stroke='%23ccccdd' stroke-width='4' /%3E%3Cline x1='400' y1='0' x2='400' y2='600' stroke='%23ccccdd' stroke-width='4' /%3E%3Cline x1='600' y1='0' x2='600' y2='600' stroke='%23ccccdd' stroke-width='4' /%3E%3Cline x1='0' y1='200' x2='800' y2='200' stroke='%23ccccdd' stroke-width='4' /%3E%3Cline x1='0' y1='400' x2='800' y2='400' stroke='%23ccccdd' stroke-width='4' /%3E%3C!-- Water Features --%3E%3Crect x='600' y='100' width='200' height='150' fill='%23a3c2eb' rx='20' ry='20' /%3E%3Crect x='0' y='400' width='150' height='200' fill='%23a3c2eb' rx='20' ry='20' /%3E%3C!-- Parks --%3E%3Crect x='150' y='150' width='100' height='100' fill='%23b8d8ba' rx='10' ry='10' /%3E%3Crect x='400' y='350' width='120' height='120' fill='%23b8d8ba' rx='10' ry='10' /%3E%3C!-- Neighborhood Labels --%3E%3Ctext x='200' y='200' font-family='Arial' font-size='20' fill='%235a5a8a'%3EMidtown%3C/text%3E%3Ctext x='400' y='400' font-family='Arial' font-size='20' fill='%235a5a8a'%3EDowntown%3C/text%3E%3C!-- Street Names (Vertical) --%3E%3Ctext x='85' y='30' font-family='Arial' font-size='14' fill='%235a5a8a'%3E5th Ave%3C/text%3E%3Ctext x='285' y='30' font-family='Arial' font-size='14' fill='%235a5a8a'%3ELexington%3C/text%3E%3Ctext x='485' y='30' font-family='Arial' font-size='14' fill='%235a5a8a'%3EPark Ave%3C/text%3E%3Ctext x='685' y='30' font-family='Arial' font-size='14' fill='%235a5a8a'%3EBroadway%3C/text%3E%3C!-- Street Names (Horizontal) --%3E%3Ctext x='10' y='105' font-family='Arial' font-size='14' fill='%235a5a8a'%3E42nd St%3C/text%3E%3Ctext x='10' y='305' font-family='Arial' font-size='14' fill='%235a5a8a'%3E34th St%3C/text%3E%3Ctext x='10' y='505' font-family='Arial' font-size='14' fill='%235a5a8a'%3E23rd St%3C/text%3E%3C!-- Landmarks --%3E%3Ccircle cx='350' cy='150' r='15' fill='%23f4c542' stroke='%23333' stroke-width='1' /%3E%3Ctext x='325' y='130' font-family='Arial' font-size='12' fill='%23333'%3EGrand Central%3C/text%3E%3Crect x='580' y='320' width='30' height='30' fill='%23d35656' /%3E%3Ctext x='570' y='370' font-family='Arial' font-size='12' fill='%23333'%3EEmpire State%3C/text%3E%3Ccircle cx='150' cy='420' r='15' fill='%23f4c542' stroke='%23333' stroke-width='1' /%3E%3Ctext x='120' y='450' font-family='Arial' font-size='12' fill='%23333'%3EUnion Square%3C/text%3E%3C!-- Secondary Roads --%3E%3Cline x1='150' y1='50' x2='250' y2='150' stroke='%23ccccdd' stroke-width='2' stroke-dasharray='5,5' /%3E%3Cline x1='450' y1='300' x2='550' y2='200' stroke='%23ccccdd' stroke-width='2' stroke-dasharray='5,5' /%3E%3C!-- Subway Stations --%3E%3Ccircle cx='200' cy='300' r='5' fill='%23f08080' /%3E%3Ccircle cx='500' cy='200' r='5' fill='%23f08080' /%3E%3Ccircle cx='300' cy='400' r='5' fill='%23f08080' /%3E%3Ctext x='210' y='305' font-family='Arial' font-size='10' fill='%23333'%3E34th St Station%3C/text%3E%3Ctext x='510' y='205' font-family='Arial' font-size='10' fill='%23333'%3EGrand Central%3C/text%3E%3C/svg%3E")`,
                    backgroundSize: `${100 * mapZoom}%`,
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    transform: `scale(${mapZoom})`,
                    transformOrigin: 'center'
                  }}>
                  </div>
                  
                  {/* Map Legend */}
                  <div className="absolute bottom-2 left-2 bg-white bg-opacity-90 p-2 rounded-md text-xs border border-gray-200 z-40">
                    <div className="font-semibold mb-1">Map Legend:</div>
                    <div className="flex items-center gap-1 mb-1">
                      <div className="w-3 h-3 bg-[#b8d8ba] rounded-sm"></div>
                      <span>Parks</span>
                    </div>
                    <div className="flex items-center gap-1 mb-1">
                      <div className="w-3 h-3 bg-[#a3c2eb] rounded-sm"></div>
                      <span>Water</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-3 h-3 rounded-full bg-[#f08080]"></div>
                      <span>Subway</span>
                    </div>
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
                  
                  {/* Map Incident Markers with Offender Pictures */}
                  {/* Only show all markers when no specific offender is selected, or show just the selected one */}
                  {(selectedOffenderId === null || selectedOffenderId === 1) && (
                    <div className="absolute top-[25%] left-[30%] z-10">
                      <div 
                        className={`w-12 h-12 rounded-full flex items-center justify-center 
                                   ${selectedOffenderId === 1 ? 'border-4' : 'border-2'} 
                                   border-red-500 shadow-lg cursor-pointer 
                                   ${selectedOffenderId === 1 ? 'animate-bounce' : 'animate-pulse'} 
                                   overflow-hidden`}
                        onClick={() => toggleOffenderHighlight(1)}
                      >
                        <img src={boogeymenData[0].image} alt="Offender" className="w-full h-full object-cover" />
                      </div>
                    </div>
                  )}
                  
                  {(selectedOffenderId === null || selectedOffenderId === 2) && (
                    <div className="absolute top-[45%] left-[60%] z-10">
                      <div 
                        className={`w-12 h-12 rounded-full flex items-center justify-center 
                                   ${selectedOffenderId === 2 ? 'border-4' : 'border-2'} 
                                   border-amber-500 shadow-lg cursor-pointer 
                                   ${selectedOffenderId === 2 ? 'animate-bounce' : ''} 
                                   overflow-hidden`}
                        onClick={() => toggleOffenderHighlight(2)}
                      >
                        <img src={boogeymenData[1].image} alt="Offender" className="w-full h-full object-cover" />
                      </div>
                    </div>
                  )}
                  
                  {(selectedOffenderId === null || selectedOffenderId === 3) && (
                    <div className="absolute top-[65%] left-[20%] z-10">
                      <div 
                        className={`w-12 h-12 rounded-full flex items-center justify-center 
                                   ${selectedOffenderId === 3 ? 'border-4' : 'border-2'} 
                                   border-green-500 shadow-lg cursor-pointer 
                                   ${selectedOffenderId === 3 ? 'animate-bounce' : ''} 
                                   overflow-hidden`}
                        onClick={() => toggleOffenderHighlight(3)}
                      >
                        <img src={boogeymenData[2].image} alt="Offender" className="w-full h-full object-cover" />
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
            
            {/* Safety Reports Section */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-bold text-gray-800">
                  {viewMode === 'boogeyman' && (
                    <span className="flex items-center">
                      <AlertTriangle className="h-5 w-5 mr-2 text-red-500" />
                      Boogeyman Reports
                    </span>
                  )}
                  {viewMode === 'good-guys' && (
                    <span className="flex items-center">
                      <Heart className="h-5 w-5 mr-2 text-green-500" />
                      Good Guy Reports
                    </span>
                  )}
                  {viewMode === 'all' && (
                    <span className="flex items-center">
                      <Shield className="h-5 w-5 mr-2 text-purple-500" />
                      All Safety Reports
                    </span>
                  )}
                </h2>
              </div>
              
              {/* Filtering and Sorting Controls */}
              <div className={`flex flex-wrap gap-3 mb-4 border-b ${highContrastMode ? 'border-gray-500' : 'border-gray-100'} pb-3`}>
                <div className="flex w-full justify-between items-center mb-2">
                  <div className="flex gap-3">
                    {/* Display Mode */}
                    <div className={`flex rounded-md overflow-hidden border ${highContrastMode ? 'border-gray-700' : 'border-gray-200'}`}>
                      <button 
                        className={`px-3 py-1.5 text-xs font-medium flex items-center ${displayMode === 'list' 
                          ? (highContrastMode ? 'bg-purple-700 text-white' : 'bg-purple-100 text-purple-700') 
                          : (highContrastMode ? 'bg-gray-100 text-gray-900' : 'bg-white text-gray-600')}`}
                        onClick={() => setDisplayMode('list')}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                        </svg>
                        List
                      </button>
                      <button 
                        className={`px-3 py-1.5 text-xs font-medium flex items-center ${displayMode === 'thumbnails' 
                          ? (highContrastMode ? 'bg-purple-700 text-white' : 'bg-purple-100 text-purple-700') 
                          : (highContrastMode ? 'bg-gray-100 text-gray-900' : 'bg-white text-gray-600')}`}
                        onClick={() => setDisplayMode('thumbnails')}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                        </svg>
                        Thumbnails
                      </button>
                    </div>
                    
                    {/* Sort By */}
                    <Select value={sortBy} onValueChange={(value) => setSortBy(value as any)}>
                      <SelectTrigger className={`h-8 text-xs ${highContrastMode ? 'border-gray-700 bg-gray-50 text-black' : 'border-gray-200 bg-white'} w-[130px]`}>
                        <SelectValue placeholder="Sort by" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="recent">Most Recent</SelectItem>
                        <SelectItem value="danger">Danger Level</SelectItem>
                        <SelectItem value="reports">Report Count</SelectItem>
                      </SelectContent>
                    </Select>
                    
                    {/* Filter By */}
                    <Select value={filterBy} onValueChange={(value) => setFilterBy(value as any)}>
                      <SelectTrigger className={`h-8 text-xs ${highContrastMode ? 'border-gray-700 bg-gray-50 text-black' : 'border-gray-200 bg-white'} w-[130px]`}>
                        <SelectValue placeholder="Filter by" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Reports</SelectItem>
                        <SelectItem value="scared">Feels: Scared</SelectItem>
                        <SelectItem value="threatened">Feels: Threatened</SelectItem>
                        <SelectItem value="emergency">Emergency</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {/* Accessibility toggle */}
                    <button 
                      onClick={toggleHighContrastMode}
                      className={`flex items-center justify-center rounded-md px-2 h-8 text-xs ${
                        highContrastMode 
                          ? 'bg-amber-200 text-gray-800 border border-gray-600' 
                          : 'bg-gray-100 text-gray-700 border border-gray-200'
                      }`}
                      title="Toggle high contrast mode"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                      {highContrastMode ? 'Standard' : 'High Contrast'}
                    </button>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {/* Safety Tips Button */}
                    <Select value="safety" onValueChange={(value) => {
                      if (value === "safety") setShowSafetyRecommendation(true);
                    }}>
                      <SelectTrigger className={`h-8 text-xs ${highContrastMode ? 'border-gray-700 bg-blue-600 text-white' : 'border-blue-200 bg-blue-50 text-blue-700'} w-[160px]`}>
                        <SelectValue placeholder="Safety Tips" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="safety">View Safety Tips</SelectItem>
                      </SelectContent>
                    </Select>
                    
                    {/* Submit Report Button - Green and Slightly Larger */}
                    <Button 
                      className={`h-9 ${highContrastMode ? 'bg-green-700 text-white border border-green-900' : 'bg-green-600 hover:bg-green-700 text-white'} px-4 text-xs font-medium`}
                      onClick={() => setShowReportForm(true)}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                      Submit Report
                    </Button>
                    
                    {/* Report Form Dialog */}
                    <Dialog open={showReportForm} onOpenChange={setShowReportForm}>
                      <DialogContent className={`sm:max-w-md ${highContrastMode ? 'bg-gray-100 border-gray-800' : 'bg-white'}`}>
                        <DialogHeader>
                          <DialogTitle className="text-lg font-semibold">Submit Offender Report</DialogTitle>
                        </DialogHeader>
                        
                        <div className="grid gap-4 py-4">
                          <div className="grid gap-2">
                            <Label htmlFor="name">Person's Name (if known)</Label>
                            <Input 
                              id="name" 
                              name="name"
                              placeholder="Unknown Person" 
                              value={reportForm.name}
                              onChange={handleFormChange}
                              className={highContrastMode ? 'bg-white border-gray-600' : ''}
                            />
                          </div>
                          
                          <div className="grid gap-2">
                            <Label htmlFor="location">Location</Label>
                            <Input 
                              id="location" 
                              name="location"
                              placeholder="Where did you see this person?" 
                              value={reportForm.location}
                              onChange={handleFormChange}
                              className={highContrastMode ? 'bg-white border-gray-600' : ''}
                              required
                            />
                          </div>
                          
                          <div className="grid gap-2">
                            <Label htmlFor="description">Description</Label>
                            <Textarea 
                              id="description" 
                              name="description"
                              placeholder="Describe the person's appearance" 
                              value={reportForm.description}
                              onChange={handleFormChange}
                              className={highContrastMode ? 'bg-white border-gray-600' : ''}
                              required
                            />
                          </div>
                          
                          <div className="grid gap-2">
                            <Label htmlFor="activity">What was this person doing?</Label>
                            <Textarea 
                              id="activity" 
                              name="activity"
                              placeholder="Describe their activity, job, behavior (e.g., driving, working as a waiter, loitering, leering, etc.)" 
                              value={reportForm.activity}
                              onChange={handleFormChange}
                              className={highContrastMode ? 'bg-white border-gray-600' : ''}
                              required
                            />
                          </div>
                          
                          <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                              <Label htmlFor="feelsLike">How did it make you feel?</Label>
                              <Select name="feelsLike" value={reportForm.feelsLike} onValueChange={(value) => setReportForm(prev => ({...prev, feelsLike: value}))}>
                                <SelectTrigger className={highContrastMode ? 'bg-white border-gray-600' : ''}>
                                  <SelectValue placeholder="Select feeling" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="Uncomfortable">Uncomfortable</SelectItem>
                                  <SelectItem value="Scared">Scared</SelectItem>
                                  <SelectItem value="Threatened">Threatened</SelectItem>
                                  <SelectItem value="Scared/Uncomfortable">Scared/Uncomfortable</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            
                            <div className="grid gap-2">
                              <Label htmlFor="category">Category</Label>
                              <Select name="category" value={reportForm.category} onValueChange={(value) => setReportForm(prev => ({...prev, category: value}))}>
                                <SelectTrigger className={highContrastMode ? 'bg-white border-gray-600' : ''}>
                                  <SelectValue placeholder="Select category" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="Verbal Harassment">Verbal Harassment</SelectItem>
                                  <SelectItem value="Following/Stalking">Following/Stalking</SelectItem>
                                  <SelectItem value="Aggressive Behavior">Aggressive Behavior</SelectItem>
                                  <SelectItem value="Suspicious Activity">Suspicious Activity</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                        </div>
                        
                        <DialogFooter className="flex justify-between sm:justify-end gap-2">
                          <Button variant="outline" onClick={() => setShowReportForm(false)}>
                            Cancel
                          </Button>
                          <Button 
                            className={highContrastMode ? 'bg-green-700 text-white' : 'bg-green-600 text-white'} 
                            onClick={() => {
                              // In a real app, we would submit to a backend
                              // Here we're just going to simulate adding to the list
                              const newReport = {
                                id: Math.max(...boogeymenData.map(b => b.id)) + 1,
                                image: "https://randomuser.me/api/portraits/lego/1.jpg", 
                                name: reportForm.name || "Unknown Person",
                                lastSeen: new Date().toISOString(),
                                lastLocation: reportForm.location,
                                description: reportForm.description,
                                dangerLevel: "Medium",
                                reportCount: 1,
                                feelsLike: reportForm.feelsLike,
                                actualCategory: reportForm.category,
                                activityType: reportForm.activity, // The new field
                                reportType: "standard",
                                category: reportForm.category,
                                verified: false
                              };
                              
                              // Add to the local data (in a real app this would happen after API call)
                              boogeymenData.push(newReport);
                              
                              // Reset form & close dialog
                              setReportForm({
                                name: '',
                                location: '',
                                description: '',
                                activity: '',
                                feelsLike: 'Uncomfortable',
                                category: 'Verbal Harassment'
                              });
                              setShowReportForm(false);
                            }}
                          >
                            Submit Report
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </div>
              
              <div className={displayMode === 'list' ? 'space-y-4' : 'grid grid-cols-3 gap-3'}>
                {boogeymenData
                  .filter(boogeyman => {
                    // Apply filter criteria
                    // Always show all reports when not filtering
                    if (filterBy === "all") return true;
                    
                    // Check for "Scared" feeling, including in combined feelings like "Scared/Uncomfortable"
                    if (filterBy === "scared" && 
                        (boogeyman.feelsLike === "Scared" || 
                         (typeof boogeyman.feelsLike === 'string' && 
                          (boogeyman.feelsLike.includes("Scared") || 
                           boogeyman.feelsLike.includes("Uncomfortable"))))) 
                      return true;
                      
                    // Check for "Threatened" feeling
                    if (filterBy === "threatened" && 
                        (boogeyman.feelsLike === "Threatened" || 
                         (typeof boogeyman.feelsLike === 'string' && 
                          boogeyman.feelsLike.includes("Threatened")))) 
                      return true;
                      
                    // Check for emergency reports
                    if (filterBy === "emergency" && boogeyman.reportType === "emergency") 
                      return true;
                      
                    return false;
                  })
                  .filter(boogeyman => {
                    // Apply offender selection filter
                    return selectedOffenderId ? boogeyman.id === selectedOffenderId : true;
                  })
                  .sort((a, b) => {
                    // Apply selected sort
                    if (sortBy === 'recent') {
                      return new Date(b.lastSeen).getTime() - new Date(a.lastSeen).getTime();
                    } 
                    if (sortBy === 'danger') {
                      // Map danger levels to numeric scores
                      const getDangerScore = (level: string): number => {
                        if (level === "High") return 3;
                        if (level === "Medium") return 2;
                        return 1; // Low or any other value
                      };
                      return getDangerScore(b.dangerLevel) - getDangerScore(a.dangerLevel);
                    }
                    if (sortBy === 'reports') {
                      return b.reportCount - a.reportCount;
                    }
                    return 0;
                  })
                  .map(boogeyman => (
                    <Card 
                      key={boogeyman.id} 
                      className={`overflow-hidden ${selectedOffenderId === boogeyman.id ? 'border-2 border-purple-500 shadow-lg' : ''}`}
                    >
                      <CardContent className="p-0">
                        {displayMode === 'list' ? (
                          <div className="grid grid-cols-[80px_1fr] sm:grid-cols-[100px_1fr]">
                            <div 
                              className={`${selectedOffenderId === boogeyman.id ? 'bg-purple-50' : 'bg-gray-100'} p-3 flex flex-col items-center justify-center relative`}
                            >
                              <div 
                                className={`w-12 h-12 rounded-full overflow-hidden ${selectedOffenderId === boogeyman.id ? 'ring-2 ring-purple-500' : 'bg-gray-200'} mb-1 cursor-pointer`}
                                onClick={() => toggleOffenderHighlight(boogeyman.id)}
                              >
                                <img src={boogeyman.image} alt={boogeyman.name} className="w-full h-full object-cover" />
                              </div>
                              <div className="text-xs text-center text-gray-600">{formatDate(boogeyman.lastSeen)}</div>
                              
                              {/* Zoom icon for list view */}
                              <div className="absolute top-1 left-1">
                                <button 
                                  onClick={() => setZoomedImageId(boogeyman.id)}
                                  className={`${highContrastMode ? 'bg-white border-2 border-black' : 'bg-white shadow-md'} rounded-full p-1 transform hover:scale-110 transition-all duration-200`}
                                  title="View full profile"
                                >
                                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-blue-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m4-3h-6" />
                                  </svg>
                                </button>
                              </div>
                            </div>
                            <div className="p-4">
                              <div className="flex items-start justify-between">
                                <div>
                                  <h3 className="font-semibold text-gray-900">{boogeyman.name}</h3>
                                  <p className="text-sm text-gray-600 mb-1">{boogeyman.lastLocation}</p>
                                </div>
                                <div>
                                  <Badge className={`${
                                    boogeyman.dangerLevel === "High" ? "bg-red-100 text-red-800 hover:bg-red-100" :
                                    boogeyman.dangerLevel === "Medium" ? "bg-amber-100 text-amber-800 hover:bg-amber-100" :
                                    "bg-blue-100 text-blue-800 hover:bg-blue-100"
                                  }`}>
                                    {boogeyman.dangerLevel} Risk
                                  </Badge>
                                </div>
                              </div>
                              
                              <p className="text-sm text-gray-700 mt-2 line-clamp-2">{boogeyman.description}</p>
                              
                              <div className="mt-3 flex flex-wrap gap-2">
                                <div className="bg-purple-50 px-2 py-1 rounded-md text-xs">
                                  <span className="font-medium text-purple-700">Feels Like:</span> {" "}
                                  <span className="text-purple-900">{boogeyman.feelsLike}</span>
                                </div>
                                <div className="bg-blue-50 px-2 py-1 rounded-md text-xs">
                                  <span className="font-medium text-blue-700">Actual Category:</span> {" "}
                                  <span className="text-blue-900">{boogeyman.actualCategory}</span>
                                </div>
                                {boogeyman.activityType && (
                                  <div className="bg-amber-50 px-2 py-1 rounded-md text-xs">
                                    <span className="font-medium text-amber-700">Activity:</span> {" "}
                                    <span className="text-amber-900">{boogeyman.activityType}</span>
                                  </div>
                                )}
                                {boogeyman.verified && (
                                  <div className="bg-green-50 px-2 py-1 rounded-md text-xs text-green-700">
                                    ✓ Police Verified
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className={`flex flex-col h-full shadow-sm rounded-sm ${highContrastMode ? 'bg-gray-50 border border-gray-400' : 'bg-white'}`} style={{minHeight: "140px"}}>
                            <div className="relative h-16">
                              <div className="w-full h-full overflow-hidden relative group">
                                <img 
                                  src={boogeyman.image} 
                                  alt={boogeyman.name} 
                                  className="w-full h-full object-contain"
                                />
                                <div className="absolute top-0 left-0 p-1">
                                  <button 
                                    onClick={() => setZoomedImageId(boogeyman.id)}
                                    className={`${highContrastMode ? 'bg-white border-2 border-black' : 'bg-white shadow-md'} rounded-full p-1 transform hover:scale-110 transition-all duration-200`}
                                    title="Click to see full profile"
                                  >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m4-3h-6" />
                                    </svg>
                                  </button>
                                </div>
                              </div>
                              <div 
                                className="absolute top-1 right-1 cursor-pointer" 
                                onClick={() => toggleOffenderHighlight(boogeyman.id)}
                              >
                                <Badge className={`${
                                  boogeyman.dangerLevel === "High" 
                                    ? (highContrastMode ? "bg-red-700 text-white border border-red-900" : "bg-red-100 text-red-800") 
                                    : boogeyman.dangerLevel === "Medium" 
                                      ? (highContrastMode ? "bg-amber-600 text-white border border-amber-800" : "bg-amber-100 text-amber-800") 
                                      : (highContrastMode ? "bg-blue-700 text-white border border-blue-900" : "bg-blue-100 text-blue-800")
                                } text-[9px] px-1 py-0`}>
                                  {boogeyman.dangerLevel}
                                </Badge>
                              </div>
                            </div>
                            <div className="p-1.5 flex-1">
                              <div className="flex justify-between items-start">
                                <div className="w-full">
                                  <h3 className={`font-medium text-xs truncate w-full ${highContrastMode ? 'text-black' : 'text-gray-900'}`}>{boogeyman.name}</h3>
                                  <p className={`text-[9px] ${highContrastMode ? 'text-gray-700' : 'text-gray-500'}`}>{formatDate(boogeyman.lastSeen)}</p>
                                </div>
                              </div>
                              <div className="mt-1 flex flex-wrap gap-0.5">
                                <Badge variant={highContrastMode ? "default" : "outline"} className={`text-[8px] px-1 py-0 h-3.5 ${
                                  highContrastMode ? 'bg-purple-700 text-white' : ''
                                }`}>
                                  {boogeyman.feelsLike}
                                </Badge>
                                {boogeyman.verified && (
                                  <Badge variant={highContrastMode ? "default" : "outline"} className={`text-[8px] px-1 py-0 h-3.5 ${
                                    highContrastMode ? 'bg-green-700 text-white' : 'bg-green-50 text-green-700 border-green-200'
                                  }`}>
                                    ✓
                                  </Badge>
                                )}
                              </div>
                              <p className={`text-[8px] mt-1 line-clamp-1 ${highContrastMode ? 'text-gray-900' : 'text-gray-600'}`}>{boogeyman.lastLocation}</p>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </div>
          </div>
          
          {/* RIGHT SECTION - 1/3 Width */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardContent className="p-4">
                <h2 className="text-lg font-bold text-green-600 mb-3">Good Guys</h2>
                <div className="bg-amber-50 border border-amber-200 rounded px-3 py-2 text-xs text-amber-800 mb-4">
                  <p className="font-medium">Disclaimer: All reports include both "Feels Like" and "Actual Category" designations</p>
                  <p className="mt-1">Reports may reflect emotional responses and personal interpretations. "Feels Like" shows how the individual felt, while "Actual Category" represents their assessment of the factual situation. Police verification is noted when available.</p>
                </div>
                
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-sm font-medium text-gray-700">Showing offenders:</h3>
                  {selectedOffenderId && (
                    <button 
                      className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded hover:bg-purple-200"
                      onClick={() => setSelectedOffenderId(null)}
                    >
                      Show All
                    </button>
                  )}
                </div>
                
                <div className="space-y-4">
                  {boogeymenData
                    .sort((a, b) => new Date(b.lastSeen).getTime() - new Date(a.lastSeen).getTime())
                    .filter(boogeyman => selectedOffenderId === null || selectedOffenderId === boogeyman.id)
                    .map(boogeyman => (
                      <div 
                        key={boogeyman.id} 
                        className={`flex gap-3 border-b border-gray-200 pb-3 relative
                                  ${selectedOffenderId === boogeyman.id ? 
                                    'bg-purple-50 rounded p-2 -mx-2 border border-purple-200 shadow-sm' : 
                                    'hover:bg-gray-50'}`}
                      >
                        <div className="flex-shrink-0">
                          <div 
                            className={`w-10 h-10 rounded-full overflow-hidden cursor-pointer
                                     ${selectedOffenderId === boogeyman.id ? 
                                       'ring-2 ring-purple-500' : 'bg-gray-200'}`}
                            onClick={() => toggleOffenderHighlight(boogeyman.id)}
                          >
                            <img src={boogeyman.image} alt={boogeyman.name} className="w-full h-full object-cover" />
                          </div>
                        </div>
                        
                        {/* Zoom button for recent offenders panel - positioned higher in the upper left corner */}
                        <div className="absolute top-[-8px] left-[-14px]">
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              setZoomedImageId(boogeyman.id);
                            }}
                            className={`${highContrastMode ? 'bg-white border-2 border-black' : 'bg-white shadow-md'} rounded-full p-1 transform hover:scale-110 transition-all duration-200`}
                            title="View full profile"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-blue-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m4-3h-6" />
                            </svg>
                          </button>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between">
                            <p className={`font-medium text-sm ${selectedOffenderId === boogeyman.id ? 
                                         'text-purple-900' : 'text-gray-900'} truncate`}>
                              {boogeyman.name}
                            </p>
                            <p className="text-xs text-gray-500">{formatDate(boogeyman.lastSeen)}</p>
                          </div>
                          <p className="text-xs text-gray-600 truncate">{boogeyman.lastLocation}</p>
                          <div className="mt-1 flex flex-wrap gap-1">
                            <div className="bg-purple-50 px-1.5 py-0.5 rounded text-[10px] text-purple-700">
                              Feels Like: {boogeyman.feelsLike}
                            </div>
                            <div className="bg-blue-50 px-1.5 py-0.5 rounded text-[10px] text-blue-700">
                              Category: {boogeyman.actualCategory}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
                
                <div className="mt-6">
                  <Button 
                    variant="outline" 
                    className="w-full text-purple-600 border-purple-300"
                    onClick={() => setSelectedOffenderId(null)}
                  >
                    View All Offenders
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BoogeymanFixed;