import { Home, BarChart2, User, Award, ShieldCheck } from 'lucide-react';
import { useLocation } from 'wouter';

export default function SimpleNav() {
  const [location, navigate] = useLocation();
  
  const navItems = [
    { icon: Home, text: 'Home', path: '/' },
    { icon: BarChart2, text: 'Stats', path: '/stats' },
    { icon: Award, text: 'Goals', path: '/achievements' },
    { icon: ShieldCheck, text: 'Safety', path: '/girls-up', special: true },
    { icon: User, text: 'Profile', path: '/profile' }
  ];

  return (
    <div className="w-full py-4 bg-white border-t border-gray-200 mt-8 mx-auto">
      <div className="container flex justify-around items-center max-w-screen-sm mx-auto">
        {navItems.map((item) => (
          <button 
            key={item.path}
            onClick={() => navigate(item.path)}
            className="flex flex-col items-center"
          >
            <item.icon 
              className={`h-5 w-5 mb-1 ${
                item.special && location.includes(item.path)
                  ? 'text-pink-600'
                  : location === item.path
                  ? 'text-primary'
                  : 'text-gray-500'
              }`} 
            />
            <span 
              className={`text-xs ${
                item.special && location.includes(item.path)
                  ? 'text-pink-600'
                  : location === item.path
                  ? 'text-primary'
                  : 'text-gray-500'
              }`}
            >
              {item.text}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}