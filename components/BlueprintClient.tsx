"use client";

import { PageHeader } from "@/components/PageHeader";
import { useProgress } from "@/components/ProgressProvider";
import { areas, getArea } from "@/data/areas";
import { getBlueprintTasksByTopic } from "@/data/blueprintTasks";
import { formulaDrills } from "@/data/formulaDrills";
import { questions } from "@/data/questions";
import { simulations } from "@/data/simulations";
import { getTopicsByArea, topics } from "@/data/topics";
import { getFarBankSnapshot, getFarGroupDiagnostics } from "@/lib/farDiagnostics";
import { percent } from "@/lib/progress";
import type { AreaId, BlueprintTask, UserProgress } from "@/types";
import Link from "next/link";
import { useMemo, useState } from "react";

function isTaskCovered(task: BlueprintTask, progress: UserProgress) {
  if (task.skillLevel === "Remembering and Understanding") {
    return progress.reviewedTopics.includes(task.topicId);
  }

  const topicQuestionIds = questions
    .filter((question) => question.topicId === task.topicId)
    .map((question) => question.id);
  const hasQuestionAttempt = topicQuestionIds.some(
    (questionId) => progress.questionAttempts[questionId],
  );
  const topicDrillIds = formulaDrills
    .filter((drill) => drill.topicId === task.topicId)
    .map((drill) => drill.id);
  const hasDrillAttempt = topicDrillIds.some(
    (drillId) => progress.formulaDrillAttempts[drillId],
  );

  if (task.skillLevel === "Application") {
    return hasQuestionAttempt || hasDrillAttempt;
  }

  return simulations
    .filter((simulation) => simulation.topicIds.includes(task.topicId))
    .some((simulation) => (progress.simulationAttempts[simulation.id] ?? []).length > 0);
}

