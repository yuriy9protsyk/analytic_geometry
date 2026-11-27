import { useState } from 'react';
import { Sliders } from 'lucide-react';
import { MathFormula, MathText } from '../MathText';
import { Plot3D } from '../visuals/Plot3D';
import type { LabMission, Visual3DScene } from '../../types/course';
import { LabMissionBanner } from './LabMissionBanner';

interface LabLection13Props {
  labId: 'm9-17-surfaces-atlas' | 'm9-surface-reduction-lab';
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
  step = 0.2,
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

type GroupKey = 'I' | 'II' | 'III' | 'IV' | 'V';

interface SurfaceEntry {
  num: number;
  group: GroupKey;
  name: string;
  eqLatex: string;
  rankInfo: string;
  note: string;
  visualType:
    | 'ellipsoid'
    | 'hyperboloid-1'
    | 'hyperboloid-2'
    | 'cone'
    | 'paraboloid-elliptic'
    | 'paraboloid-hyperbolic'
    | 'cyl-elliptic'
    | 'cyl-hyperbolic'
    | 'cyl-parabolic'
    | 'pair-intersecting-planes'
    | 'pair-parallel-planes'
    | 'single-plane'
    | 'line-oz'
    | 'single-point'
    | 'empty';
  hasParams: 'abc' | 'ab' | 'p' | 'a' | 'none';
}

const SURFACES_17: SurfaceEntry[] = [
  {
    num: 1,
    group: 'I',
    name: 'Еліпсоїд',
    eqLatex: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} + \\frac{z^2}{c^2} = 1',
    rankInfo: 'rank A = 3 (усі знаки «+», справа +1)',
    note: 'Замкнена обмежена поверхня; перерізи координатними площинами — еліпси.',
    visualType: 'ellipsoid',
    hasParams: 'abc',
  },
  {
    num: 2,
    group: 'I',
    name: 'Однопорожнинний гіперболоїд',
    eqLatex: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} - \\frac{z^2}{c^2} = 1',
    rankInfo: 'rank A = 3 (два «+», один «−», справа +1)',
    note: 'Неперервна поверхня; при z = 0 має горловий еліпс із півосями a і b.',
    visualType: 'hyperboloid-1',
    hasParams: 'abc',
  },
  {
    num: 3,
    group: 'I',
    name: 'Двопорожнинний гіперболоїд',
    eqLatex: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} - \\frac{z^2}{c^2} = -1',
    rankInfo: 'rank A = 3 (два «+», один «−», справа −1)',
    note: 'Складається з двох окремих чаш (|z| ≥ c), симетричних відносно Oxy.',
    visualType: 'hyperboloid-2',
    hasParams: 'abc',
  },
  {
    num: 4,
    group: 'I',
    name: 'Конус',
    eqLatex: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = z^2',
    rankInfo: 'rank A = 3 (однорідне рівняння = 0, знаки +, +, −)',
    note: 'Дві конічні порожнини, що сходяться у вершині O(0; 0; 0).',
    visualType: 'cone',
    hasParams: 'ab',
  },
  {
    num: 10,
    group: 'I',
    name: 'Точка (вироджений конус)',
    eqLatex: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} + \\frac{z^2}{c^2} = 0',
    rankInfo: 'rank A = 3 (сума трьох квадратів = 0)',
    note: 'У дійсному просторі рівнянню задовольняє лише єдина точка (0; 0; 0).',
    visualType: 'single-point',
    hasParams: 'none',
  },
  {
    num: 11,
    group: 'I',
    name: 'Порожня множина (уявний еліпсоїд)',
    eqLatex: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} + \\frac{z^2}{c^2} = -1',
    rankInfo: 'rank A = 3 (сума трьох квадратів = −1 < 0)',
    note: 'Жодна дійсна трійка (x, y, z) не задовольняє рівняння — поверхня порожня.',
    visualType: 'empty',
    hasParams: 'none',
  },
  {
    num: 5,
    group: 'II',
    name: 'Еліптичний параболоїд',
    eqLatex: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 2z',
    rankInfo: 'rank A = 2 (однакові знаки) + лінійний доданок 2z',
    note: 'Нескінченна чаша вздовж Oz (z ≥ 0), горизонтальні перерізи — еліпси.',
    visualType: 'paraboloid-elliptic',
    hasParams: 'ab',
  },
  {
    num: 6,
    group: 'II',
    name: 'Гіперболічний параболоїд',
    eqLatex: '\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 2z',
    rankInfo: 'rank A = 2 (різні знаки) + лінійний доданок 2z',
    note: 'Сідлоподібна поверхня; перерізи z = h ≠ 0 — гіперболи, z = 0 — пара прямих.',
    visualType: 'paraboloid-hyperbolic',
    hasParams: 'ab',
  },
  {
    num: 7,
    group: 'III',
    name: 'Еліптичний циліндр',
    eqLatex: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1',
    rankInfo: 'rank A = 2 (два «+», z відсутня, справа +1)',
    note: 'Твірні паралельні осі Oz, напрямна — еліпс у площині Oxy.',
    visualType: 'cyl-elliptic',
    hasParams: 'ab',
  },
  {
    num: 8,
    group: 'III',
    name: 'Гіперболічний циліндр',
    eqLatex: '\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1',
    rankInfo: 'rank A = 2 (різні знаки, z відсутня, справа +1)',
    note: 'Два симетричні вертикальні полотна, твірні паралельні осі Oz.',
    visualType: 'cyl-hyperbolic',
    hasParams: 'ab',
  },
  {
    num: 12,
    group: 'III',
    name: 'Пряма (вісь Oz)',
    eqLatex: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 0',
    rankInfo: 'rank A = 2 (сума двох квадратів = 0, z довільне)',
    note: 'Рівняння вимагає x = 0 і y = 0 при довільному z ∈ ℝ — це вісь Oz.',
    visualType: 'line-oz',
    hasParams: 'none',
  },
  {
    num: 13,
    group: 'III',
    name: 'Порожня множина (уявний циліндр)',
    eqLatex: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = -1',
    rankInfo: 'rank A = 2 (сума двох квадратів = −1 < 0)',
    note: 'Сума невід’ємних доданків не може дорівнювати −1 — дійсних точок немає.',
    visualType: 'empty',
    hasParams: 'none',
  },
  {
    num: 14,
    group: 'III',
    name: 'Пара площин, що перетинаються',
    eqLatex: '\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 0',
    rankInfo: 'rank A = 2 (різниця квадратів = 0)',
    note: 'Розкладається на дві вертикальні площини x/a − y/b = 0 та x/a + y/b = 0.',
    visualType: 'pair-intersecting-planes',
    hasParams: 'ab',
  },
  {
    num: 9,
    group: 'IV',
    name: 'Параболічний циліндр',
    eqLatex: 'y^2 = 2px',
    rankInfo: 'rank A = 1 + лінійний доданок 2px',
    note: 'Жолоб із напрямною-параболою в Oxy та твірними, паралельними осі Oz.',
    visualType: 'cyl-parabolic',
    hasParams: 'p',
  },
  {
    num: 15,
    group: 'V',
    name: 'Пара паралельних площин',
    eqLatex: 'x^2 = a^2',
    rankInfo: 'rank A = 1 (справа +a² > 0, лінійних доданків немає)',
    note: 'Дві паралельні площини x = a та x = −a на відстані 2a одна від одної.',
    visualType: 'pair-parallel-planes',
    hasParams: 'a',
  },
  {
    num: 16,
    group: 'V',
    name: 'Порожня множина (уявні площини)',
    eqLatex: 'x^2 = -a^2',
    rankInfo: 'rank A = 1 (справа −a² < 0)',
    note: 'Квадрат дійсного числа не може бути від’ємним — множина точок порожня.',
    visualType: 'empty',
    hasParams: 'none',
  },
  {
    num: 17,
    group: 'V',
    name: 'Площина (пара збіжних площин)',
    eqLatex: 'x^2 = 0',
    rankInfo: 'rank A = 1 (справа 0)',
    note: 'Задає координатну площину Oyz (x = 0) подвійної кратності.',
    visualType: 'single-plane',
    hasParams: 'none',
  },
];

