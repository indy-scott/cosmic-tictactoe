import TicTacToeBoard, { BoardState } from "../TicTacToeBoard";
import { useState } from "react";

export default function TicTacToeBoardExample() {
  const [boardState, setBoardState] = useState<BoardState>([
    "X", "O", "X",
    null, "O", null,
    null, null, null,
  ]);

  const handleCellClick = (index: number) => {
    if (boardState[index]) return;
    const newState = [...boardState];
    newState[index] = "X";
    setBoardState(newState);
  };

  return (
    <div className="p-8 bg-background min-h-screen">
      <TicTacToeBoard
        boardNumber={1}
        boardState={boardState}
        isActive={true}
        winner={null}
        onCellClick={handleCellClick}
        winningLine={[]}
      />
    </div>
  );
}
