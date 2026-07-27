import {
  FAR_CONTENT_AREAS,
  FAR_PRIMARY_PREP_TARGETS,
  FAR_SKILL_TARGETS,
  farBlueprintGroups,
} from "@/data/farExamSpec";
import { formulaDrills } from "@/data/formulaDrills";
import { questions } from "@/data/questions";
import { simulations } from "@/data/simulations";
import { topics } from "@/data/topics";
import { percent } from "@/lib/progress";
import type { AreaId, FarSkillLevel, QuestionQualityTier, UserProgress } from "@/types";

export interface FarGroupDiagnostic {
  groupId: string;
  code: string;
  title: string;
  areaId: AreaId;
  priority: "P0" | "P1";
  officialScope: string;
  targetMcqs: number;
  targetTbs: number;
  questionCount: number;
  simulationCount: number;
  drillCount: number;
  studiedTopicCount: number;
  totalTopicCount: number;
  attemptedQuestionCount: number;
  accuracyPercent: number | null;
  completedSimulationCount: number;
  mcqCoveragePercent: number;
  simulationCoveragePercent: number;
  status: "Exam-ready" | "Build" | "Critical";
}

export interface FarReadinessGate {
  id: string;
  label: string;
  passed: boolean;
  detail: string;
}

function countByArea() {
  return FAR_CONTENT_AREAS.reduce(
    (counts, area) => ({
      ...counts,
      [area.areaId]: questions.filter((question) => question.areaId === area.areaId)
        .length,
    }),
    {} as Record<AreaId, number>,
  );
}

function countBySkill() {
  return Object.keys(FAR_SKILL_TARGETS).reduce(
    (counts, skillLevel) => ({
      ...counts,
      [skillLevel]: questions.filter(
        (question) => question.skillLevel === skillLevel,
      ).length,
    }),
    {} as Record<FarSkillLevel, number>,
  );
}

function countByQualityTier() {
  const tiers: QuestionQualityTier[] = [
    "cpa-level",
    "foundation",
    "calculation-lab",
  ];

  return tiers.reduce(
    (counts, qualityTier) => ({
      ...counts,
      [qualityTier]: questions.filter((question) => question.qualityTier === qualityTier)
        .length,
    }),
    {} as Record<QuestionQualityTier, number>,
  );
}

function cappedPercent(numerator: number, denominator: number) {
  return Math.min(100, percent(numerator, denominator));
}

export function getFarBankSnapshot() {
  const areaCounts = countByArea();
  const skillCounts = countBySkill();
  const qualityCounts = countByQualityTier();
  const cpaLevelQuestionCount = qualityCounts["cpa-level"];

  return {
    questionCount: questions.length,
    simulationCount: simulations.length,
    drillCount: formulaDrills.length,
    topicCount: topics.length,
    generatedQuestionCount: questions.filter(
      (question) => question.source === "calculation-lab",
    ).length,
    curatedQuestionCount: questions.filter(
      (question) => question.source === "curated-bank",
    ).length,
    cpaScenarioQuestionCount: questions.filter(
      (question) => question.source === "cpa-scenario",
    ).length,
    cpaLevelQuestionCount,
    cpaLevelQuestionPercent: percent(cpaLevelQuestionCount, questions.length),
    qualityCounts,
    areaCounts,
    areaPercents: FAR_CONTENT_AREAS.reduce(
      (counts, area) => ({
        ...counts,
        [area.areaId]: percent(areaCounts[area.areaId], questions.length),
      }),
      {} as Record<AreaId, number>,
    ),
    skillCounts,
    skillPercents: Object.keys(FAR_SKILL_TARGETS).reduce(
      (counts, skillLevel) => ({
        ...counts,
        [skillLevel]: percent(skillCounts[skillLevel as FarSkillLevel], questions.length),
      }),
      {} as Record<FarSkillLevel, number>,
    ),
    targetMcqProgressPercent: cappedPercent(
      questions.length,
      FAR_PRIMARY_PREP_TARGETS.mcqs,
    ),
    targetSimulationProgressPercent: cappedPercent(
      simulations.length,
      FAR_PRIMARY_PREP_TARGETS.simulations,
    ),
    targetDrillProgressPercent: cappedPercent(
      formulaDrills.length,
      FAR_PRIMARY_PREP_TARGETS.formulaDrills,
    ),
  };
}

export function getFarGroupDiagnostics(progress?: UserProgress): FarGroupDiagnostic[] {
  return farBlueprintGroups.map((group) => {
    const groupQuestions = questions.filter((question) =>
      group.topicIds.includes(question.topicId),
    );
    const groupSimulations = simulations.filter((simulation) =>
      simulation.topicIds.some((topicId) => group.topicIds.includes(topicId)),
    );
    const groupDrills = formulaDrills.filter((drill) =>
      group.topicIds.includes(drill.topicId),
    );
    const studiedTopicCount =
      progress?.reviewedTopics.filter((topicId) => group.topicIds.includes(topicId))
        .length ?? 0;
    const attemptedQuestions = progress
      ? groupQuestions.filter((question) => progress.questionAttempts[question.id])
      : [];
    const correctQuestions = progress
      ? attemptedQuestions.filter(
          (question) => progress.questionAttempts[question.id]?.lastCorrect,
        )
      : [];
    const completedSimulationCount = progress
      ? groupSimulations.filter(
          (simulation) => (progress.simulationAttempts[simulation.id] ?? []).length > 0,
        ).length
      : 0;
    const mcqCoveragePercent = percent(groupQuestions.length, group.targetMcqs);
    const simulationCoveragePercent = percent(
      groupSimulations.length,
      group.targetTbs,
    );
    const accuracyPercent =
      attemptedQuestions.length === 0
        ? null
        : percent(correctQuestions.length, attemptedQuestions.length);
    const hasContentVolume = mcqCoveragePercent >= 90 && simulationCoveragePercent >= 100;
    const hasProgress =
      studiedTopicCount === group.topicIds.length &&
      attemptedQuestions.length > 0 &&
      completedSimulationCount > 0;
    const status =
      group.priority === "P0" && (!hasContentVolume || groupQuestions.length === 0)
        ? "Critical"
        : hasContentVolume && hasProgress && (accuracyPercent ?? 100) >= 70
          ? "Exam-ready"
          : "Build";

    return {
      groupId: group.id,
      code: group.code,
      title: group.title,
      areaId: group.areaId,
      priority: group.priority,
      officialScope: group.officialScope,
      targetMcqs: group.targetMcqs,
      targetTbs: group.targetTbs,
      questionCount: groupQuestions.length,
      simulationCount: groupSimulations.length,
      drillCount: groupDrills.length,
      studiedTopicCount,
      totalTopicCount: group.topicIds.length,
      attemptedQuestionCount: attemptedQuestions.length,
      accuracyPercent,
      completedSimulationCount,
      mcqCoveragePercent,
      simulationCoveragePercent,
      status,
    };
  });
}

