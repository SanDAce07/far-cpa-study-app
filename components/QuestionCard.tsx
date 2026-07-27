"use client";

import { getFarBlueprintGroup } from "@/data/farExamSpec";
import type { Question } from "@/types";

const letters = ["A", "B", "C", "D"];

const qualityLabels: Record<Question["qualityTier"], string> = {
  "cpa-level": "CPA-level",
  foundation: "Foundation",
  "calculation-lab": "Calc lab",
};

const qualityClasses: Record<Question["qualityTier"], string> = {
  "cpa-level": "bg-green-50 text-success",
  foundation: "bg-panel-muted text-slate-600",
  "calculation-lab": "bg-amber-50 text-warning",
};

export function QuestionCard({
  question,
  selectedIndex,
  onSelect,
}: {
  question: Question;
  selectedIndex: number | null;
  onSelect: (choiceIndex: number) => void;
}) {
  const answered = selectedIndex !== null;
  const blueprintGroup = getFarBlueprintGroup(question.blueprintGroupId);

  return (
    <section className="rounded-md border border-border bg-panel p-5">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-sm bg-accent-soft px-2 py-1 text-xs font-semibold uppercase tracking-normal text-accent-strong">
          {question.difficulty}
        </span>
        <span
          className={`rounded-sm px-2 py-1 text-xs font-semibold ${qualityClasses[question.qualityTier]}`}
        >
          {qualityLabels[question.qualityTier]}
        </span>
        <span className="text-xs font-semibold text-slate-500">
          Question {question.id.split("-").at(-1)}
        </span>
        <span className="rounded-sm bg-panel-muted px-2 py-1 text-xs font-semibold text-slate-600">
          {question.skillLevel}
        </span>
        {blueprintGroup ? (
          <span className="rounded-sm bg-panel-muted px-2 py-1 text-xs font-semibold text-slate-600">
            {blueprintGroup.code}
          </span>
        ) : null}
      </div>
      <h2 className="mt-4 text-xl font-semibold leading-8 text-foreground">
        {question.stem}
      </h2>
      <div className="mt-5 grid gap-3">
        {question.choices.map((choice, index) => {
          const isCorrect = answered && index === question.correctIndex;
          const isSelected = answered && index === selectedIndex;
          const isWrongSelection = isSelected && index !== question.correctIndex;
          return (
            <button
              key={choice}
              type="button"
              disabled={answered}
              onClick={() => onSelect(index)}
              className={`flex min-h-14 w-full items-start gap-3 rounded-md border px-4 py-3 text-left text-sm leading-6 transition focus-visible:outline-2 ${
                isCorrect
                  ? "border-success bg-green-50 text-green-900"
                  : isWrongSelection
                    ? "border-danger bg-rose-50 text-rose-900"
                    : "border-border bg-white text-slate-700 hover:border-accent hover:bg-accent-soft"
              } ${answered ? "cursor-default" : "cursor-pointer"}`}
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border border-current text-xs font-bold">
                {letters[index]}
              </span>
              <span>{choice}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
