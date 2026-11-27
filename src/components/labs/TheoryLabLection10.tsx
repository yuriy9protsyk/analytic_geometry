import { useState } from 'react';
import { Sliders } from 'lucide-react';
import type { LabMission } from '../../types/course';
import { MathFormula, MathText } from '../MathText';
import { Plot2D } from '../visuals/Plot2D';
import { LabMissionBanner } from './LabMissionBanner';

interface LabLection10Props {
  labId: 'm6-linear-comb-subspace' | 'm6-rotation-translation' | 'm6-euclidean-norm';
  mission?: LabMission;
  missionCompleted?: boolean;
  onCompleteMission?: (missionId: string) => void;
}

function SliderControl({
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

export function TheoryLabLection10({
  labId,
  mission,
  missionCompleted,
  onCompleteMission,
}: LabLection10Props) {
  // Lab 1: Linear combinations, basis & 1st-quadrant counterexample
  const [e1x, setE1x] = useState(2);
  const [e1y, setE1y] = useState(1);
  const [e2x, setE2x] = useState(1);
  const [e2y, setE2y] = useState(3);
  const [alpha, setAlpha] = useState(1.5);
  const [beta, setBeta] = useState(1);
  const [showQuadCounter, setShowQuadCounter] = useState(false);

  // Lab 2: Rotation & parallel translation (Lecture 10 figures!)
  const [phiDeg, setPhiDeg] = useState(30);
  const [shiftA, setShiftA] = useState(2);
  const [shiftB, setShiftB] = useState(1);
  const [xPrime, setXPrime] = useState(2);
  const [yPrime, setYPrime] = useState(1);

  // Lab 3: Euclidean inner product, Cauchy-Bunyakovsky & norms
  const [vx1, setVx1] = useState(3);
  const [vx2, setVx2] = useState(0);
  const [vy1, setVy1] = useState(0);
  const [vy2, setVy2] = useState(2);
  const [normType, setNormType] = useState<'l2' | 'linf'>('l2');

  if (labId === 'm6-linear-comb-subspace') {
    const det = e1x * e2y - e1y * e2x;
    const isIndependent = Math.abs(det) > 1e-6;
    const bothZero = e1x === 0 && e1y === 0 && e2x === 0 && e2y === 0;
    const rx = alpha * e1x + beta * e2x;
    const ry = alpha * e1y + beta * e2y;
    const leavesFirstQuad = showQuadCounter && (rx < 0 || ry < 0);

    return (
      <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Sliders className="h-4 w-4 text-primary" />
            <span>
              <MathText text={'Інтерактивна лабораторія: лінійна комбінація, база та контрприклад у $\\mathbb{R}^2$'} />
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                setE1x(2);
                setE1y(1);
                setE2x(4);
                setE2y(2);
              }}
              className="rounded-lg bg-surface-muted px-2.5 py-1 text-xs font-medium text-foreground hover:bg-primary-soft hover:text-primary transition-colors"
            >
              Залежні (det = 0)
            </button>
            <button
              type="button"
              onClick={() => setShowQuadCounter((v) => !v)}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                showQuadCounter
                  ? 'bg-emerald-600 text-white'
                  : 'bg-surface-muted text-muted-foreground hover:text-foreground'
              }`}
            >
              {showQuadCounter ? '1-й кут (Приклад 7): увімк.' : 'Показати 1-й кут'}
            </button>
          </div>
        </div>

        <LabMissionBanner
          mission={mission}
          completed={missionCompleted}
          onComplete={onCompleteMission}
          params={{
            e1x,
            e1y,
            e2x,
            e2y,
            alpha,
            beta,
            det,
            rx,
            ry,
            leavesFirstQuad: leavesFirstQuad ? 1 : 0,
          }}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-7">
            <Plot2D
              scene={{
                kind: '2d-linear-basis',
                e1: [e1x, e1y],
                e2: [e2x, e2y],
                c1: alpha,
                c2: beta,
                showParallelogram: true,
                highlightFirstQuadrant: showQuadCounter,
              }}
              step={2}
              height={280}
            />
          </div>
          <div className="lg:col-span-5 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <SliderControl label="$e_{1x}$" value={e1x} min={-3} max={4} step={1} onChange={setE1x} />
              <SliderControl label="$e_{1y}$" value={e1y} min={-3} max={4} step={1} onChange={setE1y} />
              <SliderControl label="$e_{2x}$" value={e2x} min={-3} max={4} step={1} onChange={setE2x} />
              <SliderControl label="$e_{2y}$" value={e2y} min={-3} max={4} step={1} onChange={setE2y} />
              <SliderControl label="Коеф. $\alpha$" value={alpha} min={-2} max={2} step={0.5} onChange={setAlpha} />
              <SliderControl label="Коеф. $\beta$" value={beta} min={-2} max={2} step={0.5} onChange={setBeta} />
            </div>

            <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-1.5">
              <MathFormula
                display
                latex={`\\vec{x} = ${alpha}\\vec{e}_1 + (${beta})\\vec{e}_2 = (${rx.toFixed(1)};\\, ${ry.toFixed(1)})`}
              />
              <p className={isIndependent ? 'font-semibold text-emerald-700 dark:text-emerald-300' : 'font-semibold text-rose-600 dark:text-rose-400'}>
                <MathFormula latex={`\\det = ${det}`} /> —{' '}
                {isIndependent
                  ? 'вектори лінійно незалежні й утворюють базу в R²!'
                  : bothZero
                  ? 'обидва вектори нульові, dim L = 0!'
                  : 'вектори лінійно залежні (колінеарні), dim L = 1!'}
              </p>
              {leavesFirstQuad && (
                <p className="text-rose-600 dark:text-rose-400 font-medium">
                  Вектор вийшов за межі 1-го координатного кута — тому 1-й кут НЕ є лінійним простором!
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (labId === 'm6-rotation-translation') {
    const rad = (phiDeg * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    const fmt2 = (v: number) => (Math.abs(v) < 1e-9 ? 0 : v).toFixed(2);
    const xOld = cos * xPrime - sin * yPrime + shiftA;
    const yOld = sin * xPrime + cos * yPrime + shiftB;

    return (
      <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Sliders className="h-4 w-4 text-primary" />
            <span>
              <MathText text={'Інтерактивна лабораторія: поворот на кут $\\varphi$ та паралельний перенос на $(a, b)$'} />
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[
              { label: 'Лише поворот 45°', p: 45, a: 0, b: 0 },
              { label: 'Лише перенос', p: 0, a: 2, b: 1.5 },
              { label: 'Комбінація', p: 30, a: 2, b: 1 },
            ].map((pr) => (
              <button
                key={pr.label}
                type="button"
                onClick={() => {
                  setPhiDeg(pr.p);
                  setShiftA(pr.a);
                  setShiftB(pr.b);
                }}
                className="rounded-lg bg-surface-muted px-2.5 py-1 text-xs font-medium text-foreground hover:bg-primary-soft hover:text-primary transition-colors"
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
          params={{ phiDeg, a: shiftA, b: shiftB, xPrime, yPrime, xOld, yOld }}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-7">
            <Plot2D
              scene={{
                kind: '2d-coord-transform',
                phiDeg,
                shiftA,
                shiftB,
                pointPrime: [xPrime, yPrime],
                showTriangle: true,
              }}
              step={2}
              height={290}
            />
          </div>
          <div className="lg:col-span-5 space-y-3">
            <SliderControl label="Кут повороту $\varphi$ (°)" value={phiDeg} min={-90} max={180} step={15} onChange={setPhiDeg} />
            <div className="grid grid-cols-2 gap-3">
              <SliderControl label="Перенос $a$" value={shiftA} min={-2} max={3} step={0.5} onChange={setShiftA} />
              <SliderControl label="Перенос $b$" value={shiftB} min={-2} max={3} step={0.5} onChange={setShiftB} />
              <SliderControl label="Нова $x'$" value={xPrime} min={-2} max={3} step={0.5} onChange={setXPrime} />
              <SliderControl label="Нова $y'$" value={yPrime} min={-2} max={3} step={0.5} onChange={setYPrime} />
            </div>

            <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-1.5">
              <MathFormula
                display
                latex={`H = \\begin{pmatrix} ${fmt2(cos)} & ${fmt2(-sin)} \\\\ ${fmt2(sin)} & ${fmt2(cos)} \\end{pmatrix}`}
              />
              <p className="text-muted-foreground">
                Координати точки <MathFormula latex="M" /> у вихідній системі <MathFormula latex="Oxy" />:
              </p>
              <MathFormula
                display
                latex={`\\begin{cases} x = ${xOld.toFixed(2)}, \\\\ y = ${yOld.toFixed(2)}. \\end{cases}`}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // m6-euclidean-norm
  const dot = vx1 * vy1 + vx2 * vy2;
  const normX = normType === 'l2' ? Math.hypot(vx1, vx2) : Math.max(Math.abs(vx1), Math.abs(vx2));
  const normY = normType === 'l2' ? Math.hypot(vy1, vy2) : Math.max(Math.abs(vy1), Math.abs(vy2));
  const normSum =
    normType === 'l2'
      ? Math.hypot(vx1 + vy1, vx2 + vy2)
      : Math.max(Math.abs(vx1 + vy1), Math.abs(vx2 + vy2));
  const normXL2 = Math.hypot(vx1, vx2);
  const normYL2 = Math.hypot(vy1, vy2);
  const isOrth = Math.abs(dot) < 1e-6 && normXL2 > 0 && normYL2 > 0;

  return (
    <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Sliders className="h-4 w-4 text-primary" />
          <span>Інтерактивна лабораторія: скалярний добуток, ортогональність та норми</span>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setNormType('l2')}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
              normType === 'l2'
                ? 'bg-primary text-primary-foreground'
                : 'bg-surface-muted text-muted-foreground hover:text-foreground'
            }`}
          >
            Евклідова норма (коло)
          </button>
          <button
            type="button"
            onClick={() => setNormType('linf')}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
              normType === 'linf'
                ? 'bg-primary text-primary-foreground'
                : 'bg-surface-muted text-muted-foreground hover:text-foreground'
            }`}
          >
            Максимум-норма (квадрат)
          </button>
        </div>
      </div>

      <LabMissionBanner
        mission={mission}
        completed={missionCompleted}
        onComplete={onCompleteMission}
        params={{
          mode: normType,
          x1: vx1,
          x2: vx2,
          y1: vy1,
          y2: vy2,
          dot,
          normX,
          normY,
          isOrth: isOrth ? 1 : 0,
        }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-7">
          <Plot2D
            scene={{
              kind: '2d-euclidean-vectors',
              x: [vx1, vx2],
              y: [vy1, vy2],
              normType,
              showSum: true,
            }}
            step={2}
            height={280}
          />
        </div>
        <div className="lg:col-span-5 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <SliderControl label="$x_1$" value={vx1} min={-3} max={4} step={0.5} onChange={setVx1} />
            <SliderControl label="$x_2$" value={vx2} min={-3} max={4} step={0.5} onChange={setVx2} />
            <SliderControl label="$y_1$" value={vy1} min={-3} max={4} step={0.5} onChange={setVy1} />
            <SliderControl label="$y_2$" value={vy2} min={-3} max={4} step={0.5} onChange={setVy2} />
          </div>

          <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-1.5">
            <p className="text-muted-foreground">
              Скалярний добуток: <MathFormula latex={`(\\vec{x}, \\vec{y}) = ${dot.toFixed(2)}`} />
              {isOrth && <strong className="ml-1.5 text-rose-600 dark:text-rose-400">· Ортогональні!</strong>}
            </p>
            <p className="text-muted-foreground">
              Коші–Буняковський:{' '}
              <MathFormula
                latex={`|${dot.toFixed(2)}| \\le ${normXL2.toFixed(2)}\\cdot ${normYL2.toFixed(2)} = ${(
                  normXL2 * normYL2
                ).toFixed(2)}`}
              />
            </p>
            <p className="text-muted-foreground">
              Нерівність трикутника:{' '}
              <MathFormula
                latex={`\\|\\vec{x}+\\vec{y}\\| = ${normSum.toFixed(2)} \\le ${normX.toFixed(2)} + ${normY.toFixed(
                  2
                )} = ${(normX + normY).toFixed(2)}`}
              />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
