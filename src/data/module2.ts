import type { CourseModule } from '../types/course';

export const module2: CourseModule = {
  id: 'mod2',
  code: '§3.2',
  shortTitle: 'Площина в просторі',
  title: '2. Площина в просторі',
  subtitle: 'Рівняння за точкою і нормаллю, загальне, через 3 точки, у відрізках, кут між площинами, відстань від точки до площини',
  prerequisites: ['mod0', 'mod1'],
  entryCheck: [
    {
      id: 'ec-m2-1',
      prompt: 'Яка алгебраїчна умова гарантує, що чотири точки $A, B, C, D$ у просторі лежать в одній площині?',
      options: [
        { id: 'a', text: '$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 0$' },
        { id: 'b', text: '$\\overrightarrow{AB}\\,\\overrightarrow{AC}\\,\\overrightarrow{AD} = 0$ (мішаний добуток дорівнює нулю)' },
        { id: 'c', text: '$|\\overrightarrow{AB}| = |\\overrightarrow{AC}| = |\\overrightarrow{AD}|$' },
        { id: 'd', text: '$\\overrightarrow{AB} \\times \\overrightarrow{AC} = \\vec{0}$' },
      ],
      correctId: 'b',
      explanation:
        'Чотири точки належать одній площині тоді й тільки тоді, коли вектори $\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD}$ компланарні, тобто їхній мішаний добуток дорівнює $0$. Саме так у §3.2 виводиться рівняння площини через три точки.',
      recommendedModuleId: 'mod0',
    },
    {
      id: 'ec-m2-2',
      prompt:
        'Згадайте §3.1: для прямої $3x + 4y - 1 = 0$ вектор нормалі $\\vec{n} = (3; 4)$. Чому дорівнює відстань $d$ від точки $M_0(1; 2)$ до цієї прямої?',
      options: [
        { id: 'a', text: '$d = 2$' },
        { id: 'b', text: '$d = 10$' },
        { id: 'c', text: '$d = 2.4$' },
        { id: 'd', text: '$d = 1.4$' },
      ],
      correctId: 'a',
      explanation:
        '$d = \\frac{|3\\cdot 1 + 4\\cdot 2 - 1|}{\\sqrt{3^2 + 4^2}} = \\frac{10}{5} = 2$. Формула відстані від точки до площини $Ax + By + Cz + D = 0$ у просторі є точним 3D-узагальненням цієї формули.',
      recommendedModuleId: 'mod1',
    },
  ],
  theoryBlocks: [
    {
      id: 'm2-normal-general',
      number: '1–2',
      title: 'Рівняння площини через точку і нормаль та загальне рівняння площини',
      paragraphs: [
        '1. *Рівняння площини*, яка проходить через точку $M_0(x_0; y_0; z_0)$ і перпендикулярна до вектора $\\vec{n} = (A; B; C)$ (рис. 1):',
        '2. *Загальне рівняння площини:*',
      ],
      formulas: [
        {
          id: 'm2-f1',
          label: '1. Через точку і нормальний вектор (рис. 1)',
          latex: 'A(x - x_0) + B(y - y_0) + C(z - z_0) = 0.',
        },
        {
          id: 'm2-f2',
          label: '2. Загальне рівняння площини',
          latex: 'Ax + By + Cz + D = 0,',
          note: 'Вектор $\\vec{n} = (A; B; C)$ — нормальний вектор площини (перпендикулярний до неї).',
        },
      ],
      properties: [
        {
          id: 'm2-p-missing-var',
          marker: 'Неповні рівняння:',
          text: '**Якщо в рівнянні площини відсутня змінна** (її коефіцієнт дорівнює $0$), площина **паралельна відповідній осі**: $Ax + By + D = 0 \\implies \\parallel Oz$; $Ax + Cz + D = 0 \\implies \\parallel Oy$; $By + Cz + D = 0 \\implies \\parallel Ox$. Якщо відсутні дві змінні (напр. $z = 5$), площина паралельна координатній площині ($Oxy$). При $D = 0$ площина проходить через початок координат $O(0;0;0)$.',
          highlight: true,
        },
        {
          id: 'm2-p-normal-zero',
          marker: 'Пастка:',
          text: 'Виписуючи нормаль $\\vec{n} = (A; B; C)$ із неповного рівняння (напр. $2x + z - 1 = 0$), на позиції пропущеної змінної обов’язково ставте **$0$**, зберігаючи порядок $(x; y; z)$: $\\vec{n} = (2; 0; 1)$, а не $(2; 1; 0)$!',
        },
      ],
      proof: {
        title: 'Виведення загального рівняння площини через скалярний добуток',
        paragraphs: [
          'Точка $M(x; y; z)$ належить площині, яка проходить через фіксовану точку $M_0(x_0; y_0; z_0)$ перпендикулярно до ненульового вектора $\\vec{n} = (A; B; C)$, тоді і тільки тоді, коли вектор $\\overrightarrow{M_0M} = (x - x_0; y - y_0; z - z_0)$ ортогональний до $\\vec{n}$.',
          'Записуємо умову $\\vec{n} \\cdot \\overrightarrow{M_0M} = 0$ у координатах, розкриваємо дужки й позначаємо сталу частину $D = -Ax_0 - By_0 - Cz_0$ (прямий 3D-аналог рівняння прямої з §3.1):',
        ],
        formulas: [
          {
            id: 'm2-pf-1',
            label: 'Розкриття умови ортогональності в координатах',
            latex:
              '\\vec{n}\\cdot\\overrightarrow{M_0M} = 0 \\iff A(x-x_0) + B(y-y_0) + C(z-z_0) = 0 \\iff Ax + By + Cz + \\underbrace{(-Ax_0 - By_0 - Cz_0)}_{D} = 0.',
          },
        ],
      },
    },
    {
      id: 'm2-3pts-intercepts',
      number: '3–4',
      title: 'Рівняння площини через три точки та у відрізках на осях',
      paragraphs: [
        '3. *Рівняння площини, яка проходить через три точки* $M_1(x_1; y_1; z_1)$, $M_2(x_2; y_2; z_2)$ і $M_3(x_3; y_3; z_3)$ (рис. 2): випливає безпосередньо з умови компланарності трьох векторів $\\overrightarrow{M_1M}$, $\\overrightarrow{M_1M_2}$ та $\\overrightarrow{M_1M_3}$:',
        '4. *Рівняння площини у відрізках на осях*, де $A(a; 0; 0)$, $B(0; b; 0)$ і $C(0; 0; c)$ — точки перетину площини з осями координат (рис. 3):',
      ],
      formulas: [
        {
          id: 'm2-f3',
          label: '3. Рівняння площини через три точки (рис. 2)',
          latex:
            '\\begin{vmatrix} x - x_1 & y - y_1 & z - z_1 \\\\ x_2 - x_1 & y_2 - y_1 & z_2 - z_1 \\\\ x_3 - x_1 & y_3 - y_1 & z_3 - z_1 \\end{vmatrix} = 0.',
        },
        {
          id: 'm2-f4',
          label: '4. Рівняння площини у відрізках на осях (рис. 3)',
          latex: '\\frac{x}{a} + \\frac{y}{b} + \\frac{z}{c} = 1.',
        },
      ],
      properties: [
        {
          id: 'm2-p-intercept-trap',
          marker: 'Пастка:',
          text: 'У рівнянні у відрізках $\\frac{x}{a} + \\frac{y}{b} + \\frac{z}{c} = 1$ справа **завжди $+1$**, а між дробами стоять **знаки «+»** (знаки «−» переносимо у знаменники $a, b, c$). Якщо площина проходить через $O(0;0;0)$ або паралельна котрійсь із осей, форма у відрізках не існує.',
          highlight: true,
        },
        {
          id: 'm2-p-3pts-normal',
          marker: 'Геометрія:',
          text: 'Три точки $M_1, M_2, M_3$ однозначно задають площину лише тоді, коли вони **не лежать на одній прямій**. Векторний добуток $\\vec{n} = \\overrightarrow{M_1M_2} \\times \\overrightarrow{M_1M_3}$ одразу дає нормаль цієї площини.',
        },
      ],
      proof: {
        title: 'Виведення рівнянь через три точки та у відрізках на осях',
        paragraphs: [
          'Точка $M(x; y; z)$ належить площині, що проходить через три точки $M_1, M_2, M_3$ (не на одній прямій), тоді й лише тоді, коли вектори $\\overrightarrow{M_1M}, \\overrightarrow{M_1M_2}, \\overrightarrow{M_1M_3}$ компланарні. За критерієм Модуля 0 їхній мішаний добуток (визначник $3\\times 3$) дорівнює нулю.',
          'Якщо в загальному рівнянні $Ax + By + Cz + D = 0$ жоден коефіцієнт не дорівнює нулю ($A, B, C, D \\neq 0$), переносимо $D$ праворуч і ділимо обидві частини на $-D$, позначаючи $a = -\\frac{D}{A}$, $b = -\\frac{D}{B}$, $c = -\\frac{D}{C}$:',
        ],
        formulas: [
          {
            id: 'm2-pf-2',
            label: 'Перехід від загального рівняння до рівняння у відрізках',
            latex:
              'Ax + By + Cz = -D \\iff \\frac{x}{-D/A} + \\frac{y}{-D/B} + \\frac{z}{-D/C} = 1 \\iff \\frac{x}{a} + \\frac{y}{b} + \\frac{z}{c} = 1.',
          },
        ],
      },
      interactiveLabId: 'm2-plane-normal-intercepts',
      mission: {
        id: 'm2-mission-equal-intercepts',
        title: 'Спіймай симетричну площину з відрізками a = b = c = 3',
        description:
          'У рівнянні $Ax + By + Cz - 12 = 0$ підберіть координати нормалі $A, B, C$ так, щоб площина відтинала на всіх трьох осях однакові відрізки $a = b = c = 3$ (рівносторонній трикутник у 1-му октанті). Простежте обернену залежність $a = \\frac{12}{A}$: збільшення коефіцієнта наближає перетин до початку координат.',
        conditions: {
          aInt: { equals: 3, tolerance: 0.05 },
          bInt: { equals: 3, tolerance: 0.05 },
          cInt: { equals: 3, tolerance: 0.05 },
        },
        successMessage:
          'Чудово! При $A = B = C = 4$ отримуємо $4x + 4y + 4z - 12 = 0 \\iff \\frac{x}{3} + \\frac{y}{3} + \\frac{z}{3} = 1$ — симетрична площина з нормаллю $\\vec{n} = (4; 4; 4)$.',
      },
    },
    {
      id: 'm2-angle-parallel-perp',
      number: '5–7',
      title: 'Кут між двома площинами, ознаки паралельності та перпендикулярності',
      paragraphs: [
        '5. Кут $\\varphi$ між двома площинами, які задані загальними рівняннями $A_1 x + B_1 y + C_1 z + D_1 = 0$ і $A_2 x + B_2 y + C_2 z + D_2 = 0$, вимірюється лінійним кутом $\\varphi$, який дорівнює куту між нормальними векторами $\\vec{n}_1 = (A_1; B_1; C_1)$ і $\\vec{n}_2 = (A_2; B_2; C_2)$ (рис. 4):',
        '6. *Ознака паралельності двох площин:* нормальні вектори колінеарні.',
        '7. *Ознака перпендикулярності двох площин:* скалярний добуток нормалей дорівнює нулю.',
      ],
      formulas: [
        {
          id: 'm2-f5',
          label: '5. Кут між двома площинами (рис. 4)',
          latex:
            '\\cos\\varphi = \\frac{\\left|\\vec{n}_1 \\cdot \\vec{n}_2\\right|}{\\left|\\vec{n}_1\\right| \\cdot \\left|\\vec{n}_2\\right|} = \\frac{|A_1 A_2 + B_1 B_2 + C_1 C_2|}{\\sqrt{A_1^2 + B_1^2 + C_1^2} \\cdot \\sqrt{A_2^2 + B_2^2 + C_2^2}}.',
          note: 'Модуль у чисельнику виділяє саме гострий кут $\\varphi \\in [0^\\circ; 90^\\circ]$ між двома площинами (без модуля формула дає кут між вибраними напрямами нормалей $\\vec{n}_1$ і $\\vec{n}_2$).',
        },
        {
          id: 'm2-f6',
          label: '6. Ознака паралельності двох площин',
          latex: '\\frac{A_1}{A_2} = \\frac{B_1}{B_2} = \\frac{C_1}{C_2}.',
        },
        {
          id: 'm2-f7',
          label: '7. Ознака перпендикулярності двох площин',
          latex: 'A_1 A_2 + B_1 B_2 + C_1 C_2 = 0.',
        },
      ],
      properties: [
        {
          id: 'm2-p-angle-trap',
          marker: 'Пастка:',
          text: 'Не плутайте умови: **перпендикулярність** — це нульовий скалярний добуток ($A_1A_2 + B_1B_2 + C_1C_2 = 0$), а **паралельність** — пропорційність нормалей ($\\vec{n}_1 = \\lambda\\vec{n}_2$). Якщо одна з координат нормалі дорівнює $0$ (напр. $B_2 = 0$), то в паралельної площини відповідна координата теж має дорівнювати $0$ ($B_1 = 0$).',
          highlight: true,
        },
        {
          id: 'm2-p-coincide',
          marker: 'Граничний випадок:',
          text: 'Якщо пропорційні всі чотири коефіцієнти $\\frac{A_1}{A_2} = \\frac{B_1}{B_2} = \\frac{C_1}{C_2} = \\frac{D_1}{D_2}$, то площини не просто паралельні, а **збігаються**.',
        },
      ],
      proof: {
        title: 'Обґрунтування формули кута між площинами через нормальні вектори',
        paragraphs: [
          'Двогранний кут між площинами $\\alpha_1$ і $\\alpha_2$ дорівнює лінійному куту в площині, перпендикулярній до лінії їхнього перетину. Оскільки $\\vec{n}_1 \\perp \\alpha_1$ і $\\vec{n}_2 \\perp \\alpha_2$, обидві нормалі лежать у такій перпендикулярній площині, а кут між прямими, що містять $\\vec{n}_1$ і $\\vec{n}_2$, дорівнює гострому куту $\\varphi$ між площинами.',
          'За означенням скалярного добутку $\\vec{n}_1 \\cdot \\vec{n}_2 = |\\vec{n}_1|\\cdot|\\vec{n}_2|\\cos\\angle(\\vec{n}_1, \\vec{n}_2)$. Взявши модуль чисельника, отримуємо $\\cos\\varphi \\ge 0$ ($\\varphi \\in [0^\\circ; 90^\\circ]$), звідки негайно випливають умови ортогональності та паралельності:',
        ],
        formulas: [
          {
            id: 'm2-pf-3',
            label: 'Частинні випадки формули кута',
            latex:
              '\\varphi = 90^\\circ \\iff \\cos\\varphi = 0 \\iff \\vec{n}_1\\cdot\\vec{n}_2 = 0;\\qquad \\varphi = 0^\\circ \\iff \\cos\\varphi = 1 \\iff \\vec{n}_1 = \\lambda\\vec{n}_2.',
          },
        ],
      },
      interactiveLabId: 'm2-two-planes',
      mission: {
        id: 'm2-mission-perp-planes',
        title: 'Спіймай перпендикулярні площини (φ = 90°)',
        description:
          'Для фіксованої площини $\\alpha_1: x + z = 0$ ($\\vec{n}_1 = (1; 0; 1)$) налаштуйте координати нормалі $\\vec{n}_2 = (A_2; B_2; C_2)$ з $A_2 \\neq 0$ так, щоб площини стали взаємно перпендикулярними ($\\vec{n}_1 \\cdot \\vec{n}_2 = 0$, $\\varphi = 90^\\circ$).',
        conditions: {
          isPerp: { equals: 1, tolerance: 0.01 },
        },
        check: (params) => Math.abs(Number(params.A2)) >= 1,
        successMessage:
          'Точно в ціль! Оскільки $\\vec{n}_1 = (1; 0; 1)$, умова перпендикулярності дає $1\\cdot A_2 + 0\\cdot B_2 + 1\\cdot C_2 = 0 \\iff C_2 = -A_2$ при довільному $B_2$.',
      },
    },
    {
      id: 'm2-distance',
      number: '8',
      title: 'Відстань від точки до площини',
      paragraphs: [
        '8. Відстань $d$ від точки $M_0(x_0, y_0, z_0)$ до площини, заданої загальним рівнянням $Ax + By + Cz + D = 0$:',
      ],
      formulas: [
        {
          id: 'm2-f8',
          label: '8. Відстань від точки до площини',
          latex: 'd = \\frac{|Ax_0 + By_0 + Cz_0 + D|}{\\sqrt{A^2 + B^2 + C^2}}.',
          note: 'Зверніть увагу на повну аналогію з формулою відстані від точки до прямої на площині — додалася лише координата $z$!',
        },
      ],
      properties: [
        {
          id: 'm2-p-dist-trap',
          marker: 'Головна пастка:',
          text: 'Перед підстановкою у формулу відстані **перенесіть усі доданки вліво** ($Ax + By + Cz + D = 0$). А для відстані між паралельними площинами за формулою $d = \\frac{|D_1 - D_2|}{\\sqrt{A^2+B^2+C^2}}$ спершу **зрівняйте коефіцієнти** $(A; B; C)$ в обох рівняннях!',
          highlight: true,
        },
        {
          id: 'm2-p-dist-zero',
          marker: 'Геометрія:',
          text: 'Якщо $d = 0$, то $Ax_0 + By_0 + Cz_0 + D = 0$ — точка $M_0$ лежить безпосередньо на площині.',
        },
      ],
      proof: {
        title: 'Доведення формули відстані через ортогональну проєкцію на нормаль',
        paragraphs: [
          'Виберемо довільну точку $M_1(x_1; y_1; z_1)$ на площині $Ax + By + Cz + D = 0$. Тоді виконується тотожність $Ax_1 + By_1 + Cz_1 + D = 0$, звідки $-(Ax_1 + By_1 + Cz_1) = D$.',
          'Довжина перпендикуляра з $M_0(x_0; y_0; z_0)$ на площину дорівнює модулю проєкції вектора $\\overrightarrow{M_1M_0} = (x_0 - x_1; y_0 - y_1; z_0 - z_1)$ на напрям нормального вектора $\\vec{n} = (A; B; C)$:',
        ],
        formulas: [
          {
            id: 'm2-pf-4',
            label: 'Проєкція вектора M₁M₀ на нормаль n',
            latex:
              'd = \\frac{|\\vec{n}\\cdot\\overrightarrow{M_1M_0}|}{|\\vec{n}|} = \\frac{|A(x_0-x_1) + B(y_0-y_1) + C(z_0-z_1)|}{\\sqrt{A^2+B^2+C^2}} = \\frac{|Ax_0 + By_0 + Cz_0 + D|}{\\sqrt{A^2+B^2+C^2}}.',
          },
        ],
      },
    },
  ],
  cheatSheet: [
    {
      id: 'cs-m2-1',
      given: 'Дано точку $M_0(x_0; y_0; z_0)$ і вектор нормалі $\\vec{n} = (A; B; C)$',
      formulaLatex: 'A(x - x_0) + B(y - y_0) + C(z - z_0) = 0',
      tip: 'Якщо шукана площина паралельна заданій, беремо той самий нормальний вектор $\\vec{n}$.',
      anchorId: 'm2-normal-general',
    },
    {
      id: 'cs-m2-2',
      given: 'Дано три точки $M_1, M_2, M_3$, що не лежать на одній прямій',
      formulaLatex: '\\det(\\overrightarrow{M_1M},\\, \\overrightarrow{M_1M_2},\\, \\overrightarrow{M_1M_3}) = 0',
      tip: 'Розклади визначник $3\\times 3$ за першим рядком $(x-x_1,\\; y-y_1,\\; z-z_1)$.',
      anchorId: 'm2-3pts-intercepts',
    },
    {
      id: 'cs-m2-3',
      given: 'Знайти кут / перевірити $\\parallel$ або $\\perp$ двох площин',
      formulaLatex: '\\cos\\varphi = \\frac{|\\vec{n}_1 \\cdot \\vec{n}_2|}{|\\vec{n}_1|\\cdot|\\vec{n}_2|}',
      tip: 'Випиши нормалі $\\vec{n}_1, \\vec{n}_2$: пропорційні $\\implies \\parallel$; скалярний добуток $= 0 \\implies \\perp$.',
      anchorId: 'm2-angle-parallel-perp',
    },
    {
      id: 'cs-m2-4',
      given: 'Знайти відстань від точки $M_0$ до площини (або між паралельними площинами)',
      formulaLatex: 'd = \\frac{|Ax_0 + By_0 + Cz_0 + D|}{\\sqrt{A^2 + B^2 + C^2}}',
      tip: 'Для відстані між паралельними площинами знайди будь-яку просту точку $M_0$ на 1-й площині і підстав у 2-гу.',
      anchorId: 'm2-distance',
    },
  ],
  examples: [
    {
      id: 'ex-2-1-basic',
      subtopicId: '2.1',
      subtopicTitle: 'Рівняння площини в просторі',
      level: 'basic',
      title: 'Площина через точку з відомим вектором нормалі',
      statement:
        'Скласти загальне рівняння площини, яка проходить через точку $M_0(1; -2; 3)$ перпендикулярно до вектора $\\vec{n} = (2; -1; 4)$.',
      givens: [
        { id: 'g1', symbolLatex: 'x_0', valueLatex: '1', color: 'blue' },
        { id: 'g2', symbolLatex: 'y_0', valueLatex: '-2', color: 'emerald' },
        { id: 'g3', symbolLatex: 'z_0', valueLatex: '3', color: 'teal' },
        { id: 'g4', symbolLatex: '\\vec{n}', valueLatex: '(2;\\, -1;\\, 4)', color: 'amber' },
      ],
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Підставляємо точку і нормаль у рівняння площини',
          prompt: 'Заповніть пропуски у формулі $A(x - x_0) + B(y - y_0) + C(z - z_0) = 0$:',
          interaction: {
            type: 'fill',
            segments: [
              { id: 'b1', kind: 'blank', blankId: 'A', placeholder: 'A', expected: ['2'], color: 'amber', width: 'sm' },
              { id: 'm1', kind: 'math', latex: '(x - ' },
              { id: 'b2', kind: 'blank', blankId: 'x0', placeholder: 'x₀', expected: ['1'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ') - 1(y - (' },
              { id: 'b3', kind: 'blank', blankId: 'y0', placeholder: 'y₀', expected: ['-2'], color: 'emerald', width: 'sm' },
              { id: 'm3', kind: 'math', latex: ')) + ' },
              { id: 'b4', kind: 'blank', blankId: 'C', placeholder: 'C', expected: ['4'], color: 'amber', width: 'sm' },
              { id: 'm4', kind: 'math', latex: '(z - ' },
              { id: 'b5', kind: 'blank', blankId: 'z0', placeholder: 'z₀', expected: ['3'], color: 'teal', width: 'sm' },
              { id: 'm5', kind: 'math', latex: ') = 0' },
            ],
          },
          hint: 'Коефіцієнти перед дужками — це координати нормалі $(2; -1; 4)$, у дужках віднімаємо координати $M_0(1; -2; 3)$.',
          why: 'Кожен вектор $\\overrightarrow{M_0M}$ у площині ортогональний до нормалі $\\vec{n}$, тому їхній скалярний добуток дорівнює $0$.',
          substitutionDisplay: [
            { id: 'd1', kind: 'colored', latex: '2', color: 'amber' },
            { id: 'd2', kind: 'math', latex: '(x - ' },
            { id: 'd3', kind: 'colored', latex: '1', color: 'blue' },
            { id: 'd4', kind: 'math', latex: ') - (y + ' },
            { id: 'd5', kind: 'colored', latex: '2', color: 'emerald' },
            { id: 'd6', kind: 'math', latex: ') + ' },
            { id: 'd7', kind: 'colored', latex: '4', color: 'amber' },
            { id: 'd8', kind: 'math', latex: '(z - ' },
            { id: 'd9', kind: 'colored', latex: '3', color: 'teal' },
            { id: 'd10', kind: 'math', latex: ') = 0' },
          ],
          resultFormula: '2(x - 1) - (y + 2) + 4(z - 3) = 0',
          visualStep: 1,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Зводимо до загального вигляду і знаходимо D',
          prompt: 'Після розкриття дужок $2x - 2 - y - 2 + 4z - 12 = 0$ отримуємо $2x - y + 4z + D = 0$. Чому дорівнює $D$?',
          interaction: {
            type: 'numeric',
            label: '$D =$',
            expected: -16,
            placeholder: 'Напр. -16',
          },
          hint: 'Додайте вільні числа: $-2 - 2 - 12$.',
          why: 'Перевіряємо, підставивши $M_0(1;-2;3)$: $2(1) - (-2) + 4(3) - 16 = 2 + 2 + 12 - 16 = 0$.',
          resultFormula: '2x - y + 4z - 16 = 0',
          visualStep: 1,
        },
      ],
      finalAnswer: '$2x - y + 4z - 16 = 0$.',
      visual: {
        dimension: '3d',
        caption: 'Площина 2x − y + 4z − 16 = 0 проходить через M₀(1; −2; 3) з нормаллю n = (2; −1; 4).',
        scene: { kind: '3d-plane-normal', A: 2, B: -1, C: 4, D: -16, point: [1, -2, 3], pointLabel: 'M₀(1;−2;3)' },
      },
    },
    {
      id: 'ex-2-1-practical',
      subtopicId: '2.1',
      subtopicTitle: 'Рівняння площини в просторі',
      level: 'practical',
      title: 'Площина через три точки та перехід до рівняння у відрізках',
      statement:
        'Скласти рівняння площини, яка проходить через три точки $M_1(2; 0; 1)$, $M_2(0; 3; 1)$ і $M_3(2; 3; 0)$, та записати його у відрізках на осях.',
      givens: [
        { id: 'g1', symbolLatex: 'M_1', valueLatex: '(2;\\, 0;\\, 1)', color: 'blue' },
        { id: 'g2', symbolLatex: 'M_2', valueLatex: '(0;\\, 3;\\, 1)', color: 'emerald' },
        { id: 'g3', symbolLatex: 'M_3', valueLatex: '(2;\\, 3;\\, 0)', color: 'amber' },
      ],
      step0Plan: {
        prompt:
          'Дано три точки $M_1, M_2, M_3$, що не лежать на одній прямій. Яка послідовність кроків приведе до загального рівняння площини та рівняння у відрізках?',
        options: [
          {
            id: 'a',
            text: 'Знайти вектори $\\overrightarrow{M_1M_2}$ та $\\overrightarrow{M_1M_3}$, розкрити визначник $\\det(\\overrightarrow{M_1M},\\overrightarrow{M_1M_2},\\overrightarrow{M_1M_3}) = 0$ до вигляду $Ax + By + Cz + D = 0$, а потім перенести $D$ управо й поділити на $-D$',
          },
          {
            id: 'b',
            text: 'Підставити ненульові координати точок $M_1, M_2, M_3$ безпосередньо в знаменники $\\frac{x}{a} + \\frac{y}{b} + \\frac{z}{c} = 1$',
          },
          {
            id: 'c',
            text: 'Додати координати точок $M_1, M_2, M_3$, щоб отримати вектор нормалі $\\vec{n}$, і підставити в $Ax + By + Cz = 0$',
          },
        ],
        correctId: 'a',
        hint: 'Жодна з точок $M_1, M_2, M_3$ не лежить на координатній осі, тому почати слід із формули площини через три точки (визначника $3\\times 3$).',
        explanation:
          'Визначник умови компланарності дає загальне рівняння площини, з якого перенесенням вільного члена й діленням на $-D$ одразу отримуємо форму у відрізках.',
      },
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Знаходимо вектори $\\overrightarrow{M_1M_2}$ та $\\overrightarrow{M_1M_3}$ для 2-го і 3-го рядків визначника',
          prompt: 'Заповніть координати векторів у визначнику $\\begin{vmatrix} x - 2 & y & z - 1 \\\\ x_2 - x_1 & y_2 - y_1 & z_2 - z_1 \\\\ x_3 - x_1 & y_3 - y_1 & z_3 - z_1 \\end{vmatrix} = 0$:',
          predictVisual: {
            prompt:
              'Погляньте на три точки $M_1(2; 0; 1)$, $M_2(0; 3; 1)$ і $M_3(2; 3; 0)$ на 3D-сцені. Перш ніж з’явиться сама площина, передбачте її положення відносно координатних осей:',
            options: [
              { id: 'a', text: 'Площина горизонтальна (паралельна $Oxy$), оскільки $M_1$ і $M_2$ мають однакову висоту $z = 1$' },
              { id: 'b', text: 'Площина проходить через початок координат $O(0; 0; 0)$' },
              { id: 'c', text: 'Площина нахилена до всіх трьох осей і відтинає додатні відрізки $a > 0, b > 0, c > 0$ у першому октанті' },
              { id: 'd', text: 'Площина вертикальна (паралельна осі $Oz$)' },
            ],
            correctId: 'c',
            explanation:
              'Точка $M_3$ має $z = 0 \\neq 1$, тому площина не горизонтальна. Усі три точки розташовані на координатних гранях першого октанта так, що площина перетинає всі три додатні півосі.',
          },
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: '\\overrightarrow{M_1M_2} = (' },
              { id: 'b1', kind: 'blank', blankId: 'v1x', placeholder: '?', expected: ['-2'], color: 'emerald', width: 'sm' },
              { id: 'm2', kind: 'math', latex: '; 3; 0),\\quad \\overrightarrow{M_1M_3} = (0; 3; ' },
              { id: 'b2', kind: 'blank', blankId: 'v2z', placeholder: '?', expected: ['-1'], color: 'amber', width: 'sm' },
              { id: 'm3', kind: 'math', latex: ')' },
            ],
          },
          hint: 'Віднімаємо $M_1(2; 0; 1)$: $0 - 2 = -2$ та $0 - 1 = -1$.',
          why: 'Другий і третій рядки визначника — це два неколінеарні вектори, що лежать у площині.',
          resultFormula: '\\begin{vmatrix} x - 2 & y & z - 1 \\\\ -2 & 3 & 0 \\\\ 0 & 3 & -1 \\end{vmatrix} = 0',
          visualStep: 1,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Розкриваємо визначник за першим рядком',
          prompt: 'Оберіть правильне загальне рівняння після розкриття визначника:',
          interaction: {
            type: 'choice',
            options: [
              { id: 'a', text: '$3x + 2y + 6z - 12 = 0$' },
              { id: 'b', text: '$3x - 2y + 6z - 12 = 0$' },
              { id: 'c', text: '$2x + 3y + 6z - 12 = 0$' },
            ],
            correctId: 'a',
          },
          hint: '$(x-2)(-3 - 0) - y(2 - 0) + (z-1)(-6 - 0) = 0 \\implies -3x + 6 - 2y - 6z + 6 = 0$. Поділіть на $-1$!',
          why: 'Перевіряємо всі 3 точки у рівнянні $3x + 2y + 6z - 12 = 0$: $M_1(2,0,1): 6+0+6-12=0$; $M_2(0,3,1): 0+6+6-12=0$; $M_3(2,3,0): 6+6+0-12=0$.',
          resultFormula: '3x + 2y + 6z - 12 = 0',
          visualStep: 1,
        },
        {
          id: 's3',
          microGoal: 'Крок 3: Записуємо рівняння у відрізках на осях',
          prompt: 'Перенесіть $12$ управо та поділіть на $12$: $\\frac{x}{a} + \\frac{y}{b} + \\frac{z}{c} = 1$. Вкажіть $a, b, c$:',
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: 'x /' },
              { id: 'b1', kind: 'blank', blankId: 'a', placeholder: 'a', expected: ['4'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: '+ y /' },
              { id: 'b2', kind: 'blank', blankId: 'b', placeholder: 'b', expected: ['6'], color: 'emerald', width: 'sm' },
              { id: 'm3', kind: 'math', latex: '+ z /' },
              { id: 'b3', kind: 'blank', blankId: 'c', placeholder: 'c', expected: ['2'], color: 'amber', width: 'sm' },
              { id: 'm4', kind: 'math', latex: '= 1' },
            ],
          },
          hint: '$\\frac{3x}{12} = \\frac{x}{4}$, $\\frac{2y}{12} = \\frac{y}{6}$, $\\frac{6z}{12} = \\frac{z}{2}$.',
          why: 'Відрізки на осях миттєво показують точки перетину площини з осями $Ox, Oy, Oz$ для побудови ескізу в 1-му октанті.',
          resultFormula: '\\frac{x}{4} + \\frac{y}{6} + \\frac{z}{2} = 1',
          visualStep: 2,
        },
      ],
      finalAnswer: 'Загальне: $3x + 2y + 6z - 12 = 0$; у відрізках: $\\frac{x}{4} + \\frac{y}{6} + \\frac{z}{2} = 1$.',
      visual: {
        dimension: '3d',
        caption: 'Площина через M₁, M₂, M₃ та її трикутник відрізків A(4;0;0), B(0;6;0), C(0;0;2).',
        scene: {
          kind: '3d-plane-normal',
          A: 3,
          B: 2,
          C: 6,
          D: -12,
          threePoints: [
            { pos: [2, 0, 1], label: 'M₁' },
            { pos: [0, 3, 1], label: 'M₂' },
            { pos: [2, 3, 0], label: 'M₃' },
          ],
          showIntercepts: true,
        },
      },
    },
    {
      id: 'ex-2-2-basic',
      subtopicId: '2.2',
      subtopicTitle: 'Кут між площинами, паралельність і перпендикулярність',
      level: 'basic',
      title: 'Знаходження кута між двома площинами',
      statement: 'Знайти кут $\\varphi$ між площинами $x + y - 2 = 0$ та $y + z - 3 = 0$.',
      givens: [
        { id: 'g1', symbolLatex: '\\vec{n}_1', valueLatex: '(1;\\, 1;\\, 0)', color: 'blue' },
        { id: 'g2', symbolLatex: '\\vec{n}_2', valueLatex: '(0;\\, 1;\\, 1)', color: 'emerald' },
      ],
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Обчислюємо скалярний добуток і довжини нормалей',
          prompt: 'Обчисліть $\\cos\\varphi = \\frac{\\vec{n}_1 \\cdot \\vec{n}_2}{|\\vec{n}_1|\\cdot|\\vec{n}_2|}$:',
          interaction: {
            type: 'numeric',
            label: '$\\cos\\varphi =$',
            expected: 0.5,
            placeholder: 'Напр. 0.5 або 1/2',
          },
          hint: 'Чисельник: $1\\cdot 0 + 1\\cdot 1 + 0\\cdot 1 = 1$. Знаменник: $\\sqrt{1^2+1^2+0^2}\\cdot\\sqrt{0^2+1^2+1^2} = \\sqrt{2}\\cdot\\sqrt{2} = 2$.',
          why: 'Якщо змінна відсутня в рівнянні площини (як $z$ у першій і $x$ у другій), її коефіцієнт у нормалі дорівнює $0$!',
          substitutionDisplay: [
            { id: 'd1', kind: 'math', latex: '\\cos\\varphi = (' },
            { id: 'd2', kind: 'colored', latex: '1\\cdot 0 + 1\\cdot 1 + 0\\cdot 1', color: 'blue' },
            { id: 'd3', kind: 'math', latex: ') \\div (\\sqrt{2}\\cdot\\sqrt{2}) = \\frac{1}{2}' },
          ],
          resultFormula: '\\cos\\varphi = \\frac{1}{2}',
          visualStep: 1,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Визначаємо кут $\\varphi$ у градусах',
          prompt: 'Якому гострому куту відповідає $\\cos\\varphi = \\frac{1}{2}$?',
          interaction: {
            type: 'numeric',
            label: '$\\varphi =$',
            expected: 60,
            suffix: '°',
            placeholder: 'Градуси',
          },
          hint: 'Пригадайте табличне значення косинуса для $30^\\circ, 45^\\circ, 60^\\circ$.',
          why: '$\\cos 60^\\circ = \\frac{1}{2}$, отже двогранний кут між площинами дорівнює $60^\\circ = \\frac{\\pi}{3}$.',
          resultFormula: '\\varphi = 60^\\circ = \\frac{\\pi}{3}',
          visualStep: 2,
        },
      ],
      finalAnswer: '$\\varphi = 60^\\circ = \\frac{\\pi}{3}$.',
      visual: {
        dimension: '3d',
        caption: 'Дві площини x + y − 2 = 0 та y + z − 3 = 0 та їхні нормалі n₁, n₂ утворюють кут 60°.',
        scene: { kind: '3d-two-planes', p1: [1, 1, 0, -2], p2: [0, 1, 1, -3], showNormals: true },
      },
    },
    {
      id: 'ex-2-2-practical',
      subtopicId: '2.2',
      subtopicTitle: 'Кут між площинами, паралельність і перпендикулярність',
      level: 'practical',
      title: 'Знаходження параметра за умовою перпендикулярності площин',
      statement:
        'При якому значенні параметра $m$ площини $3x - 2y + mz - 5 = 0$ і $2x + my + z + 1 = 0$ будуть взаємно перпендикулярними?',
      givens: [
        { id: 'g1', symbolLatex: '\\vec{n}_1', valueLatex: '(3;\\, -2;\\, m)', color: 'blue' },
        { id: 'g2', symbolLatex: '\\vec{n}_2', valueLatex: '(2;\\, m;\\, 1)', color: 'emerald' },
      ],
      step0Plan: {
        prompt:
          'Який план дозволяє знайти значення параметра $m$, при якому площини $3x - 2y + mz - 5 = 0$ і $2x + my + z + 1 = 0$ перпендикулярні?',
        options: [
          {
            id: 'a',
            text: 'Прирівняти відношення коефіцієнтів $\\frac{3}{2} = \\frac{-2}{m} = \\frac{m}{1}$',
          },
          {
            id: 'b',
            text: 'Виписати нормалі $\\vec{n}_1 = (3; -2; m)$, $\\vec{n}_2 = (2; m; 1)$ і розв’язати рівняння $\\vec{n}_1 \\cdot \\vec{n}_2 = 0$',
          },
          {
            id: 'c',
            text: 'Прирівняти вільні члени $-5$ і $1$ після домноження на $m$',
          },
        ],
        correctId: 'b',
        hint: 'Пропорційність координат нормалей задає паралельність, а для перпендикулярності обнуляється їхній скалярний добуток.',
        explanation:
          'Дві площини перпендикулярні тоді й тільки тоді, коли $A_1A_2 + B_1B_2 + C_1C_2 = 0$. Вільні члени $-5$ та $1$ на кут між площинами не впливають.',
      },
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Записуємо умову перпендикулярності двох площин',
          prompt: 'Підставте координати нормалей у рівність $A_1A_2 + B_1B_2 + C_1C_2 = 0$:',
          predictVisual: {
            prompt:
              'На 3D-сцені показана перша площина. Перш ніж з’являться друга площина та нормалі $\\vec{n}_1, \\vec{n}_2$, передбачте геометричне розташування векторів $\\vec{n}_1$ і $\\vec{n}_2$ при шуканому значенні $m$:',
            options: [
              { id: 'a', text: 'Вектори $\\vec{n}_1$ і $\\vec{n}_2$ будуть співнапрямленими (кут $0^\\circ$)' },
              { id: 'b', text: 'Вектори $\\vec{n}_1$ і $\\vec{n}_2$ будуть протилежно напрямленими (кут $180^\\circ$)' },
              { id: 'c', text: 'Вектори $\\vec{n}_1$ і $\\vec{n}_2$ утворять прямий кут $90^\\circ$, а лінія перетину площин буде перпендикулярна до обох нормалей' },
              { id: 'd', text: 'Обидві нормалі лежатимуть усередині першої площини' },
            ],
            correctId: 'c',
            explanation:
              'Взаємна перпендикулярність площин еквівалентна прямому куту $90^\\circ$ між їхніми нормалями $\\vec{n}_1$ і $\\vec{n}_2$, тобто $\\vec{n}_1\\cdot\\vec{n}_2 = 0$.',
          },
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: '3\\cdot ' },
              { id: 'b1', kind: 'blank', blankId: 'a2', placeholder: 'A₂', expected: ['2'], color: 'emerald', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ' + (' },
              { id: 'b2', kind: 'blank', blankId: 'b1', placeholder: 'B₁', expected: ['-2'], color: 'blue', width: 'sm' },
              { id: 'm3', kind: 'math', latex: ')\\cdot m + m\\cdot ' },
              { id: 'b3', kind: 'blank', blankId: 'c2', placeholder: 'C₂', expected: ['1'], color: 'emerald', width: 'sm' },
              { id: 'm4', kind: 'math', latex: ' = 0' },
            ],
          },
          hint: 'Попарно перемножте відповідні координати векторів $\\vec{n}_1=(3; -2; m)$ і $\\vec{n}_2=(2; m; 1)$.',
          why: 'Площини перпендикулярні тоді й тільки тоді, коли перпендикулярні їхні нормалі, тобто $\\vec{n}_1 \\cdot \\vec{n}_2 = 0$.',
          resultFormula: '6 - 2m + m = 0 \\implies 6 - m = 0',
          visualStep: 1,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Знаходимо значення параметра m',
          prompt: 'Розв’яжіть рівняння $6 - m = 0$:',
          interaction: {
            type: 'numeric',
            label: '$m =$',
            expected: 6,
            placeholder: 'Число',
          },
          hint: 'Перенесіть $-m$ у праву частину.',
          why: 'Перевірка: $\\vec{n}_1=(3;-2;6)$, $\\vec{n}_2=(2;6;1)$, скалярний добуток $3\\cdot 2 + (-2)\\cdot 6 + 6\\cdot 1 = 6 - 12 + 6 = 0$.',
          resultFormula: 'm = 6',
          visualStep: 2,
        },
      ],
      finalAnswer: 'При $m = 6$ площини взаємно перпендикулярні.',
      visual: {
        dimension: '3d',
        caption: 'При m = 6 площини 3x − 2y + 6z − 5 = 0 і 2x + 6y + z + 1 = 0 перетинаються під прямим кутом.',
        scene: { kind: '3d-two-planes', p1: [3, -2, 6, -5], p2: [2, 6, 1, 1], showNormals: true },
      },
    },
    {
      id: 'ex-2-3-basic',
      subtopicId: '2.3',
      subtopicTitle: 'Відстань від точки до площини',
      level: 'basic',
      title: 'Відстань від точки до площини за загальним рівнянням',
      statement: 'Знайти відстань від точки $M_0(3; -2; 5)$ до площини $2x - 2y + z - 6 = 0$.',
      givens: [
        { id: 'g1', symbolLatex: 'M_0', valueLatex: '(3;\\, -2;\\, 5)', color: 'blue' },
        { id: 'g2', symbolLatex: '\\vec{n}', valueLatex: '(2;\\, -2;\\, 1)', color: 'amber' },
        { id: 'g3', symbolLatex: 'D', valueLatex: '-6', color: 'violet' },
      ],
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Знаходимо довжину нормального вектора $|\\vec{n}|$',
          prompt: 'Обчисліть знаменник $\\sqrt{A^2 + B^2 + C^2} = \\sqrt{2^2 + (-2)^2 + 1^2}$:',
          interaction: {
            type: 'numeric',
            label: '$|\\vec{n}| =$',
            expected: 3,
            placeholder: 'Число',
          },
          hint: '$\\sqrt{4 + 4 + 1} = \\sqrt{9}$.',
          why: 'Піфагорова четвірка $(2; 2; 1; 3)$ часто трапляється в задачах аналітичної геометрії і дає точний цілий корінь.',
          resultFormula: '|\\vec{n}| = \\sqrt{4 + 4 + 1} = 3',
          visualStep: 0,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Обчислюємо відстань d',
          prompt: 'Підставте $M_0(3; -2; 5)$ у чисельник і поділіть на $3$: $d = \\frac{|2\\cdot 3 - 2\\cdot(-2) + 1\\cdot 5 - 6|}{3}$:',
          interaction: {
            type: 'numeric',
            label: '$d =$',
            expected: 3,
            placeholder: 'Число',
          },
          hint: 'Чисельник: $|6 + 4 + 5 - 6| = 9$. Поділіть на $3$.',
          why: 'Усі кроки — це пряма підстановка координат точки в ліву частину загального рівняння під знак модуля.',
          substitutionDisplay: [
            { id: 'd1', kind: 'math', latex: 'd = |2\\cdot' },
            { id: 'd2', kind: 'colored', latex: '3', color: 'blue' },
            { id: 'd3', kind: 'math', latex: '- 2\\cdot(' },
            { id: 'd4', kind: 'colored', latex: '-2', color: 'blue' },
            { id: 'd5', kind: 'math', latex: ') + 1\\cdot' },
            { id: 'd6', kind: 'colored', latex: '5', color: 'blue' },
            { id: 'd7', kind: 'math', latex: '' },
            { id: 'd8', kind: 'colored', latex: '- 6', color: 'violet' },
            { id: 'd9', kind: 'math', latex: '| \\div 3 = 9 \\div 3 = 3' },
          ],
          resultFormula: 'd = \\frac{9}{3} = 3',
          visualStep: 1,
        },
      ],
      finalAnswer: '$d = 3$.',
      visual: {
        dimension: '3d',
        caption: 'Перпендикуляр від точки M₀(3; −2; 5) до площини 2x − 2y + z − 6 = 0 має довжину d = 3.',
        scene: { kind: '3d-point-to-plane', A: 2, B: -2, C: 1, D: -6, point: [3, -2, 5], pointLabel: 'M₀(3;−2;5)' },
      },
    },
    {
      id: 'ex-2-3-practical',
      subtopicId: '2.3',
      subtopicTitle: 'Відстань від точки до площини',
      level: 'practical',
      title: 'Відстань між двома паралельними площинами',
      statement: 'Знайти відстань між паралельними площинами $2x + 3y - 6z + 4 = 0$ та $4x + 6y - 12z - 20 = 0$.',
      givens: [
        { id: 'g1', symbolLatex: '\\alpha_1', valueLatex: '2x + 3y - 6z + 4 = 0', color: 'blue' },
        { id: 'g2', symbolLatex: '\\alpha_2', valueLatex: '4x + 6y - 12z - 20 = 0', color: 'emerald' },
      ],
      step0Plan: {
        prompt:
          'Як безпомилково знайти відстань між паралельними площинами $2x + 3y - 6z + 4 = 0$ та $4x + 6y - 12z - 20 = 0$?',
        options: [
          {
            id: 'a',
            text: 'Одразу відняти вільні члени $|4 - (-20)| = 24$ і поділити на $\\sqrt{2^2 + 3^2 + (-6)^2} = 7$',
          },
          {
            id: 'b',
            text: 'Поділити друге рівняння на $2$ для зрівняння нормалей, обрати просту точку $M_0$ на $\\alpha_1$ (напр. при $y=z=0$) і знайти відстань від $M_0$ до $\\alpha_2$',
          },
          {
            id: 'c',
            text: 'Знайти лінію перетину площин і обчислити відстань від неї до початку координат',
          },
        ],
        correctId: 'b',
        hint: 'Не віднімайте вільні члени $D_1$ і $D_2$, поки коефіцієнти при $x, y, z$ в обох рівняннях не стануть однаковими!',
        explanation:
          'Після ділення другого рівняння на $2$ обидві площини мають однакову нормаль $(2; 3; -6)$. Далі достатньо знайти відстань від будь-якої точки першої площини до другої (або обчислити $\\frac{|D_1 - D_2|}{|\\vec{n}|}$).',
      },
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Перевіряємо паралельність та зрівнюємо коефіцієнти при x, y, z',
          prompt: 'Поділіть друге рівняння на $2$, щоб отримати однакову нормаль $(2; 3; -6)$. Яким стане вільний член $D_2$?',
          interaction: {
            type: 'numeric',
            label: '$D_2 =$',
            expected: -10,
            placeholder: 'Число',
          },
          hint: '$-20 : 2 = -10$. Отримаємо $2x + 3y - 6z - 10 = 0$.',
          why: 'Оскільки $\\frac{2}{4} = \\frac{3}{6} = \\frac{-6}{-12} = \\frac{1}{2}$, площини дійсно паралельні.',
          resultFormula: '\\alpha_2:\\; 2x + 3y - 6z - 10 = 0',
          visualStep: 1,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Обираємо зручну точку на першій площині',
          prompt: 'Покладемо $y = 0, z = 0$ у першій площині $2x + 3y - 6z + 4 = 0$. Знайдіть $x_0$:',
          interaction: {
            type: 'numeric',
            label: '$x_0 =$',
            expected: -2,
            placeholder: 'Число',
          },
          hint: '$2x_0 + 4 = 0 \\implies x_0 = -2$, отже точка $M_0(-2; 0; 0) \\in \\alpha_1$.',
          why: 'Відстань між паралельними площинами однакова в усіх точках, тому можна обрати точку з двома нулями!',
          resultFormula: 'M_0(-2;\\, 0;\\, 0) \\in \\alpha_1',
          visualStep: 1,
        },
        {
          id: 's3',
          microGoal: 'Крок 3: Знаходимо відстань від $M_0(-2; 0; 0)$ до $\\alpha_2$',
          prompt: 'Обчисліть $d = \\frac{|2(-2) + 3(0) - 6(0) - 10|}{\\sqrt{2^2 + 3^2 + (-6)^2}}$:',
          predictVisual: {
            prompt:
              'На 3D-сцені зображені обидві паралельні площини. Перш ніж з’явиться відрізок відстані $d$, передбачте його напрям і геометричну властивість:',
            options: [
              { id: 'a', text: 'Відрізок $d$ спрямований уздовж спільної нормалі $\\vec{n} = (2; 3; -6)$, перпендикулярний до обох площин і має однакову довжину для будь-якої точки $M_0 \\in \\alpha_1$' },
              { id: 'b', text: 'Відрізок $d$ завжди лежить строго паралельно осі $Ox$' },
              { id: 'c', text: 'Довжина відрізка $d$ залежить від того, яку точку $M_0$ ми обрали на площині $\\alpha_1$' },
              { id: 'd', text: 'Відрізок $d$ лежить усередині площини $\\alpha_1$' },
            ],
            correctId: 'a',
            explanation:
              'Відстань між паралельними площинами вимірюється вздовж спільного перпендикуляра (паралельно нормалі $\\vec{n}$) і є сталою в усіх точках.',
          },
          interaction: {
            type: 'numeric',
            label: '$d =$',
            expected: 2,
            placeholder: 'Число',
          },
          hint: 'Чисельник: $|-4 - 10| = 14$. Знаменник: $\\sqrt{4 + 9 + 36} = \\sqrt{49} = 7$.',
          why: 'Зверніть увагу на швидку формулу для паралельних площин з однаковою нормаллю: $d = \\frac{|D_1 - D_2|}{\\sqrt{A^2+B^2+C^2}} = \\frac{|4 - (-10)|}{7} = 2$.',
          resultFormula: 'd = \\frac{14}{7} = 2',
          visualStep: 2,
        },
      ],
      finalAnswer: '$d = 2$.',
      visual: {
        dimension: '3d',
        caption: 'Паралельні площини 2x + 3y − 6z + 4 = 0 і 2x + 3y − 6z − 10 = 0 на відстані d = 2.',
        scene: {
          kind: '3d-two-planes',
          p1: [2, 3, -6, 4],
          p2: [2, 3, -6, -10],
          parallelDistance: { from: [-2, 0, 0], to: [-10 / 7, 6 / 7, -12 / 7] },
        },
      },
    },
  ],
  quiz: [
    {
      id: 'q2-1',
      moduleId: 'mod2',
      type: 'choice',
      prompt: 'Яка з наведених площин паралельна до осі $Oz$?',
      options: [
        { id: 'a', text: '$2x - 3y + 5 = 0$' },
        { id: 'b', text: '$2x + 3z - 5 = 0$' },
        { id: 'c', text: '$3y - z + 1 = 0$' },
        { id: 'd', text: '$x + y + z = 0$' },
      ],
      correctId: 'a',
      explanation: 'Якщо площина паралельна осі $Oz$, то її нормаль перпендикулярна до $Oz$, отже $C = 0$ — змінна $z$ відсутня в рівнянні.',
      theoryModuleId: 'mod2',
      theoryAnchorId: 'm2-normal-general',
      theoryLinkLabel: 'Загальне рівняння площини',
      variants: [
        {
          variantId: 'q2-1-v1',
          prompt: 'Яка з наведених площин паралельна до осі $Ox$?',
          options: [
            { id: 'a', text: '$3x - 2z + 4 = 0$' },
            { id: 'b', text: '$3y - 2z + 4 = 0$' },
            { id: 'c', text: '$3x - 2y + 4 = 0$' },
            { id: 'd', text: '$x + y - z = 0$' },
          ],
          correctId: 'b',
          explanation: 'Паралельність осі $Ox$ означає $A = 0$ — змінна $x$ відсутня в рівнянні площини ($3y - 2z + 4 = 0$).',
        },
        {
          variantId: 'q2-1-v2',
          prompt: 'Яка з наведених площин паралельна до координатної площини $Oxy$?',
          options: [
            { id: 'a', text: '$x - 5 = 0$' },
            { id: 'b', text: '$x + y - 5 = 0$' },
            { id: 'c', text: '$z - 5 = 0$' },
            { id: 'd', text: '$y + z = 0$' },
          ],
          correctId: 'c',
          explanation: 'Площина паралельна $Oxy$ має нормаль уздовж $Oz$ ($A = 0, B = 0$), тобто її рівняння має вигляд $z = \\text{const}$ ($z - 5 = 0$).',
        },
      ],
    },
    {
      id: 'q2-2',
      moduleId: 'mod2',
      type: 'numeric',
      prompt: 'При якому значенні $k$ площини $2x - 4y + 6z - 1 = 0$ та $x - 2y + kz + 5 = 0$ паралельні?',
      inputLabel: '$k =$',
      expected: 3,
      placeholder: 'Число',
      explanation: 'За умовою паралельності $\\frac{2}{1} = \\frac{-4}{-2} = \\frac{6}{k} \\implies 2 = \\frac{6}{k} \\implies k = 3$.',
      theoryModuleId: 'mod2',
      theoryAnchorId: 'm2-angle-parallel-perp',
      theoryLinkLabel: 'Ознака паралельності площин',
      variants: [
        {
          variantId: 'q2-2-v1',
          prompt: 'При якому значенні $k$ площини $3x + 6y - 9z + 2 = 0$ та $x + 2y + kz - 4 = 0$ паралельні?',
          expected: -3,
          placeholder: 'Число',
          explanation: 'За умовою паралельності $\\frac{3}{1} = \\frac{6}{2} = \\frac{-9}{k} \\implies 3 = \\frac{-9}{k} \\implies k = -3$.',
        },
        {
          variantId: 'q2-2-v2',
          prompt: 'При якому значенні $k$ площини $2x - 3y + kz - 1 = 0$ та $6x - 9y + 12z + 7 = 0$ паралельні?',
          expected: 4,
          placeholder: 'Число',
          explanation: 'За умовою паралельності $\\frac{2}{6} = \\frac{-3}{-9} = \\frac{k}{12} \\implies \\frac{1}{3} = \\frac{k}{12} \\implies k = 4$.',
        },
      ],
    },
    {
      id: 'q2-3',
      moduleId: 'mod2',
      type: 'numeric',
      prompt: 'Знайдіть відстань $d$ від точки $M_0(1; -1; 2)$ до площини $2x - y + 2z + 4 = 0$.',
      inputLabel: '$d =$',
      expected: 3.67,
      tolerance: 0.05,
      placeholder: 'Напр. 11/3 або 3.67',
      formatHint: 'Можна ввести звичайним дробом 11/3 або 3.67',
      checkpoint: {
        label: 'Довжина нормального вектора $|\\vec{n}| = \\sqrt{A^2 + B^2 + C^2}$ (знаменник формули)',
        placeholder: 'Напр. 3',
        expected: ['3'],
        numericExpected: 3,
        methodErrorHint:
          'Для площини $2x - y + 2z + 4 = 0$ нормаль $\\vec{n} = (2; -1; 2)$, отже $|\\vec{n}| = \\sqrt{2^2 + (-1)^2 + 2^2} = \\sqrt{9} = 3$.',
      },
      explanation: '$d = \\frac{|2(1) - (-1) + 2(2) + 4|}{\\sqrt{2^2 + (-1)^2 + 2^2}} = \\frac{|2 + 1 + 4 + 4|}{3} = \\frac{11}{3} \\approx 3.67$.',
      theoryModuleId: 'mod2',
      theoryAnchorId: 'm2-distance',
      theoryLinkLabel: 'Відстань від точки до площини',
      variants: [
        {
          variantId: 'q2-3-v1',
          prompt: 'Знайдіть відстань $d$ від точки $M_0(2; -1; 1)$ до площини $2x - 2y + z - 1 = 0$.',
          expected: 2,
          placeholder: 'Введіть число',
          formatHint: 'Ціле число',
          checkpoint: {
            label: 'Довжина нормального вектора $|\\vec{n}| = \\sqrt{A^2 + B^2 + C^2}$',
            placeholder: 'Напр. 3',
            expected: ['3'],
            numericExpected: 3,
            methodErrorHint:
              'Нормаль $\\vec{n} = (2; -2; 1)$ має довжину $|\\vec{n}| = \\sqrt{4 + 4 + 1} = 3$.',
          },
          explanation: '$d = \\frac{|2(2) - 2(-1) + 1(1) - 1|}{\\sqrt{2^2 + (-2)^2 + 1^2}} = \\frac{|4 + 2 + 1 - 1|}{3} = \\frac{6}{3} = 2$.',
        },
        {
          variantId: 'q2-3-v2',
          prompt: 'Знайдіть відстань $d$ від точки $M_0(1; 2; -2)$ до площини $2x + 3y - 6z + 1 = 0$.',
          expected: 3,
          placeholder: 'Введіть число',
          formatHint: 'Ціле число',
          checkpoint: {
            label: 'Довжина нормального вектора $|\\vec{n}| = \\sqrt{A^2 + B^2 + C^2}$',
            placeholder: 'Напр. 7',
            expected: ['7'],
            numericExpected: 7,
            methodErrorHint:
              'Нормаль $\\vec{n} = (2; 3; -6)$ має довжину $|\\vec{n}| = \\sqrt{4 + 9 + 36} = \\sqrt{49} = 7$.',
          },
          explanation: '$d = \\frac{|2(1) + 3(2) - 6(-2) + 1|}{\\sqrt{2^2 + 3^2 + (-6)^2}} = \\frac{|2 + 6 + 12 + 1|}{7} = \\frac{21}{7} = 3$.',
        },
      ],
    },
    {
      id: 'q2-4',
      moduleId: 'mod2',
      type: 'choice',
      prompt: 'Який кут $\\varphi$ утворюють площини $x - y + 4 = 0$ та $x + y - 2z + 1 = 0$?',
      options: [
        { id: 'a', text: '$0^\\circ$' },
        { id: 'b', text: '$45^\\circ$' },
        { id: 'c', text: '$60^\\circ$' },
        { id: 'd', text: '$90^\\circ$' },
      ],
      correctId: 'd',
      explanation: 'Перевіримо скалярний добуток нормалей $\\vec{n}_1=(1;-1;0)$ і $\\vec{n}_2=(1;1;-2)$: $1\\cdot 1 + (-1)\\cdot 1 + 0\\cdot(-2) = 0 \\implies \\varphi = 90^\\circ$.',
      theoryModuleId: 'mod2',
      theoryAnchorId: 'm2-angle-parallel-perp',
      theoryLinkLabel: 'Ознака перпендикулярності площин',
      variants: [
        {
          variantId: 'q2-4-v1',
          prompt: 'Який гострий кут $\\varphi$ утворюють площини $x + z - 5 = 0$ та $y + z + 2 = 0$?',
          options: [
            { id: 'a', text: '$30^\\circ$' },
            { id: 'b', text: '$45^\\circ$' },
            { id: 'c', text: '$60^\\circ$' },
            { id: 'd', text: '$90^\\circ$' },
          ],
          correctId: 'c',
          explanation: 'Нормалі $\\vec{n}_1=(1;0;1)$ і $\\vec{n}_2=(0;1;1)$ дають $\\cos\\varphi = \\frac{|0+0+1|}{\\sqrt{2}\\cdot\\sqrt{2}} = \\frac{1}{2} \\implies \\varphi = 60^\\circ$.',
        },
        {
          variantId: 'q2-4-v2',
          prompt: 'Який гострий кут $\\varphi$ утворюють площини $x + y + 2 = 0$ та $x - 3 = 0$?',
          options: [
            { id: 'a', text: '$30^\\circ$' },
            { id: 'b', text: '$45^\\circ$' },
            { id: 'c', text: '$60^\\circ$' },
            { id: 'd', text: '$90^\\circ$' },
          ],
          correctId: 'b',
          explanation: 'Нормалі $\\vec{n}_1=(1;1;0)$ і $\\vec{n}_2=(1;0;0)$ дають $\\cos\\varphi = \\frac{|1|}{\\sqrt{2}\\cdot 1} = \\frac{\\sqrt{2}}{2} \\implies \\varphi = 45^\\circ$.',
        },
      ],
    },
    {
      id: 'q2-5',
      moduleId: 'mod2',
      type: 'numeric',
      prompt: 'Площина задана рівнянням $2x + 3y + 6z = 12$. Знайдіть суму $a + b + c$ відрізків, які вона відтинає на осях координат.',
      inputLabel: '$a + b + c =$',
      expected: 12,
      placeholder: 'Введіть число',
      explanation: 'Ділимо на $12$: $\\frac{x}{6} + \\frac{y}{4} + \\frac{z}{2} = 1$, звідки $a = 6, b = 4, c = 2$, сума $6 + 4 + 2 = 12$.',
      theoryModuleId: 'mod2',
      theoryAnchorId: 'm2-3pts-intercepts',
      theoryLinkLabel: 'Рівняння площини у відрізках',
      variants: [
        {
          variantId: 'q2-5-v1',
          prompt: 'Площина задана рівнянням $3x + 4y + 2z = 24$. Знайдіть суму $a + b + c$ відрізків, які вона відтинає на осях координат.',
          expected: 26,
          placeholder: 'Введіть число',
          explanation: 'Ділимо на $24$: $\\frac{x}{8} + \\frac{y}{6} + \\frac{z}{12} = 1$, звідки $a = 8, b = 6, c = 12$, сума $8 + 6 + 12 = 26$.',
        },
        {
          variantId: 'q2-5-v2',
          prompt: 'Площина задана рівнянням $5x - 3y + 15z = 15$. Знайдіть суму $a + b + c$ відрізків, які вона відтинає на осях координат (з урахуванням знаків!).',
          expected: -1,
          placeholder: 'Введіть число',
          explanation: 'Ділимо на $15$: $\\frac{x}{3} + \\frac{y}{-5} + \\frac{z}{1} = 1$, отже $a = 3, b = -5, c = 1$, сума $3 + (-5) + 1 = -1$.',
        },
      ],
    },
    {
      id: 'q2-6',
      moduleId: 'mod2',
      type: 'matching',
      prompt: 'Встановіть відповідність між геометричним фактом та алгебраїчною умовою для площин:',
      leftItems: [
        { id: 'l1', text: 'Площини паралельні' },
        { id: 'l2', text: 'Площини перпендикулярні' },
        { id: 'l3', text: 'Площина проходить через початок координат' },
        { id: 'l4', text: 'Площина проходить через 3 точки' },
      ],
      rightItems: [
        { id: 'r1', text: '$D = 0$' },
        { id: 'r2', text: '$A_1A_2 + B_1B_2 + C_1C_2 = 0$' },
        { id: 'r3', text: '$\\det(\\overrightarrow{M_1M},\\overrightarrow{M_1M_2},\\overrightarrow{M_1M_3}) = 0$' },
        { id: 'r4', text: '$\\frac{A_1}{A_2} = \\frac{B_1}{B_2} = \\frac{C_1}{C_2}$' },
      ],
      correctPairs: { l1: 'r4', l2: 'r2', l3: 'r1', l4: 'r3' },
      explanation: 'Усі умови взаємного розміщення площин у просторі визначаються їхніми нормальними векторами $\\vec{n}_1$ і $\\vec{n}_2$, а проходження через $O(0;0;0)$ означає $D=0$.',
      theoryModuleId: 'mod2',
      theoryAnchorId: 'm2-angle-parallel-perp',
      theoryLinkLabel: 'Властивості площин у просторі',
    },
    {
      id: 'q2-7',
      moduleId: 'mod2',
      type: 'find-error',
      prompt: 'Знайдіть помилковий крок у розв’язанні студента:',
      problemText: 'Знайти кут між площинами $2x + z - 1 = 0$ і $x + y - 3 = 0$.',
      solutionSteps: [
        { id: 'st1', stepNum: 'Крок 1', text: 'Виписуємо нормальний вектор першої площини: $\\vec{n}_1 = (2; 1; 0)$.' },
        { id: 'st2', stepNum: 'Крок 2', text: 'Виписуємо нормальний вектор другої площини: $\\vec{n}_2 = (1; 1; 0)$.' },
        { id: 'st3', stepNum: 'Крок 3', text: 'Обчислюємо $\\cos\\varphi = \\frac{\\vec{n}_1 \\cdot \\vec{n}_2}{|\\vec{n}_1||\\vec{n}_2|}$.' },
      ],
      errorStepId: 'st1',
      correction:
        'У рівнянні $2x + z - 1 = 0$ відсутня змінна $y$, а коефіцієнт біля $z$ дорівнює $1$! Правильна нормаль: $\\vec{n}_1 = (2; 0; 1)$, а не $(2; 1; 0)$.',
      explanation: 'Коли в рівнянні площини пропущена змінна, на її позиції в координатах нормалі ставимо нуль, зберігаючи порядок $(x; y; z)$.',
      theoryModuleId: 'mod2',
      theoryAnchorId: 'm2-angle-parallel-perp',
      theoryLinkLabel: 'Кут між площинами',
      variants: [
        {
          variantId: 'q2-7-v1',
          prompt: 'Знайдіть помилковий крок у розв’язанні студента:',
          problemText: 'Знайти відстань від точки $M_0(2; 1; -1)$ до площини $2x - 2y + z = 7$.',
          solutionSteps: [
            { id: 'st1', stepNum: 'Крок 1', text: 'Знаходимо довжину нормалі: $|\\vec{n}| = \\sqrt{2^2 + (-2)^2 + 1^2} = 3$.' },
            { id: 'st2', stepNum: 'Крок 2', text: 'Виписуємо вільний член із правої частини рівняння: $D = 7$.' },
            { id: 'st3', stepNum: 'Крок 3', text: 'Підставляємо $M_0(2; 1; -1)$: $d = \\frac{|2\\cdot 2 - 2\\cdot 1 + 1\\cdot(-1) + 7|}{3} = \\frac{8}{3}$.' },
          ],
          errorStepId: 'st2',
          correction:
            'Перед підстановкою треба перенести $7$ у ліву частину: $2x - 2y + z - 7 = 0$, отже $D = -7$, а не $+7$! Правильна відстань: $d = \\frac{|4 - 2 - 1 - 7|}{3} = \\frac{6}{3} = 2$.',
          explanation: 'У формулі відстані вільний член $D$ завжди береться із загального рівняння $Ax + By + Cz + D = 0$ з нулем у правій частині.',
        },
        {
          variantId: 'q2-7-v2',
          prompt: 'Знайдіть помилковий крок у розв’язанні студента:',
          problemText: 'Знайти відстань між паралельними площинами $x + 2y - 2z + 3 = 0$ та $2x + 4y - 4z - 12 = 0$.',
          solutionSteps: [
            { id: 'st1', stepNum: 'Крок 1', text: 'Перевіряємо паралельність: $\\frac{1}{2} = \\frac{2}{4} = \\frac{-2}{-4}$, отже площини паралельні.' },
            { id: 'st2', stepNum: 'Крок 2', text: 'Знаходимо довжину нормалі першої площини: $|\\vec{n}_1| = \\sqrt{1^2 + 2^2 + (-2)^2} = 3$.' },
            { id: 'st3', stepNum: 'Крок 3', text: 'Застосовуємо формулу різниці вільних членів: $d = \\frac{|3 - (-12)|}{3} = \\frac{15}{3} = 5$.' },
          ],
          errorStepId: 'st3',
          correction:
            'Коефіцієнти при $x, y, z$ у рівняннях не зрівняні! Спершу ділимо друге рівняння на $2$: $x + 2y - 2z - 6 = 0$ ($D_2 = -6$). Правильна відстань: $d = \\frac{|3 - (-6)|}{3} = \\frac{9}{3} = 3$.',
          explanation: 'Формула $d = \\frac{|D_1 - D_2|}{\\sqrt{A^2+B^2+C^2}}$ справедлива тільки тоді, коли нормалі $(A; B; C)$ в обох рівняннях однакові.',
        },
      ],
    },
    {
      id: 'q2-8',
      moduleId: 'mod2',
      type: 'choice',
      prompt: 'Без обчислень, за рисунком у 3D-просторі визначте рівняння площини у відрізках:',
      visual: {
        dimension: '3d',
        caption: 'Огляньте перетини площини з осями Ox, Oy, Oz.',
        scene: { kind: '3d-plane-normal', A: 3, B: 4, C: 2, D: -12, showIntercepts: true },
      },
      options: [
        { id: 'a', text: '$\\frac{x}{4} + \\frac{y}{3} + \\frac{z}{6} = 1$' },
        { id: 'b', text: '$\\frac{x}{3} + \\frac{y}{4} + \\frac{z}{2} = 1$' },
        { id: 'c', text: '$\\frac{x}{6} + \\frac{y}{4} + \\frac{z}{3} = 1$' },
        { id: 'd', text: '$4x + 3y + 6z = 1$' },
      ],
      correctId: 'a',
      explanation: 'Площина перетинає осі у точках $A(4;0;0)$, $B(0;3;0)$, $C(0;0;6)$, тому її рівняння у відрізках: $\\frac{x}{4} + \\frac{y}{3} + \\frac{z}{6} = 1$.',
      theoryModuleId: 'mod2',
      theoryAnchorId: 'm2-3pts-intercepts',
      theoryLinkLabel: 'Рівняння площини у відрізках',
      variants: [
        {
          variantId: 'q2-8-v1',
          prompt: 'Без обчислень, за рисунком у 3D-просторі визначте рівняння площини у відрізках:',
          visual: {
            dimension: '3d',
            caption: 'Огляньте точки перетину площини з осями Ox, Oy, Oz.',
            scene: { kind: '3d-plane-normal', A: 2, B: 3, C: 6, D: -12, showIntercepts: true },
          },
          options: [
            { id: 'a', text: '$\\frac{x}{2} + \\frac{y}{3} + \\frac{z}{6} = 1$' },
            { id: 'b', text: '$\\frac{x}{6} + \\frac{y}{4} + \\frac{z}{2} = 1$' },
            { id: 'c', text: '$\\frac{x}{4} + \\frac{y}{6} + \\frac{z}{2} = 1$' },
            { id: 'd', text: '$6x + 4y + 2z = 1$' },
          ],
          correctId: 'b',
          explanation: 'Перетини з осями дорівнюють $A(6;0;0)$, $B(0;4;0)$, $C(0;0;2)$, звідки $\\frac{x}{6} + \\frac{y}{4} + \\frac{z}{2} = 1$.',
        },
        {
          variantId: 'q2-8-v2',
          prompt: 'Без обчислень, за рисунком у 3D-просторі визначте рівняння площини у відрізках (зверніть увагу на знак $b$!):',
          visual: {
            dimension: '3d',
            caption: 'Огляньте координати перетинів площини з осями Ox, Oy, Oz.',
            scene: { kind: '3d-plane-normal', A: 4, B: -3, C: 2, D: -12, showIntercepts: true },
          },
          options: [
            { id: 'a', text: '$\\frac{x}{3} + \\frac{y}{4} + \\frac{z}{6} = 1$' },
            { id: 'b', text: '$\\frac{x}{-3} + \\frac{y}{4} + \\frac{z}{6} = 1$' },
            { id: 'c', text: '$\\frac{x}{3} + \\frac{y}{-4} + \\frac{z}{6} = 1$' },
            { id: 'd', text: '$\\frac{x}{4} + \\frac{y}{-3} + \\frac{z}{2} = 1$' },
          ],
          correctId: 'c',
          explanation: 'Точки перетину з осями — $A(3;0;0)$, $B(0;-4;0)$, $C(0;0;6)$, тому рівняння у відрізках: $\\frac{x}{3} + \\frac{y}{-4} + \\frac{z}{6} = 1$.',
        },
      ],
    },
    {
      id: 'q2-9',
      moduleId: 'mod2',
      type: 'choice',
      prompt:
        'Без обчислень, лише за 3D-зображенням площини (проходить через $M_0(0; 0; 2)$ з нормаллю $\\vec{n} \\parallel Oz$), визначте її рівняння:',
      visual: {
        dimension: '3d',
        caption: 'Оцініть орієнтацію площини та напрям її нормалі n.',
        scene: { kind: '3d-plane-normal', A: 0, B: 0, C: 1, D: -2, point: [0, 0, 2], pointLabel: 'M₀(0;0;2)' },
      },
      options: [
        { id: 'a', text: '$x - 2 = 0$' },
        { id: 'b', text: '$y - 2 = 0$' },
        { id: 'c', text: '$z - 2 = 0$' },
        { id: 'd', text: '$x + y + z - 2 = 0$' },
      ],
      correctId: 'c',
      explanation:
        'Площина горизонтальна (паралельна $Oxy$), її нормаль $\\vec{n} = (0; 0; 1) \\parallel Oz$, і всі її точки мають $z = 2$, тобто $z - 2 = 0$.',
      theoryModuleId: 'mod2',
      theoryAnchorId: 'm2-normal-general',
      theoryLinkLabel: 'Неповні рівняння площини',
      variants: [
        {
          variantId: 'q2-9-v1',
          prompt:
            'Без обчислень, лише за 3D-зображенням площини (проходить через $M_0(3; 0; 0)$ з нормаллю $\\vec{n} \\parallel Ox$), визначте її рівняння:',
          visual: {
            dimension: '3d',
            caption: 'Оцініть орієнтацію площини та напрям її нормалі n.',
            scene: { kind: '3d-plane-normal', A: 1, B: 0, C: 0, D: -3, point: [3, 0, 0], pointLabel: 'M₀(3;0;0)' },
          },
          options: [
            { id: 'a', text: '$x - 3 = 0$' },
            { id: 'b', text: '$y - 3 = 0$' },
            { id: 'c', text: '$z - 3 = 0$' },
            { id: 'd', text: '$x + 3 = 0$' },
          ],
          correctId: 'a',
          explanation:
            'Нормаль $\\vec{n} = (1; 0; 0) \\parallel Ox$, отже площина паралельна $Oyz$ і має вигляд $x = 3 \\iff x - 3 = 0$.',
        },
        {
          variantId: 'q2-9-v2',
          prompt:
            'Без обчислень, лише за 3D-зображенням площини (проходить через $M_0(0; 2; 0)$ з нормаллю $\\vec{n} \\parallel Oy$), визначте її рівняння:',
          visual: {
            dimension: '3d',
            caption: 'Оцініть орієнтацію площини та напрям її нормалі n.',
            scene: { kind: '3d-plane-normal', A: 0, B: 1, C: 0, D: -2, point: [0, 2, 0], pointLabel: 'M₀(0;2;0)' },
          },
          options: [
            { id: 'a', text: '$x - 2 = 0$' },
            { id: 'b', text: '$z - 2 = 0$' },
            { id: 'c', text: '$y + 2 = 0$' },
            { id: 'd', text: '$y - 2 = 0$' },
          ],
          correctId: 'd',
          explanation:
            'Нормаль $\\vec{n} = (0; 1; 0) \\parallel Oy$, тому площина паралельна $Oxz$ і проходить на рівні $y = 2 \\iff y - 2 = 0$.',
        },
      ],
    },
    {
      id: 'q2-10',
      moduleId: 'mod2',
      type: 'numeric',
      prompt:
        'Площина $\\alpha$ проходить через три точки $A(2; 0; 0)$, $B(0; 2; 0)$, $C(0; 0; 4)$ (зв’язок із Модулем 0: нормаль $\\vec{n} \\parallel \\overrightarrow{AB} \\times \\overrightarrow{AC}$). Знайдіть відстань $d$ від точки $D(3; 2; 0)$ до площини $\\alpha$.',
      inputLabel: '$d =$',
      expected: 2,
      placeholder: 'Введіть число',
      checkpoint: {
        label: 'Вектор нормалі $\\vec{n}$ до площини $ABC$ (наприклад, $\\overrightarrow{AB} \\times \\overrightarrow{AC}$ або колінеарний вектор)',
        placeholder: 'Напр. (2; 2; 1)',
        expected: ['(2; 2; 1)'],
        allowCollinear: true,
        methodErrorHint:
          'За відрізками $a=2, b=2, c=4$ маємо $\\frac{x}{2}+\\frac{y}{2}+\\frac{z}{4}=1 \\iff 2x+2y+z-4=0$, або через $\\overrightarrow{AB}=(-2;2;0)$ і $\\overrightarrow{AC}=(-2;0;4)$: $\\overrightarrow{AB}\\times\\overrightarrow{AC}=(8;8;4) \\parallel (2;2;1)$.',
      },
      explanation:
        'Рівняння площини $ABC$: $\\frac{x}{2}+\\frac{y}{2}+\\frac{z}{4}=1 \\iff 2x + 2y + z - 4 = 0$, нормаль $\\vec{n}=(2;2;1)$, $|\\vec{n}|=3$. Відстань від $D(3;2;0)$: $d = \\frac{|2(3)+2(2)+0-4|}{3} = \\frac{6}{3} = 2$ (що також дорівнює висоті піраміди $ABCD$ з Модуля 0!).',
      theoryModuleId: 'mod2',
      theoryAnchorId: 'm2-distance',
      theoryLinkLabel: 'Площина через 3 точки та відстань',
      variants: [
        {
          variantId: 'q2-10-v1',
          prompt:
            'Площина $\\alpha$ проходить через три точки $A(2; 0; 0)$, $B(0; 4; 0)$, $C(0; 0; 2)$ (зв’язок із Модулем 0: $\\vec{n} \\parallel \\overrightarrow{AB} \\times \\overrightarrow{AC}$). Знайдіть відстань $d$ від точки $D(3; 1; 3)$ до площини $\\alpha$.',
          expected: 3,
          placeholder: 'Введіть число',
          checkpoint: {
            label: 'Вектор нормалі $\\vec{n}$ до площини $ABC$ (допускається колінеарний вектор)',
            placeholder: 'Напр. (2; 1; 2)',
            expected: ['(2; 1; 2)'],
            allowCollinear: true,
            methodErrorHint:
              'Із $\\frac{x}{2}+\\frac{y}{4}+\\frac{z}{2}=1 \\iff 2x+y+2z-4=0$ (або $\\overrightarrow{AB}\\times\\overrightarrow{AC}=(8;4;8)$) дістаємо нормаль $\\vec{n}=(2;1;2)$.',
          },
          explanation:
            'Площина: $2x + y + 2z - 4 = 0$, $|\\vec{n}| = \\sqrt{4+1+4} = 3$. Відстань від $D(3;1;3)$: $d = \\frac{|2(3) + 1(1) + 2(3) - 4|}{3} = \\frac{9}{3} = 3$.',
        },
        {
          variantId: 'q2-10-v2',
          prompt:
            'Площина $\\alpha$ проходить через три точки $A(6; 0; 0)$, $B(0; 3; 0)$, $C(0; 0; 3)$ (зв’язок із Модулем 0: $\\vec{n} \\parallel \\overrightarrow{AB} \\times \\overrightarrow{AC}$). Знайдіть відстань $d$ від точки $D(4; 3; 4)$ до площини $\\alpha$.',
          expected: 4,
          placeholder: 'Введіть число',
          checkpoint: {
            label: 'Вектор нормалі $\\vec{n}$ до площини $ABC$ (допускається колінеарний вектор)',
            placeholder: 'Напр. (1; 2; 2)',
            expected: ['(1; 2; 2)'],
            allowCollinear: true,
            methodErrorHint:
              'Із $\\frac{x}{6}+\\frac{y}{3}+\\frac{z}{3}=1 \\iff x+2y+2z-6=0$ (або $\\overrightarrow{AB}\\times\\overrightarrow{AC}=(9;18;18)$) отримуємо $\\vec{n}=(1;2;2)$.',
          },
          explanation:
            'Площина: $x + 2y + 2z - 6 = 0$, $|\\vec{n}| = \\sqrt{1+4+4} = 3$. Відстань від $D(4;3;4)$: $d = \\frac{|4 + 2(3) + 2(4) - 6|}{3} = \\frac{12}{3} = 4$.',
        },
      ],
    },
    {
      id: 'q2-11',
      moduleId: 'mod2',
      type: 'numeric',
      prompt:
        'Площина $\\alpha$ паралельна осі $Oz$ і перетинає координатну площину $Oxy$ по прямій $3x + 4y - 10 = 0$ (зв’язок із §3.1). Знайдіть відстань $d$ від точки $M_0(4; 2; 7)$ до площини $\\alpha$.',
      inputLabel: '$d =$',
      expected: 2,
      placeholder: 'Введіть число',
      checkpoint: {
        label: 'Нормальний вектор $\\vec{n} = (A; B; C)$ площини $\\alpha$ у 3D-просторі (допускається колінеарний)',
        placeholder: 'Напр. (3; 4; 0)',
        expected: ['(3; 4; 0)'],
        allowCollinear: true,
        methodErrorHint:
          'Оскільки площина паралельна осі $Oz$, коефіцієнт $C = 0$, а слід на $Oxy$ дає рівняння $3x + 4y - 10 = 0$, отже $\\vec{n} = (3; 4; 0)$.',
      },
      explanation:
        'Рівняння площини в просторі: $3x + 4y + 0\\cdot z - 10 = 0$, тому координата $z_0 = 7$ не впливає на відстань: $d = \\frac{|3\\cdot 4 + 4\\cdot 2 - 10|}{\\sqrt{3^2 + 4^2 + 0^2}} = \\frac{10}{5} = 2$.',
      theoryModuleId: 'mod2',
      theoryAnchorId: 'm2-distance',
      theoryLinkLabel: 'Неповні рівняння та відстань',
      variants: [
        {
          variantId: 'q2-11-v1',
          prompt:
            'Площина $\\alpha$ паралельна осі $Oz$ і перетинає координатну площину $Oxy$ по прямій $6x - 8y + 10 = 0$ (зв’язок із §3.1). Знайдіть відстань $d$ від точки $M_0(5; 0; -9)$ до площини $\\alpha$.',
          expected: 4,
          placeholder: 'Введіть число',
          checkpoint: {
            label: 'Нормальний вектор $\\vec{n} = (A; B; C)$ площини $\\alpha$ у 3D-просторі (допускається колінеарний)',
            placeholder: 'Напр. (6; -8; 0)',
            expected: ['(6; -8; 0)'],
            allowCollinear: true,
            methodErrorHint:
              'Паралельність до $Oz$ означає $C = 0$, отже $\\vec{n} = (6; -8; 0)$ (або колінеарний $(3; -4; 0)$).',
          },
          explanation:
            'Рівняння площини: $6x - 8y + 10 = 0$, $|\\vec{n}| = \\sqrt{36 + 64} = 10$. Відстань: $d = \\frac{|6\\cdot 5 - 8\\cdot 0 + 10|}{10} = \\frac{40}{10} = 4$.',
        },
        {
          variantId: 'q2-11-v2',
          prompt:
            'Площина $\\alpha$ паралельна осі $Oy$ і перетинає координатну площину $Oxz$ по прямій $5x + 12z - 13 = 0$ (аналогія з §3.1). Знайдіть відстань $d$ від точки $M_0(3; 100; 2)$ до площини $\\alpha$.',
          expected: 2,
          placeholder: 'Введіть число',
          checkpoint: {
            label: 'Нормальний вектор $\\vec{n} = (A; B; C)$ площини $\\alpha$ у 3D-просторі (допускається колінеарний)',
            placeholder: 'Напр. (5; 0; 12)',
            expected: ['(5; 0; 12)'],
            allowCollinear: true,
            methodErrorHint:
              'Площина паралельна осі $Oy$, тому змінна $y$ відсутня ($B = 0$), і нормаль дорівнює $\\vec{n} = (5; 0; 12)$.',
          },
          explanation:
            'Рівняння площини: $5x + 0\\cdot y + 12z - 13 = 0$, координата $y_0 = 100$ не входить у формулу: $d = \\frac{|5\\cdot 3 + 12\\cdot 2 - 13|}{\\sqrt{5^2 + 12^2}} = \\frac{26}{13} = 2$.',
        },
      ],
    },
  ],
};
