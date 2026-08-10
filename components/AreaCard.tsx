"use client";

import { ProgressBar } from "@/components/ProgressBar";
import type { AreaStats, ContentArea } from "@/types";
import Link from "next/link";

export function AreaCard({
  area,
  stats,
}: {
  area: ContentArea;
  stats: AreaStats;
}) {
  return (
    <article className="group flex h-full flex-col rounded-md border border-border bg-panel p-5 shadow-[var(--shadow-card)] transition hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-[var(--shadow-soft)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-accent-strong">{area.weight}</p>
          <h2 className="mt-1 text-xl font-semibold text-foreground">
            {area.shortTitle}
          </h2>
        </div>
        <span className="rounded-sm border border-accent/10 bg-accent-soft px-2 py-1 text-xs font-semibold text-accent-strong">
          {stats.reviewedTopics}/{stats.totalTopics} topics
        </span>
      </div>
      <p className="mt-3 text-sm leading-6 text-slate-600">{area.description}</p>
      <div className="mt-5 space-y-4">
        <ProgressBar
          label="Topics reviewed"
          value={stats.studyProgressPercent}
        />
        <ProgressBar
          label="Practice accuracy"
          value={stats.accuracyPercent ?? 0}
        />
      </div>
      <div className="mt-auto flex flex-wrap gap-2 pt-5">
        <Link
          href={`/study/${area.id}`}
          className="rounded-md bg-accent px-3 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-accent-strong focus-visible:outline-2"
        >
          Study area
        </Link>
        <Link
          href={`/practice?area=${area.id}`}
          className="rounded-md border border-border bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-accent hover:bg-accent-soft focus-visible:outline-2"
        >
          Practice
        </Link>
      </div>
    </article>
  );
}
