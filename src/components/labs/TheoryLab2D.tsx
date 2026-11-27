import { useState } from 'react';
import { Sliders } from 'lucide-react';
import type { LabMission } from '../../types/course';
import { MathFormula, MathText } from '../MathText';
import { Plot2D } from '../visuals/Plot2D';
import { LabMissionBanner } from './LabMissionBanner';

interface Lab2DProps {
  labId:
    | 'm1-line-forms'
    | 'm1-line-angle-dist'
    | 'm4-circle'
    | 'm4-ellipse'
    | 'm4-hyperbola'
    | 'm4-parabola'
    | 'm4-eccentricity';
  mission?: LabMission;
  missionCompleted?: boolean;
  onCompleteMission?: (missionId: string) => void;
}

function SliderField({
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

function formatSigned(val: number, varName: string, isFirst = false): string {
  if (Math.abs(val) < 1e-6) return '';
  const absNum = +(Math.abs(val).toFixed(2));
  const abs = String(absNum);
  const coef = varName && abs === '1' ? '' : abs;
  if (isFirst) {
    return val < 0 ? `-${coef}${varName}` : `${coef}${varName}`;
  }
  return val < 0 ? ` - ${coef}${varName}` : ` + ${coef}${varName}`;
}

export function TheoryLab2D({
  labId,
  mission,
  missionCompleted,
  onCompleteMission,
}: Lab2DProps) {
  // M1 Line forms state
  const [m1Mode, setM1Mode] = useState<'normal' | 'slope' | 'intercepts'>('normal');
  const [lineA, setLineA] = useState(2);
  const [lineB, setLineB] = useState(-3);
  const [lineX0, setLineX0] = useState(1);
  const [lineY0, setLineY0] = useState(1);
  const [lineK, setLineK] = useState(1);
  const [lineSlopeB, setLineSlopeB] = useState(1);
  const [intA, setIntA] = useState(4);
  const [intB, setIntB] = useState(3);

  // M1 Angle & Distance state
  const [m1SubMode, setM1SubMode] = useState<'angle' | 'dist'>('angle');
  const [k1, setK1] = useState(2);
  const [k2, setK2] = useState(-0.5);
  const [distX0, setDistX0] = useState(2);
  const [distY0, setDistY0] = useState(3);
  const [distA, setDistA] = useState(3);
  const [distB, setDistB] = useState(4);
  const [distC, setDistC] = useState(-6);

  // M4 Circle state
  const [circA, setCircA] = useState(1);
  const [circB, setCircB] = useState(-1);
  const [circR, setCircR] = useState(3);

  // M4 Ellipse state
  const [elA, setElA] = useState(5);
  const [elB, setElB] = useState(3);

  // M4 Hyperbola state
  const [hypA, setHypA] = useState(3);
  const [hypB, setHypB] = useState(2);
  const [showConjugate, setShowConjugate] = useState(true);

  // M4 Parabola state
  const [parP, setParP] = useState(4);
  const [parMx, setParMx] = useState(2);

  // M4 Eccentricity state
  const [ecc, setEcc] = useState(0.7);

  if (labId === 'm1-line-forms') {
    const safeA = lineA === 0 && lineB === 0 ? 1 : lineA;
    const lineC = -(safeA * lineX0 + lineB * lineY0);
    const phiDeg = (Math.atan(lineK) * 180) / Math.PI;
    const inclinationDeg = phiDeg < 0 ? 180 + phiDeg : phiDeg;
    const safeIntA = intA === 0 ? 1 : intA;
    const safeIntB = intB === 0 ? 1 : intB;

    return (
      <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Sliders className="h-4 w-4 text-primary" />
            <span>Інтерактивна лабораторія: форми рівняння прямої</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'normal', label: 'Точка і нормаль' },
                { id: 'slope', label: 'Кутовий коефіцієнт' },
                { id: 'intercepts', label: 'У відрізках' },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setM1Mode(btn.id)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                  m1Mode === btn.id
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
          params={{
            mode: m1Mode,
            A: safeA,
            B: lineB,
            C: lineC,
            x0: lineX0,
            y0: lineY0,
            k: lineK,
            b: lineSlopeB,
            intA: safeIntA,
            intB: safeIntB,
            angleDeg: inclinationDeg,
          }}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-7">
            {m1Mode === 'normal' && (
              <Plot2D
                scene={{
                  kind: '2d-line-normal',
                  x0: lineX0,
                  y0: lineY0,
                  A: safeA,
                  B: lineB,
                  C: lineC,
                }}
                height={270}
              />
            )}
            {m1Mode === 'slope' && (
              <Plot2D
                scene={{
                  kind: '2d-two-lines',
                  k1: lineK,
                  b1: lineSlopeB,
                  k2: 0,
                  b2: 0,
                  label1: `y = ${lineK}x ${lineSlopeB >= 0 ? '+' : '-'} ${Math.abs(lineSlopeB)}`,
                  label2: 'Вісь Ox',
                  angleLabel: `φ ≈ ${inclinationDeg.toFixed(1)}°`,
                }}
                step={2}
                height={270}
              />
            )}
            {m1Mode === 'intercepts' && (
              <Plot2D
                scene={{
                  kind: '2d-line-two-points',
                  x1: safeIntA,
                  y1: 0,
                  x2: 0,
                  y2: safeIntB,
                  aIntercept: safeIntA,
                  bIntercept: safeIntB,
                }}
                step={2}
                height={270}
              />
            )}
          </div>

          <div className="lg:col-span-5 space-y-3">
            {m1Mode === 'normal' && (
              <>
                <div className="grid grid-cols-2 gap-3">
                  <SliderField label="$A$" value={lineA} min={-4} max={4} step={1} onChange={setLineA} />
                  <SliderField label="$B$" value={lineB} min={-4} max={4} step={1} onChange={setLineB} />
                  <SliderField label="$x_0$" value={lineX0} min={-3} max={3} step={1} onChange={setLineX0} />
                  <SliderField label="$y_0$" value={lineY0} min={-3} max={3} step={1} onChange={setLineY0} />
                </div>
                <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-1.5">
                  <p className="font-medium text-muted-foreground">
                    Нормаль <MathFormula latex={`\\vec{n} = (${safeA}; ${lineB})`} />, точка{' '}
                    <MathFormula latex={`M_0(${lineX0}; ${lineY0})`} />:
                  </p>
                  <MathFormula
                    display
                    latex={`${safeA}(x ${lineX0 >= 0 ? '-' : '+'} ${Math.abs(lineX0)}) ${
                      lineB >= 0 ? '+' : '-'
                    } ${Math.abs(lineB)}(y ${lineY0 >= 0 ? '-' : '+'} ${Math.abs(lineY0)}) = 0`}
                  />
                  <p className="text-muted-foreground">Загальне рівняння:</p>
                  <MathFormula
                    display
                    latex={`${formatSigned(safeA, 'x', true)}${formatSigned(
                      lineB,
                      'y',
                      Math.abs(safeA) < 1e-6
                    )}${formatSigned(lineC, '')} = 0`}
                  />
                </div>
              </>
            )}

            {m1Mode === 'slope' && (
              <>
                <div className="space-y-3">
                  <SliderField
                    label="Кутовий коефіцієнт $k = \operatorname{tg}\varphi$"
                    value={lineK}
                    min={-3}
                    max={3}
                    step={0.25}
                    onChange={setLineK}
                  />
                  <SliderField
                    label="Відрізок на осі $Oy$: $b$"
                    value={lineSlopeB}
                    min={-4}
                    max={4}
                    step={0.5}
                    onChange={setLineSlopeB}
                  />
                </div>
                <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-1.5">
                  <MathFormula
                    display
                    latex={`y = ${lineK}x ${lineSlopeB >= 0 ? '+' : '-'} ${Math.abs(lineSlopeB)}`}
                  />
                  <p className="text-muted-foreground">
                    Кут нахилу до додатної осі <MathFormula latex="Ox" />:{' '}
                    <strong className="text-foreground">
                      {phiDeg < 0 ? (180 + phiDeg).toFixed(1) : phiDeg.toFixed(1)}°
                    </strong>
                  </p>
                </div>
              </>
            )}

            {m1Mode === 'intercepts' && (
              <>
                <div className="space-y-3">
                  <SliderField label="Відрізок $a$ на осі $Ox$" value={intA} min={-5} max={5} step={1} onChange={setIntA} />
                  <SliderField label="Відрізок $b$ на осі $Oy$" value={intB} min={-5} max={5} step={1} onChange={setIntB} />
                </div>
                <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-1.5">
                  <MathFormula display latex={`\\frac{x}{${safeIntA}} + \\frac{y}{${safeIntB}} = 1`} />
                  <p className="text-muted-foreground">
                    Перетини з осями: <MathFormula latex={`A(${safeIntA}; 0)`} /> та{' '}
                    <MathFormula latex={`B(0; ${safeIntB})`} />.
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (labId === 'm1-line-angle-dist') {
    const isParallel = Math.abs(k1 - k2) < 1e-6;
    const isPerp = Math.abs(1 + k1 * k2) < 1e-4;
    const tgVal = isPerp ? Infinity : Math.abs((k2 - k1) / (1 + k1 * k2));
    const angleDeg = isPerp ? 90 : (Math.atan(tgVal) * 180) / Math.PI;
    const safeDA = distA === 0 && distB === 0 ? 1 : distA;
    const dVal = Math.abs(safeDA * distX0 + distB * distY0 + distC) / Math.hypot(safeDA, distB);

    return (
      <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Sliders className="h-4 w-4 text-primary" />
            <span>Інтерактивна лабораторія: кут між прямими та відстань</span>
          </div>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setM1SubMode('angle')}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                m1SubMode === 'angle'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-surface-muted text-muted-foreground'
              }`}
            >
              Кут між прямими
            </button>
            <button
              type="button"
              onClick={() => setM1SubMode('dist')}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                m1SubMode === 'dist'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-surface-muted text-muted-foreground'
              }`}
            >
              Відстань від точки
            </button>
          </div>
        </div>

        <LabMissionBanner
          mission={mission}
          completed={missionCompleted}
          onComplete={onCompleteMission}
          params={{
            mode: m1SubMode,
            k1,
            k2,
            angleDeg,
            isParallel: isParallel ? 1 : 0,
            isPerp: isPerp ? 1 : 0,
            x0: distX0,
            y0: distY0,
            A: safeDA,
            B: distB,
            C: distC,
            d: dVal,
          }}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-7">
            {m1SubMode === 'angle' ? (
              <Plot2D
                scene={{
                  kind: '2d-two-lines',
                  k1,
                  b1: 0.5,
                  k2,
                  b2: 2,
                  label1: `l₁: y = ${k1}x + 0.5`,
                  label2: `l₂: y = ${k2}x + 2`,
                  showPerp: isPerp,
                  angleLabel: isParallel ? '∥ (0°)' : isPerp ? undefined : `φ ≈ ${angleDeg.toFixed(1)}°`,
                }}
                step={2}
                height={270}
              />
            ) : (
              <Plot2D
                scene={{
                  kind: '2d-point-to-line',
                  A: safeDA,
                  B: distB,
                  C: distC,
                  x0: distX0,
                  y0: distY0,
                  pointLabel: `M₀(${distX0}; ${distY0})`,
                }}
                step={2}
                height={270}
              />
            )}
          </div>

          <div className="lg:col-span-5 space-y-3">
            {m1SubMode === 'angle' ? (
              <>
                <SliderField label="Коефіцієнт $k_1$" value={k1} min={-3} max={3} step={0.25} onChange={setK1} />
                <SliderField label="Коефіцієнт $k_2$" value={k2} min={-3} max={3} step={0.25} onChange={setK2} />
                <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-2">
                  {isParallel ? (
                    <p className="font-semibold text-success">
                      Прямі паралельні! <MathFormula latex="k_1 = k_2 \Rightarrow \varphi = 0^\circ" />
                    </p>
                  ) : isPerp ? (
                    <p className="font-semibold text-warning">
                      Прямі перпендикулярні! <MathFormula latex="k_1 \cdot k_2 = -1 \Rightarrow \varphi = 90^\circ" />
                    </p>
                  ) : (
                    <>
                      <MathFormula
                        display
                        latex={`\\operatorname{tg}\\varphi = \\left|\\frac{${k2} - (${k1})}{1 + (${k1})(${k2})}\\right| \\approx ${tgVal.toFixed(
                          2
                        )}`}
                      />
                      <p className="text-muted-foreground">
                        Гострий кут: <strong className="text-foreground">φ ≈ {angleDeg.toFixed(1)}°</strong>
                      </p>
                    </>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-3">
                  <SliderField label="$x_0$" value={distX0} min={-2} max={5} step={1} onChange={setDistX0} />
                  <SliderField label="$y_0$" value={distY0} min={-2} max={5} step={1} onChange={setDistY0} />
                  <SliderField label="$A$" value={distA} min={-4} max={4} step={1} onChange={setDistA} />
                  <SliderField label="$B$" value={distB} min={-4} max={4} step={1} onChange={setDistB} />
                </div>
                <SliderField label="$C$" value={distC} min={-12} max={8} step={1} onChange={setDistC} />
                <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-1">
                  <MathFormula
                    display
                    latex={`d = \\frac{|${safeDA}\\cdot(${distX0}) + (${distB})\\cdot(${distY0}) + (${distC})|}{\\sqrt{${safeDA}^2 + (${distB})^2}} \\approx ${dVal.toFixed(
                      2
                    )}`}
                  />
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (labId === 'm4-circle') {
    const genA = -2 * circA;
    const genB = -2 * circB;
    const genC = circA * circA + circB * circB - circR * circR;
    return (
      <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Sliders className="h-4 w-4 text-primary" />
          <span>Інтерактивне коло: канонічне й загальне рівняння</span>
        </div>
        <LabMissionBanner
          mission={mission}
          completed={missionCompleted}
          onComplete={onCompleteMission}
          params={{ a: circA, b: circB, R: circR }}
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-7">
            <Plot2D scene={{ kind: '2d-circle', a: circA, b: circB, R: circR }} step={2} height={270} />
          </div>
          <div className="lg:col-span-5 space-y-3">
            <SliderField label="Центр $a$" value={circA} min={-4} max={4} step={1} onChange={setCircA} />
            <SliderField label="Центр $b$" value={circB} min={-4} max={4} step={1} onChange={setCircB} />
            <SliderField label="Радіус $R$" value={circR} min={1} max={5} step={0.5} onChange={setCircR} />
            <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-1.5">
              <MathFormula
                display
                latex={`(x ${circA >= 0 ? '-' : '+'} ${Math.abs(circA)})^2 + (y ${
                  circB >= 0 ? '-' : '+'
                } ${Math.abs(circB)})^2 = ${+(circR * circR).toFixed(2)}`}
              />
              <p className="text-muted-foreground">Загальне рівняння:</p>
              <MathFormula
                display
                latex={`x^2 + y^2${formatSigned(genA, 'x')}${formatSigned(genB, 'y')}${formatSigned(
                  genC,
                  ''
                )} = 0`}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (labId === 'm4-ellipse') {
    const a = Math.max(elA, elB);
    const b = Math.min(elA, elB);
    const c = Math.sqrt(Math.max(0, a * a - b * b));
    const eps = c / a;
    return (
      <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Sliders className="h-4 w-4 text-primary" />
          <span>Інтерактивний еліпс: півосі, фокуси, ексцентриситет та директриси</span>
        </div>
        <LabMissionBanner
          mission={mission}
          completed={missionCompleted}
          onComplete={onCompleteMission}
          params={{ a: elA, b: elB, c, eps }}
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-7">
            <Plot2D scene={{ kind: '2d-ellipse', a: elA, b: elB, showDirectrices: true }} step={3} height={275} />
          </div>
          <div className="lg:col-span-5 space-y-3">
            <SliderField label="Піввісь $a$ (вздовж $Ox$)" value={elA} min={1.5} max={6} step={0.5} onChange={setElA} />
            <SliderField label="Піввісь $b$ (вздовж $Oy$)" value={elB} min={1.5} max={6} step={0.5} onChange={setElB} />
            <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-1.5">
              <MathFormula
                display
                latex={`\\frac{x^2}{${+(elA * elA).toFixed(2)}} + \\frac{y^2}{${+(elB * elB).toFixed(2)}} = 1`}
              />
              <p className="text-muted-foreground">
                <MathFormula latex={`c = \\sqrt{|a^2 - b^2|} \\approx ${c.toFixed(2)}`} />,{' '}
                <MathFormula latex={`\\varepsilon = \\frac{c}{${elA >= elB ? 'a' : 'b'}} \\approx ${eps.toFixed(2)}`} />
              </p>
              {Math.abs(elA - elB) < 0.01 ? (
                <p className="font-semibold text-primary">
                  При <MathFormula latex="a = b" /> еліпс перетворюється на коло (<MathFormula latex="\varepsilon = 0" />)!
                </p>
              ) : elA > elB ? (
                <p className="text-muted-foreground">
                  Директриси (при <MathFormula latex="a > b" />):{' '}
                  <MathFormula latex={`x = \\pm\\frac{a}{\\varepsilon} \\approx \\pm${(elA / eps).toFixed(2)}`} />
                </p>
              ) : (
                <p className="text-muted-foreground">
                  Директриси (при <MathFormula latex="b > a" />):{' '}
                  <MathFormula latex={`y = \\pm\\frac{b}{\\varepsilon} \\approx \\pm${(elB / eps).toFixed(2)}`} />
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (labId === 'm4-hyperbola') {
    const c = Math.hypot(hypA, hypB);
    const eps = c / hypA;
    return (
      <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Sliders className="h-4 w-4 text-primary" />
            <span>Інтерактивна гіпербола: основний прямокутник, асимптоти та спряжена гіпербола</span>
          </div>
          <button
            type="button"
            onClick={() => setShowConjugate((v) => !v)}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
              showConjugate
                ? 'bg-emerald-600 text-white'
                : 'bg-surface-muted text-muted-foreground hover:text-foreground'
            }`}
          >
            {showConjugate ? 'Спряжена: увімк.' : 'Показати спряжену'}
          </button>
        </div>
        <LabMissionBanner
          mission={mission}
          completed={missionCompleted}
          onComplete={onCompleteMission}
          params={{ a: hypA, b: hypB, c, eps, showConjugate: showConjugate ? 1 : 0 }}
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-7">
            <Plot2D
              scene={{
                kind: '2d-hyperbola',
                a: hypA,
                b: hypB,
                showConjugate,
                showDirectrices: true,
              }}
              step={4}
              height={280}
            />
          </div>
          <div className="lg:col-span-5 space-y-3">
            <SliderField label="Дійсна піввісь $a$" value={hypA} min={1} max={5} step={0.5} onChange={setHypA} />
            <SliderField label="Уявна піввісь $b$" value={hypB} min={1} max={5} step={0.5} onChange={setHypB} />
            <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-1.5">
              <MathFormula
                display
                latex={`\\frac{x^2}{${+(hypA * hypA).toFixed(2)}} - \\frac{y^2}{${+(hypB * hypB).toFixed(2)}} = 1`}
              />
              <p className="text-muted-foreground">
                Асимптоти: <MathFormula latex={`y = \\pm\\frac{${hypB}}{${hypA}}x`} />
              </p>
              <p className="text-muted-foreground">
                <MathFormula latex={`c = \\sqrt{a^2 + b^2} \\approx ${c.toFixed(2)}`} />,{' '}
                <MathFormula latex={`\\varepsilon = \\frac{c}{a} \\approx ${eps.toFixed(2)} > 1`} />
              </p>
              {Math.abs(hypA - hypB) < 0.01 && (
                <p className="font-semibold text-primary">
                  Рівностороння гіпербола (<MathFormula latex="a = b" />, основний прямокутник — квадрат)!
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (labId === 'm4-parabola') {
    const my = Math.sqrt(2 * parP * parMx);
    const distFocus = parMx + parP / 2;
    return (
      <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Sliders className="h-4 w-4 text-primary" />
          <span>
            <MathText text={'Інтерактивна парабола: перевірка рівності відстаней $MF = MB$'} />
          </span>
        </div>
        <LabMissionBanner
          mission={mission}
          completed={missionCompleted}
          onComplete={onCompleteMission}
          params={{ p: parP, x: parMx, y: my, MF: distFocus }}
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-7">
            <Plot2D
              scene={{
                kind: '2d-parabola',
                p: parP,
                highlightPoint: {
                  x: parMx,
                  y: Number(my.toFixed(2)),
                  label: `M(${parMx}; ${my.toFixed(1)})`,
                },
              }}
              step={3}
              height={275}
            />
          </div>
          <div className="lg:col-span-5 space-y-3">
            <SliderField label="Параметр $p > 0$" value={parP} min={1} max={8} step={0.5} onChange={setParP} />
            <SliderField label="Координата $x$ точки $M$" value={parMx} min={0.5} max={6} step={0.5} onChange={setParMx} />
            <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-1.5">
              <MathFormula display latex={`y^2 = ${+(2 * parP).toFixed(1)}x`} />
              <p className="text-muted-foreground">
                Фокус: <MathFormula latex={`F\\left(${+(parP / 2).toFixed(2)};\\, 0\\right)`} />, директриса:{' '}
                <MathFormula latex={`x = -${+(parP / 2).toFixed(2)}`} />
              </p>
              <p className="font-medium text-emerald-700 dark:text-emerald-300">
                <MathFormula latex={`MF = MB = x + \\frac{p}{2} = ${distFocus.toFixed(2)}`} />
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // m4-eccentricity
  const curveName =
    ecc < 0.98
      ? 'Еліпс (0 < ε < 1)'
      : ecc <= 1.02
      ? 'Парабола (ε = 1)'
      : 'Гіпербола (ε > 1)';

  return (
    <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Sliders className="h-4 w-4 text-primary" />
          <span>
            <MathText text={'Універсальний ексцентриситет $\\varepsilon$: один параметр — три криві'} />
          </span>
        </div>
        <span className="rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary">
          {curveName}
        </span>
      </div>
      <LabMissionBanner
        mission={mission}
        completed={missionCompleted}
        onComplete={onCompleteMission}
        params={{ ecc, eps: ecc }}
      />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7">
          {ecc < 0.98 ? (
            <Plot2D
              scene={{
                kind: '2d-ellipse',
                a: 4.5,
                b: Number((4.5 * Math.sqrt(Math.max(0.05, 1 - ecc * ecc))).toFixed(2)),
                showDirectrices: true,
              }}
              step={3}
              height={265}
            />
          ) : ecc <= 1.02 ? (
            <Plot2D scene={{ kind: '2d-parabola', p: 4 }} step={2} height={265} />
          ) : (
            <Plot2D
              scene={{
                kind: '2d-hyperbola',
                a: 2.5,
                b: Number((2.5 * Math.sqrt(ecc * ecc - 1)).toFixed(2)),
                showDirectrices: true,
              }}
              step={4}
              height={265}
            />
          )}
        </div>
        <div className="lg:col-span-5 space-y-3">
          <SliderField
            label="Ексцентриситет $\varepsilon = \frac{MF}{d}$"
            value={ecc}
            min={0.2}
            max={1.9}
            step={0.1}
            onChange={setEcc}
          />
          <div className="flex flex-wrap gap-1.5">
            {[
              { val: 0.6, label: 'Еліпс (0.6)' },
              { val: 1.0, label: 'Парабола (1.0)' },
              { val: 1.4, label: 'Гіпербола (1.4)' },
            ].map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => setEcc(preset.val)}
                className="rounded-lg border border-border bg-surface-muted px-2.5 py-1 text-xs font-medium text-foreground hover:border-primary transition-colors"
              >
                {preset.label}
              </button>
            ))}
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed text-pretty">
            Рухайте повзунок <MathFormula latex="\varepsilon" /> через одиницю: при{' '}
            <MathFormula latex="0 < \varepsilon < 1" /> крива замкнена (еліпс), рівно при{' '}
            <MathFormula latex="\varepsilon = 1" /> розкривається в параболу, а при{' '}
            <MathFormula latex="\varepsilon > 1" /> утворює дві вітки гіперболи!
          </p>
        </div>
      </div>
    </div>
  );
}
