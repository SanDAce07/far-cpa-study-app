import { areas } from "@/data/areas";
import { FAR_CONTENT_AREAS, FAR_SKILL_TARGETS } from "@/data/farExamSpec";
import { questions } from "@/data/questions";
import { topics } from "@/data/topics";
import { TEST_MODE_QUESTION_COUNT, USE_AI_GENERATION } from "@/lib/config";
import type {
  AreaId,
  FarSkillLevel,
  Question,
  QuestionQualityTier,
  UserProgress,
} from "@/types";

interface QuestionFilters {
  areaId?: AreaId;
  topicId?: string;
  qualityTier?: QuestionQualityTier;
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

    if (filters.qualityTier && question.qualityTier !== filters.qualityTier) {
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

  const prioritizedPool = prioritizeQuestionPool(pool);
  const unanswered = prioritizedPool.find(
    (question) => !filters.progress?.questionAttempts[question.id],
  );
  if (unanswered) {
    return unanswered;
  }

  const missed = prioritizedPool.find(
    (question) => filters.progress?.questionAttempts[question.id]?.lastCorrect === false,
  );
  return missed ?? prioritizedPool[0];
}

function shuffled<T>(items: T[]) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }

  return copy;
}

function prioritizeQuestionPool(pool: Question[]) {
  return [
    ...shuffled(pool.filter((question) => question.qualityTier === "cpa-level")),
    ...shuffled(pool.filter((question) => question.qualityTier !== "cpa-level")),
  ];
}

function buildAreaSlots(count: number) {
  const weightedAreas = FAR_CONTENT_AREAS.map((area) => ({
    areaId: area.areaId,
    midpoint: area.midpoint,
  }));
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

function buildSkillSlots(count: number) {
  const skills = Object.entries(FAR_SKILL_TARGETS).map(([skillLevel, target]) => ({
    skillLevel: skillLevel as FarSkillLevel,
    midpoint: target.midpoint,
  }));
  const totalWeight = skills.reduce((sum, skill) => sum + skill.midpoint, 0);
  const rawSlots = skills.map((skill) => {
    const exact = (count * skill.midpoint) / totalWeight;
    return {
      skillLevel: skill.skillLevel,
      exact,
      slots: Math.floor(exact),
    };
  });
  let assigned = rawSlots.reduce((sum, skill) => sum + skill.slots, 0);

  shuffled(rawSlots)
    .sort((left, right) => right.exact - right.slots - (left.exact - left.slots))
    .forEach((skill) => {
      if (assigned < count) {
        skill.slots += 1;
        assigned += 1;
      }
    });

  return rawSlots.reduce(
    (slots, skill) => ({
      ...slots,
      [skill.skillLevel]: skill.slots,
    }),
    {} as Record<FarSkillLevel, number>,
  );
}

function pickQuestions(
  pool: Question[],
  quota: number,
  picked: Question[],
  usedQuestionIds: Set<string>,
) {
  prioritizeQuestionPool(pool).forEach((question) => {
    if (picked.length >= quota || usedQuestionIds.has(question.id)) {
      return;
    }

    picked.push(question);
    usedQuestionIds.add(question.id);
  });
}

export function buildMcqSet(
  count: number,
  filters: Pick<QuestionFilters, "qualityTier"> = {},
) {
  const sourcePool = getFilteredQuestions(filters);
  const areaSlots = buildAreaSlots(count);
  const skillSlots = buildSkillSlots(count);
  const picked: Question[] = [];
  const usedQuestionIds = new Set<string>();

  areas.forEach((area) => {
    const areaTopics = topics.filter((topic) => topic.areaId === area.id);
    const quota = Math.min(
      areaSlots[area.id],
      sourcePool.filter((question) => question.areaId === area.id).length,
    );
    const areaPool = sourcePool.filter((question) => question.areaId === area.id);
    const areaSkillSlots = Object.entries(skillSlots).map(([skillLevel, skillQuota]) => ({
      skillLevel: skillLevel as FarSkillLevel,
      quota: Math.max(1, Math.round((quota * skillQuota) / count)),
    }));

    areaSkillSlots.forEach(({ skillLevel, quota: skillQuota }) => {
      const areaPickedCount = picked.filter((question) => question.areaId === area.id)
        .length;
      const remainingAreaSlots = Math.max(0, quota - areaPickedCount);
      if (remainingAreaSlots === 0) {
        return;
      }

      pickQuestions(
        areaPool.filter((question) => question.skillLevel === skillLevel),
        picked.length + Math.min(skillQuota, remainingAreaSlots),
        picked,
        usedQuestionIds,
      );
    });

    const topicQueues = areaTopics.map((topic) =>
      prioritizeQuestionPool(areaPool.filter((question) => question.topicId === topic.id)),
    );

    let cursor = 0;
    while (picked.filter((question) => question.areaId === area.id).length < quota) {
      const queue = topicQueues[cursor % topicQueues.length];
      const next = queue.shift();
      if (next && !usedQuestionIds.has(next.id)) {
        picked.push(next);
        usedQuestionIds.add(next.id);
      }
      cursor += 1;

      if (topicQueues.every((topicQueue) => topicQueue.length === 0)) break;
    }
  });

  if (picked.length < count) {
    pickQuestions(sourcePool, count, picked, usedQuestionIds);
  }

  return shuffled(picked).slice(0, count);
}

export function buildTestlet(
  count = TEST_MODE_QUESTION_COUNT,
  filters: Pick<QuestionFilters, "qualityTier"> = {},
) {
  return buildMcqSet(count, filters);
}
