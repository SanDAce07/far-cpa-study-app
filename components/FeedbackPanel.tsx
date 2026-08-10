"use client";

import { getTopic } from "@/data/topics";
import type { Question } from "@/types";
import Link from "next/link";

export function FeedbackPanel({
  question,
  selectedIndex,
}: {
  question: Question;
  selectedIndex: number | null;
}) {
  if (selectedIndex === null) {
    return null;
  }

  const correct = selectedIndex === question.correctIndex;
  const topic = getTopic(question.topicId);

  return (
    <section
      className={`rounded-md border p-5 shadow-[var(--shadow-card)] ${
        correct
          ? "border-success/70 bg-[linear-gradient(135deg,#f0fdf4,#ffffff)] text-green-950"
          : "border-danger/70 bg-[linear-gradient(135deg,#fff1f2,#ffffff)] text-rose-950"
      }`}
      aria-live="polite"
    >
      <p className="text-sm font-semibold uppercase tracking-normal">
        {correct ? "Correct" : "Incorrect"}
      </p>
      <h2 className="mt-2 text-xl font-semibold">Rationale</h2>
      <p className="mt-3 text-sm leading-6">{question.rationale}</p>
      {topic ? (
        <Link
          href={`/study/${topic.areaId}/${topic.id}`}
          className="mt-4 inline-flex rounded-md border border-current bg-white/50 px-3 py-2 text-sm font-semibold transition hover:bg-white focus-visible:outline-2"
        >
          Review study guide
        </Link>
      ) : null}
    </section>
  );
}
