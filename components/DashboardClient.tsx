"use client";

import { ProgressBar } from "@/components/ProgressBar";
import { useProgress } from "@/components/ProgressProvider";
import { getArea } from "@/data/areas";
import { courseGuideModules, courseGuides } from "@/data/courseGuides";
import { topics } from "@/data/topics";
import { getAllAreaStats, getContinueTopic, getWeakestArea } from "@/lib/progress";
import { getReadinessReport } from "@/lib/readiness";
import Link from "next/link";

export function DashboardClient() {
  const { progress, ready } = useProgress();
  const areaStats = getAllAreaStats(progress);
  const weakestAreaStats = getWeakestArea(progress);
  const weakestArea = weakestAreaStats ? getArea(weakestAreaStats.areaId) : null;
  const continueTopic = getContinueTopic(progress);
  const readiness = getReadinessReport(progress);
  const reviewedCount = progress.reviewedTopics.length;
  const attemptedCount = Object.keys(progress.questionAttempts).length;
  const completedSimulationCount = Object.values(progress.simulationAttempts).filter(
    (attempts) => attempts.length > 0,
  ).length;
  const latestTest = progress.testHistory[0];
  const readinessLabel =
    readiness.score >= 85
      ? "Strong signal"
      : readiness.score >= 60
        ? "Building"
        : "Needs reps";

  return (
    <div className="space-y-7">
      <section className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="relative overflow-hidden rounded-md border border-border bg-[linear-gradient(135deg,#ffffff_0%,#ffffff_58%,var(--paper)_100%)] p-6 shadow-[var(--shadow-card)] sm:p-8">
          <div className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,var(--accent),var(--gold))]" />
          <p className="text-sm font-semibold uppercase tracking-normal text-accent-strong">
            Today
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold leading-tight text-foreground sm:text-4xl">
            Your FAR study desk.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
            Resume your current topic, practice a focused set, or run a timed
            exam when you are ready.
          </p>
          <div className="mt-5 rounded-md border border-border/80 bg-white/70 p-4 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-normal text-slate-500">
              Next up
            </p>
            <p className="mt-1 text-sm font-semibold text-foreground">
              {continueTopic.name}
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={`/study/${continueTopic.areaId}/${continueTopic.id}`}
              className="rounded-md bg-accent px-4 py-2.5 text-sm font-semibold text-white shadow-[0_12px_24px_rgba(18,103,95,0.18)] transition hover:bg-accent-strong focus-visible:outline-2"
            >
              Resume topic
            </Link>
            <Link
              href="/practice"
              className="rounded-md border border-border bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-accent hover:bg-accent-soft focus-visible:outline-2"
            >
              Practice MCQs
            </Link>
          </div>
        </div>

        <aside className="rounded-md border border-foreground bg-[linear-gradient(160deg,#17211f_0%,#20352f_56%,#0b423d_100%)] p-6 text-white shadow-[var(--shadow-soft)]">
          <p className="text-sm font-semibold uppercase tracking-normal text-teal-100">
            Exam readiness
          </p>
          <div className="mt-4 flex items-end gap-3">
            <p className="text-5xl font-semibold leading-none">{readiness.score}%</p>
            <p className="pb-1 text-sm font-semibold text-teal-100">{readinessLabel}</p>
          </div>
          <div className="mt-6 h-2.5 overflow-hidden rounded-sm bg-white/20">
            <div
              className="h-full rounded-sm bg-[linear-gradient(90deg,#8ee0d0,#f1d18b)] transition-[width] duration-500"
              style={{ width: `${readiness.score}%` }}
            />
          </div>
          <p className="mt-5 text-sm leading-6 text-slate-200">
            Based on reviewed topics, MCQs, simulations, drills, and exam
            rehearsal history saved in this browser.
          </p>
          <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-sm border border-white/10 bg-white/10 p-3 shadow-sm">
              <dt className="font-semibold text-teal-100">Simulations</dt>
              <dd className="mt-1 text-lg font-semibold">{completedSimulationCount}</dd>
            </div>
            <div className="rounded-sm border border-white/10 bg-white/10 p-3 shadow-sm">
              <dt className="font-semibold text-teal-100">Latest test</dt>
              <dd className="mt-1 text-lg font-semibold">
                {latestTest ? `${latestTest.scorePercent}%` : "-"}
              </dd>
            </div>
          </dl>
          <Link
            href="/progress"
            className="mt-5 inline-flex rounded-md bg-white px-4 py-2 text-sm font-semibold text-foreground shadow-sm transition hover:bg-accent-soft focus-visible:outline-2"
          >
            View progress
          </Link>
        </aside>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <ActionCard
          label="Learn"
          title="Study library"
          detail="Browse FAR areas and your F1-F6 notes"
          href="/study"
          action="Browse guides"
        />
        <ActionCard
          label="Practice"
          title="Answer MCQs"
          detail={
            ready
              ? `${attemptedCount} questions attempted so far`
              : "Instant feedback and rationales"
          }
          href="/practice"
          action="Start practice"
        />
        <ActionCard
          label="Rehearse"
          title="Run exam mode"
          detail="Timed FAR practice with MCQs and simulations"
          href="/exam"
          action="Start exam"
        />
      </section>

      <section className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        <article className="rounded-md border border-border bg-panel p-5 shadow-[var(--shadow-card)]">
          <p className="text-sm font-semibold uppercase tracking-normal text-accent-strong">
            Progress at a glance
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <Metric
              label="Reviewed"
              value={ready ? `${reviewedCount}/${topics.length}` : "-"}
            />
            <Metric label="MCQs seen" value={ready ? attemptedCount.toString() : "-"} />
            <Metric label="Readiness" value={`${readiness.score}%`} />
          </div>
          <div className="mt-6 space-y-5">
            {areaStats.map((stats) => {
              const area = getArea(stats.areaId);
              if (!area) {
                return null;
              }

              return (
                  <div key={stats.areaId} className="border-t border-border/80 pt-4">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <Link
                      href={`/study/${area.id}`}
                      className="font-semibold text-foreground transition hover:text-accent-strong focus-visible:outline-2"
                    >
                      {area.shortTitle}
                    </Link>
                    <span className="text-xs font-semibold uppercase tracking-normal text-slate-500">
                      {area.weight}
                    </span>
                  </div>
                  <ProgressBar
                    label="Topics reviewed"
                    value={stats.studyProgressPercent}
                  />
                </div>
              );
            })}
          </div>
        </article>

        <aside className="space-y-4">
          <div className="rounded-md border border-border bg-panel p-5 shadow-[var(--shadow-card)]">
            <p className="text-sm font-semibold uppercase tracking-normal text-warning">
              Focus area
            </p>
            {weakestArea && weakestAreaStats ? (
              <>
                <h2 className="mt-2 text-2xl font-semibold text-foreground">
                  {weakestArea.shortTitle}
                </h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Your lowest recent accuracy is currently here.
                </p>
                <p className="mt-4 text-4xl font-semibold text-warning">
                  {weakestAreaStats.accuracyPercent}%
                </p>
                <Link
                  href={`/practice?area=${weakestArea.id}`}
                  className="mt-5 inline-flex rounded-md border border-border bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-accent hover:bg-accent-soft focus-visible:outline-2"
                >
                  Practice this area
                </Link>
              </>
            ) : (
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Answer a few MCQs and this will point to the area that needs
                attention.
              </p>
            )}
          </div>

          <div className="rounded-md border border-border bg-panel p-5 shadow-[var(--shadow-card)]">
            <p className="text-sm font-semibold uppercase tracking-normal text-accent-strong">
              Study library
            </p>
            <h2 className="mt-2 text-xl font-semibold text-foreground">
              F1-F6 notes
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              {courseGuides.length} files organized into {courseGuideModules.length} modules.
            </p>
            <Link
              href="/course-guide"
              className="mt-5 inline-flex rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent-strong focus-visible:outline-2"
            >
              Open notes
            </Link>
          </div>
        </aside>
      </section>

      <details className="rounded-md border border-border bg-panel p-5 shadow-[var(--shadow-card)]">
        <summary className="cursor-pointer text-sm font-semibold uppercase tracking-normal text-accent-strong">
          Advanced review tools
        </summary>
        <div className="mt-4 flex flex-wrap gap-2">
          <ToolLink href="/blueprint" label="Blueprint" />
          <ToolLink href="/simulations" label="Simulations" />
          <ToolLink href="/drills" label="Drills" />
          <ToolLink href="/test-mode" label="Mini test" />
        </div>
      </details>
    </div>
  );
}

function ActionCard({
  label,
  title,
  detail,
  href,
  action,
}: {
  label: string;
  title: string;
  detail: string;
  href: string;
  action: string;
}) {
  return (
    <Link
      href={href}
      className="group rounded-md border border-border bg-panel p-5 shadow-[var(--shadow-card)] transition hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-[var(--shadow-soft)] focus-visible:outline-2"
    >
      <p className="text-xs font-semibold uppercase tracking-normal text-accent-strong">
        {label}
      </p>
      <h2 className="mt-2 text-xl font-semibold text-foreground">{title}</h2>
      <p className="mt-3 min-h-12 text-sm leading-6 text-slate-600">{detail}</p>
      <span className="mt-5 inline-flex rounded-md bg-accent px-3 py-2 text-sm font-semibold text-white shadow-sm transition group-hover:bg-accent-strong">
        {action}
      </span>
    </Link>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-normal text-slate-500">
        {label}
      </p>
      <p className="mt-1 text-2xl font-semibold text-foreground">{value}</p>
    </div>
  );
}

function ToolLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="rounded-md border border-border bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-accent hover:bg-accent-soft focus-visible:outline-2"
    >
      {label}
    </Link>
  );
}
