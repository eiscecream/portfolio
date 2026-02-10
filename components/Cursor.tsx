
import React, { useEffect, useState } from 'react';

const Cursor: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      
      const target = e.target as HTMLElement;
      // Check if target or parent is interactive
      const isClickable = 
        target.closest('button') || 
        target.closest('a') || 
        window.getComputedStyle(target).cursor === 'pointer';
        
      setIsPointer(!!isClickable);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      {/* Central white dot */}
      <div 
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-white rounded-full pointer-events-none z-[9999] transition-transform duration-75 ease-out"
        style={{ transform: `translate3d(${position.x - 3}px, ${position.y - 3}px, 0)` }}
      />
      {/* Outer white circle */}
      <div 
        className={`fixed top-0 left-0 border border-white/50 rounded-full pointer-events-none z-[9998] transition-all duration-500 ease-out ${isPointer ? 'w-14 h-14 -translate-x-7 -translate-y-7 bg-white/10' : 'w-8 h-8 -translate-x-4 -translate-y-4'}`}
        style={{ 
          transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
          left: 0,
          top: 0
        }}
      />
    </>
  );
};

export default Cursor;
