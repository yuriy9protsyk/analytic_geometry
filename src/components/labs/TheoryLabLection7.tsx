import { useState } from 'react';
import { RotateCcw, Sliders } from 'lucide-react';
import type { LabMission } from '../../types/course';
import { MathFormula, MathText } from '../MathText';
import { Plot3D } from '../visuals/Plot3D';
import { LabMissionBanner } from './LabMissionBanner';

interface LabLection7Props {
  labId: 'm16-plane-pencil-lab' | 'm16-plane-norm-dist-lab';
  dark?: boolean;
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

export function TheoryLabLection7({
  labId,
  dark = false,
  mission,
  missionCompleted,
  onCompleteMission,
}: LabLection7Props) {
  // State for m16-plane-norm-dist-lab
  const [x0, setX0] = useState(3);
  const [y0, setY0] = useState(2);
  const [z0, setZ0] = useState(2);

  // State for m16-plane-pencil-lab
  const [alpha, setAlpha] = useState(1);
  const [beta, setBeta] = useState(1);

  if (labId === 'm16-plane-norm-dist-lab') {
    const raw = 2 * x0 + y0 + 2 * z0 - 6;
    const delta = Number((raw / 3).toFixed(2));
    const dist = Math.abs(delta);
    const onPlane = Math.abs(raw) === 0 ? 1 : 0;

    return (
      <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Sliders className="h-4 w-4 text-primary" />
            <span>Інтерактивна лабораторія: відхилення δ та відстань до площини</span>
          </div>
          <button
            type="button"
            onClick={() => {
              setX0(3);
              setY0(2);
              setZ0(2);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface-muted px-2.5 py-1 text-xs font-medium text-foreground hover:border-primary transition-colors"
          >
            <RotateCcw className="h-3 w-3" />
            Скинути (3; 2; 2)
          </button>
        </div>

        <LabMissionBanner
          mission={mission}
          completed={missionCompleted}
          onComplete={onCompleteMission}
          params={{ x0, y0, z0, onPlane, delta }}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-5 space-y-3">
            <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-1.5">
              <MathFormula display latex={'\\pi:\\; 2x + y + 2z - 6 = 0'} />
              <MathFormula
                display
                latex={'\\text{Нормалізовано: } \\frac{2}{3}x + \\frac{1}{3}y + \\frac{2}{3}z - 2 = 0'}
              />
            </div>

            <SliderItem label="Координата $x_0$" value={x0} min={-2} max={4} step={1} onChange={setX0} />
            <SliderItem label="Координата $y_0$" value={y0} min={-2} max={4} step={1} onChange={setY0} />
            <SliderItem label="Координата $z_0$" value={z0} min={-2} max={4} step={1} onChange={setZ0} />

            <div className="rounded-lg border border-border bg-surface-muted/60 p-3 space-y-2 text-xs">
              <MathFormula
                display
                latex={`\\delta = \\frac{2(${x0}) + (${y0}) + 2(${z0}) - 6}{3} = ${delta}, \\qquad d = |\\delta| = ${dist}`}
              />
              <div className="flex flex-wrap gap-2">
                <span
                  className={`rounded-full px-2.5 py-1 font-semibold ${
                    onPlane
                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                      : delta > 0
                      ? 'bg-primary-soft text-primary'
                      : 'bg-amber-500/15 text-amber-800 dark:text-amber-200'
                  }`}
                >
                  {onPlane
                    ? 'Точка M₀ лежить на площині π (δ = 0)'
                    : delta > 0
                    ? 'δ > 0: M₀ і O по різні сторони від π'
                    : 'δ < 0: M₀ і O по одну сторону від π'}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Plot3D
              scene={{
                kind: '3d-point-to-plane',
                A: 2,
                B: 1,
                C: 2,
                D: -6,
                point: [x0, y0, z0],
                pointLabel: 'M₀',
              }}
              height={250}
              dark={dark}
            />
          </div>
        </div>
      </div>
    );
  }

  // m16-plane-pencil-lab
  const isDegenerate = alpha === 0 && beta === 0;
  const A = isDegenerate ? 1 : alpha + beta;
  const B = isDegenerate ? 1 : alpha - beta;
  const C = isDegenerate ? 0 : beta;
  const D = isDegenerate ? -2 : -2 * alpha - beta;

  const dot = 1 * A + 1 * B;
  const nLen = Math.hypot(A, B, C) || 1;
  const cosPhi = dot / (Math.SQRT2 * nLen);
  const angleDeg = Math.round((Math.acos(Math.max(-1, Math.min(1, cosPhi))) * 180) / Math.PI);
  const isPerp = !isDegenerate && dot === 0 ? 1 : 0;

  return (
    <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Sliders className="h-4 w-4 text-primary" />
          <span>Інтерактивна лабораторія: пучок площин і кут між площинами</span>
        </div>
        <button
          type="button"
          onClick={() => {
            setAlpha(1);
            setBeta(1);
          }}
          className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface-muted px-2.5 py-1 text-xs font-medium text-foreground hover:border-primary transition-colors"
        >
          <RotateCcw className="h-3 w-3" />
          Скинути (α = 1, β = 1)
        </button>
      </div>

      <LabMissionBanner
        mission={mission}
        completed={missionCompleted}
        onComplete={onCompleteMission}
        params={{ alpha, beta, isPerp }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-5 space-y-3">
          <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-1.5">
            <MathFormula display latex={'\\pi_1:\\; x + y - 2 = 0'} />
            <MathFormula display latex={'\\pi_2:\\; x - y + z - 1 = 0'} />
          </div>

          <SliderItem label="Параметр $\alpha$" value={alpha} min={-2} max={2} step={1} onChange={setAlpha} />
          <SliderItem label="Параметр $\beta$" value={beta} min={-2} max={2} step={1} onChange={setBeta} />

          <div className="rounded-lg border border-border bg-surface-muted/60 p-3 space-y-2 text-xs">
            {isDegenerate ? (
              <div className="text-amber-800 dark:text-amber-200 font-semibold">
                <MathText text={'У Теоремі 4 потрібно $\\alpha^2 + \\beta^2 > 0$ (не обидва нулі).'} />
              </div>
            ) : (
              <>
                <MathFormula
                  display
                  latex={`\\pi:\\; ${A}x + (${B})y + (${C})z + (${D}) = 0`}
                />
                <MathFormula
                  display
                  latex={`(\\vec{n}_1, \\vec{n}) = ${dot}, \\qquad \\varphi \\approx ${angleDeg}^\\circ`}
                />
                <span
                  className={`inline-block rounded-full px-2.5 py-1 font-semibold ${
                    isPerp
                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                      : 'bg-primary-soft text-primary'
                  }`}
                >
                  {isPerp ? 'Площина пучка ⊥ π₁ (кут 90°)' : `Кут із π₁: ~${angleDeg}°`}
                </span>
              </>
            )}
          </div>
        </div>

        <div className="lg:col-span-7">
          <Plot3D
            scene={{
              kind: '3d-two-planes',
              p1: [1, 1, 0, -2],
              p2: [A, B, C, D],
              showNormals: true,
            }}
            height={250}
            dark={dark}
          />
        </div>
      </div>
    </div>
  );
}
