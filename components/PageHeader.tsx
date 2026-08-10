import type { ReactNode } from "react";

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
  stats,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  stats?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden rounded-md border border-border bg-[linear-gradient(135deg,#ffffff_0%,#ffffff_58%,var(--paper)_100%)] p-6 shadow-[var(--shadow-card)]">
      <div className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,var(--accent),var(--gold))]" />
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0">
          <p className="text-sm font-semibold uppercase tracking-normal text-accent-strong">
            {eyebrow}
          </p>
          <h1 className="mt-2 max-w-3xl text-3xl font-bold leading-tight text-foreground">
            {title}
          </h1>
          {description ? (
            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
              {description}
            </p>
          ) : null}
        </div>
        {actions ? <div className="shrink-0">{actions}</div> : null}
      </div>
      {stats ? <div className="mt-5">{stats}</div> : null}
    </section>
  );
}
