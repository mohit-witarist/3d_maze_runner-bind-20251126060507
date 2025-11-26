import React, { useMemo, useEffect } from 'react';
import { useBox } from '@react-three/cannon';
import Coin from './Coin';
import useGameStore from '../store/gameStore';

/**
 * Procedurally generated maze
 * Uses a simple recursive backtracking algorithm
 */

// Maze dimensions
const MAZE_SIZE = 11; // Must be odd for proper maze generation
const CELL_SIZE = 2;
const WALL_HEIGHT = 2;

/**
 * Generate maze using recursive backtracking
 */
function generateMaze(size) {
  // Initialize grid with walls
  const maze = Array(size).fill(null).map(() => Array(size).fill(1));
  
  // Carve passages
  function carve(x, y) {
    maze[y][x] = 0;
    
    // Directions: up, right, down, left
    const directions = [
      [0, -2], [2, 0], [0, 2], [-2, 0]
    ];
    
    // Shuffle directions
    directions.sort(() => Math.random() - 0.5);
    
    for (const [dx, dy] of directions) {
      const nx = x + dx;
      const ny = y + dy;
      
      if (nx > 0 && nx < size - 1 && ny > 0 && ny < size - 1 && maze[ny][nx] === 1) {
        // Carve wall between current and next cell
        maze[y + dy / 2][x + dx / 2] = 0;
        carve(nx, ny);
      }
    }
  }
  
  // Start from (1, 1)
  carve(1, 1);
  
  // Ensure start area is clear
  maze[1][1] = 0;
  maze[1][2] = 0;
  maze[2][1] = 0;
  
  return maze;
}

/**
 * Wall component with physics
 */
function Wall({ position, size }) {
  const [ref] = useBox(() => ({
    type: 'Static',
    position,
    args: size,
  }));

  return (
    <mesh ref={ref} position={position} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial 
        color="#3a1f5d"
        metalness={0.2}
        roughness={0.8}
      />
    </mesh>
  );
}

export default function Maze() {
  const { setTotalCoins, isCoinCollected, gameStarted } = useGameStore();
  
  // Generate maze and coin positions
  const { walls, coinPositions } = useMemo(() => {
    const maze = generateMaze(MAZE_SIZE);
    const offset = (MAZE_SIZE * CELL_SIZE) / 2 - CELL_SIZE / 2;
    
    const wallList = [];
    const coins = [];
    
    for (let y = 0; y < MAZE_SIZE; y++) {
      for (let x = 0; x < MAZE_SIZE; x++) {
        const posX = x * CELL_SIZE - offset;
        const posZ = y * CELL_SIZE - offset;
        
        if (maze[y][x] === 1) {
          // Wall
          wallList.push({
            id: `wall-${x}-${y}`,
            position: [posX, WALL_HEIGHT / 2, posZ],
            size: [CELL_SIZE, WALL_HEIGHT, CELL_SIZE],
          });
        } else {
          // Open space - potential coin location
          // Skip start area and add coins randomly
          const isStart = (x <= 2 && y <= 2);
          if (!isStart && Math.random() < 0.3) {
            coins.push({
              id: `coin-${x}-${y}`,
              position: [posX, 0.8, posZ],
            });
          }
        }
      }
    }
    
    // Ensure at least 5 coins
    while (coins.length < 5) {
      const x = Math.floor(Math.random() * (MAZE_SIZE - 2)) + 1;
      const y = Math.floor(Math.random() * (MAZE_SIZE - 2)) + 1;
      const posX = x * CELL_SIZE - offset;
      const posZ = y * CELL_SIZE - offset;
      
      if (maze[y][x] === 0 && !(x <= 2 && y <= 2)) {
        coins.push({
          id: `coin-extra-${coins.length}`,
          position: [posX, 0.8, posZ],
        });
      }
    }
    
    return { walls: wallList, coinPositions: coins };
  }, []);
  
  // Set total coins count
  useEffect(() => {
    setTotalCoins(coinPositions.length);
  }, [coinPositions, setTotalCoins]);

  return (
    <group>
      {/* Render walls */}
      {walls.map((wall) => (
        <Wall key={wall.id} position={wall.position} size={wall.size} />
      ))}
      
      {/* Render coins */}
      {gameStarted && coinPositions.map((coin) => (
        !isCoinCollected(coin.id) && (
          <Coin key={coin.id} id={coin.id} position={coin.position} />
        )
      ))}
      
      {/* Outer boundary walls */}
      <BoundaryWalls />
    </group>
  );
}

/**
 * Outer boundary walls to keep player in bounds
 */
function BoundaryWalls() {
  const size = MAZE_SIZE * CELL_SIZE;
  const halfSize = size / 2;
  const height = WALL_HEIGHT * 1.5;
  const thickness = 0.5;
  
  const boundaries = [
    { position: [0, height / 2, -halfSize - thickness / 2], size: [size + thickness * 2, height, thickness] },
    { position: [0, height / 2, halfSize + thickness / 2], size: [size + thickness * 2, height, thickness] },
    { position: [-halfSize - thickness / 2, height / 2, 0], size: [thickness, height, size] },
    { position: [halfSize + thickness / 2, height / 2, 0], size: [thickness, height, size] },
  ];
  
  return (
    <>
      {boundaries.map((b, i) => (
        <Wall key={`boundary-${i}`} position={b.position} size={b.size} />
      ))}
    </>
  );
}
