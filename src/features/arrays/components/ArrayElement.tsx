import { cn } from "@/lib/utils";

interface ArrayElementProps {
  value: number;
  index: number;
  isActive: boolean;
  isExcluded: boolean;
  isFound: boolean;
  isTarget: boolean;
}

export function ArrayElement({
  value,
  index,
  isActive,
  isExcluded,
  isFound,
  isTarget,
}: ArrayElementProps) {
  const stateClass = isFound
    ? "border-success bg-success text-success-content"
    : isActive
      ? "border-warning bg-warning text-warning-content"
      : isExcluded
        ? "border-base-300 bg-base-200 text-base-content/40"
        : "border-base-300 bg-base-100 text-base-content";

  return (
    <div className="flex w-14 flex-col items-center gap-1">
      <div
        className={cn(
          "flex h-14 w-full items-center justify-center rounded-box border-2 font-mono text-sm font-semibold transition-all duration-200",
          stateClass,
          isTarget &&
            !isFound &&
            "ring-2 ring-primary ring-offset-1 ring-offset-base-200",
          isActive && !isFound && "scale-105",
        )}
        aria-label={`Index ${index}, value ${value}`}
      >
        {value}
      </div>
      <span className="text-xs text-base-content/50">{index}</span>
    </div>
  );
}
