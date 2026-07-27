export type AreaId = "area-1" | "area-2" | "area-3";

export type Difficulty = "easy" | "medium" | "hard";

export type FarSkillLevel =
  | "Remembering and Understanding"
  | "Application"
  | "Analysis";

export type QuestionSource = "curated-bank" | "calculation-lab" | "cpa-scenario";

export type QuestionQualityTier = "cpa-level" | "foundation" | "calculation-lab";

export interface ContentArea {
  id: AreaId;
  title: string;
  shortTitle: string;
  weight: string;
  weightRange: [number, number];
  description: string;
}

export interface Topic {
  id: string;
  areaId: AreaId;
  name: string;
  summary: string;
}

export interface StudyGuide {
  topicId: string;
  explanation: string;
  keyRules: string[];
  example: string;
  commonPitfalls: string[];
}

export interface FormulaReference {
  name: string;
  expression: string;
  explanation: string;
}

export interface JournalEntryPattern {
  label: string;
  debits: string[];
  credits: string[];
  note: string;
}

export interface StudyDeepDive {
  topicId: string;
  concepts: string[];
  formulas: FormulaReference[];
  accountingRules: string[];
  journalEntries: JournalEntryPattern[];
  examFocus: string[];
}

export interface Question {
  id: string;
  topicId: string;
  areaId: AreaId;
  stem: string;
  choices: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  rationale: string;
  difficulty: Difficulty;
  skillLevel: FarSkillLevel;
  blueprintGroupId: string;
  source: QuestionSource;
  qualityTier: QuestionQualityTier;
}

export interface QuestionAttempt {
  attempts: number;
  lastCorrect: boolean;
  lastAttemptedAt: string;
}

export interface SimulationAttempt {
  date: string;
  scorePercent: number;
  correctTasks: number;
  totalTasks: number;
}

export interface FormulaDrillAttempt {
  attempts: number;
  lastCorrect: boolean;
  lastAttemptedAt: string;
}

export interface TestHistoryEntry {
  date: string;
  scorePercent: number;
  areaBreakdown: Record<AreaId, number>;
  mode?: "mini" | "full";
  simulationScorePercent?: number;
}

export interface UserProgress {
  reviewedTopics: string[];
  questionAttempts: Record<string, QuestionAttempt>;
  simulationAttempts: Record<string, SimulationAttempt[]>;
  formulaDrillAttempts: Record<string, FormulaDrillAttempt>;
  testHistory: TestHistoryEntry[];
}

export interface TopicStats {
  topicId: string;
  attemptedQuestions: number;
  totalAttempts: number;
  correctQuestions: number;
  totalQuestions: number;
  accuracyPercent: number | null;
  reviewed: boolean;
}

export interface AreaStats {
  areaId: AreaId;
  reviewedTopics: number;
  totalTopics: number;
  studyProgressPercent: number;
  attemptedQuestions: number;
  correctQuestions: number;
  totalQuestions: number;
  accuracyPercent: number | null;
}

export type SimulationTaskType = "number" | "select" | "text";

export interface SimulationTask {
  id: string;
  prompt: string;
  type: SimulationTaskType;
  choices?: string[];
  correctAnswer: string;
  acceptableAnswers?: string[];
  tolerance?: number;
  explanation: string;
}

export interface SimulationExhibit {
  title: string;
  lines: string[];
}

export interface TaskSimulation {
  id: string;
  title: string;
  areaId: AreaId;
  topicIds: string[];
  estimatedMinutes: number;
  skillLevel: "Application" | "Analysis";
  format?: "TBS" | "DRS" | "Spreadsheet" | "JE grid";
  blueprintGroupId?: string;
  scenario: string;
  exhibits: SimulationExhibit[];
  tasks: SimulationTask[];
}

export interface FormulaDrill {
  id: string;
  topicId: string;
  areaId: AreaId;
  title: string;
  prompt: string;
  formula: string;
  correctAnswer: string;
  acceptableAnswers?: string[];
  tolerance?: number;
  explanation: string;
}

export interface BlueprintTask {
  id: string;
  areaId: AreaId;
  topicId: string;
  skillLevel: FarSkillLevel;
  task: string;
}

export interface CourseGuideModule {
  id: string;
  courseId: string;
  moduleCode: string;
  title: string;
  relatedTopicIds: string[];
  summary: string;
  highYieldRules: string[];
  formulasAndEntries: string[];
  examTraps: string[];
}

export interface CourseGuide {
  id: string;
  title: string;
  sourceFileName: string;
  summary: string;
  modules: CourseGuideModule[];
}
