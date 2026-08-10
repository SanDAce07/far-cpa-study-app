"use client";

import { PageHeader } from "@/components/PageHeader";
import { ProgressBar } from "@/components/ProgressBar";
import { useProgress } from "@/components/ProgressProvider";
import { areas, getArea } from "@/data/areas";
import { formulaDrills } from "@/data/formulaDrills";
import { simulations } from "@/data/simulations";
import { REVIEW_THRESHOLD_PERCENT } from "@/lib/config";
import { getAllAreaStats, getTopicRows } from "@/lib/progress";
import { getReadinessReport } from "@/lib/readiness";
import Link from "next/link";
import { useState } from "react";

export function ProgressClient() {
  const { progress, resetProgress } = useProgress();
  const [confirmingReset, setConfirmingReset] = useState(false);
  const areaStats = getAllAreaStats(progress);
  const topicRows = getTopicRows(progress);
  const readiness = getReadinessReport(progress);
  const completedSimulations = simulations.filter(
    (simulation) => (progress.simulationAttempts[simulation.id] ?? []).length > 0,
  ).length;
  const attemptedDrills = Object.keys(progress.formulaDrillAttempts).length;
  const fullExamAttempts = progress.testHistory.filter(
    (test) => test.mode === "full",
  ).length;
  const priorityRows = topicRows
    .filter(({ stats }) => {
      if (stats.accuracyPercent === null) {
        return !stats.reviewed;
      }

      return stats.accuracyPercent < REVIEW_THRESHOLD_PERCENT;
    })
    .slice(0, 8);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Progress"
        title="Topic accuracy and review coverage"
        description={`Accuracy uses the latest result for each attempted question. Topics below ${REVIEW_THRESHOLD_PERCENT}% are highlighted for review.`}
        actions={
          <button
            type="button"
            onClick={() => setConfirmingReset(true)}
            className="rounded-md border border-danger bg-white px-4 py-2 text-sm font-semibold text-danger transition hover:bg-rose-50 focus-visible:outline-2"
          >
            Reset progress
          </button>
        }
      />

      <section className="grid gap-4 md:grid-cols-3">
        {areaStats.map((stats) => {
          const area = getArea(stats.areaId);
          if (!area) {
            return null;
          }

          return (
            <article
              key={stats.areaId}
              className="rounded-md border border-border bg-panel p-5 shadow-sm"
            >
              <h2 className="text-lg font-semibold text-foreground">
                {area.shortTitle}
              </h2>
              <p className="mt-1 text-sm text-slate-500">{area.weight}</p>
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
              <p className="mt-4 text-sm text-slate-600">
                {stats.attemptedQuestions} of {stats.totalQuestions} questions
                attempted
              </p>
            </article>
          );
        })}
      </section>

      <section className="grid gap-4 md:grid-cols-4">
        <article className="rounded-md border border-border bg-panel p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-foreground">Readiness</h2>
          <p className="mt-2 text-3xl font-semibold text-accent-strong">
            {readiness.score}%
          </p>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Weighted study, MCQ, simulation, drill, and exam rehearsal signal.
          </p>
        </article>
        <article className="rounded-md border border-border bg-panel p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-foreground">Simulations</h2>
          <p className="mt-2 text-3xl font-semibold text-foreground">
            {completedSimulations}/{simulations.length}
          </p>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Average best score: {readiness.simulationAveragePercent ?? 0}%
          </p>
        </article>
        <article className="rounded-md border border-border bg-panel p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-foreground">Drills</h2>
          <p className="mt-2 text-3xl font-semibold text-foreground">
            {attemptedDrills}/{formulaDrills.length}
          </p>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Latest accuracy: {readiness.drillAccuracyPercent ?? 0}%
          </p>
        </article>
        <article className="rounded-md border border-border bg-panel p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-foreground">Full Exams</h2>
          <p className="mt-2 text-3xl font-semibold text-foreground">
            {fullExamAttempts}
          </p>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Best raw-score proxy: {readiness.bestFullExamPercent ?? 0}%
          </p>
        </article>
      </section>

      <section className="rounded-md border border-border bg-panel p-5 shadow-sm">
        <h2 className="text-xl font-semibold text-foreground">Review Priorities</h2>
        {priorityRows.length === 0 ? (
          <p className="mt-3 text-sm leading-6 text-slate-600">
            No priority topics yet.
          </p>
        ) : (
          <div className="mt-4 grid gap-3">
            {priorityRows.map(({ topic, stats }) => {
              const area = getArea(topic.areaId);
              return (
                <article
                  key={topic.id}
                  className="grid gap-3 rounded-md border border-border bg-white p-4 shadow-sm lg:grid-cols-[1fr_auto] lg:items-center"
                >
                  <div>
                    <p className="text-sm font-semibold text-accent-strong">
                      {area?.shortTitle}
                    </p>
                    <h3 className="mt-1 text-base font-semibold text-foreground">
                      {topic.name}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      {stats.accuracyPercent === null
                        ? "Not reviewed or practiced yet"
                        : `${stats.accuracyPercent}% latest-question accuracy`}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Link
                      href={`/study/${topic.areaId}/${topic.id}`}
                      className="rounded-md border border-border bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-accent hover:bg-accent-soft focus-visible:outline-2"
                    >
                      Study
                    </Link>
                    <Link
                      href={`/practice/${topic.id}`}
                      className="rounded-md bg-accent px-3 py-2 text-sm font-semibold text-white transition hover:bg-accent-strong focus-visible:outline-2"
                    >
                      Practice
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <details className="overflow-hidden rounded-md border border-border bg-panel shadow-sm">
        <summary className="cursor-pointer border-b border-border p-5 text-xl font-semibold text-foreground">
          Full Topic Table
        </summary>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-border text-sm">
            <thead className="bg-panel-muted text-left text-xs uppercase tracking-normal text-slate-500">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Area
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Topic
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Reviewed
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Attempted
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Accuracy
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-panel">
              {topicRows.map(({ topic, stats }) => {
                const area = getArea(topic.areaId);
                const needsReview =
                  stats.accuracyPercent !== null &&
                  stats.accuracyPercent < REVIEW_THRESHOLD_PERCENT;
                return (
                  <tr key={topic.id}>
                    <td className="px-4 py-3 text-slate-600">
                      {area?.shortTitle}
                    </td>
                    <td className="max-w-md px-4 py-3 font-medium text-foreground">
                      {topic.name}
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {stats.reviewed ? "Yes" : "No"}
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {stats.attemptedQuestions}/{stats.totalQuestions}
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {stats.accuracyPercent === null
                        ? "Not attempted"
                        : `${stats.accuracyPercent}%`}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-sm px-2 py-1 text-xs font-semibold ${
                          needsReview
                            ? "bg-amber-50 text-warning"
                            : stats.accuracyPercent === null
                              ? "bg-panel-muted text-slate-500"
                              : "bg-green-50 text-success"
                        }`}
                      >
                        {needsReview
                          ? "Needs review"
                          : stats.accuracyPercent === null
                            ? "Start practice"
                            : "On track"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </details>

      <section className="rounded-md border border-border bg-panel p-5 shadow-sm">
        <h2 className="text-xl font-semibold text-foreground">Test History</h2>
        {progress.testHistory.length === 0 ? (
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Completed testlets will appear here with score and area breakdown.
          </p>
        ) : (
          <div className="mt-4 grid gap-3">
            {progress.testHistory.map((test) => (
              <article
                key={`${test.date}-${test.scorePercent}`}
                className="rounded-md border border-border bg-white p-4 shadow-sm"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-lg font-semibold text-foreground">
                      {test.scorePercent}%{" "}
                      {test.mode === "full" ? "full exam" : "mini test"} score
                    </p>
                    <p className="text-sm text-slate-500">
                      {new Date(test.date).toLocaleString()}
                    </p>
                    {test.simulationScorePercent !== undefined ? (
                      <p className="mt-1 text-sm text-slate-500">
                        Simulation score: {test.simulationScorePercent}%
                      </p>
                    ) : null}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {areas.map((area) => (
                      <span
                        key={area.id}
                        className="rounded-sm bg-panel-muted px-2 py-1 text-xs font-semibold text-slate-600"
                      >
                        {area.shortTitle}: {test.areaBreakdown[area.id]}%
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {confirmingReset ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-title"
        >
          <div className="w-full max-w-md rounded-md border border-border bg-panel p-5 shadow-xl">
            <h2 id="reset-title" className="text-xl font-semibold text-foreground">
              Reset all progress?
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              This clears reviewed topics, question attempts, simulations, drills,
              and test history stored in this browser.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmingReset(false)}
                className="rounded-md border border-border bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-panel-muted focus-visible:outline-2"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  resetProgress();
                  setConfirmingReset(false);
                }}
                className="rounded-md bg-danger px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-800 focus-visible:outline-2"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
