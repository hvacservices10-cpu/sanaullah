'use client';
import { useEffect, useRef, useState } from 'react';

export default function JourneyLine() {
  const pathRef = useRef<SVGPathElement>(null);
  const [pathLength, setPathLength] = useState(0);
  const [drawLength, setDrawLength] = useState(0);

  useEffect(() => {
    if (pathRef.current) {
      setPathLength(pathRef.current.getTotalLength());
    }
    
    const handleResize = () => {
      if (pathRef.current) setPathLength(pathRef.current.getTotalLength());
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      // Calculate scroll progress (0 to 1)
      const scrollY = window.scrollY;
      const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = windowHeight > 0 ? Math.min(Math.max(scrollY / windowHeight, 0), 1) : 0;
      
      if (pathLength > 0) {
        setDrawLength(progress * pathLength);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    // Initial call with a slight delay to ensure rendering is complete
    setTimeout(handleScroll, 100);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathLength]);

  return (
    <div 
      style={{ 
        position: 'fixed', 
        top: 0, 
        left: '2%', 
        bottom: 0, 
        width: '40px', 
        zIndex: 0, 
        pointerEvents: 'none',
        display: 'flex',
        justifyContent: 'center',
        opacity: 0.6
      }}
      className="journey-line-container"
    >
      <svg 
        width="100%" 
        height="100%" 
        viewBox="0 0 40 1000" 
        preserveAspectRatio="none"
      >
        {/* Background track (faint) */}
        <path
          d="M 20,0 
             C 40,100 0,200 20,300 
             C 40,400 0,500 20,600 
             C 40,700 0,800 20,900 
             C 40,950 20,1000 20,1000"
          fill="none"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="3"
        />
        {/* Animated drawing line */}
        <path
          ref={pathRef}
          d="M 20,0 
             C 40,100 0,200 20,300 
             C 40,400 0,500 20,600 
             C 40,700 0,800 20,900 
             C 40,950 20,1000 20,1000"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="3"
          strokeLinecap="round"
          style={{
            strokeDasharray: pathLength,
            strokeDashoffset: pathLength - drawLength,
            // Use ease-out for a smooth following effect
            transition: 'stroke-dashoffset 0.15s ease-out',
            filter: 'drop-shadow(0 0 6px rgba(216,254,0,0.4))'
          }}
        />
      </svg>

      <style>{`
        @media (max-width: 768px) {
          .journey-line-container { display: none !important; }
        }
      `}</style>
    </div>
  );
}
