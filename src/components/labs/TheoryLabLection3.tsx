import { useState } from 'react';
import { RotateCcw, Sliders } from 'lucide-react';
import type { LabMission } from '../../types/course';
import { MathFormula, MathText } from '../MathText';
import { Plot2D } from '../visuals/Plot2D';
import { LabMissionBanner } from './LabMissionBanner';

interface LabLection3Props {
  labId: 'm13-cramer-2d-lab' | 'm13-gauss-kc-lab';
  mission?: LabMission;
  missionCompleted?: boolean;
  onCompleteMission?: (missionId: string) => void;
}

function SliderItem({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (val: number) => void;
}) {
  return (
    <label className="flex flex-col gap-1 text-xs">
      <div className="flex items-center justify-between">
        <span className="font-medium text-muted-foreground">
          <MathText text={label} />
        </span>
        <span className="font-mono font-semibold text-foreground">{value}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="math-slider w-full"
      />
    </label>
  );
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function fracLatex(num: number, den: number): string {
  if (num === 0) return '0';
  const sign = (num < 0) !== (den < 0) ? '-' : '';
  const g = gcd(num, den);
  const n = Math.abs(num) / g;
  const d = Math.abs(den) / g;
  return d === 1 ? `${sign}${n}` : `${sign}\\frac{${n}}{${d}}`;
}

export function TheoryLabLection3({
  labId,
  mission,
  missionCompleted,
  onCompleteMission,
}: LabLection3Props) {
  // State for m13-cramer-2d-lab
  const [k, setK] = useState(1);
  const [b2, setB2] = useState(3);

  // State for m13-gauss-kc-lab
  const [a, setA] = useState(1);
  const [c, setC] = useState(4);
  const [mode, setMode] = useState<'raw' | 'echelon'>('raw');

  if (labId === 'm13-cramer-2d-lab') {
    const delta = 2 - k;
    const delta1 = 4 - b2;
    const delta2 = b2 - 2 * k;
    const status: 'unique' | 'infinite' | 'inconsistent' =
      delta !== 0 ? 'unique' : delta1 === 0 ? 'infinite' : 'inconsistent';

    const x1 = delta !== 0 ? delta1 / delta : 0;
    const x2 = delta !== 0 ? delta2 / delta : 0;

    return (
      <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Sliders className="h-4 w-4 text-primary" />
            <span>Інтерактивна лабораторія: правило Крамера та геометрія СЛАР 2 × 2</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                setK(1);
                setB2(3);
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface-muted px-2.5 py-1 text-xs font-medium text-foreground hover:border-primary transition-colors"
            >
              <RotateCcw className="h-3 w-3" />
              Скинути (k = 1, b₂ = 3)
            </button>
          </div>
        </div>

        <LabMissionBanner
          mission={mission}
          completed={missionCompleted}
          onComplete={onCompleteMission}
          params={{ k, b2, delta, status }}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-5 space-y-3">
            <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-1.5">
              <MathFormula
                display
                latex={`\\begin{cases} x_1 + x_2 = 2, \\\\ ${k}x_1 + 2x_2 = ${b2} \\end{cases}`}
              />
            </div>

            <SliderItem label="Коефіцієнт $k$ при $x_1$" value={k} min={-2} max={4} step={1} onChange={setK} />
            <SliderItem label="Вільний член $b_2$" value={b2} min={-4} max={6} step={1} onChange={setB2} />

            <div className="rounded-lg border border-border bg-surface-muted/60 p-3 space-y-2 text-xs">
              <MathFormula
                display
                latex={`\\Delta = 2 - (${k}) = ${delta}, \\quad \\Delta_1 = ${delta1}, \\quad \\Delta_2 = ${delta2}`}
              />
              {status === 'unique' && (
                <MathFormula
                  display
                  latex={`x_1 = ${fracLatex(delta1, delta)}, \\qquad x_2 = ${fracLatex(delta2, delta)}`}
                />
              )}
              <div className="flex flex-wrap gap-2">
                <span
                  className={`rounded-full px-2.5 py-1 font-semibold ${
                    status === 'unique'
                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                      : status === 'infinite'
                      ? 'bg-primary-soft text-primary'
                      : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                  }`}
                >
                  {status === 'unique'
                    ? 'Визначена: єдиний розв’язок (перетин)'
                    : status === 'infinite'
                    ? 'Невизначена: безліч розв’язків (збіг)'
                    : 'Несумісна: розв’язків немає (паралельні)'}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-2">
            <Plot2D
              scene={{
                kind: '2d-two-lines',
                k1: -1,
                b1: 2,
                k2: -k / 2,
                b2: b2 / 2,
                label1: 'x₁ + x₂ = 2',
                label2: `${k}x₁ + 2x₂ = ${b2}`,
                highlightPoint: status === 'unique' ? [x1, x2] : undefined,
              }}
              step={2}
              height={240}
            />
            <p className="text-xs text-muted-foreground px-1">
              <MathText
                text={
                  'При $\\Delta \\ne 0$ прямі перетинаються в єдиній точці $(x_1; x_2)$. При $\\Delta = 0$ прямі паралельні (несумісна) або збігаються (безліч розв’язків).'
                }
              />
            </p>
          </div>
        </div>
      </div>
    );
  }

  // m13-gauss-kc-lab
  const rankA = a !== 0 ? 3 : 2;
  const rankAug = a !== 0 || c !== 3 ? 3 : 2;
  const statusKC: 'unique' | 'infinite' | 'inconsistent' =
    rankA !== rankAug ? 'inconsistent' : rankA === 3 ? 'unique' : 'infinite';

  const rawLatex = `\\left(\\begin{array}{ccc|c} 1 & 1 & 1 & 2 \\\\ 2 & 3 & 1 & 5 \\\\ 1 & 2 & ${a} & ${c} \\end{array}\\right)`;
  const echelonLatex = `\\left(\\begin{array}{ccc|c} 1 & 1 & 1 & 2 \\\\ 0 & 1 & -1 & 1 \\\\ 0 & 0 & ${a} & ${c - 3} \\end{array}\\right)`;

  return (
    <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Sliders className="h-4 w-4 text-primary" />
          <span>Інтерактивна лабораторія: метод Гауса та теорема Кронекера–Капеллі</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setMode('raw')}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
              mode === 'raw'
                ? 'bg-primary text-primary-foreground'
                : 'bg-surface-muted text-muted-foreground hover:text-foreground'
            }`}
          >
            Вихідна матриця A|b
          </button>
          <button
            type="button"
            onClick={() => setMode('echelon')}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
              mode === 'echelon'
                ? 'bg-primary text-primary-foreground'
                : 'bg-surface-muted text-muted-foreground hover:text-foreground'
            }`}
          >
            Східчастий вигляд
          </button>
        </div>
      </div>

      <LabMissionBanner
        mission={mission}
        completed={missionCompleted}
        onComplete={onCompleteMission}
        params={{ a, c, rankA, rankAug, mode }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-5 space-y-3">
          <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-1.5">
            <div className="font-semibold text-muted-foreground">Параметрична система 3 × 3:</div>
            <MathFormula
              display
              latex={`\\begin{cases} x_1 + x_2 + x_3 = 2, \\\\ 2x_1 + 3x_2 + x_3 = 5, \\\\ x_1 + 2x_2 + ${a}x_3 = ${c} \\end{cases}`}
            />
          </div>

          <SliderItem label="Параметр $a$ (коефіцієнт)" value={a} min={-2} max={3} step={1} onChange={setA} />
          <SliderItem label="Параметр $c$ (права частина)" value={c} min={0} max={6} step={1} onChange={setC} />

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                setA(1);
                setC(4);
                setMode('raw');
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface-muted px-2.5 py-1 text-xs font-medium text-foreground hover:border-primary transition-colors"
            >
              <RotateCcw className="h-3 w-3" />
              Скинути (a = 1, c = 4)
            </button>
          </div>

          <div className="flex flex-wrap gap-2 text-xs">
            <span className="rounded-full bg-surface-muted border border-border px-2.5 py-1 font-semibold text-foreground">
              rank A = {rankA}
            </span>
            <span className="rounded-full bg-surface-muted border border-border px-2.5 py-1 font-semibold text-foreground">
              rank A|b = {rankAug}
            </span>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-3">
          <div className="rounded-lg border border-border bg-surface-muted/60 p-4 space-y-3">
            {mode === 'raw' ? (
              <>
                <div className="text-xs font-semibold text-foreground">Розширена матриця системи:</div>
                <MathFormula display latex={`A|\\mathbf{b} = ${rawLatex}`} />
                <p className="text-xs text-muted-foreground">
                  <MathText
                    text={
                      'Перемкніться на «Східчастий вигляд», щоб виконати $R_2 \\leftarrow R_2 - 2R_1$, $R_3 \\leftarrow R_3 - R_1$, а потім $R_3 \\leftarrow R_3 - R_2$.'
                    }
                  />
                </p>
              </>
            ) : (
              <>
                <div className="text-xs font-semibold text-foreground">
                  <MathText text={'Після прямого ходу методу Гауса:'} />
                </div>
                <MathFormula display latex={`A|\\mathbf{b} \\sim ${echelonLatex}`} />
                {statusKC === 'unique' && (
                  <div className="space-y-1 text-xs">
                    <div className="font-semibold text-emerald-700 dark:text-emerald-300">
                      <MathText text={'rank A = rank A|b = n = 3 → єдиний розв’язок:'} />
                    </div>
                    <MathFormula
                      display
                      latex={`x_3 = ${fracLatex(c - 3, a)}, \\quad x_2 = ${fracLatex(a + c - 3, a)}, \\quad x_1 = ${fracLatex(a - 2 * (c - 3), a)}`}
                    />
                  </div>
                )}
                {statusKC === 'infinite' && (
                  <div className="space-y-1 text-xs">
                    <div className="font-semibold text-primary">
                      <MathText text={'rank A = rank A|b = 2 < n = 3 → безліч розв’язків (x₃ = t ∈ ℝ):'} />
                    </div>
                    <MathFormula
                      display
                      latex={'x_1 = 1 - 2t, \\qquad x_2 = 1 + t, \\qquad x_3 = t'}
                    />
                  </div>
                )}
                {statusKC === 'inconsistent' && (
                  <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 p-2.5 text-xs text-foreground">
                    <MathText
                      text={`Останній рядок дає суперечність $0 = ${c - 3}$. Оскільки $\\operatorname{rank} A = 2 \\ne \\operatorname{rank} A|\\mathbf{b} = 3$, система **несумісна**!`}
                    />
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
