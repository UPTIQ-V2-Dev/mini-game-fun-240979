import { GameState } from '@/types/game';
import { Button } from '@/components/ui/button';
import { formatTime } from '@/lib/gameUtils';
import { Play, Pause, RotateCcw, Trophy, Timer, MousePointer } from 'lucide-react';

interface GameHeaderProps {
  gameState: GameState;
  onPause: () => void;
  onResume: () => void;
  onRestart: () => void;
}

export const GameHeader = ({ gameState, onPause, onResume, onRestart }: GameHeaderProps) => {
  const totalPairs = (gameState.difficulty.gridSize * gameState.difficulty.gridSize) / 2;
  const progress = (gameState.matchedPairs / totalPairs) * 100;

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        {/* Game Stats */}
        <div className="flex flex-wrap gap-6">
          <div className="flex items-center gap-2">
            <Timer className="w-5 h-5 text-blue-500" />
            <span className="font-semibold text-lg">
              {formatTime(gameState.timeElapsed)}
            </span>
            {gameState.difficulty.timeLimit && (
              <span className="text-gray-500 text-sm">
                / {formatTime(gameState.difficulty.timeLimit)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <MousePointer className="w-5 h-5 text-green-500" />
            <span className="font-semibold text-lg">{gameState.moves}</span>
            <span className="text-gray-500 text-sm">moves</span>
          </div>

          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-yellow-500" />
            <span className="font-semibold text-lg">{gameState.score}</span>
            <span className="text-gray-500 text-sm">points</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex gap-2">
          {gameState.gameStatus === 'playing' && (
            <Button onClick={onPause} variant="outline" size="sm">
              <Pause className="w-4 h-4 mr-2" />
              Pause
            </Button>
          )}
          {gameState.gameStatus === 'paused' && (
            <Button onClick={onResume} variant="outline" size="sm">
              <Play className="w-4 h-4 mr-2" />
              Resume
            </Button>
          )}
          <Button onClick={onRestart} variant="outline" size="sm">
            <RotateCcw className="w-4 h-4 mr-2" />
            Restart
          </Button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-600">
            Progress: {gameState.matchedPairs}/{totalPairs} pairs
          </span>
          <span className="text-sm font-medium text-blue-600">
            {Math.round(progress)}%
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Difficulty Badge */}
      <div className="mt-3 flex justify-between items-center">
        <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
          {gameState.difficulty.name.toUpperCase()} - {gameState.difficulty.gridSize}×{gameState.difficulty.gridSize}
        </div>
        
        {gameState.gameStatus === 'paused' && (
          <div className="text-orange-600 font-medium">PAUSED</div>
        )}
      </div>
    </div>
  );
};