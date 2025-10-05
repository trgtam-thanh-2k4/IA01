import React from "react";

interface SquareProps {
  value: "X" | "O" | null;
  onClick: () => void;
  highlight?: boolean;
}

export const Square: React.FC<SquareProps> = ({
  value,
  onClick,
  highlight,
}) => {
  return (
    <button
      className={`square ${highlight ? "square--highlight" : ""}`}
      onClick={onClick}
    >
      {value}
    </button>
  );
};
