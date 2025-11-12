export interface Card {
  id: string;
  value: string;
  isFlipped: boolean;
  isMatched: boolean;
  emoji: string;
}

export interface GameState {
  cards: Card[];
  flippedCards: Card[];
  matchedPairs: number;
  moves: number;
  score: number;
  timeElapsed: number;
  gameStatus: 'idle' | 'playing' | 'paused' | 'won' | 'lost';
  difficulty: GameMode;
  isTimerRunning: boolean;
}

export interface GameMode {
  name: 'easy' | 'medium' | 'hard';
  gridSize: number;
  timeLimit?: number;
  scoreMultiplier: number;
}

export interface GameStats {
  totalGames: number;
  gamesWon: number;
  bestTime: number;
  averageTime: number;
  bestScore: number;
  totalMoves: number;
  accuracy: number;
}

export interface GameResult {
  id: string;
  userId?: string;
  difficulty: string;
  score: number;
  moves: number;
  timeElapsed: number;
  completed: boolean;
  createdAt: string;
}