import React, { useEffect, useState } from 'react';
import CornerNav from './components/CornerNav';
import MagneticCursor from './components/MagneticCursor';
import Hero from './components/Hero';
import RoomList from './components/RoomList';
import WellnessOrbit from './components/WellnessOrbit';
import DiningCurtain from './components/DiningCurtain';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className={`relative w-full min-h-screen bg-paper text-ink selection:bg-terracotta selection:text-paper ${!isMobile ? 'cursor-none' : ''}`}>
      {/* Noise Texture Overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 opacity-40 bg-noise mix-blend-overlay"></div>
      
      {!isMobile && <MagneticCursor />}
      <CornerNav />
      
      <main>
        <Hero />
        <RoomList />
        <WellnessOrbit />
        <DiningCurtain />
      </main>

      <Footer />
    </div>
  );
};

export default App;