import React from 'react';
import { usePlane } from '@react-three/cannon';

/**
 * Ground plane with physics
 */
export default function Ground() {
  const [ref] = usePlane(() => ({
    type: 'Static',
    rotation: [-Math.PI / 2, 0, 0],
    position: [0, 0, 0],
  }));

  return (
    <mesh ref={ref} receiveShadow>
      <planeGeometry args={[100, 100]} />
      <meshStandardMaterial 
        color="#1a0a2e"
        metalness={0.1}
        roughness={0.9}
      />
    </mesh>
  );
}