const GROUP_META: { key: GroupKey; label: string; formulaLatex: string }[] = [
  { key: 'I', label: 'Група I (№1–4, 10–11)', formulaLatex: '\\frac{x^2}{a^2}+\\frac{y^2}{b^2}\\pm\\frac{z^2}{c^2}=\\pm\\begin{cases}1\\\\0\\end{cases}' },
  { key: 'II', label: 'Група II (№5–6)', formulaLatex: '\\frac{x^2}{a^2}\\pm\\frac{y^2}{b^2}=2z' },
  { key: 'III', label: 'Група III (№7–8, 12–14)', formulaLatex: '\\frac{x^2}{a^2}\\pm\\frac{y^2}{b^2}=\\pm\\begin{cases}1\\\\0\\end{cases}' },
  { key: 'IV', label: 'Група IV (№9)', formulaLatex: 'y^2=2px' },
  { key: 'V', label: 'Група V (№15–17)', formulaLatex: 'x^2=\\pm\\begin{cases}a^2\\\\0\\end{cases}' },
];

const INV_SQRT6 = 1 / Math.sqrt(6);
const INV_SQRT3 = 1 / Math.sqrt(3);
const INV_SQRT2 = 1 / Math.sqrt(2);

const REDUCTION_3D_PRESETS = [
  {
    id: 'lec13-ex1',
    label: 'Приклад 1 (Параб. циліндр)',
    originalEq: 'x^2 + y^2 + z^2 - 2xy + 2xz - 2yz - x + 4y - z + 2 = 0',
    eigenInfo: '\\lambda_1 = 0,\\; \\lambda_2 = 3,\\; \\lambda_3 = 0\\quad (\\operatorname{rank} A = 1)',
    matrixInfo: 'Q = Q_1 Q_2 = \\begin{pmatrix} -1/\\sqrt{6} & 1/\\sqrt{3} & -1/\\sqrt{2} \\\\ -2/\\sqrt{6} & -1/\\sqrt{3} & 0 \\\\ -1/\\sqrt{6} & 1/\\sqrt{3} & 1/\\sqrt{2} \\end{pmatrix},\\; \\det Q = 1',
    originInfo: 'O\'\\!\\left(\\frac{1}{\\sqrt{6}};\\, \\frac{1}{\\sqrt{3}};\\, 0\\right)_{Ou_2v_2w_2} = O\'\\!\\left(\\frac{1}{6};\\, -\\frac{4}{6};\\, \\frac{1}{6}\\right)_{Oxyz}',
    canonicalEq: 'v^2 = \\frac{2}{\\sqrt{6}}u\\quad \\left(p = \\frac{1}{\\sqrt{6}},\\; \\text{рівняння 9, Група IV}\\right)',
    scene: {
      kind: '3d-quadric-transform' as const,
      surfaceType: 'cyl-parabolic' as const,
      Q: [
        [-INV_SQRT6, INV_SQRT3, -INV_SQRT2],
        [-2 * INV_SQRT6, -INV_SQRT3, 0],
        [-INV_SQRT6, INV_SQRT3, INV_SQRT2],
      ] as [[number, number, number], [number, number, number], [number, number, number]],
      origin: [1 / 6, -4 / 6, 1 / 6] as [number, number, number],
      p: INV_SQRT6,
      showRotatedAxes: true,
      showCanonicalAxes: true,
    },
  },
  {
    id: 'rot-hyp1',
    label: 'Повернутий 1-порожн. гіперболоїд',
    originalEq: '5x^2 + 6xy + 5y^2 - 4z^2 - 8\\sqrt{2}\\,x - 8\\sqrt{2}\\,y + 8z - 4 = 0',
    eigenInfo: '\\lambda_1 = 8,\\; \\lambda_2 = 2,\\; \\lambda_3 = -4\\quad (\\operatorname{rank} A = 3)',
    matrixInfo: 'Q = \\begin{pmatrix} 1/\\sqrt{2} & -1/\\sqrt{2} & 0 \\\\ 1/\\sqrt{2} & 1/\\sqrt{2} & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}\\; (\\varphi = 45^\\circ,\\; \\det Q = 1)',
    originInfo: 'O\'(1;\\, 0;\\, 1)_{Ou_1v_1w_1} = O\'\\!\\left(\\frac{1}{\\sqrt{2}};\\, \\frac{1}{\\sqrt{2}};\\, 1\\right)_{Oxyz}',
    canonicalEq: '\\frac{u^2}{1} + \\frac{v^2}{4} - \\frac{w^2}{2} = 1\\quad (\\text{рівняння 2, Група I})',
    scene: {
      kind: '3d-quadric-transform' as const,
      surfaceType: 'hyperboloid-1' as const,
      Q: [
        [INV_SQRT2, -INV_SQRT2, 0],
        [INV_SQRT2, INV_SQRT2, 0],
        [0, 0, 1],
      ] as [[number, number, number], [number, number, number], [number, number, number]],
      origin: [INV_SQRT2, INV_SQRT2, 1] as [number, number, number],
      a: 1,
      b: 2,
      c: Math.SQRT2,
      showRotatedAxes: true,
      showCanonicalAxes: true,
    },
  },
  {
    id: 'par-planes',
    label: 'Похила пара паралельних площин',
    originalEq: 'x^2 + 4y^2 + 4z^2 + 4xy + 4xz + 8yz - 12x - 24y - 24z + 27 = 0',
    eigenInfo: '\\lambda_1 = 9,\\; \\lambda_2 = \\lambda_3 = 0\\quad (\\operatorname{rank} A = 1)',
    matrixInfo: 'Q = \\frac{1}{3}\\begin{pmatrix} 1 & -2 & -2 \\\\ 2 & 2 & -1 \\\\ 2 & -1 & 2 \\end{pmatrix},\\; \\det Q = 1',
    originInfo: 'O\'(2;\\, 0;\\, 0)_{Ou_1v_1w_1} = O\'\\!\\left(\\frac{2}{3};\\, \\frac{4}{3};\\, \\frac{4}{3}\\right)_{Oxyz}',
    canonicalEq: 'u^2 = 1\\quad (x + 2y + 2z = 3 \\text{ і } 9,\\; \\text{рівняння 15, Група V})',
    scene: {
      kind: '3d-quadric-transform' as const,
      surfaceType: 'pair-parallel-planes' as const,
      Q: [
        [1 / 3, -2 / 3, -2 / 3],
        [2 / 3, 2 / 3, -1 / 3],
        [2 / 3, -1 / 3, 2 / 3],
      ] as [[number, number, number], [number, number, number], [number, number, number]],
      origin: [2 / 3, 4 / 3, 4 / 3] as [number, number, number],
      a: 1,
      showRotatedAxes: true,
      showCanonicalAxes: true,
    },
  },
] as const;

