import { useState } from 'react';
import { Sliders } from 'lucide-react';
import type { LabMission } from '../../types/course';
import { MathFormula, MathText } from '../MathText';
import { Plot3D } from '../visuals/Plot3D';
import { LabMissionBanner } from './LabMissionBanner';

interface LabLection14Props {
  labId: 'm10-central-quadrics-sections' | 'm10-paraboloids-sections';
  dark?: boolean;
  mission?: LabMission;
  missionCompleted?: boolean;
  onCompleteMission?: (missionId: string) => void;
}

function SliderRow({
  label,
  value,
  min,
  max,
  step = 0.5,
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

function fmt(n: number): string {
  const rounded = Math.round(n * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2).replace('.', '{,}');
}

type CentralSurfaceKey = 'ellipsoid' | 'hyperboloid-1' | 'hyperboloid-2' | 'cone';
type ParaboloidSurfaceKey = 'paraboloid-elliptic' | 'paraboloid-hyperbolic';

export function TheoryLabLection14({
  labId,
  dark = false,
  mission,
  missionCompleted,
  onCompleteMission,
}: LabLection14Props) {
  // Lab 1: Central quadrics (ellipsoid, 1-sheet, 2-sheet, cone)
  const [centralType, setCentralType] = useState<CentralSurfaceKey>('ellipsoid');
  const [a1, setA1] = useState<number>(10);
  const [b1, setB1] = useState<number>(5);
  const [c1, setC1] = useState<number>(3);
  const [h1, setH1] = useState<number>(2);

  // Lab 2: Paraboloids (elliptic, hyperbolic)
  const [parabType, setParabType] = useState<ParaboloidSurfaceKey>('paraboloid-elliptic');
  const [a2, setA2] = useState<number>(10);
  const [b2, setB2] = useState<number>(5);
  const [h2, setH2] = useState<number>(2);

  if (labId === 'm10-central-quadrics-sections') {
    const aSq = Math.round(a1 * a1);
    const bSq = Math.round(b1 * b1);
    const cSq = Math.round(c1 * c1);
    const effC = centralType === 'cone' ? 1 : c1;

    const eqLatex =
      centralType === 'ellipsoid'
        ? `\\frac{x^2}{${aSq}} + \\frac{y^2}{${bSq}} + \\frac{z^2}{${cSq}} = 1`
        : centralType === 'hyperboloid-1'
        ? `\\frac{x^2}{${aSq}} + \\frac{y^2}{${bSq}} - \\frac{z^2}{${cSq}} = 1`
        : centralType === 'hyperboloid-2'
        ? `\\frac{x^2}{${aSq}} + \\frac{y^2}{${bSq}} - \\frac{z^2}{${cSq}} = -1`
        : `\\frac{x^2}{${aSq}} + \\frac{y^2}{${bSq}} = z^2`;

    const oxzLatex =
      centralType === 'ellipsoid'
        ? `\\frac{x^2}{${aSq}} + \\frac{z^2}{${cSq}} = 1\\; (\\text{еліпс})`
        : centralType === 'hyperboloid-1'
        ? `\\frac{x^2}{${aSq}} - \\frac{z^2}{${cSq}} = 1\\; (\\text{гіпербола, вісь } Ox)`
        : centralType === 'hyperboloid-2'
        ? `\\frac{z^2}{${cSq}} - \\frac{x^2}{${aSq}} = 1\\; (\\text{гіпербола, вісь } Oz)`
        : `x = \\pm ${fmt(a1)}z\\; (\\text{пара прямих-твірних})`;

    const oyzLatex =
      centralType === 'ellipsoid'
        ? `\\frac{y^2}{${bSq}} + \\frac{z^2}{${cSq}} = 1\\; (\\text{еліпс})`
        : centralType === 'hyperboloid-1'
        ? `\\frac{y^2}{${bSq}} - \\frac{z^2}{${cSq}} = 1\\; (\\text{гіпербола, вісь } Oy)`
        : centralType === 'hyperboloid-2'
        ? `\\frac{z^2}{${cSq}} - \\frac{y^2}{${bSq}} = 1\\; (\\text{гіпербола, вісь } Oz)`
        : `y = \\pm ${fmt(b1)}z\\; (\\text{пара прямих-твірних})`;

    let sliceStatus = '';
    let sliceFormula = '';
    if (centralType === 'ellipsoid') {
      const k2 = 1 - (h1 * h1) / (c1 * c1);
      if (k2 < -1e-4) {
        sliceStatus = `Переріз порожній (|h| > c = ${c1})`;
        sliceFormula = '\\varnothing\\quad (\\text{площина поза еліпсоїдом})';
      } else if (Math.abs(k2) <= 1e-4) {
        sliceStatus = 'Дотична площина у полюсі';
        sliceFormula = `(0;\\, 0;\\, ${fmt(h1)})`;
      } else {
        const k = Math.sqrt(k2);
        sliceStatus = 'Горизонтальний еліпс';
        sliceFormula = `a_h = ${fmt(a1 * k)},\\quad b_h = ${fmt(b1 * k)}`;
      }
    } else if (centralType === 'hyperboloid-1') {
      const k = Math.sqrt(1 + (h1 * h1) / (c1 * c1));
      sliceStatus = Math.abs(h1) < 1e-4 ? 'Горловий еліпс (найменший переріз)' : 'Горизонтальний еліпс';
      sliceFormula = `a_h = ${fmt(a1 * k)},\\quad b_h = ${fmt(b1 * k)}`;
    } else if (centralType === 'hyperboloid-2') {
      const k2 = (h1 * h1) / (c1 * c1) - 1;
      if (k2 < -1e-4) {
        sliceStatus = `Заборонена зона між порожнинами (|h| < c = ${c1})`;
        sliceFormula = '\\varnothing\\quad (\\text{дійсних точок немає})';
      } else if (Math.abs(k2) <= 1e-4) {
        sliceStatus = 'Вершина порожнини';
        sliceFormula = `(0;\\, 0;\\, ${fmt(h1)})`;
      } else {
        const k = Math.sqrt(k2);
        sliceStatus = 'Горизонтальний еліпс на чаші';
        sliceFormula = `a_h = ${fmt(a1 * k)},\\quad b_h = ${fmt(b1 * k)}`;
      }
    } else {
      if (Math.abs(h1) < 1e-4) {
        sliceStatus = 'Вершина конуса';
        sliceFormula = 'O(0;\\, 0;\\, 0)';
      } else {
        const k = Math.abs(h1);
        sliceStatus = 'Горизонтальний еліпс (лінійне зростання з |z|)';
        sliceFormula = `a_h = ${fmt(a1 * k)},\\quad b_h = ${fmt(b1 * k)}`;
      }
    }

    const hMax =
      centralType === 'hyperboloid-2'
        ? Math.max(6, c1 + 3)
        : centralType === 'cone'
        ? 3
        : Math.max(5, c1 + 2);
    const clampedH1 = Math.max(-hMax, Math.min(hMax, h1));

    return (
      <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Sliders className="h-4 w-4 text-primary" />
            <span>3D-лабораторія методу перерізів: центральні поверхні та конус</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'ellipsoid', label: 'Еліпсоїд' },
                { id: 'hyperboloid-1', label: '1-порожн. гіперболоїд' },
                { id: 'hyperboloid-2', label: '2-порожн. гіперболоїд' },
                { id: 'cone', label: 'Конус' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setCentralType(item.id);
                  setA1(10);
                  setB1(5);
                  setC1(3);
                  setH1(item.id === 'hyperboloid-2' ? 5 : 2);
                }}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                  centralType === item.id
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
          params={{ mode: centralType, surfaceType: centralType, a: a1, b: b1, c: effC, h: clampedH1 }}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-7 space-y-2">
            <Plot3D
              scene={{
                kind: '3d-quadric-sections',
                surfaceType: centralType,
                a: a1,
                b: b1,
                c: effC,
                sliceZ: clampedH1,
                showSlicePlane: true,
              }}
              step={4}
              height={320}
              dark={dark}
            />
            <div className="flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground px-1">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
                <span>Переріз</span>
                <MathFormula latex="y=0\; (Oxz)" />
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-600" />
                <span>Переріз</span>
                <MathFormula latex="x=0\; (Oyz)" />
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
                <span>Січна площина</span>
                <MathFormula latex={`z = ${fmt(h1)}`} />
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <div className="rounded-lg bg-surface-muted p-3 space-y-1.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-foreground">Канонічне рівняння:</span>
                <button
                  type="button"
                  onClick={() => {
                    setA1(10);
                    setB1(5);
                    setC1(3);
                    setH1(centralType === 'hyperboloid-2' ? 5 : 2);
                  }}
                  className="rounded-md bg-primary-soft px-2 py-0.5 text-[11px] font-semibold text-primary hover:opacity-85"
                >
                  Приклад із лекції
                </button>
              </div>
              <MathFormula display latex={eqLatex} />
            </div>

            <div className="space-y-2">
              <SliderRow label="Піввісь $a$ (вздовж $Ox$)" value={a1} min={4} max={12} step={1} onChange={setA1} />
              <SliderRow label="Піввісь $b$ (вздовж $Oy$)" value={b1} min={2} max={10} step={1} onChange={setB1} />
              {centralType !== 'cone' && (
                <SliderRow label="Піввісь $c$ (вздовж $Oz$)" value={c1} min={2} max={6} step={1} onChange={setC1} />
              )}
              <SliderRow
                label="Рівень горизонтальної площини $z = h$"
                value={clampedH1}
                min={-hMax}
                max={hMax}
                step={0.5}
                onChange={setH1}
              />
            </div>

            <div className="rounded-lg border border-emerald-500/40 bg-emerald-50/70 dark:bg-emerald-950/30 p-3 text-xs space-y-1">
              <div className="font-semibold text-emerald-800 dark:text-emerald-300">
                Горизонтальний переріз <MathFormula latex={`z = ${fmt(h1)}`} />: {sliceStatus}
              </div>
              <MathFormula display latex={sliceFormula} />
            </div>

            <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-1.5">
              <div className="font-semibold text-foreground">Вертикальні координатні перерізи:</div>
              <div className="text-blue-700 dark:text-blue-300">
                <MathText text={`Площина $y = 0$: $${oxzLatex}$`} />
              </div>
              <div className="text-rose-700 dark:text-rose-300">
                <MathText text={`Площина $x = 0$: $${oyzLatex}$`} />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Lab 2: m10-paraboloids-sections
  const aSq2 = Math.round(a2 * a2);
  const bSq2 = Math.round(b2 * b2);
  const isElliptic = parabType === 'paraboloid-elliptic';
  const eqLatex2 = isElliptic
    ? `\\frac{x^2}{${aSq2}} + \\frac{y^2}{${bSq2}} = 2z`
    : `\\frac{x^2}{${aSq2}} - \\frac{y^2}{${bSq2}} = 2z`;

  let sliceTitle2 = '';
  let sliceFormula2 = '';
  if (isElliptic) {
    if (h2 < -1e-4) {
      sliceTitle2 = 'Переріз порожній (z < 0)';
      sliceFormula2 = '\\varnothing\\quad (\\text{чаша лежить у півпросторі } z \\ge 0)';
    } else if (Math.abs(h2) <= 1e-4) {
      sliceTitle2 = 'Вершина параболоїда';
      sliceFormula2 = 'O(0;\\, 0;\\, 0)';
    } else {
      const k = Math.sqrt(2 * h2);
      sliceTitle2 = 'Горизонтальний еліпс';
      sliceFormula2 = `a_h = ${fmt(a2 * k)},\\quad b_h = ${fmt(b2 * k)}\\quad \\left(\\frac{x^2}{${fmt(aSq2 * 2 * h2)}} + \\frac{y^2}{${fmt(bSq2 * 2 * h2)}} = 1\\right)`;
    }
  } else {
    if (Math.abs(h2) <= 1e-4) {
      sliceTitle2 = 'Пара прямих, що перетинаються у сідлі';
      sliceFormula2 = `y = \\pm ${fmt(b2 / a2)}x\\quad \\left(\\frac{x^2}{${aSq2}} - \\frac{y^2}{${bSq2}} = 0\\right)`;
    } else if (h2 > 0) {
      const k = Math.sqrt(2 * h2);
      sliceTitle2 = 'Гіпербола з дійсною віссю ∥ Ox';
      sliceFormula2 = `\\frac{x^2}{${fmt(aSq2 * 2 * h2)}} - \\frac{y^2}{${fmt(bSq2 * 2 * h2)}} = 1,\\quad a_h = ${fmt(a2 * k)}`;
    } else {
      const k = Math.sqrt(-2 * h2);
      sliceTitle2 = 'Гіпербола з дійсною віссю ∥ Oy';
      sliceFormula2 = `\\frac{y^2}{${fmt(bSq2 * (-2 * h2))}} - \\frac{x^2}{${fmt(aSq2 * (-2 * h2))}} = 1,\\quad b_h = ${fmt(b2 * k)}`;
    }
  }

  return (
    <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Sliders className="h-4 w-4 text-primary" />
          <span>3D-лабораторія параболоїдів: рівні перерізів z = h і вертикальні параболи</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setParabType('paraboloid-elliptic');
              setA2(10);
              setB2(5);
              setH2(2);
            }}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
              isElliptic
                ? 'bg-primary text-primary-foreground'
                : 'bg-surface-muted text-muted-foreground hover:text-foreground'
            }`}
          >
            Еліптичний параболоїд
          </button>
          <button
            type="button"
            onClick={() => {
              setParabType('paraboloid-hyperbolic');
              setA2(10);
              setB2(5);
              setH2(0);
            }}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
              !isElliptic
                ? 'bg-primary text-primary-foreground'
                : 'bg-surface-muted text-muted-foreground hover:text-foreground'
            }`}
          >
            Гіперболічний параболоїд (сідло)
          </button>
        </div>
      </div>

      <LabMissionBanner
        mission={mission}
        completed={missionCompleted}
        onComplete={onCompleteMission}
        params={{ mode: parabType, surfaceType: parabType, a: a2, b: b2, h: h2 }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-7 space-y-2">
          <Plot3D
            scene={{
              kind: '3d-quadric-sections',
              surfaceType: parabType,
              a: a2,
              b: b2,
              sliceZ: h2,
              showSlicePlane: true,
            }}
            step={4}
            height={320}
            dark={dark}
          />
          <div className="flex flex-wrap items-center gap-1.5 px-1">
            <span className="text-[11px] font-semibold text-muted-foreground mr-1">Швидкі рівні:</span>
            {[-2, -1, 0, 1, 2, 3].map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setH2(lvl)}
                className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold transition-colors ${
                  Math.abs(h2 - lvl) < 1e-4
                    ? 'border-primary bg-primary-soft text-primary'
                    : 'border-border bg-surface-muted text-muted-foreground hover:text-foreground'
                }`}
              >
                z = {lvl}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-3">
          <div className="rounded-lg bg-surface-muted p-3 space-y-1 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold text-foreground">Канонічне рівняння:</span>
              <button
                type="button"
                onClick={() => {
                  setA2(10);
                  setB2(5);
                  setH2(2);
                }}
                className="rounded-md bg-primary-soft px-2 py-0.5 text-[11px] font-semibold text-primary hover:opacity-85"
              >
                a = 10, b = 5
              </button>
            </div>
            <MathFormula display latex={eqLatex2} />
          </div>

          <div className="space-y-2">
            <SliderRow label="Параметр $a$ (вздовж $Ox$)" value={a2} min={4} max={12} step={1} onChange={setA2} />
            <SliderRow label="Параметр $b$ (вздовж $Oy$)" value={b2} min={2} max={10} step={1} onChange={setB2} />
            <SliderRow
              label="Січна площина $z = h$"
              value={h2}
              min={-2}
              max={3}
              step={0.5}
              onChange={setH2}
            />
          </div>

          <div className="rounded-lg border border-emerald-500/40 bg-emerald-50/70 dark:bg-emerald-950/30 p-3 text-xs space-y-1">
            <div className="font-semibold text-emerald-800 dark:text-emerald-300">
              Переріз <MathFormula latex={`z = ${fmt(h2)}`} />: {sliceTitle2}
            </div>
            <MathFormula display latex={sliceFormula2} />
          </div>

          <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-1.5">
            <div className="font-semibold text-foreground">Вертикальні параболи (координатні перерізи):</div>
            <div className="text-blue-700 dark:text-blue-300">
              <MathText text={`У площині $y = 0$: $x^2 = ${2 * aSq2}z$ (гілки вгору)`} />
            </div>
            <div className="text-rose-700 dark:text-rose-300">
              <MathText
                text={
                  isElliptic
                    ? `У площині $x = 0$: $y^2 = ${2 * bSq2}z$ (гілки вгору)`
                    : `У площині $x = 0$: $y^2 = -${2 * bSq2}z$ (гілки вниз)`
                }
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
