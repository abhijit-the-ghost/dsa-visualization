import {
  binarySearchSourceCode,
  createBinarySearchSteps,
} from "@/features/arrays/algorithms/binarySearch";
import { BinarySearchGuide } from "@/features/arrays/components/BinarySearchGuide";
import { ArrayVisualizer } from "@/features/arrays/components/ArrayVisualizer";

const initialValues = [12, 18, 24, 31, 37, 42, 53, 65, 77, 89];

export function BinarySearchPage() {
  return (
    <section className="space-y-6">
      <header className="space-y-2">
        <span className="badge badge-primary badge-outline">Searching</span>
        <h1 className="text-3xl font-bold text-base-content">Binary Search</h1>
        <p className="max-w-2xl text-base-content/70">
          Halve a sorted array at each step by comparing the middle value with
          the target and discarding the half that cannot contain it.
        </p>
        <p className="text-sm text-base-content/60">
          Best case: O(1) · Average/worst: O(log n) · Extra space: O(1) ·
          Requires a sorted array
        </p>
      </header>

      <BinarySearchGuide />
      <ArrayVisualizer
        createSteps={createBinarySearchSteps}
        codeTitle="Binary Search source"
        codeLines={binarySearchSourceCode}
        initialValues={initialValues}
        requiresSorted
      />
    </section>
  );
}
