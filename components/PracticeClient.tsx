"use client";

import { FeedbackPanel } from "@/components/FeedbackPanel";
import { useProgress } from "@/components/ProgressProvider";
import { QuestionCard } from "@/components/QuestionCard";
import { areas } from "@/data/areas";
import { getTopic, getTopicsByArea, topics } from "@/data/topics";
import { getFilteredQuestions, getNextQuestion } from "@/lib/questionBank";
import type { AreaId, Question } from "@/types";
import { useMemo, useState } from "react";

export function PracticeClient({
  initialAreaId,
  initialTopicId,
}: {
  initialAreaId?: AreaId;
  initialTopicId?: string;
}) {
  const { progress, recordQuestionAttempt } = useProgress();
  const [areaId, setAreaId] = useState<AreaId | "all">(initialAreaId ?? "all");
  const [topicId, setTopicId] = useState(initialTopicId ?? "all");
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(() =>
    getNextQuestion({
      areaId: initialAreaId,
      topicId: initialTopicId,
    }),
  );
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [sessionCorrectIds, setSessionCorrectIds] = useState<string[]>([]);

  const areaFilter = areaId === "all" ? undefined : areaId;
  const topicFilter = topicId === "all" ? undefined : topicId;
  const availableTopics = useMemo(() => {
    if (areaFilter) {
      return getTopicsByArea(areaFilter);
    }

    return topics;
  }, [areaFilter]);
  const questionCount = getFilteredQuestions({
    areaId: areaFilter,
    topicId: topicFilter,
  }).length;
  const activeTopic = topicFilter ? getTopic(topicFilter) : null;

  function handleAreaChange(nextAreaId: AreaId | "all") {
    setAreaId(nextAreaId);
    setTopicId("all");
    setSelectedIndex(null);
    setSessionCorrectIds([]);
    setCurrentQuestion(
      getNextQuestion({
        areaId: nextAreaId === "all" ? undefined : nextAreaId,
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
        excludeQuestionIds: sessionCorrectIds,
        progress,
      }),
    );
  }

  return (
    <div className="space-y-6">
      <section className="rounded-md border border-border bg-panel p-5">
        <p className="text-sm font-semibold uppercase tracking-normal text-accent-strong">
          Practice Question Bank
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-foreground">
          {activeTopic ? activeTopic.name : "Filter by FAR area or topic"}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
          Answer CPA-style multiple-choice questions with instant feedback and
          full rationales. Correct answers are skipped for the rest of this
          practice session.
        </p>
      </section>

      <section className="grid gap-3 rounded-md border border-border bg-panel p-4 md:grid-cols-[1fr_1fr_auto] md:items-end">
        <label className="space-y-2 text-sm font-semibold text-slate-700">
          FAR area
          <select
            value={areaId}
            onChange={(event) => handleAreaChange(event.target.value as AreaId | "all")}
            className="w-full rounded-md border border-border bg-white px-3 py-2 text-sm font-normal text-foreground"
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
            className="w-full rounded-md border border-border bg-white px-3 py-2 text-sm font-normal text-foreground"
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
          {questionCount} questions
        </div>
      </section>

      {currentQuestion ? (
        <div className="grid gap-4 lg:grid-cols-[1fr_420px]">
          <QuestionCard
            question={currentQuestion}
            selectedIndex={selectedIndex}
            onSelect={handleSelect}
          />
          <div className="space-y-4">
            <FeedbackPanel
              question={currentQuestion}
              selectedIndex={selectedIndex}
            />
            {selectedIndex !== null ? (
              <button
                type="button"
                onClick={handleNext}
                className="w-full rounded-md bg-accent px-4 py-3 text-sm font-semibold text-white transition hover:bg-accent-strong focus-visible:outline-2"
              >
                Next question
              </button>
            ) : (
              <div className="rounded-md border border-border bg-panel p-4 text-sm leading-6 text-slate-600">
                Choose an answer to see feedback and a rationale.
              </div>
            )}
          </div>
        </div>
      ) : (
        <section className="rounded-md border border-border bg-panel p-5">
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
