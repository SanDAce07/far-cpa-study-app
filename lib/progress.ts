import { areas } from "@/data/areas";
import { questions } from "@/data/questions";
import { topics } from "@/data/topics";
import type { AreaId, AreaStats, TopicStats, UserProgress } from "@/types";

export function percent(numerator: number, denominator: number) {
  if (denominator === 0) {
    return 0;
  }

  return Math.round((numerator / denominator) * 100);
}

export function getTopicStats(
  topicId: string,
  progress: UserProgress,
): TopicStats {
  const topicQuestions = questions.filter((question) => question.topicId === topicId);
  const attempts = topicQuestions
    .map((question) => progress.questionAttempts[question.id])
    .filter(Boolean);
  const attemptedQuestions = attempts.length;
  const correctQuestions = attempts.filter((attempt) => attempt.lastCorrect).length;
  const totalAttempts = attempts.reduce((sum, attempt) => sum + attempt.attempts, 0);

  return {
    topicId,
    attemptedQuestions,
    totalAttempts,
    correctQuestions,
    totalQuestions: topicQuestions.length,
    accuracyPercent:
      attemptedQuestions === 0 ? null : percent(correctQuestions, attemptedQuestions),
    reviewed: progress.reviewedTopics.includes(topicId),
  };
}

export function getAreaStats(areaId: AreaId, progress: UserProgress): AreaStats {
  const areaTopics = topics.filter((topic) => topic.areaId === areaId);
  const topicStats = areaTopics.map((topic) => getTopicStats(topic.id, progress));
  const reviewedTopics = topicStats.filter((stats) => stats.reviewed).length;
  const attemptedQuestions = topicStats.reduce(
    (sum, stats) => sum + stats.attemptedQuestions,
    0,
  );
  const correctQuestions = topicStats.reduce(
    (sum, stats) => sum + stats.correctQuestions,
    0,
  );
  const totalQuestions = topicStats.reduce((sum, stats) => sum + stats.totalQuestions, 0);

  return {
    areaId,
    reviewedTopics,
    totalTopics: areaTopics.length,
    studyProgressPercent: percent(reviewedTopics, areaTopics.length),
    attemptedQuestions,
    correctQuestions,
    totalQuestions,
    accuracyPercent:
      attemptedQuestions === 0 ? null : percent(correctQuestions, attemptedQuestions),
  };
}

export function getAllAreaStats(progress: UserProgress) {
  return areas.map((area) => getAreaStats(area.id, progress));
}

export function getWeakestArea(progress: UserProgress) {
  const attemptedAreas = getAllAreaStats(progress).filter(
    (stats) => stats.attemptedQuestions > 0,
  );

  if (attemptedAreas.length === 0) {
    return null;
  }

  return attemptedAreas.reduce((weakest, current) => {
    const weakestAccuracy = weakest.accuracyPercent ?? 101;
    const currentAccuracy = current.accuracyPercent ?? 101;
    return currentAccuracy < weakestAccuracy ? current : weakest;
  });
}

export function getContinueTopic(progress: UserProgress) {
  const weakestArea = getWeakestArea(progress);
  const orderedTopics = weakestArea
    ? topics.filter((topic) => topic.areaId === weakestArea.areaId)
    : topics;

  return (
    orderedTopics.find((topic) => !progress.reviewedTopics.includes(topic.id)) ??
    topics.find((topic) => !progress.reviewedTopics.includes(topic.id)) ??
    topics[0]
  );
}

export function getTopicRows(progress: UserProgress) {
  return topics.map((topic) => ({
    topic,
    stats: getTopicStats(topic.id, progress),
  }));
}
