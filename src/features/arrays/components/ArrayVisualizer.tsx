import { useCallback, useState, type ChangeEvent } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
  SearchCheck,
  Target,
} from "lucide-react";
import { usePlayback } from "@/hooks/usePlayback";
import type { SearchStatus, SearchStep } from "@/engine/types/visualization";
import { AlgorithmCodePanel } from "@/components/ui/AlgorithmCodePanel";
import { ArrayElement } from "@/features/arrays/components/ArrayElement";

const MIN_ARRAY_SIZE = 6;
const MAX_ARRAY_SIZE = 20;
const MIN_SPEED = 0.5;
const MAX_SPEED = 6;
const MIN_VALUE = 10;
const MAX_VALUE = 99;

type SearchStepGenerator = (
  values: readonly number[],
  target: number,
) => SearchStep[];

interface ArrayVisualizerProps {
  createSteps: SearchStepGenerator;
  codeTitle: string;
  codeLines: string[];
  initialValues: number[];
  /** When true, generated arrays are kept in ascending order (binary search). */
  requiresSorted?: boolean;
}

const statusLabels: Record<SearchStatus, string> = {
  ready: "Ready",
  checking: "Checking",
  discarding: "Discarding half",
  found: "Found",
  "not-found": "Not found",
};

function generateArray(size: number, sorted: boolean): number[] {
  const values = Array.from({ length: size }, () =>
    Math.floor(Math.random() * (MAX_VALUE - MIN_VALUE + 1)) + MIN_VALUE,
  );

  return sorted ? values.sort((left, right) => left - right) : values;
}

function middleValue(values: readonly number[]): number {
  if (values.length === 0) {
    return MIN_VALUE;
  }

  return values[Math.floor(values.length / 2)];
}

function pickPresentTarget(values: readonly number[]): number {
  if (values.length === 0) {
    return MIN_VALUE;
  }

  return values[Math.floor(Math.random() * values.length)];
}

function pickAbsentTarget(values: readonly number[]): number {
  let candidate = MIN_VALUE - 1;

  while (values.includes(candidate)) {
    candidate -= 1;
  }

  return candidate;
}

