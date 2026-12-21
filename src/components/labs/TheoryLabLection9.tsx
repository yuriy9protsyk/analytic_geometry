import { useState } from 'react';
import { RotateCcw, Sliders } from 'lucide-react';
import type { LabMission } from '../../types/course';
import { MathFormula, MathText } from '../MathText';
import { Plot2D } from '../visuals/Plot2D';
import { LabMissionBanner } from './LabMissionBanner';

interface LabLection9Props {
  labId: 'm18-conic-ecc-lab' | 'm18-tangent-lab';
  mission?: LabMission;
  missionCompleted?: boolean;
  onCompleteMission?: (missionId: string) => void;
}

type ConicMode = 'ellipse' | 'hyperbola' | 'parabola';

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

export function TheoryLabLection9({
  labId,
  mission,
  missionCompleted,
  onCompleteMission,
}: LabLection9Props) {
  // State for m18-conic-ecc-lab
  const [mode, setMode] = useState<ConicMode>('ellipse');
  const [a, setA] = useState(5);
  const [b, setB] = useState(3);
  const [pVal, setPVal] = useState(2);

  // State for m18-tangent-lab (ellipse x^2/25 + y^2/9 = 1)
  const [x0, setX0] = useState(3);

  if (labId === 'm18-conic-ecc-lab') {
    const isCircle = mode === 'ellipse' && a === b ? 1 : 0;
    const c =
      mode === 'ellipse'
        ? Math.sqrt(Math.abs(a * a - b * b))
        : mode === 'hyperbola'
        ? Math.hypot(a, b)
        : pVal / 2;
    const eps =
      mode === 'ellipse'
        ? c / Math.max(a, b)
        : mode === 'hyperbola'
        ? c / a
        : 1;
    const pPolar =
      mode === 'ellipse'
        ? (Math.min(a, b) * Math.min(a, b)) / Math.max(a, b)
        : mode === 'hyperbola'
        ? (b * b) / a
        : pVal;
    const dirVal = eps > 1e-4 ? Math.max(a, mode === 'ellipse' ? b : a) / eps : null;

    const eqLatex =
      mode === 'ellipse'
        ? `\\frac{x^2}{${a * a}} + \\frac{y^2}{${b * b}} = 1`
        : mode === 'hyperbola'
        ? `\\frac{x^2}{${a * a}} - \\frac{y^2}{${b * b}} = 1`
        : `y^2 = ${2 * pVal}x`;

    const polarLatex = isCircle
      ? `\\rho = ${a}`
      : mode === 'parabola'
      ? `\\rho = \\frac{${pPolar}}{1 - \\cos\\varphi}`
      : `\\rho = \\frac{${Number(pPolar.toFixed(2))}}{1 - ${Number(eps.toFixed(2))}\\cos\\varphi}`;

    const scene =
      mode === 'ellipse'
        ? { kind: '2d-ellipse' as const, a, b, showDirectrices: true }
        : mode === 'hyperbola'
        ? { kind: '2d-hyperbola' as const, a, b, showConjugate: false, showDirectrices: true }
        : {
            kind: '2d-parabola' as const,
            p: pVal,
            highlightPoint: { x: pVal / 2, y: pVal, label: `S(${pVal / 2}; ${pVal})` },
          };

    return (
      <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Sliders className="h-4 w-4 text-primary" />
            <span>Інтерактивна лабораторія: ексцентриситет, директриси та полярна форма</span>
          </div>
          <button
            type="button"
            onClick={() => {
              setMode('ellipse');
              setA(5);
              setB(3);
              setPVal(2);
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
          params={{ mode, a, b, eps: Number(eps.toFixed(2)), isCircle }}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-5 space-y-3">
            <div className="flex gap-1 rounded-lg bg-surface-muted p-1">
              {(
                [
                  { id: 'ellipse', label: 'Еліпс' },
                  { id: 'hyperbola', label: 'Гіпербола' },
                  { id: 'parabola', label: 'Парабола' },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setMode(t.id)}
                  className={`flex-1 rounded-md px-2 py-1.5 text-xs font-semibold transition-colors ${
                    mode === t.id
                      ? 'bg-primary text-white'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {mode === 'parabola' ? (
              <SliderItem label="Параметр параболи $p$" value={pVal} min={1} max={4} step={1} onChange={setPVal} />
            ) : (
              <>
                <SliderItem label="Піввісь $a$" value={a} min={2} max={6} step={1} onChange={setA} />
                <SliderItem label="Піввісь $b$" value={b} min={1} max={5} step={1} onChange={setB} />
              </>
            )}

            <div className="rounded-lg border border-border bg-surface-muted/60 p-3 space-y-2 text-xs">
              <MathFormula display latex={eqLatex} />
              <MathFormula
                display
                latex={`c = ${Number(c.toFixed(2))}, \\qquad \\varepsilon = ${Number(eps.toFixed(2))}`}
              />
              {mode === 'parabola' ? (
                <MathFormula display latex={`F\\left(${pVal / 2};\\, 0\\right), \\quad D:\\; x = -${pVal / 2}`} />
              ) : isCircle ? (
                <div className="text-[11px] text-emerald-700 dark:text-emerald-300 font-semibold">
                  Окремий випадок: коло радіуса {a} (ε = 0, директрис немає)
                </div>
              ) : (
                <MathFormula
                  display
                  latex={`D_{1,2}:\\; ${mode === 'ellipse' && b > a ? 'y' : 'x'} = \\pm ${Number((dirVal ?? 0).toFixed(2))}`}
                />
              )}
              <MathFormula display latex={polarLatex} />
            </div>
          </div>

          <div className="lg:col-span-7">
            <Plot2D scene={scene} step={99} height={260} />
          </div>
        </div>
      </div>
    );
  }

  // m18-tangent-lab (fixed ellipse x^2/25 + y^2/9 = 1, a=5, b=3, c=4, eps=0.8)
  const y0 = 3 * Math.sqrt(Math.max(0, 1 - (x0 * x0) / 25));
  const r1 = 5 + 0.8 * x0;
  const r2 = 5 - 0.8 * x0;
  const isVertex = Math.abs(x0) === 5 ? 1 : 0;

  return (
    <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Sliders className="h-4 w-4 text-primary" />
          <span>Інтерактивна лабораторія: дотична та фокальні радіуси еліпса</span>
        </div>
        <button
          type="button"
          onClick={() => setX0(3)}
          className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface-muted px-2.5 py-1 text-xs font-medium text-foreground hover:border-primary transition-colors"
        >
          <RotateCcw className="h-3 w-3" />
          Скинути (x₀ = 3)
        </button>
      </div>

      <LabMissionBanner
        mission={mission}
        completed={missionCompleted}
        onComplete={onCompleteMission}
        params={{ x0, r1: Number(r1.toFixed(2)), r2: Number(r2.toFixed(2)), isVertex }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-5 space-y-3">
          <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-1.5">
            <MathFormula display latex={'\\frac{x^2}{25} + \\frac{y^2}{9} = 1 \\quad (a=5,\\; b=3,\\; c=4,\\; \\varepsilon=0.8)'} />
          </div>

          <SliderItem label="Абсциса $x_0$ точки дотику $M_0$ (верхня півдуга)" value={x0} min={-5} max={5} step={1} onChange={setX0} />

          <div className="rounded-lg border border-border bg-surface-muted/60 p-3 space-y-2 text-xs">
            <MathFormula
              display
              latex={`M_0\\left(${x0};\\; ${Number(y0.toFixed(2))}\\right)`}
            />
            <MathFormula
              display
              latex={`\\frac{${x0}x}{25} + \\frac{${Number(y0.toFixed(2))}y}{9} = 1`}
            />
            <MathFormula
              display
              latex={`r_1 = ${Number(r1.toFixed(2))}, \\quad r_2 = ${Number(r2.toFixed(2))}, \\quad r_1 + r_2 = ${Number((r1 + r2).toFixed(2))}`}
            />
            <span
              className={`inline-block rounded-full px-2.5 py-1 font-semibold ${
                isVertex
                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                  : 'bg-primary-soft text-primary'
              }`}
            >
              {isVertex
                ? `Вершина еліпса: вертикальна дотична x = ${x0}`
                : x0 === 0
                ? 'Верхня вершина (0; 3): горизонтальна дотична y = 3'
                : 'Оптична властивість: ∠LM₀F₁ = ∠PM₀F₂'}
            </span>
          </div>
        </div>

        <div className="lg:col-span-7">
          <Plot2D scene={{ kind: '2d-ellipse', a: 5, b: 3, showDirectrices: true }} step={3} height={240} />
        </div>
      </div>
    </div>
  );
}
