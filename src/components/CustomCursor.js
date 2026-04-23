import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      if (
        e.target.tagName === 'A' ||
        e.target.tagName === 'BUTTON' ||
        e.target.closest('button') ||
        e.target.closest('a')
      ) {
        setIsHovering(true);
      }
    };

    const handleMouseOut = () => {
      setIsHovering(false);
    };

    window.addEventListener('mousemove', updateMousePosition);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  return (
    <>
      {/* Main cursor */}
      <motion.div
        animate={{ x: position.x, y: position.y }}
        transition={{ delay: 0, duration: 0 }}
        className="fixed w-4 h-4 rounded-full border-2 border-purple-glow pointer-events-none z-[9999]"
        style={{ transform: 'translate(-50%, -50%)' }}
      />

      {/* Glow effect */}
      <motion.div
        animate={{
          x: position.x,
          y: position.y,
          scale: isHovering ? 2 : 1,
        }}
        transition={{ delay: 0.05, duration: 0.2 }}
        className="fixed w-8 h-8 rounded-full bg-purple-glow/20 pointer-events-none z-[9998]"
        style={{ transform: 'translate(-50%, -50%)' }}
      />
    </>
  );
};

export default CustomCursor;
