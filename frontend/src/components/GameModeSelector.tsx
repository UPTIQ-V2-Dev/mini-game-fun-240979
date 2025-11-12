import { GameMode } from '@/types/game';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, Grid3X3, Trophy } from 'lucide-react';
import { formatTime } from '@/lib/gameUtils';

interface GameModeSelectorProps {
  gameModes: Record<string, GameMode>;
  onModeSelect: (mode: GameMode) => void;
}

export const GameModeSelector = ({ gameModes, onModeSelect }: GameModeSelectorProps) => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800 border-green-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'hard': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getModeDescription = (mode: GameMode) => {
    const cardCount = mode.gridSize * mode.gridSize;
    const pairCount = cardCount / 2;
    return `${cardCount} cards (${pairCount} pairs) to match`;
  };

  return (
    <div className="grid gap-6 md:grid-cols-3 max-w-4xl mx-auto">
      {Object.entries(gameModes).map(([key, mode]) => (
        <Card 
          key={key} 
          className="hover:shadow-lg transition-all duration-200 cursor-pointer group hover:scale-105"
          onClick={() => onModeSelect(mode)}
        >
          <CardHeader className="text-center">
            <div className="flex justify-center mb-2">
              <Badge variant="outline" className={getDifficultyColor(mode.name)}>
                {mode.name.toUpperCase()}
              </Badge>
            </div>
            <CardTitle className="text-2xl font-bold group-hover:text-blue-600 transition-colors">
              {mode.name.charAt(0).toUpperCase() + mode.name.slice(1)}
            </CardTitle>
            <CardDescription className="text-sm">
              {getModeDescription(mode)}
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-4">
            <div className="flex items-center justify-center gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Grid3X3 className="w-4 h-4" />
                <span>{mode.gridSize}×{mode.gridSize}</span>
              </div>
              
              {mode.timeLimit && (
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{formatTime(mode.timeLimit)}</span>
                </div>
              )}
              
              <div className="flex items-center gap-2">
                <Trophy className="w-4 h-4" />
                <span>{mode.scoreMultiplier}x</span>
              </div>
            </div>
            
            <Button 
              className="w-full group-hover:bg-blue-600 group-hover:text-white transition-all" 
              variant="outline"
            >
              Play {mode.name.charAt(0).toUpperCase() + mode.name.slice(1)}
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};