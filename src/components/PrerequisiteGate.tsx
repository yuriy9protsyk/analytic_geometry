import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ShieldAlert,
  Unlock,
  XCircle,
} from 'lucide-react';
import type { CourseModule, ModuleId } from '../types/course';
import { MathText } from './MathText';

interface PrerequisiteGateProps {
  module: CourseModule;
  missingPrerequisites: { module: CourseModule; quizPct: number }[];
  onGoToModule: (modId: ModuleId) => void;
  onPassEntryCheck: () => void;
  onBypassGate: () => void;
}

export function PrerequisiteGate({
  module,
  missingPrerequisites,
  onGoToModule,
  onPassEntryCheck,
  onBypassGate,
}: PrerequisiteGateProps) {
  const entryQuestions = module.entryCheck ?? [];
  const [selected, setSelected] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);

  const allAnswered =
    entryQuestions.length > 0 && entryQuestions.every((q) => Boolean(selected[q.id]));
  const correctCount = entryQuestions.filter((q) => selected[q.id] === q.correctId).length;
  const allCorrect = entryQuestions.length > 0 && correctCount === entryQuestions.length;

  const handleCheck = () => {
    setChecked(true);
    if (allCorrect) {
      onPassEntryCheck();
    }
  };

  const handleRetryCheck = () => {
    setSelected({});
    setChecked(false);
  };

  return (
    <section className="rounded-2xl border-2 border-amber-300/80 dark:border-amber-700/70 bg-surface p-5 sm:p-6 space-y-5">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 shrink-0">
          <ShieldAlert className="h-5 w-5" />
        </div>
        <div className="space-y-1">
          <div className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
            Рекомендована база перед темою «{module.shortTitle}»
          </div>
          <h2 className="text-base sm:text-lg font-bold text-foreground text-balance">
            Деякі базові теми ще не засвоєно на 80%
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed text-pretty">
            Цей модуль спирається на матеріал попередніх розділів. Ви можете підтягнути базу, пройти коротку експрес-перевірку або відкрити модуль одразу.
          </p>
        </div>
      </div>

      {/* Missing prerequisites list */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {missingPrerequisites.map(({ module: preMod, quizPct }) => (
          <div
            key={preMod.id}
            className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface-muted/60 px-3.5 py-2.5"
          >
            <div className="min-w-0">
              <div className="text-xs font-bold text-foreground truncate">
                <span className="text-primary mr-1.5">{preMod.code}</span>
                {preMod.shortTitle}
              </div>
              <div className="text-[11px] text-amber-700 dark:text-amber-300 font-medium">
                Тест пройдено на {quizPct}% (рекомендовано ≥ 80%)
              </div>
            </div>
            <button
              type="button"
              onClick={() => onGoToModule(preMod.id)}
              className="inline-flex items-center gap-1 rounded-lg border border-primary/40 bg-primary-soft px-2.5 py-1.5 text-xs font-semibold text-primary hover:bg-primary hover:text-primary-foreground transition-colors shrink-0"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Повторити</span>
            </button>
          </div>
        ))}
      </div>

      {/* Optional 2-question express entry check */}
      {entryQuestions.length > 0 && (
        <div className="rounded-xl border border-border bg-surface-muted/40 p-4 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-foreground">
              Експрес-перевірка бази ({entryQuestions.length} питання)
            </h3>
            <span className="text-xs text-muted-foreground">
              Відповісте правильно — відкриємо модуль без повтору
            </span>
          </div>

          <div className="space-y-4">
            {entryQuestions.map((q, idx) => {
              const chosen = selected[q.id] ?? '';
              const isOk = checked && chosen === q.correctId;
              const isBad = checked && chosen !== q.correctId;
              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-border bg-surface p-3.5 space-y-2.5"
                >
                  <div className="text-xs sm:text-sm font-semibold text-foreground">
                    <span className="text-primary mr-1.5">{idx + 1}.</span>
                    <MathText text={q.prompt} />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt) => {
                      const isSel = chosen === opt.id;
                      const isRight = opt.id === q.correctId;
                      let cls =
                        'border-border bg-surface-muted/40 hover:border-primary/60 text-foreground';
                      if (checked && isRight) {
                        cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-foreground';
                      } else if (checked && isSel && !isRight) {
                        cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-foreground';
                      } else if (isSel) {
                        cls = 'border-primary bg-primary-soft text-foreground';
                      }
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={checked}
                          onClick={() => setSelected((prev) => ({ ...prev, [q.id]: opt.id }))}
                          className={`rounded-lg border px-3 py-2 text-left text-xs sm:text-sm transition-colors ${cls}`}
                        >
                          <MathText text={opt.text} />
                        </button>
                      );
                    })}
                  </div>
                  {checked && (
                    <div
                      className={`flex items-start gap-2 rounded-lg p-2.5 text-xs ${
                        isOk
                          ? 'bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200'
                          : isBad
                          ? 'bg-rose-50/70 dark:bg-rose-950/30 text-rose-900 dark:text-rose-200'
                          : ''
                      }`}
                    >
                      {isOk ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
                      )}
                      <div className="space-y-1">
                        <MathText text={q.explanation} />
                        {isBad && q.recommendedModuleId && (
                          <div>
                            <button
                              type="button"
                              onClick={() => onGoToModule(q.recommendedModuleId!)}
                              className="font-semibold underline underline-offset-2 text-primary"
                            >
                              Перейти до базового модуля
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {!checked ? (
              <button
                type="button"
                disabled={!allAnswered}
                onClick={handleCheck}
                className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs sm:text-sm font-semibold text-primary-foreground hover:bg-primary-hover disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>Перевірити експрес-тест</span>
              </button>
            ) : !allCorrect ? (
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300">
                  <AlertTriangle className="h-4 w-4" />
                  <span>
                    Правильно {correctCount} з {entryQuestions.length}. Радимо коротко повторити базу або спробувати ще раз.
                  </span>
                </span>
                <button
                  type="button"
                  onClick={handleRetryCheck}
                  className="rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-foreground hover:border-primary"
                >
                  Спробувати ще раз
                </button>
              </div>
            ) : null}
          </div>
        </div>
      )}

      {/* Soft bypass action */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border/70">
        <span className="text-xs text-muted-foreground">
          Шлюз м&apos;який — ви завжди можете відкрити тему на власний розсуд.
        </span>
        <button
          type="button"
          onClick={onBypassGate}
          className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface-muted px-4 py-2 text-xs sm:text-sm font-semibold text-foreground hover:border-primary transition-colors"
        >
          <Unlock className="h-4 w-4 text-primary" />
          <span>Все одно відкрити модуль</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </section>
  );
}
