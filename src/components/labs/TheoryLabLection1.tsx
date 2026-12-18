import { useState } from 'react';
import { RotateCcw, Sliders } from 'lucide-react';
import type { LabMission } from '../../types/course';
import { MathFormula, MathText } from '../MathText';
import { Plot2D } from '../visuals/Plot2D';
import { LabMissionBanner } from './LabMissionBanner';

interface LabLection1Props {
  labId: 'm11-matrix-ops-lab' | 'm11-matrix-mult-lab';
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

const OPS_A: number[][] = [
  [1, 0, 2],
  [0, 3, 1],
];

const OPS_B: number[][] = [
  [9, 3, 0],
  [-2, 0, 6],
];

type MultPresetId = 'noncomm' | 'zero-div' | 'diag';

interface MultPreset {
  id: MultPresetId;
  label: string;
  matrix: [[number, number], [number, number]];
  defaultB: [[number, number], [number, number]];
  note: string;
}

const MULT_PRESETS: MultPreset[] = [
  {
    id: 'noncomm',
    label: 'Некомутативна (має обернену)',
    matrix: [
      [2, 1],
      [1, 1],
    ],
    defaultB: [
      [1, 0],
      [1, 2],
    ],
    note: 'Знайдіть матрицю B таку, що AB = BA = E (тобто B = A⁻¹).',
  },
  {
    id: 'zero-div',
    label: 'Приклад 5 (дільники нуля)',
    matrix: [
      [1, 0],
      [0, 0],
    ],
    defaultB: [
      [0, 0],
      [1, 0],
    ],
    note: 'Подивіться, як AB = 0, хоча A ≠ 0, B ≠ 0 і BA ≠ 0.',
  },
  {
    id: 'diag',
    label: 'Діагональна',
    matrix: [
      [2, 0],
      [0, 1],
    ],
    defaultB: [
      [1, 0],
      [1, 2],
    ],
    note: 'Діагональна матриця розтягує координату x у 2 рази і не змінює y.',
  },
];

function matToLatex(m: number[][]): string {
  return `\\begin{pmatrix} ${m.map((row) => row.join(' & ')).join(' \\\\ ')} \\end{pmatrix}`;
}

function mul2x2(
  m1: [[number, number], [number, number]],
  m2: [[number, number], [number, number]]
): [[number, number], [number, number]] {
  return [
    [
      m1[0][0] * m2[0][0] + m1[0][1] * m2[1][0],
      m1[0][0] * m2[0][1] + m1[0][1] * m2[1][1],
    ],
    [
      m1[1][0] * m2[0][0] + m1[1][1] * m2[1][0],
      m1[1][0] * m2[0][1] + m1[1][1] * m2[1][1],
    ],
  ];
}

function matricesEqual2x2(
  m1: [[number, number], [number, number]],
  m2: [[number, number], [number, number]]
): boolean {
  return (
    m1[0][0] === m2[0][0] &&
    m1[0][1] === m2[0][1] &&
    m1[1][0] === m2[1][0] &&
    m1[1][1] === m2[1][1]
  );
}

function isZero2x2(m: [[number, number], [number, number]]): boolean {
  return m[0][0] === 0 && m[0][1] === 0 && m[1][0] === 0 && m[1][1] === 0;
}

const IDENTITY_2X2: [[number, number], [number, number]] = [
  [1, 0],
  [0, 1],
];

export function TheoryLabLection1({
  labId,
  mission,
  missionCompleted,
  onCompleteMission,
}: LabLection1Props) {
  // State for m11-matrix-ops-lab
  const [lambda, setLambda] = useState(1);
  const [mu, setMu] = useState(1);
  const [view, setView] = useState<'combo' | 'transpose'>('combo');

  // State for m11-matrix-mult-lab
  const [presetId, setPresetId] = useState<MultPresetId>('noncomm');
  const [b11, setB11] = useState(1);
  const [b12, setB12] = useState(0);
  const [b21, setB21] = useState(1);
  const [b22, setB22] = useState(2);

  if (labId === 'm11-matrix-ops-lab') {
    const matC = OPS_A.map((row, i) => row.map((val, j) => lambda * val + mu * OPS_B[i][j]));
    const matCT = matC[0].map((_, j) => matC.map((row) => row[j]));

    const signMu = mu >= 0 ? `+ ${mu}` : `- ${Math.abs(mu)}`;
    const isExample2 = lambda === 2 && mu === -1;

    return (
      <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Sliders className="h-4 w-4 text-primary" />
            <span>
              <MathText text="Інтерактивна лабораторія: лінійні комбінації $\lambda A + \mu B$ і транспонування $C^T$" />
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setView('combo')}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                view === 'combo'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-surface-muted text-muted-foreground hover:text-foreground'
              }`}
            >
              Лише C = λA + μB
            </button>
            <button
              type="button"
              onClick={() => setView('transpose')}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                view === 'transpose'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-surface-muted text-muted-foreground hover:text-foreground'
              }`}
            >
              Показати Cᵀ
            </button>
          </div>
        </div>

