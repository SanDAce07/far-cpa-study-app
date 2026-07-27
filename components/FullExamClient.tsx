"use client";

import { useProgress } from "@/components/ProgressProvider";
import { areas, getArea } from "@/data/areas";
import { FAR_CONTENT_AREAS, FAR_EXAM_FORMAT } from "@/data/farExamSpec";
import { simulations } from "@/data/simulations";
import { getTopic } from "@/data/topics";
import {
  FULL_EXAM_MCQ_COUNT,
  FULL_EXAM_MINUTES,
  FULL_EXAM_SIMULATION_COUNT,
} from "@/lib/config";
import { gradeSimulation } from "@/lib/grading";
import { percent } from "@/lib/progress";
import { buildMcqSet } from "@/lib/questionBank";
import type { AreaId, Question, TaskSimulation } from "@/types";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";

type ExamStatus = "idle" | "running" | "finished";

interface FullExamResult {
  scorePercent: number;
  mcqScorePercent: number;
  simulationScorePercent: number;
  correctMcqCount: number;
  totalMcqCount: number;
  correctSimulationTasks: number;
  totalSimulationTasks: number;
  areaBreakdown: Record<AreaId, number>;
  missedQuestions: Question[];
  simulationResults: Array<{
    simulation: TaskSimulation;
    result: ReturnType<typeof gradeSimulation>;
  }>;
}

const emptyAreaBreakdown: Record<AreaId, number> = {
  "area-1": 0,
  "area-2": 0,
  "area-3": 0,
};

function formatTime(seconds: number) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainder = seconds % 60;
  return `${hours}:${minutes.toString().padStart(2, "0")}:${remainder
    .toString()
    .padStart(2, "0")}`;
}

function buildSimulationSet() {
  const totalWeight = FAR_CONTENT_AREAS.reduce((sum, area) => sum + area.midpoint, 0);
  const rawSlots = FAR_CONTENT_AREAS.map((area) => {
    const exact = (FULL_EXAM_SIMULATION_COUNT * area.midpoint) / totalWeight;
    return {
      areaId: area.areaId,
      exact,
      slots: Math.floor(exact),
    };
  });
  let assigned = rawSlots.reduce((sum, area) => sum + area.slots, 0);
  rawSlots
    .sort((left, right) => right.exact - right.slots - (left.exact - left.slots))
    .forEach((area) => {
      if (assigned < FULL_EXAM_SIMULATION_COUNT) {
        area.slots += 1;
        assigned += 1;
      }
    });

  const selected = rawSlots.flatMap((slot) =>
    shuffle(
      simulations.filter((simulation) => simulation.areaId === slot.areaId),
    ).slice(0, slot.slots),
  );

  return shuffle(selected);
}

function shuffle<T>(items: T[]) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }

  return copy;
}

function calculateFullExamResult(
  examQuestions: Question[],
  examSimulations: TaskSimulation[],
  mcqAnswers: Record<string, number>,
  simulationAnswers: Record<string, Record<string, string>>,
): FullExamResult {
  const correctMcqCount = examQuestions.filter(
    (question) => mcqAnswers[question.id] === question.correctIndex,
  ).length;
  const missedQuestions = examQuestions.filter(
    (question) => mcqAnswers[question.id] !== question.correctIndex,
  );
  const simulationResults = examSimulations.map((simulation) => ({
    simulation,
    result: gradeSimulation(simulation, simulationAnswers[simulation.id] ?? {}),
  }));
  const correctSimulationTasks = simulationResults.reduce(
    (sum, item) => sum + item.result.correctTasks,
    0,
  );
  const totalSimulationTasks = simulationResults.reduce(
    (sum, item) => sum + item.result.totalTasks,
    0,
  );
  const mcqScorePercent = percent(correctMcqCount, examQuestions.length);
  const simulationScorePercent = percent(correctSimulationTasks, totalSimulationTasks);
  const areaBreakdown = { ...emptyAreaBreakdown };

  areas.forEach((area) => {
    const areaQuestions = examQuestions.filter(
      (question) => question.areaId === area.id,
    );
    const areaQuestionCorrect = areaQuestions.filter(
      (question) => mcqAnswers[question.id] === question.correctIndex,
    ).length;
    const areaSimulationResults = simulationResults.filter(
      (item) => item.simulation.areaId === area.id,
    );
    const areaSimulationTasks = areaSimulationResults.reduce(
      (sum, item) => sum + item.result.totalTasks,
      0,
    );
    const areaSimulationCorrect = areaSimulationResults.reduce(
      (sum, item) => sum + item.result.correctTasks,
      0,
    );

    areaBreakdown[area.id] = percent(
      areaQuestionCorrect + areaSimulationCorrect,
      areaQuestions.length + areaSimulationTasks,
    );
  });

  return {
    scorePercent: Math.round(mcqScorePercent * 0.5 + simulationScorePercent * 0.5),
    mcqScorePercent,
    simulationScorePercent,
    correctMcqCount,
    totalMcqCount: examQuestions.length,
    correctSimulationTasks,
    totalSimulationTasks,
    areaBreakdown,
    missedQuestions,
    simulationResults,
  };
}

