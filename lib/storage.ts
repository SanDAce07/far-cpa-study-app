import type { SimulationAttempt, TestHistoryEntry, UserProgress } from "@/types";

const STORAGE_KEY = "far-study-progress-v1";

export const emptyProgress: UserProgress = {
  reviewedTopics: [],
  questionAttempts: {},
  simulationAttempts: {},
  formulaDrillAttempts: {},
  testHistory: [],
};

function isProgress(value: unknown): value is UserProgress {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as Partial<UserProgress>;
  return (
    Array.isArray(candidate.reviewedTopics) &&
    typeof candidate.questionAttempts === "object" &&
    candidate.questionAttempts !== null &&
    Array.isArray(candidate.testHistory)
  );
}

export function loadProgress(): UserProgress {
  if (typeof window === "undefined") {
    return emptyProgress;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return emptyProgress;
    }

    const parsed = JSON.parse(raw) as unknown;
    if (!isProgress(parsed)) {
      return emptyProgress;
    }

    return {
      reviewedTopics: [...parsed.reviewedTopics],
      questionAttempts: { ...parsed.questionAttempts },
      simulationAttempts: { ...(parsed.simulationAttempts ?? {}) },
      formulaDrillAttempts: { ...(parsed.formulaDrillAttempts ?? {}) },
      testHistory: [...parsed.testHistory],
    };
  } catch {
    return emptyProgress;
  }
}

export function saveProgress(progress: UserProgress) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function clearProgress() {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.removeItem(STORAGE_KEY);
}

export function withReviewedTopic(
  progress: UserProgress,
  topicId: string,
  reviewed: boolean,
): UserProgress {
  const reviewedSet = new Set(progress.reviewedTopics);
  if (reviewed) {
    reviewedSet.add(topicId);
  } else {
    reviewedSet.delete(topicId);
  }

  return {
    ...progress,
    reviewedTopics: Array.from(reviewedSet).sort(),
  };
}

export function withQuestionAttempt(
  progress: UserProgress,
  questionId: string,
  correct: boolean,
): UserProgress {
  const prior = progress.questionAttempts[questionId];

  return {
    ...progress,
    questionAttempts: {
      ...progress.questionAttempts,
      [questionId]: {
        attempts: (prior?.attempts ?? 0) + 1,
        lastCorrect: correct,
        lastAttemptedAt: new Date().toISOString(),
      },
    },
  };
}

export function withTestResult(
  progress: UserProgress,
  result: TestHistoryEntry,
): UserProgress {
  return {
    ...progress,
    testHistory: [result, ...progress.testHistory].slice(0, 20),
  };
}

export function withSimulationAttempt(
  progress: UserProgress,
  simulationId: string,
  attempt: SimulationAttempt,
): UserProgress {
  const priorAttempts = progress.simulationAttempts[simulationId] ?? [];

  return {
    ...progress,
    simulationAttempts: {
      ...progress.simulationAttempts,
      [simulationId]: [attempt, ...priorAttempts].slice(0, 10),
    },
  };
}

export function withFormulaDrillAttempt(
  progress: UserProgress,
  drillId: string,
  correct: boolean,
): UserProgress {
  const prior = progress.formulaDrillAttempts[drillId];

  return {
    ...progress,
    formulaDrillAttempts: {
      ...progress.formulaDrillAttempts,
      [drillId]: {
        attempts: (prior?.attempts ?? 0) + 1,
        lastCorrect: correct,
        lastAttemptedAt: new Date().toISOString(),
      },
    },
  };
}