export function getFarReadinessGates(progress: UserProgress): FarReadinessGate[] {
  const attemptedQuestionIds = Object.keys(progress.questionAttempts);
  const completedSimulationIds = simulations
    .filter((simulation) => (progress.simulationAttempts[simulation.id] ?? []).length > 0)
    .map((simulation) => simulation.id);
  const fullExamCount = progress.testHistory.filter((entry) => entry.mode === "full")
    .length;
  const groupDiagnostics = getFarGroupDiagnostics(progress);
  const p0Groups = groupDiagnostics.filter((group) => group.priority === "P0");
  const p0GroupsAboveFloor = p0Groups.filter(
    (group) =>
      group.attemptedQuestionCount > 0 &&
      group.completedSimulationCount > 0 &&
      (group.accuracyPercent ?? 0) >= FAR_PRIMARY_PREP_TARGETS.minimumGroupAccuracy,
  );
  const attemptedQuestionSet = new Set(attemptedQuestionIds);
  const attemptedCpaLevelMcqs = questions.filter(
    (question) =>
      attemptedQuestionSet.has(question.id) && question.qualityTier === "cpa-level",
  ).length;
  const attemptedAnalysisMcqs = questions.filter(
    (question) =>
      attemptedQuestionSet.has(question.id) && question.skillLevel === "Analysis",
  ).length;
  const completedAnalysisSimulationAttempts = simulations
    .filter((simulation) => simulation.skillLevel === "Analysis")
    .reduce(
      (sum, simulation) =>
        sum + (progress.simulationAttempts[simulation.id] ?? []).length,
      0,
    );
  const totalPracticePoints =
    attemptedQuestionIds.length + completedSimulationIds.length * 4;
  const analysisPracticePoints =
    attemptedAnalysisMcqs + completedAnalysisSimulationAttempts * 4;
  const analysisShare = percent(analysisPracticePoints, totalPracticePoints);
  const allOfficialTopicsStudied = farBlueprintGroups.every((group) =>
    group.topicIds.every((topicId) => progress.reviewedTopics.includes(topicId)),
  );

  return [
    {
      id: "blueprint-study",
      label: "Official Blueprint study coverage",
      passed: allOfficialTopicsStudied,
      detail: `${progress.reviewedTopics.length} of ${topics.length} topics studied; every official group must be covered.`,
    },
    {
      id: "mcq-volume",
      label: "Unique MCQ volume",
      passed:
        attemptedQuestionIds.length >=
        FAR_PRIMARY_PREP_TARGETS.uniqueMcqsAttemptedGate,
      detail: `${attemptedQuestionIds.length}/${FAR_PRIMARY_PREP_TARGETS.uniqueMcqsAttemptedGate} unique MCQs attempted.`,
    },
    {
      id: "cpa-level-mcq-exposure",
      label: "CPA-level MCQ exposure",
      passed:
        attemptedCpaLevelMcqs >= FAR_PRIMARY_PREP_TARGETS.cpaLevelMcqExposureGate,
      detail: `${attemptedCpaLevelMcqs}/${FAR_PRIMARY_PREP_TARGETS.cpaLevelMcqExposureGate} attempted MCQs are scenario-based CPA-level items.`,
    },
    {
      id: "simulation-volume",
      label: "Unique simulation volume",
      passed:
        completedSimulationIds.length >=
        FAR_PRIMARY_PREP_TARGETS.uniqueSimulationsAttemptedGate,
      detail: `${completedSimulationIds.length}/${FAR_PRIMARY_PREP_TARGETS.uniqueSimulationsAttemptedGate} unique simulations completed.`,
    },
    {
      id: "p0-groups",
      label: "P0 group mastery floor",
      passed: p0GroupsAboveFloor.length === p0Groups.length,
      detail: `${p0GroupsAboveFloor.length}/${p0Groups.length} P0 Blueprint groups have MCQ attempts, simulation attempts, and at least ${FAR_PRIMARY_PREP_TARGETS.minimumGroupAccuracy}% latest MCQ accuracy.`,
    },
    {
      id: "full-exams",
      label: "Full exam rehearsals",
      passed: fullExamCount >= FAR_PRIMARY_PREP_TARGETS.fullExamGate,
      detail: `${fullExamCount}/${FAR_PRIMARY_PREP_TARGETS.fullExamGate} full FAR exams completed.`,
    },
    {
      id: "analysis-share",
      label: "Analysis-level practice share",
      passed: analysisShare >= 35,
      detail: `${analysisShare}% of attempted practice points are Analysis-level.`,
    },
  ];
}
