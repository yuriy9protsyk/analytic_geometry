import { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  HelpCircle,
  Lightbulb,
  ListChecks,
  Map as MapIcon,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import type { CourseModule, ExampleStep, InteractiveExample } from '../types/course';
import { isBlankMatch, isNumericMatch } from '../utils/mathEval';
import {
  MathFormula,
  MathText,
  SUB_COLOR_BADGE_CLASSES,
  SUB_COLOR_INPUT_CLASSES,
} from './MathText';
import { VisualRenderer } from './visuals/VisualRenderer';

interface ExamplesViewProps {
  module: CourseModule;
  completedExamples: Record<string, boolean>;
  assistedExamples: Record<string, boolean>;
  dark: boolean;
  onCompleteExample: (exampleId: string, assisted: boolean) => void;
  onGoToQuiz: () => void;
}

interface StepState {
  status: 'idle' | 'wrong' | 'solved' | 'revealed';
  selectedChoice: string;
  numericValue: string;
  blanks: Record<string, string>;
  showHint: boolean;
  showWhy: boolean;
  predictChoice: string;
  predictDone: boolean;
  predictCorrect: boolean;
}

function formatNumericAnswer(val: number): string {
  if (Number.isInteger(val)) return String(val);
  for (const den of [2, 3, 4, 5, 6, 8, 9, 10]) {
    const num = Math.round(val * den);
    if (Math.abs(num / den - val) < 1e-6) {
      return `${num}/${den}`;
    }
  }
  return String(Number(val.toFixed(4)));
}

function formatGivenLatex(symbolLatex: string, valueLatex: string): string {
  if (valueLatex.includes('\\text{')) {
    return `${symbolLatex}\\; (${valueLatex})`;
  }
  if (valueLatex.includes('=')) {
    return `${symbolLatex}:\\; ${valueLatex}`;
  }
  return `${symbolLatex} = ${valueLatex}`;
}

function makeInitialStepState(): StepState {
  return {
    status: 'idle',
    selectedChoice: '',
    numericValue: '',
    blanks: {},
    showHint: false,
    showWhy: true,
    predictChoice: '',
    predictDone: false,
    predictCorrect: false,
  };
}

function InteractiveExampleRunner({
  example,
  isCompleted,
  isAssisted,
  dark,
  hasNextExample,
  onComplete,
  onNextExample,
  onGoToQuiz,
}: {
  example: InteractiveExample;
  isCompleted: boolean;
  isAssisted: boolean;
  dark: boolean;
  hasNextExample: boolean;
  onComplete: (assisted: boolean) => void;
  onNextExample: () => void;
  onGoToQuiz: () => void;
}) {
  const hasStep0 = Boolean(example.step0Plan);
  const [step0Status, setStep0Status] = useState<'idle' | 'wrong' | 'solved' | 'revealed'>('idle');
  const [step0Choice, setStep0Choice] = useState('');
  const [step0ShowHint, setStep0ShowHint] = useState(false);
  const [step0Done, setStep0Done] = useState(!hasStep0);

  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [stepStates, setStepStates] = useState<Record<string, StepState>>(() => {
    const map: Record<string, StepState> = {};
    for (const st of example.steps) {
      map[st.id] = makeInitialStepState();
    }
    return map;
  });
  const [usedReveal, setUsedReveal] = useState(false);
  const [finished, setFinished] = useState(false);

  // Hint fading: basic shows colored givens/inputs; practical hides them until error or solution breakdown
  const isPractical = example.level === 'practical';

  const currentStep = example.steps[activeStepIdx] ?? example.steps[0];
  const currentState = stepStates[currentStep.id] ?? makeInitialStepState();
  const needsPredictVisual = Boolean(currentStep.predictVisual) && !currentState.predictDone;

  const currentVisualStep = useMemo(() => {
    if (finished) return 99;
    if (!step0Done) return 0;
    const prevVis =
      activeStepIdx === 0
        ? Math.max(0, currentStep.visualStep - 1)
        : example.steps[activeStepIdx - 1]?.visualStep ?? 0;

    // Hold back the visual element while «Передбач на сцені» is unanswered
    if (currentStep.predictVisual) {
      if (!currentState.predictDone) {
        return prevVis;
      }
      return currentStep.visualStep;
    }

    const st = stepStates[currentStep.id];
    if (st && (st.status === 'solved' || st.status === 'revealed')) {
      return currentStep.visualStep;
    }
    return prevVis;
  }, [activeStepIdx, currentState.predictDone, currentStep, example.steps, finished, step0Done, stepStates]);

  const updateStepState = (stepId: string, patch: Partial<StepState>) => {
    setStepStates((prev) => ({
      ...prev,
      [stepId]: { ...(prev[stepId] ?? makeInitialStepState()), ...patch },
    }));
  };

  const checkStep0 = () => {
    if (!example.step0Plan) return;
    const ok = step0Choice === example.step0Plan.correctId;
    setStep0Status(ok ? 'solved' : 'wrong');
  };

  const revealStep0 = () => {
    if (!example.step0Plan) return;
    setStep0Choice(example.step0Plan.correctId);
    setStep0Status('revealed');
    setUsedReveal(true);
  };

  const checkStep = (step: ExampleStep) => {
    const st = stepStates[step.id] ?? makeInitialStepState();
    let ok = false;

    if (step.interaction.type === 'choice') {
      ok = st.selectedChoice === step.interaction.correctId;
    } else if (step.interaction.type === 'numeric') {
      ok = isNumericMatch(st.numericValue, step.interaction.expected, step.interaction.tolerance ?? 0.02);
    } else {
      const blankSegs = step.interaction.segments.filter((seg) => seg.kind === 'blank');
      ok =
        blankSegs.length > 0 &&
        blankSegs.every((seg) => isBlankMatch(st.blanks[seg.blankId] ?? '', seg.expected));
    }

    updateStepState(step.id, { status: ok ? 'solved' : 'wrong', showWhy: true });
  };

  const revealStep = (step: ExampleStep) => {
    const nextBlanks: Record<string, string> = {};
    let nextChoice = '';
    let nextNumeric = '';
    if (step.interaction.type === 'choice') {
      nextChoice = step.interaction.correctId;
    } else if (step.interaction.type === 'numeric') {
      nextNumeric = formatNumericAnswer(step.interaction.expected);
    } else {
      for (const seg of step.interaction.segments) {
        if (seg.kind === 'blank') {
          nextBlanks[seg.blankId] = seg.expected[0] ?? '';
        }
      }
    }
    setUsedReveal(true);
    updateStepState(step.id, {
      status: 'revealed',
      selectedChoice: nextChoice,
      numericValue: nextNumeric,
      blanks: nextBlanks,
      showWhy: true,
    });
  };

  const handleCheckPredict = () => {
    if (!currentStep.predictVisual || !currentState.predictChoice) return;
    const ok = currentState.predictChoice === currentStep.predictVisual.correctId;
    updateStepState(currentStep.id, {
      predictDone: true,
      predictCorrect: ok,
    });
  };

  const handleAdvance = () => {
    if (activeStepIdx < example.steps.length - 1) {
      setActiveStepIdx((i) => i + 1);
    } else {
      setFinished(true);
      onComplete(usedReveal);
    }
  };

  const handleRestart = () => {
    const fresh: Record<string, StepState> = {};
    for (const st of example.steps) {
      fresh[st.id] = makeInitialStepState();
    }
    setStepStates(fresh);
    setActiveStepIdx(0);
    setStep0Status('idle');
    setStep0Choice('');
    setStep0ShowHint(false);
    setStep0Done(!hasStep0);
    setUsedReveal(false);
    setFinished(false);
  };

  const isStepCleared = currentState.status === 'solved' || currentState.status === 'revealed';
  const isCleanCompleted = isCompleted && !isAssisted;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
      {/* Left 7 cols: Problem + Givens + Interactive Step-by-Step Solver */}
      <div className="xl:col-span-7 space-y-4">
        {/* Problem Header Card */}
        <section className="rounded-2xl border border-border bg-surface p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  example.level === 'basic'
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                }`}
              >
                {example.level === 'basic' ? 'Приклад 1 · Базовий' : 'Приклад 2 · Практичний'}
              </span>
              <span className="text-xs font-medium text-muted-foreground">
                Підтема {example.subtopicId}: {example.subtopicTitle}
              </span>
              {isCleanCompleted && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                  <CheckCircle2 className="h-3 w-3" />
                  Чисто
                </span>
              )}
              {isAssisted && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 dark:bg-amber-950/60 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 dark:text-amber-300">
                  <AlertCircle className="h-3 w-3" />
                  З підказкою (0% до готовності)
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={handleRestart}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                isAssisted
                  ? 'border-amber-400 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-200 hover:bg-amber-100'
                  : 'border-border bg-surface-muted text-muted-foreground hover:text-foreground'
              }`}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{isAssisted ? 'Перепройти чисто' : 'Спочатку'}</span>
            </button>
          </div>

          <div className="space-y-2">
            <h3 className="text-base sm:text-lg font-bold text-foreground text-balance">{example.title}</h3>
            <p className="text-sm leading-relaxed text-foreground/95 text-pretty">
              <MathText text={example.statement} />
            </p>
          </div>

          {/* Givens: colored on basic, neutral on practical (hint fading) */}
          {example.givens.length > 0 && (
            <div className="space-y-1.5 pt-1">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                {isPractical
                  ? 'Дано (практичний рівень — без кольорових підказок)'
                  : 'Дано (кольорове кодування підстановки)'}
              </div>
              <div className="flex flex-wrap gap-2">
                {example.givens.map((g) => (
                  <div
                    key={g.id}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium ${
                      isPractical
                        ? 'border-border bg-surface-muted/70 text-foreground'
                        : SUB_COLOR_BADGE_CLASSES[g.color]
                    }`}
                  >
                    <MathFormula latex={formatGivenLatex(g.symbolLatex, g.valueLatex)} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step progress strip */}
          <div className="pt-2 border-t border-border/70 flex items-center gap-2">
            <span className="text-xs font-semibold text-muted-foreground shrink-0">
              {finished
                ? `Усі ${example.steps.length} кроки виконано`
                : !step0Done
                ? `Крок 0 (План) · далі ${example.steps.length} кроків`
                : `Крок ${activeStepIdx + 1} з ${example.steps.length}`}
            </span>
            <div className="flex flex-1 items-center gap-1.5">
              {hasStep0 && (
                <button
                  type="button"
                  onClick={() => {
                    setFinished(false);
                    setStep0Done(false);
                  }}
                  aria-label="Перейти до Кроку 0 (плану)"
                  className={`h-2.5 flex-1 rounded-full transition-colors ${
                    step0Done ? 'bg-emerald-500 cursor-pointer' : 'bg-primary cursor-pointer'
                  }`}
                />
              )}
              {example.steps.map((st, idx) => {
                const stState = stepStates[st.id];
                const done = stState?.status === 'solved' || stState?.status === 'revealed';
                const active = step0Done && !finished && idx === activeStepIdx;
                return (
                  <button
                    key={st.id}
                    type="button"
                    disabled={!step0Done || (!done && idx > activeStepIdx)}
                    onClick={() => {
                      setFinished(false);
                      setActiveStepIdx(idx);
                    }}
                    aria-label={`Перейти до кроку ${idx + 1}`}
                    className={`h-2.5 flex-1 rounded-full transition-colors ${
                      done
                        ? 'bg-emerald-500 cursor-pointer'
                        : active
                        ? 'bg-primary cursor-pointer'
                        : 'bg-surface-muted cursor-not-allowed'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </section>

        {/* Optional Step 0: Strategic Plan before calculations */}
        {example.step0Plan && !step0Done && (
          <section className="rounded-2xl border-2 border-primary/40 bg-surface p-5 space-y-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-primary">
                <MapIcon className="h-3.5 w-3.5" />
                <span>Крок 0 · Оберіть план розв&apos;язання до початку обчислень</span>
              </div>
              <p className="text-sm text-foreground leading-relaxed text-pretty">
                <MathText text={example.step0Plan.prompt} />
              </p>
            </div>

            <div className="space-y-2">
              {example.step0Plan.options.map((opt) => {
                const selected = step0Choice === opt.id;
                const isCorrectOpt = opt.id === example.step0Plan!.correctId;
                const cleared = step0Status === 'solved' || step0Status === 'revealed';
                let style =
                  'border-border bg-surface-muted/40 hover:border-primary/60 text-foreground';
                if (cleared && isCorrectOpt) {
                  style = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-foreground';
                } else if (selected && step0Status === 'wrong') {
                  style = 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-foreground';
                } else if (selected) {
                  style = 'border-primary bg-primary-soft text-foreground';
                }
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={cleared}
                    onClick={() => {
                      setStep0Choice(opt.id);
                      setStep0Status('idle');
                    }}
                    className={`w-full rounded-xl border p-3.5 text-left text-sm transition-colors ${style}`}
                  >
                    <MathText text={opt.text} />
                  </button>
                );
              })}
            </div>

            {step0Status !== 'solved' && step0Status !== 'revealed' && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  disabled={!step0Choice}
                  onClick={checkStep0}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary-hover disabled:opacity-45 transition-colors"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Перевірити план</span>
                </button>
                {example.step0Plan.hint && (
                  <button
                    type="button"
                    onClick={() => setStep0ShowHint((v) => !v)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface-muted px-3.5 py-2 text-xs font-semibold text-foreground hover:border-amber-400 transition-colors"
                  >
                    <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
                    <span>{step0ShowHint ? 'Сховати підказку' : 'Підказка'}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={revealStep0}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-3.5 py-2 text-xs font-medium text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>Показати план</span>
                </button>
              </div>
            )}

            {step0Status === 'wrong' && (
              <div className="flex items-start gap-2.5 rounded-xl border border-rose-300 dark:border-rose-800 bg-rose-50/80 dark:bg-rose-950/40 p-3.5 text-xs text-rose-900 dark:text-rose-200">
                <XCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-600 dark:text-rose-400" />
                <span>Цей порядок дій не оптимальний. Подумайте, що потрібно знайти першим.</span>
              </div>
            )}

            {step0ShowHint && example.step0Plan.hint && step0Status !== 'solved' && step0Status !== 'revealed' && (
              <div className="flex items-start gap-2.5 rounded-xl border border-amber-300/80 dark:border-amber-700/70 bg-amber-50/80 dark:bg-amber-950/30 p-3.5 text-xs text-foreground leading-relaxed">
                <Lightbulb className="h-4 w-4 shrink-0 mt-0.5 text-amber-500" />
                <MathText text={example.step0Plan.hint} />
              </div>
            )}

            {(step0Status === 'solved' || step0Status === 'revealed') && (
              <div className="space-y-3 pt-2 border-t border-border">
                <div className="rounded-xl border border-emerald-300/70 dark:border-emerald-800 bg-emerald-50/60 dark:bg-emerald-950/30 p-3.5 text-xs text-foreground leading-relaxed">
                  <div className="font-bold text-emerald-700 dark:text-emerald-300 mb-1">
                    {step0Status === 'solved' ? 'План обрано правильно!' : 'План розкрито:'}
                  </div>
                  <MathText text={example.step0Plan.explanation} />
                </div>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setStep0Done(true)}
                    className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary-hover transition-colors"
                  >
                    <span>Перейти до Кроку 1</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </section>
        )}

        {/* Completed previous steps summary */}
        {step0Done &&
          example.steps.slice(0, finished ? example.steps.length : activeStepIdx).map((doneStep) => (
            <div
              key={`done-${doneStep.id}`}
              className="rounded-xl border border-emerald-300/60 dark:border-emerald-800/70 bg-surface p-4 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>
                    <MathText text={doneStep.microGoal} />
                  </span>
                </div>
              </div>
              <div className="rounded-lg bg-surface-muted/70 px-3 py-2">
                <MathFormula latex={doneStep.resultFormula} display />
              </div>
            </div>
          ))}

        {/* Active interactive step card */}
        {step0Done && !finished && (
          <section className="rounded-2xl border-2 border-primary/40 bg-surface p-5 space-y-4">
            {/* Optional «Передбач на сцені» micro-question before revealing the 2D/3D visual element */}
            {currentStep.predictVisual && (
              <div
                className={`rounded-xl border p-3.5 space-y-2.5 ${
                  currentState.predictDone
                    ? currentState.predictCorrect
                      ? 'border-emerald-300/80 bg-emerald-50/50 dark:border-emerald-800 dark:bg-emerald-950/25'
                      : 'border-amber-300/80 bg-amber-50/50 dark:border-amber-800 dark:bg-amber-950/25'
                    : 'border-indigo-300/80 bg-primary-soft/50 dark:border-indigo-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs font-bold text-primary">
                  <span className="inline-flex items-center gap-1.5">
                    <Eye className="h-3.5 w-3.5" />
                    <span>Передбач на сцені (до появи на графіку)</span>
                  </span>
                  {currentState.predictDone && (
                    <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                      Елемент показано на сцені →
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-foreground leading-relaxed">
                  <MathText text={currentStep.predictVisual.prompt} />
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {currentStep.predictVisual.options.map((opt) => {
                    const sel = currentState.predictChoice === opt.id;
                    const isRight = opt.id === currentStep.predictVisual!.correctId;
                    let cls = 'border-border bg-surface hover:border-primary/60 text-foreground';
                    if (currentState.predictDone && isRight) {
                      cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-foreground';
                    } else if (currentState.predictDone && sel && !isRight) {
                      cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-foreground';
                    } else if (sel) {
                      cls = 'border-primary bg-primary-soft text-foreground';
                    }
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={currentState.predictDone}
                        onClick={() => updateStepState(currentStep.id, { predictChoice: opt.id })}
                        className={`rounded-lg border px-3 py-2 text-left text-xs transition-colors ${cls}`}
                      >
                        <MathText text={opt.text} />
                      </button>
                    );
                  })}
                </div>
                {!currentState.predictDone ? (
                  <button
                    type="button"
                    disabled={!currentState.predictChoice}
                    onClick={handleCheckPredict}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-primary-hover disabled:opacity-45 transition-colors"
                  >
                    <span>Підтвердити й показати на графіку</span>
                  </button>
                ) : (
                  currentStep.predictVisual.explanation && (
                    <p className="text-xs text-muted-foreground leading-relaxed pt-1 border-t border-border/60">
                      <MathText text={currentStep.predictVisual.explanation} />
                    </p>
                  )
                )}
              </div>
            )}

            {/* Main calculation prompt (unlocked once predictVisual is answered, or immediately if none) */}
            {!needsPredictVisual && (
              <>
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-primary">
                    <Sparkles className="h-3.5 w-3.5" />
                    <MathText text={currentStep.microGoal} />
                  </div>
                  <p className="text-sm text-foreground leading-relaxed text-pretty">
                    <MathText text={currentStep.prompt} />
                  </p>
                </div>

                {/* Interactive input by type */}
                {currentStep.interaction.type === 'choice' && (() => {
                  const choiceInteraction = currentStep.interaction;
                  return (
                    <div className="space-y-2">
                      {choiceInteraction.options.map((opt) => {
                        const selected = currentState.selectedChoice === opt.id;
                        const isCorrectOpt = opt.id === choiceInteraction.correctId;
                        let style =
                          'border-border bg-surface-muted/40 hover:border-primary/60 text-foreground';
                        if (isStepCleared && isCorrectOpt) {
                          style =
                            'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-foreground';
                        } else if (selected && currentState.status === 'wrong') {
                          style = 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-foreground';
                        } else if (selected) {
                          style = 'border-primary bg-primary-soft text-foreground';
                        }

                        return (
                          <button
                            key={opt.id}
                            type="button"
                            disabled={isStepCleared}
                            onClick={() =>
                              updateStepState(currentStep.id, {
                                selectedChoice: opt.id,
                                status: 'idle',
                              })
                            }
                            className={`w-full rounded-xl border p-3.5 text-left text-sm transition-colors ${style}`}
                          >
                            <MathText text={opt.text} />
                          </button>
                        );
                      })}
                    </div>
                  );
                })()}

                {currentStep.interaction.type === 'numeric' && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!isStepCleared) checkStep(currentStep);
                    }}
                    className="flex flex-wrap items-center gap-3 rounded-xl bg-surface-muted/60 p-3.5"
                  >
                    <span className="text-sm font-semibold text-foreground">
                      <MathText text={currentStep.interaction.label} />
                    </span>
                    <input
                      type="text"
                      disabled={isStepCleared}
                      value={currentState.numericValue}
                      onChange={(e) =>
                        updateStepState(currentStep.id, {
                          numericValue: e.target.value,
                          status: 'idle',
                        })
                      }
                      placeholder={currentStep.interaction.placeholder ?? 'Введіть число'}
                      className="w-40 rounded-lg border border-border bg-surface px-3 py-2 text-sm font-mono text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    {currentStep.interaction.suffix && (
                      <span className="text-sm font-semibold text-muted-foreground">
                        {currentStep.interaction.suffix}
                      </span>
                    )}
                  </form>
                )}

                {currentStep.interaction.type === 'fill' && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!isStepCleared) checkStep(currentStep);
                    }}
                    className="flex flex-wrap items-center gap-1.5 rounded-xl bg-surface-muted/70 p-4 text-sm leading-loose"
                  >
                    {currentStep.interaction.segments.map((seg) => {
                      if (seg.kind === 'math') {
                        return <MathFormula key={seg.id} latex={seg.latex} />;
                      }
                      const widthCls =
                        seg.width === 'lg' ? 'w-24' : seg.width === 'md' ? 'w-16' : 'w-14';
                      // Hint fading: neutral borders on practical level; colored borders on basic
                      const colorCls =
                        !isPractical && seg.color
                          ? SUB_COLOR_INPUT_CLASSES[seg.color]
                          : 'border-border bg-surface focus:ring-primary';
                      return (
                        <input
                          key={seg.id}
                          type="text"
                          disabled={isStepCleared}
                          value={currentState.blanks[seg.blankId] ?? ''}
                          onChange={(e) =>
                            updateStepState(currentStep.id, {
                              blanks: { ...currentState.blanks, [seg.blankId]: e.target.value },
                              status: 'idle',
                            })
                          }
                          placeholder={seg.placeholder}
                          aria-label={`Поле ${seg.placeholder}`}
                          className={`${widthCls} rounded-lg border-2 px-2 py-1 text-center font-mono text-sm font-semibold text-foreground focus:outline-none focus:ring-2 ${colorCls}`}
                        />
                      );
                    })}
                  </form>
                )}

                {/* Action buttons */}
                {!isStepCleared && (
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => checkStep(currentStep)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary-hover transition-colors"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      <span>Перевірити</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        updateStepState(currentStep.id, { showHint: !currentState.showHint })
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface-muted px-3.5 py-2 text-xs font-semibold text-foreground hover:border-amber-400 transition-colors"
                    >
                      <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
                      <span>{currentState.showHint ? 'Сховати підказку' : 'Підказка'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => revealStep(currentStep)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-3.5 py-2 text-xs font-medium text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>Показати цей крок</span>
                    </button>
                  </div>
                )}

                {/* Wrong attempt feedback (on practical level, reveal color-coded givens scaffolding here) */}
                {currentState.status === 'wrong' && (
                  <div className="rounded-xl border border-rose-300 dark:border-rose-800 bg-rose-50/80 dark:bg-rose-950/40 p-3.5 text-xs text-rose-900 dark:text-rose-200 space-y-2.5">
                    <div className="flex items-start gap-2.5">
                      <XCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-600 dark:text-rose-400" />
                      <span>
                        Ще не зовсім точно. Перевірте знаки й числа, скористайтеся кнопкою «Підказка» або «Показати цей крок».
                      </span>
                    </div>
                    {isPractical && example.givens.length > 0 && (
                      <div className="pt-2 border-t border-rose-200/70 dark:border-rose-800/70 space-y-1.5">
                        <div className="text-[11px] font-semibold text-rose-800 dark:text-rose-300">
                          Кольорова підказка параметрів з умови:
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {example.givens.map((g) => (
                            <span
                              key={`hint-${g.id}`}
                              className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-semibold ${SUB_COLOR_BADGE_CLASSES[g.color]}`}
                            >
                              <MathFormula latex={formatGivenLatex(g.symbolLatex, g.valueLatex)} />
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Non-spoiler hint */}
                {currentState.showHint && !isStepCleared && (
                  <div className="flex items-start gap-2.5 rounded-xl border border-amber-300/80 dark:border-amber-700/70 bg-amber-50/80 dark:bg-amber-950/30 p-3.5 text-xs text-foreground leading-relaxed">
                    <Lightbulb className="h-4 w-4 shrink-0 mt-0.5 text-amber-500" />
                    <div>
                      <div className="font-semibold mb-0.5">Підказка:</div>
                      <MathText text={currentStep.hint} />
                    </div>
                  </div>
                )}

                {/* Solved / Revealed Result + Color-coded Substitution + "Чому саме так?" */}
                {isStepCleared && (
                  <div className="space-y-3 pt-2 border-t border-border">
                    <div
                      className={`flex items-center gap-2 text-xs font-bold ${
                        currentState.status === 'solved'
                          ? 'text-emerald-700 dark:text-emerald-300'
                          : 'text-amber-700 dark:text-amber-300'
                      }`}
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      <span>
                        {currentState.status === 'solved'
                          ? 'Правильно! Крок виконано.'
                          : 'Крок розкрито (приклад отримає статус «З підказкою») — розберіть логіку переходу:'}
                      </span>
                    </div>

                    {currentStep.substitutionDisplay && currentStep.substitutionDisplay.length > 0 && (
                      <div className="rounded-xl border border-border bg-surface-muted/50 p-3 space-y-1.5">
                        <div className="text-[11px] font-semibold text-muted-foreground">
                          Кольорова підстановка з умови:
                        </div>
                        <div className="flex flex-wrap items-center gap-1 text-sm">
                          {currentStep.substitutionDisplay.map((tok) => {
                            if (tok.kind === 'colored') {
                              return (
                                <span
                                  key={tok.id}
                                  className={`inline-flex items-center rounded-md border px-1.5 py-0.5 font-semibold ${SUB_COLOR_BADGE_CLASSES[tok.color]}`}
                                >
                                  <MathFormula latex={tok.latex} />
                                </span>
                              );
                            }
                            if (tok.kind === 'math') {
                              return <MathFormula key={tok.id} latex={tok.latex} />;
                            }
                            return <span key={tok.id}>{tok.text}</span>;
                          })}
                        </div>
                      </div>
                    )}

                    <div className="rounded-xl border border-emerald-300/70 dark:border-emerald-800 bg-emerald-50/60 dark:bg-emerald-950/30 px-4 py-3">
                      <div className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 mb-1">
                        Результат кроку:
                      </div>
                      <MathFormula latex={currentStep.resultFormula} display />
                    </div>

                    {/* «Чому саме так?» */}
                    <div className="rounded-xl border border-border bg-surface-muted/50 overflow-hidden">
                      <button
                        type="button"
                        onClick={() =>
                          updateStepState(currentStep.id, { showWhy: !currentState.showWhy })
                        }
                        className="flex w-full items-center justify-between px-3.5 py-2.5 text-xs font-semibold text-foreground hover:bg-surface-muted transition-colors"
                      >
                        <span className="flex items-center gap-1.5">
                          <HelpCircle className="h-3.5 w-3.5 text-primary" />
                          <span>Чому саме так?</span>
                        </span>
                        {currentState.showWhy ? (
                          <ChevronUp className="h-3.5 w-3.5 text-muted-foreground" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                        )}
                      </button>
                      {currentState.showWhy && (
                        <div className="px-3.5 pb-3 text-xs text-muted-foreground leading-relaxed text-pretty">
                          <MathText text={currentStep.why} />
                        </div>
                      )}
                    </div>

                    <div className="flex justify-end pt-1">
                      <button
                        type="button"
                        onClick={handleAdvance}
                        className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary-hover transition-colors"
                      >
                        <span>
                          {activeStepIdx < example.steps.length - 1
                            ? 'Наступний крок'
                            : 'Завершити приклад'}
                        </span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </section>
        )}

        {/* Completed final answer banner */}
        {finished && (
          <section
            className={`rounded-2xl border-2 p-5 space-y-4 ${
              usedReveal
                ? 'border-amber-400/70 dark:border-amber-700 bg-amber-50/70 dark:bg-amber-950/30'
                : 'border-emerald-400/70 dark:border-emerald-700 bg-emerald-50/70 dark:bg-emerald-950/30'
            }`}
          >
            <div
              className={`flex items-center gap-2 text-sm font-bold ${
                usedReveal
                  ? 'text-amber-800 dark:text-amber-200'
                  : 'text-emerald-800 dark:text-emerald-200'
              }`}
            >
              {usedReveal ? <AlertCircle className="h-5 w-5" /> : <CheckCircle2 className="h-5 w-5" />}
              <span>
                {usedReveal
                  ? 'Приклад пройдено зі статусом «З підказкою» (0% до індексу готовності)'
                  : 'Приклад пройдено чисто! Зараховано в індекс готовності.'}
              </span>
            </div>
            <div className="rounded-xl bg-surface p-3.5 text-sm text-foreground border border-border">
              <strong className="mr-1.5">Відповідь:</strong>
              <MathText text={example.finalAnswer} />
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              {usedReveal && (
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-500 transition-colors"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Перепройти чисто</span>
                </button>
              )}
              {hasNextExample ? (
                <button
                  type="button"
                  onClick={onNextExample}
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary-hover transition-colors"
                >
                  <span>Наступний приклад</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onGoToQuiz}
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary-hover transition-colors"
                >
                  <ListChecks className="h-4 w-4" />
                  <span>Перейти до тестів модуля</span>
                </button>
              )}
              {!usedReveal && (
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-foreground hover:border-primary transition-colors"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Пройти ще раз</span>
                </button>
              )}
            </div>
          </section>
        )}
      </div>

      {/* Right 5 cols: Synchronized Step-by-Step 2D/3D Visualization */}
      <aside className="xl:col-span-5 xl:sticky xl:top-20 rounded-2xl border border-border bg-surface p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="text-xs font-bold text-foreground">Поетапна візуалізація</div>
          <span className="rounded-full bg-primary-soft px-2.5 py-0.5 text-[11px] font-semibold text-primary">
            {finished
              ? 'Повна побудова'
              : !step0Done
              ? 'План (Крок 0)'
              : needsPredictVisual
              ? 'Очікує передбачення…'
              : `Етап ${activeStepIdx + 1}/${example.steps.length}`}
          </span>
        </div>
        <VisualRenderer visual={example.visual} step={currentVisualStep} height={315} dark={dark} />
        <p className="text-[11px] text-muted-foreground leading-relaxed">
          Графік добудовується синхронно з кожним виконаним кроком, щоб показати геометричний зміст обчислень.
        </p>
      </aside>
    </div>
  );
}

export function ExamplesView({
  module,
  completedExamples,
  assistedExamples,
  dark,
  onCompleteExample,
  onGoToQuiz,
}: ExamplesViewProps) {
  const [selectedId, setSelectedId] = useState<string>(module.examples[0]?.id ?? '');

  const currentIdx = Math.max(
    0,
    module.examples.findIndex((ex) => ex.id === selectedId)
  );
  const currentExample = module.examples[currentIdx] ?? module.examples[0];

  if (!currentExample) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-8 text-center text-sm text-muted-foreground">
        У цьому модулі поки немає прикладів.
      </div>
    );
  }

  const cleanCount = module.examples.filter(
    (e) => completedExamples[e.id] === true && assistedExamples[e.id] !== true
  ).length;
  const assistedCount = module.examples.filter(
    (e) => completedExamples[e.id] === true && assistedExamples[e.id] === true
  ).length;

  return (
    <div className="space-y-5">
      {/* Example picker strip */}
      <div className="rounded-2xl border border-border bg-surface p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-bold text-foreground">
            Оберіть приклад ({cleanCount} / {module.examples.length} чисто
            {assistedCount > 0 ? `, ${assistedCount} з підказкою` : ''})
          </h2>
          <span className="text-xs text-muted-foreground">
            Базові — з кольоровим кодуванням; Практичні — без підказок
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {module.examples.map((ex) => {
            const active = ex.id === currentExample.id;
            const doneClean = completedExamples[ex.id] === true && assistedExamples[ex.id] !== true;
            const doneAssisted = completedExamples[ex.id] === true && assistedExamples[ex.id] === true;
            return (
              <button
                key={ex.id}
                type="button"
                onClick={() => setSelectedId(ex.id)}
                className={`flex flex-col h-full rounded-xl border p-3 text-left transition-colors ${
                  active
                    ? 'border-primary bg-primary-soft/80 ring-1 ring-primary'
                    : 'border-border bg-surface-muted/40 hover:border-primary/50'
                }`}
              >
                <div className="flex items-center justify-between gap-1.5 mb-1">
                  <span className="text-[11px] font-bold text-primary">
                    {ex.subtopicId} · {ex.level === 'basic' ? 'Базовий' : 'Практичний'}
                  </span>
                  {doneClean && (
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300 shrink-0">
                      <CheckCircle2 className="h-3 w-3" />
                      Чисто
                    </span>
                  )}
                  {doneAssisted && (
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-amber-100 dark:bg-amber-950/60 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800 dark:text-amber-300 shrink-0">
                      <AlertCircle className="h-3 w-3" />
                      З підказкою
                    </span>
                  )}
                </div>
                <div className="text-xs font-semibold text-foreground line-clamp-2 flex-1">
                  {ex.title}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Key resets internal step state cleanly when switching examples without useEffect */}
      <InteractiveExampleRunner
        key={currentExample.id}
        example={currentExample}
        isCompleted={completedExamples[currentExample.id] === true}
        isAssisted={completedExamples[currentExample.id] === true && assistedExamples[currentExample.id] === true}
        dark={dark}
        hasNextExample={currentIdx < module.examples.length - 1}
        onComplete={(assisted) => onCompleteExample(currentExample.id, assisted)}
        onNextExample={() => {
          const next = module.examples[currentIdx + 1];
          if (next) setSelectedId(next.id);
        }}
        onGoToQuiz={onGoToQuiz}
      />
    </div>
  );
}
