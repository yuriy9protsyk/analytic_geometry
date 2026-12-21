import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Compass,
  ListChecks,
  Menu,
  Moon,
  Sun,
} from 'lucide-react';
import { COURSE_MODULES, FINAL_TEST_QUESTIONS, MODULE_MAP } from './data/courseData';
import type { ModuleId, ModuleTab, NavSection, QuizQuestion, UserProgress } from './types/course';
import {
  computeReadinessMetrics,
  getMissingPrerequisites,
  isExampleAssisted,
  isExampleClean,
} from './utils/progressMetrics';
import { clearStoredProgress, createDefaultProgress, loadProgress, saveProgress } from './utils/storage';
import { Sidebar } from './components/Sidebar';
import { DashboardView } from './components/DashboardView';
import { TheoryView } from './components/TheoryView';
import { ExamplesView } from './components/ExamplesView';
import { QuizView } from './components/QuizView';
import type { ExamBatchResultItem, QuizAnswerEvent } from './components/QuizView';
import { PrerequisiteGate } from './components/PrerequisiteGate';

function isModuleId(sec: NavSection): sec is ModuleId {
  return sec !== 'dashboard' && sec !== 'final-test' && sec !== 'review-capsule';
}

/**
 * Computes a guaranteed different variant index from `currentIdx` whenever `variantsCount > 0`.
 * Index 0 is the base question; indices 1..variantsCount are clones in `question.variants`.
 */
function getNextDifferentVariantIndex(currentIdx: number, variantsCount: number): number {
  if (variantsCount <= 0) return 0;
  if (variantsCount === 1) return currentIdx === 0 ? 1 : 0;
  if (currentIdx === 0) return 1;
  return (currentIdx % variantsCount) + 1;
}

