import { useState } from 'react';
import { RotateCcw, Sliders } from 'lucide-react';
import type { LabMission } from '../../types/course';
import { MathFormula, MathText } from '../MathText';
import { Plot2D } from '../visuals/Plot2D';
import { LabMissionBanner } from './LabMissionBanner';

interface LabLection2Props {
  labId: 'm12-det-geom-lab' | 'm12-rank-echelon-lab';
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

function matToLatex(m: (number | string)[][]): string {
  return `\\begin{pmatrix} ${m.map((row) => row.join(' & ')).join(' \\\\ ')} \\end{pmatrix}`;
}

export function TheoryLabLection2({
  labId,
  mission,
  missionCompleted,
  onCompleteMission,
}: LabLection2Props) {
  // State for m12-det-geom-lab
  const [a11, setA11] = useState(2);
  const [a12, setA12] = useState(1);
  const [a21, setA21] = useState(1);
  const [a22, setA22] = useState(2);

  // State for m12-rank-echelon-lab
  const [s, setS] = useState(3);
  const [t, setT] = useState(4);
  const [mode, setMode] = useState<'raw' | 'steps'>('raw');

  if (labId === 'm12-det-geom-lab') {
    const det = a11 * a22 - a12 * a21;
    const isDegenerateNonZero = det === 0 && a11 === 2 && a12 === 1 && a21 !== 0 ? 1 : 0;

    const invLatex =
      det !== 0
        ? matToLatex([
            [fracLatex(a22, det), fracLatex(-a12, det)],
            [fracLatex(-a21, det), fracLatex(a11, det)],
          ])
        : null;

    const applyMatrix = (m: [[number, number], [number, number]]) => {
      setA11(m[0][0]);
      setA12(m[0][1]);
      setA21(m[1][0]);
      setA22(m[1][1]);
    };

    return (
      <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Sliders className="h-4 w-4 text-primary" />
            <span>
              <MathText text={'Інтерактивна лабораторія: визначник як орієнтована площа та $A^{-1}$'} />
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => applyMatrix([[2, 1], [1, 2]])}
              className="rounded-lg bg-surface-muted px-2.5 py-1 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Звичайна (det = 3)
            </button>
            <button
              type="button"
              onClick={() => applyMatrix([[0, -1], [1, 0]])}
              className="rounded-lg bg-surface-muted px-2.5 py-1 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Поворот 90° (det = 1)
            </button>
            <button
              type="button"
              onClick={() => applyMatrix([[2, 1], [1, 2]])}
              className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface-muted px-2.5 py-1 text-xs font-medium text-foreground hover:border-primary transition-colors"
            >
              <RotateCcw className="h-3 w-3" />
              Скинути
            </button>
          </div>
        </div>

        <LabMissionBanner
          mission={mission}
          completed={missionCompleted}
          onComplete={onCompleteMission}
          params={{ a11, a12, a21, a22, det, isDegenerateNonZero }}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-5 space-y-3">
            <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-1.5">
              <MathFormula display latex={`A = ${matToLatex([[a11, a12], [a21, a22]])}`} />
              <p className="text-muted-foreground">
                <MathText
                  text={
                    'Стовпці матриці утворюють вектори $\\vec{a}_1 = (a_{11}; a_{21})$ і $\\vec{a}_2 = (a_{12}; a_{22})$. Площа паралелограма на них дорівнює $|\\det A|$.'
                  }
                />
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <SliderItem label="$a_{11}$" value={a11} min={-4} max={4} step={1} onChange={setA11} />
              <SliderItem label="$a_{12}$" value={a12} min={-4} max={4} step={1} onChange={setA12} />
              <SliderItem label="$a_{21}$" value={a21} min={-4} max={4} step={1} onChange={setA21} />
              <SliderItem label="$a_{22}$" value={a22} min={-4} max={4} step={1} onChange={setA22} />
            </div>

            <div className="rounded-lg border border-border bg-surface-muted/60 p-3 space-y-2 text-xs">
              <MathFormula
                display
                latex={`\\det A = (${a11})\\cdot(${a22}) - (${a12})\\cdot(${a21}) = ${det}`}
              />
              <div className="flex flex-wrap gap-2">
                <span
                  className={`rounded-full px-2.5 py-1 font-semibold ${
                    det === 0
                      ? 'bg-amber-500/15 text-amber-800 dark:text-amber-200'
                      : det > 0
                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                      : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                  }`}
                >
                  {det === 0
                    ? 'Площа = 0 (колінеарні стовпці)'
                    : det > 0
                    ? `Площа = ${Math.abs(det)}, орієнтація збережена`
                    : `Площа = ${Math.abs(det)}, орієнтація змінена`}
                </span>
              </div>
            </div>

            {det === 0 ? (
              <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-foreground">
                <MathText
                  text={
                    'Вироджена матриця ($\\det A = 0$): $A^{-1}$ не існує, адже паралелограм сплюснувся у відрізок (Теорема 3).'
                  }
                />
              </div>
            ) : (
              <div className="rounded-lg border border-border bg-surface-muted/60 p-3 space-y-1.5 text-xs">
                <div className="font-semibold text-foreground">
                  <MathText text={'Обернена матриця $A^{-1}$:'} />
                </div>
                <MathFormula display latex={`A^{-1} = ${invLatex}`} />
              </div>
            )}
          </div>

          <div className="lg:col-span-7 space-y-2">
            <Plot2D
              scene={{
                kind: '2d-linear-basis',
                e1: [a11, a21],
                e2: [a12, a22],
                c1: 1,
                c2: 1,
                showParallelogram: true,
                targetLabel: 'a₁ + a₂',
              }}
              step={2}
              height={240}
            />
            <p className="text-xs text-muted-foreground px-1">
              <MathText
                text={
                  'Коли вектори-стовпці стають пропорційними, паралелограм вироджується в пряму, а $\\det A = 0$.'
                }
              />
            </p>
          </div>
        </div>
      </div>
    );
  }

