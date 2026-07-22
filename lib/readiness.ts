import { blueprintTasks } from "@/data/blueprintTasks";
import { formulaDrills } from "@/data/formulaDrills";
import { questions } from "@/data/questions";
import { simulations } from "@/data/simulations";
import { topics } from "@/data/topics";
import {
  FULL_EXAM_SIMULATION_COUNT,
  READINESS_TARGET_DRILL_PERCENT,
  READINESS_TARGET_EXAM_PERCENT,
  READINESS_TARGET_MCQ_PERCENT,
  READINESS_TARGET_SIM_PERCENT,
} from "@/lib/config";
import { percent } from "@/lib/progress";
import type { UserProgress } from "@/types";

export interface ReadinessSection {
  id: string;
  label: string;
  score: number;
  target: string;
  detail: string;
  actionHref: string;
  actionLabel: string;
}

export interface ReadinessReport {
  score: number;
  sections: ReadinessSection[];
  reviewedTopicsPercent: number;
  mcqAccuracyPercent: number | null;
  mcqAttemptedPercent: number;
  simulationAveragePercent: number | null;
  simulationsCompleted: number;
  drillAccuracyPercent: number | null;
  drillAttemptedPercent: number;
  bestFullExamPercent: number | null;
  blueprintCoveragePercent: number;
}

function capScore(value: number) {
  return Math.max(0, Math.min(100, Math.round(value)));
}

function targetScore(value: number, target: number) {
  return target === 0 ? 0 : capScore((value / target) * 100);
}

function hasQuestionAttemptForTopic(progress: UserProgress, topicId: string) {
  return questions
    .filter((question) => question.topicId === topicId)
    .some((question) => progress.questionAttempts[question.id]);
}

function hasDrillAttemptForTopic(progress: UserProgress, topicId: string) {
  return formulaDrills
    .filter((drill) => drill.topicId === topicId)
    .some((drill) => progress.formulaDrillAttempts[drill.id]);
}

function hasSimulationAttemptForTopic(progress: UserProgress, topicId: string) {
  return simulations
    .filter((simulation) => simulation.topicIds.includes(topicId))
    .some((simulation) => (progress.simulationAttempts[simulation.id] ?? []).length > 0);
}

function isBlueprintTaskCovered(progress: UserProgress, taskTopicId: string, taskId: string) {
  if (taskId.endsWith("-ru")) {
    return progress.reviewedTopics.includes(taskTopicId);
  }

  if (taskId.endsWith("-app")) {
    return (
      hasQuestionAttemptForTopic(progress, taskTopicId) ||
      hasDrillAttemptForTopic(progress, taskTopicId)
    );
  }

  return hasSimulationAttemptForTopic(progress, taskTopicId);
}

