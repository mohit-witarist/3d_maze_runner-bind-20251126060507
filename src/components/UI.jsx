import React from 'react';
import useGameStore from '../store/gameStore';

/**
 * In-game UI overlay
 * Shows score and timer
 */
export default function UI() {
  const { gameStarted, gameOver, score, totalCoins, elapsedTime } = useGameStore();
  
  if (!gameStarted || gameOver) return null;
  
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="absolute top-0 left-0 right-0 p-4 pointer-events-none">
      <div className="max-w-md mx-auto flex justify-between items-center">
        {/* Score */}
        <div className="bg-black/50 backdrop-blur-sm px-4 py-2 rounded-xl border border-yellow-500/30">
          <span className="text-yellow-400 text-xl font-bold">
            🪙 {score} / {totalCoins}
          </span>
        </div>
        
        {/* Timer */}
        <div className="bg-black/50 backdrop-blur-sm px-4 py-2 rounded-xl border border-blue-500/30">
          <span className="text-blue-400 text-xl font-bold">
            ⏱️ {formatTime(elapsedTime)}
          </span>
        </div>
      </div>
      
      {/* Controls hint */}
      <div className="text-center mt-4">
        <span className="text-white/50 text-sm bg-black/30 px-3 py-1 rounded-lg">
          WASD or Arrow Keys to move • Collect all coins!
        </span>
      </div>
    </div>
  );
}
