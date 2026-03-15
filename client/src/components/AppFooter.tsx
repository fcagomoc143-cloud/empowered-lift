import { FC, useEffect, useState, CSSProperties } from 'react';
import { Home, BarChart2, User, Award, ShieldCheck } from 'lucide-react';
import { useLocation } from 'wouter';
import ReactDOM from 'react-dom';

// Styles directly applied to the component
const footerStyles: Record<string, CSSProperties> = {
  footer: {
    position: 'fixed',
    bottom: 0,
    left: 0,
    right: 0,
    width: '100%',
    backgroundColor: 'white',
    borderTop: '1px solid #e5e7eb',
    boxShadow: '0 -2px 10px rgba(0,0,0,0.05)',
    zIndex: 9999,
    padding: '10px 0',
    display: 'block'
  },
  container: {
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  button: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '4px 8px',
    outline: 'none',
  },
  iconActive: {
    marginBottom: '4px',
    color: 'var(--primary)',
  },
  iconInactive: {
    marginBottom: '4px',
    color: '#6b7280',
  },
  textActive: {
    fontSize: '12px',
    color: 'var(--primary)',
    fontWeight: 500,
  },
  textInactive: {
    fontSize: '12px',
    color: '#6b7280',
  },
  safetyIcon: {
    marginBottom: '4px',
    color: '#db2777',
  },
  safetyText: {
    fontSize: '12px',
    color: '#db2777',
    fontWeight: 500,
  }
};

const AppFooter: FC = () => {
  const [location, navigate] = useLocation();
  const [footerContainer, setFooterContainer] = useState<HTMLElement | null>(null);

  useEffect(() => {
    // Create the footer container if it doesn't exist
    let container = document.getElementById('app-footer-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'app-footer-container';
      document.body.appendChild(container);
    }
    setFooterContainer(container);

    // Add extra padding to body
    document.body.style.paddingBottom = '70px';

    return () => {
      // Cleanup
      document.body.style.paddingBottom = '';
    };
  }, []);

  const getIconStyle = (path: string) => {
    return location === path ? footerStyles.iconActive : footerStyles.iconInactive;
  };

  const getTextStyle = (path: string) => {
    return location === path ? footerStyles.textActive : footerStyles.textInactive;
  };

  const footerContent = (
    <footer style={footerStyles.footer}>
      <div style={footerStyles.container}>
        <button 
          style={footerStyles.button}
          onClick={() => navigate('/')}
          aria-label="Home"
        >
          <Home style={getIconStyle('/')} size={20} />
          <span style={getTextStyle('/')}>Home</span>
        </button>
        
        <button 
          style={footerStyles.button}
          onClick={() => navigate('/stats')}
          aria-label="Stats"
        >
          <BarChart2 style={getIconStyle('/stats')} size={20} />
          <span style={getTextStyle('/stats')}>Stats</span>
        </button>
        
        <button 
          style={footerStyles.button}
          onClick={() => navigate('/achievements')}
          aria-label="Achievements"
        >
          <Award style={getIconStyle('/achievements')} size={20} />
          <span style={getTextStyle('/achievements')}>Goals</span>
        </button>
        
        <button 
          style={footerStyles.button}
          onClick={() => navigate('/girls-up')}
          aria-label="Girls Up Safety"
        >
          <ShieldCheck 
            style={location.includes('/girls-up') ? footerStyles.safetyIcon : footerStyles.iconInactive} 
            size={20} 
          />
          <span style={location.includes('/girls-up') ? footerStyles.safetyText : footerStyles.textInactive}>
            Safety
          </span>
        </button>
        
        <button 
          style={footerStyles.button}
          onClick={() => navigate('/profile')}
          aria-label="Profile"
        >
          <User style={getIconStyle('/profile')} size={20} />
          <span style={getTextStyle('/profile')}>Profile</span>
        </button>
      </div>
    </footer>
  );

  // Use React Portal to render the footer outside of the normal flow
  return footerContainer ? ReactDOM.createPortal(footerContent, footerContainer) : null;
};

export default AppFooter;