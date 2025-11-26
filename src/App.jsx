import React from 'react';
import Game from './components/Game';
import UI from './components/UI';
import MobileControls from './components/MobileControls';
import useGameStore from './store/gameStore';

/**
 * Main App component
 * Renders the 3D game canvas and UI overlays
 */
export default function App() {
  const { gameStarted, gameOver, startGame, resetGame } = useGameStore();

  return (
    <div className="w-full h-full relative bg-gray-900">
      {/* 3D Game Canvas */}
      <Game />
      
      {/* UI Overlay */}
      <UI />
      
      {/* Mobile Joystick Controls */}
      <MobileControls />
      
      {/* Start Screen */}
      {!gameStarted && !gameOver && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/80 z-50">
          <div className="text-center p-8 bg-gradient-to-br from-purple-900/90 to-blue-900/90 rounded-2xl border border-purple-500/50 shadow-2xl">
            <h1 className="text-5xl font-bold text-white mb-4 drop-shadow-lg">
              🏃 3D Maze Runner
            </h1>
            <p className="text-gray-300 mb-6 text-lg">
              Navigate the maze, collect coins, beat the clock!
            </p>
            <div className="text-gray-400 mb-6 text-sm">
              <p className="mb-2">🎮 <strong>Desktop:</strong> WASD or Arrow Keys to move</p>
              <p>📱 <strong>Mobile:</strong> Use the joystick</p>
            </div>
            <button
              onClick={startGame}
              className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold text-xl rounded-xl hover:from-green-400 hover:to-emerald-500 transition-all transform hover:scale-105 shadow-lg"
            >
              Start Game
            </button>
          </div>
        </div>
      )}
      
      {/* Game Over Screen */}
      {gameOver && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/80 z-50">
          <div className="text-center p-8 bg-gradient-to-br from-red-900/90 to-orange-900/90 rounded-2xl border border-red-500/50 shadow-2xl">
            <h1 className="text-5xl font-bold text-white mb-4 drop-shadow-lg">
              🎉 Game Complete!
            </h1>
            <GameStats />
            <button
              onClick={resetGame}
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold text-xl rounded-xl hover:from-blue-400 hover:to-purple-500 transition-all transform hover:scale-105 shadow-lg mt-6"
            >
              Play Again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Displays final game statistics
 */
function GameStats() {
  const { score, elapsedTime, totalCoins } = useGameStore();
  
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="text-white space-y-3">
      <p className="text-2xl">
        <span className="text-yellow-400">🪙</span> Coins: {score} / {totalCoins}
      </p>
      <p className="text-2xl">
        <span className="text-blue-400">⏱️</span> Time: {formatTime(elapsedTime)}
      </p>
    </div>
  );
}
