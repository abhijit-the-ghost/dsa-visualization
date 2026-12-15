import { BookOpen, Lightbulb } from "lucide-react";

const linearSearchSteps = [
  {
    title: "Start at the left",
    description:
      "Begin with the value at index 0 and compare it with the target.",
  },
  {
    title: "Move one step at a time",
    description:
      "If the value is not the target, move to the next index and compare again. Each rejected value is ruled out.",
  },
  {
    title: "Stop when it matches",
    description:
      "Return the index as soon as a value equals the target. If the end is reached with no match, the target is not present.",
  },
];

export function LinearSearchGuide() {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="card border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body gap-5">
          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-primary/10 p-2 text-primary">
              <BookOpen size={22} />
            </div>
            <div>
              <h2 className="card-title">How Linear Search works</h2>
              <p className="text-sm text-base-content/70">
                Linear Search checks every value in order until it finds the
                target. It works on any array, sorted or not.
              </p>
            </div>
          </div>

          <ol className="space-y-4">
            {linearSearchSteps.map((step, index) => (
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
              Linear Search does not need a sorted array, but it may have to
              check every value before it finds a match or gives up.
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
            <code>{`for i from 0 to n - 1:
  if values[i] == target:
    return i
return -1`}</code>
          </pre>

          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="rounded-box bg-neutral-content/10 p-3">
              <p className="text-neutral-content/60">Best case</p>
              <p className="font-mono text-lg">O(1)</p>
            </div>
            <div className="rounded-box bg-neutral-content/10 p-3">
              <p className="text-neutral-content/60">Average / worst</p>
              <p className="font-mono text-lg">O(n)</p>
            </div>
            <div className="rounded-box bg-neutral-content/10 p-3">
              <p className="text-neutral-content/60">Extra space</p>
              <p className="font-mono text-lg">O(1)</p>
            </div>
            <div className="rounded-box bg-neutral-content/10 p-3">
              <p className="text-neutral-content/60">Needs sorted input</p>
              <p className="font-mono text-lg">No</p>
            </div>
          </div>

          <div className="border-t border-neutral-content/20 pt-4 text-sm text-neutral-content/70">
            <p className="font-semibold text-neutral-content">
              Reading the boxes
            </p>
            <p className="mt-1">
              A blue ring marks the target value, yellow marks the value being
              checked, green marks the match, and dimmed boxes have been ruled
              out.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
