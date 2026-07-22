export function ProgressBar({
  value,
  label,
}: {
  value: number;
  label: string;
}) {
  const boundedValue = Math.max(0, Math.min(100, value));

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between gap-3 text-sm">
        <span className="text-slate-600">{label}</span>
        <span className="font-semibold text-foreground">{boundedValue}%</span>
      </div>
      <div
        className="h-2 overflow-hidden rounded-sm bg-panel-muted"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={boundedValue}
      >
        <div
          className="h-full bg-accent"
          style={{ width: `${boundedValue}%` }}
        />
      </div>
    </div>
  );
}
