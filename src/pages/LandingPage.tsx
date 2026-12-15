import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Code2,
  Gauge,
  Play,
} from "lucide-react";
import { Link } from "react-router-dom";
import { GithubIcon } from "@/components/ui/GithubIcon";
import { cn } from "@/lib/utils";

interface PreviewFrame {
  values: number[];
  active: [number, number];
  swapped: boolean;
}

interface AlgorithmCard {
  title: string;
  category: string;
  description: string;
  path: string;
  meta: string;
  values: number[];
}

const previewCode = [
  "if values[i] > values[i + 1]:",
  "  swap(values[i], values[i + 1])",
  "  swapped = true",
];

const previewFrames: PreviewFrame[] = [
  { values: [42, 24, 68, 35, 82, 51, 74, 30], active: [0, 1], swapped: false },
  { values: [24, 42, 68, 35, 82, 51, 74, 30], active: [0, 1], swapped: true },
  { values: [24, 42, 68, 35, 82, 51, 74, 30], active: [2, 3], swapped: false },
  { values: [24, 42, 35, 68, 82, 51, 74, 30], active: [2, 3], swapped: true },
];

const algorithms: AlgorithmCard[] = [
  {
    title: "Bubble Sort",
    category: "Sorting",
    description:
      "Compare neighbors and swap them into place, one pass at a time.",
    path: "/sorting/bubble",
    meta: "O(n²)",
    values: [42, 24, 68, 35, 82],
  },
  {
    title: "Insertion Sort",
    category: "Sorting",
    description:
      "Grow a sorted prefix by inserting each value where it belongs.",
    path: "/sorting/insertion",
    meta: "O(n²)",
    values: [24, 35, 42, 68, 82],
  },
  {
    title: "Heap Sort",
    category: "Sorting",
    description:
      "Build a max heap, then extract the largest value again and again.",
    path: "/sorting/heap",
    meta: "O(n log n)",
    values: [82, 68, 42, 35, 24],
  },
  {
    title: "Linear Search",
    category: "Searching",
    description: "Check each value in order until the target shows up.",
    path: "/searching/linear",
    meta: "O(n)",
    values: [24, 35, 42, 68, 82],
  },
  {
    title: "Binary Search",
    category: "Searching",
    description:
      "Cut a sorted list in half to narrow the answer quickly.",
    path: "/searching/binary",
    meta: "O(log n)",
    values: [24, 35, 42, 68, 82],
  },
];

const notes = [
  {
    icon: Play,
    title: "Move at your pace",
    text: "Play, pause, or step one frame at a time. Speed goes up to 6× when you just want the gist.",
  },
  {
    icon: Code2,
    title: "Code stays in view",
    text: "Each frame highlights the exact line that produced it, so the logic and the motion stay connected.",
  },
  {
    icon: BookOpen,
    title: "Plain explanations",
    text: "Every step says what changed and why, not just that something moved.",
  },
];

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-base-100";

function MiniBars({ values }: { values: number[] }) {
  const max = Math.max(...values, 1);
  return (
    <div className="flex h-9 items-end gap-1" aria-hidden="true">
      {values.map((value, index) => (
        <span
          key={`${value}-${index}`}
          className="w-1.5 rounded-t-[2px] bg-base-content/20 transition-colors duration-200 group-hover:bg-primary/70"
          style={{ height: `${Math.max((value / max) * 100, 12)}%` }}
        />
      ))}
    </div>
  );
}

