import type { CourseModule } from '../types/course';

export const module16: CourseModule = {
  id: 'mod16',
  code: 'Лекція 7',
  shortTitle: 'Площина в просторі',
  title: 'Лекція 7. Площина в просторі',
  subtitle:
    'Загальне рівняння площини, неповні рівняння, рівняння у відрізках, через три точки, нормальне рівняння, відхилення, пучок, в’язка та кут між площинами',
  intro:
    'Матеріал за конспектом **Лекції 7** (лектор — проф. Ільків В. С., доктор фіз.-мат. наук): усі види рівнянь площини у $\\mathbb{R}^3$, 10 частинних випадків неповних рівнянь, нормальне рівняння та відхилення точки від площини, пучок і в’язка площин, кут, паралельність і перпендикулярність двох площин.',
  prerequisites: ['mod14', 'mod15'],
  entryCheck: [
    {
      id: 'ec-m16-1',
      prompt: 'При якій умові ненульові вектори $\\vec{n} = (A; B; C)$ і $\\overrightarrow{M_0 M} = (x - x_0; y - y_0; z - z_0)$ ортогональні (Лекція 4)?',
      options: [
        { id: 'a', text: '$A(x - x_0) + B(y - y_0) + C(z - z_0) = 0$' },
        { id: 'b', text: '$\\frac{x-x_0}{A} = \\frac{y-y_0}{B} = \\frac{z-z_0}{C}$' },
        { id: 'c', text: '$A^2 + B^2 + C^2 = 0$' },
      ],
      correctId: 'a',
      explanation:
        'Саме умова ортогональності $(\\vec{n}, \\overrightarrow{M_0 M}) = 0$ дає рівняння площини через точку $M_0$ і нормальний вектор $\\vec{n}$.',
      recommendedModuleId: 'mod14',
    },
    {
      id: 'ec-m16-2',
      prompt: 'Яка умова визначає **компланарність** трьох векторів у $\\mathbb{R}^3$ (Лекція 4)?',
      options: [
        { id: 'a', text: 'Їхній мішаний добуток (визначник $3\\times 3$) дорівнює $0$' },
        { id: 'b', text: 'Їхня сума дорівнює $(1; 1; 1)$' },
        { id: 'c', text: 'Вони мають однакові довжини' },
      ],
      correctId: 'a',
      explanation:
        'Прирівнювання мішаного добутку $\\overrightarrow{M_1M}\\cdot\\overrightarrow{M_1M_2}\\cdot\\overrightarrow{M_1M_3}$ до нуля миттєво дає рівняння площини через три точки.',
      recommendedModuleId: 'mod14',
    },
  ],
  theoryBlocks: [
    {
      id: 'm16-general-normal',
      number: '7.1',
      title: 'Загальне рівняння площини та рівняння через точку і нормаль (Теореми 1–2, Означення 1)',
      paragraphs: [
        '**Теореми 1–2.** Кожна площина $\\pi$ у прямокутній декартовій системі координат $Oxyz$ задається рівнянням першого степеня щодо $x, y, z$, і навпаки: довільне рівняння $Ax + By + Cz + D = 0$ ($A^2 + B^2 + C^2 > 0$) визначає площину.',
        '**Означення 1.** Рівняння $Ax + By + Cz + D = 0$ (1) називається **загальним рівнянням площини**, а $A(x - x_0) + B(y - y_0) + C(z - z_0) = 0$ (3) — **рівнянням площини**, що проходить через точку $M_0(x_0, y_0, z_0)$ перпендикулярно до **нормального вектора** $\\vec{n} = (A, B, C)$.',
      ],
      formulas: [
        {
          id: 'm16-f-gen-norm',
          label: 'Загальне рівняння (1) і через точку та нормаль (3)',
          latex:
            'Ax + By + Cz + D = 0 \\quad (A^2 + B^2 + C^2 > 0); \\qquad A(x - x_0) + B(y - y_0) + C(z - z_0) = 0, \\qquad \\vec{n} = (A, B, C).',
        },
      ],
      properties: [
        {
          id: 'm16-p-n-trap',
          marker: 'Пастка:',
          text: 'Коефіцієнти $(A, B, C)$ біля $x, y, z$ утворюють вектор, **перпендикулярний** до площини (нормаль $\\vec{n}$), а не паралельний їй!',
          highlight: true,
        },
      ],
      proof: {
        title: 'Доведення Теореми 2 (слайди 2–3)',
        paragraphs: [
          'Нехай $(x_0, y_0, z_0)$ — розв’язок рівняння (1), тобто $Ax_0 + By_0 + Cz_0 + D = 0$ (2). Віднімаючи (2) від (1), дістаємо $A(x - x_0) + B(y - y_0) + C(z - z_0) = 0$ (3).',
          'Точка $M(x, y, z)$ задовольняє (3) тоді й лише тоді, коли скалярний добуток ненульового вектора $\\vec{n} = (A, B, C)$ на $\\overrightarrow{M_0 M}$ дорівнює нулю, тобто $\\overrightarrow{M_0 M} \\perp \\vec{n}$ — отже множина всіх таких точок є площиною через $M_0$ перпендикулярно до $\\vec{n}$.',
        ],
        formulas: [
          {
            id: 'm16-pf-th2',
            label: 'Віднімання (2) від (1)',
            latex:
              '(Ax + By + Cz + D) - (Ax_0 + By_0 + Cz_0 + D) = 0 \\iff (\\vec{n}, \\overrightarrow{M_0 M}) = 0.',
          },
        ],
      },
    },
    {
      id: 'm16-incomplete-intercepts',
      number: '7.2',
      title: 'Повні та неповні рівняння площини, рівняння у відрізках (Означення 2–4)',
      paragraphs: [
        '**Означення 2–3.** Рівняння (1) **повне**, якщо $ABCD \\ne 0$; інакше — **неповне**. Усі 10 випадків неповних рівнянь (слайд 4): 1) $D=0$ — через $O$; 2) $A=0$ — $\\parallel Ox$; 3) $B=0$ — $\\parallel Oy$; 4) $C=0$ — $\\parallel Oz$; 5) $A=B=0$ — $\\parallel Oxy$; 6) $A=C=0$ — $\\parallel Oxz$; 7) $B=C=0$ — $\\parallel Oyz$; 8) $A=B=D=0$ ($z=0$) — площина $Oxy$; 9) $A=C=D=0$ ($y=0$) — площина $Oxz$; 10) $B=C=D=0$ ($x=0$) — площина $Oyz$.',
        '**Означення 4 (рівняння у відрізках).** Для повного рівняння ($ABCD \\ne 0$) покладаємо $a = -D/A$, $b = -D/B$, $c = -D/C$ й отримуємо $\\frac{x}{a} + \\frac{y}{b} + \\frac{z}{c} = 1$ (4). Знаки $a, b, c$ показують, по який бік від $O$ площина перетинає відповідну вісь.',
      ],
      formulas: [
        {
          id: 'm16-f-intercepts',
          label: 'Рівняння площини у відрізках (4)',
          latex:
            '\\frac{x}{a} + \\frac{y}{b} + \\frac{z}{c} = 1, \\qquad a = -\\frac{D}{A},\\; b = -\\frac{D}{B},\\; c = -\\frac{D}{C}.',
        },
      ],
      properties: [
        {
          id: 'm16-p-axis-rule',
          marker: 'Правило:',
          text: 'Якої координатної змінної **немає** в рівнянні площини, тій осі площина **паралельна** (наприклад, $A = 0 \\implies$ немає $x \\implies \\pi \\parallel Ox$).',
        },
      ],
      proof: {
        title: 'Перехід від загального повного рівняння до рівняння у відрізках',
        paragraphs: [
          'Оскільки $D \\ne 0$, переносимо $D$ праворуч ($Ax + By + Cz = -D$) та ділимо обидві частини на $-D$. При $y = z = 0$ отримуємо точку перетину з $Ox$: $x = -D/A = a$; аналогічно $b$ і $c$.',
        ],
        formulas: [
          {
            id: 'm16-pf-int',
            label: 'Ділення на −D',
            latex:
              'Ax + By + Cz = -D \\iff \\frac{x}{-D/A} + \\frac{y}{-D/B} + \\frac{z}{-D/C} = 1.',
          },
        ],
      },
    },
    {
      id: 'm16-three-points',
      number: '7.3',
      title: 'Рівняння площини через три точки (Означення 5)',
      paragraphs: [
        '**Означення 5.** Нехай $M_1(x_1, y_1, z_1)$, $M_2(x_2, y_2, z_2)$, $M_3(x_3, y_3, z_3)$ — три різні точки, що не лежать на одній прямій. Довільна точка $M(x, y, z)$ лежить у цій площині тоді й лише тоді, коли вектори $\\overrightarrow{M_1 M}$, $\\overrightarrow{M_1 M_2}$, $\\overrightarrow{M_1 M_3}$ компланарні.',
      ],
      formulas: [
        {
          id: 'm16-f-3pts',
          label: 'Рівняння площини через три задані точки (5)',
          latex:
            '\\begin{vmatrix} x - x_1 & y - y_1 & z - z_1 \\\\ x_2 - x_1 & y_2 - y_1 & z_2 - z_1 \\\\ x_3 - x_1 & y_3 - y_1 & z_3 - z_1 \\end{vmatrix} = 0.',
        },
      ],
      properties: [
        {
          id: 'm16-p-3pts-trap',
          marker: 'Пастка:',
          text: 'Якщо три задані точки лежать на одній прямій, вектори $\\overrightarrow{M_1 M_2}$ і $\\overrightarrow{M_1 M_3}$ колінеарні — визначник (5) перетворюється на тотожність $0 = 0$ і площина не визначена однозначно!',
          highlight: true,
        },
      ],
      proof: {
        title: 'Зв’язок формули (5) із мішаним добутком',
        paragraphs: [
          'За Теоремою 12 Лекції 4 три вектори компланарні тоді й лише тоді, коли їхній мішаний добуток (визначник $3\\times 3$ із їхніх координат) дорівнює нулю.',
        ],
        formulas: [
          {
            id: 'm16-pf-3pts',
            label: 'Умова компланарності',
            latex:
              '\\overrightarrow{M_1 M} \\cdot \\overrightarrow{M_1 M_2} \\cdot \\overrightarrow{M_1 M_3} = 0.',
          },
        ],
      },
    },
    {
      id: 'm16-normalized-deviation',
      number: '7.4',
      title: 'Нормальне рівняння та відхилення точки від площини (Означення 6–7, Теорема 3)',
      paragraphs: [
        '**Означення 6.** Проведемо з $O$ перпендикуляр $ON$ до площини $\\pi$ (точка перетину $P$, відстань $p = |\\overrightarrow{OP}| \\ge 0$) та візьмемо одиничну нормаль $\\vec{n} = (\\cos\\alpha, \\cos\\beta, \\cos\\gamma)$. Тоді **нормальне (нормоване) рівняння площини** має вигляд $x\\cos\\alpha + y\\cos\\beta + z\\cos\\gamma - p = 0$ (6).',
        '**Означення 7 і Теорема 3.** **Відхилення** $\\delta$ точки $M_0$ від $\\pi$ дорівнює $+d$, якщо $M_0$ і $O$ лежать по **різні** сторони від $\\pi$, і $-d$, якщо по **одну** сторону (при $O \\in \\pi$ знак збігається з напрямом $\\vec{n}$). Якщо $\\pi$ задано в нормальному вигляді (6), то $\\delta = x_0\\cos\\alpha + y_0\\cos\\beta + z_0\\cos\\gamma - p$, а відстань $d = |\\delta|$.',
        '**Зведення (7).** Щоб звести загальне рівняння (1) до нормального (6), ділимо всі коефіцієнти на $\\pm\\sqrt{A^2 + B^2 + C^2}$, обираючи знак **протилежним** до знака $D$ (щоб вільний член $-p$ став від’ємним або нулем).',
      ],
      formulas: [
        {
          id: 'm16-f-norm',
          label: 'Нормальне рівняння (6), відхилення та зведення (7)',
          latex:
            'x\\cos\\alpha + y\\cos\\beta + z\\cos\\gamma - p = 0; \\qquad \\delta = \\frac{Ax_0 + By_0 + Cz_0 + D}{\\pm\\sqrt{A^2 + B^2 + C^2}}, \\qquad d = |\\delta|.',
        },
      ],
      properties: [
        {
          id: 'm16-p-norm-sign',
          marker: 'Пастка:',
          text: 'Якщо потрібно знайти саме **відхилення $\\delta$** (зі знаком), знак перед коренем обов’язково протилежний до знака $D$! Для **відстані $d = |\\delta|$** беремо модуль, тож знак не впливає.',
          highlight: true,
        },
      ],
      proof: {
        title: 'Виведення формули відхилення через проекцію',
        paragraphs: [
          'Оскільки $p = (\\vec{n}, \\overrightarrow{OM}) = \\operatorname{pr}_{\\vec{n}}\\overrightarrow{OM}$ для всіх точок площини $\\pi$, для довільної точки $M_0$ різниця $\\operatorname{pr}_{\\vec{n}}\\overrightarrow{OM_0} - p$ дорівнює проекції вектора $\\overrightarrow{PM_0}$ на одиничну нормаль $\\vec{n}$, тобто $\\pm d$.',
        ],
        formulas: [
          {
            id: 'm16-pf-dev',
            label: 'Проекція PM₀ на одиничну нормаль',
            latex:
              '\\delta = \\operatorname{pr}_{\\vec{n}}\\overrightarrow{OM_0} - p = x_0\\cos\\alpha + y_0\\cos\\beta + z_0\\cos\\gamma - p.',
          },
        ],
      },
      interactiveLabId: 'm16-plane-norm-dist-lab',
      mission: {
        id: 'mis-m16-point-on-plane',
        title: 'Місія: посади точку M₀ на площину π',
        description:
          'Підберіть координати (x₀, y₀, z₀) так, щоб відхилення δ стало рівним 0 (точка M₀ належить площині 2x + y + 2z − 6 = 0).',
        conditions: {
          onPlane: { equals: 1 },
        },
        successMessage:
          'Точно в ціль! Координати задовольняють 2x₀ + y₀ + 2z₀ − 6 = 0, отже δ = d = 0.',
      },
    },
    {
      id: 'm16-pencil-bundle-angle',
      number: '7.5',
      title: 'Пучок, в’язка площин, кут, паралельність і перпендикулярність (Означення 8–13, Теорема 4)',
      paragraphs: [
        '**Означення 8–9 і Теорема 4.** Сукупність усіх площин через одну пряму $L$ називається **пучком площин** (8): $\\alpha(A_1x+B_1y+C_1z+D_1) + \\beta(A_2x+B_2y+C_2z+D_2) = 0$ ($\\alpha^2 + \\beta^2 > 0$). Сукупність усіх площин через точку $M_0$ називається **в’язкою площин** (9): $A(x-x_0)+B(y-y_0)+C(z-z_0)=0$ ($A^2+B^2+C^2>0$).',
        '**Означення 10–13 (кут, паралельність, перпендикулярність).** Кут $\\varphi$ між площинами $\\pi_1$ і $\\pi_2$ дорівнює куту між їхніми нормалями $\\vec{n}_1 = (A_1, B_1, C_1)$ і $\\vec{n}_2 = (A_2, B_2, C_2)$. Умова паралельності: $\\frac{A_1}{A_2} = \\frac{B_1}{B_2} = \\frac{C_1}{C_2}$. Умова перпендикулярності: $A_1A_2 + B_1B_2 + C_1C_2 = 0$.',
      ],
      formulas: [
        {
          id: 'm16-f-angle',
          label: 'Кут, паралельність та перпендикулярність площин',
          latex:
            '\\cos\\varphi = \\frac{A_1A_2 + B_1B_2 + C_1C_2}{\\sqrt{A_1^2 + B_1^2 + C_1^2}\\sqrt{A_2^2 + B_2^2 + C_2^2}}; \\qquad \\pi_1 \\parallel \\pi_2: \\frac{A_1}{A_2} = \\frac{B_1}{B_2} = \\frac{C_1}{C_2}; \\qquad \\pi_1 \\perp \\pi_2: A_1A_2 + B_1B_2 + C_1C_2 = 0.',
        },
      ],
      properties: [
        {
          id: 'm16-p-pencil-note',
          marker: 'Орієнтир:',
          text: 'Щоб знайти конкретну площину з пучка (8) через задану точку $M_0$, достатньо підставити її координати в (8) і знайти відношення $\\alpha : \\beta$.',
        },
      ],
      proof: {
        title: 'Чому кожна площина пучка (8) містить пряму перетину L',
        paragraphs: [
          'Будь-яка точка $M \\in L$ одночасно задовольняє обидва рівняння $A_1x+B_1y+C_1z+D_1=0$ і $A_2x+B_2y+C_2z+D_2=0$. Отже, при будь-яких $\\alpha, \\beta$ ($\alpha^2 + \\beta^2 > 0$) вона обертає (8) у $\\alpha\\cdot 0 + \\beta\\cdot 0 = 0$.',
        ],
        formulas: [
          {
            id: 'm16-pf-pencil',
            label: 'Лінійна комбінація рівнянь площин',
            latex:
              '\\alpha(A_1x + B_1y + C_1z + D_1) + \\beta(A_2x + B_2y + C_2z + D_2) = 0, \\qquad \\alpha^2 + \\beta^2 > 0.',
          },
        ],
      },
      interactiveLabId: 'm16-plane-pencil-lab',
      mission: {
        id: 'mis-m16-pencil-perp',
        title: 'Місія: зроби площину пучка перпендикулярною до π₁',
        description:
          'Підберіть параметри α і β (не обидва нулі) так, щоб (n₁, n) = 0 і площина пучка стала перпендикулярною до π₁: x + y − 2 = 0.',
        conditions: {
          isPerp: { equals: 1 },
        },
        successMessage:
          'Чудово! При α = 0 (β ≠ 0) маємо (n₁, n) = 2α = 0, тобто площина пучка перпендикулярна до π₁ (кут 90°).',
      },
    },
  ],
  cheatSheet: [
    {
      id: 'm16-cs1',
      given: 'Площина через точку M₀ і нормаль n',
      formulaLatex: 'A(x - x_0) + B(y - y_0) + C(z - z_0) = 0',
      tip: 'n = (A, B, C) перпендикулярна до площини',
      anchorId: 'm16-general-normal',
    },
    {
      id: 'm16-cs2',
      given: 'Рівняння у відрізках',
      formulaLatex: '\\frac{x}{a} + \\frac{y}{b} + \\frac{z}{c} = 1, \\quad a = -\\frac{D}{A}',
      tip: 'Знаки a, b, c визначають бік від початку O',
      anchorId: 'm16-incomplete-intercepts',
    },
    {
      id: 'm16-cs3',
      given: 'Через три неколінеарні точки',
      formulaLatex: '\\begin{vmatrix} x-x_1 & y-y_1 & z-z_1 \\\\ x_2-x_1 & y_2-y_1 & z_2-z_1 \\\\ x_3-x_1 & y_3-y_1 & z_3-z_1 \\end{vmatrix} = 0',
      tip: 'Випливає з компланарності векторів',
      anchorId: 'm16-three-points',
    },
    {
      id: 'm16-cs4',
      given: 'Відхилення δ та відстань d',
      formulaLatex: '\\delta = \\frac{Ax_0 + By_0 + Cz_0 + D}{\\pm\\sqrt{A^2 + B^2 + C^2}}, \\quad d = |\\delta|',
      tip: 'Знак перед коренем протилежний до знака D',
      anchorId: 'm16-normalized-deviation',
    },
    {
      id: 'm16-cs5',
      given: 'Пучок площин',
      formulaLatex: '\\alpha\\pi_1 + \\beta\\pi_2 = 0 \\quad (\\alpha^2 + \\beta^2 > 0)',
      tip: 'Усі площини проходять через пряму L = π₁ ∩ π₂',
      anchorId: 'm16-pencil-bundle-angle',
    },
    {
      id: 'm16-cs6',
      given: 'Паралельність і перпендикулярність',
      formulaLatex: '\\frac{A_1}{A_2}=\\frac{B_1}{B_2}=\\frac{C_1}{C_2}; \\qquad A_1A_2+B_1B_2+C_1C_2=0',
      tip: 'Через колінеарність і ортогональність нормалей',
      anchorId: 'm16-pencil-bundle-angle',
    },
  ],
  examples: [
    {
      id: 'ex-16-1-basic',
      subtopicId: '7.1',
      subtopicTitle: 'Загальне рівняння та рівняння у відрізках',
      level: 'basic',
      title: 'Площина через точку та нормальний вектор',
      statement:
        'Складіть загальне рівняння площини $2x - y + 4z + D = 0$, що проходить через $M_0(1; -2; 3)$ перпендикулярно до $\\vec{n} = (2; -1; 4)$. Знайдіть $D$.',
      givens: [
        { id: 'g1', symbolLatex: 'M_0', valueLatex: '(1;\\, -2;\\, 3)', color: 'blue' },
        { id: 'g2', symbolLatex: '\\vec{n}', valueLatex: '(2;\\, -1;\\, 4)', color: 'emerald' },
      ],
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Підставляємо точку й нормаль у формулу (3)',
          prompt: 'Розкрийте дужки $2(x - 1) - 1(y + 2) + 4(z - 3) = 0$ і знайдіть вільний член $D$:',
          interaction: {
            type: 'numeric',
            label: '$D =$',
            expected: -16,
            placeholder: 'Число',
          },
          hint: '$D = -2 - 2 - 12 = -16$.',
          why: 'Отримуємо загальне рівняння $2x - y + 4z - 16 = 0$.',
          resultFormula: '2x - y + 4z - 16 = 0',
          visualStep: 1,
        },
      ],
      finalAnswer: '$2x - y + 4z - 16 = 0$ ($D = -16$).',
      visual: {
        dimension: '3d',
        caption: 'Площина 2x − y + 4z − 16 = 0 через точку M₀(1; −2; 3) з нормаллю n(2; −1; 4).',
        scene: {
          kind: '3d-plane-normal',
          A: 2,
          B: -1,
          C: 4,
          D: -16,
          point: [1, -2, 3],
          pointLabel: 'M₀',
          showIntercepts: false,
        },
      },
    },
    {
      id: 'ex-16-1-practical',
      subtopicId: '7.1',
      subtopicTitle: 'Загальне рівняння та рівняння у відрізках',
      level: 'practical',
      title: 'Перехід до рівняння площини у відрізках',
      statement:
        'Зведіть загальне рівняння площини $2x + 3y - 6z - 12 = 0$ до вигляду $\\frac{x}{a} + \\frac{y}{b} + \\frac{z}{c} = 1$ і знайдіть відрізки $a, b, c$.',
      givens: [
        { id: 'g1', symbolLatex: '\\pi', valueLatex: '2x + 3y - 6z - 12 = 0', color: 'blue' },
      ],
      step0Plan: {
        prompt: 'Як перейти від $2x + 3y - 6z - 12 = 0$ до рівняння у відрізках (4)?',
        options: [
          { id: 'a', text: 'Перенести $-12$ праворуч і поділити обидві частини на $+12$' },
          { id: 'b', text: 'Поділити всі коефіцієнти на $-12$' },
          { id: 'c', text: 'Виразити $z$ через $x$ та $y$' },
        ],
        correctId: 'a',
        hint: 'Права частина рівняння у відрізках має дорівнювати $+1$.',
        explanation: 'Ділення $2x + 3y - 6z = 12$ на $12$ одразу дає $\\frac{x}{6} + \\frac{y}{4} + \\frac{z}{-2} = 1$.',
      },
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Записуємо відрізки a, b, c на координатних осях',
          prompt: 'Заповніть знаменники $a, b, c$ (увага на знак $c$!):',
          predictVisual: {
            prompt: 'Чи перетинає площина $\\frac{x}{6} + \\frac{y}{4} + \\frac{z}{-2} = 1$ додатну піввісь $Oz$?',
            options: [
              { id: 'a', text: 'Ні, перетин із $Oz$ відбувається в точці $(0; 0; -2)$' },
              { id: 'b', text: 'Так, у точці $(0; 0; 2)$' },
            ],
            correctId: 'a',
            explanation: 'Від’ємний знак $c = -2$ показує перетин із від’ємною піввіссю $Oz$.',
          },
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: 'a=' },
              { id: 'b1', kind: 'blank', blankId: 'a', placeholder: 'a', expected: ['6'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\; b=' },
              { id: 'b2', kind: 'blank', blankId: 'b', placeholder: 'b', expected: ['4'], color: 'emerald', width: 'sm' },
              { id: 'm3', kind: 'math', latex: ',\\; c=' },
              { id: 'b3', kind: 'blank', blankId: 'c', placeholder: 'c', expected: ['-2'], color: 'rose', width: 'sm' },
            ],
          },
          hint: '$a = 12/2 = 6$, $b = 12/3 = 4$, $c = 12/(-6) = -2$.',
          why: 'Перетини з осями: $(6; 0; 0)$, $(0; 4; 0)$, $(0; 0; -2)$.',
          resultFormula: '\\frac{x}{6} + \\frac{y}{4} + \\frac{z}{-2} = 1',
          visualStep: 1,
        },
      ],
      finalAnswer: '$\\frac{x}{6} + \\frac{y}{4} + \\frac{z}{-2} = 1$ ($a = 6, b = 4, c = -2$).',
      visual: {
        dimension: '3d',
        caption: 'Площина 2x + 3y − 6z − 12 = 0 із перетинами осей (6; 0; 0), (0; 4; 0), (0; 0; −2).',
        scene: {
          kind: '3d-plane-normal',
          A: 2,
          B: 3,
          C: -6,
          D: -12,
          showIntercepts: true,
        },
      },
    },
    {
      id: 'ex-16-2-basic',
      subtopicId: '7.2',
      subtopicTitle: 'Площина через три точки та відхилення',
      level: 'basic',
      title: 'Площина через три точки на осях координат',
      statement:
        'Складіть рівняння площини через точки $M_1(1; 0; 0)$, $M_2(0; 2; 0)$, $M_3(0; 0; 3)$ у вигляді $6x + By + Cz - 6 = 0$.',
      givens: [
        { id: 'g1', symbolLatex: 'M_1, M_2, M_3', valueLatex: '(1;0;0),\\; (0;2;0),\\; (0;0;3)', color: 'blue' },
      ],
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Знаходимо коефіцієнти B і C',
          prompt: 'Із рівняння у відрізках $\\frac{x}{1} + \\frac{y}{2} + \\frac{z}{3} = 1$ помножте все на $6$ і заповніть $B, C$:',
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: 'B =' },
              { id: 'b1', kind: 'blank', blankId: 'B', placeholder: 'B', expected: ['3'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\qquad C =' },
              { id: 'b2', kind: 'blank', blankId: 'C', placeholder: 'C', expected: ['2'], color: 'emerald', width: 'sm' },
            ],
          },
          hint: '$6x + 3y + 2z = 6 \\implies 6x + 3y + 2z - 6 = 0$.',
          why: 'Той самий результат дає і визначник (5) через три точки.',
          resultFormula: '6x + 3y + 2z - 6 = 0',
          visualStep: 1,
        },
      ],
      finalAnswer: '$6x + 3y + 2z - 6 = 0$ ($B = 3, C = 2$).',
      visual: {
        dimension: '3d',
        caption: 'Площина 6x + 3y + 2z − 6 = 0 через три точки на осях координат.',
        scene: {
          kind: '3d-plane-normal',
          A: 6,
          B: 3,
          C: 2,
          D: -6,
          showIntercepts: true,
        },
      },
    },
    {
      id: 'ex-16-2-practical',
      subtopicId: '7.2',
      subtopicTitle: 'Площина через три точки та відхилення',
      level: 'practical',
      title: 'Зведення до нормального рівняння та відхилення δ',
      statement:
        'Зведіть площину $\\pi: 2x + y + 2z - 6 = 0$ до нормального вигляду (6) і знайдіть відхилення $\\delta$ точки $M_0(4; 3; 2)$ від $\\pi$.',
      givens: [
        { id: 'g1', symbolLatex: '\\pi', valueLatex: '2x + y + 2z - 6 = 0', color: 'blue' },
        { id: 'g2', symbolLatex: 'M_0', valueLatex: '(4;\\, 3;\\, 2)', color: 'emerald' },
      ],
      step0Plan: {
        prompt: 'Який знак слід обрати перед коренем $\\sqrt{A^2 + B^2 + C^2} = 3$ у формулі (7)?',
        options: [
          { id: 'a', text: 'Плюс ($+3$), бо $D = -6 < 0$ (знак протилежний до знака $D$)' },
          { id: 'b', text: 'Мінус ($-3$), бо $D = -6 < 0$' },
          { id: 'c', text: 'Будь-який, відхилення $\\delta$ не залежить від знака' },
        ],
        correctId: 'a',
        hint: 'Після ділення на $+3$ вільний член стане $-p = -2 < 0$, як і вимагає (6).',
        explanation: 'Ділимо на $+3$ і дістаємо $\\frac{2}{3}x + \\frac{1}{3}y + \\frac{2}{3}z - 2 = 0$.',
      },
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Обчислюємо відхилення δ точки M₀',
          prompt: 'За Теоремою 3 знайдіть $\\delta = \\frac{2(4) + 3 + 2(2) - 6}{3}$:',
          predictVisual: {
            prompt: 'Точка $M_0(4; 3; 2)$ має $\\delta > 0$. Як вона розташована відносно $\\pi$ та початку координат $O$?',
            options: [
              { id: 'a', text: '$M_0$ і $O$ лежать по **різні** сторони від площини $\\pi$' },
              { id: 'b', text: '$M_0$ і $O$ лежать по **одну** сторону від площини $\\pi$' },
            ],
            correctId: 'a',
            explanation: 'За Означенням 7 додатне відхилення $\\delta > 0$ означає, що точка і $O$ лежать по різні боки від $\\pi$.',
          },
          interaction: {
            type: 'numeric',
            label: '$\\delta =$',
            expected: 3,
            placeholder: 'Число',
          },
          hint: '$(8 + 3 + 4 - 6)/3 = 9/3 = 3$.',
          why: 'Отримуємо $\\delta = 3 > 0$, отже відстань $d = 3$, а $M_0$ і $O$ — по різні боки від $\\pi$.',
          resultFormula: '\\delta = \\frac{9}{3} = 3, \\qquad d = 3',
          visualStep: 1,
        },
      ],
      finalAnswer: 'Нормальне рівняння: $\\frac{2}{3}x + \\frac{1}{3}y + \\frac{2}{3}z - 2 = 0$; $\\delta = 3$, $d = 3$.',
      visual: {
        dimension: '3d',
        caption: 'Відстань від M₀(4; 3; 2) до площини 2x + y + 2z − 6 = 0 дорівнює d = 3.',
        scene: {
          kind: '3d-point-to-plane',
          A: 2,
          B: 1,
          C: 2,
          D: -6,
          point: [4, 3, 2],
          pointLabel: 'M₀',
        },
      },
    },
    {
      id: 'ex-16-3-basic',
      subtopicId: '7.3',
      subtopicTitle: 'Кут між площинами та пучок площин',
      level: 'basic',
      title: 'Перевірка перпендикулярності двох площин',
      statement:
        'Знайдіть скалярний добуток нормалей $(\\vec{n}_1, \\vec{n}_2)$ і кут $\\varphi$ (у градусах) між площинами $\\pi_1: x + y - 2 = 0$ і $\\pi_2: x - y + z - 1 = 0$.',
      givens: [
        { id: 'g1', symbolLatex: '\\vec{n}_1', valueLatex: '(1;\\, 1;\\, 0)', color: 'blue' },
        { id: 'g2', symbolLatex: '\\vec{n}_2', valueLatex: '(1;\\, -1;\\, 1)', color: 'emerald' },
      ],
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Обчислюємо скалярний добуток нормалей і кут',
          prompt: 'Заповніть $(\\vec{n}_1, \\vec{n}_2)$ та кут $\\varphi$ (в градусах):',
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: '(\\vec{n}_1, \\vec{n}_2) =' },
              { id: 'b1', kind: 'blank', blankId: 'dot', placeholder: 'n₁·n₂', expected: ['0'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\qquad \\varphi =' },
              { id: 'b2', kind: 'blank', blankId: 'ang', placeholder: 'φ°', expected: ['90'], color: 'emerald', width: 'sm' },
            ],
          },
          hint: '$1\\cdot 1 + 1\\cdot(-1) + 0\\cdot 1 = 0 \\implies \\varphi = 90^\\circ$.',
          why: 'За Означенням 13 площини перпендикулярні.',
          resultFormula: '(\\vec{n}_1, \\vec{n}_2) = 0 \\implies \\pi_1 \\perp \\pi_2 \\;(\\varphi = 90^\\circ)',
          visualStep: 1,
        },
      ],
      finalAnswer: '$(\\vec{n}_1, \\vec{n}_2) = 0$, площини перпендикулярні ($\\varphi = 90^\\circ$).',
      visual: {
        dimension: '3d',
        caption: 'Дві перпендикулярні площини x + y − 2 = 0 і x − y + z − 1 = 0.',
        scene: {
          kind: '3d-two-planes',
          p1: [1, 1, 0, -2],
          p2: [1, -1, 1, -1],
          showNormals: true,
        },
      },
    },
    {
      id: 'ex-16-3-practical',
      subtopicId: '7.3',
      subtopicTitle: 'Кут між площинами та пучок площин',
      level: 'practical',
      title: 'Площина з пучка через задану точку (Теорема 4)',
      statement:
        'Серед площин пучка $\\alpha(x + y - 2) + \\beta(x - y + z - 1) = 0$ знайдіть ту, що проходить через точку $M(1; 0; 2)$.',
      givens: [
        { id: 'g1', symbolLatex: 'M', valueLatex: '(1;\\, 0;\\, 2)', color: 'blue' },
      ],
      step0Plan: {
        prompt: 'Як визначити параметри $\\alpha$ та $\\beta$ для площини з пучка (8)?',
        options: [
          { id: 'a', text: 'Підставити координати $M(1; 0; 2)$ у (8) і знайти співвідношення $\\alpha : \\beta$' },
          { id: 'b', text: 'Покласти $\\alpha = \\beta = 0$' },
          { id: 'c', text: 'Знайти векторний добуток нормалей' },
        ],
        correctId: 'a',
        hint: 'Рівняння площини визначене з точністю до ненульового множника, тож достатньо будь-якої нетривіальної пари $(\\alpha, \\beta)$.',
        explanation: 'Підстановка $M$ дає лінійне співвідношення $-\\alpha + 2\\beta = 0$, тобто $\\alpha = 2\\beta$.',
      },
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Підставляємо M(1; 0; 2) і знаходимо α при β = 1',
          prompt: 'При $\\beta = 1$ знайдіть $\\alpha$ з рівняння $\\alpha(1 + 0 - 2) + 1(1 - 0 + 2 - 1) = 0$:',
          predictVisual: {
            prompt: 'Чи проходить знайдена площина $3x + y + z - 5 = 0$ через пряму перетину $\\pi_1$ і $\\pi_2$?',
            options: [
              { id: 'a', text: 'Так, кожна площина пучка (8) містить пряму $L = \\pi_1 \\cap \\pi_2$' },
              { id: 'b', text: 'Ні, вона паралельна до $\\pi_1$' },
            ],
            correctId: 'a',
            explanation: 'За Теоремою 4 лінійна комбінація рівнянь автоматично задовольняється всіма точками прямої $L$.',
          },
          interaction: {
            type: 'numeric',
            label: '$\\alpha =$',
            expected: 2,
            placeholder: 'Число',
          },
          hint: '$-\\alpha + 2 = 0 \\implies \\alpha = 2$.',
          why: 'При $\\alpha = 2, \\beta = 1$: $2(x+y-2) + (x-y+z-1) = 3x + y + z - 5 = 0$. Перевірка $M(1;0;2)$: $3+0+2-5=0$.',
          resultFormula: '3x + y + z - 5 = 0',
          visualStep: 1,
        },
      ],
      finalAnswer: 'При $\\alpha = 2, \\beta = 1$ дістаємо площину $3x + y + z - 5 = 0$.',
      visual: {
        dimension: '3d',
        caption: 'Базова площина π₁ і знайдена площина пучка 3x + y + z − 5 = 0, що мають спільну пряму L.',
        scene: {
          kind: '3d-two-planes',
          p1: [1, 1, 0, -2],
          p2: [3, 1, 1, -5],
          showNormals: true,
        },
      },
    },
  ],
  quiz: [
    {
      id: 'q-m16-1',
      moduleId: 'mod16',
      type: 'choice',
      prompt: 'Як розташована площина $By + Cz + D = 0$ ($A = 0$, $BCD \\ne 0$) відносно координатних осей?',
      options: [
        { id: 'a', text: 'Паралельна осі $Ox$' },
        { id: 'b', text: 'Паралельна осі $Oy$' },
        { id: 'c', text: 'Паралельна осі $Oz$' },
        { id: 'd', text: 'Проходить через початок координат $O$' },
      ],
      correctId: 'a',
      explanation: 'Змінна $x$ відсутня ($A = 0$), тому нормаль $(0, B, C) \\perp Ox$, отже площина паралельна осі $Ox$.',
      theoryModuleId: 'mod16',
      theoryAnchorId: 'm16-incomplete-intercepts',
      theoryLinkLabel: 'Неповні рівняння площини',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Як розташована площина $Ax + By + Cz = 0$ ($D = 0$)?',
          options: [
            { id: 'a', text: 'Проходить через початок координат $O(0; 0; 0)$' },
            { id: 'b', text: 'Паралельна площині $Oxy$' },
            { id: 'c', text: 'Паралельна осі $Oz$' },
          ],
          correctId: 'a',
          explanation: 'Точка $(0; 0; 0)$ задовольняє рівняння при $D = 0$.',
        },
        {
          variantId: 'v2',
          prompt: 'Що задає рівняння $Cz + D = 0$ ($A = B = 0, C \\ne 0$)?',
          options: [
            { id: 'a', text: 'Площину, паралельну координатній площині $Oxy$' },
            { id: 'b', text: 'Площину, паралельну осі $Oz$' },
            { id: 'c', text: 'Пряму, паралельну $Oz$' },
          ],
          correctId: 'a',
          explanation: '$z = -D/C = \\text{const}$ — горизонтальна площина, паралельна $Oxy$.',
        },
      ],
    },
    {
      id: 'q-m16-2',
      moduleId: 'mod16',
      type: 'numeric',
      prompt: 'Площина з нормальним вектором $\\vec{n} = (2; -1; 1)$ проходить через точку $M_0(1; 2; 3)$. Знайдіть вільний член $D$ у рівнянні $2x - y + z + D = 0$.',
      inputLabel: '$D =$',
      expected: -3,
      placeholder: 'Число',
      explanation: '$D = -(2\\cdot 1 - 2 + 3) = -3$.',
      theoryModuleId: 'mod16',
      theoryAnchorId: 'm16-general-normal',
      theoryLinkLabel: 'Загальне рівняння площини',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Знайдіть $D$ у рівнянні $3x + 4y - 2z + D = 0$, що проходить через $M_0(2; -1; 0)$.',
          inputLabel: '$D =$',
          expected: -2,
          placeholder: 'Число',
          explanation: '$D = -(6 - 4 + 0) = -2$.',
        },
        {
          variantId: 'v2',
          prompt: 'Знайдіть $D$ у рівнянні $x + 3y - 2z + D = 0$, що проходить через $M_0(1; -1; 2)$.',
          inputLabel: '$D =$',
          expected: 6,
          placeholder: 'Число',
          explanation: '$D = -(1 - 3 - 4) = 6$.',
        },
      ],
    },
    {
      id: 'q-m16-3',
      moduleId: 'mod16',
      type: 'numeric',
      prompt: 'Знайдіть відрізок $a$, який відтинає площина $2x + 3y + z - 12 = 0$ на осі $Ox$.',
      inputLabel: '$a =$',
      expected: 6,
      placeholder: 'Число',
      checkpoint: {
        label: 'Проміжний крок: значення $-D$',
        placeholder: 'Число',
        expected: ['12'],
        numericExpected: 12,
        methodErrorHint: 'У $Ax + By + Cz + D = 0$ маємо $D = -12$, отже $-D = 12$.',
      },
      explanation: '$a = -D/A = 12 / 2 = 6$.',
      theoryModuleId: 'mod16',
      theoryAnchorId: 'm16-incomplete-intercepts',
      theoryLinkLabel: 'Рівняння у відрізках',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Знайдіть відрізок $a$ на осі $Ox$ для площини $3x - y + 2z - 15 = 0$.',
          inputLabel: '$a =$',
          expected: 5,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: значення $-D$',
            placeholder: 'Число',
            expected: ['15'],
            numericExpected: 15,
            methodErrorHint: '$-D = -(-15) = 15$.',
          },
          explanation: '$a = 15 / 3 = 5$.',
        },
        {
          variantId: 'v2',
          prompt: 'Знайдіть відрізок $a$ на осі $Ox$ для площини $4x + 2y - z + 8 = 0$.',
          inputLabel: '$a =$',
          expected: -2,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: значення $-D$',
            placeholder: 'Число',
            expected: ['-8'],
            numericExpected: -8,
            methodErrorHint: '$-D = -8$.',
          },
          explanation: '$a = -8 / 4 = -2$.',
        },
      ],
    },
    {
      id: 'q-m16-4',
      moduleId: 'mod16',
      type: 'numeric',
      prompt: 'Знайдіть відхилення $\\delta$ точки $M_0(4; 3; 2)$ від площини $2x + y + 2z - 6 = 0$.',
      inputLabel: '$\\delta =$',
      expected: 3,
      placeholder: 'Число',
      checkpoint: {
        label: 'Проміжний крок: довжина нормалі $|\\vec{n}|$',
        placeholder: 'Число',
        expected: ['3'],
        numericExpected: 3,
        methodErrorHint: '$|\\vec{n}| = \\sqrt{2^2 + 1^2 + 2^2} = 3$.',
      },
      explanation: 'Оскільки $D = -6 < 0$, ділимо на $+3$: $\\delta = (8 + 3 + 4 - 6)/3 = 3$.',
      theoryModuleId: 'mod16',
      theoryAnchorId: 'm16-normalized-deviation',
      theoryLinkLabel: 'Відхилення точки від площини',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Знайдіть відхилення $\\delta$ точки $M_0(3; 3; 3)$ від площини $2x + 2y + z - 9 = 0$.',
          inputLabel: '$\\delta =$',
          expected: 2,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: довжина нормалі $|\\vec{n}|$',
            placeholder: 'Число',
            expected: ['3'],
            numericExpected: 3,
            methodErrorHint: '$|\\vec{n}| = \\sqrt{4 + 4 + 1} = 3$.',
          },
          explanation: '$\\delta = (6 + 6 + 3 - 9)/3 = 6/3 = 2$.',
        },
        {
          variantId: 'v2',
          prompt: 'Знайдіть відхилення $\\delta$ точки $M_0(2; 1; 2)$ від площини $3x + 4z - 10 = 0$.',
          inputLabel: '$\\delta =$',
          expected: 0.8,
          tolerance: 0.02,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: довжина нормалі $|\\vec{n}|$',
            placeholder: 'Число',
            expected: ['5'],
            numericExpected: 5,
            methodErrorHint: '$|\\vec{n}| = \\sqrt{3^2 + 0^2 + 4^2} = 5$.',
          },
          explanation: '$\\delta = (6 + 8 - 10)/5 = 4/5 = 0.8$.',
        },
      ],
    },
    {
      id: 'q-m16-5',
      moduleId: 'mod16',
      type: 'numeric',
      prompt: 'При якому значенні $k$ площини $2x + ky - z + 1 = 0$ і $3x + y + 2z - 4 = 0$ **перпендикулярні**?',
      inputLabel: '$k =$',
      expected: -4,
      placeholder: 'Число',
      checkpoint: {
        label: 'Проміжний крок: сума відомих добутків $A_1A_2 + C_1C_2$',
        placeholder: 'Число',
        expected: ['4'],
        numericExpected: 4,
        methodErrorHint: '$2\\cdot 3 + (-1)\\cdot 2 = 6 - 2 = 4$.',
      },
      explanation: '$6 + k - 2 = 0 \\implies k = -4$.',
      theoryModuleId: 'mod16',
      theoryAnchorId: 'm16-pencil-bundle-angle',
      theoryLinkLabel: 'Умова перпендикулярності площин',
      variants: [
        {
          variantId: 'v1',
          prompt: 'При якому $k$ площини $x + 2y + kz = 0$ і $2x - 3y + 4z - 1 = 0$ **перпендикулярні**?',
          inputLabel: '$k =$',
          expected: 1,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: сума $A_1A_2 + B_1B_2$',
            placeholder: 'Число',
            expected: ['-4'],
            numericExpected: -4,
            methodErrorHint: '$1\\cdot 2 + 2\\cdot(-3) = -4$.',
          },
          explanation: '$-4 + 4k = 0 \\implies k = 1$.',
        },
        {
          variantId: 'v2',
          prompt: 'При якому $k$ площини $2x + ky - 4z + 1 = 0$ і $4x - 6y - 8z + 5 = 0$ **паралельні**?',
          inputLabel: '$k =$',
          expected: -3,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: відношення $A_1 / A_2$',
            placeholder: 'Число',
            expected: ['0.5', '1/2'],
            numericExpected: 0.5,
            methodErrorHint: '$A_1/A_2 = 2/4 = 0.5$.',
          },
          explanation: '$k / (-6) = 1/2 \\implies k = -3$.',
        },
      ],
    },
    {
      id: 'q-m16-6',
      moduleId: 'mod16',
      type: 'choice',
      prompt: 'Яке рівняння задає **в’язку площин** із центром у точці $M_0(1; -2; 3)$ (Означення 9)?',
      options: [
        { id: 'a', text: '$A(x - 1) + B(y + 2) + C(z - 3) = 0,\\quad A^2 + B^2 + C^2 > 0$' },
        { id: 'b', text: '$Ax + By + Cz = 0$' },
        { id: 'c', text: '$\\frac{x}{1} + \\frac{y}{-2} + \\frac{z}{3} = 1$' },
      ],
      correctId: 'a',
      explanation: 'Усі площини, що проходять через фіксовану точку $M_0(x_0, y_0, z_0)$, утворюють в’язку (9).',
      theoryModuleId: 'mod16',
      theoryAnchorId: 'm16-pencil-bundle-angle',
      theoryLinkLabel: 'В’язка площин',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Що називається **пучком площин** (Означення 8)?',
          options: [
            { id: 'a', text: 'Сукупність усіх площин, що проходять через одну пряму $L$' },
            { id: 'b', text: 'Сукупність усіх площин через одну точку $M_0$' },
            { id: 'c', text: 'Набір усіх паралельних площин' },
          ],
          correctId: 'a',
          explanation: 'Пучок площин має віссю (центром) спільну пряму $L$.',
        },
        {
          variantId: 'v2',
          prompt: 'Яка умова потрібна в рівнянні пучка $\\alpha\\pi_1 + \\beta\\pi_2 = 0$ (Теорема 4)?',
          options: [
            { id: 'a', text: '$\\alpha^2 + \\beta^2 > 0$ (не обидва нулі)' },
            { id: 'b', text: '$\\alpha + \\beta = 0$' },
            { id: 'c', text: '$\\alpha\\cdot\\beta = 1$' },
          ],
          correctId: 'a',
          explanation: 'Якщо $\\alpha = \\beta = 0$, рівняння перетворюється на тотожність $0 = 0$ і не задає площину.',
        },
      ],
    },
    {
      id: 'q-m16-7',
      moduleId: 'mod16',
      type: 'choice',
      prompt: 'На 3D-рисунку зображено площину, що перетинає осі в $(6; 0; 0)$, $(0; 4; 0)$ та $(0; 0; -2)$. Оберіть її рівняння у відрізках:',
      visual: {
        dimension: '3d',
        caption: 'Перетини площини з координатними осями: a = 6, b = 4, c = −2.',
        scene: {
          kind: '3d-plane-normal',
          A: 2,
          B: 3,
          C: -6,
          D: -12,
          showIntercepts: true,
        },
      },
      options: [
        { id: 'a', text: '$\\frac{x}{6} + \\frac{y}{4} + \\frac{z}{-2} = 1$' },
        { id: 'b', text: '$\\frac{x}{6} + \\frac{y}{4} + \\frac{z}{2} = 1$' },
        { id: 'c', text: '$\\frac{x}{-6} + \\frac{y}{4} + \\frac{z}{2} = 1$' },
      ],
      correctId: 'a',
      explanation: 'Координати точок перетину з осями прямо дають знаменники $a = 6, b = 4, c = -2$.',
      theoryModuleId: 'mod16',
      theoryAnchorId: 'm16-incomplete-intercepts',
      theoryLinkLabel: 'Рівняння у відрізках',
      variants: [
        {
          variantId: 'v1',
          prompt: 'На рисунку площина перетинає осі в $(1; 0; 0)$, $(0; 2; 0)$, $(0; 0; 3)$. Який її нормальний вектор?',
          visual: {
            dimension: '3d',
            caption: 'Площина через точки (1; 0; 0), (0; 2; 0), (0; 0; 3).',
            scene: {
              kind: '3d-plane-normal',
              A: 6,
              B: 3,
              C: 2,
              D: -6,
              showIntercepts: true,
            },
          },
          options: [
            { id: 'a', text: '$\\vec{n} = (6;\\; 3;\\; 2)$' },
            { id: 'b', text: '$\\vec{n} = (1;\\; 2;\\; 3)$' },
            { id: 'c', text: '$\\vec{n} = (1;\\; 0;\\; 0)$' },
          ],
          correctId: 'a',
          explanation: '$\\frac{x}{1} + \\frac{y}{2} + \\frac{z}{3} = 1 \\iff 6x + 3y + 2z - 6 = 0 \\implies \\vec{n} = (6; 3; 2)$.',
        },
        {
          variantId: 'v2',
          prompt: 'На рисунку зображено площину з нормаллю $\\vec{n} = (2; -1; 4)$ через $M_0(1; -2; 3)$. Оберіть її рівняння:',
          visual: {
            dimension: '3d',
            caption: 'Площина 2x − y + 4z − 16 = 0.',
            scene: {
              kind: '3d-plane-normal',
              A: 2,
              B: -1,
              C: 4,
              D: -16,
              point: [1, -2, 3],
              pointLabel: 'M₀',
              showIntercepts: false,
            },
          },
          options: [
            { id: 'a', text: '$2x - y + 4z - 16 = 0$' },
            { id: 'b', text: '$2x + y + 4z - 16 = 0$' },
            { id: 'c', text: '$2x - y + 4z + 16 = 0$' },
          ],
          correctId: 'a',
          explanation: 'Підстановка $M_0(1; -2; 3)$ у $2x - y + 4z - 16$ дає $2 + 2 + 12 - 16 = 0$.',
        },
      ],
    },
    {
      id: 'q-m16-8',
      moduleId: 'mod16',
      type: 'choice',
      prompt: 'На 3D-рисунку зображено дві паралельні площини. Яка умова виконується для їхніх нормалей?',
      visual: {
        dimension: '3d',
        caption: 'Паралельні площини x + y + z − 1 = 0 та x + y + z − 4 = 0.',
        scene: {
          kind: '3d-two-planes',
          p1: [1, 1, 1, -1],
          p2: [1, 1, 1, -4],
          showNormals: true,
        },
      },
      options: [
        { id: 'a', text: '$\\frac{A_1}{A_2} = \\frac{B_1}{B_2} = \\frac{C_1}{C_2}$ (нормалі колінеарні)' },
        { id: 'b', text: '$A_1A_2 + B_1B_2 + C_1C_2 = 0$' },
        { id: 'c', text: '$D_1 = D_2$' },
      ],
      correctId: 'a',
      explanation: 'Означення 12: паралельність площин рівносильна колінеарності їхніх нормальних векторів.',
      theoryModuleId: 'mod16',
      theoryAnchorId: 'm16-pencil-bundle-angle',
      theoryLinkLabel: 'Паралельність площин',
      variants: [
        {
          variantId: 'v1',
          prompt: 'На 3D-рисунку дві площини перетинаються під прямим кутом. Яка умова виконується?',
          visual: {
            dimension: '3d',
            caption: 'Перпендикулярні площини x + y − 2 = 0 і x − y + z − 1 = 0.',
            scene: {
              kind: '3d-two-planes',
              p1: [1, 1, 0, -2],
              p2: [1, -1, 1, -1],
              showNormals: true,
            },
          },
          options: [
            { id: 'a', text: '$A_1A_2 + B_1B_2 + C_1C_2 = 0$' },
            { id: 'b', text: '$\\frac{A_1}{A_2} = \\frac{B_1}{B_2} = \\frac{C_1}{C_2}$' },
            { id: 'c', text: '$D_1 + D_2 = 0$' },
          ],
          correctId: 'a',
          explanation: 'Означення 13: скалярний добуток нормалей дорівнює $0$.',
        },
        {
          variantId: 'v2',
          prompt: 'Точка $M_0$ і початок $O$ лежать по **різні** сторони від площини $\\pi$. Який знак має відхилення $\\delta$?',
          visual: {
            dimension: '3d',
            caption: 'Точка M₀(4; 3; 2) і площина 2x + y + 2z − 6 = 0.',
            scene: {
              kind: '3d-point-to-plane',
              A: 2,
              B: 1,
              C: 2,
              D: -6,
              point: [4, 3, 2],
              pointLabel: 'M₀',
            },
          },
          options: [
            { id: 'a', text: '$\\delta = +d > 0$' },
            { id: 'b', text: '$\\delta = -d < 0$' },
            { id: 'c', text: '$\\delta = 0$' },
          ],
          correctId: 'a',
          explanation: 'За Означенням 7: по різні сторони від $O$ маємо $\\delta = +d > 0$.',
        },
      ],
    },
    {
      id: 'q-m16-9',
      moduleId: 'mod16',
      type: 'matching',
      prompt: 'Встановіть відповідність між неповним рівнянням площини (Лекція 7) та її геометрією:',
      leftItems: [
        { id: 'l1', text: '$By + Cz + D = 0$' },
        { id: 'l2', text: '$Ax + By + Cz = 0$' },
        { id: 'l3', text: '$z = 0$' },
        { id: 'l4', text: '$F(x, y) = 0$ (Лекція 5)' },
      ],
      rightItems: [
        { id: 'r1', text: 'Проходить через початок координат $O$' },
        { id: 'r2', text: 'Координатна площина $Oxy$' },
        { id: 'r3', text: 'Циліндр із твірною $\\parallel Oz$' },
        { id: 'r4', text: 'Площина, паралельна осі $Ox$' },
      ],
      correctPairs: { l1: 'r4', l2: 'r1', l3: 'r2', l4: 'r3' },
      explanation: 'Зведення властивостей неповних рівнянь площини та циліндричної поверхні.',
      theoryModuleId: 'mod16',
      theoryAnchorId: 'm16-incomplete-intercepts',
      theoryLinkLabel: 'Неповні рівняння площини',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Встановіть відповідність між типом рівняння площини та його формулою:',
          leftItems: [
            { id: 'l1', text: 'Загальне рівняння' },
            { id: 'l2', text: 'У відрізках' },
            { id: 'l3', text: 'Нормальне рівняння' },
            { id: 'l4', text: 'В’язка площин через $M_0$' },
          ],
          rightItems: [
            { id: 'r1', text: '$x\\cos\\alpha + y\\cos\\beta + z\\cos\\gamma - p = 0$' },
            { id: 'r2', text: '$Ax + By + Cz + D = 0$' },
            { id: 'r3', text: '$A(x-x_0) + B(y-y_0) + C(z-z_0) = 0$' },
            { id: 'r4', text: '$\\frac{x}{a} + \\frac{y}{b} + \\frac{z}{c} = 1$' },
          ],
          correctPairs: { l1: 'r2', l2: 'r4', l3: 'r1', l4: 'r3' },
          explanation: 'Чотири основні форми запису площини з Лекції 7.',
        },
        {
          variantId: 'v2',
          prompt: 'Встановіть відповідність між умовою та формулою (Лекції 4 і 7):',
          leftItems: [
            { id: 'l1', text: '$\\pi_1 \\perp \\pi_2$' },
            { id: 'l2', text: '$\\pi_1 \\parallel \\pi_2$' },
            { id: 'l3', text: 'Критерій компланарності (Лекція 4)' },
            { id: 'l4', text: 'Відстань до площини' },
          ],
          rightItems: [
            { id: 'r1', text: '$\\vec{a}\\cdot\\vec{b}\\cdot\\vec{c} = 0$' },
            { id: 'r2', text: '$A_1A_2 + B_1B_2 + C_1C_2 = 0$' },
            { id: 'r3', text: '$d = |\\delta|$' },
            { id: 'r4', text: '$A_1/A_2 = B_1/B_2 = C_1/C_2$' },
          ],
          correctPairs: { l1: 'r2', l2: 'r4', l3: 'r1', l4: 'r3' },
          explanation: 'Базові формули для задач на взаємне розташування площин.',
        },
      ],
    },
    {
      id: 'q-m16-10',
      moduleId: 'mod16',
      type: 'find-error',
      prompt: 'Студент шукав відхилення $\\delta$ точки $M_0(4; 3; 2)$ від площини $2x + y + 2z - 6 = 0$. Знайдіть помилку:',
      problemText: 'Зведення до нормального вигляду (7):',
      solutionSteps: [
        { id: 'st1', stepNum: '1', text: 'Обчислюємо $\\sqrt{A^2 + B^2 + C^2} = \\sqrt{4 + 1 + 4} = 3$.' },
        { id: 'st2', stepNum: '2', text: 'Оскільки $D = -6 < 0$, ділимо все рівняння на $-3$: $-\\frac{2}{3}x - \\frac{1}{3}y - \\frac{2}{3}z + 2 = 0$.' },
        { id: 'st3', stepNum: '3', text: 'Отримуємо $\\delta = -3$ (бо $M_0$ і $O$ начебто по одну сторону).' },
      ],
      errorStepId: 'st2',
      correction: 'Знак перед коренем береться **протилежним** до знака $D$! Оскільки $D = -6 < 0$, ділимо на $+3$: $\\frac{2}{3}x + \\frac{1}{3}y + \\frac{2}{3}z - 2 = 0$, отже $\\delta = +3$.',
      explanation: 'У кроці 2 вибрано знак знаменника, що збігається з $D$, замість протилежного.',
      theoryModuleId: 'mod16',
      theoryAnchorId: 'm16-normalized-deviation',
      theoryLinkLabel: 'Зведення до нормального рівняння',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Студент зводив $2x + 3y - 6z - 12 = 0$ до рівняння у відрізках. Знайдіть помилку:',
          problemText: 'Перехід до форми $\\frac{x}{a}+\\frac{y}{b}+\\frac{z}{c}=1$:',
          solutionSteps: [
            { id: 'st1', stepNum: '1', text: 'Переносимо $-12$ праворуч: $2x + 3y - 6z = 12$.' },
            { id: 'st2', stepNum: '2', text: 'Ділимо на $12$: $\\frac{x}{6} + \\frac{y}{4} + \\frac{z}{2} = 1$.' },
            { id: 'st3', stepNum: '3', text: 'Відповідь: $a = 6, b = 4, c = 2$.' },
          ],
          errorStepId: 'st2',
          correction: 'Перед $6z$ стоїть мінус, тому $\\frac{-6z}{12} = \\frac{z}{-2}$, отже $c = -2$.',
          explanation: 'У кроці 2 загублено знак мінус біля коефіцієнта $C = -6$.',
        },
        {
          variantId: 'v2',
          prompt: 'Студент перевіряв, чи паралельна площина $2y + 3z - 5 = 0$ до осі $Ox$. Де помилка?',
          problemText: 'Аналіз неповного рівняння:',
          solutionSteps: [
            { id: 'st1', stepNum: '1', text: 'У рівнянні відсутня змінна $x$ ($A = 0$).' },
            { id: 'st2', stepNum: '2', text: 'Отже, площина паралельна площині $Oyz$ ($x = \\text{const}$).' },
          ],
          errorStepId: 'st2',
          correction: 'При $A = 0$ площина паралельна осі $Ox$ (а не $Oyz$). Площині $Oyz$ паралельне рівняння $Ax + D = 0$ ($B = C = 0$).',
          explanation: 'Переплутано випадки $A = 0$ і $B = C = 0$ зі слайда 4 лекції.',
        },
      ],
    },
  ],
};
