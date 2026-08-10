export function ProgressBar({
  value,
  label,
}: {
  value: number;
  label: string;
}) {
  const boundedValue = Math.max(0, Math.min(100, value));

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3 text-sm">
        <span className="font-medium text-slate-600">{label}</span>
        <span className="rounded-sm border border-border/70 bg-white px-2 py-0.5 font-semibold text-foreground shadow-sm">
          {boundedValue}%
        </span>
      </div>
      <div
        className="h-2.5 overflow-hidden rounded-sm border border-border/70 bg-slate-200/70"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={boundedValue}
      >
        <div
          className="h-full rounded-sm bg-[linear-gradient(90deg,var(--accent),#36a392)] transition-[width] duration-500"
          style={{ width: `${boundedValue}%` }}
        />
      </div>
    </div>
  );
}
