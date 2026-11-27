import { useState } from 'react';
import { Sliders } from 'lucide-react';
import type { LabMission } from '../../types/course';
import { MathFormula, MathText } from '../MathText';
import { Plot2D } from '../visuals/Plot2D';
import { LabMissionBanner } from './LabMissionBanner';

interface LabLection11Props {
  labId: 'm7-eigen-2d' | 'm7-orth-sym-lab';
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

const PRESETS = [
  {
    id: 'ex1',
    label: 'Приклад 1',
    matrix: [
      [3, 2],
      [1, 2],
    ] as [[number, number], [number, number]],
    eigs: [
      { vec: [-1, 1] as [number, number], lambda: 1, label: 'x⁽¹⁾' },
      { vec: [2, 1] as [number, number], lambda: 4, label: 'x⁽²⁾' },
    ],
    defaultAngle: 26.5,
  },
  {
    id: 'ex3',
    label: 'Приклад 3',
    matrix: [
      [2, 1],
      [3, 4],
    ] as [[number, number], [number, number]],
    eigs: [
      { vec: [1, -1] as [number, number], lambda: 1, label: 'x⁽¹⁾' },
      { vec: [1, 3] as [number, number], lambda: 5, label: 'x⁽²⁾' },
    ],
    defaultAngle: 71.5,
  },
  {
    id: 'ex5',
    label: 'Приклад 5 (симет.)',
    matrix: [
      [1, 2],
      [2, -2],
    ] as [[number, number], [number, number]],
    eigs: [
      { vec: [2, 1] as [number, number], lambda: 2, label: 'x⁽¹⁾' },
      { vec: [1, -2] as [number, number], lambda: -3, label: 'x⁽²⁾' },
    ],
    defaultAngle: 26.5,
  },
] as const;

export function TheoryLabLection11({
  labId,
  mission,
  missionCompleted,
  onCompleteMission,
}: LabLection11Props) {
  const [presetId, setPresetId] = useState<'ex1' | 'ex3' | 'ex5'>('ex1');
  const [angleDeg, setAngleDeg] = useState(45);

  const [mode, setMode] = useState<'sym' | 'orth'>('sym');
  const [rotPhi, setRotPhi] = useState(45);
  const [symAlpha, setSymAlpha] = useState(25);

  if (labId === 'm7-eigen-2d') {
    const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];
    const [[a11, a12], [a21, a22]] = preset.matrix;
    const rad = (angleDeg * Math.PI) / 180;
    const tx = Number((1.5 * Math.cos(rad)).toFixed(2));
    const ty = Number((1.5 * Math.sin(rad)).toFixed(2));
    const ax = a11 * tx + a12 * ty;
    const ay = a21 * tx + a22 * ty;

    const cross = Math.abs(tx * ay - ty * ax);
    const denom = Math.hypot(tx, ty) * Math.hypot(ax, ay) || 1;
    const isEigen = cross / denom < 0.06;
    const lambdaEst = isEigen ? (ax * tx + ay * ty) / (tx * tx + ty * ty) : null;

    return (
      <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Sliders className="h-4 w-4 text-primary" />
            <span>
              <MathText text={'Інтерактивна лабораторія: злови власний вектор ($A\\vec{x} = \\lambda\\vec{x}$)'} />
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {PRESETS.map((pr) => (
              <button
                key={pr.id}
                type="button"
                onClick={() => {
                  setPresetId(pr.id);
                  setAngleDeg(45);
                }}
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
            angleDeg,
            isEigen: isEigen ? 1 : 0,
            lambda: lambdaEst ?? 0,
          }}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-7">
            <Plot2D
              scene={{
                kind: '2d-linear-transform',
                matrix: preset.matrix,
                testVec: [tx, ty],
                eigenVectors: [...preset.eigs],
                showUnitCircleImage: false,
              }}
              step={2}
              height={295}
            />
          </div>
          <div className="lg:col-span-5 space-y-3">
            <div className="rounded-lg bg-surface-muted p-3 text-xs">
              <MathFormula
                display
                latex={`A = \\begin{pmatrix} ${a11} & ${a12} \\\\ ${a21} & ${a22} \\end{pmatrix}`}
              />
            </div>

            <SliderItem
              label="Напрям вектора $\vec{x}$ (кут у градусах)"
              value={angleDeg}
              min={-180}
              max={180}
              step={1}
              onChange={setAngleDeg}
            />

            <div className="flex flex-wrap gap-1.5">
              {preset.eigs.map((ev) => {
                const targetAngle = Math.round((Math.atan2(ev.vec[1], ev.vec[0]) * 180) / Math.PI);
                return (
                  <button
                    key={ev.label}
                    type="button"
                    onClick={() => setAngleDeg(targetAngle)}
                    className="rounded-lg border border-border bg-surface-muted px-2.5 py-1 text-xs font-medium text-foreground hover:border-primary transition-colors"
                  >
                    Навести на {ev.label} (λ = {ev.lambda})
                  </button>
                );
              })}
            </div>

            <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-1.5">
              <p className="text-muted-foreground">
                <MathFormula latex={`\\vec{x} = (${tx.toFixed(2)};\\, ${ty.toFixed(2)})`} />
              </p>
              <p className="text-muted-foreground">
                <MathFormula latex={`A\\vec{x} = (${ax.toFixed(2)};\\, ${ay.toFixed(2)})`} />
              </p>
              {isEigen && lambdaEst !== null ? (
                <p className="font-bold text-emerald-700 dark:text-emerald-300">
                  Збіг напрямів! Це власний вектор із <MathFormula latex={`\\lambda \\approx ${lambdaEst.toFixed(1)}`} />!
                </p>
              ) : (
                <p className="text-muted-foreground">
                  Обертайте вектор <MathFormula latex="\vec{x}" />, доки <MathFormula latex="A\vec{x}" /> не ляже точно на ту саму пряму!
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // m7-orth-sym-lab: Orthogonal vs Symmetric transformation geometry
  const rad = (rotPhi * Math.PI) / 180;
  const orthMatrix: [[number, number], [number, number]] = [
    [Number(Math.cos(rad).toFixed(3)), Number((-Math.sin(rad)).toFixed(3))],
    [Number(Math.sin(rad).toFixed(3)), Number(Math.cos(rad).toFixed(3))],
  ];
  const symMatrix: [[number, number], [number, number]] = [
    [1, 2],
    [2, -2],
  ];
  const activeMatrix = mode === 'orth' ? orthMatrix : symMatrix;
  const vAng = (symAlpha * Math.PI) / 180;
  const vx = Math.cos(vAng);
  const vy = Math.sin(vAng);
  const ax = activeMatrix[0][0] * vx + activeMatrix[0][1] * vy;
  const ay = activeMatrix[1][0] * vx + activeMatrix[1][1] * vy;

  return (
    <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Sliders className="h-4 w-4 text-primary" />
          <span>Інтерактивна лабораторія: ортогональне vs симетричне перетворення</span>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setMode('sym')}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
              mode === 'sym'
                ? 'bg-primary text-primary-foreground'
                : 'bg-surface-muted text-muted-foreground hover:text-foreground'
            }`}
          >
            Симетричне (Приклад 5)
          </button>
          <button
            type="button"
            onClick={() => setMode('orth')}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
              mode === 'orth'
                ? 'bg-primary text-primary-foreground'
                : 'bg-surface-muted text-muted-foreground hover:text-foreground'
            }`}
          >
            Ортогональне (поворот)
          </button>
        </div>
      </div>

      <LabMissionBanner
        mission={mission}
        completed={missionCompleted}
        onComplete={onCompleteMission}
        params={{ mode, rotPhi, symAlpha, normX: Math.hypot(vx, vy), normAx: Math.hypot(ax, ay) }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-7">
          <Plot2D
            scene={{
              kind: '2d-linear-transform',
              matrix: activeMatrix,
              testVec: [vx, vy],
              eigenVectors:
                mode === 'sym'
                  ? [
                      { vec: [2, 1], lambda: 2, label: 'x⁽¹⁾' },
                      { vec: [1, -2], lambda: -3, label: 'x⁽²⁾' },
                    ]
                  : undefined,
              showUnitCircleImage: true,
            }}
            step={2}
            height={295}
          />
        </div>
        <div className="lg:col-span-5 space-y-3">
          {mode === 'orth' ? (
            <SliderItem
              label="Кут ортогонального повороту $\varphi$ (°)"
              value={rotPhi}
              min={-180}
              max={180}
              step={15}
              onChange={setRotPhi}
            />
          ) : (
            <SliderItem
              label="Кут одиничного вектора $\vec{x}$ (°)"
              value={symAlpha}
              min={-180}
              max={180}
              step={5}
              onChange={setSymAlpha}
            />
          )}

          <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-1.5 leading-relaxed">
            {mode === 'orth' ? (
              <>
                <MathFormula
                  display
                  latex={`A = \\begin{pmatrix} ${orthMatrix[0][0].toFixed(2)} & ${orthMatrix[0][1].toFixed(
                    2
                  )} \\\\ ${orthMatrix[1][0].toFixed(2)} & ${orthMatrix[1][1].toFixed(2)} \\end{pmatrix},\\; \\det A = 1`}
                />
                <p className="text-muted-foreground">
                  <MathFormula latex={`\\|\\vec{x}\\| = ${Math.hypot(vx, vy).toFixed(2)}`} />,{' '}
                  <MathFormula latex={`\\|A\\vec{x}\\| = ${Math.hypot(ax, ay).toFixed(2)}`} /> — одиничне коло переходить точно в себе (Теорема 3)!
                </p>
              </>
            ) : (
              <>
                <MathFormula
                  display
                  latex={'A = \\begin{pmatrix} 1 & 2 \\\\ 2 & -2 \\end{pmatrix},\\; A^T = A,\\; \\lambda_1 = 2,\\; \\lambda_2 = -3'}
                />
                <p className="text-muted-foreground">
                  Симетрична матриця розтягує одиничне коло в еліпс із півосями <MathFormula latex="|\lambda_1|=2" /> та{' '}
                  <MathFormula latex="|\lambda_2|=3" /> вздовж <strong className="text-foreground">перпендикулярних</strong> власних векторів{' '}
                  <MathFormula latex="\vec{x}^{(1)} \perp \vec{x}^{(2)}" />!
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
