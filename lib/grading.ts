import type { FormulaDrill, SimulationTask, TaskSimulation } from "@/types";

interface GradeableAnswer {
  correctAnswer: string;
  acceptableAnswers?: string[];
  tolerance?: number;
}

export interface AnswerGrade {
  correct: boolean;
  expected: string;
}

function asComparableText(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/[.$,%]/g, "");
}

function asNumber(value: string) {
  const parsed = Number(value.replace(/[$,%\s,]/g, ""));
  return Number.isFinite(parsed) ? parsed : null;
}

export function gradeAnswer(
  item: GradeableAnswer,
  submittedAnswer: string,
): AnswerGrade {
  const submittedNumber = asNumber(submittedAnswer);
  const expectedNumber = asNumber(item.correctAnswer);

  if (submittedNumber !== null && expectedNumber !== null) {
    const tolerance = item.tolerance ?? 0.01;
    return {
      correct: Math.abs(submittedNumber - expectedNumber) <= tolerance,
      expected: item.correctAnswer,
    };
  }

  const submittedText = asComparableText(submittedAnswer);
  const expectedAnswers = [item.correctAnswer, ...(item.acceptableAnswers ?? [])].map(
    asComparableText,
  );

  return {
    correct: expectedAnswers.includes(submittedText),
    expected: item.correctAnswer,
  };
}

export function gradeFormulaDrill(drill: FormulaDrill, submittedAnswer: string) {
  return gradeAnswer(drill, submittedAnswer);
}

export function gradeSimulationTask(
  task: SimulationTask,
  submittedAnswer: string,
) {
  return gradeAnswer(task, submittedAnswer);
}

export function gradeSimulation(
  simulation: TaskSimulation,
  answers: Record<string, string>,
) {
  const taskResults = simulation.tasks.map((task) => ({
    task,
    ...gradeSimulationTask(task, answers[task.id] ?? ""),
  }));
  const correctTasks = taskResults.filter((result) => result.correct).length;

  return {
    correctTasks,
    totalTasks: simulation.tasks.length,
    scorePercent: Math.round((correctTasks / simulation.tasks.length) * 100),
    taskResults,
  };
}
