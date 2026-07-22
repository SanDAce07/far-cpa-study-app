import { areas } from "@/data/areas";
import { questions } from "@/data/questions";
import { topics } from "@/data/topics";
import { TEST_MODE_QUESTION_COUNT, USE_AI_GENERATION } from "@/lib/config";
import type { AreaId, Question, UserProgress } from "@/types";

interface QuestionFilters {
  areaId?: AreaId;
  topicId?: string;
  excludeQuestionIds?: string[];
  progress?: UserProgress;
}

export function getFilteredQuestions(filters: QuestionFilters = {}) {
  return questions.filter((question) => {
    if (filters.areaId && question.areaId !== filters.areaId) {
      return false;
    }

    if (filters.topicId && question.topicId !== filters.topicId) {
      return false;
    }

    return true;
  });
}

export function getNextQuestion(filters: QuestionFilters = {}): Question | null {
  if (USE_AI_GENERATION) {
    return null;
  }

  const excluded = new Set(filters.excludeQuestionIds ?? []);
  const pool = getFilteredQuestions(filters).filter(
    (question) => !excluded.has(question.id),
  );

  if (pool.length === 0) {
    return null;
  }

  const unanswered = pool.find(
    (question) => !filters.progress?.questionAttempts[question.id],
  );
  if (unanswered) {
    return unanswered;
  }

  const missed = pool.find(
    (question) => filters.progress?.questionAttempts[question.id]?.lastCorrect === false,
  );
  return missed ?? pool[0];
}

function shuffled<T>(items: T[]) {
  return [...items].sort((a, b) => {
    const left = JSON.stringify(a);
    const right = JSON.stringify(b);
    return left.localeCompare(right);
  });
}

function buildAreaSlots(count: number) {
  const weightedAreas = areas.map((area) => {
    const midpoint = (area.weightRange[0] + area.weightRange[1]) / 2;
    return { areaId: area.id, midpoint };
  });
  const totalWeight = weightedAreas.reduce((sum, area) => sum + area.midpoint, 0);
  const rawSlots = weightedAreas.map((area) => {
    const exact = (count * area.midpoint) / totalWeight;
    return {
      areaId: area.areaId,
      exact,
      slots: Math.floor(exact),
    };
  });
  let assigned = rawSlots.reduce((sum, area) => sum + area.slots, 0);

  shuffled(rawSlots)
    .sort((left, right) => right.exact - right.slots - (left.exact - left.slots))
    .forEach((area) => {
      if (assigned < count) {
        area.slots += 1;
        assigned += 1;
      }
    });

  return rawSlots.reduce(
    (slots, area) => ({
      ...slots,
      [area.areaId]: area.slots,
    }),
    {} as Record<AreaId, number>,
  );
}

export function buildMcqSet(count: number) {
  const areaSlots = buildAreaSlots(count);
  const picked: Question[] = [];

  areas.forEach((area) => {
    const areaTopics = topics.filter((topic) => topic.areaId === area.id);
    const quota = Math.min(
      areaSlots[area.id],
      questions.filter((question) => question.areaId === area.id).length,
    );
    const topicQueues = areaTopics.map((topic) =>
      shuffled(questions.filter((question) => question.topicId === topic.id)),
    );

    let cursor = 0;
    while (picked.filter((question) => question.areaId === area.id).length < quota) {
      const queue = topicQueues[cursor % topicQueues.length];
      const next = queue.shift();
      if (next) {
        picked.push(next);
      }
      cursor += 1;

      if (topicQueues.every((topicQueue) => topicQueue.length === 0)) {
        break;
      }
    }
  });

  return shuffled(picked).slice(0, count);
}

export function buildTestlet(count = TEST_MODE_QUESTION_COUNT) {
  return buildMcqSet(count);
}
