import { X, Circle, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export type CellValue = "X" | "O" | null;
export type BoardState = CellValue[];

interface TicTacToeBoardProps {
  boardNumber: number;
  boardState: BoardState;
  isActive: boolean;
  winner: "X" | "O" | "draw" | null;
  onCellClick: (index: number) => void;
  winningLine?: number[];
}

export default function TicTacToeBoard({
  boardNumber,
  boardState,
  isActive,
  winner,
  onCellClick,
  winningLine = [],
}: TicTacToeBoardProps) {
  const getWinnerColor = () => {
    if (winner === "X") return "text-game-player-x";
    if (winner === "O") return "text-game-player-o";
    return "text-muted-foreground";
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">
          Board {boardNumber}
        </h3>
        {winner && (
          <div className={cn("flex items-center gap-1.5 font-bold text-sm", getWinnerColor())}>
            {winner === "draw" ? (
              <span>Draw</span>
            ) : (
              <>
                <Check className="w-4 h-4" />
                <span>{winner} Wins!</span>
              </>
            )}
          </div>
        )}
      </div>

      <div
        className={cn(
          "relative grid grid-cols-3 gap-2 p-4 rounded-md border-4 transition-all duration-200",
          isActive && !winner && "border-game-board-active shadow-lg shadow-game-board-active/20 animate-pulse",
          !isActive && !winner && "border-game-board-inactive opacity-60 scale-95",
          winner === "X" && "border-game-board-won bg-game-board-won/5",
          winner === "O" && "border-game-board-won bg-game-board-won/5",
          winner === "draw" && "border-muted opacity-60"
        )}
        data-testid={`board-${boardNumber}`}
      >
        {boardState.map((cell, index) => {
          const isWinningCell = winningLine.includes(index);
          return (
            <button
              key={index}
              onClick={() => onCellClick(index)}
              disabled={!!cell || !!winner || !isActive}
              className={cn(
                "aspect-square min-h-[70px] sm:min-h-[80px] lg:min-h-[100px] rounded-md border-2 border-border bg-card flex items-center justify-center transition-all",
                !cell && !winner && isActive && "hover-elevate active-elevate-2 cursor-pointer",
                cell && "cursor-not-allowed",
                isWinningCell && "bg-game-board-won/20 border-game-board-won"
              )}
              data-testid={`cell-${boardNumber}-${index}`}
            >
              {cell === "X" && (
                <X
                  className={cn(
                    "w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 stroke-[3]",
                    "text-game-player-x"
                  )}
                  data-testid={`symbol-x-${boardNumber}-${index}`}
                />
              )}
              {cell === "O" && (
                <Circle
                  className={cn(
                    "w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 stroke-[3]",
                    "text-game-player-o"
                  )}
                  data-testid={`symbol-o-${boardNumber}-${index}`}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