export function App() {
  const initialLoad = useMemo(() => loadProgress(), []);
  const [progress, setProgress] = useState<UserProgress>(initialLoad.progress);
  const [storageWarning, setStorageWarning] = useState<string | null>(initialLoad.error);

  const [activeSection, setActiveSection] = useState<NavSection>('dashboard');
  const [activeTab, setActiveTab] = useState<ModuleTab>('theory');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [highlightedAnchor, setHighlightedAnchor] = useState<string | null>(null);
  // Session-only bypass state for PrerequisiteGate (intentionally NOT persisted to localStorage)
  const [bypassedPrereqGate, setBypassedPrereqGate] = useState<Record<string, boolean>>({});

  // Lookup map of all questions across modules + final test for Review Capsule
  const allQuestionsById = useMemo(() => {
    const map: Record<string, QuizQuestion> = {};
    for (const mod of COURSE_MODULES) {
      for (const q of mod.quiz) {
        map[q.id] = q;
      }
    }
    for (const q of FINAL_TEST_QUESTIONS) {
      map[q.id] = q;
    }
    return map;
  }, []);

  // Apply dark mode class to root element
  useEffect(() => {
    const root = document.documentElement;
    if (progress.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [progress.theme]);

  // Persist progress changes
  const updateProgress = (updater: (prev: UserProgress) => UserProgress) => {
    setProgress((prev) => {
      const next = updater(prev);
      const err = saveProgress(next);
      if (err) {
        setStorageWarning(err);
      }
      return next;
    });
  };

  const handleToggleTheme = () => {
    updateProgress((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  };

  const handleResetProgress = () => {
    const err = clearStoredProgress();
    if (err) setStorageWarning(err);
    setProgress((prev) => ({ ...createDefaultProgress(), theme: prev.theme }));
    setBypassedPrereqGate({});
    setActiveSection('dashboard');
  };

  const handleOpenModule = (modId: ModuleId, tab: ModuleTab = 'theory') => {
    setActiveSection(modId);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSection = (section: NavSection) => {
    setActiveSection(section);
    if (isModuleId(section)) {
      setActiveTab('theory');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToTheory = (moduleId: ModuleId, anchorId: string) => {
    setActiveSection(moduleId);
    setActiveTab('theory');
    setHighlightedAnchor(anchorId);

    window.setTimeout(() => {
      const target = document.getElementById(anchorId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 80);

    window.setTimeout(() => {
      setHighlightedAnchor((prev) => (prev === anchorId ? null : prev));
    }, 3200);
  };

  const handleToggleTheoryRead = (modId: ModuleId) => {
    updateProgress((prev) => ({
      ...prev,
      theoryRead: {
        ...prev.theoryRead,
        [modId]: !prev.theoryRead[modId],
      },
    }));
  };

  const handleCompleteLabMission = (modId: ModuleId, missionId: string) => {
    updateProgress((prev) => {
      if (prev.completedLabMissions[missionId]) {
        return prev;
      }
      const nextCompletedLabMissions = {
        ...prev.completedLabMissions,
        [missionId]: true,
      };

      const mod = MODULE_MAP[modId];
      const modMissions = mod.theoryBlocks
        .map((b) => b.mission)
        .filter((m): m is NonNullable<typeof m> => Boolean(m));
      const allMissionsDone =
        modMissions.length > 0 && modMissions.every((m) => nextCompletedLabMissions[m.id] === true);

      return {
        ...prev,
        completedLabMissions: nextCompletedLabMissions,
        theoryRead: allMissionsDone
          ? {
              ...prev.theoryRead,
              [modId]: true,
            }
          : prev.theoryRead,
      };
    });
  };

  const handleCompleteExample = (exampleId: string, assisted: boolean) => {
    updateProgress((prev) => {
      const alreadyClean =
        prev.completedExamples[exampleId] === true && prev.assistedExamples[exampleId] !== true;

      // Never downgrade an already cleanly solved example
      if (assisted && alreadyClean) {
        return prev;
      }

      const nextAssisted = { ...prev.assistedExamples };
      if (assisted) {
        nextAssisted[exampleId] = true;
      } else {
        delete nextAssisted[exampleId];
      }

      return {
        ...prev,
        completedExamples: {
          ...prev.completedExamples,
          [exampleId]: true,
        },
        assistedExamples: nextAssisted,
      };
    });
  };

  const handlePassEntryCheck = (modId: ModuleId) => {
    updateProgress((prev) => ({
      ...prev,
      passedEntryChecks: {
        ...prev.passedEntryChecks,
        [modId]: true,
      },
    }));
  };

  const handleBypassPrereqGate = (modId: ModuleId) => {
    setBypassedPrereqGate((prev) => ({ ...prev, [modId]: true }));
  };

  const handleRecordQuizAnswer = (event: QuizAnswerEvent) => {
    updateProgress((prev) => {
      const nextVariantCursor = { ...prev.variantCursor };
      const nextCapsule = { ...prev.reviewCapsule };

      // Mode A: Answering inside «Капсула повторення»
      if (event.fromCapsuleMode) {
        const capsuleItem = prev.reviewCapsule[event.questionId];
        if (event.isCorrect) {
          delete nextCapsule[event.questionId];
          return {
            ...prev,
            reviewCapsule: nextCapsule,
          };
        }

        // Failed inside capsule: rotate to a different variant and re-surface in wrongIds
        if (event.variantsCount > 0) {
          nextVariantCursor[event.questionId] = getNextDifferentVariantIndex(
            event.variantIndex,
            event.variantsCount
          );
        }

        const targetQuizKey = capsuleItem?.quizKey ?? event.moduleId;
        const existingRec = prev.quizResults[targetQuizKey];
        const nextQuizResults = { ...prev.quizResults };
        if (existingRec) {
          const nextWrong = new Set(existingRec.wrongIds);
          nextWrong.add(event.questionId);
          nextQuizResults[targetQuizKey] = {
            ...existingRec,
            wrongIds: Array.from(nextWrong),
          };
        }

        return {
          ...prev,
          variantCursor: nextVariantCursor,
          quizResults: nextQuizResults,
        };
      }

      // Mode B: Regular quiz or «Робота над помилками»
      const existing = prev.quizResults[event.quizKey] ?? {
        bestScore: 0,
        total: event.totalQuestions,
        answeredCorrect: {},
        wrongIds: [],
      };

      const nextAnswered = {
        ...existing.answeredCorrect,
        [event.questionId]: event.isCorrect,
      };
      const correctCount = Object.values(nextAnswered).filter(Boolean).length;
      const nextWrongSet = new Set(existing.wrongIds);
      if (event.isCorrect) {
        nextWrongSet.delete(event.questionId);
      } else {
        nextWrongSet.add(event.questionId);
      }

      // Always advance variantCursor to a different variant on failure OR when promoting to Review Capsule
      if (event.variantsCount > 0 && (!event.isCorrect || event.fromMistakeMode)) {
        nextVariantCursor[event.questionId] = getNextDifferentVariantIndex(
          event.variantIndex,
          event.variantsCount
        );
      }

      // Fixing a mistake in «Робота над помилками» moves it to «Капсула повторення»
      if (event.fromMistakeMode && event.isCorrect) {
        const masteredNow = computeReadinessMetrics(
          COURSE_MODULES,
          FINAL_TEST_QUESTIONS,
          prev
        ).masteredModulesCount;
        nextCapsule[event.questionId] = {
          questionId: event.questionId,
          quizKey: event.quizKey,
          moduleId: event.moduleId,
          addedAtModulesDone: masteredNow,
          addedAt: Date.now(),
        };
      }

      return {
        ...prev,
        variantCursor: nextVariantCursor,
        reviewCapsule: nextCapsule,
        quizResults: {
          ...prev.quizResults,
          [event.quizKey]: {
            bestScore: Math.max(existing.bestScore, correctCount),
            total: event.totalQuestions,
            answeredCorrect: nextAnswered,
            wrongIds: Array.from(nextWrongSet),
          },
        },
      };
    });
  };

  const handleRecordExamBatch = (results: ExamBatchResultItem[], totalQuestions: number) => {
    updateProgress((prev) => {
      const existing = prev.quizResults['final-test'] ?? {
        bestScore: 0,
        total: totalQuestions,
        answeredCorrect: {},
        wrongIds: [],
      };
      const nextAnswered = { ...existing.answeredCorrect };
      const nextWrongSet = new Set(existing.wrongIds);
      const nextVariantCursor = { ...prev.variantCursor };

      let attemptCorrect = 0;
      for (const item of results) {
        nextAnswered[item.questionId] = item.isCorrect;
        if (item.isCorrect) {
          attemptCorrect += 1;
          nextWrongSet.delete(item.questionId);
        } else {
          nextWrongSet.add(item.questionId);
          if (item.variantsCount > 0) {
            nextVariantCursor[item.questionId] = getNextDifferentVariantIndex(
              item.variantIndex,
              item.variantsCount
            );
          }
        }
      }

      return {
        ...prev,
        variantCursor: nextVariantCursor,
        quizResults: {
          ...prev.quizResults,
          'final-test': {
            bestScore: Math.max(existing.bestScore, attemptCorrect),
            total: totalQuestions,
            answeredCorrect: nextAnswered,
            wrongIds: Array.from(nextWrongSet),
          },
        },
      };
    });
  };

  const metrics = useMemo(
    () => computeReadinessMetrics(COURSE_MODULES, FINAL_TEST_QUESTIONS, progress),
    [progress]
  );

  const capsuleQuestions = useMemo(() => {
    const items = Object.values(progress.reviewCapsule).sort((a, b) => a.addedAt - b.addedAt);
    return items
      .map((item) => allQuestionsById[item.questionId])
      .filter((q): q is QuizQuestion => Boolean(q));
  }, [allQuestionsById, progress.reviewCapsule]);

  const activeModule = isModuleId(activeSection) ? MODULE_MAP[activeSection] : null;
  const missingPrereqs = useMemo(
    () =>
      activeModule ? getMissingPrerequisites(activeModule, MODULE_MAP, progress) : [],
    [activeModule, progress]
  );
  const showPrereqGate = Boolean(
    activeModule &&
      missingPrereqs.length > 0 &&
      !progress.passedEntryChecks[activeModule.id] &&
      !bypassedPrereqGate[activeModule.id]
  );

  return (
    <div className="min-h-screen flex bg-background text-foreground">
      <Sidebar
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        progress={progress}
        onToggleTheme={handleToggleTheme}
        onResetProgress={handleResetProgress}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navigation Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-border bg-surface/90 px-4 sm:px-6 py-3 backdrop-blur-md">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Відкрити меню модулів"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface-muted text-foreground lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>

            <div className="min-w-0">
              <div className="text-xs font-semibold text-primary truncate">
                {activeSection === 'dashboard'
                  ? 'Головна панель'
                  : activeSection === 'final-test'
                  ? 'Симуляція сесії'
                  : activeSection === 'review-capsule'
                  ? 'Капсула повторення'
                  : activeModule?.code}
              </div>
              <div className="text-sm sm:text-base font-bold text-foreground truncate">
                {activeSection === 'dashboard'
                  ? 'Аналітична геометрія та лінійна алгебра (Модуль 0 · §3 · Лекції 1–5, 7–14)'
                  : activeSection === 'final-test'
                  ? 'Підсумковий іспит курсу (Модуль 0 · §3 · Лекції 1–5, 7–14)'
                  : activeSection === 'review-capsule'
                  ? 'Розминка на 3 хв · Повторна перевірка помилок'
                  : activeModule?.title}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div
              className="hidden sm:flex items-center gap-2.5 rounded-xl border border-border bg-surface-muted/70 px-3 py-1.5"
              title="Індекс готовності до сесії: 10% Теорія + 30% Чисті приклади + 60% Тести"
            >
              <span className="text-xs font-medium text-muted-foreground">Готовність:</span>
              <div className="h-2 w-24 overflow-hidden rounded-full bg-border">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-300"
                  style={{ width: `${metrics.readinessPct}%` }}
                />
              </div>
              <span className="text-xs font-bold text-foreground">{metrics.readinessPct}%</span>
            </div>

            <button
              type="button"
              onClick={handleToggleTheme}
              aria-label="Перемкнути тему оформлення"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface-muted text-foreground hover:border-primary transition-colors"
            >
              {progress.theme === 'dark' ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-primary" />
              )}
            </button>
          </div>
        </header>

        {/* Main Scrollable Content */}
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
          {storageWarning && (
            <div
              role="alert"
              className="flex items-center justify-between gap-3 rounded-xl border border-amber-300 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/40 px-4 py-3 text-xs text-amber-900 dark:text-amber-200"
            >
              <span className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>Увага: {storageWarning}</span>
              </span>
              <button
                type="button"
                onClick={() => setStorageWarning(null)}
                className="font-semibold underline"
              >
                Закрити
              </button>
            </div>
          )}

          {activeSection === 'dashboard' && (
            <DashboardView
              progress={progress}
              onOpenModule={handleOpenModule}
              onOpenSection={handleSelectSection}
            />
          )}

          {activeSection === 'review-capsule' && (
            <QuizView
              key="review-capsule"
              quizKey="review-capsule"
              title="Розминка на 3 хв · Капсула повторення"
              subtitle="Контрольна перевірка виправлених раніше помилок. Правильна відповідь остаточно списує задачу з капсули."
              questions={capsuleQuestions}
              dark={progress.theme === 'dark'}
              variantCursor={progress.variantCursor}
              capsuleMode
              onRecordAnswer={handleRecordQuizAnswer}
              onJumpToTheory={handleJumpToTheory}
              onBackToDashboard={() => handleSelectSection('dashboard')}
            />
          )}

          {activeSection === 'final-test' && (
            <QuizView
              key="final-test"
              quizKey="final-test"
              title="Підсумковий іспит по курсу (Модуль 0 · §3 · Лекції 1–5, 7–14)"
              subtitle="40 комбінованих завдань з усіх 19 модулів: Модуль 0 та §3 (пряма, площина, криві й поверхні), Лекції 1–5, 7–14 (матриці, визначники, СЛАР, векторна алгебра, основи, площина й пряма в просторі, криві 2-го порядку, лінійні та евклідові простори, лінійні перетворення, квадратичні форми, зведення та метод перерізів поверхонь 2-го порядку)."
              questions={FINAL_TEST_QUESTIONS}
              record={progress.quizResults['final-test']}
              dark={progress.theme === 'dark'}
              variantCursor={progress.variantCursor}
              examMode
              modules={COURSE_MODULES}
              onRecordAnswer={handleRecordQuizAnswer}
              onRecordExamBatch={handleRecordExamBatch}
              onJumpToTheory={handleJumpToTheory}
              onOpenModule={handleOpenModule}
            />
          )}

          {activeModule && (
            <div className="space-y-5">
              {/* Module Header & 3-Stage Learning Tabs */}
              <div className="rounded-2xl border border-border bg-surface p-5 space-y-4">
                <div className="space-y-1">
                  <div className="text-xs font-bold uppercase tracking-wider text-primary">
                    {activeModule.code}
                  </div>
                  <h1 className="text-xl sm:text-2xl font-bold text-foreground text-balance">
                    {activeModule.title}
                  </h1>
                  <p className="text-sm text-muted-foreground text-pretty">{activeModule.subtitle}</p>
                </div>

                {/* 3-Tab Switcher: Теорія | Інтерактивні приклади | Тести та закріплення */}
                {!showPrereqGate && (
                  <div
                    role="tablist"
                    aria-label="Етапи вивчення модуля"
                    className="grid grid-cols-1 sm:grid-cols-3 gap-2 rounded-xl bg-surface-muted p-1.5"
                  >
                    {(() => {
                      const cleanCount = activeModule.examples.filter((e) =>
                        isExampleClean(progress, e.id)
                      ).length;
                      const assistedCount = activeModule.examples.filter((e) =>
                        isExampleAssisted(progress, e.id)
                      ).length;
                      const tabs = [
                        {
                          id: 'theory' as const,
                          label: '1. Теорія',
                          meta: progress.theoryRead[activeModule.id]
                            ? 'Зараховано ✓'
                            : 'Конспект + 2D/3D',
                          icon: BookOpen,
                        },
                        {
                          id: 'examples' as const,
                          label: '2. Інтерактивні приклади',
                          meta:
                            assistedCount > 0
                              ? `${cleanCount}/${activeModule.examples.length} чисто (+${assistedCount} з підк.)`
                              : `${cleanCount} / ${activeModule.examples.length} чисто`,
                          icon: Compass,
                        },
                        {
                          id: 'quiz' as const,
                          label: '3. Тести та закріплення',
                          meta: progress.quizResults[activeModule.id]
                            ? `Найкращий: ${Math.round(
                                (progress.quizResults[activeModule.id].bestScore /
                                  activeModule.quiz.length) *
                                  100
                              )}%`
                            : `${activeModule.quiz.length} завдань`,
                          icon: ListChecks,
                        },
                      ];

                      return tabs.map((tab) => {
                        const Icon = tab.icon;
                        const selected = activeTab === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            aria-selected={selected}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center justify-between gap-2 rounded-lg px-3.5 py-2.5 text-left transition-all ${
                              selected
                                ? 'bg-surface text-foreground shadow-sm ring-1 ring-border'
                                : 'text-muted-foreground hover:text-foreground'
                            }`}
                          >
                            <span className="flex items-center gap-2 text-xs sm:text-sm font-bold">
                              <Icon
                                className={`h-4 w-4 shrink-0 ${
                                  selected ? 'text-primary' : 'text-muted-foreground'
                                }`}
                              />
                              <span>{tab.label}</span>
                            </span>
                            <span className="text-[11px] font-medium text-muted-foreground">
                              {tab.meta}
                            </span>
                          </button>
                        );
                      });
                    })()}
                  </div>
                )}
              </div>

              {/* Soft Prerequisite Gate (when module defines prerequisites with < 80% quiz score) */}
              {showPrereqGate ? (
                <PrerequisiteGate
                  key={`gate-${activeModule.id}`}
                  module={activeModule}
                  missingPrerequisites={missingPrereqs}
                  onGoToModule={(modId) => handleOpenModule(modId, 'theory')}
                  onPassEntryCheck={() => handlePassEntryCheck(activeModule.id)}
                  onBypassGate={() => handleBypassPrereqGate(activeModule.id)}
                />
              ) : (
                <>
                  {/* Active Tab Panel */}
                  {activeTab === 'theory' && (
                    <TheoryView
                      key={`theory-${activeModule.id}`}
                      module={activeModule}
                      isRead={progress.theoryRead[activeModule.id]}
                      highlightedAnchorId={highlightedAnchor}
                      dark={progress.theme === 'dark'}
                      completedLabMissions={progress.completedLabMissions}
                      onCompleteLabMission={(missionId) =>
                        handleCompleteLabMission(activeModule.id, missionId)
                      }
                      onToggleRead={() => handleToggleTheoryRead(activeModule.id)}
                      onGoToExamples={() => {
                        setActiveTab('examples');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                    />
                  )}

                  {activeTab === 'examples' && (
                    <ExamplesView
                      key={`examples-${activeModule.id}`}
                      module={activeModule}
                      completedExamples={progress.completedExamples}
                      assistedExamples={progress.assistedExamples}
                      dark={progress.theme === 'dark'}
                      onCompleteExample={handleCompleteExample}
                      onGoToQuiz={() => {
                        setActiveTab('quiz');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                    />
                  )}

                  {activeTab === 'quiz' && (
                    <QuizView
                      key={`quiz-${activeModule.id}`}
                      quizKey={activeModule.id}
                      title={`Тест: ${activeModule.title}`}
                      subtitle="Різнотипні завдання з миттєвим поясненням, діагностикою методу, клонами задач у роботі над помилками та переходом до формули."
                      questions={activeModule.quiz}
                      record={progress.quizResults[activeModule.id]}
                      dark={progress.theme === 'dark'}
                      variantCursor={progress.variantCursor}
                      onRecordAnswer={handleRecordQuizAnswer}
                      onJumpToTheory={handleJumpToTheory}
                    />
                  )}
                </>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