export function BlueprintClient() {
  const { progress } = useProgress();
  const [areaFilter, setAreaFilter] = useState<AreaId | "all">("all");
  const [view, setView] = useState<"groups" | "topics">("groups");
  const visibleTopics = useMemo(
    () => (areaFilter === "all" ? topics : getTopicsByArea(areaFilter)),
    [areaFilter],
  );
  const visibleTasks = visibleTopics.flatMap((topic) =>
    getBlueprintTasksByTopic(topic.id),
  );
  const coveredTasks = visibleTasks.filter((task) => isTaskCovered(task, progress));
  const overallTasks = topics.flatMap((topic) => getBlueprintTasksByTopic(topic.id));
  const overallCovered = overallTasks.filter((task) => isTaskCovered(task, progress));
  const bankSnapshot = getFarBankSnapshot();
  const groupDiagnostics = getFarGroupDiagnostics(progress);
  const visibleGroups = groupDiagnostics.filter(
    (group) => areaFilter === "all" || group.areaId === areaFilter,
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Blueprint"
        title="FAR coverage by skill level"
        description="Track coverage across rule knowledge, application, and simulation-style analysis."
        stats={
          <div className="grid gap-3 sm:grid-cols-3">
          <Metric
            label="Overall coverage"
            value={`${percent(overallCovered.length, overallTasks.length)}%`}
          />
          <Metric label="Official groups" value={groupDiagnostics.length.toString()} />
          <Metric label="MCQs" value={bankSnapshot.questionCount.toString()} />
          </div>
        }
      />

      <section className="grid gap-3 rounded-md border border-border bg-panel p-4 shadow-sm lg:grid-cols-[1fr_auto_auto] lg:items-end">
        <label className="space-y-2 text-sm font-semibold text-slate-700">
          FAR area
          <select
            value={areaFilter}
            onChange={(event) => setAreaFilter(event.target.value as AreaId | "all")}
            className="w-full rounded-md border border-border bg-white px-3 py-2.5 text-sm font-normal text-foreground shadow-sm"
          >
            <option value="all">All areas</option>
            {areas.map((area) => (
              <option key={area.id} value={area.id}>
                {area.shortTitle}
              </option>
            ))}
          </select>
        </label>
        <div className="rounded-md bg-panel-muted px-3 py-2 text-sm font-semibold text-slate-700">
          {percent(coveredTasks.length, visibleTasks.length)}% visible coverage
        </div>
        <div className="flex rounded-md border border-border bg-white p-1">
          <button
            type="button"
            onClick={() => setView("groups")}
            className={`rounded-sm px-3 py-1.5 text-sm font-semibold transition focus-visible:outline-2 ${
              view === "groups"
                ? "bg-accent text-white"
                : "text-slate-600 hover:bg-panel-muted"
            }`}
          >
            Groups
          </button>
          <button
            type="button"
            onClick={() => setView("topics")}
            className={`rounded-sm px-3 py-1.5 text-sm font-semibold transition focus-visible:outline-2 ${
              view === "topics"
                ? "bg-accent text-white"
                : "text-slate-600 hover:bg-panel-muted"
            }`}
          >
            Topics
          </button>
        </div>
      </section>

      {view === "groups" ? (
        <section className="grid gap-4">
          {visibleGroups.map((group) => (
            <article
              key={group.groupId}
              className="rounded-md border border-border bg-panel p-5 shadow-sm"
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <p className="text-sm font-semibold text-accent-strong">
                    {group.code} | {group.priority}
                  </p>
                  <h2 className="mt-2 text-xl font-semibold text-foreground">
                    {group.title}
                  </h2>
                  <p className="mt-2 max-w-4xl text-sm leading-6 text-slate-600">
                    {group.officialScope}
                  </p>
                </div>
                <span
                  className={`w-fit rounded-sm px-3 py-2 text-sm font-semibold ${
                    group.status === "Exam-ready"
                      ? "bg-green-50 text-success"
                      : group.status === "Critical"
                        ? "bg-rose-50 text-danger"
                        : "bg-amber-50 text-warning"
                  }`}
                >
                  {group.status}
                </span>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-4">
                <Metric
                  label="MCQs"
                  value={`${group.questionCount}/${group.targetMcqs}`}
                />
                <Metric
                  label="TBS/DRS"
                  value={`${group.simulationCount}/${group.targetTbs}`}
                />
                <Metric
                  label="Studied"
                  value={`${group.studiedTopicCount}/${group.totalTopicCount}`}
                />
                <Metric
                  label="Accuracy"
                  value={group.accuracyPercent === null ? "-" : `${group.accuracyPercent}%`}
                />
              </div>
            </article>
          ))}
        </section>
      ) : null}

      {view === "topics" ? (
        <section className="grid gap-4">
        {visibleTopics.map((topic) => {
          const area = getArea(topic.areaId);
          const tasks = getBlueprintTasksByTopic(topic.id);
          const topicCovered = tasks.filter((task) => isTaskCovered(task, progress));

          return (
            <article
              key={topic.id}
              className="rounded-md border border-border bg-panel p-5 shadow-sm"
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <p className="text-sm font-semibold text-accent-strong">
                    {area?.shortTitle}
                  </p>
                  <h2 className="mt-2 text-xl font-semibold text-foreground">
                    {topic.name}
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {topic.summary}
                  </p>
                </div>
                <div className="rounded-sm bg-panel-muted px-3 py-2 text-sm font-semibold text-slate-700">
                  {topicCovered.length}/{tasks.length} covered
                </div>
              </div>
              <details className="mt-5">
                <summary className="cursor-pointer text-sm font-semibold text-accent-strong">
                  Blueprint tasks
                </summary>
                <div className="mt-3 grid gap-3">
                  {tasks.map((task) => {
                    const covered = isTaskCovered(task, progress);
                    return (
                      <div
                        key={task.id}
                        className="grid gap-2 rounded-md border border-border bg-white p-4 shadow-sm md:grid-cols-[180px_1fr_auto] md:items-center"
                      >
                        <span className="text-sm font-semibold text-slate-700">
                          {task.skillLevel}
                        </span>
                        <p className="text-sm leading-6 text-slate-600">{task.task}</p>
                        <span
                          className={`w-fit rounded-sm px-2 py-1 text-xs font-semibold ${
                            covered
                              ? "bg-green-50 text-success"
                              : "bg-amber-50 text-warning"
                          }`}
                        >
                          {covered ? "Covered" : "Open"}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </details>
              <div className="mt-5 flex flex-wrap gap-2">
                <Link
                  href={`/study/${topic.areaId}/${topic.id}`}
                  className="rounded-md border border-border bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-accent hover:bg-accent-soft focus-visible:outline-2"
                >
                  Study
                </Link>
                <Link
                  href={`/practice/${topic.id}`}
                  className="rounded-md border border-border bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-accent hover:bg-accent-soft focus-visible:outline-2"
                >
                  Practice
                </Link>
                <Link
                  href="/simulations"
                  className="rounded-md border border-border bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-accent hover:bg-accent-soft focus-visible:outline-2"
                >
                  Simulations
                </Link>
                <Link
                  href="/drills"
                  className="rounded-md border border-border bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-accent hover:bg-accent-soft focus-visible:outline-2"
                >
                  Drills
                </Link>
              </div>
            </article>
          );
        })}
      </section>
      ) : null}
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-border bg-panel-muted p-3 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-normal text-slate-500">
        {label}
      </p>
      <p className="mt-1 text-2xl font-semibold text-foreground">{value}</p>
    </div>
  );
}
