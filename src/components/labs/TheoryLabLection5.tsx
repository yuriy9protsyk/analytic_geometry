import { useState } from 'react';
import { RotateCcw, Sliders } from 'lucide-react';
import type { LabMission } from '../../types/course';
import { MathFormula, MathText } from '../MathText';
import { Plot2D } from '../visuals/Plot2D';
import { Plot3D } from '../visuals/Plot3D';
import { LabMissionBanner } from './LabMissionBanner';

interface LabLection5Props {
  labId: 'm15-polar-ratio-lab' | 'm15-cyl-cone-lab';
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

export function TheoryLabLection5({
  labId,
  dark = false,
  mission,
  missionCompleted,
  onCompleteMission,
}: LabLection5Props) {
  // State for m15-polar-ratio-lab
  const [rho, setRho] = useState(3);
  const [phiDeg, setPhiDeg] = useState(60);

  // State for m15-cyl-cone-lab
  const [mode, setMode] = useState<'cyl-circular' | 'cone' | 'sphere'>('cyl-circular');
  const [param, setParam] = useState(1);

  if (labId === 'm15-polar-ratio-lab') {
    const rad = (phiDeg * Math.PI) / 180;
    const x = Number((rho * Math.cos(rad)).toFixed(2));
    const y = Number((rho * Math.sin(rad)).toFixed(2));
    const isOrigin = rho === 0;
    const quadrantLabel = isOrigin
      ? 'Початок координат (кут φ неоднозначний)'
      : phiDeg === 0 || phiDeg === 360
      ? 'Додатна піввісь Ox'
      : phiDeg === 90
      ? 'Додатна піввісь Oy'
      : phiDeg === 180
      ? 'Від’ємна піввісь Ox'
      : phiDeg === 270
      ? 'Від’ємна піввісь Oy'
      : phiDeg < 90
      ? 'I чверть (x > 0, y > 0)'
      : phiDeg < 180
      ? 'II чверть (x < 0, y > 0)'
      : phiDeg < 270
      ? 'III чверть (x < 0, y < 0)'
      : 'IV чверть (x > 0, y < 0)';

    return (
      <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Sliders className="h-4 w-4 text-primary" />
            <span>Інтерактивна лабораторія: полярні та декартові координати</span>
          </div>
          <button
            type="button"
            onClick={() => {
              setRho(3);
              setPhiDeg(60);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface-muted px-2.5 py-1 text-xs font-medium text-foreground hover:border-primary transition-colors"
          >
            <RotateCcw className="h-3 w-3" />
            Скинути (ρ = 3, φ = 60°)
          </button>
        </div>

        <LabMissionBanner
          mission={mission}
          completed={missionCompleted}
          onComplete={onCompleteMission}
          params={{ rho, phiDeg }}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-5 space-y-3">
            <SliderItem
              label="Полярний радіус $\rho$"
              value={rho}
              min={0}
              max={5}
              step={0.5}
              onChange={setRho}
            />
            <SliderItem
              label="Полярний кут $\varphi$ (градуси)"
              value={phiDeg}
              min={0}
              max={360}
              step={15}
              onChange={setPhiDeg}
            />

            <div className="rounded-lg border border-border bg-surface-muted/60 p-3 space-y-2 text-xs">
              <MathFormula
                display
                latex={`x = \\rho\\cos\\varphi = ${x}, \\qquad y = \\rho\\sin\\varphi = ${y}`}
              />
              <MathFormula
                display
                latex={`\\rho = \\sqrt{x^2 + y^2} = ${rho}`}
              />
              <div className="rounded-md bg-surface px-2.5 py-1.5 font-medium text-muted-foreground">
                {quadrantLabel}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-2">
            <Plot2D
              scene={{
                kind: '2d-coord-transform',
                phiDeg,
                shiftA: 0,
                shiftB: 0,
                pointPrime: [rho, 0],
              }}
              step={2}
              height={240}
            />
            <p className="text-xs text-muted-foreground px-1">
              <MathText
                text={
                  'У полюсі $O$ ($\\rho = 0$) кут $\\varphi$ неоднозначний. Для всіх інших точок площини $(x; y)$ однозначно визначають $(\\rho; \\varphi)$ при $\\varphi \\in [0; 2\\pi)$.'
                }
              />
            </p>
          </div>
        </div>
      </div>
    );
  }

  // m15-cyl-cone-lab
  const p2 = Number((param * param).toFixed(2));
  const eqLatex =
    mode === 'cyl-circular'
      ? `x^2 + y^2 = ${p2}`
      : mode === 'cone'
      ? `x^2 + y^2 - ${p2}z^2 = 0`
      : `x^2 + y^2 + z^2 = ${p2}`;

  const descText =
    mode === 'cyl-circular'
      ? 'Рівняння $F(x, y) = 0$ не містить $z$: твірна паралельна осі $Oz$ (Теорема 1, Приклад 7).'
      : mode === 'cone'
      ? 'Однорідна функція степеня $n = 2$: $F(kx, ky, kz) = k^2 F(x, y, z) = 0$ (Теорема 2).'
      : 'Одинична/центральна сфера: усі точки на відстані $R$ від початку координат $O$ (Приклади 6 і 8).';

  return (
    <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Sliders className="h-4 w-4 text-primary" />
          <span>Інтерактивна лабораторія: циліндр, конус і сфера в ℝ³</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'cyl-circular', label: 'Циліндр' },
              { id: 'cone', label: 'Конус' },
              { id: 'sphere', label: 'Сфера' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setMode(item.id)}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                mode === item.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-surface-muted text-muted-foreground hover:text-foreground'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <LabMissionBanner
        mission={mission}
        completed={missionCompleted}
        onComplete={onCompleteMission}
        params={{ mode, param }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-5 space-y-3">
          <SliderItem
            label={mode === 'cone' ? 'Параметр розкриття $a$' : 'Радіус $R$'}
            value={param}
            min={1}
            max={3}
            step={0.5}
            onChange={setParam}
          />

          <div className="rounded-lg border border-border bg-surface-muted/60 p-3 space-y-2 text-xs">
            <MathFormula display latex={eqLatex} />
            <p className="text-muted-foreground">
              <MathText text={descText} />
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setMode('cyl-circular');
              setParam(1);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface-muted px-2.5 py-1 text-xs font-medium text-foreground hover:border-primary transition-colors"
          >
            <RotateCcw className="h-3 w-3" />
            Скинути (циліндр R = 1)
          </button>
        </div>

        <div className="lg:col-span-7">
          <Plot3D
            scene={{
              kind: '3d-surface',
              surfaceType: mode,
              a: param,
              b: param,
              c: 1,
              R: param,
              showSlices: true,
            }}
            height={250}
            dark={dark}
          />
        </div>
      </div>
    </div>
  );
}
