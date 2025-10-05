// src/Game.tsx
import React, { useState } from "react";
import { Board } from "./Board";
import { calculateWinner } from "./utils";
import type { HistoryEntry, SquareValue } from "./types";

const initialSquares = Array(9).fill(null) as SquareValue[];

export const Game: React.FC = () => {
  const [history, setHistory] = useState<HistoryEntry[]>([
    { squares: initialSquares },
  ]);
  const [step, setStep] = useState(0);
  const [xIsNext, setXIsNext] = useState(true);
  const [asc, setAsc] = useState(true);

  const current = history[step];
  const result = calculateWinner(current.squares);
  const winner = result.winner;
  const winningLine = result.line;
  const isDraw = result.isDraw && !winner;

  function handleClick(i: number) {
    const hist = history.slice(0, step + 1);
    const currentSquares = hist[hist.length - 1].squares.slice();
    if (calculateWinner(currentSquares).winner || currentSquares[i]) return;
    currentSquares[i] = xIsNext ? "X" : "O";

    const row = Math.floor(i / 3) + 1;
    const col = (i % 3) + 1;

    setHistory(
      hist.concat([{ squares: currentSquares, location: { row, col } }])
    );
    setStep(hist.length);
    setXIsNext(!xIsNext);
  }

  function jumpTo(move: number) {
    setStep(move);
    setXIsNext(move % 2 === 0);
  }

  const moves = history.map((h, move) => {
    const desc = move
      ? `Go to move #${move} (${h.location?.row},${h.location?.col})`
      : "Go to game start";
    // If this is the **current** move, show text instead of button:
    if (move === step) {
      return (
        <li key={move}>
          <span style={{ fontWeight: "bold" }}>You are at move #{move}</span>
        </li>
      );
    }
    return (
      <li key={move}>
        <button onClick={() => jumpTo(move)}>{desc}</button>
      </li>
    );
  });

  const sortedMoves = asc ? moves : [...moves].reverse();

  return (
    <div className="game">
      <div className="game-board">
        <Board
          squares={current.squares}
          onClick={handleClick}
          winningLine={winningLine}
        />
      </div>
      <div className="game-info">
        <div>
          {winner
            ? `Winner: ${winner}`
            : isDraw
            ? "Game is a draw"
            : `Next player: ${xIsNext ? "X" : "O"}`}
        </div>

        <button onClick={() => setAsc((a) => !a)}>
          Sort: {asc ? "Ascending" : "Descending"}
        </button>

        <ol>{sortedMoves}</ol>
      </div>
    </div>
  );
};
