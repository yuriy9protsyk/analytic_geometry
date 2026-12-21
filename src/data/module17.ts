import type { CourseModule } from '../types/course';

export const module17: CourseModule = {
  id: 'mod17',
  code: 'Лекція 8',
  shortTitle: 'Пряма в просторі',
  title: 'Лекція 8. Пряма лінія в просторі',
  subtitle:
    'Загальне, канонічне та параметричне рівняння прямої, кути й умови розташування прямих і площин, побудови, мимобіжні прямі та відстань між ними',
  intro:
    'Матеріал за конспектом **Лекції 8** (лектор — проф. Ільків В. С., доктор фіз.-мат. наук): усі форми рівняння прямої в $\\mathbb{R}^3$, перехід від загальної форми до канонічної через $[\\vec{n}_1, \\vec{n}_2]$, кути та умови паралельності/перпендикулярності/належності прямої й площини, в’язка прямих, перетин трьох площин і відрізка з площиною, типові побудови та відстань між мимобіжними прямими.',
  prerequisites: ['mod14', 'mod16'],
  entryCheck: [
    {
      id: 'ec-m17-1',
      prompt: 'Який вектор є нормальним до площини $\\pi: Ax + By + Cz + D = 0$ (Лекція 7)?',
      options: [
        { id: 'a', text: '$\\vec{n} = (A; B; C)$' },
        { id: 'b', text: '$\\vec{n} = (A; B; D)$' },
        { id: 'c', text: '$\\vec{n} = (-B; A; D)$' },
      ],
      correctId: 'a',
      explanation:
        'Коефіцієнти при $x, y, z$ дають нормаль $\\vec{n} = (A; B; C)$, яка задає напрям прямої $\\perp \\pi$ та використовується для знаходження напрямного вектора перетину двох площин.',
      recommendedModuleId: 'mod16',
    },
    {
      id: 'ec-m17-2',
      prompt: 'Яким вектором задається напрямний вектор $\\vec{q}$ прямої перетину двох непаралельних площин із нормалями $\\vec{n}_1$ і $\\vec{n}_2$ (Лекція 4)?',
      options: [
        { id: 'a', text: 'Векторним добутком $\\vec{q} = [\\vec{n}_1, \\vec{n}_2]$' },
        { id: 'b', text: 'Скалярним добутком $(\\vec{n}_1, \\vec{n}_2)$' },
        { id: 'c', text: 'Різницею $\\vec{n}_1 - \\vec{n}_2$' },
      ],
      correctId: 'a',
      explanation:
        'Пряма лежить в обох площинах, тому її напрямний вектор ортогональний і до $\\vec{n}_1$, і до $\\vec{n}_2$ — це саме $[\\vec{n}_1, \\vec{n}_2]$.',
      recommendedModuleId: 'mod14',
    },
  ],
  theoryBlocks: [
    {
      id: 'm17-line-forms',
      number: '8.1',
      title: 'Загальне, канонічне, через дві точки та параметричне рівняння прямої (Означення 1–4)',
      paragraphs: [
        '**Означення 1–2.** Система двох площин із неколінеарними нормалями $\\vec{n}_1, \\vec{n}_2$ утворює **загальне рівняння прямої** (1). Якщо відома точка $M_1(x_1, y_1, z_1)$ і **напрямний вектор** $\\vec{q} = (l, m, n)$, то з колінеарності $\\overrightarrow{M_1 M}$ і $\\vec{q}$ дістаємо **канонічне рівняння** (2). Перехід (1) $\\to$ (2): $\\vec{q} = [\\vec{n}_1, \\vec{n}_2]$, а $M_1$ — будь-який розв’язок системи (1).',
        '**Означення 3–4.** Через дві точки $M_1, M_2$ маємо $\\vec{q} = \\overrightarrow{M_1 M_2}$ (3). Прирівнявши кожен дріб у (2) до параметра $t \\in (-\\infty; +\\infty)$, отримуємо **параметричне рівняння** прямої (4).',
      ],
      formulas: [
        {
          id: 'm17-f-forms',
          label: 'Канонічне (2), через дві точки (3) і параметричне (4) рівняння',
          latex:
            '\\frac{x-x_1}{l} = \\frac{y-y_1}{m} = \\frac{z-z_1}{n}; \\qquad \\frac{x-x_1}{x_2-x_1} = \\frac{y-y_1}{y_2-y_1} = \\frac{z-z_1}{z_2-z_1}; \\qquad \\begin{cases} x = x_1 + lt, \\\\ y = y_1 + mt, \\\\ z = z_1 + nt. \\end{cases}',
        },
      ],
      properties: [
        {
          id: 'm17-p-zero-denom',
          marker: 'Пастка:',
          text: 'Якщо одна з компонент $\\vec{q}$ дорівнює $0$ (наприклад $n = 0$), запис $\\frac{z-z_1}{0}$ у канонічній формі є **умовним** і означає рівність $z = z_1$ (чисельник також нуль)!',
          highlight: true,
        },
      ],
      proof: {
        title: 'Перехід від загального (1) до канонічного (2) і параметричного (4)',
        paragraphs: [
          'Пряма $L = \\pi_1 \\cap \\pi_2$ належить одночасно обом площинам, тому її напрямний вектор $\\vec{q}$ перпендикулярний до обох неколінеарних нормалей $\\vec{n}_1$ і $\\vec{n}_2$, отже $\\vec{q} = [\\vec{n}_1, \\vec{n}_2] \\ne \\vec{0}$.',
          'Точка $M_1$ береться як будь-який розв’язок СЛАР (1) (наприклад, зафіксувавши одну координату). Прирівнявши дроби в (2) до $t$, миттєво отримуємо $x = x_1 + lt$, $y = y_1 + mt$, $z = z_1 + nt$.',
        ],
        formulas: [
          {
            id: 'm17-pf-forms',
            label: 'Векторний добуток нормалей',
            latex:
              '\\vec{q} = [\\vec{n}_1, \\vec{n}_2] = \\begin{vmatrix} \\vec{\\imath} & \\vec{\\jmath} & \\vec{k} \\\\ A_1 & B_1 & C_1 \\\\ A_2 & B_2 & C_2 \\end{vmatrix}.',
          },
        ],
      },
    },
    {
      id: 'm17-two-lines-angle',
      number: '8.2',
      title: 'Пучок прямих на площині, кут між прямими та умова компланарності (Означення 5–7)',
      paragraphs: [
        '**Пучок прямих (слайд 4).** Для двох непаралельних прямих на площині, що перетинаються в точці $S$, рівняння $\\alpha(A_1x+B_1y+C_1) + \\beta(A_2x+B_2y+C_2) = 0$ ($\\alpha^2 + \\beta^2 > 0$) задає довільну пряму з **пучка** із центром $S$.',
        '**Означення 5–7 (кут, паралельність, перпендикулярність).** Кут $\\varphi$ між прямими $L_1, L_2$ у просторі визначається кутом між їхніми напрямними векторами $\\vec{q}_1, \\vec{q}_2$. Паралельність: $l_1/l_2 = m_1/m_2 = n_1/n_2$. Перпендикулярність: $l_1l_2 + m_1m_2 + n_1n_2 = 0$.',
        '**Умова належності двох прямих одній площині (слайд 5).** Прямі $L_1(M_1, \\vec{q}_1)$ і $L_2(M_2, \\vec{q}_2)$ компланарні (перетинаються або паралельні) тоді й лише тоді, коли мішаний добуток $\\overrightarrow{M_1M_2}\\cdot\\vec{q}_1\\cdot\\vec{q}_2 = 0$.',
      ],
      formulas: [
        {
          id: 'm17-f-two-lines',
          label: 'Кут між прямими та умова їх компланарності',
          latex:
            '\\cos\\varphi = \\frac{l_1l_2 + m_1m_2 + n_1n_2}{\\sqrt{l_1^2+m_1^2+n_1^2}\\sqrt{l_2^2+m_2^2+n_2^2}}; \\qquad \\begin{vmatrix} x_2-x_1 & y_2-y_1 & z_2-z_1 \\\\ l_1 & m_1 & n_1 \\\\ l_2 & m_2 & n_2 \\end{vmatrix} = 0.',
        },
      ],
      properties: [
        {
          id: 'm17-p-copl-note',
          marker: 'Увага:',
          text: 'Якщо визначник компланарності $\\ne 0$, прямі гарантовано **мимобіжні** (не лежать в одній площині й не перетинаються)!',
          highlight: true,
        },
      ],
      proof: {
        title: 'Чому компланарність рівносильна нульовому визначнику',
        paragraphs: [
          'Якщо $L_1$ і $L_2$ лежать в одній площині, то і вектори $\\vec{q}_1, \\vec{q}_2$, і вектор $\\overrightarrow{M_1 M_2}$, що сполучає точки цих прямих, лежать у тій самій площині, тобто компланарні.',
          'За Теоремою 12 Лекції 4 це відбувається тоді й лише тоді, коли визначник із координат $\\overrightarrow{M_1 M_2}, \\vec{q}_1, \\vec{q}_2$ дорівнює нулю.',
        ],
        formulas: [
          {
            id: 'm17-pf-copl',
            label: 'Мішаний добуток трійки',
            latex: '\\overrightarrow{M_1 M_2} \\cdot \\vec{q}_1 \\cdot \\vec{q}_2 = 0.',
          },
        ],
      },
    },
    {
      id: 'm17-line-plane',
      number: '8.3',
      title: 'Пряма і площина: кут, паралельність, перпендикулярність, належність, в’язка прямих (Означення 8–11)',
      paragraphs: [
        '**Означення 8–9.** Кут $\\varphi$ між прямою $L(\\vec{q})$ і площиною $\\pi(\\vec{n})$ є доповняльним до кута $\\psi$ між $\\vec{q}$ і $\\vec{n}$ ($\\psi = \\pi/2 - \\varphi$), тому $\\sin\\varphi = |\\cos\\psi|$. **Паралельність** ($\\sin\\varphi = 0$): $Al + Bm + Cn = 0$. **Перпендикулярність** ($\\vec{q} \\parallel \\vec{n}$): $\\frac{A}{l} = \\frac{B}{m} = \\frac{C}{n}$.',
        '**Належність прямої до площини і в’язка прямих (слайд 7, Означення 10–11).** Пряма $L(M_1, \\vec{q})$ цілком лежить у $\\pi$, коли $M_1 \\in \\pi$ ($Ax_1+By_1+Cz_1+D=0$) і $\\vec{q} \\perp \\vec{n}$ ($Al+Bm+Cn=0$). Сукупність усіх прямих через точку $M_1$ утворює **в’язку прямих** ($l^2 + m^2 + n^2 > 0$).',
      ],
      formulas: [
        {
          id: 'm17-f-lp',
          label: 'Кут sin φ та умова належності прямої до площини',
          latex:
            '\\sin\\varphi = \\frac{|Al + Bm + Cn|}{\\sqrt{A^2+B^2+C^2}\\sqrt{l^2+m^2+n^2}}; \\qquad L \\subset \\pi \\iff \\begin{cases} Ax_1 + By_1 + Cz_1 + D = 0, \\\\ Al + Bm + Cn = 0. \\end{cases}',
        },
      ],
      properties: [
        {
          id: 'm17-p-sincos-trap',
          marker: 'Пастка:',
          text: 'Не плутайте формули! Кут між **прямою і прямою** (або **площиною і площиною**) рахується через **$\\cos\\varphi$**, а між **прямою і площиною** — через **$\\sin\\varphi$**!',
          highlight: true,
        },
      ],
      proof: {
        title: 'Зв’язок sin φ = |cos ψ| між прямою і площиною',
        paragraphs: [
          'Оскільки $\\vec{n} \\perp \\pi$, кут $\\psi$ між напрямним вектором $\\vec{q}$ прямої $L$ і нормаллю $\\vec{n}$ доповнює кут $\\varphi$ між прямою й площиною до $90^\\circ$ (або $\\pi/2 + \\varphi$). За формулою зведення $\\sin\\varphi = |\\cos\\psi| = |(\\vec{n}, \\vec{q})| / (|\\vec{n}||\\vec{q}|)$.',
        ],
        formulas: [
          {
            id: 'm17-pf-sin',
            label: 'Формула зведення',
            latex: '\\sin\\varphi = \\cos\\left(\\frac{\\pi}{2} - \\varphi\\right) = \\frac{|(\\vec{n}, \\vec{q})|}{|\\vec{n}|\\cdot|\\vec{q}|}.',
          },
        ],
      },
      interactiveLabId: 'm17-line-plane-lab',
      mission: {
        id: 'mis-m17-line-in-plane',
        title: 'Місія: поклади пряму L у площину π',
        description:
          'Налаштуйте параметри l, m та x₁ так, щоб виконувались обидві умови: M₁ ∈ π та (n, q) = 0 (пряма повністю лежить у площині x + y + z − 3 = 0).',
        conditions: {
          isContained: { equals: 1 },
        },
        successMessage:
          'Чудово! При x₁ = 1 (точка (1; 1; 1) ∈ π) і l + m = −1 пряма L цілком належить площині π.',
      },
    },
    {
      id: 'm17-constructions',
      number: '8.4',
      title: 'Перетини та типові побудови прямих і площин у просторі (слайди 8–10)',
      paragraphs: [
        '**Перетин 3 площин в одній точці (слайд 8):** головний визначник системи з коефіцієнтів $A_i, B_i, C_i$ не дорівнює $0$. **Перетин площини $\\pi$ і відрізка $AB$:** відхилення $\\delta_A$ і $\\delta_B$ мають **різні знаки** ($\\delta_A\\delta_B < 0$).',
        '**Побудови (слайд 9):** 1) пряма через $M_1 \\perp \\pi$ має $\\vec{q} = \\vec{n} = (A, B, C)$; 2) площина через $M_0 \\parallel \\pi$ має нормаль $\\vec{n} = (A, B, C)$; 3) площина через $M_0 \\perp L$ має нормаль $\\vec{n} = \\vec{q} = (l, m, n)$.',
        '**Площина через точку й пряму / через пряму паралельно іншій прямій (слайд 10):** нормаль $\\vec{n} = (A, B, C)$ задовольняє систему (5) $A(x_1-x_0)+B(y_1-y_0)+C(z_1-z_0)=0$, $Al+Bm+Cn=0$ (або ортогональність до обох $\\vec{q}_1, \\vec{q}_2$ та проходження через $M_1$).',
      ],
      formulas: [
        {
          id: 'm17-f-const',
          label: 'Критерій єдиної точки перетину 3 площин та система (5)',
          latex:
            '\\begin{vmatrix} A_1 & B_1 & C_1 \\\\ A_2 & B_2 & C_2 \\\\ A_3 & B_3 & C_3 \\end{vmatrix} \\ne 0; \\qquad \\delta_A \\cdot \\delta_B < 0; \\qquad \\begin{cases} A(x_1-x_0)+B(y_1-y_0)+C(z_1-z_0)=0, \\\\ Al+Bm+Cn=0. \\end{cases}',
        },
      ],
      properties: [
        {
          id: 'm17-p-seg-note',
          marker: 'Орієнтир:',
          text: 'Щоб перевірити, чи перетинає площина відрізок $AB$, не потрібно шукати точку перетину — достатньо порівняти знаки $\\delta_A$ і $\\delta_B$ (підставити $A$ і $B$ у ліву частину рівняння $\\pi$).',
        },
      ],
      proof: {
        title: 'Обґрунтування критерію перетину трьох площин та системи (5)',
        paragraphs: [
          'Точки перетину трьох площин є розв’язками СЛАР $3\\times 3$. За правилом Крамера (Лекція 3) єдиний розв’язок існує тоді й лише тоді, коли головний визначник $\\det A \\ne 0$ (його транспонування зі слайда 8 не змінює визначник за В1 Лекції 2).',
          'У системі (5) нормаль $\\vec{n}$ площини через $M_0$ і $L(M_1, \\vec{q})$ мусить бути перпендикулярною і до $\\overrightarrow{M_0 M_1}$, і до напрямного вектора $\\vec{q}$.',
        ],
        formulas: [
          {
            id: 'm17-pf-const',
            label: 'Ортогональність нормалі',
            latex: '(\\vec{n}, \\overrightarrow{M_0 M_1}) = 0 \\quad \\text{і} \\quad (\\vec{n}, \\vec{q}) = 0.',
          },
        ],
      },
    },
    {
      id: 'm17-skew-distance',
      number: '8.5',
      title: 'Мимобіжні прямі та формула відстані між ними (Означення 12, слайди 11–12)',
      paragraphs: [
        '**Означення 12.** Дві прямі у просторі називаються **мимобіжними**, якщо вони не перетинаються і не паралельні (тобто не лежать в одній площині).',
        '**Відстань $d$ між мимобіжними прямими.** Через $L_1$ проводимо площину $\\pi_0 \\parallel L_2$. Тоді відстань дорівнює висоті призми, побудованої на векторах $\\overrightarrow{M_1 M_2}, \\vec{q}_1, \\vec{q}_2$: відношенню об’єму призми $|\\overrightarrow{M_1 M_2}\\cdot\\vec{q}_1\\cdot\\vec{q}_2|$ до площі основи $|[\\vec{q}_1, \\vec{q}_2]|$.',
      ],
      formulas: [
        {
          id: 'm17-f-skew',
          label: 'Формула відстані між мимобіжними прямими',
          latex:
            'd = \\frac{|\\overrightarrow{M_1M_2} \\cdot \\vec{q}_1 \\cdot \\vec{q}_2|}{|[\\vec{q}_1, \\vec{q}_2]|} = \\frac{\\left|\\begin{vmatrix} x_2-x_1 & y_2-y_1 & z_2-z_1 \\\\ l_1 & m_1 & n_1 \\\\ l_2 & m_2 & n_2 \\end{vmatrix}\\right|}{\\sqrt{\\begin{vmatrix} m_1 & n_1 \\\\ m_2 & n_2 \\end{vmatrix}^2 + \\begin{vmatrix} l_1 & n_1 \\\\ l_2 & n_2 \\end{vmatrix}^2 + \\begin{vmatrix} l_1 & m_1 \\\\ l_2 & m_2 \\end{vmatrix}^2}}.',
          note: 'У чисельнику обов’язково беріть **модуль** визначника (на слайді 12 над самим визначником зовнішні риски модуля було пропущено)!',
        },
      ],
      properties: [
        {
          id: 'm17-p-skew-trap',
          marker: 'Пастка:',
          text: 'Якщо прямі паралельні ($[\\vec{q}_1, \\vec{q}_2] = \\vec{0}$), знаменник обертається в нуль і формула мимобіжних прямих **не застосовується** — відстань тоді шукається як $|[\\overrightarrow{M_1 M_2}, \\vec{q}_1]| / |\\vec{q}_1|$.',
          highlight: true,
        },
      ],
      proof: {
        title: 'Геометричне виведення формули відстані',
        paragraphs: [
          'Площа основи паралелепіпеда, побудованого на $\\vec{q}_1$ і $\\vec{q}_2$ у площині $\\pi_0$, дорівнює $S_{\\text{осн.}} = |[\\vec{q}_1, \\vec{q}_2]|$, а його об’єм $V = |\\overrightarrow{M_1 M_2}\\cdot\\vec{q}_1\\cdot\\vec{q}_2|$.',
          'Оскільки $V = S_{\\text{осн.}} \\cdot h$, висота $d = h = V / S_{\\text{осн.}}$ дорівнює найкоротшій відстані між мимобіжними прямими $L_1$ і $L_2$.',
        ],
        formulas: [
          {
            id: 'm17-pf-skew',
            label: 'Висота паралелепіпеда',
            latex: 'd = \\frac{V}{S_{\\text{осн.}}} = \\frac{|\\overrightarrow{M_1 M_2} \\cdot \\vec{q}_1 \\cdot \\vec{q}_2|}{|[\\vec{q}_1, \\vec{q}_2]|}.',
          },
        ],
      },
      interactiveLabId: 'm17-skew-lines-lab',
      mission: {
        id: 'mis-m17-intersect',
        title: 'Місія: зведи мимобіжні прямі до перетину',
        description:
          'Опустіть висоту h прямої L₂ так, щоб обидві прямі опинилися в одній площині та перетнулися в початку координат (d = 0).',
        conditions: {
          isIntersecting: { equals: 1 },
        },
        successMessage:
          'Є! При h = 0 мішаний добуток дорівнює 0, відстань d = 0, а прямі L₁ і L₂ перетинаються в точці O(0; 0; 0).',
      },
    },
  ],
  cheatSheet: [
    {
      id: 'm17-cs1',
      given: 'Канонічне й параметричне рівняння прямої',
      formulaLatex: '\\frac{x-x_1}{l}=\\frac{y-y_1}{m}=\\frac{z-z_1}{n}; \\quad x=x_1+lt,\\; y=y_1+mt,\\; z=z_1+nt',
      tip: 'Для перетину площин q = [n₁, n₂]',
      anchorId: 'm17-line-forms',
    },
    {
      id: 'm17-cs2',
      given: 'Кут між двома прямими',
      formulaLatex: '\\cos\\varphi = \\frac{(\\vec{q}_1, \\vec{q}_2)}{|\\vec{q}_1|\\cdot|\\vec{q}_2|}',
      tip: 'Перпендикулярність: l₁l₂ + m₁m₂ + n₁n₂ = 0',
      anchorId: 'm17-two-lines-angle',
    },
    {
      id: 'm17-cs3',
      given: 'Кут між прямою і площиною',
      formulaLatex: '\\sin\\varphi = \\frac{|(\\vec{n}, \\vec{q})|}{|\\vec{n}|\\cdot|\\vec{q}|}',
      tip: 'Саме sin φ, а не cos φ!',
      anchorId: 'm17-line-plane',
    },
    {
      id: 'm17-cs4',
      given: 'Належність прямої площині',
      formulaLatex: 'Ax_1+By_1+Cz_1+D=0 \\;\\text{ і }\\; Al+Bm+Cn=0',
      tip: 'Точка на площині + напрямний вектор ⊥ нормалі',
      anchorId: 'm17-line-plane',
    },
    {
      id: 'm17-cs5',
      given: 'Перетин площини й відрізка AB',
      formulaLatex: '\\delta_A \\cdot \\delta_B < 0',
      tip: 'Точки A і B по різні боки від площини',
      anchorId: 'm17-constructions',
    },
    {
      id: 'm17-cs6',
      given: 'Відстань між мимобіжними прямими',
      formulaLatex: 'd = \\frac{|\\overrightarrow{M_1M_2}\\cdot\\vec{q}_1\\cdot\\vec{q}_2|}{|[\\vec{q}_1, \\vec{q}_2]|}',
      tip: 'Обов’язково модуль визначника в чисельнику',
      anchorId: 'm17-skew-distance',
    },
  ],
  examples: [
    {
      id: 'ex-17-1-basic',
      subtopicId: '8.1',
      subtopicTitle: 'Форми рівняння прямої та перехід до канонічної',
      level: 'basic',
      title: 'Пряма через дві точки та параметрична форма',
      statement:
        'Запишіть рівняння прямої через $M_1(1; -2; 3)$ і $M_2(3; 1; 2)$ та знайдіть точку на цій прямій при $t = 2$.',
      givens: [
        { id: 'g1', symbolLatex: 'M_1', valueLatex: '(1;\\, -2;\\, 3)', color: 'blue' },
        { id: 'g2', symbolLatex: 'M_2', valueLatex: '(3;\\, 1;\\, 2)', color: 'emerald' },
      ],
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Знаходимо напрямний вектор q = M₁M₂',
          prompt: 'Заповніть координати вектора $\\vec{q} = (l; m; n)$:',
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: 'l=' },
              { id: 'b1', kind: 'blank', blankId: 'l', placeholder: 'l', expected: ['2'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\; m=' },
              { id: 'b2', kind: 'blank', blankId: 'm', placeholder: 'm', expected: ['3'], color: 'emerald', width: 'sm' },
              { id: 'm3', kind: 'math', latex: ',\\; n=' },
              { id: 'b3', kind: 'blank', blankId: 'n', placeholder: 'n', expected: ['-1'], color: 'rose', width: 'sm' },
            ],
          },
          hint: '$(3 - 1;\\; 1 - (-2);\\; 2 - 3) = (2;\\; 3;\\; -1)$.',
          why: 'Параметричне рівняння: $x = 1 + 2t$, $y = -2 + 3t$, $z = 3 - t$.',
          resultFormula: '\\vec{q} = (2;\\; 3;\\; -1)',
          visualStep: 1,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Обчислюємо абсцису точки при t = 2',
          prompt: 'Підставте $t = 2$ у $x = 1 + 2t$:',
          interaction: {
            type: 'numeric',
            label: '$x =$',
            expected: 5,
            placeholder: 'Число',
          },
          hint: '$x = 1 + 2\\cdot 2 = 5$ (а $y = 4, z = 1$).',
          why: 'Точка $(5; 4; 1)$ лежить на прямій $M_1 M_2$.',
          resultFormula: 'M(5;\\; 4;\\; 1)',
          visualStep: 1,
        },
      ],
      finalAnswer: '$\\vec{q} = (2; 3; -1)$, при $t = 2$ маємо точку $(5; 4; 1)$.',
      visual: {
        dimension: '3d',
        caption: 'Пряма через M₁(1; −2; 3) і M₂(3; 1; 2) з напрямним вектором q(2; 3; −1).',
        scene: {
          kind: '3d-line',
          p0: [1, -2, 3],
          s: [2, 3, -1],
          p1: [3, 1, 2],
        },
      },
    },
    {
      id: 'ex-17-1-practical',
      subtopicId: '8.1',
      subtopicTitle: 'Форми рівняння прямої та перехід до канонічної',
      level: 'practical',
      title: 'Перехід від загального рівняння (1) до канонічного (2)',
      statement:
        'Зведіть пряму $L: \\begin{cases} x + y + z - 3 = 0, \\\\ x - y + 1 = 0 \\end{cases}$ до канонічного вигляду, знайшовши $\\vec{q} = [\\vec{n}_1, \\vec{n}_2]$ і точку $M_1$ при $z = 0$.',
      givens: [
        { id: 'g1', symbolLatex: '\\vec{n}_1', valueLatex: '(1;\\, 1;\\, 1)', color: 'blue' },
        { id: 'g2', symbolLatex: '\\vec{n}_2', valueLatex: '(1;\\, -1;\\, 0)', color: 'emerald' },
      ],
      step0Plan: {
        prompt: 'Як знайти напрямний вектор $\\vec{q}$ прямої перетину двох площин?',
        options: [
          { id: 'a', text: 'Обчислити векторний добуток нормалей $\\vec{q} = [\\vec{n}_1, \\vec{n}_2]$, а потім знайти одну точку $M_1$ (наприклад при $z = 0$)' },
          { id: 'b', text: 'Додати нормалі $\\vec{n}_1 + \\vec{n}_2$' },
          { id: 'c', text: 'Взяти нормаль першої площини як напрямний вектор' },
        ],
        correctId: 'a',
        hint: 'Пряма одночасно ортогональна до $\\vec{n}_1$ і до $\\vec{n}_2$.',
        explanation: 'Векторний добуток $[\\vec{n}_1, \\vec{n}_2]$ дає напрям прямої, а розв’язок системи при $z = 0$ — точку $M_1$.',
      },
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Обчислюємо [n₁, n₂]',
          prompt: 'Знайдіть усі три координати вектора $\\vec{q} = [\\vec{n}_1, \\vec{n}_2]$:',
          predictVisual: {
            prompt: 'При $z = 0$ система $\\{x + y = 3,\\; x - y = -1\\}$ має єдиний розв’язок. Де лежить точка $M_1$?',
            options: [
              { id: 'a', text: 'У площині $Oxy$, у точці $(1; 2; 0)$' },
              { id: 'b', text: 'На осі $Oz$' },
            ],
            correctId: 'a',
            explanation: 'Додаванням $2x = 2 \\implies x = 1, y = 2$, тож $M_1(1; 2; 0)$.',
          },
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: 'l=' },
              { id: 'b1', kind: 'blank', blankId: 'l', placeholder: 'l', expected: ['1'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\; m=' },
              { id: 'b2', kind: 'blank', blankId: 'm', placeholder: 'm', expected: ['1'], color: 'emerald', width: 'sm' },
              { id: 'm3', kind: 'math', latex: ',\\; n=' },
              { id: 'b3', kind: 'blank', blankId: 'n', placeholder: 'n', expected: ['-2'], color: 'rose', width: 'sm' },
            ],
          },
          hint: '$l = 1\\cdot 0 - 1(-1) = 1$; $m = -(1\\cdot 0 - 1\\cdot 1) = 1$; $n = 1(-1) - 1\\cdot 1 = -2$.',
          why: 'Отримуємо канонічне рівняння $\\frac{x-1}{1} = \\frac{y-2}{1} = \\frac{z}{-2}$.',
          resultFormula: '\\frac{x - 1}{1} = \\frac{y - 2}{1} = \\frac{z}{-2}',
          visualStep: 1,
        },
      ],
      finalAnswer: '$\\frac{x-1}{1} = \\frac{y-2}{1} = \\frac{z}{-2}$.',
      visual: {
        dimension: '3d',
        caption: 'Пряма як перетин двох площин x + y + z − 3 = 0 та x − y + 1 = 0.',
        scene: {
          kind: '3d-line',
          p0: [1, 2, 0],
          s: [1, 1, -2],
          intersectingPlanes: [
            [1, 1, 1, -3],
            [1, -1, 0, 1],
          ],
        },
      },
    },
    {
      id: 'ex-17-2-basic',
      subtopicId: '8.2',
      subtopicTitle: 'Кути та взаємне розташування',
      level: 'basic',
      title: 'Перпендикулярність двох прямих у просторі',
      statement:
        'Перевірте кут між прямими $L_1$ ($\\vec{q}_1 = (1; 2; -1)$) і $L_2$ ($\\vec{q}_2 = (2; -1; 0)$).',
      givens: [
        { id: 'g1', symbolLatex: '\\vec{q}_1', valueLatex: '(1;\\, 2;\\, -1)', color: 'blue' },
        { id: 'g2', symbolLatex: '\\vec{q}_2', valueLatex: '(2;\\, -1;\\, 0)', color: 'emerald' },
      ],
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Обчислюємо скалярний добуток і кут',
          prompt: 'Заповніть $(\\vec{q}_1, \\vec{q}_2)$ і кут $\\varphi$ (у градусах):',
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: '(\\vec{q}_1, \\vec{q}_2) =' },
              { id: 'b1', kind: 'blank', blankId: 'dot', placeholder: 'q₁·q₂', expected: ['0'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\qquad \\varphi =' },
              { id: 'b2', kind: 'blank', blankId: 'ang', placeholder: 'φ°', expected: ['90'], color: 'emerald', width: 'sm' },
            ],
          },
          hint: '$1\\cdot 2 + 2(-1) + (-1)\\cdot 0 = 0 \\implies \\varphi = 90^\\circ$.',
          why: 'За Означенням 7 прямі перпендикулярні.',
          resultFormula: '(\\vec{q}_1, \\vec{q}_2) = 0 \\implies L_1 \\perp L_2',
          visualStep: 1,
        },
      ],
      finalAnswer: '$(\\vec{q}_1, \\vec{q}_2) = 0$, кут $\\varphi = 90^\\circ$.',
      visual: {
        dimension: '3d',
        caption: 'Дві перпендикулярні прямі з напрямними векторами (1; 2; −1) та (2; −1; 0).',
        scene: {
          kind: '3d-line',
          p0: [0, 0, 0],
          s: [1, 2, -1],
          secondLine: { p0: [0, 0, 0], s: [2, -1, 0] },
        },
      },
    },
    {
      id: 'ex-17-2-practical',
      subtopicId: '8.2',
      subtopicTitle: 'Кути та взаємне розташування',
      level: 'practical',
      title: 'Кут між прямою і площиною (Означення 8)',
      statement:
        'Знайдіть кут $\\varphi$ (у градусах) між площиною $\\pi: x - 2 = 0$ ($\\vec{n} = (1; 0; 0)$) та прямою $L$ з напрямним вектором $\\vec{q} = (1; 0; 1)$.',
      givens: [
        { id: 'g1', symbolLatex: '\\vec{n}', valueLatex: '(1;\\, 0;\\, 0)', color: 'blue' },
        { id: 'g2', symbolLatex: '\\vec{q}', valueLatex: '(1;\\, 0;\\, 1)', color: 'emerald' },
      ],
      step0Plan: {
        prompt: 'Яку тригонометричну функцію використовуємо для кута між прямою та площиною?',
        options: [
          { id: 'a', text: '$\\sin\\varphi = \\frac{|(\\vec{n}, \\vec{q})|}{|\\vec{n}|\\cdot|\\vec{q}|}$' },
          { id: 'b', text: '$\\cos\\varphi = \\frac{|(\\vec{n}, \\vec{q})|}{|\\vec{n}|\\cdot|\\vec{q}|}$' },
          { id: 'c', text: '$\\operatorname{tg}\\varphi = \\frac{(\\vec{n}, \\vec{q})}{|\\vec{n}|}$' },
        ],
        correctId: 'a',
        hint: 'Кут між прямою і площиною доповнює кут із нормаллю до $90^\\circ$, тому з’являється $\\sin\\varphi$.',
        explanation: 'Тут $\\sin\\varphi = 1/\\sqrt{2}$, звідки $\\varphi = 45^\\circ$.',
      },
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Обчислюємо sin φ і кут φ',
          prompt: 'Оскільки $\\sin\\varphi = \\frac{|1|}{1\\cdot\\sqrt{2}} = \\frac{\\sqrt{2}}{2}$, чому дорівнює $\\varphi$ (у градусах)?',
          predictVisual: {
            prompt: 'Пряма має напрям $(1; 0; 1)$, а площина вертикальна ($x = 2$). Чи перетнуться вони?',
            options: [
              { id: 'a', text: 'Так, під гострим кутом $45^\\circ$ (оскільки $Al + Bm + Cn = 1 \\ne 0$)' },
              { id: 'b', text: 'Ні, вони паралельні' },
            ],
            correctId: 'a',
            explanation: 'Ненульовий скалярний добуток $(\\vec{n}, \\vec{q}) = 1 \\ne 0$ гарантує перетин.',
          },
          interaction: {
            type: 'numeric',
            label: '$\\varphi =$',
            expected: 45,
            suffix: '°',
            placeholder: 'Градуси',
          },
          hint: '$\\arcsin(\\sqrt{2}/2) = 45^\\circ$.',
          why: 'Точний кут перетину прямої з площиною становить $45^\\circ$.',
          resultFormula: '\\sin\\varphi = \\frac{\\sqrt{2}}{2} \\implies \\varphi = 45^\\circ',
          visualStep: 1,
        },
      ],
      finalAnswer: '$\\varphi = 45^\\circ$.',
      visual: {
        dimension: '3d',
        caption: 'Пряма з вектором (1; 0; 1) перетинає площину x = 2 під кутом 45°.',
        scene: {
          kind: '3d-line-and-plane',
          plane: [1, 0, 0, -2],
          lineP0: [2, 0, 0],
          lineS: [1, 0, 1],
          intersectionPoint: [2, 0, 0],
        },
      },
    },
    {
      id: 'ex-17-3-basic',
      subtopicId: '8.3',
      subtopicTitle: 'Побудови та відстань між мимобіжними прямими',
      level: 'basic',
      title: 'Площина через точку перпендикулярно до прямої (слайд 9)',
      statement:
        'Складіть рівняння площини $2x - y + 4z + D = 0$, що проходить через $M_0(2; -1; 3)$ перпендикулярно до прямої $L: \\frac{x-1}{2} = \\frac{y+3}{-1} = \\frac{z}{4}$. Знайдіть $D$.',
      givens: [
        { id: 'g1', symbolLatex: 'M_0', valueLatex: '(2;\\, -1;\\, 3)', color: 'blue' },
        { id: 'g2', symbolLatex: '\\vec{q}', valueLatex: '(2;\\, -1;\\, 4)', color: 'emerald' },
      ],
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Беремо n = q і знаходимо D',
          prompt: 'Розкрийте $2(x - 2) - 1(y + 1) + 4(z - 3) = 0$ і знайдіть $D$:',
          interaction: {
            type: 'numeric',
            label: '$D =$',
            expected: -17,
            placeholder: 'Число',
          },
          hint: '$D = -4 - 1 - 12 = -17$.',
          why: 'Нормаль площини $\\perp L$ збігається з напрямним вектором $\\vec{q}$ прямої.',
          resultFormula: '2x - y + 4z - 17 = 0',
          visualStep: 1,
        },
      ],
      finalAnswer: '$2x - y + 4z - 17 = 0$ ($D = -17$).',
      visual: {
        dimension: '3d',
        caption: 'Площина 2x − y + 4z − 17 = 0 перпендикулярна до прямої з напрямом (2; −1; 4).',
        scene: {
          kind: '3d-line-and-plane',
          plane: [2, -1, 4, -17],
          lineP0: [2, -1, 3],
          lineS: [2, -1, 4],
          intersectionPoint: [2, -1, 3],
        },
      },
    },
    {
      id: 'ex-17-3-practical',
      subtopicId: '8.3',
      subtopicTitle: 'Побудови та відстань між мимобіжними прямими',
      level: 'practical',
      title: 'Відстань між мимобіжними прямими (слайд 12)',
      statement:
        'Знайдіть відстань $d$ між мимобіжними прямими $L_1: M_1(0; 0; 0),\\; \\vec{q}_1 = (1; 0; 0)$ та $L_2: M_2(1; 2; 3),\\; \\vec{q}_2 = (0; 1; 0)$.',
      givens: [
        { id: 'g1', symbolLatex: '\\overrightarrow{M_1M_2}', valueLatex: '(1;\\, 2;\\, 3)', color: 'blue' },
        { id: 'g2', symbolLatex: '\\vec{q}_1, \\vec{q}_2', valueLatex: '(1;0;0),\\; (0;1;0)', color: 'emerald' },
      ],
      step0Plan: {
        prompt: 'Яку формулу застосовуємо для відстані між двома мимобіжними прямими?',
        options: [
          { id: 'a', text: '$d = \\frac{|\\overrightarrow{M_1M_2}\\cdot\\vec{q}_1\\cdot\\vec{q}_2|}{|[\\vec{q}_1, \\vec{q}_2]|}$' },
          { id: 'b', text: '$d = |\\overrightarrow{M_1M_2}|$' },
          { id: 'c', text: '$d = (\\vec{q}_1, \\vec{q}_2)$' },
        ],
        correctId: 'a',
        hint: 'Відстань між мимобіжними прямими — це висота паралелепіпеда на $\\overrightarrow{M_1M_2}, \\vec{q}_1, \\vec{q}_2$.',
        explanation: 'Ділимо модуль мішаного добутку на модуль векторного добутку напрямних векторів.',
      },
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Обчислюємо чисельник і знаменник формули',
          prompt: 'Знайдіть $|\\overrightarrow{M_1M_2}\\cdot\\vec{q}_1\\cdot\\vec{q}_2|$ та $|[\\vec{q}_1, \\vec{q}_2]|$:',
          predictVisual: {
            prompt: 'Пряма $L_1$ — вісь $Ox$ ($z = 0$), а $L_2$ паралельна $Oy$ на висоті $z = 3$. Чому дорівнює відстань між ними?',
            options: [
              { id: 'a', text: '$d = 3$ (різниця висот $z$)' },
              { id: 'b', text: '$d = 0$' },
            ],
            correctId: 'a',
            explanation: 'Прямі лежать у паралельних площинах $z = 0$ і $z = 3$, тому найкоротша відстань дорівнює $3$.',
          },
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: 'V =' },
              { id: 'b1', kind: 'blank', blankId: 'v', placeholder: 'V', expected: ['3'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\qquad S =' },
              { id: 'b2', kind: 'blank', blankId: 's', placeholder: 'S', expected: ['1'], color: 'emerald', width: 'sm' },
            ],
          },
          hint: 'Мішаний добуток дорівнює $3$, а $[\\vec{q}_1, \\vec{q}_2] = (0; 0; 1)$ має довжину $1$.',
          why: 'Отже, $d = 3 / 1 = 3$.',
          resultFormula: 'd = \\frac{3}{1} = 3',
          visualStep: 1,
        },
      ],
      finalAnswer: '$d = 3$.',
      visual: {
        dimension: '3d',
        caption: 'Мимобіжні прямі L₁ (вісь Ox) і L₂ (паралельна Oy на висоті z = 3) з відстанню d = 3.',
        scene: {
          kind: '3d-line',
          p0: [0, 0, 0],
          s: [1, 0, 0],
          secondLine: { p0: [1, 2, 3], s: [0, 1, 0] },
        },
      },
    },
  ],
  quiz: [
    {
      id: 'q-m17-1',
      moduleId: 'mod17',
      type: 'choice',
      prompt: 'Яка умова гарантує, що пряма $L(M_1, \\vec{q})$ **повністю належить** площині $\\pi: Ax+By+Cz+D=0$?',
      options: [
        { id: 'a', text: '$Ax_1+By_1+Cz_1+D=0$ і $Al+Bm+Cn=0$' },
        { id: 'b', text: '$Al+Bm+Cn=0$ (достатньо лише однієї умови)' },
        { id: 'c', text: '$\\frac{A}{l}=\\frac{B}{m}=\\frac{C}{n}$' },
      ],
      correctId: 'a',
      explanation: 'Слайд 7: потрібна належність точки $M_1 \\in \\pi$ та ортогональність $\\vec{q} \\perp \\vec{n}$.',
      theoryModuleId: 'mod17',
      theoryAnchorId: 'm17-line-plane',
      theoryLinkLabel: 'Належність прямої площині',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Що називається **мимобіжними** прямими у $\\mathbb{R}^3$ (Означення 12)?',
          options: [
            { id: 'a', text: 'Прямі, що не перетинаються і не паралельні' },
            { id: 'b', text: 'Прямі, що перетинаються під кутом $90^\\circ$' },
            { id: 'c', text: 'Паралельні прямі в одній площині' },
          ],
          correctId: 'a',
          explanation: 'Мимобіжні прямі не лежать у спільній площині.',
        },
        {
          variantId: 'v2',
          prompt: 'Яка умова означає, що площина $\\pi$ перетинає відрізок $AB$ (слайд 8)?',
          options: [
            { id: 'a', text: 'Відхилення $\\delta_A$ і $\\delta_B$ мають різні знаки ($\\delta_A\\delta_B < 0$)' },
            { id: 'b', text: '$\\delta_A$ і $\\delta_B$ мають однакові знаки' },
            { id: 'c', text: '$\\delta_A = \\delta_B$' },
          ],
          correctId: 'a',
          explanation: 'Різні знаки відхилень означають, що кінці відрізка розташовані по різні боки від площини.',
        },
      ],
    },
    {
      id: 'q-m17-2',
      moduleId: 'mod17',
      type: 'numeric',
      prompt: 'Пряма є перетином площин із нормалями $\\vec{n}_1 = (1; 2; 0)$ і $\\vec{n}_2 = (0; 1; 3)$. Знайдіть $x$-координату напрямного вектора $\\vec{q} = [\\vec{n}_1, \\vec{n}_2]$.',
      inputLabel: '$q_x =$',
      expected: 6,
      placeholder: 'Число',
      explanation: '$q_x = 2\\cdot 3 - 0\\cdot 1 = 6$.',
      theoryModuleId: 'mod17',
      theoryAnchorId: 'm17-line-forms',
      theoryLinkLabel: 'Перехід від (1) до (2)',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Для $\\vec{n}_1 = (2; 1; 0)$ і $\\vec{n}_2 = (0; 3; 1)$ знайдіть $y$-координату $\\vec{q} = [\\vec{n}_1, \\vec{n}_2]$.',
          inputLabel: '$q_y =$',
          expected: -2,
          placeholder: 'Число',
          explanation: '$q_y = -(2\\cdot 1 - 0\\cdot 0) = -2$.',
        },
        {
          variantId: 'v2',
          prompt: 'Для $\\vec{n}_1 = (1; 0; 2)$ і $\\vec{n}_2 = (3; 1; 0)$ знайдіть $z$-координату $\\vec{q} = [\\vec{n}_1, \\vec{n}_2]$.',
          inputLabel: '$q_z =$',
          expected: 1,
          placeholder: 'Число',
          explanation: '$q_z = 1\\cdot 1 - 0\\cdot 3 = 1$.',
        },
      ],
    },
    {
      id: 'q-m17-3',
      moduleId: 'mod17',
      type: 'numeric',
      prompt: 'Пряма задана параметрично: $x = 1 + 2t$, $y = -2 + 3t$, $z = 3 - t$. Знайдіть координату $x$ при $t = 2$.',
      inputLabel: '$x =$',
      expected: 5,
      placeholder: 'Число',
      checkpoint: {
        label: 'Проміжний крок: значення $l \\cdot t$',
        placeholder: 'Число',
        expected: ['4'],
        numericExpected: 4,
        methodErrorHint: '$l\\cdot t = 2\\cdot 2 = 4$.',
      },
      explanation: '$x = 1 + 4 = 5$.',
      theoryModuleId: 'mod17',
      theoryAnchorId: 'm17-line-forms',
      theoryLinkLabel: 'Параметричне рівняння прямої',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Пряма: $x = 3t$, $y = 4 - 2t$, $z = 1 + 5t$. Знайдіть $y$ при $t = 3$.',
          inputLabel: '$y =$',
          expected: -2,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: значення $m \\cdot t$',
            placeholder: 'Число',
            expected: ['-6'],
            numericExpected: -6,
            methodErrorHint: '$m\\cdot t = (-2)\\cdot 3 = -6$.',
          },
          explanation: '$y = 4 - 6 = -2$.',
        },
        {
          variantId: 'v2',
          prompt: 'Пряма: $x = -1 + t$, $y = 2 + 2t$, $z = 4 - 3t$. Знайдіть $z$ при $t = 2$.',
          inputLabel: '$z =$',
          expected: -2,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: значення $n \\cdot t$',
            placeholder: 'Число',
            expected: ['-6'],
            numericExpected: -6,
            methodErrorHint: '$n\\cdot t = (-3)\\cdot 2 = -6$.',
          },
          explanation: '$z = 4 - 6 = -2$.',
        },
      ],
    },
    {
      id: 'q-m17-4',
      moduleId: 'mod17',
      type: 'numeric',
      prompt: 'При якому $k$ прямі з напрямними векторами $\\vec{q}_1 = (2; k; -1)$ і $\\vec{q}_2 = (3; 1; 2)$ перпендикулярні?',
      inputLabel: '$k =$',
      expected: -4,
      placeholder: 'Число',
      checkpoint: {
        label: 'Проміжний крок: сума $l_1l_2 + n_1n_2$',
        placeholder: 'Число',
        expected: ['4'],
        numericExpected: 4,
        methodErrorHint: '$2\\cdot 3 + (-1)\\cdot 2 = 6 - 2 = 4$.',
      },
      explanation: '$4 + k = 0 \\implies k = -4$.',
      theoryModuleId: 'mod17',
      theoryAnchorId: 'm17-two-lines-angle',
      theoryLinkLabel: 'Умова перпендикулярності прямих',
      variants: [
        {
          variantId: 'v1',
          prompt: 'При якому $k$ пряма $\\vec{q} = (3; -2; 2)$ **паралельна** площині з нормаллю $\\vec{n} = (2; 1; k)$?',
          inputLabel: '$k =$',
          expected: -2,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: сума $Al + Bm$',
            placeholder: 'Число',
            expected: ['4'],
            numericExpected: 4,
            methodErrorHint: '$2\\cdot 3 + 1\\cdot(-2) = 4$.',
          },
          explanation: '$4 + 2k = 0 \\implies k = -2$.',
        },
        {
          variantId: 'v2',
          prompt: 'При якому $k$ пряма $\\vec{q} = (1; k; -2)$ **перпендикулярна** до площини з нормаллю $\\vec{n} = (2; 6; -4)$?',
          inputLabel: '$k =$',
          expected: 3,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: відношення $A / l$',
            placeholder: 'Число',
            expected: ['2'],
            numericExpected: 2,
            methodErrorHint: '$A / l = 2 / 1 = 2$.',
          },
          explanation: '$6 / k = 2 \\implies k = 3$.',
        },
      ],
    },
    {
      id: 'q-m17-5',
      moduleId: 'mod17',
      type: 'numeric',
      prompt: 'Знайдіть відстань $d$ між мимобіжними прямими $L_1: M_1(0;0;0), \\vec{q}_1=(1;0;0)$ та $L_2: M_2(2;1;4), \\vec{q}_2=(0;1;0)$.',
      inputLabel: '$d =$',
      expected: 4,
      placeholder: 'Число',
      checkpoint: {
        label: 'Проміжний крок: площа основи $|[\\vec{q}_1, \\vec{q}_2]|$',
        placeholder: 'Число',
        expected: ['1'],
        numericExpected: 1,
        methodErrorHint: '$[(1;0;0), (0;1;0)] = (0;0;1)$, модуль дорівнює $1$.',
      },
      explanation: 'Мішаний добуток дорівнює $4$, знаменник $1$, отже $d = 4$.',
      theoryModuleId: 'mod17',
      theoryAnchorId: 'm17-skew-distance',
      theoryLinkLabel: 'Відстань між мимобіжними прямими',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Знайдіть відстань $d$ між $L_1: M_1(1;0;0), \\vec{q}_1=(0;1;0)$ і $L_2: M_2(4;2;1), \\vec{q}_2=(0;0;1)$.',
          inputLabel: '$d =$',
          expected: 3,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: модуль $|[\\vec{q}_1, \\vec{q}_2]|$',
            placeholder: 'Число',
            expected: ['1'],
            numericExpected: 1,
            methodErrorHint: '$[(0;1;0), (0;0;1)] = (1;0;0)$, довжина $1$.',
          },
          explanation: '$\\overrightarrow{M_1M_2} = (3;2;1)$, мішаний добуток $= 3$, отже $d = 3$.',
        },
        {
          variantId: 'v2',
          prompt: 'Знайдіть відстань $d$ між $L_1: M_1(0;0;0), \\vec{q}_1=(3;0;4)$ і $L_2: M_2(0;5;0), \\vec{q}_2=(1;0;0)$.',
          inputLabel: '$d =$',
          expected: 5,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: модуль $|[\\vec{q}_1, \\vec{q}_2]|$',
            placeholder: 'Число',
            expected: ['4'],
            numericExpected: 4,
            methodErrorHint: '$[(3;0;4), (1;0;0)] = (0;4;0)$, довжина $4$.',
          },
          explanation: 'Мішаний добуток $= 20$, знаменник $= 4$, отже $d = 20 / 4 = 5$.',
        },
      ],
    },
    {
      id: 'q-m17-6',
      moduleId: 'mod17',
      type: 'choice',
      prompt: 'Яка умова гарантує, що три площини $A_ix + B_iy + C_iz + D_i = 0$ ($i=1,2,3$) перетинаються **рівно в одній точці** (слайд 8)?',
      options: [
        { id: 'a', text: 'Визначник $\\begin{vmatrix} A_1 & B_1 & C_1 \\\\ A_2 & B_2 & C_2 \\\\ A_3 & B_3 & C_3 \\end{vmatrix} \\ne 0$' },
        { id: 'b', text: 'Визначник дорівнює $0$' },
        { id: 'c', text: '$D_1 = D_2 = D_3$' },
      ],
      correctId: 'a',
      explanation: 'За правилом Крамера (Лекція 3) єдиний розв’язок СЛАР $3\\times 3$ існує при ненульовому головному визначнику.',
      theoryModuleId: 'mod17',
      theoryAnchorId: 'm17-constructions',
      theoryLinkLabel: 'Перетин трьох площин',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Пряма проходить через $M_1(1; 2; 3)$ перпендикулярно до площини $2x - y + 4z - 5 = 0$. Оберіть її рівняння:',
          options: [
            { id: 'a', text: '$\\frac{x-1}{2} = \\frac{y-2}{-1} = \\frac{z-3}{4}$' },
            { id: 'b', text: '$2(x-1) - (y-2) + 4(z-3) = 0$' },
            { id: 'c', text: '$\\frac{x-2}{1} = \\frac{y+1}{2} = \\frac{z-4}{3}$' },
          ],
          correctId: 'a',
          explanation: 'Слайд 9: напрямний вектор прямої $\\perp \\pi$ дорівнює нормалі $\\vec{n} = (2; -1; 4)$.',
        },
        {
          variantId: 'v2',
          prompt: 'Що називається **в’язкою прямих** із центром у точці $M_1$ (Означення 10)?',
          options: [
            { id: 'a', text: 'Сукупність усіх прямих, що проходять через $M_1$' },
            { id: 'b', text: 'Сукупність усіх паралельних прямих' },
            { id: 'c', text: 'Перетин двох площин' },
          ],
          correctId: 'a',
          explanation: 'Усі прямі через точку $M_1$ при $l^2+m^2+n^2 > 0$ утворюють в’язку прямих.',
        },
      ],
    },
    {
      id: 'q-m17-7',
      moduleId: 'mod17',
      type: 'choice',
      prompt: 'На 3D-рисунку зображено пряму перетину двох площин. Який напрямний вектор задає її?',
      visual: {
        dimension: '3d',
        caption: 'Перетин площин x + y + z − 3 = 0 та x − y + 1 = 0.',
        scene: {
          kind: '3d-line',
          p0: [1, 2, 0],
          s: [1, 1, -2],
          intersectingPlanes: [
            [1, 1, 1, -3],
            [1, -1, 0, 1],
          ],
        },
      },
      options: [
        { id: 'a', text: '$\\vec{q} = [\\vec{n}_1, \\vec{n}_2] = (1; 1; -2)$' },
        { id: 'b', text: '$\\vec{q} = (1; 1; 1)$' },
        { id: 'c', text: '$\\vec{q} = (1; -1; 0)$' },
      ],
      correctId: 'a',
      explanation: 'Перетин площин має напрямний вектор $[\\vec{n}_1, \\vec{n}_2] = (1; 1; -2)$.',
      theoryModuleId: 'mod17',
      theoryAnchorId: 'm17-line-forms',
      theoryLinkLabel: 'Загальне рівняння прямої',
      variants: [
        {
          variantId: 'v1',
          prompt: 'На 3D-рисунку пряма $L$ перпендикулярна до площини $2x - y + 4z - 17 = 0$. Оберіть її напрямний вектор:',
          visual: {
            dimension: '3d',
            caption: 'Пряма перпендикулярна до площини 2x − y + 4z − 17 = 0.',
            scene: {
              kind: '3d-line-and-plane',
              plane: [2, -1, 4, -17],
              lineP0: [2, -1, 3],
              lineS: [2, -1, 4],
              intersectionPoint: [2, -1, 3],
            },
          },
          options: [
            { id: 'a', text: '$\\vec{q} = (2; -1; 4)$' },
            { id: 'b', text: '$\\vec{q} = (2; -1; 3)$' },
            { id: 'c', text: '$\\vec{q} = (1; 2; 0)$' },
          ],
          correctId: 'a',
          explanation: 'Напрямний вектор перпендикулярної прямої збігається з нормаллю $(2; -1; 4)$.',
        },
        {
          variantId: 'v2',
          prompt: 'На 3D-рисунку показано дві мимобіжні прямі $L_1$ ($z=0$) і $L_2$ ($z=3$). Чи лежать вони в одній площині?',
          visual: {
            dimension: '3d',
            caption: 'Мимобіжні прямі L₁ і L₂ на відстані 3.',
            scene: {
              kind: '3d-line',
              p0: [0, 0, 0],
              s: [1, 0, 0],
              secondLine: { p0: [1, 2, 3], s: [0, 1, 0] },
            },
          },
          options: [
            { id: 'a', text: 'Ні, мішаний добуток $\\overrightarrow{M_1M_2}\\cdot\\vec{q}_1\\cdot\\vec{q}_2 \\ne 0$' },
            { id: 'b', text: 'Так, вони перетинаються' },
            { id: 'c', text: 'Так, вони паралельні' },
          ],
          correctId: 'a',
          explanation: 'Оскільки прямі не паралельні й рознесені по висоті ($d = 3 > 0$), вони мимобіжні.',
        },
      ],
    },
    {
      id: 'q-m17-8',
      moduleId: 'mod17',
      type: 'choice',
      prompt: 'Пряма з напрямним вектором $\\vec{q} = (1; 0; 1)$ перетинає площину $x = 2$ (див. рисунок). Який кут між ними?',
      visual: {
        dimension: '3d',
        caption: 'Пряма перетинає площину x = 2.',
        scene: {
          kind: '3d-line-and-plane',
          plane: [1, 0, 0, -2],
          lineP0: [2, 0, 0],
          lineS: [1, 0, 1],
          intersectionPoint: [2, 0, 0],
        },
      },
      options: [
        { id: 'a', text: '$45^\\circ$' },
        { id: 'b', text: '$90^\\circ$' },
        { id: 'c', text: '$0^\\circ$' },
      ],
      correctId: 'a',
      explanation: '$\\sin\\varphi = \\frac{|1|}{1\\cdot\\sqrt{2}} = \\frac{\\sqrt{2}}{2} \\implies \\varphi = 45^\\circ$.',
      theoryModuleId: 'mod17',
      theoryAnchorId: 'm17-line-plane',
      theoryLinkLabel: 'Кут між прямою і площиною',
      variants: [
        {
          variantId: 'v1',
          prompt: 'На 3D-рисунку дві прямі перетинаються під прямим кутом. Яка умова виконується?',
          visual: {
            dimension: '3d',
            caption: 'Перпендикулярні прямі з векторами (1; 2; −1) та (2; −1; 0).',
            scene: {
              kind: '3d-line',
              p0: [0, 0, 0],
              s: [1, 2, -1],
              secondLine: { p0: [0, 0, 0], s: [2, -1, 0] },
            },
          },
          options: [
            { id: 'a', text: '$l_1l_2 + m_1m_2 + n_1n_2 = 0$' },
            { id: 'b', text: '$\\frac{l_1}{l_2} = \\frac{m_1}{m_2} = \\frac{n_1}{n_2}$' },
            { id: 'c', text: '$d = 3$' },
          ],
          correctId: 'a',
          explanation: 'Означення 7: скалярний добуток напрямних векторів дорівнює $0$.',
        },
        {
          variantId: 'v2',
          prompt: 'На 3D-рисунку зображено пряму через $(1; -2; 3)$ і $(3; 1; 2)$. Оберіть її напрямний вектор:',
          visual: {
            dimension: '3d',
            caption: 'Пряма через M₁(1; −2; 3) і M₂(3; 1; 2).',
            scene: {
              kind: '3d-line',
              p0: [1, -2, 3],
              s: [2, 3, -1],
              p1: [3, 1, 2],
            },
          },
          options: [
            { id: 'a', text: '$\\vec{q} = (2; 3; -1)$' },
            { id: 'b', text: '$\\vec{q} = (4; -1; 5)$' },
            { id: 'c', text: '$\\vec{q} = (1; 1; 1)$' },
          ],
          correctId: 'a',
          explanation: '$\\overrightarrow{M_1 M_2} = (3-1;\\; 1+2;\\; 2-3) = (2; 3; -1)$.',
        },
      ],
    },
    {
      id: 'q-m17-9',
      moduleId: 'mod17',
      type: 'matching',
      prompt: 'Встановіть відповідність між геометричною задачею (Лекції 7–8) та формулою:',
      leftItems: [
        { id: 'l1', text: 'Кут між прямою і площиною' },
        { id: 'l2', text: 'Кут між двома прямими' },
        { id: 'l3', text: 'Відстань між мимобіжними прямими' },
        { id: 'l4', text: 'Пучок площин (Лекція 7)' },
      ],
      rightItems: [
        { id: 'r1', text: '$\\cos\\varphi = \\frac{(\\vec{q}_1,\\vec{q}_2)}{|\\vec{q}_1||\\vec{q}_2|}$' },
        { id: 'r2', text: '$\\alpha\\pi_1 + \\beta\\pi_2 = 0$' },
        { id: 'r3', text: '$\\sin\\varphi = \\frac{|(\\vec{n},\\vec{q})|}{|\\vec{n}||\\vec{q}|}$' },
        { id: 'r4', text: '$\\frac{|\\overrightarrow{M_1M_2}\\cdot\\vec{q}_1\\cdot\\vec{q}_2|}{|[\\vec{q}_1,\\vec{q}_2]|}$' },
      ],
      correctPairs: { l1: 'r3', l2: 'r1', l3: 'r4', l4: 'r2' },
      explanation: 'Зведення формул для прямих і площин у просторі.',
      theoryModuleId: 'mod17',
      theoryAnchorId: 'm17-line-plane',
      theoryLinkLabel: 'Пряма і площина у ℝ³',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Встановіть відповідність між умовою розташування та алгебричною рівністю:',
          leftItems: [
            { id: 'l1', text: '$L \\parallel \\pi$' },
            { id: 'l2', text: '$L \\perp \\pi$' },
            { id: 'l3', text: '$L_1 \\perp L_2$' },
            { id: 'l4', text: '$L_1, L_2$ компланарні' },
          ],
          rightItems: [
            { id: 'r1', text: '$\\overrightarrow{M_1M_2}\\cdot\\vec{q}_1\\cdot\\vec{q}_2 = 0$' },
            { id: 'r2', text: '$Al + Bm + Cn = 0$' },
            { id: 'r3', text: '$l_1l_2 + m_1m_2 + n_1n_2 = 0$' },
            { id: 'r4', text: '$A/l = B/m = C/n$' },
          ],
          correctPairs: { l1: 'r2', l2: 'r4', l3: 'r3', l4: 'r1' },
          explanation: 'Усі ключові критерії взаємного розташування з Лекції 8.',
        },
        {
          variantId: 'v2',
          prompt: 'Встановіть відповідність між об’єктом побудови та його формулою:',
          leftItems: [
            { id: 'l1', text: 'Пряма $\\perp \\pi$ через $M_1$' },
            { id: 'l2', text: 'Площина $\\perp L$ через $M_0$' },
            { id: 'l3', text: 'Перетин 3 площин в 1 точці' },
            { id: 'l4', text: 'Перетин площини й відрізка $AB$' },
          ],
          rightItems: [
            { id: 'r1', text: '$\\delta_A\\cdot\\delta_B < 0$' },
            { id: 'r2', text: '$\\det(A_i, B_i, C_i) \\ne 0$' },
            { id: 'r3', text: '$\\frac{x-x_1}{A}=\\frac{y-y_1}{B}=\\frac{z-z_1}{C}$' },
            { id: 'r4', text: '$l(x-x_0)+m(y-y_0)+n(z-z_0)=0$' },
          ],
          correctPairs: { l1: 'r3', l2: 'r4', l3: 'r2', l4: 'r1' },
          explanation: 'Усі основні задачі на побудову зі слайдів 8–9.',
        },
      ],
    },
    {
      id: 'q-m17-10',
      moduleId: 'mod17',
      type: 'find-error',
      prompt: 'Студент шукав кут між прямою $\\vec{q} = (1; 0; 1)$ і площиною $\\vec{n} = (1; 0; 0)$. Знайдіть помилку:',
      problemText: 'Умова паралельності прямої та площини:',
      solutionSteps: [
        { id: 'st1', stepNum: '1', text: 'Обчислюємо скалярний добуток: $(\\vec{n}, \\vec{q}) = 1\\cdot 1 + 0 + 0 = 1$.' },
        { id: 'st2', stepNum: '2', text: 'Записуємо $\\cos\\varphi = \\frac{1}{1\\cdot\\sqrt{2}} = \\frac{\\sqrt{2}}{2}$, бо шукаємо кут між об’єктами.' },
        { id: 'st3', stepNum: '3', text: 'Випадок паралельності перевіряють через $A/l = B/m = C/n$.' },
      ],
      errorStepId: 'st3',
      correction: 'Умова $A/l = B/m = C/n$ означає **перпендикулярність** прямої і площини ($\\vec{q} \\parallel \\vec{n}$), а паралельність перевіряється через $Al + Bm + Cn = 0$ (і кут рахується через $\\sin\\varphi$).',
      explanation: 'У кроці 3 переплутано умови паралельності та перпендикулярності прямої і площини (Означення 9).',
      theoryModuleId: 'mod17',
      theoryAnchorId: 'm17-line-plane',
      theoryLinkLabel: 'Пряма і площина',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Знайдіть помилку в обчисленні відстані між мимобіжними прямими (слайд 12):',
          problemText: 'Підстановка у формулу відстані:',
          solutionSteps: [
            { id: 'st1', stepNum: '1', text: 'Знайшли мішаний добуток $\\overrightarrow{M_1M_2}\\cdot\\vec{q}_1\\cdot\\vec{q}_2 = -6$.' },
            { id: 'st2', stepNum: '2', text: 'Знайшли $|[\\vec{q}_1, \\vec{q}_2]| = 3$.' },
            { id: 'st3', stepNum: '3', text: 'Записали відповідь $d = -6 / 3 = -2$.' },
          ],
          errorStepId: 'st3',
          correction: 'У чисельнику формули стоїть **модуль**: $d = |-6| / 3 = 2$ (відстань не може бути від’ємною!).',
          explanation: 'Втрачено знак модуля в чисельнику (на слайді 12 над визначником він був пропущений).',
        },
        {
          variantId: 'v2',
          prompt: 'Знайдіть помилку при переході від загального рівняння прямої до канонічного:',
          problemText: 'Пошук напрямного вектора $\\vec{q}$:',
          solutionSteps: [
            { id: 'st1', stepNum: '1', text: 'Виписали нормалі двох площин: $\\vec{n}_1 = (1; 2; 0)$, $\\vec{n}_2 = (0; 1; 3)$.' },
            { id: 'st2', stepNum: '2', text: 'Взяли за напрямний вектор суму $\\vec{q} = \\vec{n}_1 + \\vec{n}_2 = (1; 3; 3)$.' },
          ],
          errorStepId: 'st2',
          correction: 'Напрямний вектор прямої перетину двох площин дорівнює **векторному добутку** $\\vec{q} = [\\vec{n}_1, \\vec{n}_2] = (6; -3; 1)$.',
          explanation: 'Сума нормалей не ортогональна до обох площин — потрібен саме $[\\vec{n}_1, \\vec{n}_2]$.',
        },
      ],
    },
  ],
};
