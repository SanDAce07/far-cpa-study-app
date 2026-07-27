import { getFarBlueprintGroupForTopic } from "@/data/farExamSpec";
import { cpaLevelFarQuestions } from "@/data/cpaLevelFarQuestions";
import { generatedFarQuestions } from "@/data/generatedFarQuestions";
import rawQuestionBank from "@/data/far-question-bank.json";
import { topics } from "@/data/topics";
import type {
  AreaId,
  Difficulty,
  FarSkillLevel,
  Question,
  QuestionQualityTier,
  QuestionSource,
} from "@/types";

interface RawQuestion {
  id: string;
  areaId: AreaId;
  topicId: string;
  stem: string;
  choices: string[];
  correctIndex: number;
  rationale: string;
  difficulty: Difficulty;
  skillLevel?: FarSkillLevel;
  blueprintGroupId?: string;
  source?: QuestionSource;
  qualityTier?: QuestionQualityTier;
}

const topicIdMap: Record<string, string> = {
  "balance-sheet-income-statement-prep": "financial-statement-preparation",
  "notes-disclosures": "notes-and-disclosures",
  "employee-benefit-plan-financials": "employee-benefit-plan-financial-statements",
  "eps-segment-reporting": "public-company-reporting",
  "ppe-and-depreciation": "property-plant-equipment",
  "intangible-assets": "finite-lived-intangible-assets",
  "payables-accrued-liabilities": "payables-and-accrued-liabilities",
  equity: "equity-accounts",
  "deferred-taxes-income-tax": "deferred-taxes-income-taxes",
  "prepaid-expenses-other-assets": "prepaid-expenses-and-other-assets",
  "contingencies-commitments": "contingencies-and-commitments",
  "revenue-recognition-asc606": "revenue-recognition",
  "lessee-accounting-asc842": "lessee-accounting",
  "nonreciprocal-transfers": "nonreciprocal-nonmonetary-transfers",
  "rd-software-costs": "research-development-software",
  "pensions-postretirement-benefits": "compensation-benefits-pensions",
  "derivatives-hedging-basics": "derivatives-and-hedging",
};

const topicAreas = new Map(topics.map((topic) => [topic.id, topic.areaId]));

function asChoiceTuple(choices: string[]): [string, string, string, string] {
  if (choices.length !== 4) {
    throw new Error("Each FAR question must have exactly four answer choices.");
  }

  return [choices[0], choices[1], choices[2], choices[3]];
}

function asCorrectIndex(index: number): 0 | 1 | 2 | 3 {
  if (index === 0 || index === 1 || index === 2 || index === 3) {
    return index;
  }

  throw new Error("FAR question correctIndex must be 0, 1, 2, or 3.");
}

function inferSkillLevel(difficulty: Difficulty): FarSkillLevel {
  if (difficulty === "easy") {
    return "Remembering and Understanding";
  }

  return difficulty === "medium" ? "Application" : "Analysis";
}

function normalizeQuestion(question: RawQuestion): Question {
  const topicId = topicIdMap[question.topicId] ?? question.topicId;
  const areaId = topicAreas.get(topicId);

  if (!areaId) {
    throw new Error(`FAR question ${question.id} references unknown topic ${topicId}.`);
  }

  return {
    id: question.id,
    topicId,
    areaId,
    stem: question.stem,
    choices: asChoiceTuple(question.choices),
    correctIndex: asCorrectIndex(question.correctIndex),
    rationale: question.rationale,
    difficulty: question.difficulty,
    skillLevel: question.skillLevel ?? inferSkillLevel(question.difficulty),
    blueprintGroupId:
      question.blueprintGroupId ?? getFarBlueprintGroupForTopic(topicId)?.id ?? "unmapped",
    source: question.source ?? "curated-bank",
    qualityTier: question.qualityTier ?? "foundation",
  };
}

export const questions: Question[] = [
  ...(rawQuestionBank as RawQuestion[]).map(normalizeQuestion),
  ...generatedFarQuestions,
  ...cpaLevelFarQuestions,
];

export function getQuestionsByTopic(topicId: string) {
  return questions.filter((question) => question.topicId === topicId);
}

export function getQuestionsByArea(areaId: string) {
  return questions.filter((question) => question.areaId === areaId);
}

export function getQuestion(questionId: string) {
  return questions.find((question) => question.id === questionId);
}
