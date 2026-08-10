"use client";

import { FeedbackPanel } from "@/components/FeedbackPanel";
import { PageHeader } from "@/components/PageHeader";
import { useProgress } from "@/components/ProgressProvider";
import { QuestionCard } from "@/components/QuestionCard";
import { areas } from "@/data/areas";
import { getTopic, getTopicsByArea, topics } from "@/data/topics";
import { getFilteredQuestions, getNextQuestion } from "@/lib/questionBank";
import type { AreaId, Question } from "@/types";
import { useEffect, useMemo, useRef, useState } from "react";

export function PracticeClient({
  initialAreaId,
  initialTopicId,
}: {
  initialAreaId?: AreaId;
  initialTopicId?: string;
}) {
  const { progress, ready, recordQuestionAttempt } = useProgress();
  const [areaId, setAreaId] = useState<AreaId | "all">(initialAreaId ?? "all");
  const [topicId, setTopicId] = useState(initialTopicId ?? "all");
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [questionReady, setQuestionReady] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [sessionCorrectIds, setSessionCorrectIds] = useState<string[]>([]);
  const [cpaLevelOnly, setCpaLevelOnly] = useState(false);
  const initializedQuestion = useRef(false);

  const areaFilter = areaId === "all" ? undefined : areaId;
  const topicFilter = topicId === "all" ? undefined : topicId;
  const qualityTierFilter = cpaLevelOnly ? "cpa-level" : undefined;
  const availableTopics = useMemo(() => {
    if (areaFilter) {
      return getTopicsByArea(areaFilter);
    }

    return topics;
  }, [areaFilter]);
  const questionCount = getFilteredQuestions({
    areaId: areaFilter,
    topicId: topicFilter,
    qualityTier: qualityTierFilter,
  }).length;
  const activeTopic = topicFilter ? getTopic(topicFilter) : null;

  useEffect(() => {
    if (!ready || initializedQuestion.current) {
      return;
    }

    initializedQuestion.current = true;
    setCurrentQuestion(
      getNextQuestion({
        areaId: initialAreaId,
        topicId: initialTopicId,
        qualityTier: qualityTierFilter,
        progress,
      }),
    );
    setQuestionReady(true);
  }, [initialAreaId, initialTopicId, progress, qualityTierFilter, ready]);

  function handleAreaChange(nextAreaId: AreaId | "all") {
    setAreaId(nextAreaId);
    setTopicId("all");
    setSelectedIndex(null);
    setSessionCorrectIds([]);
    setCurrentQuestion(
      getNextQuestion({
        areaId: nextAreaId === "all" ? undefined : nextAreaId,
        qualityTier: qualityTierFilter,
        progress,
      }),
    );
  }

  function handleTopicChange(nextTopicId: string) {
    setTopicId(nextTopicId);
    setSelectedIndex(null);
    setSessionCorrectIds([]);
    setCurrentQuestion(
      getNextQuestion({
        areaId: areaFilter,
        topicId: nextTopicId === "all" ? undefined : nextTopicId,
        qualityTier: qualityTierFilter,
        progress,
      }),
    );
  }

  function handleCpaLevelOnlyChange(nextCpaLevelOnly: boolean) {
    setCpaLevelOnly(nextCpaLevelOnly);
    setSelectedIndex(null);
    setSessionCorrectIds([]);
    setCurrentQuestion(
      getNextQuestion({
        areaId: areaFilter,
        topicId: topicFilter,
        qualityTier: nextCpaLevelOnly ? "cpa-level" : undefined,
        progress,
      }),
    );
  }

  function handleSelect(choiceIndex: number) {
    if (!currentQuestion || selectedIndex !== null) {
      return;
    }

    const correct = choiceIndex === currentQuestion.correctIndex;
    setSelectedIndex(choiceIndex);
    recordQuestionAttempt(currentQuestion.id, correct);
    if (correct) {
      setSessionCorrectIds((current) =>
        current.includes(currentQuestion.id)
          ? current
          : [...current, currentQuestion.id],
      );
    }
  }

  function handleNext() {
    setSelectedIndex(null);
    setCurrentQuestion(
      getNextQuestion({
        areaId: areaFilter,
        topicId: topicFilter,
        qualityTier: qualityTierFilter,
        excludeQuestionIds: sessionCorrectIds,
        progress,
      }),
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="MCQ practice"
        title={activeTopic ? activeTopic.name : "Choose an area or topic"}
        description={
          cpaLevelOnly
            ? "Work CPA-level scenario questions with instant rationales."
            : "Work CPA-style questions with instant rationales."
        }
        stats={
          <div className="w-full rounded-md border border-border bg-panel-muted p-4 sm:w-56">
            <p className="text-xs font-semibold uppercase tracking-normal text-slate-500">
              {cpaLevelOnly ? "CPA-level only" : "Available now"}
            </p>
            <p className="mt-1 text-3xl font-semibold text-foreground">
              {questionCount}
            </p>
            <p className="text-sm text-slate-500">questions</p>
          </div>
        }
      />

      <section className="grid gap-3 rounded-md border border-border bg-panel p-4 shadow-sm lg:grid-cols-[1fr_1fr_auto] lg:items-end">
        <label className="space-y-2 text-sm font-semibold text-slate-700">
          FAR area
          <select
            value={areaId}
            onChange={(event) => handleAreaChange(event.target.value as AreaId | "all")}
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
            onChange={(event) => handleTopicChange(event.target.value)}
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
        <label className="flex items-center justify-between gap-3 rounded-md border border-border bg-white px-3 py-2.5 text-sm font-semibold text-slate-700 shadow-sm">
          <span>CPA-level only</span>
          <input
            type="checkbox"
            checked={cpaLevelOnly}
            onChange={(event) => handleCpaLevelOnlyChange(event.target.checked)}
            className="h-4 w-4 accent-accent"
          />
        </label>
      </section>

      {!questionReady ? (
        <section className="rounded-md border border-border bg-panel p-5 text-sm leading-6 text-slate-600 shadow-sm">
          Loading your next question...
        </section>
      ) : currentQuestion ? (
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_380px]">
          <QuestionCard
            question={currentQuestion}
            selectedIndex={selectedIndex}
            onSelect={handleSelect}
          />
          <div className="space-y-4 lg:sticky lg:top-6 lg:self-start">
            <FeedbackPanel
              question={currentQuestion}
              selectedIndex={selectedIndex}
            />
            {selectedIndex !== null ? (
              <button
                type="button"
                onClick={handleNext}
                className="w-full rounded-md bg-accent px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-accent-strong focus-visible:outline-2"
              >
                Next question
              </button>
            ) : (
              <div className="rounded-md border border-border bg-panel p-4 text-sm leading-6 text-slate-600 shadow-sm">
                Choose an answer to see feedback and a rationale.
              </div>
            )}
          </div>
        </div>
      ) : (
        <section className="rounded-md border border-border bg-panel p-5 shadow-sm">
          <h2 className="text-xl font-semibold text-foreground">
            Session complete
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            You answered every available question correctly in this filtered
            session.
          </p>
          <button
            type="button"
            onClick={() => {
              setSessionCorrectIds([]);
              setSelectedIndex(null);
              setCurrentQuestion(
                getNextQuestion({
                  areaId: areaFilter,
                  topicId: topicFilter,
                  qualityTier: qualityTierFilter,
                  progress,
                }),
              );
            }}
            className="mt-4 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent-strong focus-visible:outline-2"
          >
            Restart session
          </button>
        </section>
      )}
    </div>
  );
}