export function getReadinessReport(progress: UserProgress): ReadinessReport {
  const reviewedTopicsPercent = percent(progress.reviewedTopics.length, topics.length);
  const attemptedQuestionIds = Object.keys(progress.questionAttempts);
  const correctQuestionCount = Object.values(progress.questionAttempts).filter(
    (attempt) => attempt.lastCorrect,
  ).length;
  const mcqAttemptedPercent = percent(attemptedQuestionIds.length, questions.length);
  const mcqAccuracyPercent =
    attemptedQuestionIds.length === 0
      ? null
      : percent(correctQuestionCount, attemptedQuestionIds.length);

  const bestSimulationScores = simulations
    .map((simulation) => {
      const attempts = progress.simulationAttempts[simulation.id] ?? [];
      if (attempts.length === 0) {
        return null;
      }

      return Math.max(...attempts.map((attempt) => attempt.scorePercent));
    })
    .filter((score): score is number => score !== null);
  const simulationsCompleted = bestSimulationScores.length;
  const simulationAveragePercent =
    bestSimulationScores.length === 0
      ? null
      : Math.round(
          bestSimulationScores.reduce((sum, score) => sum + score, 0) /
            bestSimulationScores.length,
        );

  const drillAttempts = Object.values(progress.formulaDrillAttempts);
  const drillCorrect = drillAttempts.filter((attempt) => attempt.lastCorrect).length;
  const drillAttemptedPercent = percent(drillAttempts.length, formulaDrills.length);
  const drillAccuracyPercent =
    drillAttempts.length === 0 ? null : percent(drillCorrect, drillAttempts.length);

  const fullExamScores = progress.testHistory
    .filter((entry) => entry.mode === "full")
    .map((entry) => entry.scorePercent);
  const bestFullExamPercent =
    fullExamScores.length === 0 ? null : Math.max(...fullExamScores);

  const blueprintCoveragePercent = percent(
    blueprintTasks.filter((task) =>
      isBlueprintTaskCovered(progress, task.topicId, task.id),
    ).length,
    blueprintTasks.length,
  );

  const studySectionScore = reviewedTopicsPercent;
  const mcqSectionScore = capScore(
    targetScore(mcqAttemptedPercent, 80) * 0.35 +
      targetScore(mcqAccuracyPercent ?? 0, READINESS_TARGET_MCQ_PERCENT) * 0.65,
  );
  const simulationSectionScore = capScore(
    targetScore(simulationsCompleted, FULL_EXAM_SIMULATION_COUNT) * 0.4 +
      targetScore(simulationAveragePercent ?? 0, READINESS_TARGET_SIM_PERCENT) * 0.6,
  );
  const drillSectionScore = capScore(
    targetScore(drillAttemptedPercent, 100) * 0.4 +
      targetScore(drillAccuracyPercent ?? 0, READINESS_TARGET_DRILL_PERCENT) * 0.6,
  );
  const examSectionScore = targetScore(
    bestFullExamPercent ?? 0,
    READINESS_TARGET_EXAM_PERCENT,
  );

  const sections: ReadinessSection[] = [
    {
      id: "study",
      label: "Study coverage",
      score: studySectionScore,
      target: "Review all 30 FAR topics",
      detail: `${progress.reviewedTopics.length} of ${topics.length} topics marked reviewed`,
      actionHref: "/study",
      actionLabel: "Study topics",
    },
    {
      id: "mcq",
      label: "MCQ mastery",
      score: mcqSectionScore,
      target: `${READINESS_TARGET_MCQ_PERCENT}% latest-answer accuracy after attempting most of the bank`,
      detail: `${attemptedQuestionIds.length} of ${questions.length} questions attempted, ${
        mcqAccuracyPercent ?? 0
      }% accuracy`,
      actionHref: "/practice",
      actionLabel: "Practice MCQs",
    },
    {
      id: "simulations",
      label: "Task simulations",
      score: simulationSectionScore,
      target: `${READINESS_TARGET_SIM_PERCENT}% average across at least ${FULL_EXAM_SIMULATION_COUNT} simulations`,
      detail: `${simulationsCompleted} of ${simulations.length} simulations completed, ${
        simulationAveragePercent ?? 0
      }% average best score`,
      actionHref: "/simulations",
      actionLabel: "Work simulations",
    },
    {
      id: "drills",
      label: "Formula and rule drills",
      score: drillSectionScore,
      target: `${READINESS_TARGET_DRILL_PERCENT}% latest-answer accuracy across all drills`,
      detail: `${drillAttempts.length} of ${formulaDrills.length} drills attempted, ${
        drillAccuracyPercent ?? 0
      }% latest-answer accuracy`,
      actionHref: "/drills",
      actionLabel: "Run drills",
    },
    {
      id: "exam",
      label: "Full exam rehearsal",
      score: examSectionScore,
      target: `${READINESS_TARGET_EXAM_PERCENT}% raw-score proxy on a 4-hour full practice set`,
      detail:
        bestFullExamPercent === null
          ? "No full exam rehearsal completed yet"
          : `Best full exam raw-score proxy: ${bestFullExamPercent}%`,
      actionHref: "/exam",
      actionLabel: "Take full exam",
    },
  ];

  return {
    score: capScore(
      studySectionScore * 0.2 +
        mcqSectionScore * 0.3 +
        simulationSectionScore * 0.25 +
        drillSectionScore * 0.15 +
        examSectionScore * 0.1,
    ),
    sections,
    reviewedTopicsPercent,
    mcqAccuracyPercent,
    mcqAttemptedPercent,
    simulationAveragePercent,
    simulationsCompleted,
    drillAccuracyPercent,
    drillAttemptedPercent,
    bestFullExamPercent,
    blueprintCoveragePercent,
  };
}
