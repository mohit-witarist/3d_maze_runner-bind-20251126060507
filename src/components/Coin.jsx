import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useSphere } from '@react-three/cannon';
import useGameStore from '../store/gameStore';

/**
 * Collectible coin component
 * Rotates and floats, collected on player collision
 */
export default function Coin({ id, position }) {
  const meshRef = useRef();
  const { collectCoin } = useGameStore();
  
  // Physics body for collision detection
  const [ref] = useSphere(() => ({
    type: 'Static',
    position,
    args: [0.3],
    isTrigger: true, // Trigger collision events without physical response
    onCollide: (e) => {
      // Check if collided with player
      if (e.body) {
        collectCoin(id);
      }
    },
  }));
  
  // Animation - rotate and float
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.03;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 3) * 0.1;
    }
  });

  return (
    <group ref={ref} position={position}>
      <mesh ref={meshRef} castShadow>
        {/* Coin shape - cylinder */}
        <cylinderGeometry args={[0.3, 0.3, 0.1, 32]} />
        <meshStandardMaterial
          color="#ffd700"
          emissive="#ffa500"
          emissiveIntensity={0.5}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      
      {/* Glow effect */}
      <pointLight color="#ffd700" intensity={0.5} distance={2} />
    </group>
  );
}
