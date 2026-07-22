"use client";

import {
  clearProgress,
  emptyProgress,
  loadProgress,
  saveProgress,
  withQuestionAttempt,
  withFormulaDrillAttempt,
  withReviewedTopic,
  withSimulationAttempt,
  withTestResult,
} from "@/lib/storage";
import type { SimulationAttempt, TestHistoryEntry, UserProgress } from "@/types";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

interface ProgressContextValue {
  progress: UserProgress;
  ready: boolean;
  setTopicReviewed: (topicId: string, reviewed: boolean) => void;
  recordQuestionAttempt: (questionId: string, correct: boolean) => void;
  recordSimulationAttempt: (
    simulationId: string,
    attempt: SimulationAttempt,
  ) => void;
  recordFormulaDrillAttempt: (drillId: string, correct: boolean) => void;
  recordTestResult: (result: TestHistoryEntry) => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<UserProgress>(emptyProgress);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const loadTimer = window.setTimeout(() => {
      setProgress(loadProgress());
      setReady(true);
    }, 0);

    return () => window.clearTimeout(loadTimer);
  }, []);

  const commitProgress = useCallback((nextProgress: UserProgress) => {
    setProgress(nextProgress);
    saveProgress(nextProgress);
  }, []);

  const setTopicReviewed = useCallback(
    (topicId: string, reviewed: boolean) => {
      setProgress((current) => {
        const nextProgress = withReviewedTopic(current, topicId, reviewed);
        saveProgress(nextProgress);
        return nextProgress;
      });
    },
    [],
  );

  const recordQuestionAttempt = useCallback((questionId: string, correct: boolean) => {
    setProgress((current) => {
      const nextProgress = withQuestionAttempt(current, questionId, correct);
      saveProgress(nextProgress);
      return nextProgress;
    });
  }, []);

  const recordSimulationAttempt = useCallback(
    (simulationId: string, attempt: SimulationAttempt) => {
      setProgress((current) => {
        const nextProgress = withSimulationAttempt(current, simulationId, attempt);
        saveProgress(nextProgress);
        return nextProgress;
      });
    },
    [],
  );

  const recordFormulaDrillAttempt = useCallback((drillId: string, correct: boolean) => {
    setProgress((current) => {
      const nextProgress = withFormulaDrillAttempt(current, drillId, correct);
      saveProgress(nextProgress);
      return nextProgress;
    });
  }, []);

  const recordTestResult = useCallback((result: TestHistoryEntry) => {
    setProgress((current) => {
      const nextProgress = withTestResult(current, result);
      saveProgress(nextProgress);
      return nextProgress;
    });
  }, []);

  const resetProgress = useCallback(() => {
    clearProgress();
    commitProgress(emptyProgress);
  }, [commitProgress]);

  const value = useMemo(
    () => ({
      progress,
      ready,
      setTopicReviewed,
      recordQuestionAttempt,
      recordSimulationAttempt,
      recordFormulaDrillAttempt,
      recordTestResult,
      resetProgress,
    }),
    [
      progress,
      ready,
      setTopicReviewed,
      recordQuestionAttempt,
      recordSimulationAttempt,
      recordFormulaDrillAttempt,
      recordTestResult,
      resetProgress,
    ],
  );

  return (
    <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
  );
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error("useProgress must be used inside ProgressProvider");
  }

  return context;
}
