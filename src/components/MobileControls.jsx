import React, { useRef, useState, useCallback } from 'react';
import useGameStore from '../store/gameStore';

/**
 * Mobile joystick controls
 * Provides touch-based movement input
 */
export default function MobileControls() {
  const { gameStarted, gameOver, setMovement } = useGameStore();
  const joystickRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [knobPosition, setKnobPosition] = useState({ x: 0, y: 0 });
  
  const joystickSize = 120;
  const knobSize = 50;
  const maxDistance = (joystickSize - knobSize) / 2;
  
  // Calculate movement from touch position
  const handleMove = useCallback((clientX, clientY) => {
    if (!joystickRef.current) return;
    
    const rect = joystickRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    let deltaX = clientX - centerX;
    let deltaY = clientY - centerY;
    
    // Limit to max distance
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    if (distance > maxDistance) {
      deltaX = (deltaX / distance) * maxDistance;
      deltaY = (deltaY / distance) * maxDistance;
    }
    
    setKnobPosition({ x: deltaX, y: deltaY });
    
    // Normalize to -1 to 1 range
    const normalizedX = deltaX / maxDistance;
    const normalizedY = deltaY / maxDistance;
    
    setMovement({ x: normalizedX, z: normalizedY });
  }, [maxDistance, setMovement]);
  
  // Touch start
  const handleTouchStart = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
    const touch = e.touches[0];
    handleMove(touch.clientX, touch.clientY);
  }, [handleMove]);
  
  // Touch move
  const handleTouchMove = useCallback((e) => {
    if (!isDragging) return;
    e.preventDefault();
    const touch = e.touches[0];
    handleMove(touch.clientX, touch.clientY);
  }, [isDragging, handleMove]);
  
  // Touch end
  const handleTouchEnd = useCallback(() => {
    setIsDragging(false);
    setKnobPosition({ x: 0, y: 0 });
    setMovement({ x: 0, z: 0 });
  }, [setMovement]);
  
  // Don't show on desktop or when game not active
  if (!gameStarted || gameOver) return null;
  
  // Simple device detection
  const isMobile = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  if (!isMobile) return null;

  return (
    <div className="fixed bottom-8 left-8 z-40">
      {/* Joystick base */}
      <div
        ref={joystickRef}
        className="relative rounded-full bg-white/20 backdrop-blur-sm border-2 border-white/30"
        style={{
          width: joystickSize,
          height: joystickSize,
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
      >
        {/* Joystick knob */}
        <div
          className="absolute rounded-full bg-white/60 shadow-lg"
          style={{
            width: knobSize,
            height: knobSize,
            left: '50%',
            top: '50%',
            transform: `translate(calc(-50% + ${knobPosition.x}px), calc(-50% + ${knobPosition.y}px))`,
            transition: isDragging ? 'none' : 'transform 0.2s ease-out',
          }}
        />
      </div>
    </div>
  );
}