export function LandingPage() {
  const [frameIndex, setFrameIndex] = useState(0);
  const [runId, setRunId] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setFrameIndex((index) => (index + 1) % previewFrames.length);
    }, 750);
    return () => window.clearInterval(timer);
  }, [runId]);

  const frame = previewFrames[frameIndex];
  const highlightedLine = frame.swapped ? 1 : 0;

  return (
    <div className="mx-auto max-w-6xl space-y-16 pb-8 pt-2 sm:space-y-20 sm:pt-4 lg:space-y-24">
      {/* Hero */}
      <section
        aria-labelledby="landing-title"
        className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-14"
      >
        <div className="max-w-2xl space-y-7">
          <p className="landing-rise inline-flex items-center gap-2 text-sm font-medium text-base-content/60">
            <span
              className="size-1.5 rounded-full bg-primary"
              aria-hidden="true"
            />
            A visual way to learn data structures &amp; algorithms
          </p>

          <div className="space-y-5">
            <h1
              id="landing-title"
              className="landing-rise landing-rise-1 text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-base-content sm:text-5xl lg:text-[3.5rem]"
            >
              Watch the algorithm think.
            </h1>
            <p className="landing-rise landing-rise-2 max-w-lg text-base leading-7 text-base-content/70 sm:text-[1.0625rem]">
              Step through sorting and searching one decision at a time. See
              the values move, the code run, and the reason behind every
              change.
            </p>
          </div>

          <div className="landing-rise landing-rise-3 flex flex-wrap items-center gap-3">
            <Link
              to="/sorting/bubble"
              className={cn(
                "group inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-primary-content",
                "transition-[transform,background-color] duration-200 ease-[var(--ease-out)] hover:bg-primary/90 active:scale-[0.98]",
                focusRing,
              )}
            >
              Start with Bubble Sort
              <ArrowRight
                size={16}
                className="transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            <a
              href="#algorithms"
              className={cn(
                "inline-flex h-11 items-center justify-center rounded-lg border border-base-300 bg-base-100 px-5 text-sm font-medium text-base-content",
                "transition-[background-color,border-color] duration-200 hover:bg-base-200",
                focusRing,
              )}
            >
              Browse algorithms
            </a>
          </div>

          <div className="landing-rise landing-rise-4 flex flex-wrap gap-x-5 gap-y-2 pt-1 text-sm text-base-content/55">
            <span className="inline-flex items-center gap-2">
              <Gauge size={15} aria-hidden="true" />
              Adjustable speed
            </span>
            <span className="inline-flex items-center gap-2">
              <Code2 size={15} aria-hidden="true" />
              Line-by-line trace
            </span>
            <span className="inline-flex items-center gap-2">
              <BookOpen size={15} aria-hidden="true" />
              Built for beginners
            </span>
          </div>
        </div>

        {/* Live preview */}
        <div
          className="landing-rise landing-rise-2 overflow-hidden rounded-2xl border border-base-300 bg-base-100"
          onMouseEnter={() => {
            setFrameIndex(0);
            setRunId((id) => id + 1);
          }}
        >
          <div className="flex items-center justify-between gap-4 border-b border-base-300 px-5 py-3.5">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="size-2 rounded-full bg-base-300" />
                <span className="size-2 rounded-full bg-base-300" />
                <span className="size-2 rounded-full bg-base-300" />
              </div>
              <p className="text-xs font-medium tracking-wide text-base-content/55">
                Bubble sort · step {frameIndex + 1} of {previewFrames.length}
              </p>
            </div>
            <span className="inline-flex items-center gap-2 text-xs text-base-content/55">
              <span
                className="size-1.5 animate-pulse rounded-full bg-success motion-reduce:animate-none"
                aria-hidden="true"
              />
              playing
            </span>
          </div>

          <div className="space-y-5 p-5 sm:p-6">
            <div
              role="img"
              aria-label={`Bubble sort preview comparing values at positions ${frame.active[0] + 1} and ${frame.active[1] + 1}`}
              className="flex h-52 items-end gap-2 rounded-xl bg-base-200/70 px-4 pb-4 pt-6 sm:h-56"
            >
              {frame.values.map((value, index) => {
                const isActive = frame.active.includes(index);
                return (
                  <div
                    key={`${value}-${index}`}
                    className="flex h-full flex-1 items-end"
                  >
                    <div
                      className={cn(
                        "landing-bar w-full rounded-t-md",
                        isActive ? "bg-primary" : "bg-base-content/18",
                      )}
                      style={{ transform: `scaleY(${value / 100})` }}
                    />
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-base-content/60">
              <span className="font-medium text-base-content/75">
                {frame.swapped ? "Swapped" : "Comparing"} index {frame.active[0]}{" "}
                and {frame.active[1]}
              </span>
              <span className="font-mono tabular-nums">
                [{frame.values.join(", ")}]
              </span>
            </div>

            <div className="rounded-xl border border-base-300 bg-base-200/40 p-4 font-mono text-[13px] leading-6">
              {previewCode.map((line, index) => (
                <div
                  key={line}
                  className={cn(
                    "rounded-md px-2.5 transition-colors duration-200",
                    index === highlightedLine
                      ? "bg-primary text-primary-content"
                      : "text-base-content/55",
                  )}
                >
                  {line}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Algorithms */}
      <section
        id="algorithms"
        aria-labelledby="algorithms-title"
        className="space-y-6"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl space-y-2">
            <h2
              id="algorithms-title"
              className="text-2xl font-semibold tracking-[-0.02em] text-base-content sm:text-3xl"
            >
              Pick an algorithm
            </h2>
            <p className="text-sm leading-6 text-base-content/65 sm:text-base">
              Each one has a visualizer, the source code, and a step-by-step
              explanation.
            </p>
          </div>
          <Link
            to="/about"
            className={cn(
              "inline-flex items-center gap-1.5 text-sm font-medium text-base-content/70 underline decoration-base-300 underline-offset-4 transition-colors duration-200 hover:text-base-content hover:decoration-base-content/40",
              focusRing,
            )}
          >
            About this project
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {algorithms.map((algo) => (
            <Link
              key={algo.path}
              to={algo.path}
              className={cn(
                "group flex flex-col justify-between gap-5 rounded-xl border border-base-300 bg-base-100 p-5",
                "transition-[border-color,background-color,transform] duration-200 ease-[var(--ease-out)]",
                "hover:-translate-y-0.5 hover:border-base-content/20 hover:bg-base-100",
                "active:translate-y-0",
                focusRing,
              )}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-base-content/50">
                    {algo.category}
                  </p>
                  <h3 className="text-base font-semibold tracking-[-0.01em] text-base-content">
                    {algo.title}
                  </h3>
                </div>
                <span className="rounded-md bg-base-200 px-2 py-1 font-mono text-[11px] text-base-content/60">
                  {algo.meta}
                </span>
              </div>

              <p className="text-sm leading-6 text-base-content/65">
                {algo.description}
              </p>

              <div className="flex items-end justify-between gap-3">
                <MiniBars values={algo.values} />
                <span className="inline-flex items-center gap-1 text-sm font-medium text-base-content/55 transition-colors duration-200 group-hover:text-base-content">
                  Open
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Why it helps */}
      <section
        aria-labelledby="notes-title"
        className="grid gap-8 border-t border-base-300 pt-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14 lg:pt-14"
      >
        <div className="max-w-md space-y-3">
          <h2
            id="notes-title"
            className="text-2xl font-semibold tracking-[-0.02em] text-base-content sm:text-3xl"
          >
            Made to be understood, not just watched.
          </h2>
          <p className="text-sm leading-7 text-base-content/65 sm:text-base">
            Animations are useful when they explain the decision behind them.
            Each visualizer keeps the data, the code, and the explanation in
            sync.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-1">
          {notes.map((note) => {
            const Icon = note.icon;
            return (
              <div
                key={note.title}
                className="flex gap-4 border-b border-base-200 pb-6 last:border-b-0 last:pb-0"
              >
                <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-base-200 text-base-content/70">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-base-content">
                    {note.title}
                  </h3>
                  <p className="text-sm leading-6 text-base-content/65">
                    {note.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Footer CTA */}
      <section className="flex flex-col gap-5 rounded-2xl border border-base-300 bg-base-100 px-6 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="space-y-1.5">
          <h2 className="text-lg font-semibold tracking-[-0.01em] text-base-content">
            Open source and growing.
          </h2>
          <p className="text-sm leading-6 text-base-content/65">
            New visualizations are added over time. The code is on GitHub.
          </p>
        </div>
        <a
          href="https://github.com/abhijit-the-ghost/dsa-visualization"
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg border border-base-300 bg-base-100 px-5 text-sm font-medium text-base-content",
            "transition-[background-color,border-color] duration-200 hover:bg-base-200",
            focusRing,
          )}
        >
          <GithubIcon size={16} aria-hidden="true" />
          View on GitHub
        </a>
      </section>
    </div>
  );
}
