export type VisualizationStatus =
  | "ready"
  | "comparing"
  | "swapping"
  | "sorted"
  | "complete";

export interface VisualizationStep {
  values: number[];
  activeIndices: number[];
  sortedIndices: number[];
  status: VisualizationStatus;
  /** One-based line number in the algorithm's displayed source code. */
  codeLine: number;
  description: string;
  comparisons: number;
  swaps: number;
}

export type SearchStatus =
  | "ready"
  | "checking"
  | "discarding"
  | "found"
  | "not-found";

export interface SearchRange {
  /** Inclusive index of the first value still in play. */
  start: number;
  /** Inclusive index of the last value still in play. */
  end: number;
}

export interface SearchStep {
  values: number[];
  /** The value being searched for. */
  target: number;
  /** Index currently being compared, or null when nothing is active. */
  activeIndex: number | null;
  /** Indices already ruled out, in ascending order. */
  excludedIndices: number[];
  /** Index where the target was found, or null when it has not been found. */
  foundIndex: number | null;
  /**
   * Window of indices still being considered, or null for searches that do
   * not narrow a window (such as linear search).
   */
  range: SearchRange | null;
  status: SearchStatus;
  /** One-based line number in the algorithm's displayed source code. */
  codeLine: number;
  description: string;
  comparisons: number;
}
