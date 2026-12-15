import type { SearchStep, SearchStatus } from "@/engine/types/visualization";

export const linearSearchSourceCode = [
  "for i from 0 to n - 1:",
  "  if values[i] == target:",
  "    return i",
  "return -1",
];

interface LinearSearchStepInput {
  values: number[];
  target: number;
  activeIndex: number | null;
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
  excludedIndices,
  foundIndex,
  status,
  codeLine,
  description,
  comparisons,
}: LinearSearchStepInput): SearchStep {
  return {
    values: [...values],
    target,
    activeIndex,
    excludedIndices: [...excludedIndices].sort((left, right) => left - right),
    foundIndex,
    range: null,
    status,
    codeLine,
    description,
    comparisons,
  };
}

export function createLinearSearchSteps(
  input: readonly number[],
  target: number,
): SearchStep[] {
  const values = [...input];
  const checked: number[] = [];
  const steps: SearchStep[] = [];
  let comparisons = 0;

  steps.push(
    createStep({
      values,
      target,
      activeIndex: null,
      excludedIndices: checked,
      foundIndex: null,
      status: "ready",
      codeLine: 1,
      description: `We will scan the array from left to right, comparing each value with the target ${target}.`,
      comparisons,
    }),
  );

  for (let index = 0; index < values.length; index += 1) {
    const value = values[index];
    comparisons += 1;

    steps.push(
      createStep({
        values,
        target,
        activeIndex: index,
        excludedIndices: checked,
        foundIndex: null,
        status: "checking",
        codeLine: 2,
        description: `Compare values[${index}] (${value}) with the target ${target}.`,
        comparisons,
      }),
    );

    if (value === target) {
      steps.push(
        createStep({
          values,
          target,
          activeIndex: index,
          excludedIndices: checked,
          foundIndex: index,
          status: "found",
          codeLine: 3,
          description: `${value} equals the target, so we return index ${index}.`,
          comparisons,
        }),
      );
      return steps;
    }

    checked.push(index);
  }

  steps.push(
    createStep({
      values,
      target,
      activeIndex: null,
      excludedIndices: checked,
      foundIndex: null,
      status: "not-found",
      codeLine: 4,
      description: `Every value was checked and none matched ${target}, so we return -1.`,
      comparisons,
    }),
  );

  return steps;
}
