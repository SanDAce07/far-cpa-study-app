"use client";

import { useProgress } from "@/components/ProgressProvider";
import { getTopic } from "@/data/topics";
import { gradeSimulation } from "@/lib/grading";
import type { TaskSimulation } from "@/types";
import Link from "next/link";
import { useMemo, useState } from "react";

type SimulationResult = ReturnType<typeof gradeSimulation>;

export function SimulationPlayerClient({
  simulation,
}: {
  simulation: TaskSimulation;
}) {
  const { recordSimulationAttempt } = useProgress();
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<SimulationResult | null>(null);

  const answeredCount = useMemo(
    () =>
      simulation.tasks.filter((task) => (answers[task.id] ?? "").trim().length > 0)
        .length,
    [answers, simulation.tasks],
  );
  const primaryTopic = getTopic(simulation.topicIds[0]);

  function setAnswer(taskId: string, value: string) {
    setAnswers((current) => ({
      ...current,
      [taskId]: value,
    }));
  }

  function submitSimulation() {
    const nextResult = gradeSimulation(simulation, answers);
    setResult(nextResult);
    recordSimulationAttempt(simulation.id, {
      date: new Date().toISOString(),
      scorePercent: nextResult.scorePercent,
      correctTasks: nextResult.correctTasks,
      totalTasks: nextResult.totalTasks,
    });
  }

  function resetSimulation() {
    setAnswers({});
    setResult(null);
  }

  return (
    <div className="space-y-6">
      <section className="rounded-md border border-border bg-panel p-5">
        <p className="text-sm font-semibold uppercase tracking-normal text-accent-strong">
          FAR Simulation | {simulation.skillLevel}
          {simulation.format ? ` | ${simulation.format}` : ""}
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-foreground">
          {simulation.title}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
          {simulation.scenario}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <span className="rounded-sm bg-panel-muted px-3 py-2 text-sm font-semibold text-slate-700">
            {simulation.estimatedMinutes} minutes
          </span>
          <span className="rounded-sm bg-panel-muted px-3 py-2 text-sm font-semibold text-slate-700">
            {answeredCount}/{simulation.tasks.length} tasks answered
          </span>
          {primaryTopic ? (
            <Link
              href={`/study/${primaryTopic.areaId}/${primaryTopic.id}`}
              className="rounded-sm border border-border px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-accent hover:bg-accent-soft focus-visible:outline-2"
            >
              Review study guide
            </Link>
          ) : null}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        {simulation.exhibits.map((exhibit) => (
          <article
            key={exhibit.title}
            className="rounded-md border border-border bg-panel p-5"
          >
            <h2 className="text-lg font-semibold text-foreground">
              {exhibit.title}
            </h2>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-700">
              {exhibit.lines.map((line) => (
                <li key={line} className="rounded-sm bg-panel-muted px-3 py-2">
                  {line}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="rounded-md border border-border bg-panel p-5">
        <h2 className="text-xl font-semibold text-foreground">Tasks</h2>
        <div className="mt-5 grid gap-4">
          {simulation.tasks.map((task, index) => {
            const taskResult = result?.taskResults.find(
              (item) => item.task.id === task.id,
            );

            return (
              <article
                key={task.id}
                className="rounded-md border border-border bg-white p-4"
              >
                <label className="block text-sm font-semibold leading-6 text-foreground">
                  <span className="text-slate-500">Task {index + 1}. </span>
                  {task.prompt}
                </label>
                {task.type === "select" ? (
                  <select
                    value={answers[task.id] ?? ""}
                    disabled={result !== null}
                    onChange={(event) => setAnswer(task.id, event.target.value)}
                    className="mt-3 w-full rounded-md border border-border bg-white px-3 py-2 text-sm text-foreground disabled:bg-panel-muted"
                  >
                    <option value="">Select an answer</option>
                    {task.choices?.map((choice) => (
                      <option key={choice} value={choice}>
                        {choice}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    value={answers[task.id] ?? ""}
                    disabled={result !== null}
                    onChange={(event) => setAnswer(task.id, event.target.value)}
                    inputMode={task.type === "number" ? "decimal" : "text"}
                    className="mt-3 w-full rounded-md border border-border bg-white px-3 py-2 text-sm text-foreground disabled:bg-panel-muted"
                    placeholder={
                      task.type === "number"
                        ? "Enter amount, no commas required"
                        : "Enter answer"
                    }
                  />
                )}
                {taskResult ? (
                  <div
                    className={`mt-4 rounded-md border p-4 text-sm leading-6 ${
                      taskResult.correct
                        ? "border-green-200 bg-green-50 text-emerald-900"
                        : "border-amber-200 bg-amber-50 text-amber-950"
                    }`}
                  >
                    <p className="font-semibold">
                      {taskResult.correct
                        ? "Correct"
                        : `Expected answer: ${taskResult.expected}`}
                    </p>
                    <p className="mt-1">{task.explanation}</p>
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
        <div className="mt-5 flex flex-wrap justify-between gap-3">
          <Link
            href="/simulations"
            className="rounded-md border border-border px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-accent hover:bg-accent-soft focus-visible:outline-2"
          >
            Back to simulations
          </Link>
          <div className="flex gap-2">
            {result ? (
              <button
                type="button"
                onClick={resetSimulation}
                className="rounded-md border border-border px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-accent hover:bg-accent-soft focus-visible:outline-2"
              >
                Try again
              </button>
            ) : null}
            <button
              type="button"
              onClick={submitSimulation}
              disabled={result !== null}
              className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent-strong disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2"
            >
              Submit simulation
            </button>
          </div>
        </div>
      </section>

      {result ? (
        <section className="rounded-md border border-border bg-panel p-5">
          <p className="text-sm font-semibold uppercase tracking-normal text-accent-strong">
            Simulation result
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-foreground">
            {result.scorePercent}%
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            {result.correctTasks} of {result.totalTasks} tasks correct. Save this
            score only as a practice signal; the real CPA Exam uses scaled scoring.
          </p>
        </section>
      ) : null}
    </div>
  );
}
