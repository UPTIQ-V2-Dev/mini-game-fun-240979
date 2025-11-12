import { GameCard } from './GameCard';
import { GameState } from '@/types/game';
import { getGridClassNames } from '@/lib/gameUtils';

interface GameBoardProps {
  gameState: GameState;
  onCardClick: (cardId: string) => void;
}

export const GameBoard = ({ gameState, onCardClick }: GameBoardProps) => {
  const isGameActive = gameState.gameStatus === 'playing';
  
  return (
    <div className="flex justify-center">
      <div 
        className={`${getGridClassNames(gameState.difficulty.gridSize)} max-w-2xl w-full`}
        style={{
          gridTemplateColumns: `repeat(${gameState.difficulty.gridSize}, minmax(0, 1fr))`,
        }}
      >
        {gameState.cards.map((card) => (
          <GameCard
            key={card.id}
            card={card}
            onClick={onCardClick}
            disabled={!isGameActive || gameState.flippedCards.length >= 2}
          />
        ))}
      </div>
    </div>
  );
};