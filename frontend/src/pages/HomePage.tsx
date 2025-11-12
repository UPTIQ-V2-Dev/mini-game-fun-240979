import { useNavigate } from 'react-router-dom';
import { GameModeSelector } from '@/components/GameModeSelector';
import { GAME_MODES } from '@/lib/gameConstants';
import { GameMode } from '@/types/game';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Brain, Zap, Star, Users } from 'lucide-react';

export const HomePage = () => {
  const navigate = useNavigate();

  const handleModeSelect = (mode: GameMode) => {
    navigate(`/game?difficulty=${mode.name}`);
  };

  const handleQuickPlay = () => {
    navigate('/game?difficulty=easy');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="text-6xl mb-4">🧠</div>
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            Memory Match
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Test your memory and concentration! Flip cards to find matching pairs. 
            Challenge yourself with different difficulty levels.
          </p>
          
          <Button 
            onClick={handleQuickPlay}
            size="lg"
            className="text-lg px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            <Zap className="w-5 h-5 mr-2" />
            Quick Play
          </Button>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-4 gap-6 mb-12 max-w-4xl mx-auto">
          <Card className="text-center">
            <CardContent className="pt-6">
              <Brain className="w-8 h-8 text-blue-500 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Train Your Brain</h3>
              <p className="text-sm text-gray-600">Improve memory and concentration</p>
            </CardContent>
          </Card>
          
          <Card className="text-center">
            <CardContent className="pt-6">
              <Star className="w-8 h-8 text-yellow-500 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Multiple Levels</h3>
              <p className="text-sm text-gray-600">Easy to hard difficulty modes</p>
            </CardContent>
          </Card>
          
          <Card className="text-center">
            <CardContent className="pt-6">
              <Users className="w-8 h-8 text-green-500 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">For Everyone</h3>
              <p className="text-sm text-gray-600">Fun for all ages</p>
            </CardContent>
          </Card>
          
          <Card className="text-center">
            <CardContent className="pt-6">
              <Zap className="w-8 h-8 text-purple-500 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Quick Games</h3>
              <p className="text-sm text-gray-600">Fast-paced matching fun</p>
            </CardContent>
          </Card>
        </div>

        {/* Game Mode Selection */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
            Choose Your Challenge
          </h2>
          <GameModeSelector 
            gameModes={GAME_MODES}
            onModeSelect={handleModeSelect}
          />
        </div>

        {/* How to Play */}
        <Card className="max-w-2xl mx-auto">
          <CardContent className="pt-6">
            <h3 className="text-xl font-bold text-center mb-6">How to Play</h3>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">
                  1
                </div>
                <div>
                  <h4 className="font-semibold">Flip Cards</h4>
                  <p className="text-gray-600 text-sm">Click any card to reveal the emoji underneath.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">
                  2
                </div>
                <div>
                  <h4 className="font-semibold">Find Matches</h4>
                  <p className="text-gray-600 text-sm">Find two cards with the same emoji to make a match.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">
                  3
                </div>
                <div>
                  <h4 className="font-semibold">Clear the Board</h4>
                  <p className="text-gray-600 text-sm">Match all pairs to win! Try to do it with fewer moves for a higher score.</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};