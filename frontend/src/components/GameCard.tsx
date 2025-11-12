import { Card } from '@/types/game';
import { cn } from '@/lib/utils';

interface GameCardProps {
  card: Card;
  onClick: (cardId: string) => void;
  disabled?: boolean;
}

export const GameCard = ({ card, onClick, disabled = false }: GameCardProps) => {
  const handleClick = () => {
    if (!disabled && !card.isFlipped && !card.isMatched) {
      onClick(card.id);
    }
  };

  return (
    <div
      className={cn(
        "relative w-full aspect-square cursor-pointer transition-all duration-300 transform hover:scale-105",
        (disabled || card.isMatched) && "cursor-not-allowed",
        card.isMatched && "scale-110"
      )}
      onClick={handleClick}
    >
      <div
        className={cn(
          "w-full h-full rounded-lg shadow-lg transition-transform duration-500 transform-style-preserve-3d",
          card.isFlipped || card.isMatched ? "rotate-y-180" : ""
        )}
      >
        {/* Back of card */}
        <div
          className={cn(
            "absolute inset-0 w-full h-full rounded-lg backface-hidden",
            "bg-gradient-to-br from-blue-500 to-purple-600",
            "flex items-center justify-center shadow-lg",
            "border-2 border-blue-300"
          )}
        >
          <div className="text-white text-2xl font-bold">?</div>
        </div>

        {/* Front of card */}
        <div
          className={cn(
            "absolute inset-0 w-full h-full rounded-lg backface-hidden rotate-y-180",
            "bg-gradient-to-br from-white to-gray-50",
            "flex items-center justify-center shadow-lg",
            "border-2",
            card.isMatched 
              ? "border-green-400 bg-gradient-to-br from-green-50 to-green-100" 
              : "border-gray-300"
          )}
        >
          <div className="text-4xl" role="img" aria-label={`Card ${card.emoji}`}>
            {card.emoji}
          </div>
        </div>
      </div>

      {/* Matched indicator */}
      {card.isMatched && (
        <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
          <div className="w-3 h-3 bg-white rounded-full"></div>
        </div>
      )}
    </div>
  );
};