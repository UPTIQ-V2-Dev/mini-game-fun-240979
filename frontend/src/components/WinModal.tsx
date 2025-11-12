import { GameState } from '@/types/game';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { formatTime } from '@/lib/gameUtils';
import { Trophy, Clock, MousePointer, Star } from 'lucide-react';

interface WinModalProps {
  isOpen: boolean;
  gameState: GameState;
  onPlayAgain: () => void;
  onNewGame: () => void;
}

export const WinModal = ({ isOpen, gameState, onPlayAgain, onNewGame }: WinModalProps) => {
  const isPerfectGame = gameState.matchedPairs === gameState.moves;
  
  return (
    <Dialog open={isOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl font-bold text-green-600 flex items-center justify-center gap-2">
            <Trophy className="w-8 h-8" />
            Congratulations!
          </DialogTitle>
        </DialogHeader>
        
        <div className="text-center py-6">
          {isPerfectGame && (
            <div className="mb-4">
              <div className="text-6xl mb-2">🎉</div>
              <div className="text-lg font-semibold text-yellow-600 flex items-center justify-center gap-2">
                <Star className="w-5 h-5" />
                Perfect Game!
                <Star className="w-5 h-5" />
              </div>
            </div>
          )}
          
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <div className="flex items-center justify-center gap-2 text-blue-600 mb-1">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm font-medium">Time</span>
                </div>
                <div className="text-lg font-bold">{formatTime(gameState.timeElapsed)}</div>
              </div>
              
              <div>
                <div className="flex items-center justify-center gap-2 text-green-600 mb-1">
                  <MousePointer className="w-4 h-4" />
                  <span className="text-sm font-medium">Moves</span>
                </div>
                <div className="text-lg font-bold">{gameState.moves}</div>
              </div>
              
              <div className="col-span-2">
                <div className="flex items-center justify-center gap-2 text-yellow-600 mb-1">
                  <Trophy className="w-4 h-4" />
                  <span className="text-sm font-medium">Final Score</span>
                </div>
                <div className="text-2xl font-bold text-yellow-600">{gameState.score}</div>
              </div>
            </div>
          </div>
          
          <div className="text-gray-600 mb-6">
            You completed the {gameState.difficulty.name} difficulty in {gameState.moves} moves!
            {isPerfectGame && (
              <div className="mt-2 text-yellow-600 font-semibold">
                Amazing! You got every pair on the first try! 🌟
              </div>
            )}
          </div>
          
          <div className="flex gap-3 justify-center">
            <Button onClick={onPlayAgain} className="flex-1 max-w-32">
              Play Again
            </Button>
            <Button onClick={onNewGame} variant="outline" className="flex-1 max-w-32">
              New Game
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};