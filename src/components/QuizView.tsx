import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Timer,
  XCircle,
} from 'lucide-react';
import type {
  CourseModule,
  ModuleId,
  ModuleTab,
  QuizProgressRecord,
  QuizQuestion,
} from '../types/course';
import { isCheckpointMatch, isNumericMatch } from '../utils/mathEval';
import { MathText } from './MathText';
import { VisualRenderer } from './visuals/VisualRenderer';

export interface QuizAnswerEvent {
  quizKey: string;
  questionId: string;
  moduleId: ModuleId;
  isCorrect: boolean;
  totalQuestions: number;
  fromMistakeMode: boolean;
  fromCapsuleMode: boolean;
  variantIndex: number;
  variantsCount: number;
}

export interface ExamBatchResultItem {
  questionId: string;
  moduleId: ModuleId;
  isCorrect: boolean;
  variantIndex: number;
  variantsCount: number;
}

interface QuizViewProps {
  quizKey: string;
  title: string;
  subtitle: string;
  questions: QuizQuestion[];
  record?: QuizProgressRecord;
  dark: boolean;
  variantCursor?: Record<string, number>;
  capsuleMode?: boolean;
  examMode?: boolean;
  modules?: CourseModule[];
  onRecordAnswer: (event: QuizAnswerEvent) => void;
  onRecordExamBatch?: (results: ExamBatchResultItem[], totalQuestions: number) => void;
  onJumpToTheory: (moduleId: ModuleId, anchorId: string) => void;
  onOpenModule?: (modId: ModuleId, tab?: ModuleTab) => void;
  onBackToDashboard?: () => void;
}

interface QuestionDraft {
  choiceId: string;
  numericValue: string;
  checkpointValue: string;
  pairs: Record<string, string>;
  errorStepId: string;
  checked: boolean;
  isCorrect: boolean;
  checkpointStatus: 'skipped' | 'correct' | 'wrong' | null;
}

interface ResolvedQuestion {
  question: QuizQuestion;
  variantIndex: number;
  variantsCount: number;
  isClone: boolean;
}

type ExamPhase = 'setup' | 'running' | 'finished' | 'mistake-drill';

function emptyDraft(): QuestionDraft {
  return {
    choiceId: '',
    numericValue: '',
    checkpointValue: '',
    pairs: {},
    errorStepId: '',
    checked: false,
    isCorrect: false,
    checkpointStatus: null,
  };
}

function resolveQuestionVariant(
  q: QuizQuestion,
  useClone: boolean,
  cursorMap: Record<string, number>
): ResolvedQuestion {
  const variantsCount = q.variants?.length ?? 0;
  if (!useClone || variantsCount === 0) {
    return { question: q, variantIndex: 0, variantsCount, isClone: false };
  }

  const rawCursor = cursorMap[q.id];
  const variantIndex = rawCursor === undefined ? 1 : rawCursor % (variantsCount + 1);

  if (variantIndex === 0) {
    return { question: q, variantIndex: 0, variantsCount, isClone: false };
  }

  const vIdx = variantIndex - 1;
  if (q.type === 'choice' && q.variants && q.variants[vIdx]) {
    const v = q.variants[vIdx];
    return {
      question: {
        ...q,
        prompt: v.prompt,
        options: v.options,
        correctId: v.correctId,
        explanation: v.explanation,
        visual: v.visual ?? q.visual,
      },
      variantIndex,
      variantsCount,
      isClone: true,
    };
  }
  if (q.type === 'numeric' && q.variants && q.variants[vIdx]) {
    const v = q.variants[vIdx];
    return {
      question: {
        ...q,
        prompt: v.prompt,
        inputLabel: v.inputLabel ?? q.inputLabel,
        expected: v.expected,
        tolerance: v.tolerance ?? q.tolerance,
        placeholder: v.placeholder ?? q.placeholder,
        formatHint: v.formatHint ?? q.formatHint,
        checkpoint: v.checkpoint ?? q.checkpoint,
        explanation: v.explanation,
        visual: v.visual ?? q.visual,
      },
      variantIndex,
      variantsCount,
      isClone: true,
    };
  }
  if (q.type === 'matching' && q.variants && q.variants[vIdx]) {
    const v = q.variants[vIdx];
    return {
      question: {
        ...q,
        prompt: v.prompt,
        leftItems: v.leftItems,
        rightItems: v.rightItems,
        correctPairs: v.correctPairs,
        explanation: v.explanation,
        visual: v.visual ?? q.visual,
      },
      variantIndex,
      variantsCount,
      isClone: true,
    };
  }
  if (q.type === 'find-error' && q.variants && q.variants[vIdx]) {
    const v = q.variants[vIdx];
    return {
      question: {
        ...q,
        prompt: v.prompt,
        problemText: v.problemText,
        solutionSteps: v.solutionSteps,
        errorStepId: v.errorStepId,
        correction: v.correction,
        explanation: v.explanation,
        visual: v.visual ?? q.visual,
      },
      variantIndex,
      variantsCount,
      isClone: true,
    };
  }

  return { question: q, variantIndex: 0, variantsCount, isClone: false };
}

function evaluateDraft(
  q: QuizQuestion,
  d: QuestionDraft
): { isCorrect: boolean; checkpointStatus: 'skipped' | 'correct' | 'wrong' | null } {
  let ok = false;
  let checkpointStatus: 'skipped' | 'correct' | 'wrong' | null = null;

  if (q.type === 'choice') {
    ok = d.choiceId === q.correctId;
  } else if (q.type === 'numeric') {
    ok = isNumericMatch(d.numericValue, q.expected, q.tolerance ?? 0.02);
    if (q.checkpoint) {
      if (d.checkpointValue.trim().length === 0) {
        checkpointStatus = 'skipped';
      } else {
        checkpointStatus = isCheckpointMatch(d.checkpointValue, q.checkpoint) ? 'correct' : 'wrong';
      }
    }
  } else if (q.type === 'matching') {
    const keys = Object.keys(q.correctPairs);
    ok = keys.length > 0 && keys.every((k) => d.pairs[k] === q.correctPairs[k]);
  } else if (q.type === 'find-error') {
    ok = d.errorStepId === q.errorStepId;
  }

  return { isCorrect: ok, checkpointStatus };
}

