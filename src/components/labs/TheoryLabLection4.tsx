import { useState } from 'react';
import { RotateCcw, Sliders } from 'lucide-react';
import type { LabMission } from '../../types/course';
import { MathFormula, MathText } from '../MathText';
import { Plot2D } from '../visuals/Plot2D';
import { LabMissionBanner } from './LabMissionBanner';

interface LabLection4Props {
  labId: 'm14-dot-proj-lab' | 'm14-cross-area-lab';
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

export function TheoryLabLection4({
  labId,
  mission,
  missionCompleted,
  onCompleteMission,
}: LabLection4Props) {
  // State for m14-dot-proj-lab
  const [bx, setBx] = useState(3);
  const [by, setBy] = useState(4);

  // State for m14-cross-area-lab
  const [ax, setAx] = useState(3);
  const [ay, setAy] = useState(0);
  const [cbx, setCbx] = useState(1);
  const [cby, setCby] = useState(2);

  if (labId === 'm14-dot-proj-lab') {
    const vecAx = 4;
    const vecAy = 0;
    const dot = vecAx * bx + vecAy * by;
    const lenB = Math.hypot(bx, by);
    const cosPhi = lenB > 1e-9 ? dot / (4 * lenB) : 0;
    const angleDeg = lenB > 1e-9 ? Math.round((Math.acos(Math.max(-1, Math.min(1, cosPhi))) * 180) / Math.PI) : 0;
    const isOrthogonal = bx === 0 && by !== 0 ? 1 : 0;

    return (
      <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Sliders className="h-4 w-4 text-primary" />
            <span>Інтерактивна лабораторія: скалярний добуток, кут і проекція на вісь</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                setBx(3);
                setBy(4);
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface-muted px-2.5 py-1 text-xs font-medium text-foreground hover:border-primary transition-colors"
            >
              <RotateCcw className="h-3 w-3" />
              Скинути (3; 4)
            </button>
          </div>
        </div>

        <LabMissionBanner
          mission={mission}
          completed={missionCompleted}
          onComplete={onCompleteMission}
          params={{ bx, by, dot, isOrthogonal }}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-5 space-y-3">
            <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-1.5">
              <MathFormula
                display
                latex={`\\vec{a} = (4;\\, 0), \\qquad \\vec{b} = (${bx};\\, ${by})`}
              />
            </div>

            <SliderItem label="Координата $b_x$ (проекція на $\vec{a}$)" value={bx} min={-4} max={4} step={1} onChange={setBx} />
            <SliderItem label="Координата $b_y$" value={by} min={-4} max={4} step={1} onChange={setBy} />

            <div className="rounded-lg border border-border bg-surface-muted/60 p-3 space-y-2 text-xs">
              <MathFormula
                display
                latex={`(\\vec{a}, \\vec{b}) = 4 \\cdot (${bx}) + 0 \\cdot (${by}) = ${dot}`}
              />
              <MathFormula
                display
                latex={`\\operatorname{pr}_{\\vec{a}}\\vec{b} = ${bx}, \\qquad |\\vec{b}| = ${lenB.toFixed(2)}, \\qquad \\varphi \\approx ${angleDeg}^\\circ`}
              />
              <div className="flex flex-wrap gap-2">
                <span
                  className={`rounded-full px-2.5 py-1 font-semibold ${
                    isOrthogonal
                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                      : dot > 0
                      ? 'bg-primary-soft text-primary'
                      : dot < 0
                      ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                      : 'bg-amber-500/15 text-amber-800 dark:text-amber-200'
                  }`}
                >
                  {isOrthogonal
                    ? 'Ортогональні: (a, b) = 0, кут 90°'
                    : dot > 0
                    ? 'Гострий кут: проекція додатна'
                    : dot < 0
                    ? 'Тупий кут: проекція від’ємна'
                    : 'Нульовий вектор b'}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-2">
            <Plot2D
              scene={{
                kind: '2d-euclidean-vectors',
                x: [4, 0],
                y: [bx, by],
                showSum: true,
              }}
              step={2}
              height={240}
            />
            <p className="text-xs text-muted-foreground px-1">
              <MathText
                text={
                  'Оскільки $\\vec{a} = (4; 0)$ напрямлений уздовж $Ox$, проекція $\\operatorname{pr}_{\\vec{a}}\\vec{b}$ дорівнює абсцисі $b_x$, а при $b_x = 0$ ($b_y \\ne 0$) вектори ортогональні.'
                }
              />
            </p>
          </div>
        </div>
      </div>
    );
  }

  // m14-cross-area-lab
  const cz = ax * cby - ay * cbx;
  const area = Math.abs(cz);
  const nonZeroBoth = (ax !== 0 || ay !== 0) && (cbx !== 0 || cby !== 0);
  const isCollinear = cz === 0 && nonZeroBoth ? 1 : 0;

  return (
    <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Sliders className="h-4 w-4 text-primary" />
          <span>Інтерактивна лабораторія: векторний добуток і площа паралелограма</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setAx(3);
              setAy(0);
              setCbx(1);
              setCby(2);
            }}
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
        params={{ ax, ay, bx: cbx, by: cby, cz, area, isCollinear }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-5 space-y-3">
          <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-1.5">
            <MathFormula
              display
              latex={`\\vec{a} = (${ax};\\, ${ay};\\, 0), \\qquad \\vec{b} = (${cbx};\\, ${cby};\\, 0)`}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <SliderItem label="$a_x$" value={ax} min={-3} max={3} step={1} onChange={setAx} />
            <SliderItem label="$a_y$" value={ay} min={-3} max={3} step={1} onChange={setAy} />
            <SliderItem label="$b_x$" value={cbx} min={-3} max={3} step={1} onChange={setCbx} />
            <SliderItem label="$b_y$" value={cby} min={-3} max={3} step={1} onChange={setCby} />
          </div>

          <div className="rounded-lg border border-border bg-surface-muted/60 p-3 space-y-2 text-xs">
            <MathFormula
              display
              latex={`[\\vec{a}, \\vec{b}] = (0;\\, 0;\\, ${cz}), \\qquad S = |[\\vec{a}, \\vec{b}]| = ${area}`}
            />
            <div className="flex flex-wrap gap-2">
              <span
                className={`rounded-full px-2.5 py-1 font-semibold ${
                  cz > 0
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                    : cz < 0
                    ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                    : 'bg-amber-500/15 text-amber-800 dark:text-amber-200'
                }`}
              >
                {cz > 0
                  ? 'Права трійка (c_z > 0, вздовж +Oz)'
                  : cz < 0
                  ? 'Ліва трійка відносно +Oz (c_z < 0)'
                  : isCollinear
                  ? 'Колінеарні: [a, b] = 0, S = 0'
                  : 'Вироджений випадок: нульовий вектор'}
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-2">
          <Plot2D
            scene={{
              kind: '2d-linear-basis',
              e1: [ax, ay],
              e2: [cbx, cby],
              c1: 1,
              c2: 1,
              showParallelogram: true,
              targetLabel: `S = ${area}`,
            }}
            step={2}
            height={240}
          />
          <p className="text-xs text-muted-foreground px-1">
            <MathText
              text={
                'Площа заштрихованого паралелограма точно дорівнює $S = |[\\vec{a}, \\vec{b}]| = |a_x b_y - a_y b_x|$. При колінеарності $[\\vec{a}, \\vec{b}] = \\vec{0}$ (Теорема 11).'
              }
            />
          </p>
        </div>
      </div>
    </div>
  );
}
