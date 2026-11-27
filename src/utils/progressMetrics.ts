import type { CourseModule, ModuleId, QuizQuestion, UserProgress } from '../types/course';

export interface CourseReadinessMetrics {
  totalModules: number;
  theoryDone: number;
  totalExamples: number;
  cleanExamples: number;
  assistedExamples: number;
  assistedExamplesPct: number;
  totalQuizQuestions: number;
  totalQuizCorrect: number;
  totalMistakes: number;
  /** Weighted Exam Readiness Index: 10% Theory + 30% Clean Examples + 60% Tests */
  readinessPct: number;
  /** Number of modules whose quiz best score is >= 80% */
  masteredModulesCount: number;
}

export function isExampleClean(progress: UserProgress, exampleId: string): boolean {
  return progress.completedExamples[exampleId] === true && progress.assistedExamples[exampleId] !== true;
}

export function isExampleAssisted(progress: UserProgress, exampleId: string): boolean {
  return progress.completedExamples[exampleId] === true && progress.assistedExamples[exampleId] === true;
}

export function getModuleQuizPct(
  progress: UserProgress,
  mod: CourseModule
): number | null {
  const rec = progress.quizResults[mod.id];
  if (!rec) return null;
  return Math.round((rec.bestScore / Math.max(1, mod.quiz.length)) * 100);
}

export function getMissingPrerequisites(
  mod: CourseModule,
  moduleMap: Record<ModuleId, CourseModule>,
  progress: UserProgress
): { module: CourseModule; quizPct: number }[] {
  if (!mod.prerequisites || mod.prerequisites.length === 0) {
    return [];
  }
  const missing: { module: CourseModule; quizPct: number }[] = [];
  for (const prereqId of mod.prerequisites) {
    const prereqMod = moduleMap[prereqId];
    if (!prereqMod) continue;
    const pct = getModuleQuizPct(progress, prereqMod) ?? 0;
    if (pct < 80) {
      missing.push({ module: prereqMod, quizPct: pct });
    }
  }
  return missing;
}

export function computeReadinessMetrics(
  modules: CourseModule[],
  finalQuestions: QuizQuestion[],
  progress: UserProgress
): CourseReadinessMetrics {
  const totalModules = modules.length;
  const theoryDone = modules.filter((m) => progress.theoryRead[m.id]).length;

  const totalExamples = modules.reduce((acc, m) => acc + m.examples.length, 0);
  let cleanExamples = 0;
  let assistedExamples = 0;
  for (const mod of modules) {
    for (const ex of mod.examples) {
      if (isExampleClean(progress, ex.id)) {
        cleanExamples += 1;
      } else if (isExampleAssisted(progress, ex.id)) {
        assistedExamples += 1;
      }
    }
  }
  const assistedExamplesPct = Math.round((assistedExamples / Math.max(1, totalExamples)) * 100);

  const totalQuizQuestions =
    modules.reduce((acc, m) => acc + m.quiz.length, 0) + finalQuestions.length;
  const totalQuizCorrect =
    modules.reduce((acc, m) => acc + (progress.quizResults[m.id]?.bestScore ?? 0), 0) +
    (progress.quizResults['final-test']?.bestScore ?? 0);

  const totalMistakes =
    modules.reduce((acc, m) => acc + (progress.quizResults[m.id]?.wrongIds.length ?? 0), 0) +
    (progress.quizResults['final-test']?.wrongIds.length ?? 0);

  const masteredModulesCount = modules.filter((m) => (getModuleQuizPct(progress, m) ?? 0) >= 80).length;

  // 10% Theory + 30% Clean Examples + 60% Tests
  const readinessPct = Math.round(
    (theoryDone / Math.max(1, totalModules)) * 10 +
      (cleanExamples / Math.max(1, totalExamples)) * 30 +
      (totalQuizCorrect / Math.max(1, totalQuizQuestions)) * 60
  );

  return {
    totalModules,
    theoryDone,
    totalExamples,
    cleanExamples,
    assistedExamples,
    assistedExamplesPct,
    totalQuizQuestions,
    totalQuizCorrect,
    totalMistakes,
    readinessPct,
    masteredModulesCount,
  };
}
