"use client";

import { useProgress } from "@/components/ProgressProvider";

export function ReviewedToggle({ topicId }: { topicId: string }) {
  const { progress, setTopicReviewed } = useProgress();
  const reviewed = progress.reviewedTopics.includes(topicId);

  return (
    <label className="inline-flex cursor-pointer items-center gap-3 rounded-md border border-border bg-panel px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-accent/40 hover:bg-white">
      <input
        type="checkbox"
        checked={reviewed}
        onChange={(event) => setTopicReviewed(topicId, event.target.checked)}
        className="h-4 w-4 accent-accent"
      />
      {reviewed ? "Reviewed" : "Mark reviewed"}
    </label>
  );
}
