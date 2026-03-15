import { useLocation } from 'wouter';
import { Home, BarChart2, User, Award, ShieldCheck } from 'lucide-react';

export default function FixedFooter() {
  const [location, navigate] = useLocation();

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        width: '100%',
        backgroundColor: '#ffffff',
        borderTop: '1px solid #e2e8f0',
        padding: '8px 0',
        zIndex: 100,
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        boxShadow: '0 -2px 10px rgba(0, 0, 0, 0.05)'
      }}
    >
      <button
        onClick={() => navigate('/')}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          background: 'none',
          border: 'none',
          color: location === '/' ? '#0f766e' : '#94a3b8',
          cursor: 'pointer'
        }}
      >
        <Home size={20} />
        <span style={{ fontSize: '12px', marginTop: '4px' }}>Home</span>
      </button>
      
      <button
        onClick={() => navigate('/stats')}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          background: 'none',
          border: 'none',
          color: location === '/stats' ? '#0f766e' : '#94a3b8',
          cursor: 'pointer'
        }}
      >
        <BarChart2 size={20} />
        <span style={{ fontSize: '12px', marginTop: '4px' }}>Stats</span>
      </button>
      
      <button
        onClick={() => navigate('/achievements')}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          background: 'none',
          border: 'none',
          color: location === '/achievements' ? '#0f766e' : '#94a3b8',
          cursor: 'pointer'
        }}
      >
        <Award size={20} />
        <span style={{ fontSize: '12px', marginTop: '4px' }}>Goals</span>
      </button>
      
      <button
        onClick={() => navigate('/girls-up')}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          background: 'none',
          border: 'none',
          color: location.includes('/girls-up') ? '#db2777' : '#94a3b8',
          cursor: 'pointer'
        }}
      >
        <ShieldCheck size={20} />
        <span style={{ fontSize: '12px', marginTop: '4px' }}>Safety</span>
      </button>
      
      <button
        onClick={() => navigate('/profile')}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          background: 'none',
          border: 'none',
          color: location === '/profile' ? '#0f766e' : '#94a3b8',
          cursor: 'pointer'
        }}
      >
        <User size={20} />
        <span style={{ fontSize: '12px', marginTop: '4px' }}>Profile</span>
      </button>
    </div>
  );
}