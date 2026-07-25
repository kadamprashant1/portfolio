import React, { useCallback, useRef, useState } from 'react';

/**
 * TouchControls — thumb-friendly on-screen flight controls.
 * Left thumb: D-pad for pitch/yaw.
 * Right thumb: ONE smart THRUST button — hold 0.5s to auto-upgrade to BOOST.
 */
const TouchControls = ({ onKeyDown, onKeyUp }) => {
  const boostTimerRef = useRef(null);
  const [thrustState, setThrustState] = useState('idle'); // 'idle' | 'thrust' | 'boost'

  const down = useCallback((key) => (e) => {
    e.preventDefault();
    onKeyDown(key);
  }, [onKeyDown]);

  const up = useCallback((key) => (e) => {
    e.preventDefault();
    onKeyUp(key);
  }, [onKeyUp]);

  // ── Smart THRUST/BOOST handlers ──
  const handleEngineDown = useCallback((e) => {
    e.preventDefault();
    onKeyDown('space');
    setThrustState('thrust');
    // After 500ms, upgrade to BOOST automatically
    boostTimerRef.current = setTimeout(() => {
      onKeyDown('shift');
      setThrustState('boost');
    }, 500);
  }, [onKeyDown]);

  const handleEngineUp = useCallback((e) => {
    e?.preventDefault();
    clearTimeout(boostTimerRef.current);
    onKeyUp('space');
    onKeyUp('shift');
    setThrustState('idle');
  }, [onKeyUp]);

  const dpadBtn =
    'select-none flex items-center justify-center rounded-xl font-mono font-bold border-2 ' +
    'bg-black/50 border-[rgba(0,240,255,0.4)] text-[#00f0ff] text-xl ' +
    'active:bg-[rgba(0,240,255,0.25)] active:scale-90 active:border-[rgba(0,240,255,0.9)] ' +
    'transition-all duration-75 touch-none cursor-pointer shadow-lg';

  // Engine button style changes based on thrust state
  const engineColors = {
    idle:   'bg-[rgba(0,240,255,0.08)]  border-[rgba(0,240,255,0.35)] text-[#00f0ff]',
    thrust: 'bg-[rgba(0,240,255,0.25)]  border-[rgba(0,240,255,0.9)]  text-[#00f0ff] scale-95',
    boost:  'bg-[rgba(255,100,0,0.35)]  border-[rgba(255,140,0,0.95)] text-[#ffaa00] scale-95',
  };

  const engineLabel = {
    idle:   { icon: '🚀', text: 'HOLD TO FLY' },
    thrust: { icon: '🚀', text: 'THRUST' },
    boost:  { icon: '⚡', text: 'BOOST!' },
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 pointer-events-none">
      <div className="flex justify-between items-end px-4 pb-5 pointer-events-auto">

        {/* ── LEFT THUMB: D-PAD ── */}
        <div className="flex flex-col items-center gap-2">
          <button className={`${dpadBtn} w-16 h-16`}
            onPointerDown={down('w')} onPointerUp={up('w')}
            onPointerCancel={up('w')} onPointerLeave={up('w')}
            aria-label="Pitch up">▲</button>

          <div className="flex gap-2">
            <button className={`${dpadBtn} w-16 h-16`}
              onPointerDown={down('a')} onPointerUp={up('a')}
              onPointerCancel={up('a')} onPointerLeave={up('a')}
              aria-label="Yaw left">◀</button>

            <button className={`${dpadBtn} w-16 h-16 text-xs bg-[rgba(0,240,255,0.08)]`}
              onPointerDown={down('e')} onPointerUp={up('e')}
              onPointerCancel={up('e')} aria-label="Dock">DOCK</button>

            <button className={`${dpadBtn} w-16 h-16`}
              onPointerDown={down('d')} onPointerUp={up('d')}
              onPointerCancel={up('d')} onPointerLeave={up('d')}
              aria-label="Yaw right">▶</button>
          </div>

          <button className={`${dpadBtn} w-16 h-16`}
            onPointerDown={down('s')} onPointerUp={up('s')}
            onPointerCancel={up('s')} onPointerLeave={up('s')}
            aria-label="Pitch down">▼</button>

          <span className="text-[10px] font-mono text-white/30 mt-1 tracking-widest">
            PITCH / YAW
          </span>
        </div>

        {/* ── RIGHT THUMB: SMART ENGINE BUTTON ── */}
        <div className="flex flex-col items-center gap-2">
          <button
            className={`select-none flex flex-col items-center justify-center rounded-2xl
              font-mono font-bold border-2 w-28 h-28 shadow-xl touch-none cursor-pointer
              transition-all duration-150 ${engineColors[thrustState]}`}
            onPointerDown={handleEngineDown}
            onPointerUp={handleEngineUp}
            onPointerCancel={handleEngineUp}
            onPointerLeave={handleEngineUp}
            aria-label="Engine"
          >
            <span className="text-4xl leading-none">{engineLabel[thrustState].icon}</span>
            <span className="text-[11px] tracking-widest mt-2">{engineLabel[thrustState].text}</span>
            {/* Boost charge progress ring */}
            {thrustState === 'thrust' && (
              <div className="absolute inset-0 rounded-2xl border-2 border-[#ffaa00] opacity-0 animate-ping" />
            )}
          </button>
          <span className="text-[10px] font-mono text-white/30 tracking-widest">
            {thrustState === 'boost' ? 'HOLD 0.5s = BOOST' : 'TAP & HOLD'}
          </span>
        </div>

      </div>
    </div>
  );
};

export default TouchControls;
