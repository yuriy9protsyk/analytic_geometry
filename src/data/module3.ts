import type { CourseModule } from '../types/course';

export const module3: CourseModule = {
  id: 'mod3',
  code: '§3.3',
  shortTitle: 'Пряма в просторі',
  title: '3. Пряма в просторі',
  subtitle: 'Канонічне, параметричне, через 2 точки, загальне як перетин площин, кут між прямими, пряма і площина',
  prerequisites: ['mod1', 'mod2'],
  entryCheck: [
    {
      id: 'ec-m3-1',
      prompt: 'Пряма на площині задана параметрично: $\\begin{cases} x = -2 + 3t, \\\\ y = 5 - 4t. \\end{cases}$ Вкажіть її опорну точку $M_0$ і напрямний вектор $\\vec{s}$:',
      options: [
        { id: 'a', text: '$M_0(3; -4)$, $\\vec{s} = (-2; 5)$' },
        { id: 'b', text: '$M_0(-2; 5)$, $\\vec{s} = (3; -4)$' },
        { id: 'c', text: '$M_0(2; -5)$, $\\vec{s} = (3; -4)$' },
        { id: 'd', text: '$M_0(-2; 5)$, $\\vec{s} = (-4; 3)$' },
      ],
      correctId: 'b',
      explanation:
        'У параметричній формі вільні члени задають точку $M_0(-2; 5)$, а коефіцієнти при параметрі $t$ — напрямний вектор $\\vec{s} = (3; -4)$. У просторі додається третя координата $z = z_0 + pt$ за тим самим принципом.',
      recommendedModuleId: 'mod1',
    },
    {
      id: 'ec-m3-2',
      prompt: 'Який нормальний вектор $\\vec{n}$ має площина $2x - 5y + z - 7 = 0$?',
      options: [
        { id: 'a', text: '$\\vec{n} = (2; -5; 1)$' },
        { id: 'b', text: '$\\vec{n} = (2; 5; 1)$' },
        { id: 'c', text: '$\\vec{n} = (2; -5; -7)$' },
        { id: 'd', text: '$\\vec{n} = (2; -5; 0)$' },
      ],
      correctId: 'a',
      explanation:
        'Коефіцієнти при $x, y, z$ у загальному рівнянні площини $Ax + By + Cz + D = 0$ утворюють вектор нормалі $\\vec{n} = (2; -5; 1)$. Цей вектор потрібен для перетину двох площин і кута між прямою та площиною.',
      recommendedModuleId: 'mod2',
    },
  ],
  theoryBlocks: [
    {
      id: 'm3-canonical-2pts',
      number: '1–2',
      title: 'Канонічне, параметричне та рівняння прямої через дві точки',
      paragraphs: [
        '1. *Канонічне та параметричне рівняння прямої*, заданої точкою $M_0(x_0; y_0; z_0)$ і напрямним вектором $\\vec{s} = (m; n; p)$ (рис. 1):',
        '2. *Рівняння прямої*, яка проходить через дві задані точки $M_1(x_1; y_1; z_1)$ і $M_2(x_2; y_2; z_2)$:',
      ],
      formulas: [
        {
          id: 'm3-f1',
          label: '1. Канонічне та параметричне рівняння прямої (рис. 1)',
          latex:
            '\\frac{x - x_0}{m} = \\frac{y - y_0}{n} = \\frac{z - z_0}{p}; \\quad \\begin{cases} x = x_0 + mt, \\\\ y = y_0 + nt, \\\\ z = z_0 + pt, \\quad t \\in R. \\end{cases}',
        },
        {
          id: 'm3-f2',
          label: '2. Рівняння прямої через дві точки',
          latex: '\\frac{x - x_1}{x_2 - x_1} = \\frac{y - y_1}{y_2 - y_1} = \\frac{z - z_1}{z_2 - z_1}.',
        },
      ],
      properties: [
        {
          id: 'm3-p-sign-trap',
          marker: 'Пастка:',
          text: 'У канонічному рівнянні перед $x, y, z$ у чисельнику обов’язково має стояти **$+1$**! Якщо дано дріб $\\frac{2 - x}{3}$, перепишіть його як $\\frac{x - 2}{-3}$, інакше знак координати напрямного вектора $\\vec{s}$ буде хибним.',
          highlight: true,
        },
        {
          id: 'm3-p-zero-denom',
          marker: 'Граничний випадок:',
          text: 'Нуль у знаменнику канонічного рівняння (напр. $\\frac{x-1}{2} = \\frac{y+3}{0} = \\frac{z-4}{1}$) — це **не ділення на нуль**, а умовний запис того, що відповідна координата напрямного вектора дорівнює $0$ ($n = 0$, отже $y = -3$ для всіх точок прямої).',
        },
      ],
      proof: {
        title: 'Виведення канонічного та параметричного рівнянь прямої в просторі',
        paragraphs: [
          'Нехай пряма $l$ проходить через фіксовану точку $M_0(x_0; y_0; z_0)$ у напрямі ненульового вектора $\\vec{s} = (m; n; p)$. Точка $M(x; y; z)$ належить прямій $l$ тоді і тільки тоді, коли вектор $\\overrightarrow{M_0M} = (x - x_0;\\; y - y_0;\\; z - z_0)$ колінеарний вектору $\\vec{s}$.',
          'За умовою колінеарності існує дійсне число $t \\in \\mathbb{R}$ таке, що $\\overrightarrow{M_0M} = t\\vec{s}$. Покоординатний запис дає параметричні рівняння, а виключення параметра $t$ (при $m, n, p \\neq 0$) — канонічні. Якщо задано дві точки $M_1, M_2$, беремо $M_0 = M_1$ і $\\vec{s} = \\overrightarrow{M_1M_2}$.',
        ],
        formulas: [
          {
            id: 'm3-pf-1',
            label: 'Еквівалентність векторної, параметричної та канонічної форм',
            latex:
              '\\overrightarrow{M_0M} = t\\vec{s} \\iff \\begin{cases} x - x_0 = mt, \\\\ y - y_0 = nt, \\\\ z - z_0 = pt \\end{cases} \\iff \\frac{x - x_0}{m} = \\frac{y - y_0}{n} = \\frac{z - z_0}{p} = t.',
          },
        ],
      },
    },
    {
      id: 'm3-general',
      number: '3',
      title: 'Загальне рівняння прямої як лінії перетину двох площин',
      paragraphs: [
        '3. *Загальне рівняння прямої* як лінії перетину двох площин, нормальні вектори яких $\\vec{n}_1 = (A_1; B_1; C_1)$ і $\\vec{n}_2 = (A_2; B_2; C_2)$ неколінеарні:',
        'Напрямний вектор $\\vec{s}$ цієї прямої можна знайти як векторний добуток нормальних векторів $\\vec{n}_1$ і $\\vec{n}_2$ (рис. 2):',
      ],
      formulas: [
        {
          id: 'm3-f3',
          label: '3. Загальне рівняння прямої в просторі',
          latex: '\\begin{cases} A_1 x + B_1 y + C_1 z + D_1 = 0, \\\\ A_2 x + B_2 y + C_2 z + D_2 = 0. \\end{cases}',
        },
        {
          id: 'm3-f3s',
          label: 'Напрямний вектор прямої перетину двох площин (рис. 2)',
          latex:
            '\\vec{s} = \\vec{n}_1 \\times \\vec{n}_2 = \\begin{vmatrix} \\vec{i} & \\vec{j} & \\vec{k} \\\\ A_1 & B_1 & C_1 \\\\ A_2 & B_2 & C_2 \\end{vmatrix}.',
        },
      ],
      properties: [
        {
          id: 'm3-p-gen-trap',
          marker: 'Пастка:',
          text: 'Щоб знайти опорну точку $M_0$ на лінії перетину площин, можна покласти $z = 0$ **лише тоді**, коли третя координата напрямного вектора не дорівнює нулю ($p \\neq 0$). Якщо $p = 0$, пряма паралельна площині $Oxy$, тому система при $z = 0$ може бути несумісною — тоді обнуляйте $x = 0$ або $y = 0$.',
          highlight: true,
        },
        {
          id: 'm3-p-gen-geom',
          marker: 'Геометрія:',
          text: 'Якщо $\\vec{n}_1 \\times \\vec{n}_2 = \\vec{0}$, нормалі колінеарні: площини паралельні або збігаються, тому система не задає прямої.',
        },
      ],
      proof: {
        title: 'Чому напрямний вектор лінії перетину дорівнює векторному добутку нормалей',
        paragraphs: [
          'Оскільки лінія перетину $l = \\alpha_1 \\cap \\alpha_2$ одночасно лежить і в площині $\\alpha_1$ (нормаль $\\vec{n}_1$), і в площині $\\alpha_2$ (нормаль $\\vec{n}_2$), її напрямний вектор $\\vec{s}$ мусить бути перпендикулярним до обох нормалей: $\\vec{s} \\perp \\vec{n}_1$ та $\\vec{s} \\perp \\vec{n}_2$.',
          'За властивістю векторного добутку вектор $\\vec{n}_1 \\times \\vec{n}_2$ ортогональний одночасно до $\\vec{n}_1$ і $\\vec{n}_2$. Оскільки площини перетинаються ($\\vec{n}_1 \\nparallel \\vec{n}_2$), маємо $\\vec{n}_1 \\times \\vec{n}_2 \\neq \\vec{0}$, отже цей вектор визначає точний напрям прямої $l$.',
        ],
        formulas: [
          {
            id: 'm3-pf-2',
            label: 'Ортогональність напрямного вектора обом нормалям',
            latex:
              '\\begin{cases} \\vec{s} \\perp \\vec{n}_1, \\\\ \\vec{s} \\perp \\vec{n}_2 \\end{cases} \\implies \\vec{s} \\parallel (\\vec{n}_1 \\times \\vec{n}_2), \\quad \\vec{n}_1 \\times \\vec{n}_2 \\neq \\vec{0}.',
          },
        ],
      },
      interactiveLabId: 'm3-line-3d-planes',
      mission: {
        id: 'm3-mission-zero-denom',
        title: 'Спіймай граничний випадок: нуль у знаменнику (пряма ∥ Oxy)',
        description:
          'У режимі «Канонічна форма» налаштуйте координати напрямного вектора $\\vec{s} = (m; n; p)$ так, щоб пряма стала паралельною горизонтальній площині $Oxy$ (у знаменнику біля $z$ з’явився $0$), але залишалася похилою до осей $Ox$ і $Oy$ ($m \\neq 0$, $n \\neq 0$).',
        conditions: {
          mode: { modeEquals: 'canonical' },
          p: { equals: 0, tolerance: 0.01 },
        },
        check: (params) => {
          const m = Number(params.m);
          const n = Number(params.n);
          return Math.abs(m) >= 1 && Math.abs(n) >= 1;
        },
        successMessage:
          'Влучно! При $p = 0$ (і $m, n \\neq 0$) координата $z = 1 + 0\\cdot t = 1$ стає сталою, тому вся пряма лежить у горизонтальній площині $z = 1 \\parallel Oxy$.',
      },
    },
    {
      id: 'm3-two-lines',
      number: '4–5',
      title: 'Кут між двома прямими, умови паралельності та перпендикулярності',
      paragraphs: [
        '4. Кут між двома прямими, що задані канонічними рівняннями $\\frac{x - x_1}{m_1} = \\frac{y - y_1}{n_1} = \\frac{z - z_1}{p_1}$ і $\\frac{x - x_2}{m_2} = \\frac{y - y_2}{n_2} = \\frac{z - z_2}{p_2}$, де $\\vec{s}_1 = (m_1; n_1; p_1)$ і $\\vec{s}_2 = (m_2; n_2; p_2)$ – напрямні вектори (рис. 3):',
        '5. *Умови паралельності і перпендикулярності двох прямих:*',
      ],
      formulas: [
        {
          id: 'm3-f4',
          label: '4. Кут між двома прямими в просторі (рис. 3)',
          latex:
            '\\cos\\varphi = \\frac{|m_1 m_2 + n_1 n_2 + p_1 p_2|}{\\sqrt{m_1^2 + n_1^2 + p_1^2} \\cdot \\sqrt{m_2^2 + n_2^2 + p_2^2}}.',
          note: 'Модуль у чисельнику дає гострий кут $\\varphi \\in [0^\\circ; 90^\\circ]$ між прямими (без модуля — кут між вибраними напрямними векторами $\\vec{s}_1, \\vec{s}_2$).',
        },
        {
          id: 'm3-f5',
          label: '5. Паралельність і перпендикулярність двох прямих',
          latex:
            '\\parallel:\\; \\vec{s}_1 \\parallel \\vec{s}_2 \\iff \\frac{m_1}{m_2} = \\frac{n_1}{n_2} = \\frac{p_1}{p_2}; \\qquad \\perp:\\; \\vec{s}_1 \\perp \\vec{s}_2 \\iff m_1 m_2 + n_1 n_2 + p_1 p_2 = 0.',
        },
      ],
      properties: [
        {
          id: 'm3-p-skew',
          marker: 'Важливо у 3D:',
          text: 'У просторі дві прямі можуть бути **мимобіжними** (не перетинатися й не бути паралельними), але кут між ними та умова перпендикулярності $\\vec{s}_1 \\cdot \\vec{s}_2 = 0$ визначаються тими самими формулами — через паралельне перенесення обох прямих в одну точку.',
          highlight: true,
        },
        {
          id: 'm3-p-two-lines-zero',
          marker: 'Граничний випадок:',
          text: 'Якщо в пропорції паралельності $\\frac{m_1}{m_2} = \\frac{n_1}{n_2} = \\frac{p_1}{p_2}$ якийсь знаменник дорівнює $0$ (напр. $m_2 = 0$), то й відповідний чисельник мусить дорівнювати $0$ ($m_1 = 0$), бо пропорція є умовним записом рівності $\\vec{s}_1 = \\lambda \\vec{s}_2$.',
        },
      ],
      proof: {
        title: 'Виведення формули кута та умов паралельності й перпендикулярності прямих',
        paragraphs: [
          'За означенням, гострий кут $\\varphi \\in [0^\\circ; 90^\\circ]$ між двома прямими в просторі дорівнює меншому з кутів між їхніми напрямними векторами $\\vec{s}_1 = (m_1; n_1; p_1)$ і $\\vec{s}_2 = (m_2; n_2; p_2)$.',
          'З формули скалярного добутку $\\vec{s}_1 \\cdot \\vec{s}_2 = |\\vec{s}_1|\\,|\\vec{s}_2|\\cos\\theta$ беремо модуль, щоб забезпечити $\\cos\\varphi = |\\cos\\theta| \\ge 0$. При $\\varphi = 90^\\circ$ маємо $\\cos\\varphi = 0 \\iff \\vec{s}_1 \\cdot \\vec{s}_2 = 0$, а при $\\varphi = 0^\\circ$ напрямні вектори колінеарні, отже їхні відповідні координати пропорційні.',
        ],
        formulas: [
          {
            id: 'm3-pf-3',
            label: 'Зв’язок кута зі скалярним добутком напрямних векторів',
            latex:
              '\\cos\\varphi = |\\cos(\\widehat{\\vec{s}_1, \\vec{s}_2})| = \\frac{|\\vec{s}_1 \\cdot \\vec{s}_2|}{|\\vec{s}_1|\\cdot|\\vec{s}_2|} = \\frac{|m_1m_2 + n_1n_2 + p_1p_2|}{\\sqrt{m_1^2+n_1^2+p_1^2}\\sqrt{m_2^2+n_2^2+p_2^2}}.',
          },
        ],
      },
    },
    {
      id: 'm3-line-plane',
      number: '6–8',
      title: 'Кут та взаємне розміщення прямої і площини',
      paragraphs: [
        '6. Якщо площина і пряма задані відповідно рівняннями $Ax + By + Cz + D = 0$ ($\\vec{n} = (A; B; C)$ — вектор нормалі), $\\frac{x - x_0}{m} = \\frac{y - y_0}{n} = \\frac{z - z_0}{p}$ ($\\vec{s} = (m; n; p)$ – напрямний вектор), то *кут $\\varphi$ між прямою і площиною* знаходять з умови $\\sin\\varphi = |\\cos\\theta|$ (рис. 4), де $\\theta$ — кут між нормаллю $\\vec{n}$ і напрямним вектором $\\vec{s}$ прямої:',
        '7. *Умова паралельності прямої і площини:* нормаль площини перпендикулярна до напрямного вектора прямої.',
        '8. *Умова перпендикулярності прямої і площини:* нормаль площини колінеарна напрямному вектору прямої.',
      ],
      formulas: [
        {
          id: 'm3-f6',
          label: '6. Кут між прямою та площиною (рис. 4)',
          latex:
            '\\sin\\varphi = \\frac{\\left|\\vec{s} \\cdot \\vec{n}\\right|}{\\left|\\vec{n}\\right| \\cdot \\left|\\vec{s}\\right|} = \\frac{|Am + Bn + Cp|}{\\sqrt{A^2 + B^2 + C^2} \\cdot \\sqrt{m^2 + n^2 + p^2}}.',
          note: 'Увага! Для прямої й площини — саме $\\sin\\varphi$, а не $\\cos\\varphi$, бо кут $\\varphi$ доповнює кут $\\theta$ між $\\vec{s}$ і $\\vec{n}$ до $90^\\circ$!',
        },
        {
          id: 'm3-f7',
          label: '7. Умова паралельності прямої і площини',
          latex: '\\vec{n} \\perp \\vec{s} \\iff \\vec{n} \\cdot \\vec{s} = 0 \\iff Am + Bn + Cp = 0.',
        },
        {
          id: 'm3-f8',
          label: '8. Умова перпендикулярності прямої і площини',
          latex: '\\vec{n} \\parallel \\vec{s} \\iff \\frac{A}{m} = \\frac{B}{n} = \\frac{C}{p}.',
        },
      ],
      properties: [
        {
          id: 'm3-p-sin-trap',
          marker: 'Головна пастка:',
          text: 'Пряма ($\\vec{s}$) і площина ($\\vec{n}$) — **різнорідні** об’єкти, тому у формулі кута стоїть **$\\sin\\varphi$**, а умови $\\parallel$ і $\\perp$ інвертуються: **паралельність** дає $Am + Bn + Cp = 0$, а **перпендикулярність** — пропорційність $\\frac{A}{m} = \\frac{B}{n} = \\frac{C}{p}$!',
          highlight: true,
        },
        {
          id: 'm3-p-in-plane',
          marker: 'Граничний випадок:',
          text: 'Умова $\\vec{n} \\cdot \\vec{s} = 0$ виконується і для паралельної прямої, і для прямої, що **лежить у площині**. Підставте опорну точку $M_0$ у рівняння площини: якщо $Ax_0 + By_0 + Cz_0 + D = 0$, то вся пряма належить площині.',
        },
      ],
      proof: {
        title: 'Чому в куті між прямою і площиною з’являється синус',
        paragraphs: [
          'Кутом $\\varphi \\in [0^\\circ; 90^\\circ]$ між прямою $l$ і площиною $\\alpha$ називають гострий кут між самою прямою та її ортогональною проєкцією $l\\prime$ на площину $\\alpha$.',
          'Нормаль $\\vec{n}$ перпендикулярна до площини $\\alpha$, тому гострий кут $\\theta_0$ між $\\vec{s}$ і $\\vec{n}$ доповнює $\\varphi$ до прямого кута: $\\varphi + \\theta_0 = 90^\\circ$. За формулою зведення $\\sin\\varphi = \\cos\\theta_0 = |\\cos\\theta|$:',
        ],
        formulas: [
          {
            id: 'm3-pf-4',
            label: 'Перехід від кута з нормаллю до кута з площиною',
            latex: '\\varphi = 90^\\circ - \\theta_0 \\implies \\sin\\varphi = \\cos\\theta_0 = \\frac{|\\vec{s}\\cdot\\vec{n}|}{|\\vec{s}|\\cdot|\\vec{n}|}.',
          },
        ],
      },
      interactiveLabId: 'm3-line-plane-angle',
      mission: {
        id: 'm3-mission-line-perp-plane',
        title: 'Спіймай перпендикулярність прямої до площини (φ = 90°)',
        description:
          'Площина $z = 0$ має нормаль $\\vec{n} = (0; 0; 1)$. Налаштуйте напрямний вектор прямої $\\vec{s} = (m; n; p)$ так, щоб пряма стала точно перпендикулярною до площини ($\\varphi = 90^\\circ$, $\\sin\\varphi = 1$). Переконайтеся, що для цього $\\vec{s}$ стає колінеарним $\\vec{n}$!',
        conditions: {
          isPerp: { equals: 1, tolerance: 0.01 },
          angleDeg: { equals: 90, tolerance: 0.5 },
        },
        successMessage:
          'Точно в ціль! Коли $m = 0$, $n = 0$ і $p \\neq 0$, вектор $\\vec{s} = (0; 0; p)$ колінеарний нормалі $\\vec{n} = (0; 0; 1)$, $\\sin\\varphi = 1$ і пряма перетинає площину під кутом $90^\\circ$.',
      },
    },
  ],
  cheatSheet: [
    {
      id: 'cs-m3-1',
      given: 'Перевести загальне рівняння (2 площини) у канонічне',
      formulaLatex: '\\vec{s} = \\vec{n}_1 \\times \\vec{n}_2,\\quad M_0 \\text{ із системи (поклавши напр. } z=0\\text{)}',
      tip: '1) Знайди $\\vec{s} = \\vec{n}_1 \\times \\vec{n}_2$; 2) Поклади одну координату рівною $0$ і знайди точку $M_0$ з системи.',
      anchorId: 'm3-general',
    },
    {
      id: 'cs-m3-2',
      given: 'Кут між двома прямими ($\\vec{s}_1, \\vec{s}_2$) або двома площинами ($\\vec{n}_1, \\vec{n}_2$)',
      formulaLatex: '\\cos\\varphi = \\frac{|\\vec{s}_1 \\cdot \\vec{s}_2|}{|\\vec{s}_1|\\cdot|\\vec{s}_2|}',
      tip: 'Однорідні об’єкти (пряма+пряма або площина+площина) $\\implies$ формула з **косинусом**.',
      anchorId: 'm3-two-lines',
    },
    {
      id: 'cs-m3-3',
      given: 'Кут / $\\parallel$ / $\\perp$ між прямою ($\\vec{s}$) і площиною ($\\vec{n}$)',
      formulaLatex: '\\sin\\varphi = \\frac{|\\vec{s}\\cdot\\vec{n}|}{|\\vec{n}|\\cdot|\\vec{s}|}',
      tip: 'Різнорідні об’єкти (пряма+площина) $\\implies$ **синус** і умови міняються місцями ($\\parallel \\Leftrightarrow \\vec{n}\\cdot\\vec{s}=0$)!',
      anchorId: 'm3-line-plane',
    },
    {
      id: 'cs-m3-4',
      given: 'Знайти точку перетину прямої з площиною',
      formulaLatex: 'x = x_0+mt,\\; y = y_0+nt,\\; z = z_0+pt \\longrightarrow Ax+By+Cz+D=0',
      tip: 'Запиши пряму параметрично, підстав $x(t), y(t), z(t)$ у площину, знайди $t$ і повернись за координатами.',
      anchorId: 'm3-canonical-2pts',
    },
  ],
  examples: [
    {
      id: 'ex-3-1-basic',
      subtopicId: '3.1',
      subtopicTitle: 'Рівняння прямої в просторі',
      level: 'basic',
      title: 'Канонічне та параметричне рівняння прямої через дві точки',
      statement:
        'Скласти канонічне та параметричне рівняння прямої, що проходить через точки $M_1(1; -2; 3)$ і $M_2(4; 0; -3)$.',
      givens: [
        { id: 'g1', symbolLatex: 'M_1', valueLatex: '(1;\\, -2;\\, 3)', color: 'blue' },
        { id: 'g2', symbolLatex: 'M_2', valueLatex: '(4;\\, 0;\\, -3)', color: 'emerald' },
      ],
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Знаходимо напрямний вектор $\\vec{s} = \\overrightarrow{M_1M_2}$',
          prompt: 'Заповніть координати напрямного вектора $\\vec{s} = (x_2 - x_1;\\, y_2 - y_1;\\, z_2 - z_1)$:',
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: '\\vec{s} = (' },
              { id: 'b1', kind: 'blank', blankId: 'm', placeholder: 'm', expected: ['3'], color: 'emerald', width: 'sm' },
              { id: 'm2', kind: 'math', latex: '; ' },
              { id: 'b2', kind: 'blank', blankId: 'n', placeholder: 'n', expected: ['2'], color: 'emerald', width: 'sm' },
              { id: 'm3', kind: 'math', latex: '; ' },
              { id: 'b3', kind: 'blank', blankId: 'p', placeholder: 'p', expected: ['-6'], color: 'emerald', width: 'sm' },
              { id: 'm4', kind: 'math', latex: ')' },
            ],
          },
          hint: 'Обчисліть різниці: $4 - 1 = 3$, $0 - (-2) = 2$, $-3 - 3 = -6$.',
          why: 'Вектор, що сполучає дві точки прямої, лежить на ній, тому є її напрямним вектором.',
          substitutionDisplay: [
            { id: 'd1', kind: 'math', latex: '\\vec{s} = (' },
            { id: 'd2', kind: 'colored', latex: '4', color: 'emerald' },
            { id: 'd3', kind: 'math', latex: '-' },
            { id: 'd4', kind: 'colored', latex: '1', color: 'blue' },
            { id: 'd5', kind: 'math', latex: ';\\; ' },
            { id: 'd6', kind: 'colored', latex: '0', color: 'emerald' },
            { id: 'd7', kind: 'math', latex: '-(' },
            { id: 'd8', kind: 'colored', latex: '-2', color: 'blue' },
            { id: 'd9', kind: 'math', latex: ');\\; ' },
            { id: 'd10', kind: 'colored', latex: '-3', color: 'emerald' },
            { id: 'd11', kind: 'math', latex: '-' },
            { id: 'd12', kind: 'colored', latex: '3', color: 'blue' },
            { id: 'd13', kind: 'math', latex: ') = (3;\\, 2;\\, -6)' },
          ],
          resultFormula: '\\vec{s} = (3;\\, 2;\\, -6)',
          visualStep: 0,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Записуємо канонічне і параметричне рівняння',
          prompt: 'Оберіть правильне канонічне рівняння прямої через точку $M_1(1; -2; 3)$ із $\\vec{s}=(3; 2; -6)$:',
          interaction: {
            type: 'choice',
            options: [
              { id: 'a', text: '$\\frac{x - 1}{3} = \\frac{y + 2}{2} = \\frac{z - 3}{-6}$' },
              { id: 'b', text: '$\\frac{x + 1}{3} = \\frac{y - 2}{2} = \\frac{z + 3}{-6}$' },
              { id: 'c', text: '$\\frac{x - 3}{1} = \\frac{y - 2}{-2} = \\frac{z + 6}{3}$' },
            ],
            correctId: 'a',
          },
          hint: 'У чисельнику віднімаємо координати точки $M_1(1; -2; 3)$, у знаменнику — координати $\\vec{s}=(3; 2; -6)$.',
          why: 'Прирівнявши кожен дріб до параметра $t \\in R$, одразу маємо параметричні рівняння: $x=1+3t,\\; y=-2+2t,\\; z=3-6t$.',
          resultFormula:
            '\\frac{x - 1}{3} = \\frac{y + 2}{2} = \\frac{z - 3}{-6};\\quad \\begin{cases} x = 1 + 3t, \\\\ y = -2 + 2t, \\\\ z = 3 - 6t. \\end{cases}',
          visualStep: 1,
        },
      ],
      finalAnswer: 'Канонічне: $\\frac{x-1}{3} = \\frac{y+2}{2} = \\frac{z-3}{-6}$; параметричне: $x=1+3t, y=-2+2t, z=3-6t$.',
      visual: {
        dimension: '3d',
        caption: 'Пряма через точки M₁(1; −2; 3) та M₂(4; 0; −3) із напрямним вектором s = (3; 2; −6).',
        scene: { kind: '3d-line', p0: [1, -2, 3], p1: [4, 0, -3], s: [3, 2, -6] },
      },
    },
    {
      id: 'ex-3-1-practical',
      subtopicId: '3.1',
      subtopicTitle: 'Рівняння прямої в просторі',
      level: 'practical',
      title: 'Перехід від загального рівняння прямої (перетин площин) до канонічного',
      statement:
        'Звести загальне рівняння прямої $\\begin{cases} x + 2y - z - 3 = 0, \\\\ 2x - y + z - 1 = 0 \\end{cases}$ до канонічного вигляду.',
      givens: [
        { id: 'g1', symbolLatex: '\\vec{n}_1', valueLatex: '(1;\\, 2;\\, -1)', color: 'blue' },
        { id: 'g2', symbolLatex: '\\vec{n}_2', valueLatex: '(2;\\, -1;\\, 1)', color: 'emerald' },
      ],
      step0Plan: {
        prompt:
          'Пряма задана системою двох площин. Який двокроковий план переводить її у канонічне рівняння $\\frac{x-x_0}{m} = \\frac{y-y_0}{n} = \\frac{z-z_0}{p}$?',
        options: [
          {
            id: 'a',
            text: 'Знайти напрямний вектор $\\vec{s} = \\vec{n}_1 \\times \\vec{n}_2$, а потім знайти одну спільну точку $M_0$ обох площин (поклавши, наприклад, $z = 0$)',
          },
          {
            id: 'b',
            text: 'Додати два рівняння площин почленно та виписати коефіцієнти суми як знаменники канонічного рівняння',
          },
          {
            id: 'c',
            text: 'Знайти скалярний добуток $\\vec{n}_1 \\cdot \\vec{n}_2$ і використати його як координати точки $M_0$',
          },
        ],
        correctId: 'a',
        hint: 'Для канонічного рівняння потрібні дві речі: напрямний вектор $\\vec{s}$ (перпендикулярний до обох нормалей) та одна точка $M_0$, що задовольняє обидва рівняння.',
        explanation:
          'Векторний добуток $\\vec{s} = \\vec{n}_1 \\times \\vec{n}_2$ задає напрям лінії перетину площин, а обнулення однієї координати зводить систему двох рівнянь до двох невідомих, даючи опорну точку $M_0$.',
      },
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Знаходимо напрямний вектор $\\vec{s} = \\vec{n}_1 \\times \\vec{n}_2$',
          prompt:
            'Обчисліть векторний добуток $\\begin{vmatrix}\\vec{i}&\\vec{j}&\\vec{k}\\\\1&2&-1\\\\2&-1&1\\end{vmatrix}$ і заповніть координати $\\vec{s}$:',
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: '\\vec{s} = (' },
              { id: 'b1', kind: 'blank', blankId: 'm', placeholder: 'm', expected: ['1'], color: 'amber', width: 'sm' },
              { id: 'm2', kind: 'math', latex: '; ' },
              { id: 'b2', kind: 'blank', blankId: 'n', placeholder: 'n', expected: ['-3'], color: 'amber', width: 'sm' },
              { id: 'm3', kind: 'math', latex: '; ' },
              { id: 'b3', kind: 'blank', blankId: 'p', placeholder: 'p', expected: ['-5'], color: 'amber', width: 'sm' },
              { id: 'm4', kind: 'math', latex: ')' },
            ],
          },
          hint: '$m = 2\\cdot 1 - (-1)(-1) = 1$; $n = -(1\\cdot 1 - (-1)\\cdot 2) = -3$; $p = 1(-1) - 2\\cdot 2 = -5$.',
          why: 'Пряма лежить в обох площинах одночасно, тому її напрямний вектор перпендикулярний і до $\\vec{n}_1$, і до $\\vec{n}_2$ — це саме $\\vec{n}_1 \\times \\vec{n}_2$.',
          resultFormula: '\\vec{s} = \\vec{n}_1 \\times \\vec{n}_2 = (1;\\, -3;\\, -5)',
          visualStep: 0,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Знаходимо будь-яку точку $M_0$ на прямій (поклавши $z = 0$)',
          prompt: 'Підставимо $z = 0$ у систему: $\\begin{cases} x + 2y = 3, \\\\ 2x - y = 1. \\end{cases}$ Знайдіть координату $x_0$:',
          predictVisual: {
            prompt:
              'Ми знайшли напрямний вектор $\\vec{s} = (1; -3; -5)$. Перш ніж на 3D-сцені з’явиться лінія перетину двох площин, передбачте, як вона перетинає горизонтальну площину $z = 0$:',
            options: [
              {
                id: 'a',
                text: 'Оскільки $p = -5 \\neq 0$, пряма пронизує площину $z = 0$ у єдиній точці $M_0$, тому підстановка $z = 0$ гарантовано дасть розв’язок',
              },
              {
                id: 'b',
                text: 'Пряма паралельна площині $z = 0$ і ніколи її не перетинає',
              },
              {
                id: 'c',
                text: 'Пряма повністю лежить у площині $z = 0$',
              },
              {
                id: 'd',
                text: 'Пряма проходить строго вертикально вздовж осі $Oz$',
              },
            ],
            correctId: 'a',
            explanation:
              'Третя координата напрямного вектора $p = -5 \\neq 0$, тому пряма круто змінює висоту $z$ і має рівно одну точку перетину з координатною площиною $z = 0$.',
          },
          interaction: {
            type: 'numeric',
            label: '$x_0 =$',
            expected: 1,
            placeholder: 'Число',
          },
          hint: 'Із другого рівняння $y = 2x - 1$; підставте в перше: $x + 2(2x - 1) = 3 \\implies 5x = 5$.',
          why: 'Оскільки пряма не паралельна площині $z = 0$ ($p = -5 \\ne 0$), вона гарантовано перетинає її в одній точці $M_0(1; 1; 0)$.',
          resultFormula: 'M_0(1;\\, 1;\\, 0) \\implies \\frac{x - 1}{1} = \\frac{y - 1}{-3} = \\frac{z}{-5}',
          visualStep: 1,
        },
      ],
      finalAnswer: '$\\frac{x - 1}{1} = \\frac{y - 1}{-3} = \\frac{z}{-5}$.',
      visual: {
        dimension: '3d',
        caption: 'Пряма перетину двох площин із напрямним вектором s = n₁ × n₂ = (1; −3; −5).',
        scene: {
          kind: '3d-line',
          p0: [1, 1, 0],
          s: [1, -3, -5],
          intersectingPlanes: [
            [1, 2, -1, -3],
            [2, -1, 1, -1],
          ],
        },
      },
    },
    {
      id: 'ex-3-2-basic',
      subtopicId: '3.2',
      subtopicTitle: 'Кут та взаємне розміщення прямих у просторі',
      level: 'basic',
      title: 'Знаходження кута між двома прямими в просторі',
      statement:
        'Знайти кут $\\varphi$ між прямими $\\frac{x - 1}{1} = \\frac{y + 2}{1} = \\frac{z}{0}$ та $\\frac{x}{1} = \\frac{y - 3}{0} = \\frac{z + 1}{1}$.',
      givens: [
        { id: 'g1', symbolLatex: '\\vec{s}_1', valueLatex: '(1;\\, 1;\\, 0)', color: 'blue' },
        { id: 'g2', symbolLatex: '\\vec{s}_2', valueLatex: '(1;\\, 0;\\, 1)', color: 'emerald' },
      ],
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Обчислюємо $\\cos\\varphi$ за напрямними векторами',
          prompt: 'Обчисліть $\\cos\\varphi = \\frac{m_1 m_2 + n_1 n_2 + p_1 p_2}{|\\vec{s}_1|\\cdot|\\vec{s}_2|}$:',
          interaction: {
            type: 'numeric',
            label: '$\\cos\\varphi =$',
            expected: 0.5,
            placeholder: 'Напр. 0.5 або 1/2',
          },
          hint: 'Чисельник: $1\\cdot 1 + 1\\cdot 0 + 0\\cdot 1 = 1$. Знаменник: $\\sqrt{2}\\cdot\\sqrt{2} = 2$.',
          why: 'Нуль у знаменнику канонічного рівняння означає не ділення на нуль, а те, що відповідна координата напрямного вектора дорівнює $0$!',
          resultFormula: '\\cos\\varphi = \\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}} = \\frac{1}{2}',
          visualStep: 1,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Знаходимо кут $\\varphi$',
          prompt: 'Запишіть величину кута $\\varphi$ у градусах:',
          interaction: {
            type: 'numeric',
            label: '$\\varphi =$',
            expected: 60,
            suffix: '°',
            placeholder: 'Градуси',
          },
          hint: '$\\arccos(1/2) = 60^\\circ$.',
          why: 'Кут між прямими в просторі визначається як кут між їхніми напрямними векторами.',
          resultFormula: '\\varphi = 60^\\circ = \\frac{\\pi}{3}',
          visualStep: 1,
        },
      ],
      finalAnswer: '$\\varphi = 60^\\circ = \\frac{\\pi}{3}$.',
      visual: {
        dimension: '3d',
        caption: 'Дві прямі в просторі з напрямними векторами s₁(1; 1; 0) і s₂(1; 0; 1) під кутом 60°.',
        scene: { kind: '3d-line', p0: [1, -2, 0], s: [1, 1, 0], secondLine: { p0: [0, 3, -1], s: [1, 0, 1] } },
      },
    },
    {
      id: 'ex-3-2-practical',
      subtopicId: '3.2',
      subtopicTitle: 'Кут та взаємне розміщення прямих у просторі',
      level: 'practical',
      title: 'Умова перпендикулярності канонічної та параметричної прямих',
      statement:
        'При якому значенні $p$ прямі $\\frac{x - 2}{3} = \\frac{y + 1}{-2} = \\frac{z - 4}{p}$ та $\\begin{cases} x = 1 + 4t, \\\\ y = 5 + 3t, \\\\ z = -2 - t \\end{cases}$ перпендикулярні?',
      givens: [
        { id: 'g1', symbolLatex: '\\vec{s}_1', valueLatex: '(3;\\, -2;\\, p)', color: 'blue' },
        { id: 'g2', symbolLatex: '\\vec{s}_2', valueLatex: '(4;\\, 3;\\, -1)', color: 'emerald' },
      ],
      step0Plan: {
        prompt:
          'Одна пряма задана канонічно, а друга — параметрично. Який найкоротший шлях знайти параметр $p$ із умови перпендикулярності?',
        options: [
          {
            id: 'a',
            text: 'Зчитати $\\vec{s}_1$ зі знаменників канонічного рівняння та $\\vec{s}_2$ із коефіцієнтів при $t$, а потім прирівняти $\\vec{s}_1 \\cdot \\vec{s}_2 = 0$',
          },
          {
            id: 'b',
            text: 'Прирівняти відповідні координати опорних точок $(2; -1; 4)$ та $(1; 5; -2)$',
          },
          {
            id: 'c',
            text: 'Записати пропорцію $\\frac{3}{4} = \\frac{-2}{3} = \\frac{p}{-1}$ і знайти з неї $p$',
          },
        ],
        correctId: 'a',
        hint: 'Пропорція координат — це умова паралельності, а для перпендикулярності двох прямих обнуляється скалярний добуток їхніх напрямних векторів.',
        explanation:
          'Взаємний кут між прямими залежить лише від їхніх напрямних векторів $\\vec{s}_1$ і $\\vec{s}_2$. Умова $\\vec{s}_1 \\cdot \\vec{s}_2 = 0$ миттєво дає лінійне рівняння для $p$.',
      },
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Записуємо скалярний добуток напрямних векторів',
          prompt: 'Підставте координати в умову перпендикулярності $m_1m_2 + n_1n_2 + p_1p_2 = 0$:',
          predictVisual: {
            prompt:
              'Перш ніж на 3D-сцені з’являться обидві прямі, передбачте їхнє геометричне взаємне розміщення у просторі при виконанні умови $\\vec{s}_1 \\cdot \\vec{s}_2 = 0$:',
            options: [
              {
                id: 'a',
                text: 'Напрямні вектори $\\vec{s}_1$ і $\\vec{s}_2$ утворюють кут $90^\\circ$ (прямі перпендикулярні за напрямом, навіть якщо в 3D вони мимобіжні)',
              },
              {
                id: 'b',
                text: 'Прямі обов’язково перетинаються в початку координат $O(0; 0; 0)$',
              },
              {
                id: 'c',
                text: 'Прямі стають паралельними й лежать у площині $Oxy$',
              },
              {
                id: 'd',
                text: 'Обидві прямі збігаються в одну пряму',
              },
            ],
            correctId: 'a',
            explanation:
              'У просторі рівність $\\vec{s}_1 \\cdot \\vec{s}_2 = 0$ гарантує ортогональність напрямів прямих ($\\varphi = 90^\\circ$), причому прямі можуть бути як перетинними, так і мимобіжними.',
          },
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: '3\\cdot ' },
              { id: 'b1', kind: 'blank', blankId: 'm2', placeholder: 'm₂', expected: ['4'], color: 'emerald', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ' + (' },
              { id: 'b2', kind: 'blank', blankId: 'n1', placeholder: 'n₁', expected: ['-2'], color: 'blue', width: 'sm' },
              { id: 'm3', kind: 'math', latex: ')\\cdot 3 + p\\cdot(' },
              { id: 'b3', kind: 'blank', blankId: 'p2', placeholder: 'p₂', expected: ['-1'], color: 'emerald', width: 'sm' },
              { id: 'm4', kind: 'math', latex: ') = 0' },
            ],
          },
          hint: 'У параметричній прямій напрямний вектор — це коефіцієнти при $t$: $(4; 3; -1)$.',
          why: 'Прямі перпендикулярні тоді й тільки тоді, коли $\\vec{s}_1 \\cdot \\vec{s}_2 = 0$.',
          resultFormula: '12 - 6 - p = 0 \\implies 6 - p = 0',
          visualStep: 1,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Знаходимо параметр p',
          prompt: 'Знайдіть значення $p$ із рівняння $6 - p = 0$:',
          interaction: {
            type: 'numeric',
            label: '$p =$',
            expected: 6,
            placeholder: 'Число',
          },
          hint: '$p = 6$.',
          why: 'Перевірка: $3\\cdot 4 + (-2)\\cdot 3 + 6\\cdot(-1) = 12 - 6 - 6 = 0$.',
          resultFormula: 'p = 6',
          visualStep: 1,
        },
      ],
      finalAnswer: 'При $p = 6$ прямі взаємно перпендикулярні.',
      visual: {
        dimension: '3d',
        caption: 'При p = 6 напрямні вектори s₁(3; −2; 6) і s₂(4; 3; −1) ортогональні.',
        scene: { kind: '3d-line', p0: [2, -1, 4], s: [3, -2, 6], secondLine: { p0: [1, 5, -2], s: [4, 3, -1] } },
      },
    },
    {
      id: 'ex-3-3-basic',
      subtopicId: '3.3',
      subtopicTitle: 'Кут та взаємне розміщення прямої і площини',
      level: 'basic',
      title: 'Знаходження кута між прямою та площиною',
      statement: 'Знайти кут $\\varphi$ між прямою $\\frac{x - 1}{1} = \\frac{y + 1}{0} = \\frac{z - 2}{1}$ і площиною $x + y - 3 = 0$.',
      givens: [
        { id: 'g1', symbolLatex: '\\vec{s}', valueLatex: '(1;\\, 0;\\, 1)', color: 'blue' },
        { id: 'g2', symbolLatex: '\\vec{n}', valueLatex: '(1;\\, 1;\\, 0)', color: 'amber' },
      ],
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Обираємо правильну тригонометричну функцію для кута між прямою і площиною',
          prompt: 'Яку формулу застосовуємо для знаходження кута $\\varphi$ між прямою ($\\vec{s}$) і площиною ($\\vec{n}$)?',
          interaction: {
            type: 'choice',
            options: [
              { id: 'a', text: '$\\sin\\varphi = \\frac{|\\vec{s} \\cdot \\vec{n}|}{|\\vec{n}|\\cdot|\\vec{s}|}$' },
              { id: 'b', text: '$\\cos\\varphi = \\frac{|\\vec{s} \\cdot \\vec{n}|}{|\\vec{n}|\\cdot|\\vec{s}|}$' },
              { id: 'c', text: '$\\operatorname{tg}\\varphi = \\frac{|\\vec{s} \\cdot \\vec{n}|}{|\\vec{n}|\\cdot|\\vec{s}|}$' },
            ],
            correctId: 'a',
          },
          hint: 'Нормаль $\\vec{n}$ перпендикулярна до площини, тому кут $\\theta$ між $\\vec{s}$ і $\\vec{n}$ доповнює кут $\\varphi$ до $90^\\circ$: $\\sin\\varphi = |\\cos\\theta|$.',
          why: 'Це найчастіша пастка на іспитах: не плутайте кут між прямою і площиною ($\\sin\\varphi$) із кутом між двома прямими чи двома площинами ($\\cos\\varphi$)!',
          resultFormula: '\\sin\\varphi = \\frac{|Am + Bn + Cp|}{\\sqrt{A^2+B^2+C^2}\\cdot\\sqrt{m^2+n^2+p^2}}',
          visualStep: 1,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Обчислюємо $\\sin\\varphi$ та кут $\\varphi$',
          prompt: 'Після підстановки $\\sin\\varphi = \\frac{|1\\cdot 1 + 0\\cdot 1 + 1\\cdot 0|}{\\sqrt{2}\\cdot\\sqrt{2}} = \\frac{1}{2}$. Чому дорівнює кут $\\varphi$ у градусах?',
          interaction: {
            type: 'numeric',
            label: '$\\varphi =$',
            expected: 30,
            suffix: '°',
            placeholder: 'Градуси',
          },
          hint: 'Уважно: $\\sin\\varphi = \\frac{1}{2}$ (а не $\\cos$!), отже $\\varphi = \\arcsin(1/2) = 30^\\circ$!',
          why: 'Оскільки $\\sin 30^\\circ = \\frac{1}{2}$, кут між прямою та площиною дорівнює $30^\\circ = \\frac{\\pi}{6}$.',
          resultFormula: '\\sin\\varphi = \\frac{1}{2} \\implies \\varphi = 30^\\circ = \\frac{\\pi}{6}',
          visualStep: 2,
        },
      ],
      finalAnswer: '$\\varphi = 30^\\circ = \\frac{\\pi}{6}$.',
      visual: {
        dimension: '3d',
        caption: 'Пряма з вектором s(1; 0; 1) перетинає площину x + y − 3 = 0 під кутом φ = 30°.',
        scene: {
          kind: '3d-line-and-plane',
          plane: [1, 1, 0, -3],
          lineP0: [1, -1, 2],
          lineS: [1, 0, 1],
          intersectionPoint: [4, -1, 5],
        },
      },
    },
    {
      id: 'ex-3-3-practical',
      subtopicId: '3.3',
      subtopicTitle: 'Кут та взаємне розміщення прямої і площини',
      level: 'practical',
      title: 'Точка перетину прямої з площиною',
      statement:
        'Знайти точку перетину $M$ прямої $\\frac{x - 1}{2} = \\frac{y + 1}{-1} = \\frac{z - 3}{1}$ із площиною $2x + y + 3z - 16 = 0$.',
      givens: [
        { id: 'g1', symbolLatex: 'M_0', valueLatex: '(1;\\, -1;\\, 3)', color: 'blue' },
        { id: 'g2', symbolLatex: '\\vec{s}', valueLatex: '(2;\\, -1;\\, 1)', color: 'emerald' },
        { id: 'g3', symbolLatex: '\\alpha', valueLatex: '2x + y + 3z - 16 = 0', color: 'amber' },
      ],
      step0Plan: {
        prompt:
          'Як найзручніше знайти координати точки перетину канонічної прямої та площини в просторі?',
        options: [
          {
            id: 'a',
            text: 'Перевести пряму в параметричний вигляд $x(t), y(t), z(t)$, підставити у рівняння площини для знаходження $t$, а потім обчислити $(x; y; z)$',
          },
          {
            id: 'b',
            text: 'Обчислити векторний добуток $\\vec{n} \\times \\vec{s}$ — його координати і будуть точкою перетину',
          },
          {
            id: 'c',
            text: 'Підставити опорну точку $M_0(1; -1; 3)$ у формулу відстані до площини',
          },
        ],
        correctId: 'a',
        hint: 'Параметричний запис виражає одразу всі три невідомі $(x; y; z)$ через одну скалярну змінну $t$.',
        explanation:
          'Підстановка $x(t), y(t), z(t)$ у рівняння площини дає одне просте лінійне рівняння відносно $t$. Повернувшись із знайденим $t$ у параметричні рівняння, отримуємо точну точку перетину $M$.',
      },
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Записуємо параметричні рівняння прямої та підставляємо у площину',
          prompt:
            'Маємо $x = 1 + 2t$, $y = -1 - t$, $z = 3 + t$. Підставивши у $2x + y + 3z - 16 = 0$, отримаємо $2(1+2t) + (-1-t) + 3(3+t) - 16 = 0$. Знайдіть значення $t$:',
          predictVisual: {
            prompt:
              'Порівняйте напрямний вектор прямої $\\vec{s} = (2; -1; 1)$ і нормаль площини $\\vec{n} = (2; 1; 3)$. До появи векторів $\\vec{n}$ і $\\vec{s}$ на сцені передбачте, чи існує єдина точка перетину:',
            options: [
              {
                id: 'a',
                text: 'Так: $\\vec{n} \\cdot \\vec{s} = 6 \\neq 0$, тому пряма не паралельна площині й пронизує її в єдиній точці',
              },
              {
                id: 'b',
                text: 'Ні: $\\vec{n} \\cdot \\vec{s} = 0$, тому пряма паралельна площині і точок перетину немає',
              },
              {
                id: 'c',
                text: 'Пряма перпендикулярна до площини, бо $\\vec{s}$ і $\\vec{n}$ колінеарні',
              },
              {
                id: 'd',
                text: 'Точок перетину безліч, бо $M_0(1; -1; 3)$ уже належить площині',
              },
            ],
            correctId: 'a',
            explanation:
              'Оскільки $\\vec{n} \\cdot \\vec{s} = 2\\cdot 2 + 1\\cdot(-1) + 3\\cdot 1 = 6 \\neq 0$, коефіцієнт при $t$ не обнуляється, отже рівняння має єдиний розв’язок і пряма перетинає площину в одній точці.',
          },
          interaction: {
            type: 'numeric',
            label: '$t =$',
            expected: 1,
            placeholder: 'Число',
          },
          hint: 'Розкрийте дужки: $(2 - 1 + 9 - 16) + (4 - 1 + 3)t = 0 \\implies 6t - 6 = 0$.',
          why: 'Параметрична форма зводить просторову систему з 3 рівнянь до одного простого лінійного рівняння відносно $t$.',
          resultFormula: '6t - 6 = 0 \\implies t = 1',
          visualStep: 1,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Обчислюємо координати точки перетину M при t = 1',
          prompt: 'Підставте $t = 1$ у параметричні рівняння прямої:',
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: 'M(' },
              { id: 'b1', kind: 'blank', blankId: 'mx', placeholder: 'x', expected: ['3'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: '; ' },
              { id: 'b2', kind: 'blank', blankId: 'my', placeholder: 'y', expected: ['-2'], color: 'emerald', width: 'sm' },
              { id: 'm3', kind: 'math', latex: '; ' },
              { id: 'b3', kind: 'blank', blankId: 'mz', placeholder: 'z', expected: ['4'], color: 'amber', width: 'sm' },
              { id: 'm4', kind: 'math', latex: ')' },
            ],
          },
          hint: '$x = 1 + 2(1) = 3$, $y = -1 - 1 = -2$, $z = 3 + 1 = 4$.',
          why: 'Обов’язково перевірте точку у рівнянні площини: $2(3) + (-2) + 3(4) - 16 = 6 - 2 + 12 - 16 = 0$. Збіг 100%!',
          resultFormula: 'M(3;\\, -2;\\, 4)',
          visualStep: 2,
        },
      ],
      finalAnswer: 'Точка перетину $M(3; -2; 4)$.',
      visual: {
        dimension: '3d',
        caption: 'Пряма перетинає площину 2x + y + 3z − 16 = 0 в єдиній точці M(3; −2; 4).',
        scene: {
          kind: '3d-line-and-plane',
          plane: [2, 1, 3, -16],
          lineP0: [1, -1, 3],
          lineS: [2, -1, 1],
          intersectionPoint: [3, -2, 4],
        },
      },
    },
  ],
  quiz: [
    {
      id: 'q3-1',
      moduleId: 'mod3',
      type: 'choice',
      prompt: 'Яка умова гарантує **паралельність** прямої з напрямним вектором $\\vec{s}=(m;n;p)$ і площини з нормаллю $\\vec{n}=(A;B;C)$?',
      options: [
        { id: 'a', text: '$Am + Bn + Cp = 0$' },
        { id: 'b', text: '$\\frac{A}{m} = \\frac{B}{n} = \\frac{C}{p}$' },
        { id: 'c', text: '$A + B + C = m + n + p$' },
        { id: 'd', text: '$\\vec{n} \\times \\vec{s} = \\vec{0}$' },
      ],
      correctId: 'a',
      explanation: 'Якщо пряма паралельна площині, то її напрямний вектор $\\vec{s}$ перпендикулярний до нормалі $\\vec{n}$ площини: $\\vec{n} \\cdot \\vec{s} = Am + Bn + Cp = 0$.',
      theoryModuleId: 'mod3',
      theoryAnchorId: 'm3-line-plane',
      theoryLinkLabel: 'Умова паралельності прямої і площини',
      variants: [
        {
          variantId: 'q3-1-v1',
          prompt: 'Яка з наведених прямих **паралельна** площині $2x - y + 3z - 4 = 0$?',
          options: [
            { id: 'a', text: '$\\frac{x-1}{2} = \\frac{y}{-1} = \\frac{z+2}{3}$' },
            { id: 'b', text: '$\\frac{x-1}{1} = \\frac{y}{2} = \\frac{z+2}{1}$' },
            { id: 'c', text: '$\\frac{x-1}{1} = \\frac{y}{5} = \\frac{z+2}{1}$' },
            { id: 'd', text: '$\\frac{x-1}{2} = \\frac{y}{1} = \\frac{z+2}{3}$' },
          ],
          correctId: 'c',
          explanation: 'Нормаль площини $\\vec{n} = (2; -1; 3)$. Перевіряємо $\\vec{n} \\cdot \\vec{s} = 0$: для $\\vec{s} = (1; 5; 1)$ маємо $2\\cdot 1 + (-1)\\cdot 5 + 3\\cdot 1 = 0$, отже пряма паралельна площині.',
        },
        {
          variantId: 'q3-1-v2',
          prompt: 'Яка з наведених площин **паралельна** прямій $\\frac{x-1}{2} = \\frac{y+2}{-3} = \\frac{z}{1}$?',
          options: [
            { id: 'a', text: '$2x - 3y + z - 5 = 0$' },
            { id: 'b', text: '$x + y + z - 5 = 0$' },
            { id: 'c', text: '$x - y + z - 5 = 0$' },
            { id: 'd', text: '$3x + 2y + z - 5 = 0$' },
          ],
          correctId: 'b',
          explanation: 'Для прямої $\\vec{s} = (2; -3; 1)$. У площини $x + y + z - 5 = 0$ нормаль $\\vec{n} = (1; 1; 1)$, і $\\vec{n}\\cdot\\vec{s} = 2 - 3 + 1 = 0$.',
        },
      ],
    },
    {
      id: 'q3-2',
      moduleId: 'mod3',
      type: 'numeric',
      prompt: 'Пряма $\\frac{x-1}{2} = \\frac{y+3}{-1} = \\frac{z}{k}$ перпендикулярна до площини $6x - 3y + 9z - 5 = 0$. Знайдіть $k$.',
      inputLabel: '$k =$',
      expected: 3,
      placeholder: 'Число',
      checkpoint: {
        label: 'Вектор нормалі площини $\\vec{n}$ (у форматі `(A; B; C)`, підійде будь-який колінеарний)',
        placeholder: 'Напр. (6; -3; 9)',
        expected: ['(6; -3; 9)', '6; -3; 9'],
        allowCollinear: true,
        methodErrorHint:
          'Нормаль площини $6x - 3y + 9z - 5 = 0$ утворена коефіцієнтами при $x, y, z$: $\\vec{n} = (6; -3; 9)$ (або скорочено $(2; -1; 3)$).',
      },
      explanation: 'За умовою перпендикулярності прямої і площини $\\frac{A}{m} = \\frac{B}{n} = \\frac{C}{p} \\implies \\frac{6}{2} = \\frac{-3}{-1} = \\frac{9}{k} \\implies 3 = \\frac{9}{k} \\implies k = 3$.',
      theoryModuleId: 'mod3',
      theoryAnchorId: 'm3-line-plane',
      theoryLinkLabel: 'Умова перпендикулярності прямої і площини',
      variants: [
        {
          variantId: 'q3-2-v1',
          prompt: 'Пряма $\\frac{x+2}{3} = \\frac{y-1}{2} = \\frac{z+4}{k}$ перпендикулярна до площини $12x + 8y - 16z + 7 = 0$. Знайдіть $k$.',
          expected: -4,
          placeholder: 'Число',
          checkpoint: {
            label: 'Вектор нормалі площини $\\vec{n}$ (у форматі `(A; B; C)`, підійде будь-який колінеарний)',
            placeholder: 'Напр. (12; 8; -16)',
            expected: ['(12; 8; -16)', '12; 8; -16'],
            allowCollinear: true,
            methodErrorHint:
              'Для площини $12x + 8y - 16z + 7 = 0$ нормальний вектор $\\vec{n} = (12; 8; -16)$ (колінеарний $(3; 2; -4)$).',
          },
          explanation: 'Умова перпендикулярності прямої та площини: $\\frac{12}{3} = \\frac{8}{2} = \\frac{-16}{k} \\implies 4 = \\frac{-16}{k} \\implies k = -4$.',
        },
        {
          variantId: 'q3-2-v2',
          prompt: 'Пряма $\\frac{x}{1} = \\frac{y-5}{-4} = \\frac{z+1}{k}$ перпендикулярна до площини $-5x + 20y - 10z + 3 = 0$. Знайдіть $k$.',
          expected: 2,
          placeholder: 'Число',
          checkpoint: {
            label: 'Вектор нормалі площини $\\vec{n}$ (у форматі `(A; B; C)`, підійде будь-який колінеарний)',
            placeholder: 'Напр. (-5; 20; -10)',
            expected: ['(-5; 20; -10)', '-5; 20; -10'],
            allowCollinear: true,
            methodErrorHint:
              'Коефіцієнти при $x, y, z$ задають нормаль $\\vec{n} = (-5; 20; -10)$ (колінеарну $(1; -4; 2)$).',
          },
          explanation: 'За умовою перпендикулярності $\\frac{-5}{1} = \\frac{20}{-4} = \\frac{-10}{k} \\implies -5 = \\frac{-10}{k} \\implies k = 2$.',
        },
      ],
    },
    {
      id: 'q3-3',
      moduleId: 'mod3',
      type: 'numeric',
      prompt: 'Прямі $\\frac{x}{2} = \\frac{y-1}{m} = \\frac{z+2}{-4}$ та $\\frac{x+3}{1} = \\frac{y}{3} = \\frac{z-5}{-2}$ паралельні. Знайдіть $m$.',
      inputLabel: '$m =$',
      expected: 6,
      placeholder: 'Число',
      explanation: 'Умова паралельності двох прямих: $\\frac{2}{1} = \\frac{m}{3} = \\frac{-4}{-2} = 2 \\implies m = 6$.',
      theoryModuleId: 'mod3',
      theoryAnchorId: 'm3-two-lines',
      theoryLinkLabel: 'Умова паралельності двох прямих',
      variants: [
        {
          variantId: 'q3-3-v1',
          prompt: 'Прямі $\\frac{x-1}{3} = \\frac{y+2}{m} = \\frac{z}{-6}$ та $\\frac{x}{1} = \\frac{y-4}{-2} = \\frac{z+1}{-2}$ паралельні. Знайдіть $m$.',
          expected: -6,
          placeholder: 'Число',
          explanation: 'За умовою паралельності напрямних векторів $\\frac{3}{1} = \\frac{m}{-2} = \\frac{-6}{-2} = 3 \\implies m = -6$.',
        },
        {
          variantId: 'q3-3-v2',
          prompt: 'Прямі $\\frac{x+2}{-4} = \\frac{y}{m} = \\frac{z-3}{8}$ та $\\frac{x-1}{2} = \\frac{y+5}{-5} = \\frac{z}{-4}$ паралельні. Знайдіть $m$.',
          expected: 10,
          placeholder: 'Число',
          explanation: 'Із пропорційності координат: $\\frac{-4}{2} = \\frac{m}{-5} = \\frac{8}{-4} = -2 \\implies m = 10$.',
        },
      ],
    },
    {
      id: 'q3-4',
      moduleId: 'mod3',
      type: 'choice',
      prompt: 'Як знайти напрямний вектор $\\vec{s}$ прямої, заданої як перетин двох площин $\\alpha_1$ і $\\alpha_2$ із нормалями $\\vec{n}_1$ та $\\vec{n}_2$?',
      options: [
        { id: 'a', text: '$\\vec{s} = \\vec{n}_1 + \\vec{n}_2$' },
        { id: 'b', text: '$\\vec{s} = \\vec{n}_1 \\cdot \\vec{n}_2$' },
        { id: 'c', text: '$\\vec{s} = \\vec{n}_1 \\times \\vec{n}_2$' },
        { id: 'd', text: '$\\vec{s} = \\vec{n}_1 - \\vec{n}_2$' },
      ],
      correctId: 'c',
      explanation: 'Векторний добуток $\\vec{s} = \\vec{n}_1 \\times \\vec{n}_2$ перпендикулярний одночасно до обох нормалей, тому спрямований точно вздовж лінії перетину площин.',
      theoryModuleId: 'mod3',
      theoryAnchorId: 'm3-general',
      theoryLinkLabel: 'Загальне рівняння прямої в просторі',
      variants: [
        {
          variantId: 'q3-4-v1',
          prompt: 'Знайдіть напрямний вектор $\\vec{s} = \\vec{n}_1 \\times \\vec{n}_2$ прямої перетину площин $x + y - 2 = 0$ та $y + z - 1 = 0$:',
          options: [
            { id: 'a', text: '$\\vec{s} = (1; -1; 1)$' },
            { id: 'b', text: '$\\vec{s} = (1; 2; 1)$' },
            { id: 'c', text: '$\\vec{s} = (1; 1; 1)$' },
            { id: 'd', text: '$\\vec{s} = (0; 1; 0)$' },
          ],
          correctId: 'a',
          explanation: 'Маємо $\\vec{n}_1 = (1; 1; 0)$ і $\\vec{n}_2 = (0; 1; 1)$. Векторний добуток: $\\vec{s} = (1\\cdot 1 - 0;\\; -(1\\cdot 1 - 0);\\; 1\\cdot 1 - 0) = (1; -1; 1)$.',
        },
        {
          variantId: 'q3-4-v2',
          prompt: 'Знайдіть напрямний вектор $\\vec{s} = \\vec{n}_1 \\times \\vec{n}_2$ прямої перетину площин $2x - z + 1 = 0$ та $y + z - 3 = 0$:',
          options: [
            { id: 'a', text: '$\\vec{s} = (2; 1; 0)$' },
            { id: 'b', text: '$\\vec{s} = (1; 2; 2)$' },
            { id: 'c', text: '$\\vec{s} = (-1; -2; 2)$' },
            { id: 'd', text: '$\\vec{s} = (1; -2; 2)$' },
          ],
          correctId: 'd',
          explanation: 'Нормалі: $\\vec{n}_1 = (2; 0; -1)$, $\\vec{n}_2 = (0; 1; 1)$. Тоді $\\vec{s} = (0\\cdot 1 - (-1)\\cdot 1;\\; -(2\\cdot 1 - 0);\\; 2\\cdot 1 - 0) = (1; -2; 2)$.',
        },
      ],
    },
    {
      id: 'q3-5',
      moduleId: 'mod3',
      type: 'matching',
      prompt: 'Встановіть відповідність між парою об’єктів і формулою для кута або взаємного розміщення:',
      leftItems: [
        { id: 'l1', text: 'Кут між прямою і площиною' },
        { id: 'l2', text: 'Кут між двома прямими' },
        { id: 'l3', text: 'Пряма перпендикулярна площині' },
        { id: 'l4', text: 'Дві прямі перпендикулярні' },
      ],
      rightItems: [
        { id: 'r1', text: '$\\cos\\varphi = \\frac{\\vec{s}_1 \\cdot \\vec{s}_2}{|\\vec{s}_1||\\vec{s}_2|}$' },
        { id: 'r2', text: '$\\sin\\varphi = \\frac{|\\vec{s} \\cdot \\vec{n}|}{|\\vec{n}||\\vec{s}|}$' },
        { id: 'r3', text: '$m_1m_2 + n_1n_2 + p_1p_2 = 0$' },
        { id: 'r4', text: '$\\frac{A}{m} = \\frac{B}{n} = \\frac{C}{p}$' },
      ],
      correctPairs: { l1: 'r2', l2: 'r1', l3: 'r4', l4: 'r3' },
      explanation: 'Запам’ятайте правило симетрії: пряма+пряма $\\to \\cos$, пряма+площина $\\to \\sin$ і умови $\\parallel / \\perp$ інвертуються!',
      theoryModuleId: 'mod3',
      theoryAnchorId: 'm3-line-plane',
      theoryLinkLabel: 'Пряма і площина в просторі',
    },
    {
      id: 'q3-6',
      moduleId: 'mod3',
      type: 'find-error',
      prompt: 'Знайдіть крок із типовою студентською помилкою:',
      problemText: 'Знайти кут між прямою $\\frac{x}{1} = \\frac{y}{0} = \\frac{z}{1}$ і площиною $x + y - 2 = 0$.',
      solutionSteps: [
        { id: 'st1', stepNum: 'Крок 1', text: 'Виписуємо $\\vec{s} = (1; 0; 1)$ і $\\vec{n} = (1; 1; 0)$.' },
        { id: 'st2', stepNum: 'Крок 2', text: 'Обчислюємо $\\frac{|\\vec{s}\\cdot\\vec{n}|}{|\\vec{s}||\\vec{n}|} = \\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}} = \\frac{1}{2}$.' },
        { id: 'st3', stepNum: 'Крок 3', text: 'Отримуємо $\\cos\\varphi = \\frac{1}{2} \\implies \\varphi = 60^\\circ$.' },
      ],
      errorStepId: 'st3',
      correction:
        'Для кута між прямою та площиною це значення дорівнює $\\sin\\varphi$, а не $\\cos\\varphi$! Отже $\\sin\\varphi = \\frac{1}{2} \\implies \\varphi = 30^\\circ$.',
      explanation: 'Кут $60^\\circ$ — це кут $\\theta$ між прямою і нормаллю до площини, а шуканий кут до площини дорівнює $90^\\circ - 60^\\circ = 30^\\circ$.',
      theoryModuleId: 'mod3',
      theoryAnchorId: 'm3-line-plane',
      theoryLinkLabel: 'Кут між прямою і площиною',
      variants: [
        {
          variantId: 'q3-6-v1',
          prompt: 'Знайдіть крок із типовою студентською помилкою:',
          problemText: 'Знайти кут між прямою $\\frac{x-1}{1} = \\frac{y}{1} = \\frac{z+2}{0}$ і площиною $y + z - 4 = 0$.',
          solutionSteps: [
            { id: 'st1', stepNum: 'Крок 1', text: 'Виписуємо $\\vec{s} = (1; 1; 0)$ і нормаль $\\vec{n} = (0; 1; 1)$.' },
            { id: 'st2', stepNum: 'Крок 2', text: 'Підставляємо у формулу: $\\cos\\varphi = \\frac{|1\\cdot 0 + 1\\cdot 1 + 0\\cdot 1|}{\\sqrt{2}\\cdot\\sqrt{2}} = \\frac{1}{2}$.' },
            { id: 'st3', stepNum: 'Крок 3', text: 'Звідси за знайденим косинусом отримуємо $\\varphi = 60^\\circ$.' },
          ],
          errorStepId: 'st2',
          correction:
            'На Кроці 2 застосовано формулу з $\\cos\\varphi$ замість $\\sin\\varphi$! Правильно: $\\sin\\varphi = \\frac{1}{2} \\implies \\varphi = 30^\\circ$.',
          explanation: 'Для прямої й площини відношення $\\frac{|\\vec{s}\\cdot\\vec{n}|}{|\\vec{s}||\\vec{n}|}$ завжди дає саме $\\sin\\varphi$.',
        },
        {
          variantId: 'q3-6-v2',
          prompt: 'Знайдіть крок, у якому студент припустився помилки:',
          problemText: 'Знайти кут між прямою $\\frac{x}{1} = \\frac{y}{1} = \\frac{z}{0}$ і площиною $x + z - 3 = 0$.',
          solutionSteps: [
            { id: 'st1', stepNum: 'Крок 1', text: 'Виписуємо $\\vec{s} = (1; 1; 0)$ і нормаль площини $\\vec{n} = (1; 1; -3)$.' },
            { id: 'st2', stepNum: 'Крок 2', text: 'Знаходимо $|\\vec{s}\\cdot\\vec{n}| = |1\\cdot 1 + 1\\cdot 1 + 0\\cdot(-3)| = 2$.' },
            { id: 'st3', stepNum: 'Крок 3', text: 'Обчислюємо $\\sin\\varphi = \\frac{2}{\\sqrt{2}\\cdot\\sqrt{11}} = \\sqrt{\\frac{2}{11}}$.' },
          ],
          errorStepId: 'st1',
          correction:
            'У рівнянні $x + z - 3 = 0$ відсутня змінна $y$ ($B = 0$), а $-3$ — вільний член $D$, тому $\\vec{n} = (1; 0; 1)$! Тоді $\\sin\\varphi = \\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}} = \\frac{1}{2} \\implies \\varphi = 30^\\circ$.',
          explanation: 'Ніколи не плутайте вільний член $D$ із координатою нормалі $C$: відсутня змінна в рівнянні площини означає нульову координату нормалі.',
        },
      ],
    },
    {
      id: 'q3-7',
      moduleId: 'mod3',
      type: 'numeric',
      prompt: 'При якому $a$ пряма $\\frac{x-1}{a} = \\frac{y+2}{2} = \\frac{z-3}{-1}$ паралельна площині $3x - 2y + 8z - 1 = 0$?',
      inputLabel: '$a =$',
      expected: 4,
      placeholder: 'Число',
      checkpoint: {
        label: 'Сума відомих доданків скалярного добутку $Bn + Cp$ (зі знаком)',
        placeholder: 'Напр. -12',
        expected: ['-12'],
        numericExpected: -12,
        methodErrorHint:
          'У добутку $Am + Bn + Cp = 0$ відомі доданки: $(-2)\\cdot 2 + 8\\cdot(-1) = -4 - 8 = -12$.',
      },
      explanation: 'Умова паралельності: $\\vec{n}\\cdot\\vec{s} = 0 \\implies 3a + (-2)\\cdot 2 + 8\\cdot(-1) = 0 \\implies 3a - 12 = 0 \\implies a = 4$.',
      theoryModuleId: 'mod3',
      theoryAnchorId: 'm3-line-plane',
      theoryLinkLabel: 'Умова паралельності прямої і площини',
      variants: [
        {
          variantId: 'q3-7-v1',
          prompt: 'При якому $a$ пряма $\\frac{x+2}{a} = \\frac{y-1}{-3} = \\frac{z+4}{2}$ паралельна площині $2x + 4y + 3z - 7 = 0$?',
          expected: 3,
          placeholder: 'Число',
          checkpoint: {
            label: 'Сума відомих доданків скалярного добутку $Bn + Cp$ (зі знаком)',
            placeholder: 'Напр. -6',
            expected: ['-6'],
            numericExpected: -6,
            methodErrorHint:
              'Тут $Bn + Cp = 4\\cdot(-3) + 3\\cdot 2 = -12 + 6 = -6$.',
          },
          explanation: 'Із $\\vec{n}\\cdot\\vec{s} = 0$ маємо $2a + 4(-3) + 3(2) = 0 \\implies 2a - 6 = 0 \\implies a = 3$.',
        },
        {
          variantId: 'q3-7-v2',
          prompt: 'При якому $a$ пряма $\\frac{x}{a} = \\frac{y+3}{2} = \\frac{z-2}{-2}$ паралельна площині $4x + 5y - 3z + 2 = 0$?',
          expected: -4,
          placeholder: 'Число',
          checkpoint: {
            label: 'Сума відомих доданків скалярного добутку $Bn + Cp$ (зі знаком)',
            placeholder: 'Напр. 16',
            expected: ['16', '+16'],
            numericExpected: 16,
            methodErrorHint:
              'Тут $Bn + Cp = 5\\cdot 2 + (-3)\\cdot(-2) = 10 + 6 = 16$.',
          },
          explanation: 'Із $\\vec{n}\\cdot\\vec{s} = 0$ маємо $4a + 5\\cdot 2 + (-3)\\cdot(-2) = 0 \\implies 4a + 16 = 0 \\implies a = -4$.',
        },
      ],
    },
    {
      id: 'q3-8',
      moduleId: 'mod3',
      type: 'choice',
      prompt: 'Яка точка лежить на прямій $\\frac{x + 4}{2} = \\frac{y - 1}{-3} = \\frac{z + 2}{5}$?',
      options: [
        { id: 'a', text: '$(4; -1; 2)$' },
        { id: 'b', text: '$(-4; 1; -2)$' },
        { id: 'c', text: '$(2; -3; 5)$' },
        { id: 'd', text: '$(-2; 3; -5)$' },
      ],
      correctId: 'b',
      explanation: 'У канонічному рівнянні $\\frac{x-x_0}{m}=\\frac{y-y_0}{n}=\\frac{z-z_0}{p}$ беремо координати $M_0$ із протилежними знаками до чисел у чисельнику: $M_0(-4; 1; -2)$.',
      theoryModuleId: 'mod3',
      theoryAnchorId: 'm3-canonical-2pts',
      theoryLinkLabel: 'Канонічне рівняння прямої',
      variants: [
        {
          variantId: 'q3-8-v1',
          prompt: 'Яка точка лежить на прямій $\\frac{x - 3}{-1} = \\frac{y + 5}{4} = \\frac{z - 1}{2}$?',
          options: [
            { id: 'a', text: '$(-3; 5; -1)$' },
            { id: 'b', text: '$(-1; 4; 2)$' },
            { id: 'c', text: '$(3; -5; 1)$' },
            { id: 'd', text: '$(1; -4; -2)$' },
          ],
          correctId: 'c',
          explanation: 'Із чисельників $(x - 3)$, $(y + 5) = (y - (-5))$, $(z - 1)$ одразу зчитуємо опорну точку $M_0(3; -5; 1)$.',
        },
        {
          variantId: 'q3-8-v2',
          prompt: 'Яка опорна точка $M_0$ відповідає значенню $t = 0$ прямої $\\begin{cases} x = -2 + 5t, \\\\ y = 4 - t, \\\\ z = -3 + 2t? \\end{cases}$',
          options: [
            { id: 'a', text: '$(-2; 4; -3)$' },
            { id: 'b', text: '$(2; -4; 3)$' },
            { id: 'c', text: '$(5; -1; 2)$' },
            { id: 'd', text: '$(3; 3; -1)$' },
          ],
          correctId: 'a',
          explanation: 'При $t = 0$ залишаються вільні члени параметричних рівнянь: $M_0(-2; 4; -3)$.',
        },
      ],
    },
    {
      id: 'q3-9',
      moduleId: 'mod3',
      type: 'choice',
      prompt: 'Без обчислень, лише за 3D-зображенням прямої (вектор $\\vec{s}$) і площини $z = 0$ (нормаль $\\vec{n}$), визначте їхнє взаємне розміщення та рівняння прямої:',
      visual: {
        dimension: '3d',
        caption: 'Визначте напрям прямої відносно координатної площини z = 0 за векторами s та n.',
        scene: {
          kind: '3d-line-and-plane',
          plane: [0, 0, 1, 0],
          lineP0: [0, 0, 0],
          lineS: [0, 0, 1],
          intersectionPoint: [0, 0, 0],
        },
      },
      options: [
        { id: 'a', text: 'Пряма паралельна площині: $\\frac{x}{1} = \\frac{y}{0} = \\frac{z}{0}$' },
        { id: 'b', text: 'Пряма перпендикулярна площині: $\\frac{x}{0} = \\frac{y}{0} = \\frac{z}{1}$' },
        { id: 'c', text: 'Пряма перетинає площину під кутом $45^\\circ$: $\\frac{x}{1} = \\frac{y}{0} = \\frac{z}{1}$' },
        { id: 'd', text: 'Пряма лежить у площині $Oxy$: $\\frac{x}{1} = \\frac{y}{1} = \\frac{z}{0}$' },
      ],
      correctId: 'b',
      explanation: 'На сцені пряма спрямована вертикально вздовж осі $Oz$, тобто $\\vec{s} = (0; 0; 1) \\parallel \\vec{n}$ — пряма перпендикулярна до площини $z = 0$ і має канонічне рівняння $\\frac{x}{0} = \\frac{y}{0} = \\frac{z}{1}$.',
      theoryModuleId: 'mod3',
      theoryAnchorId: 'm3-line-plane',
      theoryLinkLabel: 'Взаємне розміщення прямої і площини',
      variants: [
        {
          variantId: 'q3-9-v1',
          prompt: 'Без обчислень, лише за 3D-зображенням прямої (вектор $\\vec{s}$) і площини $z = 0$ (нормаль $\\vec{n}$), визначте їхнє взаємне розміщення та рівняння прямої через точку $(0; 0; 2)$:',
          visual: {
            dimension: '3d',
            caption: 'Порівняйте напрями векторів s та n відносно площини z = 0.',
            scene: {
              kind: '3d-line-and-plane',
              plane: [0, 0, 1, 0],
              lineP0: [0, 0, 2],
              lineS: [0, 1, 0],
            },
          },
          options: [
            { id: 'a', text: 'Пряма перпендикулярна площині ($\\vec{s} \\parallel \\vec{n}$): $\\frac{x}{0} = \\frac{y}{0} = \\frac{z-2}{1}$' },
            { id: 'b', text: 'Пряма перетинає площину під кутом $45^\\circ$: $\\frac{x}{0} = \\frac{y}{1} = \\frac{z-2}{1}$' },
            { id: 'c', text: 'Пряма паралельна площині ($\\vec{s} \\perp \\vec{n}$): $\\frac{x}{0} = \\frac{y}{1} = \\frac{z-2}{0}$' },
            { id: 'd', text: 'Пряма лежить у площині $z = 0$: $\\frac{x}{0} = \\frac{y}{1} = \\frac{z}{0}$' },
          ],
          correctId: 'c',
          explanation: 'Вектор $\\vec{s}$ горизонтальний (уздовж $Oy$) і перпендикулярний до вертикальної нормалі $\\vec{n}$, а сама пряма піднята на висоту $z = 2$, тому $\\frac{x}{0} = \\frac{y}{1} = \\frac{z-2}{0}$.',
        },
        {
          variantId: 'q3-9-v2',
          prompt: 'Без обчислень, за 3D-зображенням перетину координатних площин $x = 0$ та $y = 0$, визначте напрямний вектор $\\vec{s}$ їхньої лінії перетину:',
          visual: {
            dimension: '3d',
            caption: 'Лінія перетину двох вертикальних координатних площин x = 0 та y = 0.',
            scene: {
              kind: '3d-line',
              p0: [0, 0, 0],
              s: [0, 0, 1],
              intersectingPlanes: [
                [1, 0, 0, 0],
                [0, 1, 0, 0],
              ],
            },
          },
          options: [
            { id: 'a', text: '$\\vec{s} = (0; 0; 1)$ (лінія перетину — вісь $Oz$)' },
            { id: 'b', text: '$\\vec{s} = (1; 0; 0)$ (лінія перетину — вісь $Ox$)' },
            { id: 'c', text: '$\\vec{s} = (0; 1; 0)$ (лінія перетину — вісь $Oy$)' },
            { id: 'd', text: '$\\vec{s} = (1; 1; 0)$ (бісектриса у площині $Oxy$)' },
          ],
          correctId: 'a',
          explanation: 'Площини $Oyz$ ($x = 0$) і $Oxz$ ($y = 0$) перетинаються точно по осі $Oz$, напрямний вектор якої $\\vec{s} = (0; 0; 1)$.',
        },
      ],
    },
    {
      id: 'q3-10',
      moduleId: 'mod3',
      type: 'numeric',
      prompt:
        '[Інтеграція §3.2 + §3.3] Пряма $l$ задана як перетин площин $x + y - 2 = 0$ та $y - z + 1 = 0$. Через початок координат $O(0; 0; 0)$ проведено площину $\\beta \\perp l$ у вигляді $x + By + Cz = 0$. Знайдіть суму $B + C$.',
      inputLabel: '$B + C =$',
      expected: -2,
      placeholder: 'Число',
      checkpoint: {
        label: 'Напрямний вектор прямої $\\vec{s} = \\vec{n}_1 \\times \\vec{n}_2$ (підійде будь-який колінеарний вектор)',
        placeholder: 'Напр. (-1; 1; 1)',
        expected: ['(-1; 1; 1)', '-1; 1; 1'],
        allowCollinear: true,
        methodErrorHint:
          'Для $\\vec{n}_1 = (1; 1; 0)$ і $\\vec{n}_2 = (0; 1; -1)$ маємо $\\vec{s} = \\vec{n}_1 \\times \\vec{n}_2 = (-1; 1; 1) \\parallel (1; -1; -1)$.',
      },
      explanation:
        'Знаходимо $\\vec{s} = (1; 1; 0) \\times (0; 1; -1) = (-1; 1; 1)$. Оскільки $\\beta \\perp l$, нормаль $\\vec{n}_\\beta \\parallel \\vec{s}$, з коефіцієнтом $A = 1$ маємо $\\vec{n}_\\beta = (1; -1; -1)$. Площина $x - y - z = 0$, отже $B = -1, C = -1$ і $B + C = -2$.',
      theoryModuleId: 'mod3',
      theoryAnchorId: 'm3-general',
      theoryLinkLabel: 'Загальне рівняння прямої та перпендикулярність',
      variants: [
        {
          variantId: 'q3-10-v1',
          prompt:
            '[Інтеграція §3.2 + §3.3] Пряма $l$ задана як перетин площин $3x + y - z + 2 = 0$ та $x + y - 4 = 0$. Через точку $O(0; 0; 0)$ проведено площину $\\beta \\perp l$ у вигляді $x + By + Cz = 0$. Знайдіть суму $B + C$.',
          expected: 1,
          placeholder: 'Число',
          checkpoint: {
            label: 'Напрямний вектор прямої $\\vec{s} = \\vec{n}_1 \\times \\vec{n}_2$ (підійде будь-який колінеарний вектор)',
            placeholder: 'Напр. (1; -1; 2)',
            expected: ['(1; -1; 2)', '1; -1; 2'],
            allowCollinear: true,
            methodErrorHint:
              'Обчисліть $\\vec{n}_1 \\times \\vec{n}_2 = (3; 1; -1) \\times (1; 1; 0) = (1; -1; 2)$.',
          },
          explanation:
            '$\\vec{s} = (3; 1; -1) \\times (1; 1; 0) = (1; -1; 2)$. Площина $\\beta \\perp l$ через $O(0; 0; 0)$ має нормаль $(1; -1; 2)$: $x - y + 2z = 0$, отже $B + C = -1 + 2 = 1$.',
        },
        {
          variantId: 'q3-10-v2',
          prompt:
            '[Інтеграція §3.2 + §3.3] Пряма $l$ задана як перетин площин $2x - y + z - 1 = 0$ та $x + y + 5 = 0$. Через точку $O(0; 0; 0)$ проведено площину $\\beta \\perp l$ у вигляді $x + By + Cz = 0$. Знайдіть суму $B + C$.',
          expected: -4,
          placeholder: 'Число',
          checkpoint: {
            label: 'Напрямний вектор прямої $\\vec{s} = \\vec{n}_1 \\times \\vec{n}_2$ (підійде будь-який колінеарний вектор)',
            placeholder: 'Напр. (-1; 1; 3)',
            expected: ['(-1; 1; 3)', '-1; 1; 3'],
            allowCollinear: true,
            methodErrorHint:
              'Обчисліть $\\vec{n}_1 \\times \\vec{n}_2 = (2; -1; 1) \\times (1; 1; 0) = (-1; 1; 3) \\parallel (1; -1; -3)$.',
          },
          explanation:
            '$\\vec{s} = (2; -1; 1) \\times (1; 1; 0) = (-1; 1; 3) \\parallel (1; -1; -3)$. Площина $\\beta \\perp l$: $x - y - 3z = 0$, отже $B = -1, C = -3$ і $B + C = -4$.',
        },
      ],
    },
    {
      id: 'q3-11',
      moduleId: 'mod3',
      type: 'choice',
      prompt:
        '[Інтеграція §3.2 + §3.3] Пряма $\\frac{x - 2}{1} = \\frac{y + 1}{0} = \\frac{z - 3}{1}$ паралельна площині $2x + y - 2z + 12 = 0$. Знайдіть відстань $d$ між прямою та площиною:',
      options: [
        { id: 'a', text: '$d = 2$' },
        { id: 'b', text: '$d = 3$' },
        { id: 'c', text: '$d = 4$' },
        { id: 'd', text: '$d = 9$' },
      ],
      correctId: 'b',
      explanation:
        'Відстань від паралельної прямої до площини дорівнює відстані від її опорної точки $M_0(2; -1; 3)$ до площини: $d = \\frac{|2\\cdot 2 + 1\\cdot(-1) - 2\\cdot 3 + 12|}{\\sqrt{2^2 + 1^2 + (-2)^2}} = \\frac{|9|}{3} = 3$.',
      theoryModuleId: 'mod2',
      theoryAnchorId: 'm2-distance',
      theoryLinkLabel: 'Відстань від точки до площини (§3.2)',
      variants: [
        {
          variantId: 'q3-11-v1',
          prompt:
            '[Інтеграція §3.2 + §3.3] Пряма $\\frac{x + 1}{1} = \\frac{y - 2}{1} = \\frac{z - 1}{0}$ паралельна площині $2x - 2y + z - 10 = 0$. Знайдіть відстань $d$ між прямою та площиною:',
          options: [
            { id: 'a', text: '$d = 5$' },
            { id: 'b', text: '$d = 3$' },
            { id: 'c', text: '$d = 15$' },
            { id: 'd', text: '$d = 2$' },
          ],
          correctId: 'a',
          explanation:
            'Опорна точка прямої $M_0(-1; 2; 1)$. Тоді $d = \\frac{|2(-1) - 2(2) + 1 - 10|}{\\sqrt{4 + 4 + 1}} = \\frac{|-15|}{3} = 5$.',
        },
        {
          variantId: 'q3-11-v2',
          prompt:
            '[Інтеграція §3.2 + §3.3] Пряма $\\frac{x - 3}{2} = \\frac{y + 1}{1} = \\frac{z - 2}{0}$ паралельна площині $x - 2y + 2z + 3 = 0$. Знайдіть відстань $d$ між прямою та площиною:',
          options: [
            { id: 'a', text: '$d = 2$' },
            { id: 'b', text: '$d = 3$' },
            { id: 'c', text: '$d = 6$' },
            { id: 'd', text: '$d = 4$' },
          ],
          correctId: 'd',
          explanation:
            'Опорна точка прямої $M_0(3; -1; 2)$. Відстань до площини: $d = \\frac{|1\\cdot 3 - 2(-1) + 2\\cdot 2 + 3|}{\\sqrt{1 + 4 + 4}} = \\frac{12}{3} = 4$.',
        },
      ],
    },
  ],
};
