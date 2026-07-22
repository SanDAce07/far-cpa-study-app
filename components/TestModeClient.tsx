"use client";

import { useProgress } from "@/components/ProgressProvider";
import { areas, getArea } from "@/data/areas";
import { getTopic } from "@/data/topics";
import { TEST_MODE_MINUTES, TEST_MODE_QUESTION_COUNT } from "@/lib/config";
import { buildTestlet } from "@/lib/questionBank";
import type { AreaId, Question } from "@/types";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";

type TestStatus = "idle" | "running" | "finished";

interface TestResult {
  scorePercent: number;
  correctCount: number;
  areaBreakdown: Record<AreaId, number>;
}

const emptyBreakdown: Record<AreaId, number> = {
  "area-1": 0,
  "area-2": 0,
  "area-3": 0,
};

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return `${minutes}:${remainder.toString().padStart(2, "0")}`;
}

function calculateResult(
  testQuestions: Question[],
  answers: Record<string, number>,
): TestResult {
  const correctCount = testQuestions.filter(
    (question) => answers[question.id] === question.correctIndex,
  ).length;
  const areaBreakdown = { ...emptyBreakdown };

  areas.forEach((area) => {
    const areaQuestions = testQuestions.filter(
      (question) => question.areaId === area.id,
    );
    const areaCorrect = areaQuestions.filter(
      (question) => answers[question.id] === question.correctIndex,
    ).length;
    areaBreakdown[area.id] =
      areaQuestions.length === 0
        ? 0
        : Math.round((areaCorrect / areaQuestions.length) * 100);
  });

  return {
    scorePercent: Math.round((correctCount / testQuestions.length) * 100),
    correctCount,
    areaBreakdown,
  };
}

