"use client";

import { PageHeader } from "@/components/PageHeader";
import { useProgress } from "@/components/ProgressProvider";
import { areas } from "@/data/areas";
import { formulaDrills } from "@/data/formulaDrills";
import { getTopic, getTopicsByArea, topics } from "@/data/topics";
import { gradeFormulaDrill } from "@/lib/grading";
import { percent } from "@/lib/progress";
import type { AreaId } from "@/types";
import Link from "next/link";
import { useMemo, useState } from "react";

type DrillGrade = ReturnType<typeof gradeFormulaDrill>;

export function FormulaDrillsClient() {
  const { progress, recordFormulaDrillAttempt } = useProgress();
  const [areaId, setAreaId] = useState<AreaId | "all">("all");
  const [topicId, setTopicId] = useState("all");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [grades, setGrades] = useState<Record<string, DrillGrade>>({});

  const areaFilter = areaId === "all" ? undefined : areaId;
  const topicFilter = topicId === "all" ? undefined : topicId;
  const availableTopics = useMemo(
    () => (areaFilter ? getTopicsByArea(areaFilter) : topics),
    [areaFilter],
  );
  const visibleDrills = formulaDrills.filter((drill) => {
    if (areaFilter && drill.areaId !== areaFilter) {
      return false;
    }

    if (topicFilter && drill.topicId !== topicFilter) {
      return false;
    }

    return true;
  });
  const drillAttempts = Object.values(progress.formulaDrillAttempts);
  const attemptedCount = drillAttempts.length;
  const correctCount = drillAttempts.filter((attempt) => attempt.lastCorrect).length;
  const accuracy = attemptedCount === 0 ? null : percent(correctCount, attemptedCount);

  function changeArea(nextAreaId: AreaId | "all") {
    setAreaId(nextAreaId);
    setTopicId("all");
  }

  function gradeDrill(drillId: string) {
    const drill = formulaDrills.find((item) => item.id === drillId);
    if (!drill) {
      return;
    }

    const grade = gradeFormulaDrill(drill, answers[drill.id] ?? "");
    setGrades((current) => ({
      ...current,
      [drill.id]: grade,
    }));
    recordFormulaDrillAttempt(drill.id, grade.correct);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Formula drills"
        title="Turn FAR rules into fast recall"
        description="Practice formulas, thresholds, classifications, and measurement patterns."
        stats={
          <div className="grid gap-3 sm:grid-cols-3">
          <Metric label="Attempted" value={`${attemptedCount}/${formulaDrills.length}`} />
          <Metric label="Latest accuracy" value={accuracy === null ? "-" : `${accuracy}%`} />
          <Metric label="Target" value="85%" />
          </div>
        }
      />

      <section className="grid gap-3 rounded-md border border-border bg-panel p-4 shadow-sm md:grid-cols-[1fr_1fr_auto] md:items-end">
        <label className="space-y-2 text-sm font-semibold text-slate-700">
          FAR area
          <select
            value={areaId}
            onChange={(event) => changeArea(event.target.value as AreaId | "all")}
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
        <label className="space-y-2 text-sm font-semibold text-slate-700">
          Topic
          <select
            value={topicId}
            onChange={(event) => setTopicId(event.target.value)}
            className="w-full rounded-md border border-border bg-white px-3 py-2.5 text-sm font-normal text-foreground shadow-sm"
          >
            <option value="all">All topics</option>
            {availableTopics.map((topic) => (
              <option key={topic.id} value={topic.id}>
                {topic.name}
              </option>
            ))}
          </select>
        </label>
        <div className="rounded-md bg-panel-muted px-3 py-2 text-sm font-semibold text-slate-700">
          {visibleDrills.length} drills
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        {visibleDrills.map((drill) => {
          const topic = getTopic(drill.topicId);
          const grade = grades[drill.id];
          const attempt = progress.formulaDrillAttempts[drill.id];

          return (
            <details
              key={drill.id}
              className="rounded-md border border-border bg-panel p-5 shadow-sm transition hover:border-accent/40 hover:shadow-[var(--shadow-soft)]"
            >
              <summary className="cursor-pointer">
                <span className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <span className="block">
                    <span className="block text-sm font-semibold text-accent-strong">
                      {topic?.name}
                    </span>
                    <span className="mt-2 block text-xl font-semibold text-foreground">
                      {drill.title}
                    </span>
                    <span className="mt-2 block text-sm leading-6 text-slate-600">
                      {drill.prompt}
                    </span>
                  </span>
                  {attempt ? (
                    <span
                      className={`w-fit rounded-sm px-2 py-1 text-xs font-semibold ${
                        attempt.lastCorrect
                          ? "bg-green-50 text-success"
                          : "bg-amber-50 text-warning"
                      }`}
                    >
                      {attempt.lastCorrect ? "Last correct" : "Needs another pass"}
                    </span>
                  ) : (
                    <span className="w-fit rounded-sm bg-panel-muted px-2 py-1 text-xs font-semibold text-slate-500">
                      New
                    </span>
                  )}
                </span>
              </summary>
              <div className="mt-4 border-t border-border pt-4">
                <p className="rounded-sm bg-panel-muted px-3 py-2 font-mono text-sm text-accent-strong">
                  {drill.formula}
                </p>
                <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                  <input
                    value={answers[drill.id] ?? ""}
                    onChange={(event) =>
                      setAnswers((current) => ({
                        ...current,
                        [drill.id]: event.target.value,
                      }))
                    }
                    className="min-w-0 flex-1 rounded-md border border-border bg-white px-3 py-2.5 text-sm text-foreground shadow-sm"
                    placeholder="Enter answer"
                  />
                  <button
                    type="button"
                    onClick={() => gradeDrill(drill.id)}
                    className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent-strong focus-visible:outline-2"
                  >
                    Check
                  </button>
                </div>
                {grade ? (
                  <div
                    className={`mt-4 rounded-md border p-4 text-sm leading-6 ${
                      grade.correct
                        ? "border-green-200 bg-green-50 text-emerald-900"
                        : "border-amber-200 bg-amber-50 text-amber-950"
                    }`}
                  >
                    <p className="font-semibold">
                      {grade.correct ? "Correct" : `Expected answer: ${grade.expected}`}
                    </p>
                    <p className="mt-1">{drill.explanation}</p>
                    {topic ? (
                      <Link
                        href={`/study/${topic.areaId}/${topic.id}`}
                        className="mt-3 inline-flex rounded-md border border-border bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-accent hover:bg-accent-soft focus-visible:outline-2"
                      >
                        Review topic
                      </Link>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </details>
          );
        })}
      </section>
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