export function TheoryLabLection13({
  labId,
  dark = false,
  mission,
  missionCompleted,
  onCompleteMission,
}: LabLection13Props) {
  // Lab 1: 17 surfaces atlas
  const [group, setGroup] = useState<GroupKey>('I');
  const [selectedNum, setSelectedNum] = useState<number>(1);
  const [paramA, setParamA] = useState<number>(2.0);
  const [paramB, setParamB] = useState<number>(1.6);
  const [paramC, setParamC] = useState<number>(1.8);
  const [paramP, setParamP] = useState<number>(1.4);

  // Lab 2: 3D reduction scrubber
  const [presetId, setPresetId] = useState<'lec13-ex1' | 'rot-hyp1' | 'par-planes'>('lec13-ex1');
  const [stage, setStage] = useState<1 | 2 | 3>(3);

  if (labId === 'm9-17-surfaces-atlas') {
    const groupEntries = SURFACES_17.filter((s) => s.group === group);
    const active = groupEntries.find((s) => s.num === selectedNum) ?? groupEntries[0];
    const groupInfo = GROUP_META.find((g) => g.key === group) ?? GROUP_META[0];

    const scene: Visual3DScene | null =
      active.visualType === 'empty'
        ? null
        : {
            kind: '3d-surface',
            surfaceType: active.visualType,
            a: paramA,
            b: paramB,
            c: active.visualType === 'cone' ? 1 : paramC,
            p: active.visualType === 'cyl-parabolic' ? paramP : paramA * paramA,
            q: paramB * paramB,
          };

    return (
      <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Sliders className="h-4 w-4 text-primary" />
            <span>3D-атлас усіх 17 канонічних рівнянь і 5 груп поверхонь 2-го порядку</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {GROUP_META.map((g) => (
              <button
                key={g.key}
                type="button"
                onClick={() => {
                  setGroup(g.key);
                  const first = SURFACES_17.find((s) => s.group === g.key);
                  if (first) setSelectedNum(first.num);
                }}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                  group === g.key
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-surface-muted text-muted-foreground hover:text-foreground'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>

        <LabMissionBanner
          mission={mission}
          completed={missionCompleted}
          onComplete={onCompleteMission}
          params={{
            group,
            num: active.num,
            surfaceType: active.visualType,
            a: paramA,
            b: paramB,
            c: paramC,
            p: paramP,
          }}
        />

        {/* Sub-selector for surfaces in active group */}
        <div className="flex flex-wrap gap-1.5">
          {groupEntries.map((item) => (
            <button
              key={item.num}
              type="button"
              onClick={() => setSelectedNum(item.num)}
              className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                active.num === item.num
                  ? 'border-primary bg-primary-soft text-primary font-semibold'
                  : 'border-border bg-surface-muted/60 text-muted-foreground hover:text-foreground'
              }`}
            >
              №{item.num}. {item.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-7">
            {scene ? (
              <Plot3D scene={scene} height={310} dark={dark} />
            ) : (
              <div className="flex h-[310px] flex-col items-center justify-center rounded-xl border border-dashed border-border bg-surface-muted/50 p-6 text-center space-y-2">
                <div className="text-3xl font-bold text-primary">
                  <MathFormula latex="\varnothing" />
                </div>
                <div className="text-sm font-semibold text-foreground">
                  №{active.num}. {active.name}
                </div>
                <p className="text-xs text-muted-foreground max-w-sm">
                  У дійсному тривимірному просторі <MathFormula latex="\mathbb{R}^3" /> немає жодної точки{' '}
                  <MathFormula latex="(x; y; z)" />, яка б задовольняла це рівняння, оскільки ліва частина невід&apos;ємна, а права — від&apos;ємна.
                </p>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 space-y-3">
            <div className="rounded-lg bg-surface-muted p-3 text-xs space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded bg-primary/15 px-2 py-0.5 font-bold text-primary">
                  Рівняння №{active.num} · Група {active.group}
                </span>
                <span className="font-semibold text-foreground">{active.name}</span>
              </div>
              <MathFormula display latex={active.eqLatex} />
              <div className="pt-1 border-t border-border/60 space-y-1 text-muted-foreground">
                <p>
                  <strong className="text-foreground">Ознака:</strong> {active.rankInfo}
                </p>
                <p>{active.note}</p>
              </div>
            </div>

            {active.hasParams === 'abc' && (
              <div className="space-y-2">
                <SliderRow label="Піввісь $a$" value={paramA} min={1} max={3.0} step={0.2} onChange={setParamA} />
                <SliderRow label="Піввісь $b$" value={paramB} min={1} max={3.0} step={0.2} onChange={setParamB} />
                <SliderRow label="Піввісь $c$" value={paramC} min={1} max={2.8} step={0.2} onChange={setParamC} />
              </div>
            )}
            {active.hasParams === 'ab' && (
              <div className="space-y-2">
                <SliderRow label="Параметр $a$" value={paramA} min={1} max={3.0} step={0.2} onChange={setParamA} />
                <SliderRow label="Параметр $b$" value={paramB} min={1} max={3.0} step={0.2} onChange={setParamB} />
              </div>
            )}
            {active.hasParams === 'p' && (
              <SliderRow label="Фокальний параметр $p$" value={paramP} min={0.6} max={3.2} step={0.2} onChange={setParamP} />
            )}
            {active.hasParams === 'a' && (
              <SliderRow label="Відстань $a$ до площини" value={paramA} min={0.8} max={2.8} step={0.2} onChange={setParamA} />
            )}

            <div className="rounded-lg border border-border/70 bg-surface-muted/40 p-2.5 text-[11px] text-muted-foreground space-y-1">
              <div className="font-semibold text-foreground">Зведена формула Групи {groupInfo.key}:</div>
              <MathFormula display latex={groupInfo.formulaLatex} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Lab 2: m9-surface-reduction-lab (3D coordinate transformation Oxyz -> Ou1v1w1/Ou2v2w2 -> O'uvw)
  const preset = REDUCTION_3D_PRESETS.find((p) => p.id === presetId) ?? REDUCTION_3D_PRESETS[0];
  const rotAxesName = preset.id === 'lec13-ex1' ? 'Ou₂v₂w₂' : 'Ou₁v₁w₁';

  return (
    <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Sliders className="h-4 w-4 text-primary" />
          <span>
            <MathText text={"3D-лабораторія: зведення поверхні до канонічного вигляду ($Oxyz \\to Ou_2v_2w_2 \\to O'uvw$)"} />
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {REDUCTION_3D_PRESETS.map((pr) => (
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

      {/* 3-stage scrubber */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {(
          [
            { id: 1, label: `1. Поворот Oxyz → ${rotAxesName}`, desc: 'Ортогональна матриця Q (det Q = 1)' },
            { id: 2, label: '2. Перенесення → O′uvw', desc: 'Виділення повних квадратів' },
            { id: 3, label: '3. Поверхня в 3D', desc: 'Обертайте графік мишею' },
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
          <Plot3D scene={preset.scene} step={stage} height={325} dark={dark} />
        </div>

        <div className="lg:col-span-5 space-y-2.5 text-xs">
          <div className="rounded-lg bg-surface-muted p-3 space-y-1">
            <div className="font-semibold text-muted-foreground">Початкове рівняння в Oxyz:</div>
            <MathFormula display latex={preset.originalEq} />
          </div>

          <div
            className={`rounded-lg p-3 space-y-1 border transition-colors ${
              stage === 1
                ? 'border-blue-500/60 bg-blue-50/70 dark:bg-blue-950/30'
                : 'border-transparent bg-surface-muted'
            }`}
          >
            <div className="font-semibold text-blue-700 dark:text-blue-300">
              Етап 1 (поворот, сині пунктирні осі {rotAxesName}):
            </div>
            <MathFormula display latex={preset.eigenInfo} />
            <MathFormula display latex={preset.matrixInfo} />
          </div>

          <div
            className={`rounded-lg p-3 space-y-1 border transition-colors ${
              stage === 2
                ? 'border-emerald-500/60 bg-emerald-50/70 dark:bg-emerald-950/30'
                : 'border-transparent bg-surface-muted'
            }`}
          >
            <div className="font-semibold text-emerald-700 dark:text-emerald-300">
              Етап 2 (перенесення, зелені осі O&apos;uvw):
            </div>
            <MathFormula display latex={preset.originInfo} />
          </div>

          <div
            className={`rounded-lg p-3 space-y-1 border transition-colors ${
              stage === 3 ? 'border-primary/60 bg-primary-soft' : 'border-transparent bg-surface-muted'
            }`}
          >
            <div className="font-semibold text-primary">Етап 3 (канонічне рівняння):</div>
            <MathFormula display latex={preset.canonicalEq} />
          </div>
        </div>
      </div>
    </div>
  );
}