export function FullExamClient() {
  const {
    recordQuestionAttempt,
    recordSimulationAttempt,
    recordTestResult,
  } = useProgress();
  const [status, setStatus] = useState<ExamStatus>("idle");
  const [examQuestions, setExamQuestions] = useState<Question[]>([]);
  const [examSimulations, setExamSimulations] = useState<TaskSimulation[]>([]);
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [simulationAnswers, setSimulationAnswers] = useState<
    Record<string, Record<string, string>>
  >({});
  const [secondsRemaining, setSecondsRemaining] = useState(FULL_EXAM_MINUTES * 60);
  const [result, setResult] = useState<FullExamResult | null>(null);

  const answeredMcqs = Object.keys(mcqAnswers).length;
  const totalSimulationTasks = useMemo(
    () => examSimulations.reduce((sum, simulation) => sum + simulation.tasks.length, 0),
    [examSimulations],
  );
  const answeredSimulationTasks = examSimulations.reduce(
    (sum, simulation) =>
      sum +
      simulation.tasks.filter(
        (task) =>
          (simulationAnswers[simulation.id]?.[task.id] ?? "").trim().length > 0,
      ).length,
    0,
  );
  const mcqTestlets = useMemo(
    () => [
      {
        label: FAR_EXAM_FORMAT.testlets[0].label,
        questions: examQuestions.slice(0, FAR_EXAM_FORMAT.testlets[0].mcqs),
        offset: 0,
      },
      {
        label: FAR_EXAM_FORMAT.testlets[1].label,
        questions: examQuestions.slice(
          FAR_EXAM_FORMAT.testlets[0].mcqs,
          FAR_EXAM_FORMAT.testlets[0].mcqs + FAR_EXAM_FORMAT.testlets[1].mcqs,
        ),
        offset: FAR_EXAM_FORMAT.testlets[0].mcqs,
      },
    ],
    [examQuestions],
  );
  const simulationTestlets = useMemo(() => {
    const tbsTestlets = FAR_EXAM_FORMAT.testlets.filter(
      (testlet) => testlet.simulations > 0,
    );

    return tbsTestlets.map((testlet, index) => {
      const start = tbsTestlets
        .slice(0, index)
        .reduce((sum, priorTestlet) => sum + priorTestlet.simulations, 0);

      return {
        label: testlet.label,
        simulations: examSimulations.slice(start, start + testlet.simulations),
        offset: start,
      };
    });
  }, [examSimulations]);

  const finishExam = useCallback(() => {
    if (status !== "running" || examQuestions.length === 0) {
      return;
    }

    const nextResult = calculateFullExamResult(
      examQuestions,
      examSimulations,
      mcqAnswers,
      simulationAnswers,
    );
    const resultDate = new Date().toISOString();
    setResult(nextResult);
    setStatus("finished");

    examQuestions.forEach((question) => {
      recordQuestionAttempt(question.id, mcqAnswers[question.id] === question.correctIndex);
    });
    nextResult.simulationResults.forEach(({ simulation, result: simulationResult }) => {
      recordSimulationAttempt(simulation.id, {
        date: resultDate,
        scorePercent: simulationResult.scorePercent,
        correctTasks: simulationResult.correctTasks,
        totalTasks: simulationResult.totalTasks,
      });
    });
    recordTestResult({
      date: resultDate,
      scorePercent: nextResult.scorePercent,
      areaBreakdown: nextResult.areaBreakdown,
      mode: "full",
      simulationScorePercent: nextResult.simulationScorePercent,
    });
  }, [
    examQuestions,
    examSimulations,
    mcqAnswers,
    recordQuestionAttempt,
    recordSimulationAttempt,
    recordTestResult,
    simulationAnswers,
    status,
  ]);

  useEffect(() => {
    if (status !== "running") {
      return;
    }

    const timer = window.setInterval(() => {
      setSecondsRemaining((current) => {
        if (current <= 1) {
          window.setTimeout(finishExam, 0);
          return 0;
        }

        return current - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [finishExam, status]);

  function startExam() {
    setExamQuestions(buildMcqSet(FULL_EXAM_MCQ_COUNT));
    setExamSimulations(buildSimulationSet().slice(0, FULL_EXAM_SIMULATION_COUNT));
    setMcqAnswers({});
    setSimulationAnswers({});
    setSecondsRemaining(FULL_EXAM_MINUTES * 60);
    setResult(null);
    setStatus("running");
  }

  function setSimulationAnswer(
    simulationId: string,
    taskId: string,
    answer: string,
  ) {
    setSimulationAnswers((current) => ({
      ...current,
      [simulationId]: {
        ...(current[simulationId] ?? {}),
        [taskId]: answer,
      },
    }));
  }

  if (status === "idle") {
    return (
      <div className="space-y-6">
        <section className="rounded-md border border-border bg-panel p-5">
          <p className="text-sm font-semibold uppercase tracking-normal text-accent-strong">
            Full Exam Rehearsal
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-foreground">
            4-hour FAR practice set
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
            This combines {FULL_EXAM_MCQ_COUNT} blueprint-weighted MCQs with{" "}
            {FULL_EXAM_SIMULATION_COUNT} task-based simulations. Scoring is a
            local raw-score proxy with MCQs and simulations weighted equally.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <Metric label="MCQs" value={FULL_EXAM_MCQ_COUNT.toString()} />
            <Metric label="Simulations" value={FULL_EXAM_SIMULATION_COUNT.toString()} />
            <Metric label="Time" value={`${FULL_EXAM_MINUTES} min`} />
          </div>
          <button
            type="button"
            onClick={startExam}
            className="mt-5 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent-strong focus-visible:outline-2"
          >
            Start full exam
          </button>
        </section>
      </div>
    );
  }

  if (status === "finished" && result) {
    const missedSimulationTasks = result.simulationResults.flatMap(
      ({ simulation, result: simulationResult }) =>
        simulationResult.taskResults
          .filter((taskResult) => !taskResult.correct)
          .map((taskResult) => ({
            simulation,
            taskResult,
          })),
    );

    return (
      <div className="space-y-6">
        <section className="rounded-md border border-border bg-panel p-5">
          <p className="text-sm font-semibold uppercase tracking-normal text-accent-strong">
            Full exam result
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-foreground">
            {result.scorePercent}% raw-score proxy
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
            MCQs and simulations are weighted 50/50 in this local practice
            score. The official CPA Exam reports scaled scores, so use this as a
            readiness signal rather than a pass guarantee.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-4">
            <Metric
              label="MCQ score"
              value={`${result.mcqScorePercent}%`}
              helper={`${result.correctMcqCount}/${result.totalMcqCount}`}
            />
            <Metric
              label="Simulation score"
              value={`${result.simulationScorePercent}%`}
              helper={`${result.correctSimulationTasks}/${result.totalSimulationTasks}`}
            />
            <Metric label="Time left" value={formatTime(secondsRemaining)} />
            <Metric
              label="Target"
              value={result.scorePercent >= 80 ? "Met" : "Keep building"}
            />
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {areas.map((area) => (
              <span
                key={area.id}
                className="rounded-sm bg-panel-muted px-2 py-1 text-xs font-semibold text-slate-600"
              >
                {area.shortTitle}: {result.areaBreakdown[area.id]}%
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={startExam}
            className="mt-5 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent-strong focus-visible:outline-2"
          >
            Start another full exam
          </button>
        </section>

        <section className="rounded-md border border-border bg-panel p-5">
          <h2 className="text-xl font-semibold text-foreground">Review List</h2>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <div className="rounded-md border border-border bg-white p-4">
              <h3 className="text-base font-semibold text-foreground">
                Missed MCQs
              </h3>
              {result.missedQuestions.length === 0 ? (
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  No missed MCQs.
                </p>
              ) : (
                <div className="mt-4 space-y-4">
                  {result.missedQuestions.slice(0, 12).map((question) => {
                    const topic = getTopic(question.topicId);
                    return (
                      <article key={question.id} className="border-t border-border pt-4">
                        <p className="text-sm font-semibold text-slate-500">
                          {topic?.name}
                        </p>
                        <p className="mt-2 text-sm leading-6 text-slate-700">
                          {question.stem}
                        </p>
                        <p className="mt-2 text-sm leading-6 text-slate-600">
                          {question.rationale}
                        </p>
                      </article>
                    );
                  })}
                  {result.missedQuestions.length > 12 ? (
                    <p className="text-sm text-slate-500">
                      Showing 12 of {result.missedQuestions.length} missed MCQs.
                    </p>
                  ) : null}
                </div>
              )}
            </div>
            <div className="rounded-md border border-border bg-white p-4">
              <h3 className="text-base font-semibold text-foreground">
                Missed simulation tasks
              </h3>
              {missedSimulationTasks.length === 0 ? (
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  No missed simulation tasks.
                </p>
              ) : (
                <div className="mt-4 space-y-4">
                  {missedSimulationTasks.map(({ simulation, taskResult }) => (
                    <article
                      key={`${simulation.id}-${taskResult.task.id}`}
                      className="border-t border-border pt-4"
                    >
                      <p className="text-sm font-semibold text-slate-500">
                        {simulation.title}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-slate-700">
                        {taskResult.task.prompt}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        Expected {taskResult.expected}. {taskResult.task.explanation}
                      </p>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="sticky top-0 z-10 rounded-md border border-border bg-panel p-5 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-normal text-accent-strong">
              Full FAR rehearsal
            </p>
            <h1 className="mt-2 text-2xl font-semibold text-foreground">
              {formatTime(secondsRemaining)}
            </h1>
          </div>
          <div className="grid gap-2 text-sm text-slate-600 sm:grid-cols-2">
            <span className="rounded-sm bg-panel-muted px-3 py-2">
              MCQs answered: {answeredMcqs}/{examQuestions.length}
            </span>
            <span className="rounded-sm bg-panel-muted px-3 py-2">
              Simulation tasks: {answeredSimulationTasks}/{totalSimulationTasks}
            </span>
          </div>
          <button
            type="button"
            onClick={finishExam}
            className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent-strong focus-visible:outline-2"
          >
            Submit exam
          </button>
        </div>
      </section>

      {mcqTestlets.map((testlet) => (
        <section
          key={testlet.label}
          className="rounded-md border border-border bg-panel p-5"
        >
          <h2 className="text-xl font-semibold text-foreground">
            {testlet.label}
          </h2>
          <div className="mt-5 grid gap-4">
            {testlet.questions.map((question, questionIndex) => (
              <article
                key={question.id}
                className="rounded-md border border-border bg-white p-4"
              >
                <p className="text-sm font-semibold text-slate-500">
                  Question {testlet.offset + questionIndex + 1} |{" "}
                  {getArea(question.areaId)?.shortTitle} | {question.skillLevel}
                </p>
                <h3 className="mt-2 text-base font-semibold leading-7 text-foreground">
                  {question.stem}
                </h3>
                <div className="mt-4 grid gap-2">
                  {question.choices.map((choice, choiceIndex) => (
                    <label
                      key={`${question.id}-${choiceIndex}`}
                      className={`rounded-md border px-3 py-2 text-sm leading-6 transition ${
                        mcqAnswers[question.id] === choiceIndex
                          ? "border-accent bg-accent-soft text-accent-strong"
                          : "border-border bg-white text-slate-700"
                      }`}
                    >
                      <input
                        type="radio"
                        name={question.id}
                        checked={mcqAnswers[question.id] === choiceIndex}
                        onChange={() =>
                          setMcqAnswers((current) => ({
                            ...current,
                            [question.id]: choiceIndex,
                          }))
                        }
                        className="mr-2"
                      />
                      {choice}
                    </label>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}

      {simulationTestlets.map((testlet) => (
        <section
          key={testlet.label}
          className="rounded-md border border-border bg-panel p-5"
        >
          <h2 className="text-xl font-semibold text-foreground">
            {testlet.label}
          </h2>
          <div className="mt-5 grid gap-5">
            {testlet.simulations.map((simulation, simulationIndex) => (
              <article
                key={simulation.id}
                className="rounded-md border border-border bg-white p-4"
              >
                <p className="text-sm font-semibold text-accent-strong">
                  Simulation {testlet.offset + simulationIndex + 1} |{" "}
                  {simulation.title}
                  {simulation.format ? ` | ${simulation.format}` : ""}
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {simulation.scenario}
                </p>
                <div className="mt-4 grid gap-3 lg:grid-cols-2">
                  {simulation.exhibits.map((exhibit) => (
                    <div
                      key={exhibit.title}
                      className="rounded-md border border-border bg-panel-muted p-3"
                    >
                      <h3 className="text-sm font-semibold text-foreground">
                        {exhibit.title}
                      </h3>
                      <ul className="mt-2 space-y-1 text-sm leading-6 text-slate-700">
                        {exhibit.lines.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="mt-4 grid gap-3">
                  {simulation.tasks.map((task, taskIndex) => (
                    <div
                      key={task.id}
                      className="rounded-md border border-border bg-panel p-4"
                    >
                      <label className="block text-sm font-semibold leading-6 text-foreground">
                        Task {taskIndex + 1}. {task.prompt}
                      </label>
                      {task.type === "select" ? (
                        <select
                          value={simulationAnswers[simulation.id]?.[task.id] ?? ""}
                          onChange={(event) =>
                            setSimulationAnswer(
                              simulation.id,
                              task.id,
                              event.target.value,
                            )
                          }
                          className="mt-3 w-full rounded-md border border-border bg-white px-3 py-2 text-sm text-foreground"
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
                          value={simulationAnswers[simulation.id]?.[task.id] ?? ""}
                          onChange={(event) =>
                            setSimulationAnswer(
                              simulation.id,
                              task.id,
                              event.target.value,
                            )
                          }
                          inputMode={task.type === "number" ? "decimal" : "text"}
                          className="mt-3 w-full rounded-md border border-border bg-white px-3 py-2 text-sm text-foreground"
                          placeholder="Enter answer"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}

      <section className="rounded-md border border-border bg-panel p-5">
        <div className="flex flex-wrap justify-between gap-3">
          <Link
            href="/"
            className="rounded-md border border-border px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-accent hover:bg-accent-soft focus-visible:outline-2"
          >
            Leave exam
          </Link>
          <button
            type="button"
            onClick={finishExam}
            className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent-strong focus-visible:outline-2"
          >
            Submit exam
          </button>
        </div>
      </section>
    </div>
  );
}

function Metric({
  label,
  value,
  helper,
}: {
  label: string;
  value: string;
  helper?: string;
}) {
  return (
    <div className="rounded-md border border-border bg-panel-muted p-3">
      <p className="text-xs font-semibold uppercase tracking-normal text-slate-500">
        {label}
      </p>
      <p className="mt-1 text-2xl font-semibold text-foreground">{value}</p>
      {helper ? <p className="mt-1 text-xs text-slate-500">{helper}</p> : null}
    </div>
  );
}
