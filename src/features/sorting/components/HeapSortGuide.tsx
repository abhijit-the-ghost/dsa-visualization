import { BookOpen, Lightbulb } from "lucide-react";

const heapSortSteps = [
  {
    title: "Build a max heap",
    description:
      "Rearrange the array so every parent is >= its children. The largest value ends up at the root (index 0).",
  },
  {
    title: "Extract the maximum",
    description:
      "Swap the root with the last unsorted element. That largest value is now in its final position.",
  },
  {
    title: "Restore and repeat",
    description:
      "Heapify the reduced heap to bring the next largest value to the root, then repeat until sorted.",
  },
];

export function HeapSortGuide() {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="card border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body gap-5">
          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-primary/10 p-2 text-primary">
              <BookOpen size={22} />
            </div>
            <div>
              <h2 className="card-title">How Heap Sort works</h2>
              <p className="text-sm text-base-content/70">
                Heap Sort uses a binary heap to repeatedly pull out the maximum
                value. Think of it as a tournament where the winner is removed
                and the bracket is re-run.
              </p>
            </div>
          </div>

          <ol className="space-y-4">
            {heapSortSteps.map((step, index) => (
              <li key={step.title} className="flex gap-3">
                <span className="badge badge-primary badge-lg shrink-0">
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-semibold">{step.title}</h3>
                  <p className="text-sm text-base-content/70">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="alert border border-info/20 bg-info/10 text-sm">
            <Lightbulb size={18} className="shrink-0 text-info" />
            <span>
              The array is treated as a binary tree: for an index <em>i</em>,
              its children are at <span className="font-mono">2*i+1</span> and{" "}
              <span className="font-mono">2*i+2</span>. "Heapify" sifts a value
              down until the heap property holds.
            </span>
          </div>
        </div>
      </div>

      <div className="card border border-base-300 bg-neutral text-neutral-content shadow-sm">
        <div className="card-body gap-5">
          <div>
            <h2 className="card-title">Pseudocode</h2>
            <p className="text-sm text-neutral-content/70">
              The core loop behind the animation.
            </p>
          </div>

          <pre className="overflow-x-auto rounded-box bg-neutral-content/10 p-4 text-xs leading-6">
            <code>{`build max heap from array
for end from n - 1 down to 1:
  swap(values[0], values[end])   # max -> final spot
  heapify(0, end)                # restore heap

heapify(i, heapSize):
  largest = i
  l = 2*i + 1; r = 2*i + 2
  if l < heapSize and values[l] > values[largest]:
    largest = l
  if r < heapSize and values[r] > values[largest]:
    largest = r
  if largest != i:
    swap(i, largest)
    heapify(largest, heapSize)`}</code>
          </pre>

          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="rounded-box bg-neutral-content/10 p-3">
              <p className="text-neutral-content/60">Best case</p>
              <p className="font-mono text-lg">O(n log n)</p>
            </div>
            <div className="rounded-box bg-neutral-content/10 p-3">
              <p className="text-neutral-content/60">Average / worst</p>
              <p className="font-mono text-lg">O(n log n)</p>
            </div>
            <div className="rounded-box bg-neutral-content/10 p-3">
              <p className="text-neutral-content/60">Extra space</p>
              <p className="font-mono text-lg">O(1)</p>
            </div>
            <div className="rounded-box bg-neutral-content/10 p-3">
              <p className="text-neutral-content/60">Stable</p>
              <p className="font-mono text-lg">No</p>
            </div>
          </div>

          <div className="border-t border-neutral-content/20 pt-4 text-sm text-neutral-content/70">
            <p className="font-semibold text-neutral-content">Reading the bars</p>
            <p className="mt-1">
              Yellow marks comparisons, red marks swaps during heapify or
              extraction, and green marks values locked into their final
              position.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
