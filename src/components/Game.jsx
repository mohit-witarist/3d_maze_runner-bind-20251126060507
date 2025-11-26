import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Physics } from '@react-three/cannon';
import { Sky, Stars } from '@react-three/drei';
import Player from './Player';
import Maze from './Maze';
import Ground from './Ground';
import Lighting from './Lighting';
import useGameStore from '../store/gameStore';

/**
 * Main 3D Game component
 * Sets up the Three.js canvas with physics
 */
export default function Game() {
  const { gameStarted } = useGameStore();

  return (
    <Canvas
      shadows
      camera={{ position: [0, 15, 15], fov: 60 }}
      className="w-full h-full"
    >
      {/* Background */}
      <color attach="background" args={['#0a0a1a']} />
      <fog attach="fog" args={['#0a0a1a', 20, 60]} />
      
      {/* Sky and Stars */}
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      
      <Suspense fallback={null}>
        {/* Physics World */}
        <Physics gravity={[0, -30, 0]} defaultContactMaterial={{ friction: 0.1 }}>
          {/* Lighting */}
          <Lighting />
          
          {/* Ground Plane */}
          <Ground />
          
          {/* Maze Walls and Coins */}
          <Maze />
          
          {/* Player (only active when game started) */}
          {gameStarted && <Player />}
        </Physics>
      </Suspense>
    </Canvas>
  );
}
