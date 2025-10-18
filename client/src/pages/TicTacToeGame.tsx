import { useState, useEffect } from "react";
import TicTacToeBoard, { BoardState } from "@/components/TicTacToeBoard";
import WinnerCelebration from "@/components/WinnerCelebration";
import TieCelebration from "@/components/TieCelebration";
import { Button } from "@/components/ui/button";
import { RotateCcw, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";
import spaceBackground from "@assets/generated_images/cosmic_space_game_background_2772b688.png";
import { AnimatePresence } from "framer-motion";

type Player = "X" | "O";
type Winner = Player | "draw" | null;

const checkWinner = (board: BoardState): { winner: Winner; line: number[] } => {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (const [a, b, c] of lines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a] as Player, line: [a, b, c] };
    }
  }

  if (board.every((cell) => cell !== null)) {
    return { winner: "draw", line: [] };
  }

  return { winner: null, line: [] };
};

export default function TicTacToeGame() {
  const [boards, setBoards] = useState<BoardState[]>([
    Array(9).fill(null),
    Array(9).fill(null),
    Array(9).fill(null),
  ]);
  const [currentPlayer, setCurrentPlayer] = useState<Player>("X");
  const [activeBoard, setActiveBoard] = useState<number>(0);
  const [boardWinners, setBoardWinners] = useState<Winner[]>([null, null, null]);
  const [winningLines, setWinningLines] = useState<number[][]>([[], [], []]);
  const [matchScore, setMatchScore] = useState({ X: 0, O: 0 });
  const [matchWinner, setMatchWinner] = useState<Player | null>(null);
  const [showTie, setShowTie] = useState(false);

  useEffect(() => {
    // Check if all boards are finished
    const allFinished = boardWinners.every(w => w !== null);
    if (allFinished && !matchWinner && !showTie) {
      // Determine winner by final score
      if (matchScore.X > matchScore.O) {
        setMatchWinner("X");
      } else if (matchScore.O > matchScore.X) {
        setMatchWinner("O");
      } else {
        // It's a tie
        setShowTie(true);
      }
    }
  }, [boardWinners, matchScore, matchWinner, showTie]);

  const handleCellClick = (boardIndex: number, cellIndex: number) => {
    if (
      boardIndex !== activeBoard ||
      boards[boardIndex][cellIndex] ||
      boardWinners[boardIndex] ||
      matchWinner ||
      showTie
    ) {
      return;
    }

    const newBoards = [...boards];
    newBoards[boardIndex] = [...newBoards[boardIndex]];
    newBoards[boardIndex][cellIndex] = currentPlayer;
    setBoards(newBoards);

    const { winner, line } = checkWinner(newBoards[boardIndex]);
    if (winner) {
      const newBoardWinners = [...boardWinners];
      newBoardWinners[boardIndex] = winner;
      setBoardWinners(newBoardWinners);

      const newWinningLines = [...winningLines];
      newWinningLines[boardIndex] = line;
      setWinningLines(newWinningLines);

      if (winner !== "draw") {
        const newScore = { ...matchScore };
        newScore[winner] += 1;
        setMatchScore(newScore);
      }
    }

    const allBoardsFinished = boardWinners.every((w, i) => i === boardIndex ? winner !== null : w !== null);
    if (allBoardsFinished || winner) {
      let nextBoard = (boardIndex + 1) % 3;
      while (boardWinners[nextBoard] !== null && boardWinners.some(w => w === null)) {
        nextBoard = (nextBoard + 1) % 3;
      }
      if (boardWinners[nextBoard] === null) {
        setActiveBoard(nextBoard);
      }
    }

    setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
  };

  const resetGame = () => {
    setBoards([Array(9).fill(null), Array(9).fill(null), Array(9).fill(null)]);
    setCurrentPlayer("X");
    setActiveBoard(0);
    setBoardWinners([null, null, null]);
    setWinningLines([[], [], []]);
    setMatchWinner(null);
    setShowTie(false);
  };

  const resetMatch = () => {
    resetGame();
    setMatchScore({ X: 0, O: 0 });
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <AnimatePresence>
        {matchWinner && <WinnerCelebration winner={matchWinner} />}
        {showTie && <TieCelebration />}
      </AnimatePresence>

      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${spaceBackground})` }}
      />
      
      <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/92 to-background/97" />

      <div className="relative z-10 container mx-auto px-4 py-8 lg:py-12 max-w-7xl">
        <header className="text-center mb-8 lg:mb-12">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            Cosmic TicTacToe
          </h1>
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="text-xl sm:text-2xl font-semibold text-muted-foreground">
              Best of 3
            </div>
            <div className="flex items-center gap-3 text-2xl sm:text-3xl font-bold">
              <span className="text-game-player-x" data-testid="text-score-x">
                X: {matchScore.X}
              </span>
              <span className="text-muted-foreground">|</span>
              <span className="text-game-player-o" data-testid="text-score-o">
                O: {matchScore.O}
              </span>
            </div>
          </div>

          {!matchWinner && !showTie ? (
            <div
              className={cn(
                "inline-block px-6 py-3 rounded-lg font-bold text-2xl sm:text-3xl lg:text-4xl transition-colors",
                currentPlayer === "X" && "text-game-player-x bg-game-player-x/10",
                currentPlayer === "O" && "text-game-player-o bg-game-player-o/10"
              )}
              data-testid="text-current-turn"
            >
              Player {currentPlayer}'s Turn
            </div>
          ) : matchWinner ? (
            <div className="flex flex-col items-center gap-4">
              <div
                className={cn(
                  "inline-flex items-center gap-3 px-8 py-4 rounded-lg font-bold text-3xl sm:text-4xl lg:text-5xl",
                  matchWinner === "X" && "text-game-player-x bg-game-player-x/10",
                  matchWinner === "O" && "text-game-player-o bg-game-player-o/10"
                )}
                data-testid="text-match-winner"
              >
                <Trophy className="w-10 h-10 sm:w-12 sm:h-12" />
                Player {matchWinner} Wins the Match!
              </div>
              <Button
                onClick={resetMatch}
                size="lg"
                className="text-lg"
                data-testid="button-new-match"
              >
                <RotateCcw className="w-5 h-5 mr-2" />
                New Match
              </Button>
            </div>
          ) : showTie ? (
            <div className="flex flex-col items-center gap-4">
              <div className="inline-flex items-center gap-3 px-8 py-4 rounded-lg font-bold text-3xl sm:text-4xl lg:text-5xl text-muted-foreground bg-muted/10">
                Match Tied!
              </div>
              <Button
                onClick={resetMatch}
                size="lg"
                className="text-lg"
                data-testid="button-new-match"
              >
                <RotateCcw className="w-5 h-5 mr-2" />
                New Match
              </Button>
            </div>
          ) : null}
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-8">
          {boards.map((board, index) => (
            <TicTacToeBoard
              key={index}
              boardNumber={index + 1}
              boardState={board}
              isActive={activeBoard === index && !matchWinner}
              winner={boardWinners[index]}
              onCellClick={(cellIndex) => handleCellClick(index, cellIndex)}
              winningLine={winningLines[index]}
            />
          ))}
        </div>

        {!matchWinner && !showTie && (
          <div className="text-center">
            <Button
              onClick={resetGame}
              variant="outline"
              size="lg"
              data-testid="button-reset-game"
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              Reset Game
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
