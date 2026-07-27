"use client";

import { ProgressBar } from "@/components/ProgressBar";
import { useProgress } from "@/components/ProgressProvider";
import { areas, getArea } from "@/data/areas";
import { FAR_PRIMARY_PREP_TARGETS } from "@/data/farExamSpec";
import { simulations } from "@/data/simulations";
import { getTopic } from "@/data/topics";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { AreaId } from "@/types";

function bestScore(scores: { scorePercent: number }[]) {
  if (scores.length === 0) {
    return null;
  }

  return Math.max(...scores.map((score) => score.scorePercent));
}

export function SimulationHubClient() {
  const { progress } = useProgress();
  const [areaFilter, setAreaFilter] = useState<AreaId | "all">("all");

  const filteredSimulations = useMemo(
    () =>
      simulations.filter(
        (simulation) => areaFilter === "all" || simulation.areaId === areaFilter,
      ),
    [areaFilter],
  );
  const completedCount = simulations.filter(
    (simulation) => (progress.simulationAttempts[simulation.id] ?? []).length > 0,
  ).length;
  const bestScores = simulations
    .map((simulation) => bestScore(progress.simulationAttempts[simulation.id] ?? []))
    .filter((score): score is number => score !== null);
  const averageBest =
    bestScores.length === 0
      ? null
      : Math.round(bestScores.reduce((sum, score) => sum + score, 0) / bestScores.length);

  return (
    <div className="space-y-6">
      <section className="rounded-md border border-border bg-panel p-5">
        <p className="text-sm font-semibold uppercase tracking-normal text-accent-strong">
          Task-Based Simulations
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-foreground">
          Practice applied FAR cases with exhibits
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
          These simulations train the calculation, classification, and journal-entry
          decisions that MCQs alone do not fully test. Aim to complete the
          primary-prep simulation gate before relying on full exam scores.
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <Metric label="Completed" value={`${completedCount}/${simulations.length}`} />
          <Metric label="Average best" value={averageBest === null ? "-" : `${averageBest}%`} />
          <Metric
            label="Exam target"
            value={
              completedCount >= FAR_PRIMARY_PREP_TARGETS.uniqueSimulationsAttemptedGate &&
              (averageBest ?? 0) >= 80
                ? "Met"
                : "Build"
            }
          />
        </div>
      </section>

      <section className="rounded-md border border-border bg-panel p-4">
        <label className="space-y-2 text-sm font-semibold text-slate-700">
          FAR area
          <select
            value={areaFilter}
            onChange={(event) => setAreaFilter(event.target.value as AreaId | "all")}
            className="w-full rounded-md border border-border bg-white px-3 py-2 text-sm font-normal text-foreground sm:max-w-md"
          >
            <option value="all">All areas</option>
            {areas.map((area) => (
              <option key={area.id} value={area.id}>
                {area.shortTitle}
              </option>
            ))}
          </select>
        </label>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        {filteredSimulations.map((simulation) => {
          const area = getArea(simulation.areaId);
          const attempts = progress.simulationAttempts[simulation.id] ?? [];
          const score = bestScore(attempts);

          return (
            <article
              key={simulation.id}
              className="rounded-md border border-border bg-panel p-5"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-accent-strong">
                    {area?.shortTitle} | {simulation.skillLevel}
                    {simulation.format ? ` | ${simulation.format}` : ""}
                  </p>
                  <h2 className="mt-2 text-xl font-semibold text-foreground">
                    {simulation.title}
                  </h2>
                </div>
                <div className="rounded-sm bg-panel-muted px-3 py-2 text-sm font-semibold text-slate-700">
                  {simulation.estimatedMinutes} min
                </div>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {simulation.scenario}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {simulation.topicIds.map((topicId) => {
                  const topic = getTopic(topicId);
                  return (
                    <span
                      key={topicId}
                      className="rounded-sm bg-panel-muted px-2 py-1 text-xs font-semibold text-slate-600"
                    >
                      {topic?.name ?? topicId}
                    </span>
                  );
                })}
              </div>
              <div className="mt-5">
                <ProgressBar label="Best score" value={score ?? 0} />
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-slate-500">
                  {attempts.length === 0
                    ? "No attempts yet"
                    : `${attempts.length} attempt${attempts.length === 1 ? "" : "s"}`}
                </p>
                <Link
                  href={`/simulations/${simulation.id}`}
                  className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent-strong focus-visible:outline-2"
                >
                  Open simulation
                </Link>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-border bg-panel-muted p-3">
      <p className="text-xs font-semibold uppercase tracking-normal text-slate-500">
        {label}
      </p>
      <p className="mt-1 text-2xl font-semibold text-foreground">{value}</p>
    </div>
  );
}
