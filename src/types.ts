export type SquareValue = "X" | "O" | null;

export interface HistoryEntry {
  squares: SquareValue[];
  location?: { row: number; col: number }; // 1-based
}
