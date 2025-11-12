import { Card, GameMode } from '@/types/game';
import { CARD_EMOJIS, SCORING } from './gameConstants';

export const shuffleArray = <T>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export const generateCards = (gameMode: GameMode): Card[] => {
  const totalCards = gameMode.gridSize * gameMode.gridSize;
  const pairCount = totalCards / 2;
  
  const selectedEmojis = CARD_EMOJIS.slice(0, pairCount);
  const cardPairs: Card[] = [];
  
  selectedEmojis.forEach((emoji, index) => {
    const value = `card-${index}`;
    cardPairs.push(
      {
        id: `${value}-1`,
        value,
        emoji,
        isFlipped: false,
        isMatched: false,
      },
      {
        id: `${value}-2`,
        value,
        emoji,
        isFlipped: false,
        isMatched: false,
      }
    );
  });
  
  return shuffleArray(cardPairs);
};

export const calculateScore = (
  moves: number,
  timeElapsed: number,
  matchedPairs: number,
  gameMode: GameMode
): number => {
  const baseScore = matchedPairs * SCORING.MATCH_POINTS;
  const timeBonusMultiplier = Math.max(0, (gameMode.timeLimit || 300) - timeElapsed) * SCORING.TIME_BONUS_MULTIPLIER;
  const movePenalty = moves * SCORING.MOVE_PENALTY;
  
  const totalPairs = (gameMode.gridSize * gameMode.gridSize) / 2;
  const perfectGameBonus = moves === totalPairs ? SCORING.PERFECT_GAME_BONUS : 0;
  
  const score = (baseScore + timeBonusMultiplier - movePenalty + perfectGameBonus) * gameMode.scoreMultiplier;
  
  return Math.max(0, Math.round(score));
};

export const checkForMatch = (card1: Card, card2: Card): boolean => {
  return card1.value === card2.value && card1.id !== card2.id;
};

export const isGameWon = (cards: Card[]): boolean => {
  return cards.every(card => card.isMatched);
};

export const formatTime = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
};

export const getGridClassNames = (gridSize: number): string => {
  const gridClasses = {
    4: 'grid-cols-4',
    6: 'grid-cols-6', 
    8: 'grid-cols-8'
  };
  
  return `grid gap-2 ${gridClasses[gridSize as keyof typeof gridClasses] || 'grid-cols-4'}`;
};