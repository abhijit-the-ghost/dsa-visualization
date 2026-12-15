import type { SearchStep, SearchStatus } from "@/engine/types/visualization";

export const binarySearchSourceCode = [
  "low = 0",
  "high = n - 1",
  "while low <= high:",
  "  mid = (low + high) // 2",
  "  if values[mid] == target:",
  "    return mid",
  "  if values[mid] < target:",
  "    low = mid + 1",
  "  else:",
  "    high = mid - 1",
  "return -1",
];

interface BinarySearchStepInput {
  values: number[];
  target: number;
  activeIndex: number | null;
  range: { start: number; end: number } | null;
  excludedIndices: number[];
  foundIndex: number | null;
  status: SearchStatus;
  codeLine: number;
  description: string;
  comparisons: number;
}

function createStep({
  values,
  target,
  activeIndex,
  range,
  excludedIndices,
  foundIndex,
  status,
  codeLine,
  description,
  comparisons,
}: BinarySearchStepInput): SearchStep {
  return {
    values: [...values],
    target,
    activeIndex,
    excludedIndices: [...excludedIndices].sort((left, right) => left - right),
    foundIndex,
    range: range ? { ...range } : null,
    status,
    codeLine,
    description,
    comparisons,
  };
}

function indicesOutsideRange(size: number, low: number, high: number): number[] {
  const excluded: number[] = [];

  for (let index = 0; index < size; index += 1) {
    if (index < low || index > high) {
      excluded.push(index);
    }
  }

  return excluded;
}

export function createBinarySearchSteps(
  input: readonly number[],
  target: number,
): SearchStep[] {
  const values = [...input];
  const size = values.length;
  const steps: SearchStep[] = [];
  let low = 0;
  let high = size - 1;
  let comparisons = 0;

  steps.push(
    createStep({
      values,
      target,
      activeIndex: null,
      range: { start: low, end: high },
      excludedIndices: [],
      foundIndex: null,
      status: "ready",
      codeLine: 3,
      description: `The array is sorted, so we track a window from index ${low} to index ${high} while we look for ${target}.`,
      comparisons,
    }),
  );

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const midValue = values[mid];
    const activeRange = { start: low, end: high };
    comparisons += 1;

    steps.push(
      createStep({
        values,
        target,
        activeIndex: mid,
        range: activeRange,
        excludedIndices: indicesOutsideRange(size, low, high),
        foundIndex: null,
        status: "checking",
        codeLine: 5,
        description: `The middle of the window is index ${mid}. Compare values[${mid}] (${midValue}) with the target ${target}.`,
        comparisons,
      }),
    );

    if (midValue === target) {
      steps.push(
        createStep({
          values,
          target,
          activeIndex: mid,
          range: activeRange,
          excludedIndices: indicesOutsideRange(size, low, high),
          foundIndex: mid,
          status: "found",
          codeLine: 6,
          description: `${midValue} equals the target, so we return index ${mid}.`,
          comparisons,
        }),
      );
      return steps;
    }

    if (midValue < target) {
      low = mid + 1;

      steps.push(
        createStep({
          values,
          target,
          activeIndex: mid,
          range: { start: low, end: high },
          excludedIndices: indicesOutsideRange(size, low, high),
          foundIndex: null,
          status: "discarding",
          codeLine: 8,
          description: `${midValue} is smaller than ${target}. Because the array is sorted, everything at or before index ${mid} is too small, so the window moves right.`,
          comparisons,
        }),
      );
    } else {
      high = mid - 1;

      steps.push(
        createStep({
          values,
          target,
          activeIndex: mid,
          range: { start: low, end: high },
          excludedIndices: indicesOutsideRange(size, low, high),
          foundIndex: null,
          status: "discarding",
          codeLine: 10,
          description: `${midValue} is larger than ${target}. Because the array is sorted, everything at or after index ${mid} is too large, so the window moves left.`,
          comparisons,
        }),
      );
    }
  }

  steps.push(
    createStep({
      values,
      target,
      activeIndex: null,
      range: { start: low, end: high },
      excludedIndices: values.map((_, index) => index),
      foundIndex: null,
      status: "not-found",
      codeLine: 11,
      description: `The window is empty, so ${target} is not in the array. We return -1.`,
      comparisons,
    }),
  );

  return steps;
}
