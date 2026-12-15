import {
  createHeapSortSteps,
  heapSortSourceCode,
} from "@/features/sorting/algorithms/heapSort";
import { HeapSortGuide } from "@/features/sorting/components/HeapSortGuide";
import { SortingVisualizer } from "@/features/sorting/components/SortingVisualizer";

export function HeapSortPage() {
  return (
    <section className="space-y-6">
      <header className="space-y-2">
        <span className="badge badge-primary badge-outline">Sorting</span>
        <h1 className="text-3xl font-bold text-base-content">Heap Sort</h1>
        <p className="max-w-2xl text-base-content/70">
          Build a max heap, then repeatedly extract the maximum to the end.
          Each extraction fixes one more value in its final position.
        </p>
        <p className="text-sm text-base-content/60">
          Best/average/worst: O(n log n) · Extra space: O(1) · Not stable
        </p>
      </header>

      <HeapSortGuide />
      <SortingVisualizer
        createSteps={createHeapSortSteps}
        codeTitle="Heap Sort source"
        codeLines={heapSortSourceCode}
        operationLabel="Swaps"
        swappingLabel="Swapping"
        sortedStatusLabel="Placed"
      />
    </section>
  );
}
