import type { CourseModule } from '../types/course';

export const module1: CourseModule = {
  id: 'mod1',
  code: '§3.1',
  shortTitle: 'Пряма на площині',
  title: '1. Пряма на площині',
  subtitle: 'Усі види рівнянь прямої, кут між прямими, паралельність і перпендикулярність, відстань від точки до прямої',
  intro:
    'Аналітична геометрія – це розділ математики, в якому властивості геометричних об’єктів (точок, ліній, поверхонь, фігур, тіл тощо) вивчаються засобами алгебри на основі методу координат. Основоположником аналітичної геометрії вважають Р. Декарта.',
  prerequisites: ['mod0'],
  entryCheck: [
    {
      id: 'ec-m1-1',
      prompt: 'Дано точки $A(2; -1)$ і $B(5; 3)$. Які координати має вектор $\\overrightarrow{AB}$?',
      options: [
        { id: 'a', text: '$\\overrightarrow{AB} = (3; 4)$' },
        { id: 'b', text: '$\\overrightarrow{AB} = (-3; -4)$' },
        { id: 'c', text: '$\\overrightarrow{AB} = (7; 2)$' },
        { id: 'd', text: '$\\overrightarrow{AB} = (3; 2)$' },
      ],
      correctId: 'a',
      explanation:
        'Від координат кінця $B$ віднімаємо координати початку $A$: $(5 - 2;\\; 3 - (-1)) = (3; 4)$. Саме так у §3.1 будують напрямний вектор прямої через дві точки.',
      recommendedModuleId: 'mod0',
    },
    {
      id: 'ec-m1-2',
      prompt: 'Яка з пар векторів на площині є перпендикулярною ($\\vec{u} \\cdot \\vec{v} = 0$)?',
      options: [
        { id: 'a', text: '$\\vec{u} = (3; -2)$ і $\\vec{v} = (2; 3)$' },
        { id: 'b', text: '$\\vec{u} = (3; -2)$ і $\\vec{v} = (3; 2)$' },
        { id: 'c', text: '$\\vec{u} = (3; -2)$ і $\\vec{v} = (-6; 4)$' },
        { id: 'd', text: '$\\vec{u} = (3; -2)$ і $\\vec{v} = (2; -3)$' },
      ],
      correctId: 'a',
      explanation:
        'Скалярний добуток $(3; -2) \\cdot (2; 3) = 3 \\cdot 2 + (-2) \\cdot 3 = 0$, отже вектори перпендикулярні. Ця умова лежить в основі рівняння прямої через точку і нормаль.',
      recommendedModuleId: 'mod0',
    },
  ],
  theoryBlocks: [
    {
      id: 'm1-normal-general',
      number: '1–2',
      title: 'Рівняння прямої через точку і нормаль та загальне рівняння прямої',
      paragraphs: [
        '1. *Рівняння прямої*, яка проходить через точку $M_0(x_0; y_0)$ і перпендикулярна до вектора $\\vec{n} = (A; B)$ (рис. 1), задає пряму як множину всіх точок $M(x; y)$, для яких $\\overrightarrow{M_0M} \\perp \\vec{n}$.',
        '2. *Загальне рівняння прямої* $Ax + By + C = 0$ ($A^2 + B^2 \\neq 0$) — це універсальний запис будь-якої прямої на площині, включно з вертикальними та горизонтальними.',
      ],
      formulas: [
        {
          id: 'm1-f1',
          label: '1. Через точку і нормальний вектор (рис. 1)',
          latex: 'A(x - x_0) + B(y - y_0) = 0.',
          note: 'Геометричний зміст: скалярний добуток вектора нормалі $\\vec{n} = (A; B)$ та вектора $\\overrightarrow{M_0M} = (x - x_0; y - y_0)$ дорівнює нулю.',
        },
        {
          id: 'm1-f2',
          label: '2. Загальне рівняння прямої',
          latex: 'Ax + By + C = 0,\\qquad \\vec{n} = (A; B).',
          note: 'Коефіцієнти перед $x$ і $y$ завжди задають вектор нормалі, а вільний член дорівнює $C = -Ax_0 - By_0$.',
        },
      ],
      properties: [
        {
          id: 'm1-p-normal-trap',
          marker: 'Пастка:',
          text: 'У $Ax + By + C = 0$ вектор $\\vec{n} = (A; B)$ — **перпендикулярний** до прямої, а не напрямний! Вектор уздовж прямої отримується перестановкою координат зі зміною одного знака: $\\vec{s} = (-B; A)$ або $(B; -A)$.',
          highlight: true,
        },
        {
          id: 'm1-p-special-cases',
          marker: 'Геометрія:',
          text: 'Частинні випадки: при $C = 0$ пряма проходить через початок координат $O(0; 0)$; при $A = 0$ ($By + C = 0$) — горизонтальна ($\\parallel Ox$); при $B = 0$ ($Ax + C = 0$) — вертикальна ($\\parallel Oy$).',
        },
      ],
      proof: {
        title: 'Виведення загального рівняння через скалярний добуток',
        paragraphs: [
          'Нехай пряма $l$ проходить через фіксовану точку $M_0(x_0; y_0)$ і має ненульовий нормальний вектор $\\vec{n} = (A; B) \\perp l$. Точка $M(x; y)$ належить прямій $l$ тоді і тільки тоді, коли вектор $\\overrightarrow{M_0M} = (x - x_0; y - y_0)$ перпендикулярний до $\\vec{n}$.',
          'Записуємо умову ортогональності в координатах, розкриваємо дужки й позначаємо сталу частину через $C = -Ax_0 - By_0$:',
          'Навпаки, якщо задано будь-яке лінійне рівняння $Ax + By + C = 0$ з $A^2 + B^2 \\neq 0$, то воно має принаймні один розв’язок $(x_0; y_0)$ (якщо $B \\neq 0$, можна взяти $x_0 = 0, y_0 = -C/B$; якщо $A \\neq 0$, то $y_0 = 0, x_0 = -C/A$). Тоді $C = -Ax_0 - By_0$, і рівняння згортається назад у $A(x - x_0) + B(y - y_0) = 0$, отже задає пряму з нормаллю $\\vec{n} = (A; B)$.',
        ],
        formulas: [
          {
            id: 'm1-pf-1',
            label: 'Розкриття скалярного добутку',
            latex: '\\vec{n} \\cdot \\overrightarrow{M_0M} = 0 \\iff A(x - x_0) + B(y - y_0) = 0 \\iff Ax + By + \\underbrace{(-Ax_0 - By_0)}_{C} = 0.',
          },
        ],
      },
    },
    {
      id: 'm1-slope',
      number: '3–4',
      title: 'Рівняння прямої з кутовим коефіцієнтом',
      paragraphs: [
        '3. *Рівняння прямої з кутовим коефіцієнтом* $y = kx + b$ виражає $y$ явно через $x$: кутовий коефіцієнт $k = \\operatorname{tg}\\varphi$ задає нахил до додатної осі $Ox$, а число $b$ — ординату точки перетину прямої з віссю $Oy$.',
        '4. *Рівняння прямої через точку $M_0(x_0; y_0)$ із заданим $k$* (рис. 2) дозволяє миттєво побудувати пряму, якщо відома одна точка і нахил (або умова паралельності/перпендикулярності до іншої прямої).',
      ],
      formulas: [
        {
          id: 'm1-f3',
          label: '3. Рівняння з кутовим коефіцієнтом',
          latex: 'y = kx + b,\\quad k = \\operatorname{tg}\\varphi.',
          note: 'Якщо $k > 0$, пряма зростає (кут $\\varphi$ гострий); якщо $k < 0$, спадає ($\\varphi$ тупий); при $k = 0$ пряма горизонтальна.',
        },
        {
          id: 'm1-f4',
          label: '4. Через точку з кутовим коефіцієнтом k (рис. 2)',
          latex: 'y - y_0 = k(x - x_0).',
        },
      ],
      properties: [
        {
          id: 'm1-p-slope-trap',
          marker: 'Пастка:',
          text: '**Вертикальну пряму** $x = x_0$ неможливо записати у вигляді $y = kx + b$, оскільки $\\varphi = 90^\\circ$ і $\\operatorname{tg}90^\\circ$ не існує. А при переході від $Ax + By + C = 0$ ($B \\neq 0$) не загубіть знак «мінус»: $k = -\\frac{A}{B}$, $b = -\\frac{C}{B}$.',
          highlight: true,
        },
      ],
      proof: {
        title: 'Виведення формул y = kx + b та переходу із загального рівняння',
        paragraphs: [
          'Для будь-якої невертикальної прямої, що проходить через $M_0(x_0; y_0)$ під кутом $\\varphi \\neq 90^\\circ$ до осі $Ox$, прямокутний трикутник із катетами $\\Delta x = x - x_0$ та $\\Delta y = y - y_0$ дає $\\operatorname{tg}\\varphi = \\frac{y - y_0}{x - x_0} = k$, звідки $y - y_0 = k(x - x_0)$.',
          'Якщо взяти за опорну точку перетин із віссю $Oy$, тобто $M_0(0; b)$, отримуємо $y - b = k(x - 0) \\iff y = kx + b$. З іншого боку, розв’язавши $Ax + By + C = 0$ відносно $y$ при $B \\neq 0$, дістаємо зв’язок із нормаллю:',
        ],
        formulas: [
          {
            id: 'm1-pf-2',
            label: 'Зв’язок загального рівняння з кутовим коефіцієнтом',
            latex: 'By = -Ax - C \\iff y = \\underbrace{\\left(-\\frac{A}{B}\\right)}_{k} x + \\underbrace{\\left(-\\frac{C}{B}\\right)}_{b} \\quad (B \\neq 0).',
          },
        ],
      },
    },
    {
      id: 'm1-canonical-intercepts',
      number: '5–7',
      title: 'Канонічне, параметричне, через дві точки та рівняння у відрізках',
      paragraphs: [
        '5. *Канонічне та параметричне рівняння прямої* задають її через опорну точку $M_0(x_0; y_0)$ і *напрямний вектор* $\\vec{s} = (m; n)$, паралельний прямій (рис. 3).',
        '6. *Рівняння прямої через дві точки* $M_1(x_1; y_1)$ і $M_2(x_2; y_2)$ — це канонічне рівняння, де роль напрямного вектора виконує $\\vec{s} = \\overrightarrow{M_1M_2} = (x_2 - x_1;\\; y_2 - y_1)$.',
        '7. *Рівняння у відрізках на осях* (рис. 4) одразу показує точки перетину прямої з осями координат: $A(a; 0)$ на $Ox$ і $B(0; b)$ на $Oy$.',
      ],
      formulas: [
        {
          id: 'm1-f5',
          label: '5. Канонічне та параметричне рівняння прямої (рис. 3)',
          latex:
            '\\frac{x - x_0}{m} = \\frac{y - y_0}{n}; \\quad \\begin{cases} x = x_0 + mt, \\\\ y = y_0 + nt, \\quad t \\in \\mathbb{R}. \\end{cases}',
          note: 'У параметричній формі вільні члени $(x_0; y_0)$ дають точку на прямій, а коефіцієнти при $t$ — напрямний вектор $\\vec{s} = (m; n)$.',
        },
        {
          id: 'm1-f6',
          label: '6. Через дві задані точки',
          latex: '\\frac{x - x_1}{x_2 - x_1} = \\frac{y - y_1}{y_2 - y_1}.',
        },
        {
          id: 'm1-f7',
          label: '7. У відрізках на осях (рис. 4)',
          latex: '\\frac{x}{a} + \\frac{y}{b} = 1.',
          note: 'Перетин із $Ox$: $(a; 0)$; перетин із $Oy$: $(0; b)$. Зручно для миттєвої побудови прямої за двома точками на осях.',
        },
      ],
      properties: [
        {
          id: 'm1-p-canon-trap',
          marker: 'Пастка:',
          text: 'У канонічному рівнянні перед $x$ і $y$ у чисельниках має стояти **$+1$** (напр. $\\frac{2 - y}{3} = \\frac{y - 2}{-3}$). А в рівнянні у відрізках $\\frac{x}{a} + \\frac{y}{b} = 1$ справа **завжди $+1$**, між дробами **знак «+»** (мінуси ховаємо у знаменники $a, b$); форма у відрізках не існує, якщо пряма проходить через $O(0; 0)$ або паралельна осі.',
          highlight: true,
        },
        {
          id: 'm1-p-zero-denom',
          marker: 'Граничний випадок:',
          text: 'Якщо в канонічному записі знаменник дорівнює $0$ (напр. $m = 0$), це умовний запис пропорції, який означає обнулення чисельника: $x - x_0 = 0$ (вертикальна пряма), що строго видно з параметричної форми $x = x_0 + 0\\cdot t$.',
        },
      ],
      proof: {
        title: 'Виведення канонічної, параметричної та відрізкової форм із колінеарності',
        paragraphs: [
          'Точка $M(x; y)$ належить прямій через $M_0(x_0; y_0)$ із напрямним вектором $\\vec{s} = (m; n) \\neq \\vec{0}$ тоді й лише тоді, коли вектори $\\overrightarrow{M_0M} = (x - x_0; y - y_0)$ та $\\vec{s} = (m; n)$ колінеарні, тобто $\\overrightarrow{M_0M} = t\\vec{s}$ для деякого $t \\in \\mathbb{R}$. Покоординатно це дає параметричне рівняння, а виключення $t$ при $m \\neq 0, n \\neq 0$ — канонічне.',
          'Підставивши дві точки на осях $M_1(a; 0)$ і $M_2(0; b)$ ($a \\neq 0, b \\neq 0$) у рівняння прямої через дві точки, перетворюємо його до форми у відрізках:',
        ],
        formulas: [
          {
            id: 'm1-pf-3',
            label: 'Перехід від двох точок до рівняння у відрізках',
            latex: '\\frac{x - a}{0 - a} = \\frac{y - 0}{b - 0} \\iff -\\frac{x}{a} + 1 = \\frac{y}{b} \\iff \\frac{x}{a} + \\frac{y}{b} = 1.',
          },
        ],
      },
      interactiveLabId: 'm1-line-forms',
      mission: {
        id: 'm1-mission-vertical-line',
        title: 'Спіймай вертикальну пряму (граничний випадок)',
        description:
          'У режимі «Точка і нормаль» побудуйте вертикальну пряму (для якої не існує форми $y = kx + b$), що проходить на відстані $2$ від осі $Oy$ (тобто $x = 2$ або $x = -2$). Подумайте, чому має дорівнювати координата $B$ вектора нормалі $\\vec{n} = (A; B)$.',
        conditions: {
          mode: { modeEquals: 'normal' },
          B: { equals: 0, tolerance: 0.01 },
        },
        check: (params) => {
          const A = Number(params.A);
          const x0 = Number(params.x0);
          return Math.abs(A) >= 0.5 && Math.abs(Math.abs(x0) - 2) <= 0.01;
        },
        successMessage:
          'Точно в ціль! Коли $B = 0$ і $A \\neq 0$, нормаль $\\vec{n} = (A; 0)$ горизонтальна, змінна $y$ зникає із загального рівняння, і пряма стає вертикальною ($x = x_0$).',
      },
    },
    {
      id: 'm1-angle-distance',
      number: '8–11',
      title: 'Кут між прямими, паралельність, перпендикулярність і відстань від точки до прямої',
      paragraphs: [
        '8–10. Якщо дві невертикальні прямі задані кутовими коефіцієнтами $k_1$ і $k_2$, гострий кут $\\varphi$ між ними, а також умови паралельності та перпендикулярності визначаються безпосередньо через $k_1, k_2$ (рис. 5).',
        '11. Відстань $d$ від точки $M_0(x_0; y_0)$ до прямої $Ax + By + C = 0$ (рис. 6) геометрично дорівнює довжині перпендикуляра — модулю проєкції вектора $\\overrightarrow{MM_0}$ (де $M$ — довільна точка прямої) на напрям нормалі $\\vec{n} = (A; B)$.',
      ],
      formulas: [
        {
          id: 'm1-f8',
          label: '8. Гострий кут між двома прямими (рис. 5)',
          latex: '\\operatorname{tg}\\varphi = \\left|\\frac{k_2 - k_1}{1 + k_1 k_2}\\right|.',
          note: 'Модуль гарантує саме гострий кут $\\varphi \\in [0^\\circ; 90^\\circ)$; при $1 + k_1 k_2 = 0$ прямі перпендикулярні ($\\varphi = 90^\\circ$).',
        },
        {
          id: 'm1-f910',
          label: '9–10. Умови паралельності та перпендикулярності',
          latex: '\\parallel:\\; k_1 = k_2; \\qquad \\perp:\\; k_2 = -\\frac{1}{k_1}\\;\\; (k_1 k_2 = -1).',
          note: 'У загальних рівняннях $A_1x + B_1y + C_1 = 0$ та $A_2x + B_2y + C_2 = 0$ (працює й для вертикальних прямих): паралельність $\\frac{A_1}{A_2} = \\frac{B_1}{B_2}$, перпендикулярність $A_1A_2 + B_1B_2 = 0$.',
        },
        {
          id: 'm1-f11',
          label: '11. Відстань від точки до прямої (рис. 6)',
          latex: 'd = \\left|\\text{пр}_{\\vec{n}}\\overrightarrow{MM_0}\\right| = \\frac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}.',
          note: 'Якщо $d = 0$, то $Ax_0 + By_0 + C = 0$ — точка $M_0$ лежить безпосередньо на прямій.',
        },
      ],
      properties: [
        {
          id: 'm1-p-dist-trap',
          marker: 'Головна пастка:',
          text: 'Перед підстановкою у формулу відстані **перенесіть усі доданки вліво**, щоб справа був $0$ ($Ax + By + C = 0$). Для прямої $3x + 4y = 1$ вільний член дорівнює $C = -1$, а не $+1$!',
          highlight: true,
        },
        {
          id: 'm1-p-angle-trap',
          marker: 'Увага до знака:',
          text: 'У формулі $\\operatorname{tg}\\varphi = \\left|\\frac{k_2 - k_1}{1 + k_1 k_2}\\right|$ у чисельнику стоїть **різниця**, а в знаменнику — **сума** $1 + k_1 k_2$. Переплутані знаки дають помилку навіть при правильному виборі $k_1, k_2$.',
        },
      ],
      proof: {
        title: 'Доведення формул кута між прямими та відстані від точки до прямої',
        paragraphs: [
          '1) Нехай прямі утворюють із додатним напрямом осі $Ox$ кути $\\varphi_1$ і $\\varphi_2$, тобто $k_1 = \\operatorname{tg}\\varphi_1$, $k_2 = \\operatorname{tg}\\varphi_2$. Один із кутів між прямими дорівнює $\\varphi_2 - \\varphi_1$. За тригонометричною формулою тангенса різниці маємо $\\operatorname{tg}(\\varphi_2 - \\varphi_1) = \\frac{\\operatorname{tg}\\varphi_2 - \\operatorname{tg}\\varphi_1}{1 + \\operatorname{tg}\\varphi_1\\operatorname{tg}\\varphi_2} = \\frac{k_2 - k_1}{1 + k_1 k_2}$. Взявши модуль, отримуємо гострий кут $\\varphi$.',
          '2) Для доведення формули відстані візьмемо довільну точку $M(x_1; y_1)$ на прямій $Ax + By + C = 0$. Оскільки вона лежить на прямій, виконується $Ax_1 + By_1 + C = 0$, тобто $-(Ax_1 + By_1) = C$. Тоді довжина перпендикуляра дорівнює модулю проєкції $\\overrightarrow{MM_0} = (x_0 - x_1; y_0 - y_1)$ на нормаль $\\vec{n} = (A; B)$:',
        ],
        formulas: [
          {
            id: 'm1-pf-4',
            label: 'Проєкція вектора MM₀ на нормаль n',
            latex:
              'd = \\frac{|\\vec{n} \\cdot \\overrightarrow{MM_0}|}{|\\vec{n}|} = \\frac{|A(x_0 - x_1) + B(y_0 - y_1)|}{\\sqrt{A^2 + B^2}} = \\frac{|Ax_0 + By_0 \\underbrace{-(Ax_1 + By_1)}_{+C}|}{\\sqrt{A^2 + B^2}} = \\frac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}.',
          },
        ],
      },
      interactiveLabId: 'm1-line-angle-dist',
      mission: {
        id: 'm1-mission-zero-distance',
        title: 'Спіймай граничний випадок d = 0 (точка на прямій)',
        description:
          'Перейдіть на вкладку «Відстань від точки» та для похилої прямої ($A \\neq 0$, $B \\neq 0$) виставте координати точки $M_0(x_0; y_0)$ або вільний член $C$ так, щоб відстань зникла ($d = 0$, тобто точка потрапила точно на пряму).',
        conditions: {
          mode: { modeEquals: 'dist' },
          d: { equals: 0, tolerance: 0.02 },
        },
        check: (params) => {
          const A = Number(params.A);
          const B = Number(params.B);
          return Math.abs(A) >= 0.5 && Math.abs(B) >= 0.5;
        },
        successMessage:
          'Виконано! Коли $Ax_0 + By_0 + C = 0$, чисельник формули відстані обнуляється ($d = 0$) — це і є аналітична умова належності точки $M_0$ прямій.',
      },
    },
  ],
  cheatSheet: [
    {
      id: 'cs-m1-1',
      given: 'Дано точку $M_0(x_0; y_0)$ і перпендикулярний вектор $\\vec{n}=(A; B)$',
      formulaLatex: 'A(x - x_0) + B(y - y_0) = 0',
      tip: 'Розкрий дужки, щоб отримати загальне рівняння $Ax + By + C = 0$.',
      anchorId: 'm1-normal-general',
    },
    {
      id: 'cs-m1-2',
      given: 'Дано точку $M_0(x_0; y_0)$ і кут нахилу $\\varphi$ (або $k$)',
      formulaLatex: 'y - y_0 = k(x - x_0),\\; k = \\operatorname{tg}\\varphi',
      tip: 'Для перпендикулярної прямої бери $k_2 = -\\frac{1}{k_1}$, для паралельної — $k_2 = k_1$.',
      anchorId: 'm1-slope',
    },
    {
      id: 'cs-m1-3',
      given: 'Дано точку $M_0$ і напрямний вектор $\\vec{s}=(m; n)$ або 2 точки $M_1, M_2$',
      formulaLatex: '\\frac{x - x_1}{x_2 - x_1} = \\frac{y - y_1}{y_2 - y_1}',
      tip: 'За двома точками напрямний вектор одразу $\\vec{s} = (x_2-x_1; y_2-y_1)$.',
      anchorId: 'm1-canonical-intercepts',
    },
    {
      id: 'cs-m1-4',
      given: 'Дано точку $M_0(x_0; y_0)$ і загальне рівняння $Ax + By + C = 0$ — знайти відстань',
      formulaLatex: 'd = \\frac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}',
      tip: 'Обов’язково перенеси всі доданки вліво, щоб справа був $0$, перед підстановкою $C$!',
      anchorId: 'm1-angle-distance',
    },
  ],
  examples: [
    {
      id: 'ex-1-1-basic',
      subtopicId: '1.1',
      subtopicTitle: 'Види рівнянь прямої на площині',
      level: 'basic',
      title: 'Рівняння прямої за точкою та нормальним вектором',
      statement:
        'Скласти рівняння прямої, що проходить через точку $M_0(2; -3)$ перпендикулярно до вектора $\\vec{n} = (4; -1)$, і звести його до загального вигляду.',
      givens: [
        { id: 'g1', symbolLatex: 'x_0', valueLatex: '2', color: 'blue' },
        { id: 'g2', symbolLatex: 'y_0', valueLatex: '-3', color: 'emerald' },
        { id: 'g3', symbolLatex: 'A', valueLatex: '4', color: 'amber' },
        { id: 'g4', symbolLatex: 'B', valueLatex: '-1', color: 'rose' },
      ],
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Обираємо базову формулу прямої',
          prompt: 'Оскільки задано точку $M_0$ і нормальний вектор $\\vec{n} = (A; B)$, яку формулу використаємо?',
          interaction: {
            type: 'choice',
            options: [
              { id: 'a', text: '$A(x - x_0) + B(y - y_0) = 0$' },
              { id: 'b', text: '$\\frac{x - x_0}{A} = \\frac{y - y_0}{B}$' },
              { id: 'c', text: '$\\frac{x}{A} + \\frac{y}{B} = 1$' },
            ],
            correctId: 'a',
          },
          hint: 'Нормаль перпендикулярна до прямої — саме вона входить множниками перед дужками у скалярному добутку $\\vec{n} \\cdot \\overrightarrow{M_0M} = 0$.',
          why: 'Якщо вектор перпендикулярний до прямої, він є нормаллю $\\vec{n}=(A;B)$, а не напрямним вектором.',
          resultFormula: 'A(x - x_0) + B(y - y_0) = 0',
          visualStep: 0,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Підставляємо координати точки і нормалі у формулу',
          prompt: 'Підставте значення з умови у заготовку формули (уважно зі знаком біля $y_0 = -3$!):',
          interaction: {
            type: 'fill',
            segments: [
              { id: 'b1', kind: 'blank', blankId: 'A', placeholder: 'A', expected: ['4'], color: 'amber', width: 'sm' },
              { id: 'm1', kind: 'math', latex: '(x - ' },
              { id: 'b2', kind: 'blank', blankId: 'x0', placeholder: 'x₀', expected: ['2'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ') + (' },
              { id: 'b3', kind: 'blank', blankId: 'B', placeholder: 'B', expected: ['-1'], color: 'rose', width: 'sm' },
              { id: 'm3', kind: 'math', latex: ')(y - (' },
              { id: 'b4', kind: 'blank', blankId: 'y0', placeholder: 'y₀', expected: ['-3'], color: 'emerald', width: 'sm' },
              { id: 'm4', kind: 'math', latex: ')) = 0' },
            ],
          },
          hint: 'Кольори рамок збігаються з кольорами даних вище: $A=4$, $x_0=2$, $B=-1$, $y_0=-3$.',
          why: 'Мінус перед від’ємною координатою $y_0 = -3$ перетворює $(y - (-3))$ на $(y + 3)$.',
          substitutionDisplay: [
            { id: 't1', kind: 'colored', latex: '4', color: 'amber' },
            { id: 't2', kind: 'math', latex: '(x - ' },
            { id: 't3', kind: 'colored', latex: '2', color: 'blue' },
            { id: 't4', kind: 'math', latex: ') + (' },
            { id: 't5', kind: 'colored', latex: '-1', color: 'rose' },
            { id: 't6', kind: 'math', latex: ')(y - (' },
            { id: 't7', kind: 'colored', latex: '-3', color: 'emerald' },
            { id: 't8', kind: 'math', latex: ')) = 0' },
          ],
          resultFormula: '4(x - 2) - 1(y + 3) = 0',
          visualStep: 1,
        },
        {
          id: 's3',
          microGoal: 'Крок 3: Розкриваємо дужки та знаходимо вільний член C',
          prompt: 'Після спрощення $4x - 8 - y - 3 = 0$ отримуємо $4x - y + C = 0$. Чому дорівнює $C$?',
          interaction: {
            type: 'numeric',
            label: '$C =$',
            expected: -11,
            placeholder: 'Напр. -11',
          },
          hint: 'Зведіть подібні доданки: $-8 - 3$.',
          why: 'Загальне рівняння має вигляд $Ax + By + C = 0$; перевірка точки $M_0(2;-3)$: $4\\cdot 2 - (-3) - 11 = 8 + 3 - 11 = 0$.',
          resultFormula: '4x - y - 11 = 0',
          visualStep: 1,
        },
      ],
      finalAnswer: '$4x - y - 11 = 0$.',
      visual: {
        dimension: '2d',
        caption: 'Пряма 4x − y − 11 = 0 проходить через M₀(2; −3) перпендикулярно до нормалі n = (4; −1).',
        scene: { kind: '2d-line-normal', x0: 2, y0: -3, A: 4, B: -1, C: -11 },
      },
    },
    {
      id: 'ex-1-1-practical',
      subtopicId: '1.1',
      subtopicTitle: 'Види рівнянь прямої на площині',
      level: 'practical',
      title: 'Пряма через дві точки → з кутовим коефіцієнтом → у відрізках',
      statement:
        'Дано точки $M_1(-2; 1)$ і $M_2(4; 4)$. Скласти рівняння прямої через ці дві точки, виразити $y = kx + b$ та записати рівняння у відрізках на осях.',
      givens: [
        { id: 'g1', symbolLatex: 'x_1', valueLatex: '-2', color: 'blue' },
        { id: 'g2', symbolLatex: 'y_1', valueLatex: '1', color: 'emerald' },
        { id: 'g3', symbolLatex: 'x_2', valueLatex: '4', color: 'amber' },
        { id: 'g4', symbolLatex: 'y_2', valueLatex: '4', color: 'rose' },
      ],
      step0Plan: {
        prompt:
          'Потрібно отримати три форми рівняння прямої за координатами двох точок $M_1(-2; 1)$ і $M_2(4; 4)$. Яка послідовність кроків є найраціональнішою?',
        options: [
          {
            id: 'a',
            text: 'Записати рівняння через дві точки $\\frac{x-x_1}{x_2-x_1}=\\frac{y-y_1}{y_2-y_1}$, виразити з нього $y = kx + b$, а потім перенести вільний член управо й поділити на нього для форми $\\frac{x}{a}+\\frac{y}{b}=1$',
          },
          {
            id: 'b',
            text: 'Підставити координати точок напряму в знаменники $\\frac{x}{-2} + \\frac{y}{4} = 1$, а вже звідти виразити $y = kx + b$',
          },
          {
            id: 'c',
            text: 'Спочатку обчислити відстань $M_1M_2$ за теоремою Піфагора, а потім підставити її у формулу $A(x - x_0) + B(y - y_0) = 0$',
          },
        ],
        correctId: 'a',
        hint: 'У рівнянні у відрізках $a$ і $b$ — це точки перетину саме з координатними осями, а не довільні точки прямої. Почніть із формули через дві точки.',
        explanation:
          'Формула прямої через дві точки дає канонічний вигляд одразу за даними умови. Із неї в один крок виражається $y = kx + b$, а перенесення вільного члена й ділення на нього дає рівняння у відрізках.',
      },
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Підставляємо точки у формулу прямої через дві точки',
          prompt: 'Заповніть знаменники $\\frac{x - (-2)}{x_2 - x_1} = \\frac{y - 1}{y_2 - y_1}$:',
          predictVisual: {
            prompt:
              'Подивіться на точки $M_1(-2; 1)$ і $M_2(4; 4)$ на координатній площині. До побудови прямої передбачте знак її кутового коефіцієнта $k$ та положення перетину з віссю $Ox$:',
            options: [
              { id: 'a', text: '$k > 0$ (пряма зростає), вісь $Ox$ перетне ліворуч від нуля ($a < 0$)' },
              { id: 'b', text: '$k > 0$ (пряма зростає), вісь $Ox$ перетне праворуч від нуля ($a > 0$)' },
              { id: 'c', text: '$k < 0$ (пряма спадає), вісь $Ox$ перетне праворуч від нуля ($a > 0$)' },
              { id: 'd', text: '$k = 0$ (пряма горизонтальна), вісь $Ox$ не перетинає' },
            ],
            correctId: 'a',
            explanation:
              'При русі від $M_1(-2; 1)$ до $M_2(4; 4)$ ордината зростає з $1$ до $4$, тому $k > 0$. Рухаючись ліворуч від $M_1(-2; 1)$ вниз уздовж прямої, ми перетнемо вісь $Ox$ у від’ємній області ($a < 0$).',
          },
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: '(x + 2) \\div' },
              { id: 'b1', kind: 'blank', blankId: 'dx', placeholder: 'x₂-x₁', expected: ['6'], color: 'amber', width: 'sm' },
              { id: 'm2', kind: 'math', latex: '= (y - 1) \\div' },
              { id: 'b2', kind: 'blank', blankId: 'dy', placeholder: 'y₂-y₁', expected: ['3'], color: 'rose', width: 'sm' },
            ],
          },
          hint: 'Обчисліть $x_2 - x_1 = 4 - (-2)$ та $y_2 - y_1 = 4 - 1$.',
          why: 'Різниці координат утворюють напрямний вектор $\\vec{s} = (6; 3)$ прямої.',
          substitutionDisplay: [
            { id: 't1', kind: 'math', latex: 'x_2 - x_1 =' },
            { id: 't2', kind: 'colored', latex: '4', color: 'amber' },
            { id: 't3', kind: 'math', latex: '- (' },
            { id: 't4', kind: 'colored', latex: '-2', color: 'blue' },
            { id: 't5', kind: 'math', latex: ') = 6;\\quad y_2 - y_1 =' },
            { id: 't6', kind: 'colored', latex: '4', color: 'rose' },
            { id: 't7', kind: 'math', latex: '-' },
            { id: 't8', kind: 'colored', latex: '1', color: 'emerald' },
            { id: 't9', kind: 'math', latex: '= 3' },
          ],
          resultFormula: '\\frac{x + 2}{6} = \\frac{y - 1}{3}',
          visualStep: 1,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Виражаємо рівняння з кутовим коефіцієнтом y = kx + b',
          prompt: 'Із рівності $\\frac{x + 2}{6} = \\frac{y - 1}{3}$ знайдіть $y = kx + b$. Чому дорівнює $k$?',
          interaction: {
            type: 'numeric',
            label: '$k =$',
            expected: 0.5,
            placeholder: 'Напр. 0.5 або 1/2',
          },
          hint: 'Помножте обидві частини на $3$: $\\frac{x+2}{2} = y - 1 \\implies y = \\frac{1}{2}x + 2$.',
          why: 'Кутовий коефіцієнт $k = \\frac{y_2 - y_1}{x_2 - x_1} = \\frac{3}{6} = \\frac{1}{2}$ показує, наскільки зростає $y$ при збільшенні $x$ на $1$.',
          resultFormula: 'y = \\frac{1}{2}x + 2 \\quad \\left(k = \\frac{1}{2},\\; b = 2\\right)',
          visualStep: 1,
        },
        {
          id: 's3',
          microGoal: 'Крок 3: Записуємо рівняння у відрізках на осях',
          prompt: 'Із рівняння $x - 2y = -4$ поділіть обидві частини на $-4$, щоб отримати $\\frac{x}{a} + \\frac{y}{b} = 1$. Заповніть $a$ та $b$:',
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: 'x /' },
              { id: 'b1', kind: 'blank', blankId: 'a', placeholder: 'a', expected: ['-4'], color: 'emerald', width: 'sm' },
              { id: 'm2', kind: 'math', latex: '+ y /' },
              { id: 'b2', kind: 'blank', blankId: 'b', placeholder: 'b', expected: ['2'], color: 'amber', width: 'sm' },
              { id: 'm3', kind: 'math', latex: '= 1' },
            ],
          },
          hint: '$\\frac{x}{-4} + \\frac{-2y}{-4} = 1 \\implies \\frac{x}{-4} + \\frac{y}{2} = 1$.',
          why: 'У правій частині завжди має бути одиниця, а між дробами — знак «+». Знаменники одразу дають точки перетину з осями: $(-4; 0)$ і $(0; 2)$.',
          resultFormula: '\\frac{x}{-4} + \\frac{y}{2} = 1',
          visualStep: 2,
        },
      ],
      finalAnswer: 'Канонічне: $\\frac{x+2}{6} = \\frac{y-1}{3}$; з кутовим коефіцієнтом: $y = \\frac{1}{2}x + 2$; у відрізках: $\\frac{x}{-4} + \\frac{y}{2} = 1$.',
      visual: {
        dimension: '2d',
        caption: 'Пряма через M₁(−2; 1) і M₂(4; 4) відтинає відрізки a = −4 на Ox та b = 2 на Oy.',
        scene: { kind: '2d-line-two-points', x1: -2, y1: 1, x2: 4, y2: 4, aIntercept: -4, bIntercept: 2 },
      },
    },
    {
      id: 'ex-1-2-basic',
      subtopicId: '1.2',
      subtopicTitle: 'Кут між прямими, паралельність і перпендикулярність',
      level: 'basic',
      title: 'Знаходження гострого кута між двома прямими',
      statement: 'Знайти гострий кут $\\varphi$ між прямими $y = 3x - 1$ та $y = \\frac{1}{2}x + 2$.',
      givens: [
        { id: 'g1', symbolLatex: 'k_1', valueLatex: '3', color: 'blue' },
        { id: 'g2', symbolLatex: 'k_2', valueLatex: '\\frac{1}{2}', color: 'emerald' },
      ],
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Обираємо формулу тангенса кута між прямими',
          prompt: 'Яка формула визначає гострий кут $\\varphi$ між двома прямими за їхніми кутовими коефіцієнтами?',
          interaction: {
            type: 'choice',
            options: [
              { id: 'a', text: '$\\operatorname{tg}\\varphi = \\left|\\frac{k_2 - k_1}{1 + k_1 k_2}\\right|$' },
              { id: 'b', text: '$\\operatorname{tg}\\varphi = \\left|\\frac{k_2 + k_1}{1 - k_1 k_2}\\right|$' },
              { id: 'c', text: '$\\cos\\varphi = \\frac{k_1 k_2}{\\sqrt{k_1^2 + k_2^2}}$' },
            ],
            correctId: 'a',
          },
          hint: 'Формула випливає з тангенса різниці двох кутів $\\operatorname{tg}(\\varphi_2 - \\varphi_1)$.',
          why: 'Модуль у формулі гарантує, що ми знаходимо саме гострий кут $\\varphi \\in [0^\\circ; 90^\\circ)$.',
          resultFormula: '\\operatorname{tg}\\varphi = \\left|\\frac{k_2 - k_1}{1 + k_1 k_2}\\right|',
          visualStep: 1,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Обчислюємо $\\operatorname{tg}\\varphi$',
          prompt: 'Підставте $k_1 = 3$ та $k_2 = 0.5$ у формулу та знайдіть $\\operatorname{tg}\\varphi$:',
          interaction: {
            type: 'numeric',
            label: '$\\operatorname{tg}\\varphi =$',
            expected: 1,
            placeholder: 'Число',
          },
          hint: 'Чисельник: $|0.5 - 3| = 2.5$. Знаменник: $1 + 3 \\cdot 0.5 = 2.5$.',
          why: 'Обидві величини рівні $2.5$, тому відношення дорівнює $1$.',
          substitutionDisplay: [
            { id: 't1', kind: 'math', latex: '\\operatorname{tg}\\varphi = |(' },
            { id: 't2', kind: 'colored', latex: '0.5', color: 'emerald' },
            { id: 't3', kind: 'math', latex: '-' },
            { id: 't4', kind: 'colored', latex: '3', color: 'blue' },
            { id: 't5', kind: 'math', latex: ') \\div (1 +' },
            { id: 't6', kind: 'colored', latex: '3', color: 'blue' },
            { id: 't7', kind: 'math', latex: '\\cdot' },
            { id: 't8', kind: 'colored', latex: '0.5', color: 'emerald' },
            { id: 't9', kind: 'math', latex: ')| = |-2.5 \\div 2.5| = 1' },
          ],
          resultFormula: '\\operatorname{tg}\\varphi = 1 \\implies \\varphi = 45^\\circ = \\frac{\\pi}{4}',
          visualStep: 2,
        },
      ],
      finalAnswer: '$\\varphi = 45^\\circ = \\frac{\\pi}{4}$.',
      visual: {
        dimension: '2d',
        caption: 'Прямі l₁: y = 3x − 1 та l₂: y = 0.5x + 2 перетинаються під гострим кутом φ = 45°.',
        scene: {
          kind: '2d-two-lines',
          k1: 3,
          b1: -1,
          k2: 0.5,
          b2: 2,
          label1: 'l₁: y = 3x − 1',
          label2: 'l₂: y = 0.5x + 2',
          angleLabel: 'φ = 45°',
        },
      },
    },
    {
      id: 'ex-1-2-practical',
      subtopicId: '1.2',
      subtopicTitle: 'Кут між прямими, паралельність і перпендикулярність',
      level: 'practical',
      title: 'Проведення перпендикулярної прямої через задану точку',
      statement: 'Через точку $M_0(3; -1)$ провести пряму $l_2$, перпендикулярну до прямої $l_1: 2x - 4y + 5 = 0$.',
      givens: [
        { id: 'g1', symbolLatex: 'x_0', valueLatex: '3', color: 'blue' },
        { id: 'g2', symbolLatex: 'y_0', valueLatex: '-1', color: 'emerald' },
        { id: 'g3', symbolLatex: 'l_1', valueLatex: '2x - 4y + 5 = 0', color: 'amber' },
      ],
      step0Plan: {
        prompt:
          'Який геометричний план дозволяє побудувати пряму $l_2$ через $M_0(3; -1)$, перпендикулярну до $l_1: 2x - 4y + 5 = 0$?',
        options: [
          {
            id: 'a',
            text: 'Знайти кутовий коефіцієнт $k_1$ прямої $l_1$, обчислити $k_2 = -\\frac{1}{k_1}$ за умовою перпендикулярності й підставити $M_0$ та $k_2$ у $y - y_0 = k_2(x - x_0)$',
          },
          {
            id: 'b',
            text: 'Знайти кутовий коефіцієнт $k_1$ прямої $l_1$, взяти $k_2 = k_1$ і записати $y - y_0 = k_2(x - x_0)$',
          },
          {
            id: 'c',
            text: 'Обчислити відстань від точки $M_0(3; -1)$ до прямої $l_1$ та використати її як вільний член $b$ прямої $l_2$',
          },
        ],
        correctId: 'a',
        hint: 'Рівність $k_2 = k_1$ задає паралельність. Для прямого кута $90^\\circ$ добуток кутових коефіцієнтів дорівнює $-1$.',
        explanation:
          'Спочатку дістаємо нахил заданої прямої $k_1$, далі обертаємо його зі зміною знака ($k_2 = -1/k_1$), а потім проводимо пряму з нахилом $k_2$ через задану точку $M_0(3; -1)$.',
      },
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Знаходимо кутовий коефіцієнт $k_1$ заданої прямої',
          prompt: 'Виразіть $y$ із рівняння $2x - 4y + 5 = 0$ і запишіть $k_1$:',
          interaction: {
            type: 'numeric',
            label: '$k_1 =$',
            expected: 0.5,
            placeholder: 'Напр. 0.5 або 1/2',
          },
          hint: '$4y = 2x + 5 \\implies y = \\frac{2}{4}x + \\frac{5}{4}$.',
          why: 'Щоб скористатися умовою перпендикулярності $k_2 = -\\frac{1}{k_1}$, спочатку знаходимо $k_1$ заданої прямої.',
          resultFormula: 'y = \\frac{1}{2}x + \\frac{5}{4} \\implies k_1 = \\frac{1}{2}',
          visualStep: 0,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Знаходимо кутовий коефіцієнт перпендикулярної прямої $k_2$',
          prompt: 'За умовою перпендикулярності $k_2 = -\\frac{1}{k_1}$ обчисліть $k_2$:',
          interaction: {
            type: 'numeric',
            label: '$k_2 =$',
            expected: -2,
            placeholder: 'Число',
          },
          hint: '«Переверніть» дріб $\\frac{1}{2}$ та змініть знак на протилежний.',
          why: 'Добуток кутових коефіцієнтів перпендикулярних прямих завжди дорівнює $-1$: $\\frac{1}{2} \\cdot (-2) = -1$.',
          resultFormula: 'k_2 = -\\frac{1}{1/2} = -2',
          visualStep: 0,
        },
        {
          id: 's3',
          microGoal: 'Крок 3: Складаємо рівняння прямої через точку $M_0(3; -1)$ з коефіцієнтом $k_2 = -2$',
          prompt: 'Заповніть формулу $y - y_0 = k_2(x - x_0)$:',
          predictVisual: {
            prompt:
              'Пряма $l_1$ полого зростає ($k_1 = \\frac{1}{2}$), а шукана $l_2 \\perp l_1$ проходить через $M_0(3; -1)$ із $k_2 = -2$. Перш ніж побудувати $l_2$ на графіку, передбачте її розташування:',
            options: [
              { id: 'a', text: 'Круто спадає праворуч і перетинає вісь $Oy$ вище нуля ($b_2 > 0$)' },
              { id: 'b', text: 'Круто спадає праворуч і перетинає вісь $Oy$ нижче нуля ($b_2 < 0$)' },
              { id: 'c', text: 'Полого зростає паралельно $l_1$ нижче осі $Ox$' },
              { id: 'd', text: 'Проходить горизонтально на рівні $y = -1$' },
            ],
            correctId: 'a',
            explanation:
              'Оскільки $k_2 = -2 < 0$, пряма круто спадає праворуч. Рухаючись від $M_0(3; -1)$ на $3$ одиниці ліворуч до осі $Oy$, ордината піднімається на $2 \\cdot 3 = 6$ одиниць до $y = 5 > 0$.',
          },
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: 'y - (' },
              { id: 'b1', kind: 'blank', blankId: 'y0', placeholder: 'y₀', expected: ['-1'], color: 'emerald', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ') = ' },
              { id: 'b2', kind: 'blank', blankId: 'k2', placeholder: 'k₂', expected: ['-2'], color: 'rose', width: 'sm' },
              { id: 'm3', kind: 'math', latex: '(x - ' },
              { id: 'b3', kind: 'blank', blankId: 'x0', placeholder: 'x₀', expected: ['3'], color: 'blue', width: 'sm' },
              { id: 'm4', kind: 'math', latex: ')' },
            ],
          },
          hint: 'Підставте $y_0 = -1$, $k_2 = -2$, $x_0 = 3$.',
          why: 'Після розкриття дужок $y + 1 = -2x + 6 \\implies y = -2x + 5$ або $2x + y - 5 = 0$.',
          substitutionDisplay: [
            { id: 'd1', kind: 'math', latex: 'y - (' },
            { id: 'd2', kind: 'colored', latex: '-1', color: 'emerald' },
            { id: 'd3', kind: 'math', latex: ') = ' },
            { id: 'd4', kind: 'colored', latex: '-2', color: 'rose' },
            { id: 'd5', kind: 'math', latex: '(x - ' },
            { id: 'd6', kind: 'colored', latex: '3', color: 'blue' },
            { id: 'd7', kind: 'math', latex: ') \\implies 2x + y - 5 = 0' },
          ],
          resultFormula: 'y = -2x + 5 \\iff 2x + y - 5 = 0',
          visualStep: 2,
        },
      ],
      finalAnswer: '$y = -2x + 5$ (або в загальному вигляді $2x + y - 5 = 0$).',
      visual: {
        dimension: '2d',
        caption: 'Пряма l₂ проходить через M₀(3; −1) під кутом 90° до прямої l₁.',
        scene: {
          kind: '2d-two-lines',
          k1: 0.5,
          b1: 1.25,
          k2: -2,
          b2: 5,
          label1: 'l₁: 2x − 4y + 5 = 0',
          label2: 'l₂: 2x + y − 5 = 0',
          highlightPoint: [3, -1],
          showPerp: true,
        },
      },
    },
    {
      id: 'ex-1-3-basic',
      subtopicId: '1.3',
      subtopicTitle: 'Відстань від точки до прямої',
      level: 'basic',
      title: 'Відстань від точки до прямої за загальним рівнянням',
      statement: 'Знайти відстань $d$ від точки $M_0(2; -1)$ до прямої $3x + 4y - 12 = 0$.',
      givens: [
        { id: 'g1', symbolLatex: 'x_0', valueLatex: '2', color: 'blue' },
        { id: 'g2', symbolLatex: 'y_0', valueLatex: '-1', color: 'emerald' },
        { id: 'g3', symbolLatex: 'A', valueLatex: '3', color: 'amber' },
        { id: 'g4', symbolLatex: 'B', valueLatex: '4', color: 'rose' },
        { id: 'g5', symbolLatex: 'C', valueLatex: '-12', color: 'violet' },
      ],
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Підставляємо координати точки в чисельник і нормаль у знаменник',
          prompt: 'Заповніть пропуски у формулі $d = \\frac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}$:',
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: 'd = |3\\cdot' },
              { id: 'b1', kind: 'blank', blankId: 'x0', placeholder: 'x₀', expected: ['2'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: '+ 4\\cdot(' },
              { id: 'b2', kind: 'blank', blankId: 'y0', placeholder: 'y₀', expected: ['-1'], color: 'emerald', width: 'sm' },
              { id: 'm3', kind: 'math', latex: ') + (' },
              { id: 'b3', kind: 'blank', blankId: 'C', placeholder: 'C', expected: ['-12'], color: 'violet', width: 'sm' },
              { id: 'm4', kind: 'math', latex: ')| \\div \\sqrt{3^2 + 4^2}' },
            ],
          },
          hint: 'У чисельник підставляємо $x_0 = 2$, $y_0 = -1$ та вільний член $C = -12$.',
          why: 'Чисельник обчислює відхилення точки від прямої з точністю до довжини нормалі $|\\vec{n}| = \\sqrt{A^2 + B^2}$.',
          substitutionDisplay: [
            { id: 'd1', kind: 'math', latex: 'd = |' },
            { id: 'd2', kind: 'colored', latex: '3', color: 'amber' },
            { id: 'd3', kind: 'math', latex: '\\cdot' },
            { id: 'd4', kind: 'colored', latex: '2', color: 'blue' },
            { id: 'd5', kind: 'math', latex: '+' },
            { id: 'd6', kind: 'colored', latex: '4', color: 'rose' },
            { id: 'd7', kind: 'math', latex: '\\cdot(' },
            { id: 'd8', kind: 'colored', latex: '-1', color: 'emerald' },
            { id: 'd9', kind: 'math', latex: ')' },
            { id: 'd10', kind: 'colored', latex: '- 12', color: 'violet' },
            { id: 'd11', kind: 'math', latex: '| \\div \\sqrt{9 + 16} = |-10| \\div 5' },
          ],
          resultFormula: 'd = \\frac{|6 - 4 - 12|}{\\sqrt{25}} = \\frac{|-10|}{5}',
          visualStep: 1,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Обчислюємо остаточну відстань d',
          prompt: 'Чому дорівнює відстань $d$?',
          interaction: {
            type: 'numeric',
            label: '$d =$',
            expected: 2,
            placeholder: 'Число',
          },
          hint: 'Модуль $|-10| = 10$, а $\\sqrt{25} = 5$.',
          why: 'Відстань — завжди невід’ємна величина, тому знак модуля в чисельнику є обов’язковим.',
          resultFormula: 'd = \\frac{10}{5} = 2',
          visualStep: 2,
        },
      ],
      finalAnswer: '$d = 2$.',
      visual: {
        dimension: '2d',
        caption: 'Перпендикуляр від M₀(2; −1) до прямої 3x + 4y − 12 = 0 має довжину d = 2.',
        scene: { kind: '2d-point-to-line', A: 3, B: 4, C: -12, x0: 2, y0: -1, pointLabel: 'M₀(2; −1)' },
      },
    },
    {
      id: 'ex-1-3-practical',
      subtopicId: '1.3',
      subtopicTitle: 'Відстань від точки до прямої',
      level: 'practical',
      title: 'Довжина висоти трикутника за координатами вершин',
      statement:
        'Дано трикутник із вершинами $A(-1; 2)$, $B(3; -1)$, $C(5; 5)$. Знайти довжину висоти $CD$, опущеної з вершини $C$ на сторону $AB$.',
      givens: [
        { id: 'g1', symbolLatex: 'A', valueLatex: '(-1;\\, 2)', color: 'blue' },
        { id: 'g2', symbolLatex: 'B', valueLatex: '(3;\\, -1)', color: 'emerald' },
        { id: 'g3', symbolLatex: 'C', valueLatex: '(5;\\, 5)', color: 'rose' },
      ],
      step0Plan: {
        prompt:
          'Яка геометрична стратегія дозволяє знайти довжину висоти $CD$ трикутника $ABC$, не обчислюючи координати основи висоти $D$?',
        options: [
          {
            id: 'a',
            text: 'Скласти загальне рівняння прямої $AB$ ($Ax + By + C = 0$) за двома точками $A, B$, а потім знайти відстань від вершини $C$ до прямої $AB$',
          },
          {
            id: 'b',
            text: 'Знайти середину $M$ відрізка $AB$ і обчислити довжину відрізка $CM$',
          },
          {
            id: 'c',
            text: 'Обчислити довжини сторін $CA$ і $CB$ та взяти їхнє середнє арифметичне',
          },
        ],
        correctId: 'a',
        hint: 'Висота $CD$ — це перпендикуляр із точки $C$ на пряму $AB$. У довільному трикутнику медіана $CM$ не збігається з висотою.',
        explanation:
          'Довжина висоти $CD$ точно дорівнює відстані від точки $C$ до прямої $AB$. Тому достатньо записати загальне рівняння сторони $AB$ і застосувати формулу $d = \\frac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}$.',
      },
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Складаємо загальне рівняння сторони AB',
          prompt:
            'Через точки $A(-1; 2)$ і $B(3; -1)$ складіть рівняння прямої $\\frac{x+1}{4} = \\frac{y-2}{-3}$. Яке загальне рівняння виходить?',
          predictVisual: {
            prompt:
              'Подивіться на трикутник $ABC$ із вершинами $A(-1; 2)$, $B(3; -1)$ і $C(5; 5)$. До побудови прямої $AB$ передбачте її нахил та де опиниться основа висоти $D$:',
            options: [
              { id: 'a', text: 'Пряма $AB$ спадає ($k < 0$), а основа висоти $D$ лежить усередині відрізка $AB$' },
              { id: 'b', text: 'Пряма $AB$ зростає ($k > 0$), а основа висоти $D$ лежить на продовженні $AB$ за $A$' },
              { id: 'c', text: 'Пряма $AB$ горизонтальна ($k = 0$), а висота $CD$ вертикальна' },
              { id: 'd', text: 'Пряма $AB$ спадає ($k < 0$), а точка $C(5; 5)$ лежить на самій прямій $AB$ ($CD = 0$)' },
            ],
            correctId: 'a',
            explanation:
              'Від $A(-1; 2)$ до $B(3; -1)$ ордината зменшується ($k = -\\frac{3}{4} < 0$), тому пряма $AB$ спадає. Проєкція $C(5; 5)$ на пряму $AB$ потрапляє в точку $D(1.4; 0.2)$ строго між $A$ і $B$.',
          },
          interaction: {
            type: 'choice',
            options: [
              { id: 'a', text: '$3x + 4y - 5 = 0$' },
              { id: 'b', text: '$3x - 4y + 11 = 0$' },
              { id: 'c', text: '$4x + 3y - 2 = 0$' },
            ],
            correctId: 'a',
          },
          hint: 'Перемножте навхрест: $-3(x + 1) = 4(y - 2) \\implies -3x - 3 = 4y - 8$. Перенесіть усе в один бік!',
          why: 'Перевіряємо обидві вершини: для $A(-1;2)$ маємо $-3 + 8 - 5 = 0$; для $B(3;-1)$ маємо $9 - 4 - 5 = 0$.',
          resultFormula: 'AB:\\quad 3x + 4y - 5 = 0',
          visualStep: 1,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Знаходимо довжину висоти як відстань від точки C до прямої AB',
          prompt: 'Обчисліть $CD = \\frac{|3\\cdot 5 + 4\\cdot 5 - 5|}{\\sqrt{3^2 + 4^2}}$:',
          interaction: {
            type: 'numeric',
            label: '$CD =$',
            expected: 6,
            placeholder: 'Число',
          },
          hint: 'У чисельнику $|15 + 20 - 5| = 30$, у знаменнику $\\sqrt{9 + 16} = 5$.',
          why: 'Висота трикутника $CD$ — це перпендикуляр від вершини $C$ до прямої $AB$, тому вона точно дорівнює відстані від точки $C$ до прямої $AB$.',
          substitutionDisplay: [
            { id: 'd1', kind: 'math', latex: 'CD = |3\\cdot' },
            { id: 'd2', kind: 'colored', latex: '5', color: 'rose' },
            { id: 'd3', kind: 'math', latex: '+ 4\\cdot' },
            { id: 'd4', kind: 'colored', latex: '5', color: 'rose' },
            { id: 'd5', kind: 'math', latex: '- 5| \\div \\sqrt{3^2 + 4^2} = 30 \\div 5 = 6' },
          ],
          resultFormula: 'CD = \\frac{30}{5} = 6',
          visualStep: 2,
        },
      ],
      finalAnswer: 'Рівняння сторони $AB$: $3x + 4y - 5 = 0$; довжина висоти $CD = 6$.',
      visual: {
        dimension: '2d',
        caption: 'Трикутник ABC та висота CD = 6, опущена з вершини C(5; 5) на пряму AB.',
        scene: {
          kind: '2d-point-to-line',
          A: 3,
          B: 4,
          C: -5,
          x0: 5,
          y0: 5,
          pointLabel: 'C(5; 5)',
          extraPoints: [
            { x: -1, y: 2, label: 'A(-1;2)' },
            { x: 3, y: -1, label: 'B(3;-1)' },
          ],
          showTriangle: true,
        },
      },
    },
  ],
  quiz: [
    {
      id: 'q1-1',
      moduleId: 'mod1',
      type: 'choice',
      prompt: 'Вкажіть координати нормального вектора $\\vec{n}$ для прямої $5x - 2y + 7 = 0$:',
      options: [
        { id: 'a', text: '$\\vec{n} = (5; -2)$' },
        { id: 'b', text: '$\\vec{n} = (2; 5)$' },
        { id: 'c', text: '$\\vec{n} = (5; 7)$' },
        { id: 'd', text: '$\\vec{n} = (-2; 7)$' },
      ],
      correctId: 'a',
      explanation: 'У загальному рівнянні $Ax + By + C = 0$ коефіцієнти перед $x$ і $y$ є координатами нормалі: $\\vec{n} = (A; B) = (5; -2)$.',
      theoryModuleId: 'mod1',
      theoryAnchorId: 'm1-normal-general',
      theoryLinkLabel: 'Загальне рівняння прямої',
      variants: [
        {
          variantId: 'q1-1-v1',
          prompt: 'Вкажіть координати нормального вектора $\\vec{n}$ для прямої $-3x + 4y - 9 = 0$:',
          options: [
            { id: 'a', text: '$\\vec{n} = (4; 3)$' },
            { id: 'b', text: '$\\vec{n} = (-3; 4)$' },
            { id: 'c', text: '$\\vec{n} = (-3; -9)$' },
            { id: 'd', text: '$\\vec{n} = (4; -9)$' },
          ],
          correctId: 'b',
          explanation: 'Коефіцієнти перед $x$ і $y$ у $-3x + 4y - 9 = 0$ дають нормальний вектор $\\vec{n} = (A; B) = (-3; 4)$.',
        },
        {
          variantId: 'q1-1-v2',
          prompt: 'Вкажіть координати нормального вектора $\\vec{n}$ для прямої $2x + 7y - 5 = 0$:',
          options: [
            { id: 'a', text: '$\\vec{n} = (7; -2)$' },
            { id: 'b', text: '$\\vec{n} = (2; -5)$' },
            { id: 'c', text: '$\\vec{n} = (2; 7)$' },
            { id: 'd', text: '$\\vec{n} = (-7; 2)$' },
          ],
          correctId: 'c',
          explanation: 'У рівнянні $2x + 7y - 5 = 0$ нормальний вектор $\\vec{n} = (A; B) = (2; 7)$, а $(7; -2)$ і $(-7; 2)$ — це напрямні вектори.',
        },
      ],
    },
    {
      id: 'q1-2',
      moduleId: 'mod1',
      type: 'numeric',
      prompt: 'Прямі $y = 4x - 1$ і $y = kx + 3$ перпендикулярні. Знайдіть значення $k$.',
      inputLabel: '$k =$',
      expected: -0.25,
      placeholder: 'Напр. -0.25 або -1/4',
      formatHint: 'Можна ввести десятковим дробом (-0.25) або звичайним (-1/4)',
      explanation: 'За ознакою перпендикулярності $k_2 = -\\frac{1}{k_1} = -\\frac{1}{4} = -0.25$.',
      theoryModuleId: 'mod1',
      theoryAnchorId: 'm1-angle-distance',
      theoryLinkLabel: 'Ознака перпендикулярності прямих',
      variants: [
        {
          variantId: 'q1-2-v1',
          prompt: 'Прямі $y = 2x + 5$ і $y = kx - 1$ перпендикулярні. Знайдіть значення $k$.',
          expected: -0.5,
          placeholder: 'Напр. -0.5 або -1/2',
          formatHint: 'Можна ввести десятковим дробом (-0.5) або звичайним (-1/2)',
          explanation: 'За умовою перпендикулярності $k_1 k_2 = -1$, отже $k = -\\frac{1}{2} = -0.5$.',
        },
        {
          variantId: 'q1-2-v2',
          prompt: 'Прямі $y = -\\frac{1}{5}x + 2$ і $y = kx + 4$ перпендикулярні. Знайдіть значення $k$.',
          expected: 5,
          placeholder: 'Введіть число',
          formatHint: 'Ціле число',
          explanation: 'За умовою перпендикулярності $k = -\\frac{1}{-1/5} = 5$ (перевірка: $(-\\frac{1}{5}) \\cdot 5 = -1$).',
        },
      ],
    },
    {
      id: 'q1-3',
      moduleId: 'mod1',
      type: 'numeric',
      prompt: 'Знайдіть відстань $d$ від початку координат $O(0; 0)$ до прямої $6x - 8y + 30 = 0$.',
      inputLabel: '$d =$',
      expected: 3,
      placeholder: 'Введіть число',
      checkpoint: {
        label: 'Довжина нормального вектора $|\\vec{n}| = \\sqrt{A^2 + B^2}$ (знаменник формули)',
        placeholder: 'Напр. 10',
        expected: ['10'],
        numericExpected: 10,
        methodErrorHint:
          'Знаменник формули відстані — це довжина нормалі $\\vec{n} = (6; -8)$: $|\\vec{n}| = \\sqrt{6^2 + (-8)^2} = \\sqrt{100} = 10$.',
      },
      explanation: '$d = \\frac{|6\\cdot 0 - 8\\cdot 0 + 30|}{\\sqrt{6^2 + (-8)^2}} = \\frac{30}{\\sqrt{100}} = \\frac{30}{10} = 3$.',
      theoryModuleId: 'mod1',
      theoryAnchorId: 'm1-angle-distance',
      theoryLinkLabel: 'Відстань від точки до прямої',
      variants: [
        {
          variantId: 'q1-3-v1',
          prompt: 'Знайдіть відстань $d$ від початку координат $O(0; 0)$ до прямої $3x + 4y - 20 = 0$.',
          expected: 4,
          placeholder: 'Введіть число',
          checkpoint: {
            label: 'Довжина нормального вектора $|\\vec{n}| = \\sqrt{A^2 + B^2}$ (знаменник формули)',
            placeholder: 'Напр. 5',
            expected: ['5'],
            numericExpected: 5,
            methodErrorHint:
              'Для прямої $3x + 4y - 20 = 0$ нормаль $\\vec{n} = (3; 4)$, отже $|\\vec{n}| = \\sqrt{3^2 + 4^2} = 5$.',
          },
          explanation: '$d = \\frac{|3\\cdot 0 + 4\\cdot 0 - 20|}{\\sqrt{3^2 + 4^2}} = \\frac{|-20|}{5} = 4$.',
        },
        {
          variantId: 'q1-3-v2',
          prompt: 'Знайдіть відстань $d$ від початку координат $O(0; 0)$ до прямої $5x - 12y + 26 = 0$.',
          expected: 2,
          placeholder: 'Введіть число',
          checkpoint: {
            label: 'Довжина нормального вектора $|\\vec{n}| = \\sqrt{A^2 + B^2}$ (знаменник формули)',
            placeholder: 'Напр. 13',
            expected: ['13'],
            numericExpected: 13,
            methodErrorHint:
              'Для прямої $5x - 12y + 26 = 0$ нормаль $\\vec{n} = (5; -12)$, тому $|\\vec{n}| = \\sqrt{25 + 144} = 13$.',
          },
          explanation: '$d = \\frac{|5\\cdot 0 - 12\\cdot 0 + 26|}{\\sqrt{5^2 + (-12)^2}} = \\frac{26}{13} = 2$.',
        },
      ],
    },
    {
      id: 'q1-4',
      moduleId: 'mod1',
      type: 'choice',
      prompt: 'Без обчислень визначте, яке рівняння у відрізках на осях відповідає зображеній прямій:',
      visual: {
        dimension: '2d',
        caption: 'Визначте відрізки a та b на координатних осях.',
        scene: { kind: '2d-line-two-points', x1: 4, y1: 0, x2: 0, y2: 3, aIntercept: 4, bIntercept: 3 },
      },
      options: [
        { id: 'a', text: '$\\frac{x}{4} + \\frac{y}{3} = 1$' },
        { id: 'b', text: '$\\frac{x}{3} + \\frac{y}{4} = 1$' },
        { id: 'c', text: '$\\frac{x}{4} - \\frac{y}{3} = 1$' },
        { id: 'd', text: '$4x + 3y = 1$' },
      ],
      correctId: 'a',
      explanation: 'Пряма перетинає вісь $Ox$ у точці $(4; 0)$, а вісь $Oy$ у точці $(0; 3)$, тому $a = 4$, $b = 3$, і рівняння $\\frac{x}{4} + \\frac{y}{3} = 1$.',
      theoryModuleId: 'mod1',
      theoryAnchorId: 'm1-canonical-intercepts',
      theoryLinkLabel: 'Рівняння прямої у відрізках',
      variants: [
        {
          variantId: 'q1-4-v1',
          prompt: 'Без обчислень визначте, яке рівняння у відрізках на осях відповідає зображеній прямій:',
          visual: {
            dimension: '2d',
            caption: 'Зверніть увагу на знак відрізка a на осі Ox та b на осі Oy.',
            scene: { kind: '2d-line-two-points', x1: -3, y1: 0, x2: 0, y2: 2, aIntercept: -3, bIntercept: 2 },
          },
          options: [
            { id: 'a', text: '$\\frac{x}{3} + \\frac{y}{2} = 1$' },
            { id: 'b', text: '$\\frac{x}{-3} + \\frac{y}{2} = 1$' },
            { id: 'c', text: '$\\frac{x}{2} + \\frac{y}{-3} = 1$' },
            { id: 'd', text: '$\\frac{x}{-3} + \\frac{y}{-2} = 1$' },
          ],
          correctId: 'b',
          explanation: 'Пряма перетинає вісь $Ox$ у точці $(-3; 0)$, а вісь $Oy$ у $(0; 2)$, отже $a = -3$, $b = 2$ і рівняння $\\frac{x}{-3} + \\frac{y}{2} = 1$.',
        },
        {
          variantId: 'q1-4-v2',
          prompt: 'Без обчислень визначте, яке рівняння у відрізках на осях відповідає зображеній прямій:',
          visual: {
            dimension: '2d',
            caption: 'Зверніть увагу на знак відрізка a на осі Ox та b на осі Oy.',
            scene: { kind: '2d-line-two-points', x1: 5, y1: 0, x2: 0, y2: -2, aIntercept: 5, bIntercept: -2 },
          },
          options: [
            { id: 'a', text: '$\\frac{x}{5} + \\frac{y}{2} = 1$' },
            { id: 'b', text: '$\\frac{x}{-2} + \\frac{y}{5} = 1$' },
            { id: 'c', text: '$\\frac{x}{5} + \\frac{y}{-2} = 1$' },
            { id: 'd', text: '$5x - 2y = 1$' },
          ],
          correctId: 'c',
          explanation: 'Перетин із віссю $Ox$ у $(5; 0)$ дає $a = 5$, а перетин із $Oy$ у $(0; -2)$ дає $b = -2$, тому рівняння $\\frac{x}{5} + \\frac{y}{-2} = 1$.',
        },
      ],
    },
    {
      id: 'q1-5',
      moduleId: 'mod1',
      type: 'matching',
      prompt: 'Встановіть відповідність між назвою рівняння прямої та його формулою:',
      leftItems: [
        { id: 'l1', text: 'Канонічне рівняння' },
        { id: 'l2', text: 'У відрізках на осях' },
        { id: 'l3', text: 'Через точку і нормаль' },
        { id: 'l4', text: 'З кутовим коефіцієнтом' },
      ],
      rightItems: [
        { id: 'r1', text: '$y = kx + b$' },
        { id: 'r2', text: '$\\frac{x - x_0}{m} = \\frac{y - y_0}{n}$' },
        { id: 'r3', text: '$A(x - x_0) + B(y - y_0) = 0$' },
        { id: 'r4', text: '$\\frac{x}{a} + \\frac{y}{b} = 1$' },
      ],
      correctPairs: { l1: 'r2', l2: 'r4', l3: 'r3', l4: 'r1' },
      explanation: 'Кожна форма прямої прив’язана до свого геометричного способу задання: нормаль, напрямний вектор, кут нахилу чи відрізки на осях.',
      theoryModuleId: 'mod1',
      theoryAnchorId: 'm1-canonical-intercepts',
      theoryLinkLabel: 'Усі види рівнянь прямої',
    },
    {
      id: 'q1-6',
      moduleId: 'mod1',
      type: 'find-error',
      prompt: 'Виявіть крок, у якому студент припустився типової помилки:',
      problemText: 'Знайти відстань від точки $M_0(1; 2)$ до прямої $3x + 4y = 1$.',
      solutionSteps: [
        { id: 'st1', stepNum: 'Крок 1', text: 'Виписуємо коефіцієнти: $A = 3$, $B = 4$, $C = 1$.' },
        { id: 'st2', stepNum: 'Крок 2', text: 'Знаходимо модуль нормалі: $\\sqrt{A^2 + B^2} = \\sqrt{3^2 + 4^2} = 5$.' },
        { id: 'st3', stepNum: 'Крок 3', text: 'Обчислюємо $d = \\frac{|3\\cdot 1 + 4\\cdot 2 + 1|}{5} = \\frac{12}{5} = 2.4$.' },
      ],
      errorStepId: 'st1',
      correction:
        'Перед визначенням $C$ рівняння треба звести до загального вигляду $Ax + By + C = 0$: $3x + 4y - 1 = 0$, отже $C = -1$! Правильна відстань: $d = \\frac{|3 + 8 - 1|}{5} = 2$.',
      explanation: 'У формулі відстані $C$ береться тільки тоді, коли права частина рівняння дорівнює $0$.',
      theoryModuleId: 'mod1',
      theoryAnchorId: 'm1-angle-distance',
      theoryLinkLabel: 'Формула відстані від точки до прямої',
      variants: [
        {
          variantId: 'q1-6-v1',
          prompt: 'Виявіть крок, у якому студент припустився типової помилки:',
          problemText: 'Знайти відстань від точки $M_0(2; 1)$ до прямої $6x + 8y = 10$.',
          solutionSteps: [
            { id: 'st1', stepNum: 'Крок 1', text: 'Знаходимо модуль нормалі: $\\sqrt{A^2 + B^2} = \\sqrt{6^2 + 8^2} = 10$.' },
            { id: 'st2', stepNum: 'Крок 2', text: 'Виписуємо вільний член із правої частини рівняння: $C = 10$.' },
            { id: 'st3', stepNum: 'Крок 3', text: 'Підставляємо у формулу: $d = \\frac{|6\\cdot 2 + 8\\cdot 1 + 10|}{10} = \\frac{30}{10} = 3$.' },
          ],
          errorStepId: 'st2',
          correction:
            'Рівняння $6x + 8y = 10$ потрібно переписати як $6x + 8y - 10 = 0$, тому $C = -10$, а не $+10$! Правильна відстань: $d = \\frac{|12 + 8 - 10|}{10} = \\frac{10}{10} = 1$.',
          explanation: 'Вільний член $C$ завжди береться після перенесення всіх доданків у ліву частину рівняння.',
        },
        {
          variantId: 'q1-6-v2',
          prompt: 'Виявіть крок, у якому студент припустився помилки:',
          problemText: 'Знайти відстань від точки $M_0(4; 1)$ до прямої $3x - 4y = 3$.',
          solutionSteps: [
            { id: 'st1', stepNum: 'Крок 1', text: 'Переносимо все вліво: $3x - 4y - 3 = 0$, отже $A = 3$, $B = -4$, $C = -3$.' },
            { id: 'st2', stepNum: 'Крок 2', text: 'Обчислюємо довжину нормалі: $|\\vec{n}| = \\sqrt{3^2 + (-4)^2} = 5$.' },
            { id: 'st3', stepNum: 'Крок 3', text: 'Підставляємо $M_0(4; 1)$: $d = \\frac{|3\\cdot 4 - 4\\cdot 1 + 3|}{5} = \\frac{11}{5} = 2.2$.' },
          ],
          errorStepId: 'st3',
          correction:
            'На Кроці 1 правильно знайдено $C = -3$, але на Кроці 3 у чисельник помилково підставлено $+3$! Правильно: $d = \\frac{|12 - 4 - 3|}{5} = \\frac{5}{5} = 1$.',
          explanation: 'Завжди перевіряйте знак вільного члена $C$ при підстановці у чисельник $|Ax_0 + By_0 + C|$.',
        },
      ],
    },
    {
      id: 'q1-7',
      moduleId: 'mod1',
      type: 'numeric',
      prompt: 'Знайдіть $\\operatorname{tg}\\varphi$ гострого кута між прямими $y = 2x + 5$ та $y = \\frac{1}{3}x - 2$.',
      inputLabel: '$\\operatorname{tg}\\varphi =$',
      expected: 1,
      placeholder: 'Введіть число',
      checkpoint: {
        label: 'Знаменник формули кута: $1 + k_1 k_2$',
        placeholder: 'Напр. 5/3',
        expected: ['5/3', '1.67'],
        numericExpected: 5 / 3,
        tolerance: 0.02,
        methodErrorHint:
          'У формулі $\\operatorname{tg}\\varphi = \\left|\\frac{k_2 - k_1}{1 + k_1 k_2}\\right|$ у знаменнику стоїть сума $1 + k_1 k_2 = 1 + 2 \\cdot \\frac{1}{3} = \\frac{5}{3}$.',
      },
      explanation: '$\\operatorname{tg}\\varphi = \\left|\\frac{\\frac{1}{3} - 2}{1 + 2\\cdot\\frac{1}{3}}\\right| = \\left|\\frac{-5/3}{5/3}\\right| = 1$ (тобто $\\varphi = 45^\\circ$).',
      theoryModuleId: 'mod1',
      theoryAnchorId: 'm1-angle-distance',
      theoryLinkLabel: 'Кут між прямими на площині',
      variants: [
        {
          variantId: 'q1-7-v1',
          prompt: 'Знайдіть $\\operatorname{tg}\\varphi$ гострого кута між прямими $y = 3x - 4$ та $y = x + 2$.',
          expected: 0.5,
          placeholder: 'Напр. 0.5 або 1/2',
          formatHint: 'Можна ввести десятковим дробом (0.5) або звичайним (1/2)',
          checkpoint: {
            label: 'Знаменник формули кута: $1 + k_1 k_2$',
            placeholder: 'Число',
            expected: ['4'],
            numericExpected: 4,
            methodErrorHint:
              'Тут $k_1 = 3$, $k_2 = 1$, отже знаменник $1 + k_1 k_2 = 1 + 3 \\cdot 1 = 4$.',
          },
          explanation: '$\\operatorname{tg}\\varphi = \\left|\\frac{1 - 3}{1 + 3\\cdot 1}\\right| = \\left|\\frac{-2}{4}\\right| = \\frac{1}{2} = 0.5$.',
        },
        {
          variantId: 'q1-7-v2',
          prompt: 'Знайдіть $\\operatorname{tg}\\varphi$ гострого кута між прямими $y = 5x + 1$ та $y = -x + 4$.',
          expected: 1.5,
          placeholder: 'Напр. 1.5 або 3/2',
          formatHint: 'Можна ввести десятковим дробом (1.5) або звичайним (3/2)',
          checkpoint: {
            label: 'Знаменник формули кута: $1 + k_1 k_2$ (зі знаком)',
            placeholder: 'Напр. -4',
            expected: ['-4'],
            numericExpected: -4,
            methodErrorHint:
              'Тут $k_1 = 5$, $k_2 = -1$, тому знаменник $1 + k_1 k_2 = 1 + 5 \\cdot (-1) = -4$.',
          },
          explanation: '$\\operatorname{tg}\\varphi = \\left|\\frac{-1 - 5}{1 + 5\\cdot(-1)}\\right| = \\left|\\frac{-6}{-4}\\right| = \\frac{3}{2} = 1.5$.',
        },
      ],
    },
    {
      id: 'q1-8',
      moduleId: 'mod1',
      type: 'choice',
      prompt: 'Пряма задана параметрично: $\\begin{cases} x = 3 - 2t, \\\\ y = -1 + 5t. \\end{cases}$ Вкажіть точку $M_0$ і напрямний вектор $\\vec{s}$:',
      options: [
        { id: 'a', text: '$M_0(3; -1)$, $\\vec{s} = (-2; 5)$' },
        { id: 'b', text: '$M_0(-2; 5)$, $\\vec{s} = (3; -1)$' },
        { id: 'c', text: '$M_0(-3; 1)$, $\\vec{s} = (2; -5)$' },
        { id: 'd', text: '$M_0(3; 1)$, $\\vec{s} = (2; 5)$' },
      ],
      correctId: 'a',
      explanation: 'У параметричному рівнянні $x = x_0 + mt, y = y_0 + nt$ вільні члени задають точку $M_0(3; -1)$, а коефіцієнти при $t$ — напрямний вектор $\\vec{s} = (-2; 5)$.',
      theoryModuleId: 'mod1',
      theoryAnchorId: 'm1-canonical-intercepts',
      theoryLinkLabel: 'Параметричне рівняння прямої',
      variants: [
        {
          variantId: 'q1-8-v1',
          prompt: 'Пряма задана параметрично: $\\begin{cases} x = -4 + 3t, \\\\ y = 2 - t. \\end{cases}$ Вкажіть точку $M_0$ і напрямний вектор $\\vec{s}$:',
          options: [
            { id: 'a', text: '$M_0(3; -1)$, $\\vec{s} = (-4; 2)$' },
            { id: 'b', text: '$M_0(-4; 2)$, $\\vec{s} = (3; -1)$' },
            { id: 'c', text: '$M_0(4; -2)$, $\\vec{s} = (3; -1)$' },
            { id: 'd', text: '$M_0(-4; 2)$, $\\vec{s} = (3; 1)$' },
          ],
          correctId: 'b',
          explanation: 'Вільні члени дають точку $M_0(-4; 2)$, а множники при $t$ — напрямний вектор $\\vec{s} = (3; -1)$.',
        },
        {
          variantId: 'q1-8-v2',
          prompt: 'Пряма задана параметрично: $\\begin{cases} x = 1 + 4t, \\\\ y = -5 - 3t. \\end{cases}$ Вкажіть точку $M_0$ і напрямний вектор $\\vec{s}$:',
          options: [
            { id: 'a', text: '$M_0(4; -3)$, $\\vec{s} = (1; -5)$' },
            { id: 'b', text: '$M_0(-1; 5)$, $\\vec{s} = (4; -3)$' },
            { id: 'c', text: '$M_0(1; -5)$, $\\vec{s} = (4; -3)$' },
            { id: 'd', text: '$M_0(1; 5)$, $\\vec{s} = (4; 3)$' },
          ],
          correctId: 'c',
          explanation: 'У записі $x = 1 + 4t,\\; y = -5 - 3t$ опорна точка — це $M_0(1; -5)$, а напрямний вектор — $\\vec{s} = (4; -3)$.',
        },
      ],
    },
    {
      id: 'q1-9',
      moduleId: 'mod1',
      type: 'choice',
      prompt: 'Без обчислень, лише за графіком (напрям нахилу та перетин із віссю $Oy$), визначте рівняння зображеної прямої у вигляді $y = kx + b$:',
      visual: {
        dimension: '2d',
        caption: 'Визначте знак кутового коефіцієнта k та ординату b перетину з віссю Oy.',
        scene: { kind: '2d-line-normal', x0: 0, y0: 2, A: 1, B: 1, C: -2 },
      },
      options: [
        { id: 'a', text: '$y = x + 2$' },
        { id: 'b', text: '$y = -x + 2$' },
        { id: 'c', text: '$y = -x - 2$' },
        { id: 'd', text: '$y = x - 2$' },
      ],
      correctId: 'b',
      explanation: 'Пряма спадає праворуч ($k < 0$, під кутом $135^\\circ$, отже $k = -1$) і перетинає вісь $Oy$ у точці $M_0(0; 2)$ ($b = 2$), що однозначно дає $y = -x + 2$.',
      theoryModuleId: 'mod1',
      theoryAnchorId: 'm1-slope',
      theoryLinkLabel: 'Рівняння з кутовим коефіцієнтом',
      variants: [
        {
          variantId: 'q1-9-v1',
          prompt: 'Без обчислень, лише за графіком (напрям нахилу та перетин із віссю $Oy$), визначте рівняння зображеної прямої у вигляді $y = kx + b$:',
          visual: {
            dimension: '2d',
            caption: 'Визначте знак кутового коефіцієнта k та ординату b перетину з віссю Oy.',
            scene: { kind: '2d-line-normal', x0: 0, y0: -2, A: 1, B: -1, C: -2 },
          },
          options: [
            { id: 'a', text: '$y = -x - 2$' },
            { id: 'b', text: '$y = x + 2$' },
            { id: 'c', text: '$y = x - 2$' },
            { id: 'd', text: '$y = -x + 2$' },
          ],
          correctId: 'c',
          explanation: 'Пряма зростає праворуч під кутом $45^\\circ$ ($k = 1$) і перетинає вісь $Oy$ у точці $M_0(0; -2)$ ($b = -2$), отже це $y = x - 2$.',
        },
        {
          variantId: 'q1-9-v2',
          prompt: 'Без обчислень, лише за графіком (напрям нахилу та перетин із віссю $Oy$), визначте рівняння зображеної прямої у вигляді $y = kx + b$:',
          visual: {
            dimension: '2d',
            caption: 'Визначте знак кутового коефіцієнта k та ординату b перетину з віссю Oy.',
            scene: { kind: '2d-line-normal', x0: 0, y0: 3, A: -1, B: 1, C: -3 },
          },
          options: [
            { id: 'a', text: '$y = x + 3$' },
            { id: 'b', text: '$y = -x + 3$' },
            { id: 'c', text: '$y = x - 3$' },
            { id: 'd', text: '$y = -x - 3$' },
          ],
          correctId: 'a',
          explanation: 'Пряма зростає праворуч під кутом $45^\\circ$ ($k = 1$) і перетинає вісь $Oy$ у точці $M_0(0; 3)$ ($b = 3$), отже рівняння $y = x + 3$.',
        },
      ],
    },
    {
      id: 'q1-10',
      moduleId: 'mod1',
      type: 'numeric',
      prompt: 'Знайдіть відстань $d$ від точки $M_0(3; -2)$ до прямої $4x - 3y = 8$.',
      inputLabel: '$d =$',
      expected: 2,
      placeholder: 'Введіть число',
      checkpoint: {
        label: 'Вільний член $C$ після зведення прямої до вигляду $4x - 3y + C = 0$',
        placeholder: 'Напр. -8',
        expected: ['-8'],
        numericExpected: -8,
        methodErrorHint:
          'Перед підстановкою у формулу відстані потрібно перенести $8$ у ліву частину: $4x - 3y - 8 = 0$, отже $C = -8$.',
      },
      explanation:
        'Зводимо пряму до загального вигляду: $4x - 3y - 8 = 0$ ($C = -8$). Тоді $d = \\frac{|4\\cdot 3 - 3\\cdot(-2) - 8|}{\\sqrt{4^2 + (-3)^2}} = \\frac{|12 + 6 - 8|}{5} = \\frac{10}{5} = 2$.',
      theoryModuleId: 'mod1',
      theoryAnchorId: 'm1-angle-distance',
      theoryLinkLabel: 'Відстань від точки до прямої',
      variants: [
        {
          variantId: 'q1-10-v1',
          prompt: 'Знайдіть відстань $d$ від точки $M_0(2; 5)$ до прямої $3x + 4y = 11$.',
          expected: 3,
          placeholder: 'Введіть число',
          checkpoint: {
            label: 'Вільний член $C$ після зведення прямої до вигляду $3x + 4y + C = 0$',
            placeholder: 'Напр. -11',
            expected: ['-11'],
            numericExpected: -11,
            methodErrorHint:
              'Перенесіть $11$ ліворуч: $3x + 4y - 11 = 0$, отже $C = -11$.',
          },
          explanation:
            'Зводимо до $3x + 4y - 11 = 0$ ($C = -11$). Тоді $d = \\frac{|3\\cdot 2 + 4\\cdot 5 - 11|}{\\sqrt{3^2 + 4^2}} = \\frac{|6 + 20 - 11|}{5} = \\frac{15}{5} = 3$.',
        },
        {
          variantId: 'q1-10-v2',
          prompt: 'Знайдіть відстань $d$ від точки $M_0(4; 1)$ до прямої $5x + 12y = -7$.',
          expected: 3,
          placeholder: 'Введіть число',
          checkpoint: {
            label: 'Вільний член $C$ після зведення прямої до вигляду $5x + 12y + C = 0$',
            placeholder: 'Напр. 7',
            expected: ['7', '+7'],
            numericExpected: 7,
            methodErrorHint:
              'Перенесіть $-7$ ліворуч зі зміною знака: $5x + 12y + 7 = 0$, отже $C = 7$.',
          },
          explanation:
            'Зводимо до $5x + 12y + 7 = 0$ ($C = 7$). Тоді $d = \\frac{|5\\cdot 4 + 12\\cdot 1 + 7|}{\\sqrt{5^2 + 12^2}} = \\frac{|20 + 12 + 7|}{13} = \\frac{39}{13} = 3$.',
        },
      ],
    },
  ],
};
