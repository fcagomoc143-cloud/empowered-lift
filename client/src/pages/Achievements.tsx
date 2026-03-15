import React from 'react';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import Gamification from '@/components/Gamification';
import SettingsModal from '@/components/modals/SettingsModal';
import { useState } from 'react';

const Achievements: React.FC = () => {
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  
  return (
    <div className="min-h-screen pb-20">
      <NavBar onSettingsClick={() => setIsSettingsModalOpen(true)} />
      
      {/* Settings Modal */}
      <SettingsModal 
        isOpen={isSettingsModalOpen} 
        onClose={() => setIsSettingsModalOpen(false)} 
      />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-6 text-center">Your Achievements & Progress</h1>
          <p className="text-center text-muted-foreground mb-8">
            Track your journey, earn rewards, and celebrate your successes with EmpowerLift
          </p>
          
          <Gamification />
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Achievements;