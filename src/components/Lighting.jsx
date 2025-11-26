import React from 'react';

/**
 * Scene lighting setup
 * Includes ambient, directional, and point lights
 */
export default function Lighting() {
  return (
    <>
      {/* Ambient light for overall illumination */}
      <ambientLight intensity={0.3} color="#6366f1" />
      
      {/* Main directional light with shadows */}
      <directionalLight
        position={[10, 20, 10]}
        intensity={1}
        color="#ffffff"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={50}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
      />
      
      {/* Secondary fill light */}
      <directionalLight
        position={[-10, 10, -10]}
        intensity={0.3}
        color="#8b5cf6"
      />
      
      {/* Point lights for atmosphere */}
      <pointLight position={[0, 10, 0]} intensity={0.5} color="#ec4899" distance={30} />
    </>
  );
}
