import { useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { GameHeader } from '@/components/GameHeader';
import { GameBoard } from '@/components/GameBoard';
import { WinModal } from '@/components/WinModal';
import { useGameState } from '@/hooks/useGameState';
import { GAME_MODES } from '@/lib/gameConstants';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export const GamePage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const difficulty = searchParams.get('difficulty') || 'easy';
  const gameMode = GAME_MODES[difficulty] || GAME_MODES.easy;
  
  const { gameState, actions } = useGameState(gameMode);

  // Auto-start game when page loads
  useEffect(() => {
    if (gameState.gameStatus === 'idle') {
      actions.startGame();
    }
  }, [gameState.gameStatus, actions]);

  const handlePlayAgain = () => {
    actions.resetGame(gameMode);
    actions.startGame();
  };

  const handleNewGame = () => {
    navigate('/');
  };

  const handleBackToMenu = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Back button */}
        <Button 
          onClick={handleBackToMenu}
          variant="ghost" 
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Menu
        </Button>

        <GameHeader
          gameState={gameState}
          onPause={actions.pauseGame}
          onResume={actions.resumeGame}
          onRestart={() => actions.resetGame(gameMode)}
        />
        
        <GameBoard
          gameState={gameState}
          onCardClick={actions.flipCard}
        />

        <WinModal
          isOpen={gameState.gameStatus === 'won'}
          gameState={gameState}
          onPlayAgain={handlePlayAgain}
          onNewGame={handleNewGame}
        />

        {/* Game Lost State */}
        {gameState.gameStatus === 'lost' && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-8 max-w-sm mx-4 text-center">
              <div className="text-6xl mb-4">⏰</div>
              <h2 className="text-2xl font-bold text-red-600 mb-4">Time's Up!</h2>
              <p className="text-gray-600 mb-6">
                You ran out of time! Better luck next time.
              </p>
              <div className="flex gap-3 justify-center">
                <Button onClick={handlePlayAgain} className="flex-1">
                  Try Again
                </Button>
                <Button onClick={handleNewGame} variant="outline" className="flex-1">
                  New Game
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};