export function ArrayVisualizer({
  createSteps,
  codeTitle,
  codeLines,
  initialValues,
  requiresSorted = false,
}: ArrayVisualizerProps) {
  const [values, setValues] = useState<number[]>(() => [...initialValues]);
  const [target, setTarget] = useState<number>(() => middleValue(initialValues));
  const [steps, setSteps] = useState(() =>
    createSteps(initialValues, middleValue(initialValues)),
  );
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const lastStep = steps.length - 1;
  const currentFrame = steps[currentStep] ?? steps[0];
  const isAtEnd = currentStep >= lastStep;
  const isPlaybackActive = isPlaying && !isAtEnd;
  const progress = lastStep === 0 ? 100 : (currentStep / lastStep) * 100;

  const windowSize = currentFrame.range
    ? currentFrame.range.end - currentFrame.range.start + 1
    : null;
  const thirdStatLabel = windowSize !== null ? "Window" : "Checked";
  const thirdStatValue =
    windowSize !== null
      ? Math.max(windowSize, 0)
      : currentFrame.excludedIndices.length;

  const resetSearch = (nextValues: number[], nextTarget: number) => {
    setValues(nextValues);
    setTarget(nextTarget);
    setSteps(createSteps(nextValues, nextTarget));
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const handleShuffle = () => {
    resetSearch(generateArray(values.length, requiresSorted), target);
  };

  const handleReset = () => {
    resetSearch(values, target);
  };

  const handleSizeChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextSize = Number(event.target.value);
    resetSearch(generateArray(nextSize, requiresSorted), target);
  };

  const handleSpeedChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSpeed(Number(event.target.value));
  };

  const handleTargetChange = (event: ChangeEvent<HTMLInputElement>) => {
    const raw = event.target.value;

    if (raw === "") {
      return;
    }

    const parsed = Number(raw);

    if (!Number.isFinite(parsed)) {
      return;
    }

    resetSearch(values, Math.trunc(parsed));
  };

  const handlePickPresentTarget = () => {
    resetSearch(values, pickPresentTarget(values));
  };

  const handlePickAbsentTarget = () => {
    resetSearch(values, pickAbsentTarget(values));
  };

  const handlePlaybackStep = useCallback(() => {
    setCurrentStep((step) => Math.min(step + 1, lastStep));
  }, [lastStep]);

  usePlayback({
    isPlaying: isPlaybackActive,
    currentStep,
    totalSteps: steps.length,
    speed,
    onStep: handlePlaybackStep,
  });

  const handlePlayToggle = () => {
    if (isPlaybackActive) {
      setIsPlaying(false);
      return;
    }

    if (isAtEnd) {
      setCurrentStep(0);
    }

    setIsPlaying(true);
  };

  const handlePrevious = () => {
    setIsPlaying(false);
    setCurrentStep((step) => Math.max(step - 1, 0));
  };

  const handleNext = () => {
    setIsPlaying(false);
    handlePlaybackStep();
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="stat rounded-box border border-base-300 bg-base-100">
          <div className="stat-title">Step</div>
          <div className="stat-value text-2xl">{currentStep + 1}</div>
          <div className="stat-desc">of {steps.length}</div>
        </div>
        <div className="stat rounded-box border border-base-300 bg-base-100">
          <div className="stat-title">Comparisons</div>
          <div className="stat-value text-2xl">{currentFrame.comparisons}</div>
        </div>
        <div className="stat rounded-box border border-base-300 bg-base-100">
          <div className="stat-title">{thirdStatLabel}</div>
          <div className="stat-value text-2xl">{thirdStatValue}</div>
        </div>
      </div>

      <div className="card border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body gap-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 className="card-title">Array state</h2>
              <p className="text-sm text-base-content/70">
                {currentFrame.description}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {requiresSorted && (
                <span className="badge badge-ghost">Array kept sorted</span>
              )}
              <span className="badge badge-primary badge-outline">
                {statusLabels[currentFrame.status]}
              </span>
            </div>
          </div>

          <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1.25fr)_minmax(320px,0.75fr)]">
            <div className="space-y-4">
              <div className="flex flex-wrap items-start justify-center gap-2 rounded-box bg-base-200 p-4">
                {currentFrame.values.map((value, index) => (
                  <ArrayElement
                    key={index}
                    value={value}
                    index={index}
                    isActive={currentFrame.activeIndex === index}
                    isExcluded={currentFrame.excludedIndices.includes(index)}
                    isFound={currentFrame.foundIndex === index}
                    isTarget={value === currentFrame.target}
                  />
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
                <div className="flex flex-wrap gap-4 text-base-content/70">
                  <span className="flex items-center gap-2">
                    <span className="size-3 rounded-full bg-primary" />
                    Target value
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="size-3 rounded-full bg-warning" />
                    Checking
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="size-3 rounded-full bg-success" />
                    Found
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="size-3 rounded-full bg-base-300" />
                    Ruled out
                  </span>
                </div>
                <span className="text-base-content/70">
                  {currentStep} / {lastStep} steps
                </span>
              </div>

              <div className="flex items-center gap-3">
                <progress
                  className="progress progress-primary flex-1"
                  value={progress}
                  max="100"
                />
                <span className="text-xs text-base-content/60">
                  {Math.round(progress)}%
                </span>
              </div>

              <div className="space-y-6 border-t border-base-300 pt-6">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <label className="form-control gap-2">
                    <span className="text-sm font-medium">
                      Target value
                    </span>
                    <input
                      type="number"
                      className="input input-bordered input-sm w-28 font-mono"
                      value={target}
                      onChange={handleTargetChange}
                      aria-label="Target value"
                    />
                  </label>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={handlePickPresentTarget}
                    >
                      <Target size={16} />
                      Value in array
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={handlePickAbsentTarget}
                    >
                      <SearchCheck size={16} />
                      Missing value
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={handleShuffle}
                  >
                    <RefreshCw size={16} />
                    New array
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={handleReset}
                  >
                    <RotateCcw size={16} />
                    Reset steps
                  </button>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <label className="form-control gap-2">
                    <span className="flex items-center justify-between text-sm font-medium">
                      <span>Array size</span>
                      <span className="font-mono text-base-content/60">
                        {values.length}
                      </span>
                    </span>
                    <input
                      type="range"
                      className="range range-primary range-sm"
                      min={MIN_ARRAY_SIZE}
                      max={MAX_ARRAY_SIZE}
                      value={values.length}
                      onChange={handleSizeChange}
                      aria-label="Array size"
                    />
                  </label>

                  <label className="form-control gap-2">
                    <span className="flex items-center justify-between text-sm font-medium">
                      <span>Playback speed</span>
                      <span className="font-mono text-base-content/60">
                        {speed.toFixed(1)}x
                      </span>
                    </span>
                    <input
                      type="range"
                      className="range range-secondary range-sm"
                      min={MIN_SPEED}
                      max={MAX_SPEED}
                      step="0.5"
                      value={speed}
                      onChange={handleSpeedChange}
                      aria-label="Playback speed"
                    />
                  </label>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={handlePrevious}
                    disabled={currentStep === 0}
                  >
                    <ChevronLeft size={18} />
                    Previous
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary min-w-32"
                    onClick={handlePlayToggle}
                  >
                    {isPlaybackActive ? (
                      <Pause size={18} />
                    ) : (
                      <Play size={18} />
                    )}
                    {isAtEnd ? "Replay" : isPlaybackActive ? "Pause" : "Play"}
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={handleNext}
                    disabled={isAtEnd}
                  >
                    Next
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </div>
            <AlgorithmCodePanel
              title={codeTitle}
              codeLines={codeLines}
              activeLine={currentFrame.codeLine}
              description={currentFrame.description}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