export function TestModeClient() {
  const { recordTestResult } = useProgress();
  const [status, setStatus] = useState<TestStatus>("idle");
  const [testQuestions, setTestQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [secondsRemaining, setSecondsRemaining] = useState(TEST_MODE_MINUTES * 60);
  const [result, setResult] = useState<TestResult | null>(null);

  const currentQuestion = testQuestions[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const missedQuestions = useMemo(() => {
    if (!result) {
      return [];
    }

    return testQuestions.filter(
      (question) => answers[question.id] !== question.correctIndex,
    );
  }, [answers, result, testQuestions]);

  const finishTest = useCallback(() => {
    if (status !== "running" || testQuestions.length === 0) {
      return;
    }

    const nextResult = calculateResult(testQuestions, answers);
    setResult(nextResult);
    setStatus("finished");
    recordTestResult({
      date: new Date().toISOString(),
      scorePercent: nextResult.scorePercent,
      areaBreakdown: nextResult.areaBreakdown,
      mode: "mini",
    });
  }, [answers, recordTestResult, status, testQuestions]);

  useEffect(() => {
    if (status !== "running") {
      return;
    }

    const timer = window.setInterval(() => {
      setSecondsRemaining((current) => {
        if (current <= 1) {
          window.setTimeout(finishTest, 0);
          return 0;
        }

        return current - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [finishTest, status]);

  function startTest() {
    setTestQuestions(buildTestlet(TEST_MODE_QUESTION_COUNT));
    setCurrentIndex(0);
    setAnswers({});
    setSecondsRemaining(TEST_MODE_MINUTES * 60);
    setResult(null);
    setStatus("running");
  }

  function chooseAnswer(choiceIndex: number) {
    if (!currentQuestion) {
      return;
    }

    setAnswers((current) => ({
      ...current,
      [currentQuestion.id]: choiceIndex,
    }));
  }

  if (status === "idle") {
    return (
      <div className="space-y-6">
        <section className="rounded-md border border-border bg-panel p-5">
          <p className="text-sm font-semibold uppercase tracking-normal text-accent-strong">
            Test Mode
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-foreground">
            Timed 20-question FAR mini testlet
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
            Questions are pulled proportionally across the three blueprint areas.
            Feedback is held until the end so the flow feels closer to exam day.
          </p>
          <button
            type="button"
            onClick={startTest}
            className="mt-5 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent-strong focus-visible:outline-2"
          >
            Start testlet
          </button>
        </section>
      </div>
    );
  }

  if (status === "finished" && result) {
    return (
      <div className="space-y-6">
        <section className="rounded-md border border-border bg-panel p-5">
          <p className="text-sm font-semibold uppercase tracking-normal text-accent-strong">
            Results
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-foreground">
            {result.scorePercent}% score
          </h1>
          <p className="mt-3 text-base text-slate-600">
            {result.correctCount} of {testQuestions.length} questions correct.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {areas.map((area) => (
              <div
                key={area.id}
                className="rounded-md border border-border bg-panel-muted p-4"
              >
                <p className="text-sm font-semibold text-slate-700">
                  {area.shortTitle}
                </p>
                <p className="mt-2 text-2xl font-semibold text-foreground">
                  {result.areaBreakdown[area.id]}%
                </p>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={startTest}
            className="mt-5 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent-strong focus-visible:outline-2"
          >
            Start a new testlet
          </button>
        </section>

        <section className="rounded-md border border-border bg-panel p-5">
          <h2 className="text-xl font-semibold text-foreground">
            Missed Questions
          </h2>
          {missedQuestions.length === 0 ? (
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Clean pass. No missed questions in this testlet.
            </p>
          ) : (
            <div className="mt-4 space-y-4">
              {missedQuestions.map((question) => {
                const topic = getTopic(question.topicId);
                return (
                  <article
                    key={question.id}
                    className="rounded-md border border-border bg-white p-4"
                  >
                    <p className="text-sm font-semibold text-slate-500">
                      {topic?.name}
                    </p>
                    <h3 className="mt-2 text-base font-semibold leading-7 text-foreground">
                      {question.stem}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-700">
                      {question.rationale}
                    </p>
                    {topic ? (
                      <Link
                        href={`/study/${topic.areaId}/${topic.id}`}
                        className="mt-3 inline-flex rounded-md border border-border px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-accent hover:bg-accent-soft focus-visible:outline-2"
                      >
                        Review guide
                      </Link>
                    ) : null}
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="rounded-md border border-border bg-panel p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-normal text-accent-strong">
              Question {currentIndex + 1} of {testQuestions.length}
            </p>
            <h1 className="mt-2 text-2xl font-semibold text-foreground">
              Timed FAR testlet
            </h1>
          </div>
          <div className="rounded-md border border-border bg-panel-muted px-4 py-3 text-lg font-semibold text-foreground">
            {formatTime(secondsRemaining)}
          </div>
        </div>
        <p className="mt-3 text-sm text-slate-600">
          Answered {answeredCount} of {testQuestions.length}. Feedback appears
          after submission.
        </p>
      </section>

      {currentQuestion ? (
        <section className="rounded-md border border-border bg-panel p-5">
          <p className="text-sm font-semibold text-slate-500">
            {getArea(currentQuestion.areaId)?.shortTitle}
          </p>
          <h2 className="mt-3 text-xl font-semibold leading-8 text-foreground">
            {currentQuestion.stem}
          </h2>
          <div className="mt-5 grid gap-3">
            {currentQuestion.choices.map((choice, index) => (
              <button
                key={choice}
                type="button"
                onClick={() => chooseAnswer(index)}
                className={`rounded-md border px-4 py-3 text-left text-sm leading-6 transition focus-visible:outline-2 ${
                  answers[currentQuestion.id] === index
                    ? "border-accent bg-accent-soft text-accent-strong"
                    : "border-border bg-white text-slate-700 hover:border-accent hover:bg-accent-soft"
                }`}
              >
                {choice}
              </button>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap justify-between gap-3">
            <button
              type="button"
              onClick={() => setCurrentIndex((current) => Math.max(0, current - 1))}
              disabled={currentIndex === 0}
              className="rounded-md border border-border px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-accent hover:bg-accent-soft disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2"
            >
              Previous
            </button>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() =>
                  setCurrentIndex((current) =>
                    Math.min(testQuestions.length - 1, current + 1),
                  )
                }
                disabled={currentIndex === testQuestions.length - 1}
                className="rounded-md border border-border px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-accent hover:bg-accent-soft disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2"
              >
                Next
              </button>
              <button
                type="button"
                onClick={finishTest}
                className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent-strong focus-visible:outline-2"
              >
                Submit testlet
              </button>
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