function isDraftAnswered(q: QuizQuestion, d: QuestionDraft): boolean {
  if (q.type === 'choice') return d.choiceId.length > 0;
  if (q.type === 'numeric') return d.numericValue.trim().length > 0;
  if (q.type === 'find-error') return d.errorStepId.length > 0;
  if (q.type === 'matching') {
    return q.leftItems.every((l) => Boolean(d.pairs[l.id]));
  }
  return false;
}

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function formatElapsed(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  if (mins === 0) return `${secs} с`;
  return `${mins} хв ${secs} с`;
}

export function QuizView({
  quizKey,
  title,
  subtitle,
  questions,
  record,
  dark,
  variantCursor = {},
  capsuleMode = false,
  examMode = false,
  modules = [],
  onRecordAnswer,
  onRecordExamBatch,
  onJumpToTheory,
  onOpenModule,
  onBackToDashboard,
}: QuizViewProps) {
  const [mistakeMode, setMistakeMode] = useState(false);
  const [mistakeSnapshotIds, setMistakeSnapshotIds] = useState<string[] | null>(null);
  const [capsuleSnapshotQuestions] = useState<QuizQuestion[] | null>(() =>
    capsuleMode ? questions : null
  );
  // Snapshot variant cursor per attempt so feedback stays pinned to the variant the student actually solved
  const [sessionCursor, setSessionCursor] = useState<Record<string, number>>(() => ({
    ...variantCursor,
  }));

  const [activeIndex, setActiveIndex] = useState(0);
  const [drafts, setDrafts] = useState<Record<string, QuestionDraft>>({});
  const [showSummary, setShowSummary] = useState(false);

  // Exam simulation states (active when examMode === true)
  const [examPhase, setExamPhase] = useState<ExamPhase>(() => (examMode ? 'setup' : 'mistake-drill'));
  const [selectedMinutes, setSelectedMinutes] = useState<0 | 30 | 45 | 60>(45);
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);
  const [startedAtMs, setStartedAtMs] = useState<number | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [timedOut, setTimedOut] = useState(false);
  const [confirmFinishEarly, setConfirmFinishEarly] = useState(false);
  const [showFullExamReview, setShowFullExamReview] = useState(false);
  const examSubmittedRef = useRef(false);

  const wrongIds = record?.wrongIds ?? [];
  const isExamRunning = examMode && examPhase === 'running';
  const useCloneVariants = capsuleMode || mistakeMode;

  const baseActiveQuestions = useMemo(() => {
    if (capsuleMode) {
      return capsuleSnapshotQuestions ?? questions;
    }
    if (mistakeMode) {
      const targetIds = mistakeSnapshotIds ?? wrongIds;
      return questions.filter((q) => targetIds.includes(q.id));
    }
    return questions;
  }, [capsuleMode, capsuleSnapshotQuestions, mistakeMode, mistakeSnapshotIds, questions, wrongIds]);

  const resolvedQuestions = useMemo<ResolvedQuestion[]>(
    () =>
      baseActiveQuestions.map((q) =>
        resolveQuestionVariant(q, useCloneVariants, sessionCursor)
      ),
    [baseActiveQuestions, sessionCursor, useCloneVariants]
  );

  const safeIndex = Math.min(activeIndex, Math.max(0, resolvedQuestions.length - 1));
  const currentResolved = resolvedQuestions[safeIndex];
  const currentQ = currentResolved?.question;
  const currentDraft = currentQ ? drafts[currentQ.id] ?? emptyDraft() : emptyDraft();

  const sessionAnsweredCount = useMemo(
    () => resolvedQuestions.filter((r) => drafts[r.question.id]?.checked).length,
    [resolvedQuestions, drafts]
  );

  const sessionCorrectCount = useMemo(
    () =>
      resolvedQuestions.filter((r) => drafts[r.question.id]?.checked && drafts[r.question.id]?.isCorrect)
        .length,
    [resolvedQuestions, drafts]
  );

  const examSavedCount = useMemo(
    () =>
      resolvedQuestions.filter((r) =>
        isDraftAnswered(r.question, drafts[r.question.id] ?? emptyDraft())
      ).length,
    [resolvedQuestions, drafts]
  );

  const updateDraft = (qId: string, patch: Partial<QuestionDraft>) => {
    setDrafts((prev) => ({
      ...prev,
      [qId]: { ...(prev[qId] ?? emptyDraft()), ...patch },
    }));
  };

  const evaluateSingleQuestion = (resolved: ResolvedQuestion) => {
    const q = resolved.question;
    const d = drafts[q.id] ?? emptyDraft();
    const { isCorrect, checkpointStatus } = evaluateDraft(q, d);

    updateDraft(q.id, { checked: true, isCorrect, checkpointStatus });
    onRecordAnswer({
      quizKey,
      questionId: q.id,
      moduleId: q.moduleId,
      isCorrect,
      totalQuestions: questions.length,
      fromMistakeMode: mistakeMode,
      fromCapsuleMode: capsuleMode,
      variantIndex: resolved.variantIndex,
      variantsCount: resolved.variantsCount,
    });
  };

  const finishExam = useCallback(
    (wasTimedOut: boolean) => {
      if (examSubmittedRef.current) return;
      examSubmittedRef.current = true;

      const evaluatedDrafts: Record<string, QuestionDraft> = {};
      const batchResults: ExamBatchResultItem[] = [];

      for (const resolved of resolvedQuestions) {
        const q = resolved.question;
        const d = drafts[q.id] ?? emptyDraft();
        const { isCorrect, checkpointStatus } = evaluateDraft(q, d);
        evaluatedDrafts[q.id] = {
          ...d,
          checked: true,
          isCorrect,
          checkpointStatus,
        };
        batchResults.push({
          questionId: q.id,
          moduleId: q.moduleId,
          isCorrect,
          variantIndex: resolved.variantIndex,
          variantsCount: resolved.variantsCount,
        });
      }

      setDrafts(evaluatedDrafts);
      setTimedOut(wasTimedOut);
      setConfirmFinishEarly(false);
      setShowFullExamReview(false);
      if (startedAtMs !== null) {
        setElapsedSeconds(Math.max(1, Math.round((Date.now() - startedAtMs) / 1000)));
      }
      setExamPhase('finished');

      if (onRecordExamBatch) {
        onRecordExamBatch(batchResults, questions.length);
      } else {
        for (const item of batchResults) {
          onRecordAnswer({
            quizKey,
            questionId: item.questionId,
            moduleId: item.moduleId,
            isCorrect: item.isCorrect,
            totalQuestions: questions.length,
            fromMistakeMode: false,
            fromCapsuleMode: false,
            variantIndex: item.variantIndex,
            variantsCount: item.variantsCount,
          });
        }
      }
    },
    [drafts, onRecordAnswer, onRecordExamBatch, questions.length, quizKey, resolvedQuestions, startedAtMs]
  );

  // Countdown tick during timed exam simulation
  useEffect(() => {
    if (!isExamRunning || secondsLeft === null || secondsLeft <= 0) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev !== null && prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [isExamRunning, secondsLeft]);

  // Auto-submit when exam timer hits 00:00
  useEffect(() => {
    if (isExamRunning && secondsLeft === 0) {
      finishExam(true);
    }
  }, [finishExam, isExamRunning, secondsLeft]);

  const canCheck = useMemo(() => {
    if (!currentQ || currentDraft.checked) return false;
    return isDraftAnswered(currentQ, currentDraft);
  }, [currentDraft, currentQ]);

  const startFreshAttempt = (onlyMistakes: boolean) => {
    setMistakeMode(onlyMistakes);
    setMistakeSnapshotIds(onlyMistakes ? [...wrongIds] : null);
    setSessionCursor({ ...variantCursor });
    setDrafts({});
    setActiveIndex(0);
    setShowSummary(false);
    if (examMode) {
      setExamPhase(onlyMistakes ? 'mistake-drill' : 'setup');
    }
  };

  const startExamSimulation = () => {
    examSubmittedRef.current = false;
    setMistakeMode(false);
    setMistakeSnapshotIds(null);
    setSessionCursor({ ...variantCursor });
    setDrafts({});
    setActiveIndex(0);
    setShowSummary(false);
    setTimedOut(false);
    setConfirmFinishEarly(false);
    setShowFullExamReview(false);
    setStartedAtMs(Date.now());
    setElapsedSeconds(0);
    setSecondsLeft(selectedMinutes > 0 ? selectedMinutes * 60 : null);
    setExamPhase('running');
  };

  const bestPct = record ? Math.round((record.bestScore / Math.max(1, questions.length)) * 100) : 0;

  // Exam per-module diagnostics (for finished exam screen)
  const moduleDiagnostics = useMemo(() => {
    if (!examMode || examPhase !== 'finished') return [];
    const grouped = new Map<ModuleId, { correct: number; total: number }>();
    for (const r of resolvedQuestions) {
      const mId = r.question.moduleId;
      const cur = grouped.get(mId) ?? { correct: 0, total: 0 };
      cur.total += 1;
      if (drafts[r.question.id]?.isCorrect) cur.correct += 1;
      grouped.set(mId, cur);
    }
    return modules
      .filter((m) => grouped.has(m.id))
      .map((mod) => {
        const stats = grouped.get(mod.id)!;
        const pct = Math.round((stats.correct / Math.max(1, stats.total)) * 100);
        return { mod, correct: stats.correct, total: stats.total, pct };
      });
  }, [drafts, examMode, examPhase, modules, resolvedQuestions]);

  // Empty state for Review Capsule
  if (capsuleMode && resolvedQuestions.length === 0) {
    return (
      <div className="rounded-2xl border border-emerald-300/70 dark:border-emerald-800 bg-surface p-8 text-center space-y-4">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <div className="space-y-1">
          <h3 className="text-lg font-bold text-foreground">Капсула повторення порожня!</h3>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            Немає завдань, що очікують повторної перевірки. Продовжуйте навчання — усі виправлені помилки автоматично потраплятимуть сюди для закріплення.
          </p>
        </div>
        {onBackToDashboard && (
          <button
            type="button"
            onClick={onBackToDashboard}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary-hover transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Повернутися на головну панель</span>
          </button>
        )}
      </div>
    );
  }

  // Empty state when user cleared all mistakes in «Робота над помилками»
  if (mistakeMode && resolvedQuestions.length === 0) {
    return (
      <div className="rounded-2xl border border-emerald-300/70 dark:border-emerald-800 bg-surface p-8 text-center space-y-4">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <div className="space-y-1">
          <h3 className="text-lg font-bold text-foreground">Усі помилки виправлено!</h3>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            У цьому тесті більше немає помилкових відповідей — виправлені задачі перенесено до «Капсули повторення» для контрольного закріплення.
          </p>
        </div>
        <button
          type="button"
          onClick={() => startFreshAttempt(false)}
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary-hover transition-colors"
        >
          <RotateCcw className="h-4 w-4" />
          <span>{examMode ? 'До симуляції іспиту' : 'Пройти повний тест ще раз'}</span>
        </button>
      </div>
    );
  }

  // EXAM MODE — PHASE 1: SETUP SCREEN
  if (examMode && examPhase === 'setup') {
    return (
      <div className="space-y-5">
        <section className="rounded-2xl border border-border bg-surface p-6 sm:p-7 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-3 py-1 text-xs font-bold text-primary">
                <ShieldCheck className="h-3.5 w-3.5" />
                Режим симуляції сесії
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-foreground text-balance">{title}</h2>
              <p className="text-sm text-muted-foreground leading-relaxed text-pretty">{subtitle}</p>
            </div>
            {record && (
              <div className="rounded-xl border border-border bg-surface-muted/70 px-4 py-2.5 text-right">
                <div className="text-[11px] font-medium text-muted-foreground">Найкращий результат</div>
                <div className="text-xl font-extrabold text-primary">{bestPct}%</div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="rounded-xl border border-border bg-surface-muted/50 p-3.5 space-y-1">
              <div className="font-bold text-foreground">Без миттєвих підказок</div>
              <p className="text-muted-foreground leading-relaxed">
                Під час тестування система не підсвічує правильність відповідей і не показує підказки — як на справжньому іспиті.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-surface-muted/50 p-3.5 space-y-1">
              <div className="font-bold text-foreground">Вільна навігація</div>
              <p className="text-muted-foreground leading-relaxed">
                Можна переходити між усіма {questions.length} завданнями та змінювати відповіді до моменту фінальної здачі.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-surface-muted/50 p-3.5 space-y-1">
              <div className="font-bold text-foreground">Діагностика по 11 модулях</div>
              <p className="text-muted-foreground leading-relaxed">
                Після завершення ви отримаєте таблицю слабких і сильних тем із прямими посиланнями на потрібні розділи.
              </p>
            </div>
          </div>

          {/* Timer selector */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
              <Timer className="h-4 w-4 text-primary" />
              <span>Оберіть ліміт часу (опційно)</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { val: 0, label: 'Без таймера' },
                  { val: 30, label: '30 хв' },
                  { val: 45, label: '45 хв (рекомендовано)' },
                  { val: 60, label: '60 хв' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.val}
                  type="button"
                  onClick={() => setSelectedMinutes(opt.val)}
                  className={`rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                    selectedMinutes === opt.val
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-surface-muted/60 text-foreground hover:border-primary/60'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border/70">
            <div className="flex flex-wrap items-center gap-2">
              {wrongIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => startFreshAttempt(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-rose-300 bg-rose-50 dark:border-rose-800 dark:bg-rose-950/40 px-4 py-2.5 text-xs sm:text-sm font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-100 transition-colors"
                >
                  <RefreshCw className="h-4 w-4" />
                  <span>Робота над помилками ({wrongIds.length})</span>
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={startExamSimulation}
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground hover:bg-primary-hover transition-colors"
            >
              <Award className="h-4 w-4" />
              <span>Почати симуляцію іспиту ({questions.length} завдань)</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      </div>
    );
  }

  // EXAM MODE — PHASE 3: FINISHED DIAGNOSTIC TABLE + EXPANDABLE FULL REVIEW
  if (examMode && examPhase === 'finished') {
    const total = resolvedQuestions.length;
    const examPct = Math.round((sessionCorrectCount / Math.max(1, total)) * 100);
    const examWrongCount = total - sessionCorrectCount;
    const verdict =
      examPct >= 85
        ? {
            label: 'Висока готовність до сесії',
            cls: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300',
          }
        : examPct >= 65
        ? {
            label: 'Базовий рівень — підтягніть проблемні теми',
            cls: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
          }
        : {
            label: 'Потрібне системне повторення модулів',
            cls: 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300',
          };

    return (
      <div className="space-y-5">
        <section className="rounded-2xl border border-border bg-surface p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`rounded-full px-3 py-0.5 text-xs font-bold ${verdict.cls}`}>
                  {verdict.label}
                </span>
                {timedOut && (
                  <span className="rounded-full bg-amber-100 dark:bg-amber-950/60 px-2.5 py-0.5 text-xs font-semibold text-amber-800 dark:text-amber-300">
                    Час вичерпано — здано автоматично
                  </span>
                )}
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-foreground">
                Результат іспиту: {sessionCorrectCount} з {total} ({examPct}%)
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Витрачений час: <strong className="text-foreground">{formatElapsed(elapsedSeconds)}</strong>
                {selectedMinutes > 0 ? ` (ліміт ${selectedMinutes} хв)` : ' (без таймера)'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {examWrongCount > 0 && (
                <button
                  type="button"
                  onClick={() => startFreshAttempt(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-rose-500 transition-colors"
                >
                  <RefreshCw className="h-4 w-4" />
                  <span>Робота над помилками ({examWrongCount})</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setExamPhase('setup')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface-muted px-4 py-2 text-xs sm:text-sm font-semibold text-foreground hover:border-primary transition-colors"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Нова симуляція</span>
              </button>
            </div>
          </div>

          {/* 11-Module Diagnostic Table */}
          {moduleDiagnostics.length > 0 && (
            <div className="space-y-2.5">
              <h3 className="text-sm font-bold text-foreground">
                Діагностика готовності по модулях ({moduleDiagnostics.length})
              </h3>
              <div className="overflow-x-auto rounded-xl border border-border">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-surface-muted/70 text-[11px] uppercase tracking-wider text-muted-foreground">
                    <tr>
                      <th className="px-3.5 py-2.5 font-semibold">Модуль</th>
                      <th className="px-3.5 py-2.5 font-semibold">Бали</th>
                      <th className="px-3.5 py-2.5 font-semibold">Результат</th>
                      <th className="px-3.5 py-2.5 font-semibold">Статус</th>
                      {onOpenModule && <th className="px-3.5 py-2.5 font-semibold text-right">Дія</th>}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {moduleDiagnostics.map(({ mod, correct, total: mTotal, pct }) => {
                      const status =
                        pct >= 80
                          ? {
                              text: 'Впевнено',
                              cls: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300',
                            }
                          : pct >= 50
                          ? {
                              text: 'Варто повторити',
                              cls: 'bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300',
                            }
                          : {
                              text: 'Прогалина',
                              cls: 'bg-rose-100 text-rose-800 dark:bg-rose-950/50 dark:text-rose-300',
                            };
                      return (
                        <tr key={mod.id} className="hover:bg-surface-muted/30">
                          <td className="px-3.5 py-2.5">
                            <span className="font-bold text-primary mr-1.5">{mod.code}</span>
                            <span className="font-medium text-foreground">{mod.shortTitle}</span>
                          </td>
                          <td className="px-3.5 py-2.5 font-mono font-semibold text-foreground">
                            {correct} / {mTotal}
                          </td>
                          <td className="px-3.5 py-2.5 font-semibold text-foreground">{pct}%</td>
                          <td className="px-3.5 py-2.5">
                            <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${status.cls}`}>
                              {status.text}
                            </span>
                          </td>
                          {onOpenModule && (
                            <td className="px-3.5 py-2.5 text-right">
                              <button
                                type="button"
                                onClick={() => onOpenModule(mod.id, pct < 80 ? 'theory' : 'quiz')}
                                className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface px-2.5 py-1 text-xs font-semibold text-foreground hover:border-primary transition-colors"
                              >
                                <BookOpen className="h-3.5 w-3.5 text-primary" />
                                <span>{pct < 80 ? 'Повторити' : 'Відкрити'}</span>
                              </button>
                            </td>
                          )}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Expandable full review of all 24 questions */}
          <div className="pt-2 border-t border-border/70">
            <button
              type="button"
              onClick={() => setShowFullExamReview((v) => !v)}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-muted/70 px-4 py-2 text-xs sm:text-sm font-semibold text-foreground hover:border-primary transition-colors"
            >
              {showFullExamReview ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              <span>
                {showFullExamReview
                  ? `Сховати детальний розбір (${total} завдань)`
                  : `Показати детальний розбір усіх ${total} завдань`}
              </span>
            </button>
          </div>
        </section>

        {showFullExamReview && (
          <div className="space-y-3">
            {resolvedQuestions.map((r, idx) => {
              const q = r.question;
              const d = drafts[q.id] ?? emptyDraft();
              return (
                <article
                  key={q.id}
                  className={`rounded-2xl border p-4 sm:p-5 space-y-3 ${
                    d.isCorrect
                      ? 'border-emerald-300/70 bg-emerald-50/40 dark:border-emerald-800/80 dark:bg-emerald-950/20'
                      : 'border-rose-300/70 bg-rose-50/40 dark:border-rose-800/80 dark:bg-rose-950/20'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-bold">
                      {d.isCorrect ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <XCircle className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                      )}
                      <span className="text-foreground">Завдання {idx + 1}</span>
                      <span className="text-muted-foreground font-medium">
                        ({d.isCorrect ? 'Правильно' : 'Помилка'})
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onJumpToTheory(q.theoryModuleId, q.theoryAnchorId)}
                      className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface px-2.5 py-1 text-xs font-semibold text-foreground hover:border-primary"
                    >
                      <BookOpen className="h-3.5 w-3.5 text-primary" />
                      <span>{q.theoryLinkLabel}</span>
                    </button>
                  </div>

                  <div className="text-sm text-foreground leading-relaxed">
                    <MathText text={q.prompt} />
                  </div>

                  {q.type === 'numeric' && !d.isCorrect && (
                    <div className="text-xs font-semibold text-foreground space-y-1">
                      <div>
                        Ваша відповідь:{' '}
                        <span className="font-mono text-rose-700 dark:text-rose-300">
                          {d.numericValue.trim() || '— (пропущено)'}
                        </span>{' '}
                        · Правильна:{' '}
                        <span className="font-mono text-primary">
                          {Number.isInteger(q.expected) ? q.expected : Number(q.expected.toFixed(4))}
                        </span>
                      </div>
                      {q.checkpoint && d.checkpointStatus === 'correct' && (
                        <div className="text-amber-700 dark:text-amber-300">
                          Метод і проміжний крок правильні! Перевір лише арифметику.
                        </div>
                      )}
                      {q.checkpoint && d.checkpointStatus === 'wrong' && (
                        <div className="text-rose-700 dark:text-rose-300">
                          Помилка у формулі або методі розв&apos;язання — перевір проміжний крок.
                        </div>
                      )}
                    </div>
                  )}

                  {q.type === 'find-error' && (
                    <div className="rounded-lg border border-border bg-surface p-2.5 text-xs text-foreground">
                      <MathText text={q.correction} />
                    </div>
                  )}

                  <p className="text-xs text-foreground/85 leading-relaxed">
                    <MathText text={q.explanation} />
                  </p>
                </article>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Header & Mode controls */}
      <section className="rounded-2xl border border-border bg-surface p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            {capsuleMode && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-2.5 py-0.5 text-[11px] font-bold text-primary">
                <Sparkles className="h-3 w-3" />
                Капсула повторення · Розминка на 3 хв
              </span>
            )}
            {isExamRunning && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 dark:bg-amber-950/60 px-2.5 py-0.5 text-[11px] font-bold text-amber-800 dark:text-amber-300">
                <ShieldCheck className="h-3 w-3" />
                Іспит триває · Без миттєвих підказок
              </span>
            )}
            <h2 className="text-lg font-bold text-foreground text-balance">{title}</h2>
            <p className="text-xs text-muted-foreground text-pretty">{subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isExamRunning ? (
              <>
                <div className="rounded-xl bg-surface-muted px-3 py-1.5 text-xs font-semibold text-foreground">
                  Збережено: <span className="text-primary">{examSavedCount} / {resolvedQuestions.length}</span>
                </div>
                {secondsLeft !== null && (
                  <div
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-mono font-bold ${
                      secondsLeft <= 60
                        ? 'border-rose-400 bg-rose-50 text-rose-700 dark:border-rose-700 dark:bg-rose-950/50 dark:text-rose-300'
                        : secondsLeft <= 300
                        ? 'border-amber-400 bg-amber-50 text-amber-800 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-300'
                        : 'border-border bg-surface-muted text-foreground'
                    }`}
                  >
                    <Clock className="h-3.5 w-3.5" />
                    <span>{formatClock(secondsLeft)}</span>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => {
                    if (examSavedCount < resolvedQuestions.length) {
                      setConfirmFinishEarly(true);
                    } else {
                      finishExam(false);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-3.5 py-1.5 text-xs font-bold text-primary-foreground hover:bg-primary-hover transition-colors"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Завершити іспит</span>
                </button>
              </>
            ) : (
              <>
                {!capsuleMode && (
                  <div className="rounded-xl bg-surface-muted px-3 py-1.5 text-xs font-semibold text-foreground">
                    Найкращий результат: <span className="text-primary">{bestPct}%</span>
                  </div>
                )}

                {!capsuleMode && wrongIds.length > 0 && (
                  <button
                    type="button"
                    onClick={() => startFreshAttempt(!mistakeMode)}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      mistakeMode
                        ? 'border-rose-500 bg-rose-600 text-white'
                        : 'border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-300 hover:bg-rose-100'
                    }`}
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span>
                      {mistakeMode
                        ? examMode
                          ? 'До симуляції іспиту'
                          : 'Повернутися до всіх питань'
                        : `Робота над помилками (${wrongIds.length})`}
                    </span>
                  </button>
                )}

                {!capsuleMode && (
                  <button
                    type="button"
                    onClick={() => startFreshAttempt(mistakeMode)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface-muted px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Нова спроба</span>
                  </button>
                )}
              </>
            )}
          </div>
        </div>

        {/* Inline confirmation if finishing exam with unanswered questions */}
        {isExamRunning && confirmFinishEarly && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-300 bg-amber-50/80 dark:border-amber-700 dark:bg-amber-950/40 px-4 py-3 text-xs">
            <span className="font-semibold text-amber-900 dark:text-amber-200">
              Без відповіді залишилося {resolvedQuestions.length - examSavedCount} завдань — вони будуть зараховані як помилкові. Завершити іспит зараз?
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => finishExam(false)}
                className="rounded-lg bg-primary px-3 py-1.5 font-semibold text-primary-foreground hover:bg-primary-hover"
              >
                Так, перевірити іспит
              </button>
              <button
                type="button"
                onClick={() => setConfirmFinishEarly(false)}
                className="rounded-lg border border-border bg-surface px-3 py-1.5 font-semibold text-foreground"
              >
                Продовжити
              </button>
            </div>
          </div>
        )}

        {/* Question selector pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {resolvedQuestions.map((r, idx) => {
            const q = r.question;
            const d = drafts[q.id];
            const isCurrent = !showSummary && idx === safeIndex;
            let pillClass =
              'border-border bg-surface-muted/60 text-muted-foreground hover:text-foreground';
            if (isExamRunning) {
              if (d && isDraftAnswered(q, d)) {
                pillClass = 'border-primary/60 bg-primary-soft text-primary';
              }
            } else if (d?.checked && d.isCorrect) {
              pillClass =
                'border-emerald-400 bg-emerald-100 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-200';
            } else if (d?.checked && !d.isCorrect) {
              pillClass =
                'border-rose-400 bg-rose-100 text-rose-900 dark:border-rose-700 dark:bg-rose-950/60 dark:text-rose-200';
            }
            if (isCurrent) {
              pillClass += ' ring-2 ring-primary ring-offset-1 ring-offset-surface';
            }

            return (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  setShowSummary(false);
                  setActiveIndex(idx);
                }}
                className={`h-8 min-w-8 rounded-lg border px-2 text-xs font-bold transition-all ${pillClass}`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </section>

      {/* Summary card (non-exam modes) */}
      {!isExamRunning && showSummary ? (
        <section className="rounded-2xl border border-border bg-surface p-6 text-center space-y-5">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-soft text-primary">
            <Award className="h-8 w-8" />
          </div>
          <div className="space-y-1">
            <h3 className="text-xl font-bold text-foreground">
              {capsuleMode ? 'Розминку завершено: ' : 'Результат спроби: '}
              {sessionCorrectCount} з {resolvedQuestions.length} (
              {Math.round((sessionCorrectCount / Math.max(1, resolvedQuestions.length)) * 100)}%)
            </h3>
            <p className="text-sm text-muted-foreground max-w-lg mx-auto">
              {capsuleMode
                ? sessionCorrectCount === resolvedQuestions.length
                  ? 'Усі задачі капсули впевнено підтверджено вдруге та остаточно списано!'
                  : 'Правильно розв’язані задачі списано з капсули, а решта повернулися на доопрацювання.'
                : mistakeMode
                ? 'Виправлені задачі зникли зі списку помилок і перейшли до «Капсули повторення» для контрольної розминки.'
                : sessionCorrectCount === resolvedQuestions.length
                ? 'Бездоганно! Тему засвоєно на 100%.'
                : 'Перегляньте пояснення до помилок або запустіть режим «Робота над помилками», щоб довести результат до 100%.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {capsuleMode && onBackToDashboard ? (
              <button
                type="button"
                onClick={onBackToDashboard}
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary-hover transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>На головну панель</span>
              </button>
            ) : (
              <>
                {wrongIds.length > 0 && (
                  <button
                    type="button"
                    onClick={() => startFreshAttempt(true)}
                    className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-rose-500 transition-colors"
                  >
                    <RefreshCw className="h-4 w-4" />
                    <span>Робота над помилками ({wrongIds.length})</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => startFreshAttempt(false)}
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary-hover transition-colors"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>{examMode ? 'До симуляції іспиту' : 'Пройти повний тест ще раз'}</span>
                </button>
              </>
            )}
          </div>
        </section>
      ) : (
        currentQ &&
        currentResolved && (
          <section className="rounded-2xl border border-border bg-surface p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-lg bg-primary-soft px-2.5 py-1 text-xs font-bold text-primary">
                  Завдання {safeIndex + 1} з {resolvedQuestions.length}
                </span>
                <span className="text-xs font-medium text-muted-foreground">
                  {currentQ.type === 'choice'
                    ? 'Вибір відповіді'
                    : currentQ.type === 'numeric'
                    ? 'Числова відповідь'
                    : currentQ.type === 'matching'
                    ? 'Встановлення відповідності'
                    : 'Знайди помилку'}
                </span>
                {currentResolved.isClone && (
                  <span className="rounded-full bg-indigo-100 dark:bg-indigo-950/60 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700 dark:text-indigo-300">
                    Новий варіант #{currentResolved.variantIndex}
                  </span>
                )}
              </div>
              {mistakeMode && (
                <span className="rounded-full bg-rose-100 dark:bg-rose-950/60 px-2.5 py-0.5 text-[11px] font-semibold text-rose-700 dark:text-rose-300">
                  Режим роботи над помилками
                </span>
              )}
              {capsuleMode && (
                <span className="rounded-full bg-primary-soft px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                  Повторне закріплення
                </span>
              )}
            </div>

            <div className="text-sm sm:text-base font-medium text-foreground leading-relaxed text-pretty">
              <MathText text={currentQ.prompt} />
            </div>

            {currentQ.visual && (
              <div className="max-w-xl">
                <VisualRenderer visual={currentQ.visual} step={99} height={270} dark={dark} />
              </div>
            )}

            {/* TYPE 1: CHOICE */}
            {currentQ.type === 'choice' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {currentQ.options.map((opt) => {
                  const selected = currentDraft.choiceId === opt.id;
                  const isCorrectOpt = opt.id === currentQ.correctId;
                  let cls =
                    'border-border bg-surface-muted/40 hover:border-primary/60 text-foreground';
                  if (!isExamRunning && currentDraft.checked && isCorrectOpt) {
                    cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-foreground';
                  } else if (!isExamRunning && currentDraft.checked && selected && !isCorrectOpt) {
                    cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-foreground';
                  } else if (selected) {
                    cls = 'border-primary bg-primary-soft text-foreground';
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={!isExamRunning && currentDraft.checked}
                      onClick={() => updateDraft(currentQ.id, { choiceId: opt.id })}
                      className={`rounded-xl border p-3.5 text-left text-sm transition-colors ${cls}`}
                    >
                      <MathText text={opt.text} />
                    </button>
                  );
                })}
              </div>
            )}

            {/* TYPE 2: NUMERIC (with optional Checkpoint for Method vs Arithmetic diagnosis) */}
            {currentQ.type === 'numeric' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!isExamRunning && canCheck) evaluateSingleQuestion(currentResolved);
                }}
                className="space-y-3"
              >
                {currentQ.checkpoint && (
                  <div className="rounded-xl border border-border/80 bg-surface-muted/40 p-3.5 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-foreground">
                        Проміжний крок (для діагностики методу):{' '}
                        <MathText text={currentQ.checkpoint.label} />
                      </span>
                      <span className="text-[11px] text-muted-foreground">необов&apos;язково</span>
                    </div>
                    <input
                      type="text"
                      disabled={!isExamRunning && currentDraft.checked}
                      value={currentDraft.checkpointValue}
                      onChange={(e) => updateDraft(currentQ.id, { checkpointValue: e.target.value })}
                      placeholder={currentQ.checkpoint.placeholder ?? 'Напр. (2; -1; 3) або 3/5'}
                      className="w-full sm:w-72 rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    {currentQ.checkpoint.allowCollinear && (
                      <p className="text-[11px] text-muted-foreground">
                        Допускається будь-який ненульовий колінеарний вектор, дроби (напр. 1/2) та коми (0,5).
                      </p>
                    )}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 rounded-xl bg-surface-muted/60 p-4">
                  <span className="text-sm font-semibold text-foreground">
                    <MathText text={currentQ.inputLabel} />
                  </span>
                  <input
                    type="text"
                    disabled={!isExamRunning && currentDraft.checked}
                    value={currentDraft.numericValue}
                    onChange={(e) => updateDraft(currentQ.id, { numericValue: e.target.value })}
                    placeholder={currentQ.placeholder ?? 'Введіть число'}
                    className="w-48 rounded-lg border border-border bg-surface px-3 py-2 font-mono text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                {currentQ.formatHint && !isExamRunning && (
                  <p className="text-xs text-muted-foreground">{currentQ.formatHint}</p>
                )}
              </form>
            )}

            {/* TYPE 3: MATCHING */}
            {currentQ.type === 'matching' && (
              <div className="space-y-2.5">
                {currentQ.leftItems.map((left) => {
                  const chosenRight = currentDraft.pairs[left.id] ?? '';
                  const isPairRight =
                    !isExamRunning && currentDraft.checked && chosenRight === currentQ.correctPairs[left.id];
                  const isPairWrong =
                    !isExamRunning && currentDraft.checked && chosenRight !== currentQ.correctPairs[left.id];
                  return (
                    <div
                      key={left.id}
                      className={`flex flex-col md:flex-row md:items-center justify-between gap-3 rounded-xl border p-3.5 ${
                        isPairRight
                          ? 'border-emerald-400 bg-emerald-50/60 dark:border-emerald-700 dark:bg-emerald-950/30'
                          : isPairWrong
                          ? 'border-rose-400 bg-rose-50/60 dark:border-rose-700 dark:bg-rose-950/30'
                          : 'border-border bg-surface-muted/40'
                      }`}
                    >
                      <div className="text-sm font-medium text-foreground">
                        <MathText text={left.text} />
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {currentQ.rightItems.map((right, rIdx) => {
                          const letter = ['А', 'Б', 'В', 'Г'][rIdx] ?? right.id;
                          const isSelected = chosenRight === right.id;
                          return (
                            <button
                              key={`${left.id}-${right.id}`}
                              type="button"
                              disabled={!isExamRunning && currentDraft.checked}
                              onClick={() =>
                                updateDraft(currentQ.id, {
                                  pairs: { ...currentDraft.pairs, [left.id]: right.id },
                                })
                              }
                              className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                                isSelected
                                  ? 'border-primary bg-primary text-primary-foreground'
                                  : 'border-border bg-surface text-foreground hover:border-primary/60'
                              }`}
                            >
                              <span className="font-bold mr-1">{letter}.</span>
                              <MathText text={right.text} />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* TYPE 4: FIND THE ERROR */}
            {currentQ.type === 'find-error' && (
              <div className="space-y-3">
                <div className="rounded-xl border border-border bg-surface-muted/60 p-3.5 text-sm text-foreground">
                  <span className="font-semibold mr-1.5">Умова задачі:</span>
                  <MathText text={currentQ.problemText} />
                </div>

                <div className="space-y-2">
                  {currentQ.solutionSteps.map((st) => {
                    const selected = currentDraft.errorStepId === st.id;
                    const isActualError = st.id === currentQ.errorStepId;
                    let cls =
                      'border-border bg-surface hover:border-primary/60 text-foreground';
                    if (!isExamRunning && currentDraft.checked && isActualError) {
                      cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-foreground';
                    } else if (!isExamRunning && currentDraft.checked && selected && !isActualError) {
                      cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-foreground';
                    } else if (selected) {
                      cls = 'border-primary bg-primary-soft text-foreground';
                    }

                    return (
                      <button
                        key={st.id}
                        type="button"
                        disabled={!isExamRunning && currentDraft.checked}
                        onClick={() => updateDraft(currentQ.id, { errorStepId: st.id })}
                        className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left text-sm transition-colors ${cls}`}
                      >
                        <span className="rounded-md bg-surface-muted px-2 py-0.5 text-xs font-bold text-primary shrink-0">
                          {st.stepNum}
                        </span>
                        <span className="text-pretty">
                          <MathText text={st.text} />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Exam Running navigation bar (deferred checking) */}
            {isExamRunning ? (
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border/70">
                <button
                  type="button"
                  disabled={safeIndex === 0}
                  onClick={() => setActiveIndex(Math.max(0, safeIndex - 1))}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface-muted px-4 py-2 text-xs sm:text-sm font-semibold text-foreground disabled:opacity-40 hover:border-primary transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Попереднє</span>
                </button>

                {safeIndex < resolvedQuestions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setActiveIndex(safeIndex + 1)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-5 py-2 text-xs sm:text-sm font-semibold text-primary-foreground hover:bg-primary-hover transition-colors"
                  >
                    <span>Наступне завдання</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      if (examSavedCount < resolvedQuestions.length) {
                        setConfirmFinishEarly(true);
                      } else {
                        finishExam(false);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2 text-xs sm:text-sm font-bold text-white hover:bg-emerald-500 transition-colors"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Завершити і перевірити іспит</span>
                  </button>
                )}
              </div>
            ) : !currentDraft.checked ? (
              /* Regular Submit bar */
              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  disabled={!canCheck}
                  onClick={() => evaluateSingleQuestion(currentResolved)}
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary-hover disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Перевірити відповідь</span>
                </button>
              </div>
            ) : (
              /* Instant Educational Feedback */
              <div
                className={`rounded-2xl border p-4 sm:p-5 space-y-3 ${
                  currentDraft.isCorrect
                    ? 'border-emerald-400/70 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/30'
                    : 'border-rose-400/70 bg-rose-50/70 dark:border-rose-800 dark:bg-rose-950/30'
                }`}
              >
                <div className="flex items-center gap-2 text-sm font-bold">
                  {currentDraft.isCorrect ? (
                    <>
                      <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                      <span className="text-emerald-800 dark:text-emerald-200">
                        {capsuleMode
                          ? 'Підтверджено! Задачу остаточно списано з капсули повторення.'
                          : mistakeMode
                          ? 'Помилку виправлено! Задачу додано до капсули повторення.'
                          : 'Правильно! Чудова робота.'}
                      </span>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-5 w-5 text-rose-600 dark:text-rose-400" />
                      <span className="text-rose-800 dark:text-rose-200">
                        Не зовсім точно — розберемо правильне міркування:
                      </span>
                    </>
                  )}
                </div>

                {/* Method vs Arithmetic diagnostic callout */}
                {currentQ.type === 'numeric' && currentQ.checkpoint && !currentDraft.isCorrect && (
                  <>
                    {currentDraft.checkpointStatus === 'correct' && (
                      <div className="flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 dark:border-amber-700 dark:bg-amber-950/50 p-3 text-xs text-amber-900 dark:text-amber-200">
                        <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                        <span className="font-semibold">
                          Метод і проміжний крок правильні! Перевір лише арифметику.
                        </span>
                      </div>
                    )}
                    {currentDraft.checkpointStatus === 'wrong' && (
                      <div className="flex items-start gap-2 rounded-xl border border-rose-300 bg-surface p-3 text-xs text-rose-900 dark:border-rose-800 dark:text-rose-200">
                        <XCircle className="h-4 w-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                        <div className="space-y-1">
                          <div className="font-semibold">
                            Помилка у формулі або методі розв&apos;язання — перевір проміжний крок.
                          </div>
                          {currentQ.checkpoint.methodErrorHint && (
                            <div className="text-foreground/85">
                              <MathText text={currentQ.checkpoint.methodErrorHint} />
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </>
                )}

                {currentQ.type === 'find-error' && (
                  <div className="flex items-start gap-2 rounded-xl bg-surface p-3 text-xs text-foreground border border-border">
                    <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                    <div className="text-pretty">
                      <MathText text={currentQ.correction} />
                    </div>
                  </div>
                )}

                {currentQ.type === 'numeric' && !currentDraft.isCorrect && (
                  <div className="text-xs font-semibold text-foreground">
                    Правильна відповідь:{' '}
                    <span className="font-mono text-primary">
                      {Number.isInteger(currentQ.expected)
                        ? currentQ.expected
                        : Number(currentQ.expected.toFixed(4))}
                    </span>
                  </div>
                )}

                <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed text-pretty">
                  <MathText text={currentQ.explanation} />
                </p>

                <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-border/60">
                  <button
                    type="button"
                    onClick={() => onJumpToTheory(currentQ.theoryModuleId, currentQ.theoryAnchorId)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-foreground hover:border-primary transition-colors"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-primary" />
                    <span>Повернутися до формули: «{currentQ.theoryLinkLabel}»</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (safeIndex < resolvedQuestions.length - 1) {
                        setActiveIndex(safeIndex + 1);
                      } else if (sessionAnsweredCount >= resolvedQuestions.length) {
                        setShowSummary(true);
                      } else {
                        const firstUnanswered = resolvedQuestions.findIndex(
                          (r) => !drafts[r.question.id]?.checked
                        );
                        if (firstUnanswered !== -1) setActiveIndex(firstUnanswered);
                        else setShowSummary(true);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs sm:text-sm font-semibold text-primary-foreground hover:bg-primary-hover transition-colors"
                  >
                    <span>
                      {safeIndex < resolvedQuestions.length - 1
                        ? 'Наступне завдання'
                        : 'Показати підсумок'}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </section>
        )
      )}
    </div>
  );
}
