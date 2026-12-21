import type { CourseModule } from '../types/course';

export const module15: CourseModule = {
  id: 'mod15',
  code: 'Лекція 5',
  shortTitle: 'Основи аналіт. геометрії',
  title: 'Лекція 5. Основні поняття аналітичної геометрії',
  subtitle:
    'Декартові, полярні, циліндричні та сферичні координати, відстань, поділ відрізка, рівняння ліній і поверхонь, циліндри та конуси',
  intro:
    'Матеріал за конспектом **Лекції 5** (лектор — проф. Ільків В. С., доктор фіз.-мат. наук): системи координат на прямій, площині й у просторі, відстань між точками, центр тяжіння, поділ відрізка у заданому відношенні, полярні, циліндричні та сферичні координати, а також рівняння і класифікація ліній та поверхонь.',
  prerequisites: ['mod14'],
  entryCheck: [
    {
      id: 'ec-m15-1',
      prompt: 'Чому дорівнює довжина вектора $\\vec{d} = (2;\\; 1;\\; 2)$ у прямокутній декартовій системі координат (Лекція 4)?',
      options: [
        { id: 'a', text: '$3$' },
        { id: 'b', text: '$5$' },
        { id: 'c', text: '$9$' },
        { id: 'd', text: '$\\sqrt{5}$' },
      ],
      correctId: 'a',
      explanation:
        '$|\\vec{d}| = \\sqrt{2^2 + 1^2 + 2^2} = \\sqrt{9} = 3$. Формула відстані між двома точками в Лекції 5 безпосередньо дорівнює $|\\overrightarrow{M_1 M_2}|$.',
      recommendedModuleId: 'mod14',
    },
    {
      id: 'ec-m15-2',
      prompt: 'Які співвідношення задовольняють вектори **ортонормованого репера** $\\vec{\\imath}, \\vec{\\jmath}, \\vec{k}$ у $\\mathbb{R}^3$?',
      options: [
        { id: 'a', text: 'Попарно ортогональні та мають довжину $1$: $(\\vec{\\imath}, \\vec{\\jmath}) = (\\vec{\\imath}, \\vec{k}) = (\\vec{\\jmath}, \\vec{k}) = 0$, $|\\vec{\\imath}| = |\\vec{\\jmath}| = |\\vec{k}| = 1$' },
        { id: 'b', text: 'Усі паралельні та мають довжину $1$' },
        { id: 'c', text: 'Попарно утворюють кут $60^\\circ$' },
      ],
      correctId: 'a',
      explanation:
        'Саме на ортонормованому репері будуються прямокутна декартова система координат і всі формули Лекції 5.',
      recommendedModuleId: 'mod14',
    },
  ],
  theoryBlocks: [
    {
      id: 'm15-coords-distance',
      number: '5.1',
      title: 'Системи координат, відстань, центр тяжіння та поділ відрізка (Означення 1–2)',
      paragraphs: [
        '**Означення 1–2.** Пряма лінія із заданим на ній вектором називається **віссю**. Декартова координата $x$ точки $M$ на прямій визначається точкою $O$ та одиничним масштабом $\\vec{e}$: $\\overrightarrow{OM} = x\\vec{e}$, тобто $x = (\\overrightarrow{OM}, \\vec{e}) = |\\overrightarrow{OM}|\\cos\\varphi = \\pm|\\overrightarrow{OM}|$. На площині задається ортонормований репер $\\vec{\\imath}, \\vec{\\jmath}$, у просторі — $\\vec{\\imath}, \\vec{\\jmath}, \\vec{k}$ (осі абсцис $Ox$, ординат $Oy$, аплікат $Oz$).',
        '**Відстань і центр тяжіння (слайди 3–4).** Відстань між точками $M_1(x_1, y_1, z_1)$ і $M_2(x_2, y_2, z_2)$ дорівнює $\\rho(M_1, M_2) = |\\overrightarrow{M_1 M_2}|$. Для системи точок із масами $m_1, \\ldots, m_n$ ($m = m_1 + \\cdots + m_n$) **центр тяжіння** є зваженим середнім їхніх координат.',
        '**Поділ відрізка $[A, B]$ у заданому відношенні $\\frac{|AM|}{|MB|} = \\frac{\\lambda}{\\mu}$.** Координати точки $M$ задаються комбінацією з ваговими коефіцієнтами $\\frac{\\mu}{\\lambda+\\mu}$ при $A$ і $\\frac{\\lambda}{\\lambda+\\mu}$ при $B$. При $\\lambda = \\mu$ отримуємо **середину відрізка**.',
      ],
      formulas: [
        {
          id: 'm15-f-dist-mid',
          label: 'Відстань (1), центр тяжіння та поділ відрізка',
          latex:
            '\\rho(M_1, M_2) = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}; \\qquad M = \\frac{1}{m}\\sum_{k=1}^{n} m_k M_k; \\qquad M = \\frac{\\mu A + \\lambda B}{\\lambda + \\mu}.',
          note: 'При $\\lambda = \\mu$ дістаємо середину відрізка: $x = \\frac{x_1+x_2}{2}$, $y = \\frac{y_1+y_2}{2}$, $z = \\frac{z_1+z_2}{2}$.',
        },
      ],
      properties: [
        {
          id: 'm15-p-ratio-trap',
          marker: 'Пастка:',
          text: 'У формулі поділу відрізка $\\frac{|AM|}{|MB|} = \\frac{\\lambda}{\\mu}$ коефіцієнти **перехресні**: $\\mu$ множиться на координати точки **$A$**, а $\\lambda$ — на координати точки **$B$**! (Зручна перевірка: коли $\\lambda$ велике, точка $M$ ближче до $B$.)',
          highlight: true,
        },
      ],
      proof: {
        title: 'Векторне виведення формули поділу відрізка',
        paragraphs: [
          'Оскільки точка $M$ лежить усередині відрізка $[A, B]$ і $|AM| : |MB| = \\lambda : \\mu$, маємо векторну рівність $\\mu\\overrightarrow{AM} = \\lambda\\overrightarrow{MB}$.',
          'Розписуємо вектори через радіус-вектори $\\overrightarrow{OA}, \\overrightarrow{OB}, \\overrightarrow{OM}$ і виражаємо $\\overrightarrow{OM}$:',
        ],
        formulas: [
          {
            id: 'm15-pf-ratio',
            label: 'Розв’язування відносно OM',
            latex:
              '\\mu(\\overrightarrow{OM} - \\overrightarrow{OA}) = \\lambda(\\overrightarrow{OB} - \\overrightarrow{OM}) \\implies (\\lambda + \\mu)\\overrightarrow{OM} = \\mu\\overrightarrow{OA} + \\lambda\\overrightarrow{OB} \\implies \\overrightarrow{OM} = \\frac{\\mu}{\\lambda+\\mu}\\overrightarrow{OA} + \\frac{\\lambda}{\\lambda+\\mu}\\overrightarrow{OB}.',
          },
        ],
      },
    },
    {
      id: 'm15-polar-cyl-sph',
      number: '5.2',
      title: 'Полярні, циліндричні та сферичні координати (Означення 3–5)',
      paragraphs: [
        '**Означення 3 (полярні координати).** Задаються полюсом $O$ і полярною віссю $Ox$: **полярний радіус** $\\rho = |\\overrightarrow{OM}| \\in [0; +\\infty)$ та **полярний кут** $\\varphi \\in [0; 2\\pi)$ проти годинникової стрілки. Зв’язок: $x = \\rho\\cos\\varphi$, $y = \\rho\\sin\\varphi$, $\\rho = \\sqrt{x^2 + y^2}$, $\\operatorname{tg}\\varphi = y/x$. У полюсі $O$ ($\\rho = 0$) кут $\\varphi$ неоднозначний.',
        '**Означення 4 (циліндричні координати).** Для точки $M$ з проекцією $N(\\rho, \\varphi)$ на $xOy$ циліндричні координати — $M(\\rho, \\varphi, z)$: $x = \\rho\\cos\\varphi$, $y = \\rho\\sin\\varphi$, $z = z$.',
        '**Означення 5 (сферичні координати).** $\\rho = |\\overrightarrow{OM}|$, $\\varphi$ — полярний кут проекції $N$ на $xOy$, $\\theta$ — кут між $+Oz$ і $\\overrightarrow{OM}$ ($0 \\le \\theta \\le \\pi$): $M(\\rho, \\varphi, \\theta)$.',
      ],
      formulas: [
        {
          id: 'm15-f-pcs',
          label: 'Формули переходу: полярні, циліндричні, сферичні',
          latex:
            '\\begin{aligned} &\\text{Полярні: } x = \\rho\\cos\\varphi,\\; y = \\rho\\sin\\varphi,\\; \\rho = \\sqrt{x^2+y^2}; \\\\ &\\text{Циліндричні: } x = \\rho\\cos\\varphi,\\; y = \\rho\\sin\\varphi,\\; z = z; \\\\ &\\text{Сферичні: } x = \\rho\\sin\\theta\\cos\\varphi,\\; y = \\rho\\sin\\theta\\sin\\varphi,\\; z = \\rho\\cos\\theta. \\end{aligned}',
        },
      ],
      properties: [
        {
          id: 'm15-p-phi-trap',
          marker: 'Пастка:',
          text: 'Формула $\\varphi = \\operatorname{arctg}(y/x)$ дає кут лише в межах $(-\\pi/2; \\pi/2)$ (I і IV чверті)! Якщо $x < 0$ (II і III чверті), потрібно додати $\\pi$ до $\\operatorname{arctg}(y/x)$, а при $x = 0, y > 0$ маємо $\\varphi = \\pi/2$.',
          highlight: true,
        },
      ],
      proof: {
        title: 'Виведення формул сферичних координат (слайд 7)',
        paragraphs: [
          'Нехай $N$ — ортогональна проекція точки $M$ на площину $xOy$, а $\\theta = \\angle(Oz, \\overrightarrow{OM})$. У прямокутному трикутнику $OMN$ кут при вершині $M$ дорівнює $\\theta$ (як внутрішні різносторонні), тому катет $ON = \\rho\\sin\\theta$, а висота $z = OM\\cos\\theta = \\rho\\cos\\theta$.',
          'Проектуючи відрізок $ON$ у площині $xOy$ на осі $Ox$ і $Oy$ за кутом $\\varphi$, отримуємо $x = ON\\cos\\varphi = \\rho\\sin\\theta\\cos\\varphi$ та $y = ON\\sin\\varphi = \\rho\\sin\\theta\\sin\\varphi$.',
        ],
        formulas: [
          {
            id: 'm15-pf-sph',
            label: 'Перевірка суми квадратів',
            latex:
              'x^2 + y^2 + z^2 = \\rho^2\\sin^2\\theta(\\cos^2\\varphi + \\sin^2\\varphi) + \\rho^2\\cos^2\\theta = \\rho^2(\\sin^2\\theta + \\cos^2\\theta) = \\rho^2.',
          },
        ],
      },
      interactiveLabId: 'm15-polar-ratio-lab',
      mission: {
        id: 'mis-m15-polar-oy',
        title: 'Місія: виведи точку на додатну піввісь Oy',
        description:
          'Встановіть полярний радіус ρ = 4 та полярний кут φ = 90°, щоб отримати точку (0; 4) на осі ординат.',
        conditions: {
          rho: { equals: 4 },
          phiDeg: { equals: 90 },
        },
        successMessage:
          'Є! При ρ = 4 і φ = 90° маємо x = 0, y = 4 — точка лежить на додатній півосі Oy (де формула arctg(y/x) не застосовується через ділення на нуль).',
      },
    },
    {
      id: 'm15-plane-curves',
      number: '5.3',
      title: 'Рівняння і класифікація ліній на площині (Означення 5–10, Приклади 1–5)',
      paragraphs: [
        '**Означення 5–7.** Неявне рівняння $\\Phi(x, y) = 0$ (2) задає лінію $L$, якщо йому задовольняють координати всіх точок $L$ і жодної точки поза $L$ (Приклад 1: $x^2+y^2=0$ — точка $O$, $x^2+y^2=-1$ — $\\varnothing$, $x^2+y^2=1$ — одиничне коло). Також лінію задають **параметрично** $x = \\varphi(t), y = \\psi(t)$ (3) (Приклад 2: $x = \\cos t, y = \\sin t$) та **явно** $y = f(x)$ (4) (Приклад 3: $y = \\pm\\sqrt{1-x^2}$).',
        '**Означення 8–10 (класифікація, Приклади 4–5).** Лінія **алгебрична порядку $n$**, якщо $\\Phi(x, y)$ — многочлен степеня $n$; будь-яка неалгебрична лінія — **трансцендентна** (наприклад, $y = \\cos x$). Лінія **розпадається**, якщо $\\Phi = \\Phi_1\\Phi_2$ із $k_1, k_2 \\ge 1$ (Приклад 5: $(x^2+y^2-1)(x^2+y^2-4) = 0$ розпадається на два кола). Точки перетину двох ліній є розв’язками системи (5) $\\{\\Phi_1(x,y)=0, \\Phi_2(x,y)=0\\}$.',
      ],
      formulas: [
        {
          id: 'm15-f-plane-curve',
          label: 'Неявне (2), параметричне (3), явне (4) рівняння та розпад',
          latex:
            '\\Phi(x, y) = 0; \\qquad \\begin{cases} x = \\varphi(t), \\\\ y = \\psi(t); \\end{cases} \\qquad y = f(x); \\qquad \\Phi(x, y) = \\Phi_1(x, y)\\Phi_2(x, y).',
        },
      ],
      properties: [
        {
          id: 'm15-p-empty-trap',
          marker: 'Пастка:',
          text: 'Наявність алгебричного рівняння ще не гарантує непорожню криву: $x^2 + y^2 = -1$ задає **порожню множину** $\\varnothing$, а $x^2 + y^2 = 0$ — лише **одну точку** $(0; 0)$.',
          highlight: true,
        },
      ],
      proof: {
        title: 'Перехід від параметричного рівняння до неявного та розклад Прикладу 5',
        paragraphs: [
          'Для Прикладу 2 ($x = \\cos t$, $y = \\sin t$) підносимо обидва рівняння до квадрата й додаємо: $x^2 + y^2 = \\cos^2 t + \\sin^2 t = 1$ — отримуємо рівняння одиничного кола.',
          'У Прикладі 5 розкриваємо добуток $(x^2+y^2-1)(x^2+y^2-4) = (x^2+y^2)^2 - 5(x^2+y^2) + 4 = x^4 + 2x^2y^2 + y^4 - 5x^2 - 5y^2 + 4$.',
        ],
        formulas: [
          {
            id: 'm15-pf-split',
            label: 'Розпад кривої 4-го порядку на два кола',
            latex:
              '(x^2 + y^2 - 1)(x^2 + y^2 - 4) = 0 \\iff x^2 + y^2 = 1 \\;\\text{ або }\\; x^2 + y^2 = 4.',
          },
        ],
      },
    },
    {
      id: 'm15-surfaces-cyl-cone',
      number: '5.4',
      title: 'Рівняння поверхні, циліндричні та конічні поверхні (Означення 11–15, Теореми 1–2)',
      paragraphs: [
        '**Означення 11–12 і Приклад 6.** У $\\mathbb{R}^3$ рівняння $\\Phi(x, y, z) = 0$ (6) задає **поверхню** $S$ ($x^2+y^2+z^2=0$ — точка $O$, $= -1$ — $\\varnothing$, $= 1$ — одинична сфера). **Лінія в $\\mathbb{R}^3$** задається як перетин двох поверхонь системою (7).',
        '**Означення 13, Теорема 1 і Приклад 7 (циліндр).** Довільне рівняння $F(x, y) = 0$ (що **не містить $z$**) визначає в $\\mathbb{R}^3$ **циліндричну поверхню** з твірною, паралельною осі $Oz$ (зокрема, $x^2 + y^2 = 1$ — круговий циліндр радіуса $1$).',
        '**Означення 14–15 і Теорема 2 (конус).** Функція $F(x, y, z)$ називається **однорідною степеня $n$**, якщо $F(kx, ky, kz) = k^n F(x, y, z)$ для всіх $k \\in \\mathbb{R}$. Рівняння $F(x, y, z) = 0$ з однорідною функцією $F$ визначає **конічну поверхню** з вершиною в початку координат $O$.',
      ],
      formulas: [
        {
          id: 'm15-f-cyl-cone',
          label: 'Циліндр (Теорема 1), однорідність і конус (Теорема 2)',
          latex:
            'F(x, y) = 0 \\;(\\text{циліндр} \\parallel Oz); \\qquad F(kx, ky, kz) = k^n F(x, y, z) \\implies F(x, y, z) = 0 \\;(\\text{конус з вершиною } O).',
        },
      ],
      properties: [
        {
          id: 'm15-p-cyl-trap',
          marker: 'Пастка:',
          text: 'Одне й те саме рівняння $x^2 + y^2 = 1$ на площині $\\mathbb{R}^2$ задає **коло**, а у просторі $\\mathbb{R}^3$ — нескінченний **круговий циліндр** уздовж осі $Oz$!',
          highlight: true,
        },
      ],
      proof: {
        title: 'Доведення Теореми 2 про конічну поверхню (слайди 12–13)',
        paragraphs: [
          'Нехай $M_0(x_0, y_0, z_0) \\ne O$ належить поверхні $S$, тобто $F(x_0, y_0, z_0) = 0$. Візьмемо довільну точку $M(x, y, z)$ на прямій $OM_0$.',
          'Через колінеарність $\\overrightarrow{OM}$ і $\\overrightarrow{OM_0}$ існує $k \\in \\mathbb{R}$ таке, що $x = kx_0$, $y = ky_0$, $z = kz_0$. За однорідністю степеня $n$ маємо $F(x, y, z) = k^n F(x_0, y_0, z_0) = 0$, отже вся пряма $OM_0$ лежить на $S$.',
        ],
        formulas: [
          {
            id: 'm15-pf-cone',
            label: 'Перевірка належності всієї прямої OM₀ поверхні S',
            latex:
              'F(x, y, z) = F(kx_0, ky_0, kz_0) = k^n F(x_0, y_0, z_0) = k^n \\cdot 0 = 0 \\implies M \\in S.',
          },
        ],
      },
      interactiveLabId: 'm15-cyl-cone-lab',
      mission: {
        id: 'mis-m15-cone',
        title: 'Місія: досліди конічну поверхню',
        description:
          'Перемкніть лабораторію в режим «Конус» і виставте параметр розкриття a = 2, щоб побачити однорідну поверхню x² + y² − 4z² = 0.',
        conditions: {
          mode: { modeEquals: 'cone' },
          param: { equals: 2 },
        },
        successMessage:
          'Чудово! Рівняння x² + y² − 4z² = 0 однорідне степеня 2, тому кожна пряма через початок координат цілком лежить на конусі.',
      },
    },
    {
      id: 'm15-param-class-3d',
      number: '5.5',
      title: 'Параметричні рівняння і класифікація поверхонь та просторових ліній (Означення 16–21, Приклад 8)',
      paragraphs: [
        '**Означення 16–17 і Приклад 8.** **Просторова лінія** задається параметрично однією змінною $t$: $x = \\varphi(t), y = \\psi(t), z = \\chi(t)$ (за наявності оберненої $t = \\chi^{-1}(z)$ вона зводиться до перетину двох циліндричних поверхонь). **Поверхня** в $\\mathbb{R}^3$ задається параметрично двома параметрами $u, v$. У **Прикладі 8** одинична сфера параметризується сферичними кутами $\\varphi, \\theta$.',
        '**Означення 18–21 і перетин (слайди 14–15).** Поверхня називається **алгебричною порядку $n$**, якщо задається многочленом $F(x, y, z) = 0$ степеня $n$; просторова лінія алгебрична, якщо є перетином двох алгебричних поверхонь (інакше — **трансцендентна**). Точки перетину двох просторових ліній (8) утворюють систему з **4 рівнянь** із **3 невідомими**, яка зазвичай несумісна (прямі в просторі зазвичай мимобіжні). Предметом аналітичної геометрії є лінії та поверхні **не вище 2-го порядку**.',
      ],
      formulas: [
        {
          id: 'm15-f-param-3d',
          label: 'Параметричні рівняння лінії, поверхні та сфери (Приклад 8)',
          latex:
            'L:\\;\\begin{cases} x=\\varphi(t),\\\\ y=\\psi(t),\\\\ z=\\chi(t); \\end{cases} \\qquad S:\\;\\begin{cases} x=\\varphi(u,v),\\\\ y=\\psi(u,v),\\\\ z=\\chi(u,v); \\end{cases} \\qquad \\text{сфера: } \\begin{cases} x=\\cos\\varphi\\sin\\theta,\\\\ y=\\sin\\varphi\\sin\\theta,\\\\ z=\\cos\\theta. \\end{cases}',
        },
      ],
      properties: [
        {
          id: 'm15-p-param-dim',
          marker: 'Орієнтир:',
          text: 'Кількість параметрів дорівнює розмірності об’єкта: **1 параметр** ($t$) задає лінію, **2 параметри** ($u, v$) — поверхню!',
        },
      ],
      proof: {
        title: 'Перевірка параметризації одиничної сфери (Приклад 8)',
        paragraphs: [
          'Підставимо $x = \\cos\\varphi\\sin\\theta$, $y = \\sin\\varphi\\sin\\theta$, $z = \\cos\\theta$ у ліву частину рівняння одиничної сфери $x^2 + y^2 + z^2 = 1$:',
        ],
        formulas: [
          {
            id: 'm15-pf-sphere',
            label: 'Основна тригонометрична тотожність двічі',
            latex:
              '\\cos^2\\varphi\\sin^2\\theta + \\sin^2\\varphi\\sin^2\\theta + \\cos^2\\theta = \\sin^2\\theta(\\cos^2\\varphi + \\sin^2\\varphi) + \\cos^2\\theta = \\sin^2\\theta + \\cos^2\\theta = 1.',
          },
        ],
      },
    },
  ],
  cheatSheet: [
    {
      id: 'm15-cs1',
      given: 'Відстань між двома точками',
      formulaLatex: '\\rho(M_1, M_2) = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}',
      tip: 'Для ℝ² відкидається координата z',
      anchorId: 'm15-coords-distance',
    },
    {
      id: 'm15-cs2',
      given: 'Поділ відрізка |AM|/|MB| = λ/μ',
      formulaLatex: 'M = \\frac{\\mu A + \\lambda B}{\\lambda + \\mu}, \\qquad \\text{середина: } \\frac{A + B}{2}',
      tip: 'Коефіцієнти перехресні: μ при A, λ при B',
      anchorId: 'm15-coords-distance',
    },
    {
      id: 'm15-cs3',
      given: 'Полярні координати (ρ, φ)',
      formulaLatex: 'x = \\rho\\cos\\varphi, \\quad y = \\rho\\sin\\varphi, \\quad \\rho = \\sqrt{x^2 + y^2}',
      tip: 'При x < 0 до arctg(y/x) додайте π',
      anchorId: 'm15-polar-cyl-sph',
    },
    {
      id: 'm15-cs4',
      given: 'Сферичні координати (ρ, φ, θ)',
      formulaLatex: 'x = \\rho\\sin\\theta\\cos\\varphi, \\; y = \\rho\\sin\\theta\\sin\\varphi, \\; z = \\rho\\cos\\theta',
      tip: 'θ — кут між +Oz і OM',
      anchorId: 'm15-polar-cyl-sph',
    },
    {
      id: 'm15-cs5',
      given: 'Циліндр і конус у ℝ³',
      formulaLatex: 'F(x, y) = 0 \\;(\\parallel Oz); \\qquad F(kx, ky, kz) = k^n F(x, y, z) \\;(\\text{конус})',
      tip: 'Відсутність z означає циліндр уздовж Oz',
      anchorId: 'm15-surfaces-cyl-cone',
    },
    {
      id: 'm15-cs6',
      given: 'Кількість параметрів',
      formulaLatex: '\\text{лінія: } 1 \\text{ параметр } (t); \\qquad \\text{поверхня: } 2 \\text{ параметри } (u, v)',
      tip: 'Перетин двох просторових ліній — 4 рівняння з 3 невідомими',
      anchorId: 'm15-param-class-3d',
    },
  ],
  examples: [
    {
      id: 'ex-15-1-basic',
      subtopicId: '5.1',
      subtopicTitle: 'Відстань, центр тяжіння та поділ відрізка',
      level: 'basic',
      title: 'Відстань між точками та середина відрізка',
      statement:
        'Знайдіть відстань $\\rho(A, B)$ та координати середини $M$ відрізка $[A, B]$ для $A(1;\\; 2;\\; 0)$ та $B(4;\\; 6;\\; 0)$.',
      givens: [
        { id: 'g1', symbolLatex: 'A', valueLatex: '(1;\\, 2;\\, 0)', color: 'blue' },
        { id: 'g2', symbolLatex: 'B', valueLatex: '(4;\\, 6;\\, 0)', color: 'emerald' },
      ],
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Обчислюємо відстань ρ(A, B)',
          prompt: 'За формулою (1) знайдіть $\\rho(A, B)$:',
          interaction: {
            type: 'numeric',
            label: '$\\rho(A, B) =$',
            expected: 5,
            placeholder: 'Число',
          },
          hint: '$\\sqrt{(4 - 1)^2 + (6 - 2)^2 + 0^2} = \\sqrt{9 + 16} = 5$.',
          why: 'Різниці координат утворюють єгипетський трикутник $(3; 4; 5)$.',
          resultFormula: '\\rho(A, B) = \\sqrt{9 + 16} = 5',
          visualStep: 1,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Знаходимо координати середини M',
          prompt: 'Заповніть $x_M$ та $y_M$ (при $\\lambda = \\mu$):',
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: 'x_M =' },
              { id: 'b1', kind: 'blank', blankId: 'xm', placeholder: 'x_M', expected: ['2.5', '5/2'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\qquad y_M =' },
              { id: 'b2', kind: 'blank', blankId: 'ym', placeholder: 'y_M', expected: ['4'], color: 'emerald', width: 'sm' },
            ],
          },
          hint: '$x_M = (1 + 4)/2 = 2.5$; $y_M = (2 + 6)/2 = 4$.',
          why: 'Середина відрізка — це середнє арифметичне координат його кінців.',
          resultFormula: 'M(2.5;\\; 4;\\; 0)',
          visualStep: 1,
        },
      ],
      finalAnswer: '$\\rho(A, B) = 5$, середина $M(2.5;\\; 4;\\; 0)$.',
      visual: {
        dimension: '2d',
        caption: 'Відрізок AB між A(1; 2) і B(4; 6) має довжину 5 і середину (2.5; 4).',
        scene: {
          kind: '2d-line-two-points',
          x1: 1,
          y1: 2,
          x2: 4,
          y2: 6,
          aIntercept: -0.5,
          bIntercept: 0.67,
        },
      },
    },
    {
      id: 'ex-15-1-practical',
      subtopicId: '5.1',
      subtopicTitle: 'Відстань, центр тяжіння та поділ відрізка',
      level: 'practical',
      title: 'Поділ відрізка у відношенні 2:1 та центр тяжіння',
      statement:
        'Знайдіть координати точки $M$, що ділить відрізок $[A, B]$ між $A(1;\\, 2;\\, 3)$ і $B(4;\\, 8;\\, 6)$ у відношенні $|AM| : |MB| = 2 : 1$, а також центр тяжіння точок $M_1(0; 0)$ ($m_1 = 2$) і $M_2(6; 0)$ ($m_2 = 1$).',
      givens: [
        { id: 'g1', symbolLatex: 'A,\\; B', valueLatex: '(1;2;3),\\; (4;8;6)', color: 'blue' },
        { id: 'g2', symbolLatex: '\\lambda : \\mu', valueLatex: '2 : 1', color: 'emerald' },
      ],
      step0Plan: {
        prompt: 'Як правильно підставити $\\lambda = 2, \\mu = 1$ у формулу поділу відрізка?',
        options: [
          {
            id: 'a',
            text: 'Помножити $A$ на $\\mu = 1$, $B$ на $\\lambda = 2$ та поділити на $\\lambda + \\mu = 3$: $M = \\frac{1}{3}A + \\frac{2}{3}B$',
          },
          {
            id: 'b',
            text: 'Помножити $A$ на $2$, $B$ на $1$ і поділити на $2$',
          },
          {
            id: 'c',
            text: 'Взяти просте середнє $(A + B)/2$',
          },
        ],
        correctId: 'a',
        hint: 'Точка $M$ знаходиться ближче до $B$ (бо $|AM| = 2|MB|$), тож більша вага ($2/3$) має стояти при $B$.',
        explanation:
          'Вагові коефіцієнти завжди перехресні: $\\mu/(\\lambda+\\mu)$ при $A$ та $\\lambda/(\\lambda+\\mu)$ при $B$.',
      },
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Обчислюємо всі три координати точки M',
          prompt: 'За формулою $M = \\frac{1}{3}A + \\frac{2}{3}B$ знайдіть $(x, y, z)$:',
          predictVisual: {
            prompt:
              'Коли точка $M$ ділить $[A, B]$ у відношенні $2 : 1$ від $A$ до $B$, до якого кінця вона розташована ближче?',
            options: [
              { id: 'a', text: 'Ближче до точки $B$ (у $2$ рази ближче, ніж до $A$)' },
              { id: 'b', text: 'Ближче до точки $A$' },
            ],
            correctId: 'a',
            explanation: '$|AM| = 2|MB|$, отже точка $M$ удвічі ближча до $B$.',
          },
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: 'x=' },
              { id: 'b1', kind: 'blank', blankId: 'x', placeholder: 'x', expected: ['3'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\; y=' },
              { id: 'b2', kind: 'blank', blankId: 'y', placeholder: 'y', expected: ['6'], color: 'emerald', width: 'sm' },
              { id: 'm3', kind: 'math', latex: ',\\; z=' },
              { id: 'b3', kind: 'blank', blankId: 'z', placeholder: 'z', expected: ['5'], color: 'amber', width: 'sm' },
            ],
          },
          hint: '$x = (1 + 8)/3 = 3$; $y = (2 + 16)/3 = 6$; $z = (3 + 12)/3 = 5$.',
          why: 'Перевірка: $|AM| = \\sqrt{4+16+4} = 2\\sqrt{6}$, $|MB| = \\sqrt{1+4+1} = \\sqrt{6}$, отже $|AM|/|MB| = 2$.',
          resultFormula: 'M(3;\\; 6;\\; 5)',
          visualStep: 1,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Знаходимо абсцису центра тяжіння',
          prompt: 'Для $M_1(0; 0)$ із масою $m_1 = 2$ і $M_2(6; 0)$ із масою $m_2 = 1$ знайдіть $x_c$:',
          interaction: {
            type: 'numeric',
            label: '$x_c =$',
            expected: 2,
            placeholder: 'Число',
          },
          hint: '$x_c = \\frac{2\\cdot 0 + 1\\cdot 6}{2 + 1} = \\frac{6}{3} = 2$.',
          why: 'Центр тяжіння завжди зміщений до масивнішої точки $M_1$.',
          resultFormula: 'x_c = 2,\\; y_c = 0',
          visualStep: 1,
        },
      ],
      finalAnswer: 'Точка $M(3;\\; 6;\\; 5)$; центр тяжіння $C(2;\\; 0)$.',
      visual: {
        dimension: '2d',
        caption: 'Ілюстрація поділу відрізка: ваговий баланс на площині.',
        scene: {
          kind: '2d-line-two-points',
          x1: 1,
          y1: 2,
          x2: 4,
          y2: 8,
          aIntercept: 0,
          bIntercept: 0,
        },
      },
    },
    {
      id: 'ex-15-2-basic',
      subtopicId: '5.2',
      subtopicTitle: 'Полярні, циліндричні та сферичні координати',
      level: 'basic',
      title: 'Перехід між полярними та декартовими координатами',
      statement:
        'Точка має полярні координати $M(4;\\; \\pi/3)$. Знайдіть її декартову абсцису $x$ та полярний радіус $\\rho$ для точки $N(3;\\; 4)$.',
      givens: [
        { id: 'g1', symbolLatex: 'M(\\rho;\\varphi)', valueLatex: '(4;\\, \\pi/3)', color: 'blue' },
        { id: 'g2', symbolLatex: 'N(x;y)', valueLatex: '(3;\\, 4)', color: 'emerald' },
      ],
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Знаходимо декартову абсцису точки M',
          prompt: 'Обчисліть $x = \\rho\\cos(\\pi/3)$:',
          interaction: {
            type: 'numeric',
            label: '$x =$',
            expected: 2,
            placeholder: 'Число',
          },
          hint: '$\\cos(\\pi/3) = \\frac{1}{2}$, отже $x = 4 \\cdot \\frac{1}{2} = 2$.',
          why: 'Ордината дорівнює $y = 4\\sin(\\pi/3) = 2\\sqrt{3}$, тож $M(2;\\; 2\\sqrt{3})$.',
          resultFormula: 'x = 2,\\quad y = 2\\sqrt{3}',
          visualStep: 1,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Знаходимо полярний радіус точки N',
          prompt: 'Обчисліть $\\rho = \\sqrt{3^2 + 4^2}$:',
          interaction: {
            type: 'numeric',
            label: '$\\rho =$',
            expected: 5,
            placeholder: 'Число',
          },
          hint: '$\\sqrt{9 + 16} = \\sqrt{25} = 5$.',
          why: 'Полярний радіус завжди дорівнює відстані від точки до полюса $O$.',
          resultFormula: '\\rho = 5',
          visualStep: 1,
        },
      ],
      finalAnswer: 'Абсциса $x = 2$ ($y = 2\\sqrt{3}$); полярний радіус $\\rho = 5$.',
      visual: {
        dimension: '2d',
        caption: 'Промінь під кутом φ = 60° з радіусом ρ = 4 задає точку M(2; 2√3).',
        scene: {
          kind: '2d-coord-transform',
          phiDeg: 60,
          shiftA: 0,
          shiftB: 0,
          pointPrime: [4, 0],
        },
      },
    },
    {
      id: 'ex-15-2-practical',
      subtopicId: '5.2',
      subtopicTitle: 'Полярні, циліндричні та сферичні координати',
      level: 'practical',
      title: 'Сферичні координати точки в ℝ³',
      statement:
        'Точка має сферичні координати $M(\\rho = 4,\\; \\varphi = 0,\\; \\theta = \\pi/3)$. Знайдіть її декартові координати $z$ та $y$, і перевірте, що $x^2 + y^2 + z^2 = \\rho^2$.',
      givens: [
        { id: 'g1', symbolLatex: 'M(\\rho,\\varphi,\\theta)', valueLatex: '(4,\\; 0,\\; \\pi/3)', color: 'blue' },
      ],
      step0Plan: {
        prompt: 'Яку формулу застосовуємо для аплікати $z$ у сферичних координатах?',
        options: [
          { id: 'a', text: '$z = \\rho\\cos\\theta$, адже $\\theta$ — кут із віссю $+Oz$' },
          { id: 'b', text: '$z = \\rho\\sin\\theta$' },
          { id: 'c', text: '$z = \\rho\\cos\\varphi$' },
        ],
        correctId: 'a',
        hint: 'Проекція на $Oz$ дорівнює гіпотенузі $\\rho$, помноженій на косинус прилеглого кута $\\theta$.',
        explanation:
          'При $\\theta = 0$ точка лежить на $+Oz$ ($z = \\rho$), а при $\\theta = \\pi/2$ — у площині $xOy$ ($z = 0$).',
      },
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Знаходимо координати z та y',
          prompt: 'Обчисліть $z = 4\\cos(\\pi/3)$ і $y = 4\\sin(\\pi/3)\\sin 0$:',
          predictVisual: {
            prompt:
              'Сфера радіуса $\\rho = 4$ містить точку $M$. Чи лежить $M$ на верхній півсфері ($z > 0$)?',
            options: [
              { id: 'a', text: 'Так, оскільки $0 \\le \\theta = \\pi/3 < \\pi/2$, то $\\cos\\theta > 0$ і $z > 0$' },
              { id: 'b', text: 'Ні, точка лежить під площиною $xOy$' },
            ],
            correctId: 'a',
            explanation: 'Гострий кут $\\theta = 60^\\circ$ із $+Oz$ гарантує, що точка лежить у верхній півсфері.',
          },
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: 'z =' },
              { id: 'b1', kind: 'blank', blankId: 'z', placeholder: 'z', expected: ['2'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\qquad y =' },
              { id: 'b2', kind: 'blank', blankId: 'y', placeholder: 'y', expected: ['0'], color: 'emerald', width: 'sm' },
            ],
          },
          hint: '$z = 4\\cdot\\frac{1}{2} = 2$; $y = 4\\cdot\\frac{\\sqrt{3}}{2}\\cdot 0 = 0$.',
          why: 'Оскільки $x = 4\\sin(\\pi/3)\\cos 0 = 2\\sqrt{3}$, перевіряємо: $(2\\sqrt{3})^2 + 0^2 + 2^2 = 12 + 4 = 16 = \\rho^2$.',
          resultFormula: 'M(2\\sqrt{3};\\; 0;\\; 2)',
          visualStep: 1,
        },
      ],
      finalAnswer: '$M(2\\sqrt{3};\\; 0;\\; 2)$, перевірка: $12 + 0 + 4 = 16 = 4^2$.',
      visual: {
        dimension: '3d',
        caption: 'Сфера радіуса 4, на якій лежить точка M(2√3; 0; 2) при φ = 0, θ = π/3.',
        scene: {
          kind: '3d-surface',
          surfaceType: 'sphere',
          R: 4,
          showSlices: true,
        },
      },
    },
    {
      id: 'ex-15-3-basic',
      subtopicId: '5.3',
      subtopicTitle: 'Алгебричні лінії, циліндри та конуси',
      level: 'basic',
      title: 'Розпад алгебричної лінії 4-го порядку (Приклад 5 лекції)',
      statement:
        'Лінія $x^4 + y^4 + 2x^2y^2 - 5x^2 - 5y^2 + 4 = 0$ розпадається на два концентричні кола $(x^2 + y^2 - 1)(x^2 + y^2 - 4) = 0$. Знайдіть їхні радіуси $R_1 < R_2$.',
      givens: [
        { id: 'g1', symbolLatex: '\\Phi(x,y)', valueLatex: '(x^2+y^2-1)(x^2+y^2-4)=0', color: 'blue' },
      ],
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Прирівнюємо кожен множник до нуля',
          prompt: 'Запишіть радіуси $R_1$ (менше коло) та $R_2$ (більше коло):',
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: 'R_1 =' },
              { id: 'b1', kind: 'blank', blankId: 'r1', placeholder: 'R₁', expected: ['1'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\qquad R_2 =' },
              { id: 'b2', kind: 'blank', blankId: 'r2', placeholder: 'R₂', expected: ['2'], color: 'emerald', width: 'sm' },
            ],
          },
          hint: '$x^2 + y^2 = 1 \\implies R_1 = 1$; $x^2 + y^2 = 4 \\implies R_2 = 2$.',
          why: 'Добуток дорівнює нулю тоді й лише тоді, коли нулю дорівнює хоча б один із множників — крива розпадається на два кола.',
          resultFormula: 'R_1 = 1, \\qquad R_2 = 2',
          visualStep: 1,
        },
      ],
      finalAnswer: 'Два концентричні кола з радіусами $R_1 = 1$ та $R_2 = 2$.',
      visual: {
        dimension: '2d',
        caption: 'Більше коло розпаду x² + y² = 4 (радіус R₂ = 2) із центром у початку координат.',
        scene: {
          kind: '2d-circle',
          a: 0,
          b: 0,
          R: 2,
        },
      },
    },
    {
      id: 'ex-15-3-practical',
      subtopicId: '5.3',
      subtopicTitle: 'Алгебричні лінії, циліндри та конуси',
      level: 'practical',
      title: 'Однорідність і конічна поверхня (Теорема 2)',
      statement:
        'Перевірте, що поверхня $F(x, y, z) = x^2 + y^2 - z^2 = 0$ є конічною поверхнею (знайдіть степінь однорідності $n$), і обчисліть $F(6; 8; 10)$ для масштабованої точки $(3; 4; 5)$.',
      givens: [
        { id: 'g1', symbolLatex: 'F(x,y,z)', valueLatex: 'x^2 + y^2 - z^2', color: 'blue' },
        { id: 'g2', symbolLatex: 'M_0', valueLatex: '(3;\\, 4;\\, 5)', color: 'emerald' },
      ],
      step0Plan: {
        prompt: 'Як за Теоремою 2 довести, що рівняння задає конічну поверхню з вершиною в $O$?',
        options: [
          {
            id: 'a',
            text: 'Підставити $(kx, ky, kz)$ у $F$ і перевірити, що $F(kx, ky, kz) = k^n F(x, y, z)$ для всіх $k \\in \\mathbb{R}$',
          },
          {
            id: 'b',
            text: 'Переконатися, що змінна $z$ відсутня в рівнянні',
          },
          {
            id: 'c',
            text: 'Перевірити, що точка $(0; 0; 1)$ належить поверхні',
          },
        ],
        correctId: 'a',
        hint: 'Відсутність $z$ задає **циліндр** (Теорема 1), а **однорідність** — **конус** (Теорема 2).',
        explanation:
          'Оскільки кожен доданок має сумарний степінь $2$, $F(kx, ky, kz) = k^2 F(x, y, z)$, отже вся пряма $OM_0$ лежить на конусі.',
      },
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Визначаємо степінь однорідності n та значення F(6; 8; 10)',
          prompt: 'Заповніть степінь однорідності $n$ і значення $F(6; 8; 10)$:',
          predictVisual: {
            prompt:
              'Оскільки точка $M_0(3; 4; 5)$ лежить на конусі $x^2 + y^2 - z^2 = 0$, де лежить точка $M(6; 8; 10) = 2M_0$?',
            options: [
              { id: 'a', text: 'На тій самій твірній прямій конуса ($F = 0$)' },
              { id: 'b', text: 'Поза конусом' },
            ],
            correctId: 'a',
            explanation: 'Будь-яка точка прямої $OM_0$ належить конічній поверхні.',
          },
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: 'n =' },
              { id: 'b1', kind: 'blank', blankId: 'n', placeholder: 'n', expected: ['2'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\qquad F(6; 8; 10) =' },
              { id: 'b2', kind: 'blank', blankId: 'f', placeholder: 'F', expected: ['0'], color: 'emerald', width: 'sm' },
            ],
          },
          hint: '$F(kx,ky,kz) = k^2(x^2+y^2-z^2)$, а $6^2 + 8^2 - 10^2 = 36 + 64 - 100 = 0$.',
          why: 'Обидві точки $(3;4;5)$ і $(6;8;10)$ лежать на одній твірній прямій конуса.',
          resultFormula: 'n = 2, \\qquad F(6; 8; 10) = 0',
          visualStep: 1,
        },
      ],
      finalAnswer: 'Однорідна функція степеня $n = 2$, $F(6; 8; 10) = 0$ (конічна поверхня).',
      visual: {
        dimension: '3d',
        caption: 'Круговий конус x² + y² − z² = 0: кожна пряма через вершину O цілком лежить на поверхні.',
        scene: {
          kind: '3d-surface',
          surfaceType: 'cone',
          a: 1,
          b: 1,
          c: 1,
          showSlices: true,
        },
      },
    },
  ],
  quiz: [
    {
      id: 'q-m15-1',
      moduleId: 'mod15',
      type: 'choice',
      prompt: 'Яку геометричну фігуру в просторі $\\mathbb{R}^3$ задає рівняння $x^2 + y^2 = 1$ (Приклад 7 лекції)?',
      options: [
        { id: 'a', text: 'Круговий циліндр радіуса $1$ із твірною, паралельною осі $Oz$' },
        { id: 'b', text: 'Одиничне коло у площині $xOy$' },
        { id: 'c', text: 'Одиничну сферу з центром у $O$' },
        { id: 'd', text: 'Круговий конус' },
      ],
      correctId: 'a',
      explanation: 'За Теоремою 1 рівняння $F(x, y) = 0$ без $z$ задає в $\\mathbb{R}^3$ циліндричну поверхню з твірною $\\parallel Oz$.',
      theoryModuleId: 'mod15',
      theoryAnchorId: 'm15-surfaces-cyl-cone',
      theoryLinkLabel: 'Циліндричні поверхні',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Яку множину задає рівняння $x^2 + y^2 + z^2 = -1$ у $\\mathbb{R}^3$ (Приклад 6)?',
          options: [
            { id: 'a', text: 'Порожню множину $\\varnothing$' },
            { id: 'b', text: 'Точку $O(0; 0; 0)$' },
            { id: 'c', text: 'Одиничну сферу' },
          ],
          correctId: 'a',
          explanation: 'Сума квадратів дійсних чисел невід’ємна, тому не може дорівнювати $-1$.',
        },
        {
          variantId: 'v2',
          prompt: 'Скільки параметрів потрібно, щоб задати **поверхню** та **лінію** параметрично в $\\mathbb{R}^3$?',
          options: [
            { id: 'a', text: 'Поверхня — $2$ параметри ($u, v$); лінія — $1$ параметр ($t$)' },
            { id: 'b', text: 'Поверхня — $1$ параметр; лінія — $2$ параметри' },
            { id: 'c', text: 'Обидва об’єкти потребують $3$ параметри' },
          ],
          correctId: 'a',
          explanation: 'Означення 16–17: лінія одновимірна (1 параметр $t$), поверхня двовимірна (2 параметри $u, v$).',
        },
      ],
    },
    {
      id: 'q-m15-2',
      moduleId: 'mod15',
      type: 'numeric',
      prompt: 'Знайдіть відстань $\\rho(A, B)$ між точками $A(1; -2; 1)$ і $B(4; 2; 1)$.',
      inputLabel: '$\\rho(A, B) =$',
      expected: 5,
      placeholder: 'Число',
      checkpoint: {
        label: 'Проміжний крок: різниця координат $x_B - x_A$',
        placeholder: 'Число',
        expected: ['3'],
        numericExpected: 3,
        methodErrorHint: '$x_B - x_A = 4 - 1 = 3$.',
      },
      explanation: '$\\rho(A, B) = \\sqrt{3^2 + 4^2 + 0^2} = 5$.',
      theoryModuleId: 'mod15',
      theoryAnchorId: 'm15-coords-distance',
      theoryLinkLabel: 'Відстань між точками',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Знайдіть відстань $\\rho(A, B)$ між точками $A(0; 1; 2)$ і $B(0; 4; 6)$.',
          inputLabel: '$\\rho(A, B) =$',
          expected: 5,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: різниця координат $y_B - y_A$',
            placeholder: 'Число',
            expected: ['3'],
            numericExpected: 3,
            methodErrorHint: '$y_B - y_A = 4 - 1 = 3$.',
          },
          explanation: '$\\rho(A, B) = \\sqrt{0^2 + 3^2 + 4^2} = 5$.',
        },
        {
          variantId: 'v2',
          prompt: 'Знайдіть відстань $\\rho(A, B)$ між точками $A(-1; 3; 0)$ і $B(5; 11; 0)$.',
          inputLabel: '$\\rho(A, B) =$',
          expected: 10,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: різниця координат $x_B - x_A$',
            placeholder: 'Число',
            expected: ['6'],
            numericExpected: 6,
            methodErrorHint: '$x_B - x_A = 5 - (-1) = 6$.',
          },
          explanation: '$\\rho(A, B) = \\sqrt{6^2 + 8^2 + 0^2} = 10$.',
        },
      ],
    },
    {
      id: 'q-m15-3',
      moduleId: 'mod15',
      type: 'numeric',
      prompt: 'Точка $M$ ділить відрізок $[A, B]$ між $A(0; 0)$ і $B(9; 6)$ у відношенні $|AM|/|MB| = 2/1$ ($\\lambda = 2, \\mu = 1$). Знайдіть абсцису $x_M$.',
      inputLabel: '$x_M =$',
      expected: 6,
      placeholder: 'Число',
      checkpoint: {
        label: 'Проміжний крок: сума $\\lambda + \\mu$',
        placeholder: 'Число',
        expected: ['3'],
        numericExpected: 3,
        methodErrorHint: '$\\lambda + \\mu = 2 + 1 = 3$.',
      },
      explanation: '$x_M = \\frac{\\mu x_A + \\lambda x_B}{\\lambda + \\mu} = \\frac{1\\cdot 0 + 2\\cdot 9}{3} = 6$.',
      theoryModuleId: 'mod15',
      theoryAnchorId: 'm15-coords-distance',
      theoryLinkLabel: 'Поділ відрізка',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Точка $M$ ділить відрізок $[A, B]$ між $A(1; 2)$ і $B(7; 8)$ у відношенні $\\lambda = 1, \\mu = 2$. Знайдіть $x_M$.',
          inputLabel: '$x_M =$',
          expected: 3,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: сума $\\lambda + \\mu$',
            placeholder: 'Число',
            expected: ['3'],
            numericExpected: 3,
            methodErrorHint: '$\\lambda + \\mu = 1 + 2 = 3$.',
          },
          explanation: '$x_M = \\frac{2\\cdot 1 + 1\\cdot 7}{3} = \\frac{9}{3} = 3$.',
        },
        {
          variantId: 'v2',
          prompt: 'Точка $M$ ділить відрізок $[A, B]$ між $A(2; 0)$ і $B(10; 4)$ у відношенні $\\lambda = 3, \\mu = 1$. Знайдіть $x_M$.',
          inputLabel: '$x_M =$',
          expected: 8,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: сума $\\lambda + \\mu$',
            placeholder: 'Число',
            expected: ['4'],
            numericExpected: 4,
            methodErrorHint: '$\\lambda + \\mu = 3 + 1 = 4$.',
          },
          explanation: '$x_M = \\frac{1\\cdot 2 + 3\\cdot 10}{4} = \\frac{32}{4} = 8$.',
        },
      ],
    },
    {
      id: 'q-m15-4',
      moduleId: 'mod15',
      type: 'numeric',
      prompt: 'Знайдіть абсцису $x_c$ центра тяжіння системи точок $M_1(0; 0)$ ($m_1 = 3$) та $M_2(8; 4)$ ($m_2 = 1$).',
      inputLabel: '$x_c =$',
      expected: 2,
      placeholder: 'Число',
      checkpoint: {
        label: 'Проміжний крок: сумарна маса $m = m_1 + m_2$',
        placeholder: 'Число',
        expected: ['4'],
        numericExpected: 4,
        methodErrorHint: '$m = 3 + 1 = 4$.',
      },
      explanation: '$x_c = \\frac{3\\cdot 0 + 1\\cdot 8}{4} = 2$.',
      theoryModuleId: 'mod15',
      theoryAnchorId: 'm15-coords-distance',
      theoryLinkLabel: 'Центр тяжіння',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Знайдіть абсцису $x_c$ центра тяжіння $M_1(2; 0)$ ($m_1 = 1$) та $M_2(6; 4)$ ($m_2 = 3$).',
          inputLabel: '$x_c =$',
          expected: 5,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: сумарна маса $m = m_1 + m_2$',
            placeholder: 'Число',
            expected: ['4'],
            numericExpected: 4,
            methodErrorHint: '$m = 1 + 3 = 4$.',
          },
          explanation: '$x_c = \\frac{1\\cdot 2 + 3\\cdot 6}{4} = \\frac{20}{4} = 5$.',
        },
        {
          variantId: 'v2',
          prompt: 'Знайдіть абсцису $x_c$ центра тяжіння $M_1(1; 1)$ ($m_1 = 2$) та $M_2(11; 6)$ ($m_2 = 3$).',
          inputLabel: '$x_c =$',
          expected: 7,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: сумарна маса $m = m_1 + m_2$',
            placeholder: 'Число',
            expected: ['5'],
            numericExpected: 5,
            methodErrorHint: '$m = 2 + 3 = 5$.',
          },
          explanation: '$x_c = \\frac{2\\cdot 1 + 3\\cdot 11}{5} = \\frac{35}{5} = 7$.',
        },
      ],
    },
    {
      id: 'q-m15-5',
      moduleId: 'mod15',
      type: 'numeric',
      prompt: 'Знайдіть полярний радіус $\\rho$ точки з декартовими координатами $(3; 4)$.',
      inputLabel: '$\\rho =$',
      expected: 5,
      placeholder: 'Число',
      explanation: '$\\rho = \\sqrt{3^2 + 4^2} = 5$.',
      theoryModuleId: 'mod15',
      theoryAnchorId: 'm15-polar-cyl-sph',
      theoryLinkLabel: 'Полярні координати',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Знайдіть полярний радіус $\\rho$ точки $(6; 8)$.',
          inputLabel: '$\\rho =$',
          expected: 10,
          placeholder: 'Число',
          explanation: '$\\rho = \\sqrt{36 + 64} = 10$.',
        },
        {
          variantId: 'v2',
          prompt: 'Знайдіть сферичний радіус $\\rho$ точки $(1; 2; 2)$ у $\\mathbb{R}^3$.',
          inputLabel: '$\\rho =$',
          expected: 3,
          placeholder: 'Число',
          explanation: '$\\rho = \\sqrt{1^2 + 2^2 + 2^2} = \\sqrt{9} = 3$.',
        },
      ],
    },
    {
      id: 'q-m15-6',
      moduleId: 'mod15',
      type: 'choice',
      prompt: 'Яка з функцій є **однорідною** (отже $F(x, y, z) = 0$ задає конічну поверхню за Теоремою 2)?',
      options: [
        { id: 'a', text: '$F(x, y, z) = x^2 + y^2 - 4z^2$' },
        { id: 'b', text: '$F(x, y, z) = x^2 + y^2 - 1$' },
        { id: 'c', text: '$F(x, y, z) = x^2 + y^2 + z^2 - 9$' },
        { id: 'd', text: '$F(x, y, z) = x^2 - y + z$' },
      ],
      correctId: 'a',
      explanation: 'Лише у $x^2 + y^2 - 4z^2$ усі доданки мають однаковий степінь $2$: $F(kx,ky,kz) = k^2 F(x,y,z)$.',
      theoryModuleId: 'mod15',
      theoryAnchorId: 'm15-surfaces-cyl-cone',
      theoryLinkLabel: 'Однорідність і конуси',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Яка з плоских кривих є **трансцендентною** (Означення 9)?',
          options: [
            { id: 'a', text: '$y = \\cos x$' },
            { id: 'b', text: '$x^2 + y^2 = 1$' },
            { id: 'c', text: '$x^2 + y^2 + 2xy - 1 = 0$' },
          ],
          correctId: 'a',
          explanation: '$y = \\cos x$ не є многочленом від $x$ і $y$, тому це трансцендентна лінія (Приклад 4).',
        },
        {
          variantId: 'v2',
          prompt: 'Скільки рівнянь і невідомих містить система (8) для знаходження перетину двох просторових ліній?',
          options: [
            { id: 'a', text: '$4$ рівняння з $3$ невідомими (зазвичай несумісна)' },
            { id: 'b', text: '$2$ рівняння з $3$ невідомими' },
            { id: 'c', text: '$3$ рівняння з $3$ невідомими' },
          ],
          correctId: 'a',
          explanation: 'Кожна просторова лінія задається парою поверхонь, тож разом маємо $4$ рівняння на $(x, y, z)$.',
        },
      ],
    },
    {
      id: 'q-m15-7',
      moduleId: 'mod15',
      type: 'choice',
      prompt: 'На рисунку зображено коло $x^2 + y^2 = 4$ у $\\mathbb{R}^2$. Визначте його параметричне рівняння:',
      visual: {
        dimension: '2d',
        caption: 'Коло з центром O(0; 0) і радіусом R = 2.',
        scene: {
          kind: '2d-circle',
          a: 0,
          b: 0,
          R: 2,
        },
      },
      options: [
        { id: 'a', text: '$x = 2\\cos t,\\; y = 2\\sin t$' },
        { id: 'b', text: '$x = \\cos t,\\; y = \\sin t$' },
        { id: 'c', text: '$x = 4\\cos t,\\; y = 4\\sin t$' },
      ],
      correctId: 'a',
      explanation: '$x^2 + y^2 = 4(\\cos^2 t + \\sin^2 t) = 4$, що дає коло радіуса $2$.',
      theoryModuleId: 'mod15',
      theoryAnchorId: 'm15-plane-curves',
      theoryLinkLabel: 'Параметричні рівняння',
      variants: [
        {
          variantId: 'v1',
          prompt: 'На рисунку промінь утворює кут $\\varphi = 90^\\circ$ з віссю $Ox$, а точка лежить на відстані $\\rho = 3$ від $O$. Які її декартові координати?',
          visual: {
            dimension: '2d',
            caption: 'Полярні координати ρ = 3, φ = 90°.',
            scene: {
              kind: '2d-coord-transform',
              phiDeg: 90,
              shiftA: 0,
              shiftB: 0,
              pointPrime: [3, 0],
            },
          },
          options: [
            { id: 'a', text: '$(0; 3)$' },
            { id: 'b', text: '$(3; 0)$' },
            { id: 'c', text: '$(0; -3)$' },
          ],
          correctId: 'a',
          explanation: '$x = 3\\cos 90^\\circ = 0$, $y = 3\\sin 90^\\circ = 3$.',
        },
        {
          variantId: 'v2',
          prompt: 'Визначте рівняння зображеного кола без обчислень:',
          visual: {
            dimension: '2d',
            caption: 'Одиничне коло з центром у початку координат.',
            scene: {
              kind: '2d-circle',
              a: 0,
              b: 0,
              R: 1,
            },
          },
          options: [
            { id: 'a', text: '$x^2 + y^2 = 1$' },
            { id: 'b', text: '$x^2 + y^2 = 0$' },
            { id: 'c', text: '$x^2 + y^2 = 4$' },
          ],
          correctId: 'a',
          explanation: 'Центр $(0; 0)$, радіус $R = 1 \\implies x^2 + y^2 = 1$.',
        },
      ],
    },
    {
      id: 'q-m15-8',
      moduleId: 'mod15',
      type: 'choice',
      prompt: 'Яке рівняння відповідає зображеній 3D-поверхні (круглий циліндр уздовж осі $Oz$)?',
      visual: {
        dimension: '3d',
        caption: 'Круговий циліндр радіуса 2 з віссю Oz.',
        scene: {
          kind: '3d-surface',
          surfaceType: 'cyl-circular',
          R: 2,
          showSlices: true,
        },
      },
      options: [
        { id: 'a', text: '$x^2 + y^2 = 4$' },
        { id: 'b', text: '$x^2 + y^2 + z^2 = 4$' },
        { id: 'c', text: '$x^2 + y^2 - z^2 = 0$' },
      ],
      correctId: 'a',
      explanation: 'Змінна $z$ відсутня — твірна паралельна осі $Oz$ (Теорема 1).',
      theoryModuleId: 'mod15',
      theoryAnchorId: 'm15-surfaces-cyl-cone',
      theoryLinkLabel: 'Циліндр і конус у ℝ³',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Яке рівняння задає зображену 3D-поверхню (конус із вершиною в $O$)?',
          visual: {
            dimension: '3d',
            caption: 'Круговий конус із вершиною в початку координат.',
            scene: {
              kind: '3d-surface',
              surfaceType: 'cone',
              a: 1,
              b: 1,
              c: 1,
              showSlices: true,
            },
          },
          options: [
            { id: 'a', text: '$x^2 + y^2 - z^2 = 0$' },
            { id: 'b', text: '$x^2 + y^2 = 1$' },
            { id: 'c', text: '$x^2 + y^2 + z^2 = 1$' },
          ],
          correctId: 'a',
          explanation: 'Однорідне рівняння 2-го степеня $x^2 + y^2 - z^2 = 0$ задає конічну поверхню (Теорема 2).',
        },
        {
          variantId: 'v2',
          prompt: 'Яке рівняння задає зображену 3D-поверхню (сфера радіуса $2$)?',
          visual: {
            dimension: '3d',
            caption: 'Сфера з центром у O(0; 0; 0) і радіусом 2.',
            scene: {
              kind: '3d-surface',
              surfaceType: 'sphere',
              R: 2,
              showSlices: true,
            },
          },
          options: [
            { id: 'a', text: '$x^2 + y^2 + z^2 = 4$' },
            { id: 'b', text: '$x^2 + y^2 = 4$' },
            { id: 'c', text: '$x^2 + y^2 - z^2 = 0$' },
          ],
          correctId: 'a',
          explanation: 'Усі точки на відстані $R = 2$ від $O$ задовольняють $x^2 + y^2 + z^2 = 4$.',
        },
      ],
    },
    {
      id: 'q-m15-9',
      moduleId: 'mod15',
      type: 'matching',
      prompt: 'Встановіть відповідність між поняттям (Лекції 4–5) та його формулою:',
      leftItems: [
        { id: 'l1', text: 'Полярні координати' },
        { id: 'l2', text: 'Сферичні координати' },
        { id: 'l3', text: 'Циліндрична поверхня $\\parallel Oz$' },
        { id: 'l4', text: 'Скалярний добуток (Лекція 4)' },
      ],
      rightItems: [
        { id: 'r1', text: '$F(x, y) = 0$' },
        { id: 'r2', text: '$x = \\rho\\cos\\varphi,\\; y = \\rho\\sin\\varphi$' },
        { id: 'r3', text: '$(\\vec{a}, \\vec{b}) = x_1x_2 + y_1y_2 + z_1z_2$' },
        { id: 'r4', text: '$z = \\rho\\cos\\theta$' },
      ],
      correctPairs: { l1: 'r2', l2: 'r4', l3: 'r1', l4: 'r3' },
      explanation: 'Узагальнення ключових формул систем координат і векторної алгебри.',
      theoryModuleId: 'mod15',
      theoryAnchorId: 'm15-polar-cyl-sph',
      theoryLinkLabel: 'Системи координат',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Встановіть відповідність між рівнянням у $\\mathbb{R}^3$ та поверхнею:',
          leftItems: [
            { id: 'l1', text: '$x^2 + y^2 = 1$' },
            { id: 'l2', text: '$x^2 + y^2 + z^2 = 1$' },
            { id: 'l3', text: '$x^2 + y^2 - z^2 = 0$' },
            { id: 'l4', text: '$x^2 + y^2 + z^2 = -1$' },
          ],
          rightItems: [
            { id: 'r1', text: 'Одинична сфера' },
            { id: 'r2', text: 'Порожня множина $\\varnothing$' },
            { id: 'r3', text: 'Круговий конус' },
            { id: 'r4', text: 'Круговий циліндр' },
          ],
          correctPairs: { l1: 'r4', l2: 'r1', l3: 'r3', l4: 'r2' },
          explanation: 'Базові приклади поверхонь зі слайдів 10–12 лекції.',
        },
        {
          variantId: 'v2',
          prompt: 'Встановіть відповідність між формулою та її назвою:',
          leftItems: [
            { id: 'l1', text: '$(A + B)/2$' },
            { id: 'l2', text: '$(\\mu A + \\lambda B)/(\\lambda + \\mu)$' },
            { id: 'l3', text: '$\\frac{1}{m}\\sum m_k M_k$' },
            { id: 'l4', text: '$\\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}$' },
          ],
          rightItems: [
            { id: 'r1', text: 'Центр тяжіння системи точок' },
            { id: 'r2', text: 'Середина відрізка' },
            { id: 'r3', text: 'Відстань на площині' },
            { id: 'r4', text: 'Поділ відрізка у відношенні $\\lambda/\\mu$' },
          ],
          correctPairs: { l1: 'r2', l2: 'r4', l3: 'r1', l4: 'r3' },
          explanation: 'Усі чотири метричні та афінні формули зі слайдів 3–4 лекції.',
        },
      ],
    },
    {
      id: 'q-m15-10',
      moduleId: 'mod15',
      type: 'find-error',
      prompt: 'Студент шукав точку $M$, що ділить відрізок між $A(0; 0)$ і $B(6; 0)$ у відношенні $|AM|/|MB| = 2/1$ ($\\lambda = 2, \\mu = 1$). Знайдіть помилку:',
      problemText: 'Обчислення $x_M$:',
      solutionSteps: [
        { id: 'st1', stepNum: '1', text: 'Записуємо ваги: $\\lambda = 2$, $\\mu = 1$, сума $\\lambda + \\mu = 3$.' },
        { id: 'st2', stepNum: '2', text: 'Підставляємо: $x_M = \\frac{2\\cdot x_A + 1\\cdot x_B}{3} = \\frac{2\\cdot 0 + 1\\cdot 6}{3} = 2$.' },
        { id: 'st3', stepNum: '3', text: 'Отримуємо точку $M(2; 0)$.' },
      ],
      errorStepId: 'st2',
      correction: 'У формулі поділу відрізка коефіцієнти перехресні: $\\mu = 1$ множиться на $x_A$, а $\\lambda = 2$ — на $x_B$: $x_M = \\frac{1\\cdot 0 + 2\\cdot 6}{3} = 4$.',
      explanation: 'У кроці 2 переплутано ваги $\\lambda$ і $\\mu$ біля $A$ та $B$.',
      theoryModuleId: 'mod15',
      theoryAnchorId: 'm15-coords-distance',
      theoryLinkLabel: 'Поділ відрізка',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Студент переводив точку $(-1; 0)$ із декартових у полярні координати. Знайдіть крок із помилкою:',
          problemText: 'Знаходження полярного кута $\\varphi$:',
          solutionSteps: [
            { id: 'st1', stepNum: '1', text: 'Обчислюємо радіус: $\\rho = \\sqrt{(-1)^2 + 0^2} = 1$.' },
            { id: 'st2', stepNum: '2', text: 'Підставляємо у $\\varphi = \\operatorname{arctg}(0 / (-1)) = \\operatorname{arctg}(0) = 0$.' },
            { id: 'st3', stepNum: '3', text: 'Записуємо відповідь $M(1; 0)$.' },
          ],
          errorStepId: 'st2',
          correction: 'Оскільки $x = -1 < 0$, точка лежить на від’ємній півосі $Ox$, тому потрібно додати $\\pi$: $\\varphi = 0 + \\pi = \\pi$.',
          explanation: 'Формула $\\operatorname{arctg}(y/x)$ не розрізняє протилежні чверті; при $x < 0$ додаємо $\\pi$.',
        },
        {
          variantId: 'v2',
          prompt: 'Знайдіть помилку в твердженні про рівняння $x^2 + y^2 = 9$ у просторі $\\mathbb{R}^3$:',
          problemText: 'Класифікація поверхні:',
          solutionSteps: [
            { id: 'st1', stepNum: '1', text: 'У рівнянні $x^2 + y^2 = 9$ відсутня змінна $z$.' },
            { id: 'st2', stepNum: '2', text: 'Отже, це рівняння задає в $\\mathbb{R}^3$ лише одне коло радіуса $3$ у площині $xOy$.' },
            { id: 'st3', stepNum: '3', text: 'Точка $(3; 0; 5)$ не належить цій множині.' },
          ],
          errorStepId: 'st2',
          correction: 'За Теоремою 1 у $\\mathbb{R}^3$ координата $z$ довільна, тому $x^2 + y^2 = 9$ задає нескінченний круговий циліндр із твірною $\\parallel Oz$, і точка $(3; 0; 5)$ йому належить.',
          explanation: 'Плоске коло в просторі отримується лише системою з площиною: $\\{x^2 + y^2 = 9,\\; z = 0\\}$.',
        },
      ],
    },
  ],
};
