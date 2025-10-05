import { useState } from "react";
import { Board } from "./Board";
import type { SquareValue } from "./types";

function calculateWinner(squares: SquareValue[]) {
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
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: [a, b, c] };
    }
  }
  return { winner: null, line: null };
}

export default function App() {
  const [history, setHistory] = useState([{ squares: Array(9).fill(null) }]);
  const [stepNumber, setStepNumber] = useState(0);
  const [xIsNext, setXIsNext] = useState(true);
  const [isAscending, setIsAscending] = useState(true);
  const [locations, setLocations] = useState<{ row: number; col: number }[]>(
    []
  );

  const current = history[stepNumber];
  const { winner, line } = calculateWinner(current.squares);

  const handleClick = (i: number) => {
    const row = Math.floor(i / 3) + 1;
    const col = (i % 3) + 1;

    const newHistory = history.slice(0, stepNumber + 1);
    const newSquares = current.squares.slice();
    if (winner || newSquares[i]) return;

    newSquares[i] = xIsNext ? "X" : "O";

    setHistory([...newHistory, { squares: newSquares }]);
    setLocations([...locations.slice(0, stepNumber), { row, col }]);
    setStepNumber(newHistory.length);
    setXIsNext(!xIsNext);
  };

  const jumpTo = (step: number) => setStepNumber(step);

  const moves = history.map((_, move) => {
    const desc = move
      ? `Go to move #${move} (${locations[move - 1]?.row}, ${
          locations[move - 1]?.col
        })`
      : "Go to game start";

    if (move === stepNumber) {
      return (
        <li key={move}>
          <span>You are at move #{move}</span>
        </li>
      );
    }

    return (
      <li key={move}>
        <button onClick={() => jumpTo(move)}>{desc}</button>
      </li>
    );
  });

  const sortedMoves = isAscending ? moves : [...moves].reverse();

  let status;
  if (winner) {
    status = "Winner: " + winner;
  } else if (stepNumber === 9) {
    status = "Draw game!";
  } else {
    status = "Next player: " + (xIsNext ? "X" : "O");
  }

  return (
    <div className="game">
      <div className="game-board">
        <Board
          squares={current.squares}
          onClick={handleClick}
          winningLine={line}
        />
      </div>
      <div className="game-info">
        <div>{status}</div>
        <button onClick={() => setIsAscending(!isAscending)}>
          Sort {isAscending ? "Descending" : "Ascending"}
        </button>
        <ol>{sortedMoves}</ol>
      </div>
    </div>
  );
}
