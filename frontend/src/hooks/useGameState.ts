import { useState, useEffect, useCallback } from 'react';
import { Card, GameState, GameMode } from '@/types/game';
import { generateCards, checkForMatch, isGameWon, calculateScore } from '@/lib/gameUtils';
import { GAME_MODES } from '@/lib/gameConstants';

export const useGameState = (initialMode: GameMode = GAME_MODES.easy) => {
  const [gameState, setGameState] = useState<GameState>({
    cards: generateCards(initialMode),
    flippedCards: [],
    matchedPairs: 0,
    moves: 0,
    score: 0,
    timeElapsed: 0,
    gameStatus: 'idle',
    difficulty: initialMode,
    isTimerRunning: false,
  });

  const [timerInterval, setTimerInterval] = useState<NodeJS.Timeout | null>(null);

  // Timer effect
  useEffect(() => {
    if (gameState.isTimerRunning && gameState.gameStatus === 'playing') {
      const interval = setInterval(() => {
        setGameState(prev => ({
          ...prev,
          timeElapsed: prev.timeElapsed + 1,
        }));
      }, 1000);
      setTimerInterval(interval);

      return () => {
        if (interval) clearInterval(interval);
      };
    } else {
      if (timerInterval) {
        clearInterval(timerInterval);
        setTimerInterval(null);
      }
    }
  }, [gameState.isTimerRunning, gameState.gameStatus]);

  // Check for timeout
  useEffect(() => {
    if (gameState.difficulty.timeLimit && gameState.timeElapsed >= gameState.difficulty.timeLimit) {
      setGameState(prev => ({
        ...prev,
        gameStatus: 'lost',
        isTimerRunning: false,
      }));
    }
  }, [gameState.timeElapsed, gameState.difficulty.timeLimit]);

  // Check for win condition
  useEffect(() => {
    if (gameState.gameStatus === 'playing' && isGameWon(gameState.cards)) {
      const finalScore = calculateScore(
        gameState.moves,
        gameState.timeElapsed,
        gameState.matchedPairs,
        gameState.difficulty
      );
      
      setGameState(prev => ({
        ...prev,
        gameStatus: 'won',
        isTimerRunning: false,
        score: finalScore,
      }));
    }
  }, [gameState.cards, gameState.gameStatus, gameState.moves, gameState.timeElapsed, gameState.matchedPairs, gameState.difficulty]);

  const startGame = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      gameStatus: 'playing',
      isTimerRunning: true,
    }));
  }, []);

  const pauseGame = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      gameStatus: 'paused',
      isTimerRunning: false,
    }));
  }, []);

  const resumeGame = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      gameStatus: 'playing',
      isTimerRunning: true,
    }));
  }, []);

  const resetGame = useCallback((newMode?: GameMode) => {
    const mode = newMode || gameState.difficulty;
    setGameState({
      cards: generateCards(mode),
      flippedCards: [],
      matchedPairs: 0,
      moves: 0,
      score: 0,
      timeElapsed: 0,
      gameStatus: 'idle',
      difficulty: mode,
      isTimerRunning: false,
    });
  }, [gameState.difficulty]);

  const flipCard = useCallback((cardId: string) => {
    if (gameState.gameStatus !== 'playing') return;

    setGameState(prev => {
      const card = prev.cards.find(c => c.id === cardId);
      if (!card || card.isFlipped || card.isMatched) return prev;
      if (prev.flippedCards.length >= 2) return prev;

      const newCards = prev.cards.map(c =>
        c.id === cardId ? { ...c, isFlipped: true } : c
      );

      const newFlippedCards = [...prev.flippedCards, card];
      let newMatchedPairs = prev.matchedPairs;
      let newMoves = prev.moves;

      // Check for match when we have 2 flipped cards
      if (newFlippedCards.length === 2) {
        newMoves += 1;
        
        if (checkForMatch(newFlippedCards[0], newFlippedCards[1])) {
          // Match found
          newCards.forEach(c => {
            if (c.value === newFlippedCards[0].value) {
              c.isMatched = true;
            }
          });
          newMatchedPairs += 1;
          newFlippedCards.length = 0; // Clear flipped cards
        } else {
          // No match - flip back after delay
          setTimeout(() => {
            setGameState(current => ({
              ...current,
              cards: current.cards.map(c =>
                newFlippedCards.some(fc => fc.id === c.id) && !c.isMatched
                  ? { ...c, isFlipped: false }
                  : c
              ),
              flippedCards: [],
            }));
          }, 1000);
        }
      }

      return {
        ...prev,
        cards: newCards,
        flippedCards: newFlippedCards,
        matchedPairs: newMatchedPairs,
        moves: newMoves,
      };
    });
  }, [gameState.gameStatus]);

  return {
    gameState,
    actions: {
      startGame,
      pauseGame,
      resumeGame,
      resetGame,
      flipCard,
    },
  };
};