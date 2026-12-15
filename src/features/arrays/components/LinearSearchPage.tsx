import {
  createLinearSearchSteps,
  linearSearchSourceCode,
} from "@/features/arrays/algorithms/linearSearch";
import { LinearSearchGuide } from "@/features/arrays/components/LinearSearchGuide";
import { ArrayVisualizer } from "@/features/arrays/components/ArrayVisualizer";

const initialValues = [42, 18, 65, 31, 77, 24, 53, 12, 89, 37];

export function LinearSearchPage() {
  return (
    <section className="space-y-6">
      <header className="space-y-2">
        <span className="badge badge-primary badge-outline">Searching</span>
        <h1 className="text-3xl font-bold text-base-content">Linear Search</h1>
        <p className="max-w-2xl text-base-content/70">
          Check each value from left to right until you find the target, or rule
          out every value and report that it is missing.
        </p>
        <p className="text-sm text-base-content/60">
          Best case: O(1) · Average/worst: O(n) · Extra space: O(1) · Works on
          unsorted arrays
        </p>
      </header>

      <LinearSearchGuide />
      <ArrayVisualizer
        createSteps={createLinearSearchSteps}
        codeTitle="Linear Search source"
        codeLines={linearSearchSourceCode}
        initialValues={initialValues}
      />
    </section>
  );
}
