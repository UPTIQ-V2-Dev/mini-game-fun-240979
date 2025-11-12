import { GameMode } from '@/types/game';

export const GAME_MODES: Record<string, GameMode> = {
  easy: {
    name: 'easy',
    gridSize: 4, // 4x4 = 16 cards (8 pairs)
    timeLimit: 120, // 2 minutes
    scoreMultiplier: 1,
  },
  medium: {
    name: 'medium',
    gridSize: 6, // 6x6 = 36 cards (18 pairs)
    timeLimit: 180, // 3 minutes
    scoreMultiplier: 1.5,
  },
  hard: {
    name: 'hard',
    gridSize: 8, // 8x8 = 64 cards (32 pairs)
    timeLimit: 300, // 5 minutes
    scoreMultiplier: 2,
  },
};

export const CARD_EMOJIS = [
  '🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼',
  '🐨', '🐯', '🦁', '🐮', '🐷', '🐸', '🐵', '🐔',
  '🐧', '🐦', '🐤', '🦆', '🦅', '🦉', '🦇', '🐺',
  '🐗', '🐴', '🦄', '🐝', '🐛', '🦋', '🐌', '🐞',
  '🐜', '🦟', '🦗', '🕷', '🦂', '🐢', '🐍', '🦎',
  '🐙', '🦑', '🦐', '🦀', '🐡', '🐠', '🐟', '🐬',
  '🐳', '🐋', '🦈', '🐊', '🐅', '🐆', '🦓', '🦏',
  '🦛', '🐘', '🦒', '🐪', '🐫', '🦘', '🦬', '🐃',
];

export const SCORING = {
  MATCH_POINTS: 100,
  TIME_BONUS_MULTIPLIER: 0.1,
  MOVE_PENALTY: 2,
  PERFECT_GAME_BONUS: 500,
} as const;