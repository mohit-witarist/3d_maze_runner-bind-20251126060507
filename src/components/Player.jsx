import React, { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useSphere } from '@react-three/cannon';
import { Vector3 } from 'three';
import useGameStore from '../store/gameStore';

/**
 * Player component - A sphere that the user controls
 * Uses physics for realistic movement
 */
export default function Player() {
  const { movement, gameStarted } = useGameStore();
  const { camera } = useThree();
  
  // Track pressed keys
  const keys = useRef({ w: false, a: false, s: false, d: false });
  
  // Physics body for the player (sphere)
  const [ref, api] = useSphere(() => ({
    mass: 1,
    position: [0, 1, 0], // Start position
    args: [0.5], // Radius
    material: { friction: 0.1 },
    linearDamping: 0.9, // Slow down when no input
    angularDamping: 0.9,
  }));
  
  // Track velocity and position
  const velocity = useRef([0, 0, 0]);
  const position = useRef([0, 1, 0]);
  
  useEffect(() => {
    // Subscribe to velocity and position changes
    const unsubVel = api.velocity.subscribe((v) => (velocity.current = v));
    const unsubPos = api.position.subscribe((p) => (position.current = p));
    
    return () => {
      unsubVel();
      unsubPos();
    };
  }, [api]);
  
  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e) => {
      const key = e.key.toLowerCase();
      if (key === 'w' || key === 'arrowup') keys.current.w = true;
      if (key === 'a' || key === 'arrowleft') keys.current.a = true;
      if (key === 's' || key === 'arrowdown') keys.current.s = true;
      if (key === 'd' || key === 'arrowright') keys.current.d = true;
    };
    
    const handleKeyUp = (e) => {
      const key = e.key.toLowerCase();
      if (key === 'w' || key === 'arrowup') keys.current.w = false;
      if (key === 'a' || key === 'arrowleft') keys.current.a = false;
      if (key === 's' || key === 'arrowdown') keys.current.s = false;
      if (key === 'd' || key === 'arrowright') keys.current.d = false;
    };
    
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);
  
  // Game loop - Apply forces based on input
  useFrame(() => {
    if (!gameStarted) return;
    
    const speed = 8;
    let moveX = 0;
    let moveZ = 0;
    
    // Keyboard input
    if (keys.current.w) moveZ -= 1;
    if (keys.current.s) moveZ += 1;
    if (keys.current.a) moveX -= 1;
    if (keys.current.d) moveX += 1;
    
    // Combine with joystick input
    moveX += movement.x;
    moveZ += movement.z;
    
    // Normalize diagonal movement
    const length = Math.sqrt(moveX * moveX + moveZ * moveZ);
    if (length > 0) {
      moveX = (moveX / length) * speed;
      moveZ = (moveZ / length) * speed;
    }
    
    // Apply velocity
    api.velocity.set(moveX, velocity.current[1], moveZ);
    
    // Camera follows player (top-down with slight angle)
    const [px, py, pz] = position.current;
    camera.position.lerp(new Vector3(px, py + 12, pz + 8), 0.1);
    camera.lookAt(px, py, pz);
  });

  return (
    <mesh ref={ref} castShadow>
      {/* Player sphere */}
      <sphereGeometry args={[0.5, 32, 32]} />
      <meshStandardMaterial 
        color="#00ff88" 
        emissive="#00ff88"
        emissiveIntensity={0.3}
        metalness={0.3}
        roughness={0.4}
      />
    </mesh>
  );
}
