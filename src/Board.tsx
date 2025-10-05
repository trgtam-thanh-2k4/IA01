// src/Board.tsx
import React from "react";
import { Square } from "./Square";
import type { SquareValue } from "./types";

interface BoardProps {
  squares: SquareValue[];
  onClick: (i: number) => void;
  winningLine: number[] | null;
}

export const Board: React.FC<BoardProps> = ({
  squares,
  onClick,
  winningLine,
}) => {
  const size = 3;
  const renderSquare = (i: number) => (
    <Square
      key={i}
      value={squares[i]}
      onClick={() => onClick(i)}
      highlight={!!(winningLine && winningLine.includes(i))}
    />
  );

  const rows = [];
  for (let r = 0; r < size; r++) {
    const cols = [];
    for (let c = 0; c < size; c++) {
      const idx = r * size + c;
      cols.push(renderSquare(idx));
    }
    rows.push(
      <div key={r} className="board-row">
        {cols}
      </div>
    );
  }

  return <div>{rows}</div>;
};