        <LabMissionBanner
          mission={mission}
          completed={missionCompleted}
          onComplete={onCompleteMission}
          params={{ lambda, mu, view }}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-5 space-y-3">
            <div className="rounded-lg bg-surface-muted p-3 space-y-2 text-xs">
              <div className="font-semibold text-muted-foreground">Матриці Прикладу 2 лекції (розмір 2 × 3):</div>
              <MathFormula display latex={`A = ${matToLatex(OPS_A)},\\quad B = ${matToLatex(OPS_B)}`} />
            </div>

            <SliderItem
              label="Коефіцієнт $\lambda$ перед $A$"
              value={lambda}
              min={-3}
              max={3}
              step={1}
              onChange={setLambda}
            />
            <SliderItem
              label="Коефіцієнт $\mu$ перед $B$"
              value={mu}
              min={-3}
              max={3}
              step={1}
              onChange={setMu}
            />

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setLambda(1);
                  setMu(1);
                  setView('combo');
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface-muted px-2.5 py-1 text-xs font-medium text-foreground hover:border-primary transition-colors"
              >
                <RotateCcw className="h-3 w-3" />
                Скинути (A + B)
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <div className="rounded-lg border border-border bg-surface-muted/60 p-4 space-y-3">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="font-semibold text-foreground">
                  <MathText text={`Результат $C = ${lambda}A ${signMu}B$`} />
                </span>
                <span className="font-mono">розмір 2 × 3</span>
              </div>
              <MathFormula display latex={`C = ${matToLatex(matC)}`} />

              {view === 'transpose' && (
                <div className="pt-3 border-t border-border space-y-2">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="font-semibold text-foreground">
                      <MathText text="Транспонована матриця $C^T$" />
                    </span>
                    <span className="font-mono">розмір 3 × 2</span>
                  </div>
                  <MathFormula display latex={`C^T = ${matToLatex(matCT)}`} />
                  <p className="text-xs text-muted-foreground">
                    <MathText text="Рядки матриці $C$ стали стовпцями $C^T$: $(C^T)_{ji} = c_{ij}$, а повторне транспонування повертає $(C^T)^T = C$." />
                  </p>
                </div>
              )}
            </div>

