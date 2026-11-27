import { useState } from 'react';
import { Sliders } from 'lucide-react';
import type { LabMission } from '../../types/course';
import { MathFormula, MathText } from '../MathText';
import { Plot3D } from '../visuals/Plot3D';
import { LabMissionBanner } from './LabMissionBanner';

interface Lab3DProps {
  labId:
    | 'm0-triple-product'
    | 'm2-plane-normal-intercepts'
    | 'm2-two-planes'
    | 'm3-line-3d-planes'
    | 'm3-line-plane-angle'
    | 'm5-cylinders'
    | 'm5-revolution-cone-sphere'
    | 'm5-quadrics';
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

export function TheoryLab3D({
  labId,
  dark = false,
  mission,
  missionCompleted,
  onCompleteMission,
}: Lab3DProps) {
  // Module 0: Triple product
  const [m0Mode, setM0Mode] = useState<'parallelepiped' | 'pyramid' | 'coplanar'>('parallelepiped');
  const [ax, setAx] = useState(3);
  const [by, setBy] = useState(2);
  const [cz, setCz] = useState(3);
  const [cx, setCx] = useState(1);

  // Module 2: Plane normal & intercepts
  const [plA, setPlA] = useState(3);
  const [plB, setPlB] = useState(2);
  const [plC, setPlC] = useState(4);

  // Module 2: Two planes angle
  const [p2A, setP2A] = useState(1);
  const [p2B, setP2B] = useState(1);
  const [p2C, setP2C] = useState(0);

  // Module 3: Line 3D
  const [m3Mode, setM3Mode] = useState<'canonical' | 'planes'>('canonical');
  const [sm, setSm] = useState(2);
  const [sn, setSn] = useState(1);
  const [sp, setSp] = useState(2);

  // Module 3: Line and plane angle
  const [lpM, setLpM] = useState(1);
  const [lpN, setLpN] = useState(0);
  const [lpP, setLpP] = useState(1);

  // Module 5: Cylinders
  const [cylType, setCylType] = useState<'cyl-circular' | 'cyl-elliptic' | 'cyl-hyperbolic' | 'cyl-parabolic'>(
    'cyl-elliptic'
  );
  const [cylA, setCylA] = useState(2.4);
  const [cylB, setCylB] = useState(1.6);
  const [cylP, setCylP] = useState(2);

  // Module 5: Cone & Sphere
  const [revType, setRevType] = useState<'cone' | 'sphere'>('cone');
  const [revA, setRevA] = useState(2);
  const [revB, setRevB] = useState(1.6);
  const [revC, setRevC] = useState(2.2);
  const [sphR, setSphR] = useState(2.3);

  // Module 5: Quadrics
  const [quadType, setQuadType] = useState<
    'ellipsoid' | 'hyperboloid-1' | 'hyperboloid-2' | 'paraboloid-elliptic' | 'paraboloid-hyperbolic'
  >('ellipsoid');
  const [qA, setQA] = useState(2.4);
  const [qB, setQB] = useState(1.8);
  const [qC, setQC] = useState(1.6);
  const [sliceZ, setSliceZ] = useState(0.5);
  const [showSlice, setShowSlice] = useState(true);

  if (labId === 'm0-triple-product') {
    const aVec: [number, number, number] = [ax, 0.5, 0];
    const bVec: [number, number, number] = [0.5, by, 0];
    const cVec: [number, number, number] = m0Mode === 'coplanar' ? [cx, 1.5, 0] : [cx, 0.5, cz];
    const det =
      aVec[0] * (bVec[1] * cVec[2] - bVec[2] * cVec[1]) -
      aVec[1] * (bVec[0] * cVec[2] - bVec[2] * cVec[0]) +
      aVec[2] * (bVec[0] * cVec[1] - bVec[1] * cVec[0]);
    const vPar = Math.abs(det);
    const vPyr = vPar / 6;

    return (
      <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Sliders className="h-4 w-4 text-primary" />
            <span>3D-лабораторія: мішаний добуток, об&apos;єм і компланарність</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'parallelepiped', label: 'Паралелепіпед' },
                { id: 'pyramid', label: 'Піраміда (1/6)' },
                { id: 'coplanar', label: 'Компланарні (V=0)' },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setM0Mode(btn.id)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                  m0Mode === btn.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-surface-muted text-muted-foreground hover:text-foreground'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>
        <LabMissionBanner
          mission={mission}
          completed={missionCompleted}
          onComplete={onCompleteMission}
          params={{ mode: m0Mode, ax, by, cx, cz, det, vPar, vPyr }}
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-7">
            <Plot3D
              scene={{ kind: '3d-parallelepiped', a: aVec, b: bVec, c: cVec, mode: m0Mode }}
              height={290}
              dark={dark}
            />
          </div>
          <div className="lg:col-span-5 space-y-3">
            <SliderRow label="Координата $a_x$" value={ax} min={1} max={4} step={0.5} onChange={setAx} />
            <SliderRow label="Координата $b_y$" value={by} min={1} max={4} step={0.5} onChange={setBy} />
            <SliderRow label="Зсув $c_x$" value={cx} min={-2} max={3} step={0.5} onChange={setCx} />
            {m0Mode !== 'coplanar' && (
              <SliderRow label="Висота $c_z$" value={cz} min={-3} max={4} step={0.5} onChange={setCz} />
            )}
            <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-1.5">
              <MathFormula display latex={`\\vec{a}\\vec{b}\\vec{c} = ${det.toFixed(2)}`} />
              <p className="text-muted-foreground">
                <MathFormula latex={`V_{\\text{пар.}} = |\\vec{a}\\vec{b}\\vec{c}| = ${vPar.toFixed(2)}`} />
              </p>
              <p className="text-muted-foreground">
                <MathFormula latex={`V_{\\text{пір.}} = \\frac{1}{6}|\\vec{a}\\vec{b}\\vec{c}| = ${vPyr.toFixed(2)}`} />
              </p>
              <p className="font-medium text-foreground">
                {Math.abs(det) < 0.01
                  ? 'Вектори компланарні (лежать в одній площині)!'
                  : det > 0
                  ? 'Права трійка векторів (визначник > 0).'
                  : 'Ліва трійка векторів (визначник < 0).'}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (labId === 'm2-plane-normal-intercepts') {
    const D = -12;
    const aInt = (-D / plA).toFixed(1);
    const bInt = (-D / plB).toFixed(1);
    const cInt = (-D / plC).toFixed(1);
    return (
      <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Sliders className="h-4 w-4 text-primary" />
          <span>3D-лабораторія: площина, нормаль та відрізки на осях</span>
        </div>
        <LabMissionBanner
          mission={mission}
          completed={missionCompleted}
          onComplete={onCompleteMission}
          params={{ A: plA, B: plB, C: plC, D, aInt: -D / plA, bInt: -D / plB, cInt: -D / plC }}
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-7">
            <Plot3D
              scene={{
                kind: '3d-plane-normal',
                A: plA,
                B: plB,
                C: plC,
                D,
                point: [0, 0, -D / plC],
                pointLabel: 'M₀',
                showIntercepts: true,
              }}
              step={2}
              height={290}
              dark={dark}
            />
          </div>
          <div className="lg:col-span-5 space-y-3">
            <SliderRow label="Коефіцієнт $A$" value={plA} min={1} max={6} step={1} onChange={setPlA} />
            <SliderRow label="Коефіцієнт $B$" value={plB} min={1} max={6} step={1} onChange={setPlB} />
            <SliderRow label="Коефіцієнт $C$" value={plC} min={1} max={6} step={1} onChange={setPlC} />
            <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-1.5">
              <p className="text-muted-foreground">Загальне рівняння:</p>
              <MathFormula display latex={`${plA}x + ${plB}y + ${plC}z - 12 = 0`} />
              <p className="text-muted-foreground">У відрізках на осях:</p>
              <MathFormula display latex={`\\frac{x}{${aInt}} + \\frac{y}{${bInt}} + \\frac{z}{${cInt}} = 1`} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (labId === 'm2-two-planes') {
    const n1: [number, number, number] = [1, 0, 1];
    const n2: [number, number, number] = [p2A, p2B, p2C === 0 && p2A === 0 && p2B === 0 ? 1 : p2C];
    const dot = n1[0] * n2[0] + n1[1] * n2[1] + n1[2] * n2[2];
    const len1 = Math.hypot(...n1);
    const len2 = Math.hypot(...n2);
    const cosPhi = Math.min(1, Math.max(-1, Math.abs(dot) / (len1 * len2)));
    const angle = (Math.acos(cosPhi) * 180) / Math.PI;
    const isPerp = Math.abs(dot) < 1e-6;
    const isParallel = Math.abs(cosPhi - 1) < 1e-4;

    return (
      <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Sliders className="h-4 w-4 text-primary" />
          <span>3D-лабораторія: кут між двома площинами через їхні нормалі</span>
        </div>
        <LabMissionBanner
          mission={mission}
          completed={missionCompleted}
          onComplete={onCompleteMission}
          params={{
            A2: n2[0],
            B2: n2[1],
            C2: n2[2],
            dot,
            angleDeg: angle,
            isPerp: isPerp ? 1 : 0,
            isParallel: isParallel ? 1 : 0,
          }}
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-7">
            <Plot3D
              scene={{
                kind: '3d-two-planes',
                p1: [1, 0, 1, 0],
                p2: [n2[0], n2[1], n2[2], 0],
                showNormals: true,
              }}
              step={2}
              height={290}
              dark={dark}
            />
          </div>
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs text-muted-foreground">
              Фіксована площина <MathFormula latex="\alpha_1:\; x + z = 0" />,{' '}
              <MathFormula latex="\vec{n}_1 = (1; 0; 1)" />. Змінюйте <MathFormula latex="\vec{n}_2" />:
            </p>
            <SliderRow label="$A_2$" value={p2A} min={-2} max={2} step={1} onChange={setP2A} />
            <SliderRow label="$B_2$" value={p2B} min={-2} max={2} step={1} onChange={setP2B} />
            <SliderRow label="$C_2$" value={p2C} min={-2} max={2} step={1} onChange={setP2C} />
            <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-1.5">
              <MathFormula
                display
                latex={`\\cos\\varphi = \\frac{|${dot}|}{\\sqrt{2}\\cdot\\sqrt{${
                  n2[0] * n2[0] + n2[1] * n2[1] + n2[2] * n2[2]
                }}} \\approx ${cosPhi.toFixed(3)}`}
              />
              <p className="font-semibold text-foreground">
                Кут між площинами: φ ≈ {angle.toFixed(1)}°
                {isPerp ? ' (перпендикулярні!)' : isParallel ? ' (паралельні!)' : ''}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (labId === 'm3-line-3d-planes') {
    const safeS: [number, number, number] = sm === 0 && sn === 0 && sp === 0 ? [1, 1, 1] : [sm, sn, sp];
    return (
      <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Sliders className="h-4 w-4 text-primary" />
            <span>3D-лабораторія: пряма в просторі та перетин площин</span>
          </div>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setM3Mode('canonical')}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                m3Mode === 'canonical'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-surface-muted text-muted-foreground'
              }`}
            >
              Канонічна форма
            </button>
            <button
              type="button"
              onClick={() => setM3Mode('planes')}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                m3Mode === 'planes'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-surface-muted text-muted-foreground'
              }`}
            >
              Перетин 2 площин
            </button>
          </div>
        </div>
        <LabMissionBanner
          mission={mission}
          completed={missionCompleted}
          onComplete={onCompleteMission}
          params={{ mode: m3Mode, m: safeS[0], n: safeS[1], p: safeS[2] }}
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-7">
            <Plot3D
              scene={
                m3Mode === 'canonical'
                  ? { kind: '3d-line', p0: [1, 1, 1], s: safeS }
                  : {
                      kind: '3d-line',
                      p0: [0, 0, 0],
                      s: [0, 0, 1],
                      intersectingPlanes: [
                        [1, 1, 0, 0],
                        [1, -1, 0, 0],
                      ],
                    }
              }
              step={2}
              height={290}
              dark={dark}
            />
          </div>
          <div className="lg:col-span-5 space-y-3">
            {m3Mode === 'canonical' ? (
              <>
                <SliderRow label="Координата $m$" value={sm} min={-3} max={3} step={1} onChange={setSm} />
                <SliderRow label="Координата $n$" value={sn} min={-3} max={3} step={1} onChange={setSn} />
                <SliderRow label="Координата $p$" value={sp} min={-3} max={3} step={1} onChange={setSp} />
                <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-1.5">
                  <MathFormula
                    display
                    latex={`\\frac{x - 1}{${safeS[0]}} = \\frac{y - 1}{${safeS[1]}} = \\frac{z - 1}{${safeS[2]}}`}
                  />
                  <p className="text-muted-foreground">
                    Напрямний вектор: <MathFormula latex={`\\vec{s} = (${safeS[0]}; ${safeS[1]}; ${safeS[2]})`} />
                  </p>
                </div>
              </>
            ) : (
              <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-2 leading-relaxed">
                <p className="font-semibold text-foreground">Пряма як лінія перетину двох площин:</p>
                <MathFormula display latex={'\\begin{cases} x + y = 0, \\\\ x - y = 0. \\end{cases}'} />
                <p className="text-muted-foreground">
                  Нормалі <MathFormula latex="\vec{n}_1=(1;1;0)" /> і <MathFormula latex="\vec{n}_2=(1;-1;0)" />. Їхній
                  векторний добуток дає напрямний вектор прямої перетину:
                </p>
                <MathFormula display latex={'\\vec{s} = \\vec{n}_1 \\times \\vec{n}_2 = (0;\\, 0;\\, -2) \\parallel Oz'} />
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (labId === 'm3-line-plane-angle') {
    const n: [number, number, number] = [0, 0, 1];
    const s: [number, number, number] = lpM === 0 && lpN === 0 && lpP === 0 ? [1, 0, 1] : [lpM, lpN, lpP];
    const dot = Math.abs(n[0] * s[0] + n[1] * s[1] + n[2] * s[2]);
    const sinPhi = Math.min(1, dot / Math.hypot(...s));
    const phiDeg = (Math.asin(sinPhi) * 180) / Math.PI;
    const isParallel = Math.abs(dot) < 1e-6;
    const isPerp = Math.abs(sinPhi - 1) < 1e-4;

    return (
      <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Sliders className="h-4 w-4 text-primary" />
          <span>
            <MathText text={'3D-лабораторія: кут $\\varphi$ між прямою та площиною ($z = 0$)'} />
          </span>
        </div>
        <LabMissionBanner
          mission={mission}
          completed={missionCompleted}
          onComplete={onCompleteMission}
          params={{
            m: s[0],
            n: s[1],
            p: s[2],
            sinPhi,
            angleDeg: phiDeg,
            isParallel: isParallel ? 1 : 0,
            isPerp: isPerp ? 1 : 0,
          }}
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-7">
            <Plot3D
              scene={{
                kind: '3d-line-and-plane',
                plane: [0, 0, 1, 0],
                lineP0: [0, 0, 0],
                lineS: s,
                intersectionPoint: [0, 0, 0],
              }}
              step={2}
              height={290}
              dark={dark}
            />
          </div>
          <div className="lg:col-span-5 space-y-3">
            <SliderRow label="$m$" value={lpM} min={-3} max={3} step={1} onChange={setLpM} />
            <SliderRow label="$n$" value={lpN} min={-3} max={3} step={1} onChange={setLpN} />
            <SliderRow label="$p$ (вертикальна складова)" value={lpP} min={-3} max={3} step={1} onChange={setLpP} />
            <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-1.5">
              <MathFormula
                display
                latex={`\\sin\\varphi = \\frac{|\\vec{s}\\cdot\\vec{n}|}{|\\vec{n}|\\cdot|\\vec{s}|} = \\frac{|${s[2]}|}{\\sqrt{${
                  s[0] * s[0] + s[1] * s[1] + s[2] * s[2]
                }}} \\approx ${sinPhi.toFixed(3)}`}
              />
              <p className="font-semibold text-foreground">
                Кут <MathFormula latex={`\\varphi \\approx ${phiDeg.toFixed(1)}^\\circ`} />
                {isParallel ? ' — пряма паралельна площині!' : isPerp ? ' — пряма перпендикулярна площині!' : ''}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (labId === 'm5-cylinders') {
    const cylLabels = [
      { id: 'cyl-circular', name: 'Круговий' },
      { id: 'cyl-elliptic', name: 'Еліптичний' },
      { id: 'cyl-hyperbolic', name: 'Гіперболічний' },
      { id: 'cyl-parabolic', name: 'Параболічний' },
    ] as const;

    const eqLatex =
      cylType === 'cyl-circular'
        ? `x^2 + y^2 = ${+(cylA * cylA).toFixed(2)}`
        : cylType === 'cyl-elliptic'
        ? `\\frac{x^2}{${+(cylA * cylA).toFixed(2)}} + \\frac{y^2}{${+(cylB * cylB).toFixed(2)}} = 1`
        : cylType === 'cyl-hyperbolic'
        ? `\\frac{x^2}{${+(cylA * cylA).toFixed(2)}} - \\frac{y^2}{${+(cylB * cylB).toFixed(2)}} = 1`
        : `y^2 = ${+(2 * cylP).toFixed(2)}x`;

    return (
      <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Sliders className="h-4 w-4 text-primary" />
            <span>
              <MathText text={'3D-галерея: чотири циліндри другого порядку (твірна $\\parallel Oz$)'} />
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {cylLabels.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setCylType(item.id)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                  cylType === item.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-surface-muted text-muted-foreground hover:text-foreground'
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
        <LabMissionBanner
          mission={mission}
          completed={missionCompleted}
          onComplete={onCompleteMission}
          params={{ mode: cylType, surfaceType: cylType, a: cylA, b: cylB, R: cylA, p: cylP }}
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-7">
            <Plot3D
              scene={{
                kind: '3d-surface',
                surfaceType: cylType,
                a: cylA,
                b: cylB,
                R: cylA,
                p: cylP,
              }}
              height={295}
              dark={dark}
            />
          </div>
          <div className="lg:col-span-5 space-y-3">
            {cylType !== 'cyl-parabolic' ? (
              <>
                <SliderRow
                  label={cylType === 'cyl-circular' ? 'Радіус $R$' : 'Піввісь $a$'}
                  value={cylA}
                  min={1}
                  max={3.2}
                  step={0.2}
                  onChange={setCylA}
                />
                {cylType !== 'cyl-circular' && (
                  <SliderRow label="Піввісь $b$" value={cylB} min={1} max={3.2} step={0.2} onChange={setCylB} />
                )}
              </>
            ) : (
              <SliderRow label="Параметр $p$" value={cylP} min={0.8} max={4} step={0.2} onChange={setCylP} />
            )}
            <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-1.5">
              <MathFormula display latex={eqLatex} />
              <p className="text-muted-foreground">
                Змінна <MathFormula latex="z" /> відсутня в рівнянні — тому твірна циліндра паралельна осі{' '}
                <MathFormula latex="Oz" />! Поверніть 3D-модель, щоб побачити форму напрямної в площині{' '}
                <MathFormula latex="Oxy" />.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (labId === 'm5-revolution-cone-sphere') {
    return (
      <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Sliders className="h-4 w-4 text-primary" />
            <span>3D-лабораторія: конус другого порядку та сфера</span>
          </div>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setRevType('cone')}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                revType === 'cone'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-surface-muted text-muted-foreground'
              }`}
            >
              Конус
            </button>
            <button
              type="button"
              onClick={() => setRevType('sphere')}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                revType === 'sphere'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-surface-muted text-muted-foreground'
              }`}
            >
              Сфера
            </button>
          </div>
        </div>
        <LabMissionBanner
          mission={mission}
          completed={missionCompleted}
          onComplete={onCompleteMission}
          params={{ mode: revType, a: revA, b: revB, c: revC, R: sphR }}
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-7">
            <Plot3D
              scene={
                revType === 'cone'
                  ? { kind: '3d-surface', surfaceType: 'cone', a: revA, b: revB, c: revC }
                  : { kind: '3d-surface', surfaceType: 'sphere', R: sphR, center: [0, 0, 0] }
              }
              height={295}
              dark={dark}
            />
          </div>
          <div className="lg:col-span-5 space-y-3">
            {revType === 'cone' ? (
              <>
                <SliderRow label="$a$" value={revA} min={1} max={3} step={0.2} onChange={setRevA} />
                <SliderRow label="$b$" value={revB} min={1} max={3} step={0.2} onChange={setRevB} />
                <SliderRow label="$c$" value={revC} min={1} max={3} step={0.2} onChange={setRevC} />
                <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-1">
                  <MathFormula
                    display
                    latex={`\\frac{x^2}{${+(revA * revA).toFixed(2)}} + \\frac{y^2}{${+(revB * revB).toFixed(
                      2
                    )}} - \\frac{z^2}{${+(revC * revC).toFixed(2)}} = 0`}
                  />
                  <p className="text-muted-foreground">
                    При <MathFormula latex="z = c" /> отримуємо напрямний еліпс{' '}
                    <MathFormula latex="\frac{x^2}{a^2}+\frac{y^2}{b^2}=1" />.
                  </p>
                </div>
              </>
            ) : (
              <>
                <SliderRow label="Радіус сфери $R$" value={sphR} min={1} max={3.2} step={0.2} onChange={setSphR} />
                <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-1">
                  <MathFormula display latex={`x^2 + y^2 + z^2 = ${(sphR * sphR).toFixed(2)}`} />
                  <p className="text-muted-foreground">Усі точки поверхні рівновіддалені від центра на відстань R.</p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  // m5-quadrics
  const quadOptions = [
    { id: 'ellipsoid', label: 'Еліпсоїд' },
    { id: 'hyperboloid-1', label: '1-порожн. гіперболоїд' },
    { id: 'hyperboloid-2', label: '2-порожн. гіперболоїд' },
    { id: 'paraboloid-elliptic', label: 'Еліпт. параболоїд' },
    { id: 'paraboloid-hyperbolic', label: 'Гіперб. параболоїд' },
  ] as const;

  const quadEq =
    quadType === 'ellipsoid'
      ? `\\frac{x^2}{${+(qA * qA).toFixed(2)}} + \\frac{y^2}{${+(qB * qB).toFixed(2)}} + \\frac{z^2}{${+(
          qC * qC
        ).toFixed(2)}} = 1`
      : quadType === 'hyperboloid-1'
      ? `\\frac{x^2}{${+(qA * qA).toFixed(2)}} + \\frac{y^2}{${+(qB * qB).toFixed(2)}} - \\frac{z^2}{${+(
          qC * qC
        ).toFixed(2)}} = 1`
      : quadType === 'hyperboloid-2'
      ? `\\frac{x^2}{${+(qA * qA).toFixed(2)}} + \\frac{y^2}{${+(qB * qB).toFixed(2)}} - \\frac{z^2}{${+(
          qC * qC
        ).toFixed(2)}} = -1`
      : quadType === 'paraboloid-elliptic'
      ? `\\frac{x^2}{${qA.toFixed(1)}} + \\frac{y^2}{${qB.toFixed(1)}} = 2z`
      : `\\frac{x^2}{${qA.toFixed(1)}} - \\frac{y^2}{${qB.toFixed(1)}} = 2z`;

  const isParaboloid = quadType === 'paraboloid-elliptic' || quadType === 'paraboloid-hyperbolic';

  return (
    <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Sliders className="h-4 w-4 text-primary" />
          <span>
            <MathText text={'3D-атлас канонічних поверхонь 2-го порядку з перерізом $z = h$'} />
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {quadOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setQuadType(opt.id)}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                quadType === opt.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-surface-muted text-muted-foreground hover:text-foreground'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
      <LabMissionBanner
        mission={mission}
        completed={missionCompleted}
        onComplete={onCompleteMission}
        params={{
          mode: quadType,
          surfaceType: quadType,
          a: qA,
          b: qB,
          c: qC,
          p: qA,
          q: qB,
          h: sliceZ,
          sliceZ,
          showSlice: showSlice ? 1 : 0,
        }}
      />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-7">
          <Plot3D
            scene={{
              kind: '3d-surface',
              surfaceType: quadType,
              a: qA,
              b: qB,
              c: qC,
              p: qA,
              q: qB,
              sliceZ,
              showSlices: showSlice,
            }}
            height={310}
            dark={dark}
          />
        </div>
        <div className="lg:col-span-5 space-y-3">
          <SliderRow label={isParaboloid ? 'Параметр $p$' : 'Піввісь $a$'} value={qA} min={1} max={3.2} step={0.2} onChange={setQA} />
          <SliderRow label={isParaboloid ? 'Параметр $q$' : 'Піввісь $b$'} value={qB} min={1} max={3.2} step={0.2} onChange={setQB} />
          {!isParaboloid && (
            <SliderRow label="Піввісь $c$" value={qC} min={1} max={3} step={0.2} onChange={setQC} />
          )}
          <div className="pt-1 border-t border-border space-y-2">
            <label className="flex items-center gap-2 text-xs font-medium text-foreground cursor-pointer">
              <input
                type="checkbox"
                checked={showSlice}
                onChange={(e) => setShowSlice(e.target.checked)}
                className="rounded border-border accent-primary"
              />
              <span>
                <MathText text={'Показати січну площину $z = h$'} />
              </span>
            </label>
            {showSlice && (
              <SliderRow label="Висота перерізу $h$" value={sliceZ} min={-2} max={2} step={0.25} onChange={setSliceZ} />
            )}
          </div>
          <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-1">
            <MathFormula display latex={quadEq} />
          </div>
        </div>
      </div>
    </div>
  );
}
