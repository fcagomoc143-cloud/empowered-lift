import { useState, useEffect } from 'react';
import { useLocation, Link } from 'wouter';
import { 
  Home, 
  BarChart2, 
  User, 
  Award, 
  ShieldCheck, 
  AlertTriangle, 
  Users, 
  Bell, 
  Eye,
  ChevronRight,
  ChevronLeft,
  MessageCircle,
  Settings,
  Heart,
  Activity,
  Shield,
  MapPin,
  Calendar,
  BookOpen,
  HelpCircle,
  Info,
  Zap,
  Lock,
  Coffee
} from 'lucide-react';

interface NavItem {
  icon: React.ElementType;
  label: string;
  path?: string;
  onClick?: () => void;
  isExpanded?: boolean;
  subItems?: NavItem[];
  badge?: number | string;
  special?: boolean;
  emergency?: boolean;
}

const ExpandableSidebar = () => {
  const [location] = useLocation();
  const [expanded, setExpanded] = useState(false);
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});
  
  // Toggle sidebar expansion
  const toggleSidebar = () => {
    setExpanded(!expanded);
  };
  
  // Toggle submenu expansion
  const toggleSubMenu = (label: string) => {
    setExpandedItems(prev => ({
      ...prev,
      [label]: !prev[label]
    }));
  };
  
  // Navigation structure with nested items
  const navigationItems: NavItem[] = [
    {
      icon: Home,
      label: "Home",
      path: "/",
    },
    {
      icon: AlertTriangle,
      label: "Safety",
      isExpanded: false,
      subItems: [
        {
          icon: AlertTriangle,
          label: "Stranger Danger",
          path: "/safety-reports",
          special: true
        },
        {
          icon: ShieldCheck,
          label: "Good Guys",
          path: "/good-guys",
          special: true
        },
        {
          icon: Shield,
          label: "Community Safety",
          path: "/girls-up",
          special: true
        },
        {
          icon: Eye,
          label: "EYES ON",
          path: "/eyes-on",
          special: true
        },
        {
          icon: MapPin,
          label: "Safe Routes",
          path: "/safe-routes"
        },
        {
          icon: MapPin,
          label: "Emergency Tracking",
          path: "/emergency-tracking",
          special: true
        }
      ]
    },
    {
      icon: MessageCircle,
      label: "Communication",
      subItems: [
        {
          icon: MessageCircle,
          label: "Community Chat",
          path: "/chat"
        },
        {
          icon: Users,
          label: "Community",
          path: "/users",
          special: true
        },
        {
          icon: Bell,
          label: "Notifications",
          path: "/notifications",
          badge: 3
        }
      ]
    },
    {
      icon: Activity,
      label: "Health",
      subItems: [
        {
          icon: Activity,
          label: "Stats",
          path: "/stats"
        },
        {
          icon: Heart,
          label: "Well-being",
          path: "/wellbeing"
        },
        {
          icon: Heart,
          label: "Mood Safety",
          path: "/mood-safety",
          special: true
        },
        {
          icon: Calendar,
          label: "Schedule",
          path: "/schedule"
        }
      ]
    },
    {
      icon: Award,
      label: "Goals & Achievements",
      path: "/achievements"
    },
    {
      icon: User,
      label: "Profile",
      path: "/profile"
    },
    {
      icon: Settings,
      label: "Settings",
      path: "/settings"
    },
    {
      icon: HelpCircle,
      label: "Help & Support",
      subItems: [
        {
          icon: BookOpen,
          label: "Guides",
          path: "/guides"
        },
        {
          icon: Info,
          label: "About",
          path: "/about"
        },
        {
          icon: HelpCircle,
          label: "FAQs",
          path: "/faqs"
        }
      ]
    },
    {
      icon: Bell,
      label: "SOS",
      emergency: true,
      onClick: () => {
        alert("SOS Activated! Emergency services have been notified.");
      }
    }
  ];
  
  // Check if a path is active
  const isActive = (path?: string) => {
    if (!path) return false;
    return location === path;
  };
  
  // Render a navigation item
  const renderNavItem = (item: NavItem, level = 0) => {
    // Determine if the item or any of its children is active
    const active = isActive(item.path) || (item.subItems?.some(subItem => isActive(subItem.path)) ?? false);
    
    // Determine if the submenu is expanded
    const isSubmenuExpanded = expandedItems[item.label] || active;
    
    return (
      <div key={item.label} className="mb-1">
        {/* Item itself */}
        <div 
          className={`flex items-center py-2 px-3 rounded-md cursor-pointer text-sm
            ${active ? 'bg-primary/10 text-primary font-medium' : 
              item.emergency ? 'text-red-600 hover:bg-red-50' : 
              item.special ? 'text-pink-600 hover:bg-pink-50' : 
              'text-gray-700 hover:bg-gray-100'}
            ${level > 0 ? 'ml-4' : ''}
          `}
          onClick={() => {
            if (item.onClick) {
              item.onClick();
            } else if (item.path) {
              // Navigate to the path
              window.location.href = item.path;
            } else if (item.subItems) {
              // Toggle submenu
              toggleSubMenu(item.label);
            }
          }}
        >
          <item.icon className="h-4 w-4 mr-2" />
          
          {/* Only show label when expanded */}
          {expanded && (
            <span className="flex-1">{item.label}</span>
          )}
          
          {/* Badge if any */}
          {expanded && item.badge && (
            <span className="bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
              {item.badge}
            </span>
          )}
          
          {/* Chevron for submenu items */}
          {expanded && item.subItems && (
            <ChevronRight 
              className={`h-4 w-4 ml-1 transition-transform ${isSubmenuExpanded ? 'rotate-90' : ''}`} 
            />
          )}
        </div>
        
        {/* Render subitems if expanded */}
        {expanded && item.subItems && isSubmenuExpanded && (
          <div className="ml-4 mt-1 space-y-1">
            {item.subItems.map(subItem => renderNavItem(subItem, level + 1))}
          </div>
        )}
      </div>
    );
  };
  
  return (
    <div 
      className={`fixed left-0 top-0 bottom-0 bg-white shadow-md transition-all duration-300 z-40 pt-20 ${
        expanded ? 'w-64' : 'w-12'
      }`}
    >
      {/* Toggle button */}
      <button
        className="absolute right-[-12px] top-1/2 transform -translate-y-1/2 bg-white rounded-full p-1 shadow-md z-50"
        onClick={toggleSidebar}
      >
        {expanded ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
      </button>
      
      {/* Navigation items */}
      <div className="p-2 h-full overflow-y-auto">
        {navigationItems.map(item => renderNavItem(item))}
      </div>
    </div>
  );
};

export default ExpandableSidebar;