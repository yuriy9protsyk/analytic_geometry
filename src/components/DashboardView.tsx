import { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  Flame,
  Layers,
  ListChecks,
  Play,
  Sparkles,
} from 'lucide-react';
import { COURSE_MODULES, FINAL_TEST_QUESTIONS } from '../data/courseData';
import type { ModuleId, ModuleTab, NavSection, UserProgress } from '../types/course';
import {
  computeReadinessMetrics,
  isExampleAssisted,
  isExampleClean,
} from '../utils/progressMetrics';
import { Plot2D } from './visuals/Plot2D';
import { Plot3D } from './visuals/Plot3D';

interface DashboardViewProps {
  progress: UserProgress;
  onOpenModule: (modId: ModuleId, tab?: ModuleTab) => void;
  onOpenSection: (section: NavSection) => void;
}

export function DashboardView({ progress, onOpenModule, onOpenSection }: DashboardViewProps) {
  const [heroMode, setHeroMode] = useState<'3d-plane' | '2d-hyperbola' | '3d-saddle'>('3d-plane');
  const dark = progress.theme === 'dark';

  const stats = useMemo(() => {
    const metrics = computeReadinessMetrics(COURSE_MODULES, FINAL_TEST_QUESTIONS, progress);

    const firstUnfinished =
      COURSE_MODULES.find(
        (m) =>
          !progress.theoryRead[m.id] ||
          m.examples.some((ex) => !isExampleClean(progress, ex.id)) ||
          (progress.quizResults[m.id]?.bestScore ?? 0) < m.quiz.length
      ) ?? COURSE_MODULES[0];

    const moduleWithMistakes = COURSE_MODULES.find(
      (m) => (progress.quizResults[m.id]?.wrongIds.length ?? 0) > 0
    );

    const capsuleItems = Object.values(progress.reviewCapsule);
    const dueCapsuleCount = capsuleItems.filter(
      (item) => metrics.masteredModulesCount >= item.addedAtModulesDone + 2
    ).length;

    return {
      ...metrics,
      firstUnfinished,
      moduleWithMistakes,
      capsuleCount: capsuleItems.length,
      dueCapsuleCount,
    };
  }, [progress]);

  const ringRadius = 42;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - stats.readinessPct / 100);

  const achievements = useMemo(
    () => [
      {
        id: 'ach-theory',
        title: 'Геометр',
        desc: 'Прочитати теорію 3+ модулів',
        unlocked: stats.theoryDone >= 3,
      },
      {
        id: 'ach-examples',
        title: 'Аналітик',
        desc: 'Пройти 10+ прикладів чисто',
        unlocked: stats.cleanExamples >= 10,
      },
      {
        id: 'ach-quiz',
        title: 'Майстер',
        desc: 'Досягти 50%+ індексу готовності',
        unlocked: stats.readinessPct >= 50,
      },
      {
        id: 'ach-final',
        title: 'Експерт курсу',
        desc: 'Скласти підсумковий іспит на ≥ 80%',
        unlocked:
          ((progress.quizResults['final-test']?.bestScore ?? 0) / FINAL_TEST_QUESTIONS.length) * 100 >= 80,
      },
    ],
    [progress.quizResults, stats.cleanExamples, stats.readinessPct, stats.theoryDone]
  );

  return (
    <div className="space-y-6">
      {/* Top Bento Hero: 3D/2D Interactive Preview + Exam Readiness Index Ring */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <section className="lg:col-span-7 rounded-2xl border border-border bg-surface p-5 flex flex-col justify-between gap-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-2.5 py-0.5 text-xs font-semibold text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                Інтерактивний вебтренажер · Модуль 0 · §3 · Лекції 1–5, 7–14
              </span>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground text-balance">
                Аналітична геометрія та лінійна алгебра
              </h1>
              <p className="text-sm text-muted-foreground text-pretty max-w-xl">
                Повний конспект із живими 2D/3D-графіками, покроковими прикладами, капсулою повторення та симуляцією екзаменаційної сесії.
              </p>
            </div>

            <div className="flex items-center gap-1 rounded-xl bg-surface-muted p-1">
              {(
                [
                  { id: '3d-plane', label: '3D Площина' },
                  { id: '2d-hyperbola', label: '2D Гіпербола' },
                  { id: '3d-saddle', label: '3D Поверхня' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setHeroMode(tab.id)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                    heroMode === tab.id
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            {heroMode === '3d-plane' && (
              <Plot3D
                scene={{
                  kind: '3d-plane-normal',
                  A: 2,
                  B: -1,
                  C: 3,
                  D: -6,
                  point: [2, -1, 3],
                  pointLabel: 'P(2; −1; 3)',
                  showIntercepts: false,
                }}
                height={250}
                dark={dark}
              />
            )}
            {heroMode === '2d-hyperbola' && (
              <Plot2D
                scene={{ kind: '2d-hyperbola', a: 3, b: 2, showConjugate: true, showDirectrices: true }}
                step={4}
                height={250}
              />
            )}
            {heroMode === '3d-saddle' && (
              <Plot3D
                scene={{
                  kind: '3d-surface',
                  surfaceType: 'paraboloid-hyperbolic',
                  p: 1.8,
                  q: 1.8,
                  sliceZ: 0.6,
                  showSlices: true,
                }}
                height={250}
                dark={dark}
              />
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="text-xs text-muted-foreground">
              Рекомендований наступний крок:{' '}
              <strong className="text-foreground">
                {stats.firstUnfinished.code}. {stats.firstUnfinished.shortTitle}
              </strong>
            </div>
            <button
              type="button"
              onClick={() => onOpenModule(stats.firstUnfinished.id, 'theory')}
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary-hover transition-colors"
            >
              <Play className="h-4 w-4" />
              <span>Продовжити навчання</span>
            </button>
          </div>
        </section>

        {/* Right 5 cols: Exam Readiness Index Ring + Breakdown + Achievements */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <section className="rounded-2xl border border-border bg-surface p-5 flex-1 flex flex-col justify-between gap-4">
            <div className="flex flex-wrap items-center justify-between gap-1">
              <h2 className="text-base font-bold text-foreground">Індекс готовності до сесії</h2>
              <span className="text-[11px] font-medium text-muted-foreground">
                10% Теорія · 30% Чисті · 60% Тести
              </span>
            </div>

            <div className="flex items-center gap-5">
              <div className="relative h-28 w-28 shrink-0">
                <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden="true">
                  <circle
                    cx="50"
                    cy="50"
                    r={ringRadius}
                    fill="none"
                    stroke="var(--surface-muted)"
                    strokeWidth="9"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r={ringRadius}
                    fill="none"
                    stroke="var(--primary)"
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringOffset}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-extrabold text-foreground">{stats.readinessPct}%</span>
                  <span className="text-[10px] font-medium text-muted-foreground">готовність</span>
                </div>
              </div>

              <div className="flex-1 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground flex items-center gap-1.5">
                    <BookOpen className="h-3.5 w-3.5 text-primary" />
                    Теорія (10%)
                  </span>
                  <span className="font-semibold text-foreground">
                    {stats.theoryDone} / {stats.totalModules}
                  </span>
                </div>
                <div className="space-y-0.5">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground flex items-center gap-1.5">
                      <Compass className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      Приклади чисто (30%)
                    </span>
                    <span className="font-semibold text-foreground">
                      {stats.cleanExamples} / {stats.totalExamples}
                    </span>
                  </div>
                  <div
                    className={`pl-5 text-[11px] ${
                      stats.assistedExamples > 0
                        ? 'text-amber-700 dark:text-amber-300 font-medium'
                        : 'text-muted-foreground'
                    }`}
                  >
                    Ознайомлено з підказками: {stats.assistedExamplesPct}%
                    {stats.assistedExamples > 0 ? ` (${stats.assistedExamples})` : ''}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground flex items-center gap-1.5">
                    <ListChecks className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                    Тести (60%)
                  </span>
                  <span className="font-semibold text-foreground">
                    {stats.totalQuizCorrect} / {stats.totalQuizQuestions}
                  </span>
                </div>
              </div>
            </div>

            {stats.totalMistakes > 0 ? (
              <div className="flex items-center justify-between gap-3 rounded-xl border border-rose-300/60 bg-rose-50/70 dark:border-rose-800 dark:bg-rose-950/30 px-3.5 py-2.5">
                <div className="flex items-center gap-2 text-xs font-medium text-rose-800 dark:text-rose-200">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>Є помилки до опрацювання: {stats.totalMistakes}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (stats.moduleWithMistakes) {
                      onOpenModule(stats.moduleWithMistakes.id, 'quiz');
                    } else {
                      onOpenSection('final-test');
                    }
                  }}
                  className="text-xs font-semibold text-rose-700 dark:text-rose-300 underline underline-offset-2 hover:opacity-80"
                >
                  Виправити
                </button>
              </div>
            ) : (
              <div className="rounded-xl bg-surface-muted px-3.5 py-2.5 text-xs text-muted-foreground">
                3 етапи в кожному модулі: <strong className="text-foreground">Теорія → Чисті приклади → Тест</strong>.
              </div>
            )}
          </section>

          <section className="rounded-2xl border border-border bg-surface p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-foreground flex items-center gap-1.5">
                <Award className="h-4 w-4 text-amber-500" />
                Досягнення
              </h2>
              <span className="text-xs text-muted-foreground">
                {achievements.filter((a) => a.unlocked).length} / {achievements.length}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {achievements.map((ach) => (
                <div
                  key={ach.id}
                  className={`rounded-xl border px-3 py-2 text-xs transition-colors ${
                    ach.unlocked
                      ? 'border-primary/40 bg-primary-soft text-foreground'
                      : 'border-border bg-surface-muted/50 text-muted-foreground opacity-80'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 font-semibold">
                    <span>{ach.title}</span>
                    {ach.unlocked && <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />}
                  </div>
                  <div className="text-[11px] opacity-80 mt-0.5">{ach.desc}</div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Review Capsule · 3-minute Warmup Card */}
      {stats.capsuleCount > 0 && (
        <section className="rounded-2xl border border-indigo-300/80 dark:border-indigo-700/70 bg-indigo-50/60 dark:bg-indigo-950/30 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 dark:bg-indigo-900/60 text-indigo-600 dark:text-indigo-300 shrink-0">
              <Flame className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-sm sm:text-base font-bold text-foreground">
                  Розминка на 3 хв · Капсула повторення
                </h2>
                {stats.dueCapsuleCount > 0 ? (
                  <span className="rounded-full bg-indigo-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
                    Назріло повторення: {stats.dueCapsuleCount}
                  </span>
                ) : (
                  <span className="rounded-full bg-indigo-100 dark:bg-indigo-900/70 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-800 dark:text-indigo-200">
                    У капсулі: {stats.capsuleCount}
                  </span>
                )}
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed text-pretty max-w-2xl">
                Виправлені раніше помилки чекають на повторну перевірку (з новими числами, якщо доступний клон). Задача списується остаточно лише після другого успішного розв&apos;язання.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenSection('review-capsule')}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-indigo-500 transition-colors shrink-0"
          >
            <Play className="h-4 w-4" />
            <span>Почати розминку ({stats.capsuleCount})</span>
          </button>
        </section>
      )}

      {/* Structured Syllabus Roadmap */}
      <section className="rounded-2xl border border-border bg-surface overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-border">
          <div>
            <h2 className="text-lg font-bold text-foreground text-balance flex items-center gap-2">
              <Layers className="h-5 w-5 text-primary" />
              Структура курсу ({COURSE_MODULES.length} модулів + симуляція іспиту)
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Оберіть будь-який модуль або одразу перейдіть до потрібного етапу навчання.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenSection('final-test')}
            className="inline-flex items-center gap-2 rounded-xl border border-primary/40 bg-primary-soft px-3.5 py-2 text-xs font-semibold text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            <Award className="h-4 w-4" />
            <span>Симуляція іспиту ({FINAL_TEST_QUESTIONS.length} завдань)</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="divide-y divide-border">
          {(() => {
            const coreModules = COURSE_MODULES.filter((mod) => !mod.code.startsWith('Лекція'));
            const lectureModules = COURSE_MODULES.filter((mod) => mod.code.startsWith('Лекція'));
            const renderModuleRow = (mod: (typeof COURSE_MODULES)[number]) => {
              const theoryDone = progress.theoryRead[mod.id];
              const cleanExDone = mod.examples.filter((ex) => isExampleClean(progress, ex.id)).length;
              const assistedExDone = mod.examples.filter((ex) => isExampleAssisted(progress, ex.id)).length;
              const exTotal = mod.examples.length;
              const quizRec = progress.quizResults[mod.id];
              const quizPct = quizRec ? Math.round((quizRec.bestScore / mod.quiz.length) * 100) : null;
              const wrongCount = quizRec?.wrongIds.length ?? 0;

              return (
                <div
                  key={mod.id}
                  className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 px-5 py-4 hover:bg-surface-muted/40 transition-colors"
                >
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-primary-soft px-2 py-0.5 text-xs font-bold text-primary">
                        {mod.code}
                      </span>
                      <h3 className="text-base font-bold text-foreground text-balance">{mod.title}</h3>
                      {assistedExDone > 0 && (
                        <span className="rounded-full bg-amber-100 dark:bg-amber-950/60 px-2 py-0.5 text-[11px] font-semibold text-amber-800 dark:text-amber-300">
                          З підказкою: {assistedExDone}
                        </span>
                      )}
                      {wrongCount > 0 && (
                        <span className="rounded-full bg-rose-100 dark:bg-rose-950/60 px-2 py-0.5 text-[11px] font-semibold text-rose-700 dark:text-rose-300">
                          Помилок: {wrongCount}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground text-pretty">{mod.subtitle}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onOpenModule(mod.id, 'theory')}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        theoryDone
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                          : 'border-border bg-surface text-foreground hover:border-primary'
                      }`}
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>{theoryDone ? 'Теорія ✓' : 'Теорія'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenModule(mod.id, 'examples')}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        cleanExDone === exTotal
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                          : assistedExDone > 0
                          ? 'border-amber-300 bg-amber-50/70 text-amber-900 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-200'
                          : 'border-border bg-surface text-foreground hover:border-primary'
                      }`}
                    >
                      <Compass className="h-3.5 w-3.5" />
                      <span>
                        Чисто {cleanExDone}/{exTotal}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenModule(mod.id, 'quiz')}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        quizPct !== null && quizPct >= 80
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                          : 'border-primary/40 bg-primary-soft text-primary hover:bg-primary hover:text-primary-foreground'
                      }`}
                    >
                      <ListChecks className="h-3.5 w-3.5" />
                      <span>{quizPct !== null ? `Тест: ${quizPct}%` : `Тест (${mod.quiz.length})`}</span>
                    </button>
                  </div>
                </div>
              );
            };

            return (
              <>
                <div className="bg-surface-muted/60 px-5 py-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  Модулі (Модуль 0, §3.1–§3.5)
                </div>
                {coreModules.map(renderModuleRow)}
                <div className="bg-surface-muted/60 px-5 py-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  Лекції (1–5, 7–14)
                </div>
                {lectureModules.map(renderModuleRow)}
              </>
            );
          })()}
        </div>
      </section>
    </div>
  );
}
