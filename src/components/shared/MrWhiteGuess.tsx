import { useGame } from "@/context/GameContext";
import { CheckCircle, XCircle } from "lucide-react";
import { useTranslation } from "react-i18next";

export const MrWhiteGuess = () => {
    const { gameState } = useGame();
  const { t } = useTranslation();

    if (!gameState.mrWhiteGuess) return null;

    // Decided by the host (players don't receive the secret word until the game is over)
    const isCorrect = !!gameState.mrWhiteGuessCorrect;
    return (
      <div className={`mt-4 p-4 rounded-lg border ${isCorrect ? 'bg-neon-civilian/10 border-neon-civilian/40' : 'bg-neon-mrwhite/10 border-neon-mrwhite/40'}`}>
        <div className="flex items-center gap-2">
          {/* Right guess: green tick. Wrong guess: red cross. */}
          {isCorrect ? (
            <CheckCircle className="text-neon-civilian" />
          ) : (
            <XCircle className="text-neon-mrwhite" />
          )}
          <p className="text-white">
            {t("gameEnd.mrWhiteGuessed")} <span className="font-bold">{gameState.mrWhiteGuess}</span>
          </p>
        </div>
      </div>
    );
};