  // m12-rank-echelon-lab
  const rawMatrix = [
    [1, 2, 1],
    [2, 4, t],
    [1, s, 1],
  ];
  const afterElim = [
    [1, 2, 1],
    [0, 0, t - 2],
    [0, s - 2, 0],
  ];
  const echelonMatrix =
    s !== 2
      ? [
          [1, 2, 1],
          [0, s - 2, 0],
          [0, 0, t - 2],
        ]
      : [
          [1, 2, 1],
          [0, 0, t - 2],
          [0, 0, 0],
        ];
  const rank = 1 + (s !== 2 ? 1 : 0) + (t !== 2 ? 1 : 0);
  const det3 = -(s - 2) * (t - 2);

  return (
    <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Sliders className="h-4 w-4 text-primary" />
          <span>Інтерактивна лабораторія: елементарні перетворення та ранг матриці</span>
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
            Вихідна матриця A
          </button>
          <button
            type="button"
            onClick={() => setMode('steps')}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
              mode === 'steps'
                ? 'bg-primary text-primary-foreground'
                : 'bg-surface-muted text-muted-foreground hover:text-foreground'
            }`}
          >
            Покрокове зведення до східчастої
          </button>
        </div>
      </div>

      <LabMissionBanner
        mission={mission}
        completed={missionCompleted}
        onComplete={onCompleteMission}
        params={{ s, t, rank, mode }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-5 space-y-3">
          <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-1.5">
            <div className="font-semibold text-muted-foreground">Параметрична матриця 3 × 3:</div>
            <MathFormula display latex={`A(s, t) = \\begin{pmatrix} 1 & 2 & 1 \\\\ 2 & 4 & t \\\\ 1 & s & 1 \\end{pmatrix}`} />
          </div>

          <SliderItem label="Параметр $s$" value={s} min={-2} max={4} step={1} onChange={setS} />
          <SliderItem label="Параметр $t$" value={t} min={-2} max={4} step={1} onChange={setT} />

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                setS(3);
                setT(4);
                setMode('raw');
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface-muted px-2.5 py-1 text-xs font-medium text-foreground hover:border-primary transition-colors"
            >
              <RotateCcw className="h-3 w-3" />
              Скинути (rank = 3)
            </button>
          </div>

          <div className="flex flex-wrap gap-2 text-xs">
            <span className="rounded-full bg-primary-soft px-2.5 py-1 font-semibold text-primary">
              rank A = {rank}
            </span>
            <span
              className={`rounded-full px-2.5 py-1 font-semibold ${
                det3 === 0
                  ? 'bg-amber-500/15 text-amber-800 dark:text-amber-200'
                  : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
              }`}
            >
              det A = {det3}
            </span>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-3">
          {mode === 'raw' ? (
            <div className="rounded-lg border border-border bg-surface-muted/60 p-4 space-y-2">
              <div className="text-xs font-semibold text-foreground">Поточна матриця A({s}, {t}):</div>
              <MathFormula display latex={`A = ${matToLatex(rawMatrix)}`} />
              <p className="text-xs text-muted-foreground">
                <MathText
                  text={
                    'Перемкніть режим на «Покрокове зведення до східчастої», щоб побачити, при яких $s$ і $t$ з’являються нульові рядки.'
                  }
                />
              </p>
            </div>
          ) : (
            <div className="rounded-lg border border-border bg-surface-muted/60 p-4 space-y-3">
              <div className="text-xs font-semibold text-foreground">
                <MathText text={'Крок 1: $R_2 \\leftarrow R_2 - 2R_1$, $R_3 \\leftarrow R_3 - R_1$'} />
              </div>
              <MathFormula display latex={`${matToLatex(rawMatrix)} \\sim ${matToLatex(afterElim)}`} />
              <div className="pt-2 border-t border-border space-y-2">
                <div className="text-xs font-semibold text-foreground">
                  <MathText
                    text={
                      s !== 2
                        ? 'Крок 2: перестановка $R_2 \\leftrightarrow R_3$ (східчастий вигляд)'
                        : 'Східчастий вигляд (2-й рядок уже єдина опора нижче першого)'
                    }
                  />
                </div>
                <MathFormula display latex={`\\sim ${matToLatex(echelonMatrix)}`} />
                <p className="text-xs text-muted-foreground">
                  <MathText
                    text={`Ненульових рядків: **${rank}**, отже $\\operatorname{rank} A = ${rank}$. Визначник: $\\det A = -(s-2)(t-2) = ${det3}$.`}
                  />
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
