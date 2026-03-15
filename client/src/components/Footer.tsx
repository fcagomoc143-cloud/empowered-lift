import { FC } from 'react';
import { Home, BarChart2, User, Award, ShieldCheck } from 'lucide-react';
import { useLocation } from 'wouter';
import './Footer.css'; // Import the CSS file

const Footer: FC = () => {
  const [location, navigate] = useLocation();

  const getButtonClass = (path: string) => {
    return location === path ? 'app-footer-active' : 'app-footer-inactive';
  };

  return (
    <footer className="app-footer">
      <div className="app-footer-container">
        <button 
          className="app-footer-button"
          onClick={() => navigate('/')}
          aria-label="Home"
        >
          <Home className={`app-footer-icon h-5 w-5 ${getButtonClass('/')}`} />
          <span className={`app-footer-text ${getButtonClass('/')}`}>Home</span>
        </button>
        
        <button 
          className="app-footer-button"
          onClick={() => navigate('/stats')}
          aria-label="Stats"
        >
          <BarChart2 className={`app-footer-icon h-5 w-5 ${getButtonClass('/stats')}`} />
          <span className={`app-footer-text ${getButtonClass('/stats')}`}>Stats</span>
        </button>
        
        <button 
          className="app-footer-button"
          onClick={() => navigate('/achievements')}
          aria-label="Achievements"
        >
          <Award className={`app-footer-icon h-5 w-5 ${getButtonClass('/achievements')}`} />
          <span className={`app-footer-text ${getButtonClass('/achievements')}`}>Goals</span>
        </button>
        
        <button 
          className="app-footer-button"
          onClick={() => navigate('/girls-up')}
          aria-label="Girls Up Safety"
        >
          <ShieldCheck className={`app-footer-icon h-5 w-5 ${location.includes('/girls-up') ? 'app-footer-safety' : 'app-footer-inactive'}`} />
          <span className={`app-footer-text ${location.includes('/girls-up') ? 'app-footer-safety' : 'app-footer-inactive'}`}>Safety</span>
        </button>
        
        <button 
          className="app-footer-button"
          onClick={() => navigate('/profile')}
          aria-label="Profile"
        >
          <User className={`app-footer-icon h-5 w-5 ${getButtonClass('/profile')}`} />
          <span className={`app-footer-text ${getButtonClass('/profile')}`}>Profile</span>
        </button>
      </div>
    </footer>
  );
};

export default Footer;
