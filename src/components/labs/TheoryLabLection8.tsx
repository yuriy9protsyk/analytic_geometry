import { useState } from 'react';
import { RotateCcw, Sliders } from 'lucide-react';
import type { LabMission } from '../../types/course';
import { MathFormula, MathText } from '../MathText';
import { Plot3D } from '../visuals/Plot3D';
import { LabMissionBanner } from './LabMissionBanner';

interface LabLection8Props {
  labId: 'm17-line-plane-lab' | 'm17-skew-lines-lab';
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

export function TheoryLabLection8({
  labId,
  dark = false,
  mission,
  missionCompleted,
  onCompleteMission,
}: LabLection8Props) {
  // State for m17-line-plane-lab
  const [l, setL] = useState(2);
  const [m, setM] = useState(1);
  const [x1, setX1] = useState(0);

  // State for m17-skew-lines-lab
  const [h, setH] = useState(2);
  const [b, setB] = useState(0);

  if (labId === 'm17-line-plane-lab') {
    const dot = l + 1 + m;
    const qLen = Math.hypot(l, 1, m);
    const sinPhi = Math.min(1, Math.abs(dot) / (Math.sqrt(3) * qLen));
    const angleDeg = Math.round((Math.asin(sinPhi) * 180) / Math.PI);
    const isParallel = dot === 0;
    const pointOnPlane = x1 + 1 + 1 - 3 === 0;
    const isContained = isParallel && pointOnPlane ? 1 : 0;
    const isPerp = l === 1 && m === 1 ? 1 : 0;

    const tHit = !isParallel ? (1 - x1) / dot : 0;
    const hitPoint: [number, number, number] | undefined = !isParallel
      ? [x1 + l * tHit, 1 + tHit, 1 + m * tHit]
      : undefined;

    return (
      <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Sliders className="h-4 w-4 text-primary" />
            <span>Інтерактивна лабораторія: пряма і площина в ℝ³</span>
          </div>
          <button
            type="button"
            onClick={() => {
              setL(2);
              setM(1);
              setX1(0);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface-muted px-2.5 py-1 text-xs font-medium text-foreground hover:border-primary transition-colors"
          >
            <RotateCcw className="h-3 w-3" />
            Скинути
          </button>
        </div>

        <LabMissionBanner
          mission={mission}
          completed={missionCompleted}
          onComplete={onCompleteMission}
          params={{ l, m, x1, isContained, isPerp }}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-5 space-y-3">
            <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-1.5">
              <MathFormula display latex={'\\pi:\\; x + y + z - 3 = 0 \\quad (\\vec{n} = (1;\\, 1;\\, 1))'} />
              <MathFormula
                display
                latex={`L:\\; M_1(${x1};\\, 1;\\, 1), \\quad \\vec{q} = (${l};\\, 1;\\, ${m})`}
              />
            </div>

            <SliderItem label="Компонента $l$ вектора $\vec{q}$" value={l} min={-2} max={3} step={1} onChange={setL} />
            <SliderItem label="Компонента $m$ вектора $\vec{q}$" value={m} min={-2} max={3} step={1} onChange={setM} />
            <SliderItem label="Координата $x_1$ точки $M_1$" value={x1} min={-1} max={3} step={1} onChange={setX1} />

            <div className="rounded-lg border border-border bg-surface-muted/60 p-3 space-y-2 text-xs">
              <MathFormula
                display
                latex={`(\\vec{n}, \\vec{q}) = ${dot}, \\qquad \\varphi \\approx ${angleDeg}^\\circ`}
              />
              <span
                className={`inline-block rounded-full px-2.5 py-1 font-semibold ${
                  isContained
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                    : isParallel
                    ? 'bg-amber-500/15 text-amber-800 dark:text-amber-200'
                    : isPerp
                    ? 'bg-primary-soft text-primary'
                    : 'bg-surface border border-border text-foreground'
                }`}
              >
                {isContained
                  ? 'Пряма повністю лежить у площині π'
                  : isParallel
                  ? 'Пряма паралельна до π (M₁ ∉ π)'
                  : isPerp
                  ? 'Пряма перпендикулярна до π (90°)'
                  : `Перетинає π під кутом ~${angleDeg}°`}
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Plot3D
              scene={{
                kind: '3d-line-and-plane',
                plane: [1, 1, 1, -3],
                lineP0: [x1, 1, 1],
                lineS: [l, 1, m],
                intersectionPoint: hitPoint,
              }}
              height={250}
              dark={dark}
            />
          </div>
        </div>
      </div>
    );
  }

  // m17-skew-lines-lab
  const crossLen = Math.hypot(0, -b, 1);
  const dist = Number((Math.abs(h) / crossLen).toFixed(2));
  const isIntersecting = h === 0 ? 1 : 0;

  return (
    <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Sliders className="h-4 w-4 text-primary" />
          <span>Інтерактивна лабораторія: мимобіжні прямі та відстань d</span>
        </div>
        <button
          type="button"
          onClick={() => {
            setH(2);
            setB(0);
          }}
          className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface-muted px-2.5 py-1 text-xs font-medium text-foreground hover:border-primary transition-colors"
        >
          <RotateCcw className="h-3 w-3" />
          Скинути (h = 2, b = 0)
        </button>
      </div>

      <LabMissionBanner
        mission={mission}
        completed={missionCompleted}
        onComplete={onCompleteMission}
        params={{ h, b, isIntersecting, dist }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-5 space-y-3">
          <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-1.5">
            <MathFormula display latex={'L_1:\\; M_1(0; 0; 0), \\quad \\vec{q}_1 = (1; 0; 0)'} />
            <MathFormula display latex={`L_2:\\; M_2(0; 0; ${h}), \\quad \\vec{q}_2 = (0; 1; ${b})`} />
          </div>

          <SliderItem label="Висота $h$ прямої $L_2$ над $Ox$" value={h} min={0} max={3} step={0.5} onChange={setH} />
          <SliderItem label="Нахил $b$ вектора $\vec{q}_2$" value={b} min={-2} max={2} step={1} onChange={setB} />

          <div className="rounded-lg border border-border bg-surface-muted/60 p-3 space-y-2 text-xs">
            <MathFormula
              display
              latex={`|\\overrightarrow{M_1M_2}\\cdot\\vec{q}_1\\cdot\\vec{q}_2| = ${Math.abs(h)}, \\quad |[\\vec{q}_1, \\vec{q}_2]| = \\sqrt{${1 + b * b}}`}
            />
            <MathFormula
              display
              latex={`d = \\frac{${Math.abs(h)}}{\\sqrt{${1 + b * b}}} \\approx ${dist}`}
            />
            <span
              className={`inline-block rounded-full px-2.5 py-1 font-semibold ${
                isIntersecting
                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                  : 'bg-primary-soft text-primary'
              }`}
            >
              {isIntersecting
                ? 'Компланарні: прямі перетинаються в O (d = 0)'
                : `Мимобіжні прямі (відстань d ≈ ${dist})`}
            </span>
          </div>
        </div>

        <div className="lg:col-span-7">
          <Plot3D
            scene={{
              kind: '3d-line',
              p0: [0, 0, 0],
              s: [1, 0, 0],
              secondLine: {
                p0: [0, 0, h],
                s: [0, 1, b],
              },
            }}
            height={250}
            dark={dark}
          />
        </div>
      </div>
    </div>
  );
}
