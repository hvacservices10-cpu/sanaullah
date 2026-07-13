'use client';
import React, { useMemo, useEffect, useState } from 'react';

// Helper to generate random box shadows
const generateBoxShadows = (n: number) => {
  let value = `${Math.floor(Math.random() * 2000)}px ${Math.floor(Math.random() * 2000)}px #FFF`;
  for (let i = 2; i <= n; i++) {
    value += `, ${Math.floor(Math.random() * 2000)}px ${Math.floor(Math.random() * 2000)}px #FFF`;
  }
  return value;
};

export function ParallaxStars({ speed = 1 }: { speed?: number }) {
  const [mounted, setMounted] = useState(false);
  
  // Memoize shadows so they don't regenerate on re-renders
  const shadowsSmall = useMemo(() => generateBoxShadows(700), []);
  const shadowsMedium = useMemo(() => generateBoxShadows(200), []);
  const shadowsBig = useMemo(() => generateBoxShadows(100), []);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0, pointerEvents: 'none' }}>
      <style>{`
        .bg-radial-space {
          background: radial-gradient(ellipse at bottom, rgba(27, 39, 53, 0.5) 0%, transparent 100%);
        }
        @keyframes animStar {
          from { transform: translateY(0px); }
          to { transform: translateY(-2000px); }
        }
        
        .star-layer {
          position: absolute;
          left: 0;
          top: 0;
          background: transparent;
        }
        
        .star-layer::after {
          content: " ";
          position: absolute;
          top: 2000px;
          background: transparent;
        }

        .stars-small { width: 1px; height: 1px; animation: animStar ${50 / speed}s linear infinite; }
        .stars-small::after { width: 1px; height: 1px; box-shadow: inherit; }
        
        .stars-medium { width: 2px; height: 2px; animation: animStar ${100 / speed}s linear infinite; }
        .stars-medium::after { width: 2px; height: 2px; box-shadow: inherit; }
        
        .stars-big { width: 3px; height: 3px; animation: animStar ${150 / speed}s linear infinite; }
        .stars-big::after { width: 3px; height: 3px; box-shadow: inherit; }
      `}</style>

      {/* Background Gradient */}
      <div className="bg-radial-space" style={{ position: 'absolute', inset: 0 }} />

      {/* Stars Layer 1 (Small) */}
      <div 
        className="star-layer stars-small"
        style={{ boxShadow: shadowsSmall }}
      />

      {/* Stars Layer 2 (Medium) */}
      <div 
        className="star-layer stars-medium"
        style={{ boxShadow: shadowsMedium }}
      />

      {/* Stars Layer 3 (Big) */}
      <div 
        className="star-layer stars-big"
        style={{ boxShadow: shadowsBig }}
      />
    </div>
  );
}

export default ParallaxStars;