            {isExample2 && (
              <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-foreground space-y-1">
                <div className="font-semibold text-amber-800 dark:text-amber-200">
                  Увага на знак у Прикладі 2 лекції (C = 2A − B):
                </div>
                <p>
                  <MathText
                    text={
                      'У слайді 6 інколи трапляється одруківка $c_{21} = 6$, але правильне покомпонентне обчислення дає: $c_{21} = 2 \\cdot 0 - (-2) = 0 + 2 = 2$, тобто $2A - B = \\begin{pmatrix} -7 & -3 & 4 \\\\ 2 & 6 & -4 \\end{pmatrix}$.'
                    }
                  />
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // m11-matrix-mult-lab
  const activePreset = MULT_PRESETS.find((p) => p.id === presetId) ?? MULT_PRESETS[0];
  const matA = activePreset.matrix;
  const matB: [[number, number], [number, number]] = [
    [b11, b12],
    [b21, b22],
  ];
  const matAB = mul2x2(matA, matB);
  const matBA = mul2x2(matB, matA);

  const isCommuting = matricesEqual2x2(matAB, matBA);
  const isIdentity = matricesEqual2x2(matAB, IDENTITY_2X2) && matricesEqual2x2(matBA, IDENTITY_2X2);
  const isZeroDiv = isZero2x2(matAB) && !isZero2x2(matA) && !isZero2x2(matB);

  const applyPreset = (preset: MultPreset) => {
    setPresetId(preset.id);
    setB11(preset.defaultB[0][0]);
    setB12(preset.defaultB[0][1]);
    setB21(preset.defaultB[1][0]);
    setB22(preset.defaultB[1][1]);
  };

  return (
    <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Sliders className="h-4 w-4 text-primary" />
          <span>
            <MathText text="Інтерактивна лабораторія: множення $AB$ vs $BA$ та обернена матриця" />
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {MULT_PRESETS.map((pr) => (
            <button
              key={pr.id}
              type="button"
              onClick={() => applyPreset(pr)}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                presetId === pr.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-surface-muted text-muted-foreground hover:text-foreground'
              }`}
            >
              {pr.label}
            </button>
          ))}
        </div>
      </div>

      <LabMissionBanner
        mission={mission}
        completed={missionCompleted}
        onComplete={onCompleteMission}
        params={{
          preset: presetId,
          b11,
          b12,
          b21,
          b22,
          isIdentity: isIdentity ? 1 : 0,
          isCommuting: isCommuting ? 1 : 0,
        }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-5 space-y-3">
          <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-1.5">
            <MathFormula display latex={`A = ${matToLatex(matA)},\\quad B = ${matToLatex(matB)}`} />
            <p className="text-muted-foreground">{activePreset.note}</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <SliderItem label="$b_{11}$" value={b11} min={-3} max={3} step={1} onChange={setB11} />
            <SliderItem label="$b_{12}$" value={b12} min={-3} max={3} step={1} onChange={setB12} />
            <SliderItem label="$b_{21}$" value={b21} min={-3} max={3} step={1} onChange={setB21} />
            <SliderItem label="$b_{22}$" value={b22} min={-3} max={3} step={1} onChange={setB22} />
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => applyPreset(activePreset)}
              className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface-muted px-2.5 py-1 text-xs font-medium text-foreground hover:border-primary transition-colors"
            >
              <RotateCcw className="h-3 w-3" />
              Скинути B
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-border bg-surface-muted/60 p-2.5 text-center">
              <div className="text-[11px] font-semibold text-muted-foreground mb-1">Добуток AB</div>
              <MathFormula display latex={matToLatex(matAB)} />
            </div>
            <div className="rounded-lg border border-border bg-surface-muted/60 p-2.5 text-center">
              <div className="text-[11px] font-semibold text-muted-foreground mb-1">Добуток BA</div>
              <MathFormula display latex={matToLatex(matBA)} />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 text-xs">
            <span
              className={`rounded-full px-2.5 py-1 font-semibold ${
                isCommuting
                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                  : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
              }`}
            >
              {isCommuting ? 'Комутують: AB = BA' : 'Не комутують: AB ≠ BA'}
            </span>
            {isIdentity && (
              <span className="rounded-full bg-primary-soft px-2.5 py-1 font-semibold text-primary">
                Знайдено обернену: AB = BA = E
              </span>
            )}
            {isZeroDiv && (
              <span className="rounded-full bg-amber-500/15 px-2.5 py-1 font-semibold text-amber-800 dark:text-amber-200">
                Дільники нуля: AB = 0 при A ≠ 0, B ≠ 0
              </span>
            )}
          </div>
        </div>

        <div className="lg:col-span-7 space-y-2">
          <Plot2D
            scene={{
              kind: '2d-linear-transform',
              matrix: matAB,
              testVec: [1, 1],
              showUnitCircleImage: false,
            }}
            step={2}
            height={240}
          />
          <p className="text-xs text-muted-foreground px-1">
            <MathText
              text={
                'Геометрична дія матриці $AB$ на вектор $\\vec{x} = (1; 1)$: коли $AB = E$ (тобто $B = A^{-1}$), образ $(AB)\\vec{x}$ точно збігається з $\\vec{x}$.'
              }
            />
          </p>
        </div>
      </div>
    </div>
  );
}
