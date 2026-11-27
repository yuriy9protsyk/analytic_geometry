import { useState } from 'react';
import { Sliders } from 'lucide-react';
import { MathFormula, MathText } from '../MathText';
import { Plot2D } from '../visuals/Plot2D';
import type { LabMission, Visual2DScene } from '../../types/course';
import { LabMissionBanner } from './LabMissionBanner';

interface LabLection12Props {
  labId: 'm8-quad-form-lab' | 'm8-conic-reduction-lab';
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

function formatSignedTerm(coeff: number, symbol: string, isFirst: boolean): string {
  if (coeff === 0) return '';
  const abs = Math.abs(coeff);
  const sign = coeff < 0 ? (isFirst ? '-' : ' - ') : isFirst ? '' : ' + ';
  const numStr = abs === 1 ? '' : String(abs);
  return `${sign}${numStr}${symbol}`;
}

function formatQuadPoly(a11: number, a12: number, a22: number): string {
  const parts: string[] = [];
  if (a11 !== 0) parts.push(formatSignedTerm(a11, 'x^2', parts.length === 0));
  if (a12 !== 0) parts.push(formatSignedTerm(2 * a12, 'xy', parts.length === 0));
  if (a22 !== 0) parts.push(formatSignedTerm(a22, 'y^2', parts.length === 0));
  return parts.length > 0 ? parts.join('') : '0';
}

const REDUCTION_PRESETS = [
  {
    id: 'ex1',
    label: 'Приклад 1 (Гіпербола)',
    originalEq: '4xy + 3y^2 + 16x + 12y - 36 = 0',
    matrixLatex: 'A = \\begin{pmatrix} 0 & 2 \\\\ 2 & 3 \\end{pmatrix},\\quad \\lambda_1 = 4,\\; \\lambda_2 = -1',
    rotationEq: '4u\'^2 - v\'^2 + \\frac{40}{\\sqrt{5}}u\' - \\frac{20}{\\sqrt{5}}v\' - 36 = 0',
    canonicalEq: '\\frac{u^2}{9} - \\frac{v^2}{36} = 1',
    angleInfo: '\\varphi = \\operatorname{arctg} 2 \\approx 63{,}4^\\circ',
    originInfo: 'O\'(-\\sqrt{5};\\, -2\\sqrt{5})_{Ou\'v\'} = O\'(3;\\, -4)_{Oxy}',
    scene: {
      kind: '2d-conic-transform' as const,
      curveType: 'hyperbola' as const,
      phiDeg: 63.4349,
      originInPrime: [-Math.sqrt(5), -2 * Math.sqrt(5)] as [number, number],
      a: 3,
      b: 6,
      showIntermediateAxes: true,
      showCanonicalAxes: true,
      showFeatures: true,
    },
  },
  {
    id: 'ex2',
    label: 'Приклад 2 (Парабола)',
    originalEq: '9x^2 - 24xy + 16y^2 - 20x + 110y - 50 = 0',
    matrixLatex: 'A = \\begin{pmatrix} 9 & -12 \\\\ -12 & 16 \\end{pmatrix},\\quad \\lambda_1 = 0,\\; \\lambda_2 = 25',
    rotationEq: '25v\'^2 - 50u\' - 100v\' - 50 = 0 \\iff v\'^2 - 2u\' - 4v\' - 2 = 0',
    canonicalEq: 'v^2 = 2u\\quad (p = 1)',
    angleInfo: '\\varphi = \\pi + \\operatorname{arctg}\\frac{3}{4} \\approx 216{,}87^\\circ',
    originInfo: 'O\'(-3;\\, 2)_{Ou\'v\'} = O\'(3{,}6;\\, 0{,}2)_{Oxy}',
    scene: {
      kind: '2d-conic-transform' as const,
      curveType: 'parabola' as const,
      phiDeg: 216.8699,
      originInPrime: [-3, 2] as [number, number],
      p: 1,
      showIntermediateAxes: true,
      showCanonicalAxes: true,
      showFeatures: true,
    },
  },
  {
    id: 'ex3',
    label: 'Повернутий еліпс (45°)',
    originalEq: '5x^2 - 8xy + 5y^2 - 2x - 2y - 7 = 0',
    matrixLatex: 'A = \\begin{pmatrix} 5 & -4 \\\\ -4 & 5 \\end{pmatrix},\\quad \\lambda_1 = 1,\\; \\lambda_2 = 9',
    rotationEq: 'u\'^2 + 9v\'^2 - 2\\sqrt{2}u\' - 7 = 0',
    canonicalEq: '\\frac{u^2}{9} + \\frac{v^2}{1} = 1\\quad (a = 3,\\; b = 1)',
    angleInfo: '\\varphi = 45^\\circ',
    originInfo: 'O\'(\\sqrt{2};\\, 0)_{Ou\'v\'} = O\'(1;\\, 1)_{Oxy}',
    scene: {
      kind: '2d-conic-transform' as const,
      curveType: 'ellipse' as const,
      phiDeg: 45,
      originInPrime: [Math.SQRT2, 0] as [number, number],
      a: 3,
      b: 1,
      showIntermediateAxes: true,
      showCanonicalAxes: true,
      showFeatures: true,
    },
  },
] as const;

export function TheoryLabLection12({
  labId,
  mission,
  missionCompleted,
  onCompleteMission,
}: LabLection12Props) {
  // Lab 1 state: binary quadratic form f(x, y) = a11 x^2 + 2 a12 xy + a22 y^2
  const [a11, setA11] = useState(0);
  const [a12, setA12] = useState(2);
  const [a22, setA22] = useState(3);

  // Lab 2 state: step-by-step conic reduction
  const [presetId, setPresetId] = useState<'ex1' | 'ex2' | 'ex3'>('ex1');
  const [stage, setStage] = useState<1 | 2 | 3>(3);

  if (labId === 'm8-quad-form-lab') {
    const trace = a11 + a22;
    const det = a11 * a22 - a12 * a12;
    const disc = Math.sqrt((a11 - a22) * (a11 - a22) + 4 * a12 * a12);
    const l1 = (trace + disc) / 2;
    const l2 = (trace - disc) / 2;

    let phiDeg = 0;
    if (Math.abs(a12) < 1e-6) {
      phiDeg = a11 >= a22 ? 0 : 90;
    } else {
      phiDeg = ((0.5 * Math.atan2(2 * a12, a11 - a22)) * 180) / Math.PI;
    }

    const fmtNum = (val: number) => {
      const rounded = Math.abs(val) < 1e-6 ? 0 : val;
      return Number.isInteger(Number(rounded.toFixed(2)))
        ? String(Math.round(rounded))
        : rounded.toFixed(2);
    };

    let displayL1 = l1;
    let displayL2 = l2;
    let displayPhiDeg = phiDeg;
    if (
      Math.abs(det) <= 1e-5 &&
      (a11 !== 0 || a12 !== 0 || a22 !== 0) &&
      Math.abs(l1) > Math.abs(l2)
    ) {
      displayL1 = 0;
      displayL2 = l1;
      displayPhiDeg = phiDeg + 90;
    }
    displayPhiDeg = ((displayPhiDeg % 180) + 180) % 180;
    if (Math.abs(displayPhiDeg - 180) < 1e-6) displayPhiDeg = 0;

    // Build representative level-curve scene for f(x, y) = const
    let curveTypeLabel = 'Нульова форма';
    let levelCaption = 'Усі коефіцієнти дорівнюють нулю';
    let scene: Visual2DScene = {
      kind: '2d-conic-transform',
      curveType: 'point',
      phiDeg: 0,
      originInPrime: [0, 0],
      showIntermediateAxes: false,
      showCanonicalAxes: false,
      showFeatures: false,
    };

    const clampAxis = (v: number) => Math.max(0.7, Math.min(5.2, v));

    if (a11 !== 0 || a12 !== 0 || a22 !== 0) {
      if (det > 1e-5) {
        curveTypeLabel = displayL1 > 0 ? 'Еліптичний тип (додатно визначена)' : 'Еліптичний тип (від’ємно визначена)';
        const levelVal = displayL1 > 0 ? 9 : -9;
        levelCaption = `Лінія рівня f(x, y) = ${levelVal} (еліпс у головних осях Ou'v')`;
        scene = {
          kind: '2d-conic-transform',
          curveType: 'ellipse',
          phiDeg: displayPhiDeg,
          originInPrime: [0, 0],
          a: clampAxis(3 / Math.sqrt(Math.abs(displayL1))),
          b: clampAxis(3 / Math.sqrt(Math.abs(displayL2))),
          showIntermediateAxes: true,
          showCanonicalAxes: false,
          showFeatures: true,
        };
      } else if (det < -1e-5) {
        curveTypeLabel = 'Гіперболічний тип (знакозмінна, λ₁·λ₂ < 0)';
        levelCaption = `Лінія рівня f(x, y) = 4 (гіпербола в головних осях Ou'v')`;
        scene = {
          kind: '2d-conic-transform',
          curveType: 'hyperbola',
          phiDeg: displayPhiDeg,
          originInPrime: [0, 0],
          a: clampAxis(2 / Math.sqrt(Math.abs(displayL1))),
          b: clampAxis(2 / Math.sqrt(Math.abs(displayL2))),
          showIntermediateAxes: true,
          showCanonicalAxes: false,
          showFeatures: true,
        };
      } else {
        curveTypeLabel = 'Параболічний / вироджений тип (det A = 0)';
        const nonZeroL = Math.abs(displayL1) > Math.abs(displayL2) ? displayL1 : displayL2;
        levelCaption = `Лінія рівня f(x, y) = ${nonZeroL > 0 ? '4' : '-4'} (пара паралельних прямих)`;
        scene = {
          kind: '2d-conic-transform',
          curveType: 'pair-parallel',
          phiDeg: displayPhiDeg,
          originInPrime: [0, 0],
          a: clampAxis(2 / Math.sqrt(Math.abs(nonZeroL))),
          showIntermediateAxes: true,
          showCanonicalAxes: false,
          showFeatures: false,
        };
      }
    }

    const quadPoly = formatQuadPoly(a11, a12, a22);

    return (
      <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Sliders className="h-4 w-4 text-primary" />
            <span>
              <MathText text={'Інтерактивна лабораторія: квадратична форма $f(x,y)$ і симетрична матриця $A$'} />
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'p1', label: 'Приклад 1 (4xy+3y²)', v: [0, 2, 3] },
                { id: 'p2', label: 'Еліпс (5x²−6xy+5y²)', v: [5, -3, 5] },
                { id: 'p3', label: 'Вироджена (det=0)', v: [1, 2, 4] },
              ] as const
            ).map((pr) => (
              <button
                key={pr.id}
                type="button"
                onClick={() => {
                  setA11(pr.v[0]);
                  setA12(pr.v[1]);
                  setA22(pr.v[2]);
                }}
                className="rounded-lg bg-surface-muted px-2.5 py-1 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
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
          params={{ a11, a12, a22, det, l1: displayL1, l2: displayL2, phiDeg: displayPhiDeg }}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-7 space-y-1.5">
            <Plot2D scene={scene} step={99} height={295} />
            <p className="text-[11px] text-muted-foreground text-center">{levelCaption}</p>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <SliderItem label="Коефіцієнт $a_{11}$ при $x^2$" value={a11} min={-5} max={5} onChange={setA11} />
            <SliderItem
              label="Півкоефіцієнт $a_{12}$ (у формулі $2a_{12}xy$)"
              value={a12}
              min={-5}
              max={5}
              onChange={setA12}
            />
            <SliderItem label="Коефіцієнт $a_{22}$ при $y^2$" value={a22} min={-5} max={5} onChange={setA22} />

            <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-2">
              <MathFormula display latex={`f(x, y) = ${quadPoly}`} />
              <MathFormula
                display
                latex={`A = \\begin{pmatrix} ${a11} & ${a12} \\\\ ${a12} & ${a22} \\end{pmatrix},\\quad \\det A = ${det}`}
              />
              <MathFormula
                display
                latex={`\\tilde{f}(u', v') = ${fmtNum(displayL1)}u'^2 ${displayL2 < 0 ? '-' : '+'} ${fmtNum(
                  Math.abs(displayL2)
                )}v'^2`}
              />
              <div className="pt-1 border-t border-border/60 space-y-0.5 text-muted-foreground">
                <p>
                  <strong className="text-foreground">Тип:</strong> {curveTypeLabel}
                </p>
                <p>
                  <MathFormula
                    latex={`\\lambda_1 = ${fmtNum(displayL1)},\\; \\lambda_2 = ${fmtNum(
                      displayL2
                    )},\\; \\varphi \\approx ${displayPhiDeg.toFixed(1)}^\\circ`}
                  />
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Lab 2: m8-conic-reduction-lab (Step-by-step rotation Oxy -> Ou'v' -> O'uv)
  const preset = REDUCTION_PRESETS.find((p) => p.id === presetId) ?? REDUCTION_PRESETS[0];

  return (
    <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Sliders className="h-4 w-4 text-primary" />
          <span>
            <MathText text={"Інтерактивна лабораторія: 3 системи координат ($Oxy \\to Ou'v' \\to O'uv$)"} />
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {REDUCTION_PRESETS.map((pr) => (
            <button
              key={pr.id}
              type="button"
              onClick={() => {
                setPresetId(pr.id);
                setStage(3);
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
        params={{ preset: presetId, stage }}
      />

      {/* Stage switcher */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {(
          [
            { id: 1, label: '1. Поворот Oxy → Ou′v′', desc: 'Ортогональна матриця Q' },
            { id: 2, label: '2. Перенесення Ou′v′ → O′uv', desc: 'Виділення повних квадратів' },
            { id: 3, label: '3. Канонічна крива', desc: 'Фокуси, асимптоти / директриса' },
          ] as const
        ).map((st) => (
          <button
            key={st.id}
            type="button"
            onClick={() => setStage(st.id)}
            className={`rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
              stage === st.id
                ? 'border-primary bg-primary-soft text-foreground font-semibold'
                : 'border-border bg-surface-muted/60 text-muted-foreground hover:text-foreground'
            }`}
          >
            <div>{st.label}</div>
            <div className="text-[11px] opacity-80 font-normal">{st.desc}</div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-7">
          <Plot2D scene={preset.scene} step={stage} height={310} />
        </div>

        <div className="lg:col-span-5 space-y-2.5 text-xs">
          <div className="rounded-lg bg-surface-muted p-3 space-y-1">
            <div className="font-semibold text-muted-foreground">Початкове рівняння в Oxy:</div>
            <MathFormula display latex={preset.originalEq} />
          </div>

          <div
            className={`rounded-lg p-3 space-y-1 border transition-colors ${
              stage === 1 ? 'border-amber-500/60 bg-amber-50/70 dark:bg-amber-950/30' : 'border-transparent bg-surface-muted'
            }`}
          >
            <div className="font-semibold text-amber-700 dark:text-amber-300">
              Етап 1 (поворот, пунктирні осі Ou&apos;v&apos;):
            </div>
            <MathFormula display latex={preset.matrixLatex} />
            <MathFormula display latex={preset.angleInfo} />
          </div>

          <div
            className={`rounded-lg p-3 space-y-1 border transition-colors ${
              stage === 2 ? 'border-blue-500/60 bg-blue-50/70 dark:bg-blue-950/30' : 'border-transparent bg-surface-muted'
            }`}
          >
            <div className="font-semibold text-blue-700 dark:text-blue-300">
              Етап 2 (перенесення, сині осі O&apos;uv):
            </div>
            <MathFormula display latex={preset.rotationEq} />
            <MathFormula display latex={preset.originInfo} />
          </div>

          <div
            className={`rounded-lg p-3 space-y-1 border transition-colors ${
              stage === 3 ? 'border-primary/60 bg-primary-soft' : 'border-transparent bg-surface-muted'
            }`}
          >
            <div className="font-semibold text-primary">Етап 3 (канонічний вигляд):</div>
            <MathFormula display latex={preset.canonicalEq} />
          </div>
        </div>
      </div>
    </div>
  );
}
