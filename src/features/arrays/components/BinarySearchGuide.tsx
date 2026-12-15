import { BookOpen, Lightbulb } from "lucide-react";

const binarySearchSteps = [
  {
    title: "Look at the middle",
    description:
      "The array must be sorted. Compare the value in the middle of the current window with the target.",
  },
  {
    title: "Keep the useful half",
    description:
      "If the middle is smaller than the target, discard the left half. If it is larger, discard the right half.",
  },
  {
    title: "Repeat until the window closes",
    description:
      "Each step halves the window. Stop when the middle matches the target or the window becomes empty.",
  },
];

export function BinarySearchGuide() {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="card border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body gap-5">
          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-primary/10 p-2 text-primary">
              <BookOpen size={22} />
            </div>
            <div>
              <h2 className="card-title">How Binary Search works</h2>
              <p className="text-sm text-base-content/70">
                Binary Search looks at the middle of a sorted array and discards
                the half that cannot contain the target.
              </p>
            </div>
          </div>

          <ol className="space-y-4">
            {binarySearchSteps.map((step, index) => (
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

          <div className="alert border border-warning/20 bg-warning/10 text-sm">
            <Lightbulb size={18} className="shrink-0 text-warning" />
            <span>
              Binary Search only works when the array is sorted. The visualizer
              keeps the array in ascending order for you.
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
            <code>{`low = 0
high = n - 1
while low <= high:
  mid = (low + high) // 2
  if values[mid] == target:
    return mid
  if values[mid] < target:
    low = mid + 1
  else:
    high = mid - 1
return -1`}</code>
          </pre>

          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="rounded-box bg-neutral-content/10 p-3">
              <p className="text-neutral-content/60">Best case</p>
              <p className="font-mono text-lg">O(1)</p>
            </div>
            <div className="rounded-box bg-neutral-content/10 p-3">
              <p className="text-neutral-content/60">Average / worst</p>
              <p className="font-mono text-lg">O(log n)</p>
            </div>
            <div className="rounded-box bg-neutral-content/10 p-3">
              <p className="text-neutral-content/60">Extra space</p>
              <p className="font-mono text-lg">O(1)</p>
            </div>
            <div className="rounded-box bg-neutral-content/10 p-3">
              <p className="text-neutral-content/60">Needs sorted input</p>
              <p className="font-mono text-lg">Yes</p>
            </div>
          </div>

          <div className="border-t border-neutral-content/20 pt-4 text-sm text-neutral-content/70">
            <p className="font-semibold text-neutral-content">
              Reading the boxes
            </p>
            <p className="mt-1">
              A blue ring marks the target value, yellow marks the middle being
              compared, green marks the match, and dimmed boxes have been
              discarded.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
