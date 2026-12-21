import { useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Flame,
  Home,
  Moon,
  RotateCcw,
  Sun,
  X,
} from 'lucide-react';
import { COURSE_MODULES, FINAL_TEST_QUESTIONS } from '../data/courseData';
import type { ModuleId, NavSection, UserProgress } from '../types/course';
import { isExampleAssisted, isExampleClean } from '../utils/progressMetrics';

interface SidebarProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  progress: UserProgress;
  onToggleTheme: () => void;
  onResetProgress: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({
  activeSection,
  onSelectSection,
  progress,
  onToggleTheme,
  onResetProgress,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const finalRecord = progress.quizResults['final-test'];
  const finalPct = finalRecord
    ? Math.round((finalRecord.bestScore / Math.max(1, FINAL_TEST_QUESTIONS.length)) * 100)
    : null;
  const capsuleCount = Object.keys(progress.reviewCapsule).length;

  const getModuleMetrics = (modId: ModuleId, exampleIds: string[], quizLen: number) => {
    const theoryDone = progress.theoryRead[modId];
    const cleanExDone = exampleIds.filter((id) => isExampleClean(progress, id)).length;
    const assistedExDone = exampleIds.filter((id) => isExampleAssisted(progress, id)).length;
    const rec = progress.quizResults[modId];
    const quizPct = rec ? Math.round((rec.bestScore / Math.max(1, quizLen)) * 100) : null;
    return { theoryDone, cleanExDone, assistedExDone, exTotal: exampleIds.length, quizPct };
  };

  const handleNav = (section: NavSection) => {
    onSelectSection(section);
    onCloseMobile();
  };

  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          aria-label="Закрити меню навігації"
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-sidebar text-sidebar-foreground border-r border-sidebar-border transition-transform duration-200 lg:static lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand header */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-sidebar-border">
          <button
            type="button"
            onClick={() => handleNav('dashboard')}
            className="flex items-center gap-3 text-left group"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20 border border-primary/40 text-primary">
              <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
                <polygon
                  points="16,3 28,9.5 28,22.5 16,29 4,22.5 4,9.5"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <polyline points="4,9.5 16,16 28,9.5" stroke="currentColor" strokeWidth="1.8" />
                <line x1="16" y1="16" x2="16" y2="29" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </div>
            <div>
              <div className="text-sm font-bold tracking-tight text-sidebar-foreground">
                Аналітична Геометрія
              </div>
              <div className="text-[11px] font-medium text-sidebar-subtle">
                Модуль 0 · §3 · Лекції 1–5, 7–14 · Вища математика
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Закрити бічну панель"
            className="rounded-lg p-1.5 text-sidebar-subtle hover:bg-sidebar-muted hover:text-sidebar-foreground lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Navigation links */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5" aria-label="Розділи курсу">
          <div>
            <button
              type="button"
              onClick={() => handleNav('dashboard')}
              className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                activeSection === 'dashboard'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-sidebar-subtle hover:bg-sidebar-muted hover:text-sidebar-foreground'
              }`}
            >
              <Home className="h-4 w-4 shrink-0" />
              <span>Огляд тренажера</span>
            </button>
          </div>

          {(() => {
            const coreModules = COURSE_MODULES.filter((mod) => !mod.code.startsWith('Лекція'));
            const lectureModules = COURSE_MODULES.filter((mod) => mod.code.startsWith('Лекція'));
            const renderModuleButton = (mod: (typeof COURSE_MODULES)[number]) => {
              const metrics = getModuleMetrics(
                mod.id,
                mod.examples.map((ex) => ex.id),
                mod.quiz.length
              );
              const isActive = activeSection === mod.id;
              const isMastered =
                metrics.theoryDone &&
                metrics.cleanExDone === metrics.exTotal &&
                metrics.quizPct !== null &&
                metrics.quizPct >= 80;

              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => handleNav(mod.id)}
                  className={`flex w-full flex-col gap-1.5 rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                    isActive
                      ? 'bg-sidebar-muted text-sidebar-foreground ring-1 ring-primary/60'
                      : 'text-sidebar-subtle hover:bg-sidebar-muted/70 hover:text-sidebar-foreground'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold truncate">
                      <span className="text-primary mr-1.5">{mod.code}</span>
                      <span className={isActive ? 'text-sidebar-foreground' : ''}>{mod.shortTitle}</span>
                    </span>
                    {isMastered && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />}
                  </div>

                  <div className="flex items-center gap-2 text-[10px] font-medium">
                    <span
                      className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 ${
                        metrics.theoryDone
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : 'bg-white/5 text-sidebar-subtle'
                      }`}
                    >
                      <BookOpen className="h-2.5 w-2.5" />
                      {metrics.theoryDone ? 'Теорія ✓' : 'Теорія'}
                    </span>
                    <span
                      className={`rounded px-1.5 py-0.5 ${
                        metrics.cleanExDone === metrics.exTotal
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : metrics.assistedExDone > 0
                          ? 'bg-amber-500/20 text-amber-300'
                          : 'bg-white/5 text-sidebar-subtle'
                      }`}
                    >
                      Чисто {metrics.cleanExDone}/{metrics.exTotal}
                    </span>
                    <span
                      className={`rounded px-1.5 py-0.5 ${
                        metrics.quizPct !== null && metrics.quizPct >= 80
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : metrics.quizPct !== null
                          ? 'bg-amber-500/20 text-amber-300'
                          : 'bg-white/5 text-sidebar-subtle'
                      }`}
                    >
                      {metrics.quizPct !== null ? `Тест ${metrics.quizPct}%` : 'Тест —'}
                    </span>
                  </div>
                </button>
              );
            };

            return (
              <>
                <div className="space-y-1">
                  <div className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-sidebar-subtle">
                    Модулі курсу
                  </div>
                  {coreModules.map(renderModuleButton)}
                </div>

                <div className="space-y-1">
                  <div className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-sidebar-subtle">
                    Лекції
                  </div>
                  {lectureModules.map(renderModuleButton)}
                </div>
              </>
            );
          })()}

          <div className="space-y-1.5">
            <div className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-sidebar-subtle">
              Самоперевірка
            </div>

            {capsuleCount > 0 && (
              <button
                type="button"
                onClick={() => handleNav('review-capsule')}
                className={`flex w-full items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  activeSection === 'review-capsule'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-indigo-500/15 text-indigo-200 hover:bg-indigo-500/25'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Flame className="h-4 w-4 shrink-0 text-indigo-400" />
                  <span>Розминка (Капсула)</span>
                </span>
                <span className="rounded-md bg-white/15 px-1.5 py-0.5 text-[11px] font-semibold">
                  {capsuleCount}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={() => handleNav('final-test')}
              className={`flex w-full items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                activeSection === 'final-test'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-sidebar-muted/60 text-sidebar-foreground hover:bg-sidebar-muted'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Award className="h-4 w-4 shrink-0 text-amber-400" />
                <span>Симуляція іспиту</span>
              </span>
              {finalPct !== null && (
                <span className="rounded-md bg-white/15 px-1.5 py-0.5 text-[11px] font-semibold">
                  {finalPct}%
                </span>
              )}
            </button>
          </div>
        </nav>

        {/* Bottom decorative geometry motif + settings */}
        <div className="p-4 border-t border-sidebar-border space-y-3">
          <div className="rounded-xl border border-sidebar-border bg-sidebar-muted/60 p-3 flex items-center gap-3">
            <svg viewBox="0 0 48 48" className="h-11 w-11 shrink-0 text-indigo-400" fill="none" aria-hidden="true">
              <ellipse cx="24" cy="36" rx="16" ry="5" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 2" />
              <line x1="24" y1="7" x2="8" y2="36" stroke="currentColor" strokeWidth="1.5" />
              <line x1="24" y1="7" x2="40" y2="36" stroke="currentColor" strokeWidth="1.5" />
              <line x1="24" y1="7" x2="24" y2="36" stroke="currentColor" strokeWidth="1" opacity="0.5" />
              <ellipse cx="24" cy="23" rx="8.8" ry="2.8" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
            </svg>
            <div className="text-xs leading-snug text-sidebar-subtle">
              <div className="font-semibold text-sidebar-foreground">Вивчай. Розв&apos;язуй.</div>
              <div>Бач формулу в геометрії.</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-sidebar-border bg-sidebar-muted px-3 py-2 text-xs font-medium text-sidebar-foreground hover:border-primary/60 transition-colors"
            >
              {progress.theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-300" />
                  <span>Світла тема</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-indigo-300" />
                  <span>Темна тема</span>
                </>
              )}
            </button>

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                title="Скинути збережений прогрес"
                aria-label="Скинути прогрес"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-sidebar-border bg-sidebar-muted text-sidebar-subtle hover:text-rose-400 hover:border-rose-500/40 transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            ) : (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                  }}
                  className="rounded-lg bg-rose-600 px-2 py-1.5 text-[11px] font-semibold text-white hover:bg-rose-500"
                >
                  Скинути?
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-lg bg-sidebar-muted px-2 py-1.5 text-[11px] text-sidebar-subtle hover:text-white"
                >
                  Ні
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
