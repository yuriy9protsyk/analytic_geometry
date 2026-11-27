import { useState } from 'react';
import {
  ArrowRight,
  BookmarkCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  FileText,
  Lightbulb,
  Target,
} from 'lucide-react';
import type { CourseModule } from '../types/course';
import { MathFormula, MathText } from './MathText';
import { TheoryLab } from './labs/TheoryLab';

interface TheoryViewProps {
  module: CourseModule;
  isRead: boolean;
  highlightedAnchorId: string | null;
  dark: boolean;
  completedLabMissions: Record<string, boolean>;
  onCompleteLabMission: (missionId: string) => void;
  onToggleRead: () => void;
  onGoToExamples: () => void;
}

export function TheoryView({
  module,
  isRead,
  highlightedAnchorId,
  dark,
  completedLabMissions,
  onCompleteLabMission,
  onToggleRead,
  onGoToExamples,
}: TheoryViewProps) {
  const [openProofs, setOpenProofs] = useState<Record<string, boolean>>({});

  const moduleMissions = module.theoryBlocks
    .map((b) => b.mission)
    .filter((m): m is NonNullable<typeof m> => Boolean(m));
  const hasMissions = moduleMissions.length > 0;
  const doneMissionsCount = moduleMissions.filter((m) => completedLabMissions[m.id] === true).length;

  const scrollToBlock = (anchorId: string) => {
    const el = document.getElementById(anchorId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const toggleProof = (blockId: string) => {
    setOpenProofs((prev) => ({ ...prev, [blockId]: !prev[blockId] }));
  };

  return (
    <div className="space-y-6">
      {/* Intro card (if present) */}
      {module.intro && (
        <div className="rounded-2xl border border-primary/25 bg-primary-soft/60 p-5 text-sm leading-relaxed text-foreground text-pretty">
          <MathText text={module.intro} />
        </div>
      )}

      {/* Quick Cheat-sheet: «Як обрати потрібну формулу?» */}
      <section className="rounded-2xl border border-border bg-surface p-5 space-y-3">
        <div className="flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-amber-500 shrink-0" />
          <h2 className="text-base font-bold text-foreground text-balance">
            Шпаргалка: «Як обрати потрібну формулу?»
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-border text-muted-foreground">
                <th className="py-2 pr-3 font-semibold">Що дано в умові задачі</th>
                <th className="py-2 px-3 font-semibold">Яку формулу обрати</th>
                <th className="py-2 pl-3 font-semibold">Алгоритм дії</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {module.cheatSheet.map((item) => (
                <tr key={item.id} className="align-top hover:bg-surface-muted/40 transition-colors">
                  <td className="py-3 pr-3 text-foreground">
                    <MathText text={item.given} />
                  </td>
                  <td className="py-3 px-3">
                    <button
                      type="button"
                      onClick={() => scrollToBlock(item.anchorId)}
                      title="Перейти до цієї формули в конспекті"
                      className="rounded-lg bg-surface-muted px-2.5 py-1.5 text-left hover:ring-1 hover:ring-primary transition-all"
                    >
                      <MathFormula latex={item.formulaLatex} />
                    </button>
                  </td>
                  <td className="py-3 pl-3 text-muted-foreground text-pretty">
                    <MathText text={item.tip} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Complete conspectus blocks */}
      <div className="space-y-5">
        {module.theoryBlocks.map((block) => {
          const isFlashed = highlightedAnchorId === block.id;
          const isProofOpen = openProofs[block.id] === true;
          return (
            <article
              key={block.id}
              id={block.id}
              className={`scroll-mt-24 rounded-2xl border border-border bg-surface p-5 sm:p-6 space-y-4 transition-colors ${
                isFlashed ? 'formula-anchor-flash' : ''
              }`}
            >
              <header className="flex items-baseline gap-2.5 border-b border-border/70 pb-3">
                {block.number && (
                  <span className="rounded-lg bg-primary-soft px-2.5 py-0.5 text-xs font-bold text-primary shrink-0">
                    п. {block.number}
                  </span>
                )}
                <h3 className="text-base sm:text-lg font-bold text-foreground text-balance">
                  {block.title}
                </h3>
              </header>

              <div className="space-y-3 text-sm leading-relaxed text-foreground/95 text-pretty">
                {block.paragraphs.map((para) => (
                  <p key={`${block.id}-${para.slice(0, 32)}`}>
                    <MathText text={para} />
                  </p>
                ))}
              </div>

              {block.formulas && block.formulas.length > 0 && (
                <div className="space-y-3">
                  {block.formulas.map((form) => (
                    <div
                      key={form.id}
                      className="rounded-xl border border-primary/20 bg-surface-muted/70 px-4 py-3.5 space-y-1.5"
                    >
                      {form.label && (
                        <div className="text-xs font-semibold text-primary">{form.label}</div>
                      )}
                      <MathFormula latex={form.latex} display />
                      {form.note && (
                        <p className="text-xs text-muted-foreground leading-relaxed pt-1 border-t border-border/60 text-pretty">
                          <MathText text={form.note} />
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {block.properties && block.properties.length > 0 && (
                <ul className="space-y-2.5 pt-1">
                  {block.properties.map((prop) => (
                    <li
                      key={prop.id}
                      className={`flex items-start gap-2.5 rounded-xl px-3.5 py-2.5 text-sm leading-relaxed ${
                        prop.highlight
                          ? 'border border-amber-300/80 bg-amber-50/70 dark:border-amber-700/70 dark:bg-amber-950/30 text-foreground'
                          : 'bg-surface-muted/50 text-foreground/95'
                      }`}
                    >
                      <span className="font-bold text-primary shrink-0 mt-0.5">{prop.marker}</span>
                      <span className="text-pretty">
                        <MathText text={prop.text} />
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Optional Level-2 Accordion: Rigorous Proof / Derivation */}
              {block.proof && (
                <div className="rounded-xl border border-border bg-surface-muted/45 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => toggleProof(block.id)}
                    aria-expanded={isProofOpen}
                    className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left text-xs sm:text-sm font-semibold text-foreground hover:bg-surface-muted transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-primary shrink-0" />
                      <span>{block.proof.title ?? 'Строге доведення / виведення формули'}</span>
                    </span>
                    {isProofOpen ? (
                      <ChevronUp className="h-4 w-4 text-muted-foreground shrink-0" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-muted-foreground shrink-0" />
                    )}
                  </button>

                  {isProofOpen && (
                    <div className="px-4 pb-4 pt-1 border-t border-border/60 space-y-3 text-xs sm:text-sm leading-relaxed text-foreground/90">
                      {block.proof.paragraphs.map((p) => (
                        <p key={`${block.id}-proof-${p.slice(0, 28)}`} className="text-pretty">
                          <MathText text={p} />
                        </p>
                      ))}
                      {block.proof.formulas && block.proof.formulas.length > 0 && (
                        <div className="space-y-2.5 pt-1">
                          {block.proof.formulas.map((pf) => (
                            <div
                              key={pf.id}
                              className="rounded-lg border border-border bg-surface px-3.5 py-2.5 space-y-1"
                            >
                              {pf.label && (
                                <div className="text-[11px] font-semibold text-primary">{pf.label}</div>
                              )}
                              <MathFormula latex={pf.latex} display />
                              {pf.note && (
                                <p className="text-xs text-muted-foreground pt-1 border-t border-border/50">
                                  <MathText text={pf.note} />
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {block.interactiveLabId && (
                <div className="pt-2">
                  <TheoryLab
                    labId={block.interactiveLabId}
                    dark={dark}
                    mission={block.mission}
                    missionCompleted={
                      block.mission ? completedLabMissions[block.mission.id] === true : false
                    }
                    onCompleteMission={onCompleteLabMission}
                  />
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Bottom completion CTA */}
      <div className="rounded-2xl border border-border bg-surface p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-0.5">
          <div className="text-sm font-bold text-foreground">
            {hasMissions ? 'Залік теорії через лабораторні місії' : 'Завершили вивчення теорії?'}
          </div>
          <p className="text-xs text-muted-foreground">
            {hasMissions
              ? isRead
                ? 'Усі місії в лабораторіях виконано — теорія модуля зарахована автоматично!'
                : `Виконайте всі місії в інтерактивних лабораторіях вище (${doneMissionsCount} / ${moduleMissions.length}), щоб автоматично зарахувати теорію.`
              : 'Позначте конспект як прочитаний і закріпіть формули на покрокових інтерактивних прикладах.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {hasMissions ? (
            <div
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold ${
                isRead
                  ? 'border-emerald-400 bg-emerald-50 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                  : 'border-amber-300 bg-amber-50/80 text-amber-900 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-200'
              }`}
            >
              {isRead ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Теорію зараховано ({doneMissionsCount}/{moduleMissions.length})</span>
                </>
              ) : (
                <>
                  <Target className="h-4 w-4" />
                  <span>Місії: {doneMissionsCount} / {moduleMissions.length}</span>
                </>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={onToggleRead}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
                isRead
                  ? 'border-emerald-400 bg-emerald-50 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                  : 'border-border bg-surface-muted text-foreground hover:border-primary'
              }`}
            >
              {isRead ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Теорія прочитана</span>
                </>
              ) : (
                <>
                  <BookmarkCheck className="h-4 w-4" />
                  <span>Позначити як прочитану</span>
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              // If the module has lab missions, navigating to examples must NOT auto-credit theory
              if (!hasMissions && !isRead) {
                onToggleRead();
              }
              onGoToExamples();
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary-hover transition-colors"
          >
            <Compass className="h-4 w-4" />
            <span>До інтерактивних прикладів</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
