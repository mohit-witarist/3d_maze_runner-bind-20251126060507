import { create } from 'zustand';

/**
 * Zustand store for game state management
 * Handles score, timer, game status, and player movement
 */
const useGameStore = create((set, get) => ({
  // Game state
  gameStarted: false,
  gameOver: false,
  score: 0,
  totalCoins: 0,
  elapsedTime: 0,
  timerInterval: null,
  
  // Player movement input (from keyboard or joystick)
  movement: { x: 0, z: 0 },
  
  // Collected coins tracking
  collectedCoins: new Set(),
  
  // Start the game and timer
  startGame: () => {
    set({ 
      gameStarted: true, 
      gameOver: false, 
      score: 0, 
      elapsedTime: 0,
      collectedCoins: new Set()
    });
    
    // Start timer
    const interval = setInterval(() => {
      set((state) => ({ elapsedTime: state.elapsedTime + 1 }));
    }, 1000);
    
    set({ timerInterval: interval });
  },
  
  // End the game
  endGame: () => {
    const { timerInterval } = get();
    if (timerInterval) {
      clearInterval(timerInterval);
    }
    set({ gameOver: true, timerInterval: null });
  },
  
  // Reset game to initial state
  resetGame: () => {
    const { timerInterval } = get();
    if (timerInterval) {
      clearInterval(timerInterval);
    }
    set({
      gameStarted: false,
      gameOver: false,
      score: 0,
      elapsedTime: 0,
      timerInterval: null,
      collectedCoins: new Set()
    });
  },
  
  // Set total coins in maze
  setTotalCoins: (count) => set({ totalCoins: count }),
  
  // Collect a coin
  collectCoin: (coinId) => {
    const { collectedCoins, score, totalCoins, endGame } = get();
    
    if (!collectedCoins.has(coinId)) {
      const newCollected = new Set(collectedCoins);
      newCollected.add(coinId);
      const newScore = score + 1;
      
      set({ collectedCoins: newCollected, score: newScore });
      
      // Check if all coins collected
      if (newScore >= totalCoins) {
        endGame();
      }
    }
  },
  
  // Check if coin is collected
  isCoinCollected: (coinId) => get().collectedCoins.has(coinId),
  
  // Update movement input
  setMovement: (movement) => set({ movement }),
}));

export default useGameStore;
