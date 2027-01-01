import React, { useState, useEffect, Suspense, lazy } from 'react';
import Lenis from 'lenis';
import MainLandingPage from './components/MainLandingPage';

const FlightScene = lazy(() => import('./components/FlightScene'));
const HUD = lazy(() => import('./components/HUD'));
const TerminalModal = lazy(() => import('./components/TerminalModal'));
const FallbackPage = lazy(() => import('./components/FallbackPage'));

function App() {
  const [viewState, setViewState] = useState('landing'); // landing, flight, fallback
  const [activeSection, setActiveSection] = useState(null);
  const [visitedStations, setVisitedStations] = useState(new Set());
  
  // HUD State
  const [hudData, setHudData] = useState({
    position: { x: 0, y: 0, z: 0 },
    velocity: 0,
    nearestStation: null
  });

  const handleHUDUpdate = (key, value) => {
    setHudData(prev => ({ ...prev, [key]: value }));
  };

  const handleDock = (stationId) => {
    setVisitedStations(prev => new Set(prev).add(stationId));
    setActiveSection(stationId);
  };

  const closeDock = () => {
    setActiveSection(null);
  };

  // Prevent scroll when in flight mode
  useEffect(() => {
    if (viewState === 'flight') {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [viewState]);

  // Smooth scrolling for scrollable views (landing + fallback), disabled in 3D flight view
  useEffect(() => {
    if (viewState === 'flight') return undefined;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.09,
      wheelMultiplier: 0.9,
      anchors: true,
      stopInertiaOnNavigate: true,
    });

    return () => lenis.destroy();
  }, [viewState]);

  if (viewState === 'landing') {
    return <MainLandingPage onLaunch3D={() => setViewState('flight')} />;
  }

  if (viewState === 'fallback') {
    return (
      <div className="min-h-screen pb-12 relative">
        <button 
          onClick={() => setViewState('landing')}
          className="fixed top-4 left-4 bg-[var(--color-terminal-bg)] border border-[var(--color-terminal-border)] px-4 py-2 rounded text-xs font-mono hover:text-accent hover:border-accent transition-colors z-50 backdrop-blur-sm"
        >
          &lt; ABORT TO MAIN
        </button>
        <Suspense fallback={<div className="w-full h-screen flex items-center justify-center bg-[var(--color-bg)] font-mono text-accent">INITIALIZING DOCS...</div>}>
          <FallbackPage />
        </Suspense>
      </div>
    );
  }

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Return to Portfolio Landing Button */}
      <button 
        onClick={() => setViewState('landing')}
        className="fixed top-4 left-4 z-50 bg-[#1B1F26]/90 border border-[#00f0ff]/50 text-[#00f0ff] hover:bg-[#00f0ff]/20 font-mono text-xs px-3 py-1.5 rounded backdrop-blur-md transition-all flex items-center gap-1.5 shadow-[0_0_10px_rgba(0,240,255,0.2)] cursor-pointer"
      >
        &lt; EXIT TO PORTFOLIO
      </button>

      <Suspense fallback={<div className="w-full h-screen flex items-center justify-center bg-[var(--color-bg)] font-mono text-accent tracking-widest text-lg glow-text animate-pulse">INITIALIZING FLIGHT SYSTEMS...</div>}>
        <FlightScene onHUDUpdate={handleHUDUpdate} onDock={handleDock} />
        
        {!activeSection && (
          <HUD 
            position={hudData.position}
            velocity={hudData.velocity}
            nearestStation={hudData.nearestStation}
            stationsVisited={visitedStations.size}
            totalStations={6}
            onSkip={() => setViewState('fallback')}
          />
        )}
        
        {activeSection && (
          <TerminalModal 
            activeSection={activeSection} 
            onClose={closeDock} 
          />
        )}
      </Suspense>
    </div>
  );
}

export default App;
