import type { VisualizationStep, VisualizationStatus } from "@/engine/types/visualization";

export const heapSortSourceCode = [
  "for i from floor(n/2) - 1 down to 0:",
  "  heapify(i, n)                // build max heap",
  "for end from n - 1 down to 1:",
  "  swap(values[0], values[end]) // move max to end",
  "  heapify(0, end)              // restore heap",
  "heapify(i, heapSize):",
  "  largest = i; l = 2*i+1; r = 2*i+2",
  "  if l < heapSize and values[l] > values[largest]: largest = l",
  "  if r < heapSize and values[r] > values[largest]: largest = r",
  "  if largest != i: swap(i, largest); heapify(largest, heapSize)",
];

function createStep(
  values: number[],
  activeIndices: number[],
  sortedIndices: number[],
  status: VisualizationStatus,
  codeLine: number,
  description: string,
  comparisons: number,
  swaps: number,
): VisualizationStep {
  return {
    values: [...values],
    activeIndices: [...activeIndices],
    sortedIndices: [...sortedIndices].sort((left, right) => left - right),
    status,
    codeLine,
    description,
    comparisons,
    swaps,
  };
}

export function createHeapSortSteps(input: readonly number[]): VisualizationStep[] {
  const values = [...input];
  const sortedIndices = new Set<number>();
  const steps: VisualizationStep[] = [];
  let comparisons = 0;
  let swaps = 0;

  steps.push(
    createStep(
      values,
      [],
      [],
      "ready",
      1,
      "We are about to start. First we'll turn the array into a max heap, where every parent is >= its children.",
      comparisons,
      swaps,
    ),
  );

  function heapify(root: number, heapSize: number, phase: "build" | "extract") {
    let index = root;

    while (true) {
      let largest = index;
      const left = 2 * index + 1;
      const right = 2 * index + 2;

      steps.push(
        createStep(
          values,
          [index, ...(left < heapSize ? [left] : []), ...(right < heapSize ? [right] : [])],
          [...sortedIndices],
          "ready",
          7,
          `Check node at index ${index} (value ${values[index]}) against its children within the heap (size ${heapSize}).`,
          comparisons,
          swaps,
        ),
      );

      if (left < heapSize) {
        comparisons += 1;
        steps.push(
          createStep(
            values,
            [left, largest],
            [...sortedIndices],
            "comparing",
            8,
            `Compare left child ${values[left]} (index ${left}) with current largest ${values[largest]} (index ${largest}).`,
            comparisons,
            swaps,
          ),
        );
        if (values[left] > values[largest]) {
          largest = left;
        }
      }

      if (right < heapSize) {
        comparisons += 1;
        steps.push(
          createStep(
            values,
            [right, largest],
            [...sortedIndices],
            "comparing",
            9,
            `Compare right child ${values[right]} (index ${right}) with current largest ${values[largest]} (index ${largest}).`,
            comparisons,
            swaps,
          ),
        );
        if (values[right] > values[largest]) {
          largest = right;
        }
      }

      if (largest !== index) {
        const rootValue = values[index];
        const largestValue = values[largest];
        [values[index], values[largest]] = [values[largest], values[index]];
        swaps += 1;
        steps.push(
          createStep(
            values,
            [index, largest],
            [...sortedIndices],
            "swapping",
            10,
            `Swap ${rootValue} (index ${index}) with larger child ${largestValue} (index ${largest}) to restore the max-heap property.`,
            comparisons,
            swaps,
          ),
        );
        index = largest;
        // continue sifting down
      } else {
        // no swap needed; heap property satisfied for this subtree
        if (phase === "build") {
          // no extra step needed, the ready/compare steps already explained
        }
        break;
      }
    }
  }

  // Build max heap
  for (let i = Math.floor(values.length / 2) - 1; i >= 0; i -= 1) {
    steps.push(
      createStep(
        values,
        [i],
        [...sortedIndices],
        "ready",
        2,
        `Heapify from index ${i} (value ${values[i]}) to build the max heap.`,
        comparisons,
        swaps,
      ),
    );
    heapify(i, values.length, "build");
  }

  steps.push(
    createStep(
      values,
      [],
      [...sortedIndices],
      "ready",
      3,
      "The max heap is built. The largest value is at the root (index 0). Now extract max values one by one.",
      comparisons,
      swaps,
    ),
  );

  // Extract elements from heap
  for (let end = values.length - 1; end > 0; end -= 1) {
    const maxValue = values[0];
    const endValue = values[end];
    [values[0], values[end]] = [values[end], values[0]];
    swaps += 1;

    steps.push(
      createStep(
        values,
        [0, end],
        [...sortedIndices],
        "swapping",
        4,
        `Swap root ${maxValue} with value ${endValue} at index ${end}. The maximum moves to its final position.`,
        comparisons,
        swaps,
      ),
    );

    sortedIndices.add(end);
    steps.push(
      createStep(
        values,
        [],
        [...sortedIndices],
        "sorted",
        4,
        `Value ${maxValue} is now fixed at index ${end}. It is in its final sorted position.`,
        comparisons,
        swaps,
      ),
    );

    steps.push(
      createStep(
        values,
        [0],
        [...sortedIndices],
        "ready",
        5,
        `Restore the max heap for the remaining ${end} elements by sifting down the new root.`,
        comparisons,
        swaps,
      ),
    );
    heapify(0, end, "extract");
  }

  for (let index = 0; index < values.length; index += 1) {
    sortedIndices.add(index);
  }

  steps.push(
    createStep(
      values,
      [],
      [...sortedIndices],
      "complete",
      5,
      "Every value is now in ascending order, so Heap Sort is finished.",
      comparisons,
      swaps,
    ),
  );

  return steps;
}
