import type { CourseModule } from '../types/course';

export const module14: CourseModule = {
  id: 'mod14',
  code: 'Лекція 4',
  shortTitle: 'Векторна алгебра',
  title: 'Лекція 4. Векторна алгебра',
  subtitle:
    'Вектори й лінійні операції, лінійна залежність і база, проекція та декартові координати, скалярний, векторний і мішаний добутки',
  intro:
    'Матеріал за конспектом **Лекції 4** (лектор — проф. Ільків В. С., доктор фіз.-мат. наук): вільні вектори, лінійні операції, колінеарність і компланарність, база на площині й у просторі, декартовий репер $(\\vec{\\imath}, \\vec{\\jmath}, \\vec{k})$, напрямні косинуси, скалярний, векторний і мішаний добутки та їхній геометричний і механічний зміст.',
  prerequisites: ['mod12'],
  entryCheck: [
    {
      id: 'ec-m14-1',
      prompt: 'Чому дорівнює визначник $\\begin{vmatrix} 1 & 2 & 0 \\\\ 0 & 3 & 0 \\\\ 4 & 5 & 2 \\end{vmatrix}$ (Лекція 2)?',
      options: [
        { id: 'a', text: '$6$' },
        { id: 'b', text: '$0$' },
        { id: 'c', text: '$-6$' },
        { id: 'd', text: '$12$' },
      ],
      correctId: 'a',
      explanation:
        'Розклад за 3-м стовпцем дає $2 \\cdot \\begin{vmatrix} 1 & 2 \\\\ 0 & 3 \\end{vmatrix} = 2 \\cdot 3 = 6$. Визначники $3\\times 3$ є основою векторного та мішаного добутків у Лекції 4.',
      recommendedModuleId: 'mod12',
    },
    {
      id: 'ec-m14-2',
      prompt: 'Коли два рядки (або вектори) є **лінійно залежними** (Лекція 2)?',
      options: [
        { id: 'a', text: 'Коли існує їхня нетривіальна лінійна комбінація, що дорівнює нулю (вони пропорційні)' },
        { id: 'b', text: 'Коли їхні довжини дорівнюють $1$' },
        { id: 'c', text: 'Коли вони перпендикулярні' },
        { id: 'd', text: 'Коли всі їхні координати додатні' },
      ],
      correctId: 'a',
      explanation:
        'У Лекції 4 ця сама ідея безпосередньо дає критерій колінеарності двох векторів (Теорема 3) і компланарності трьох векторів (Теорема 4).',
      recommendedModuleId: 'mod12',
    },
  ],
  theoryBlocks: [
    {
      id: 'm14-vectors-linear',
      number: '4.1',
      title: 'Вектори та лінійні операції над ними (Означення 1–8)',
      paragraphs: [
        '**Означення 1–5.** **Вектором** називається напрямлений відрізок ($\\vec{a}$ або $\\overrightarrow{AB}$). Вектор називається **нульовим** ($\\vec{0}$), якщо його початок і кінець збігаються. Вектори **колінеарні**, якщо вони лежать на одній прямій або на паралельних прямих. **Довжина** $|\\overrightarrow{AB}|$ дорівнює довжині відрізка $AB$. Ми вивчаємо **вільні вектори**, які визначаються лише напрямом і довжиною.',
        '**Означення 6–8.** **Сума** $\\vec{a} + \\vec{b}$ будується за **«правилом трикутника»** (або **«правилом паралелограма»**, оскільки $\\vec{a} + \\vec{b} = \\vec{b} + \\vec{a}$). Виконуються комутативність, асоціативність, існування $\\vec{0}$ і протилежного $-\\vec{a}$. Для замкненої ламаної $\\vec{a}_1 + \\cdots + \\vec{a}_n = \\vec{0}$. **Різниця** $\\vec{c} = \\vec{a} - \\vec{b}$ задовольняє $\\vec{a} = \\vec{b} + \\vec{c}$. **Добуток** $\\alpha\\vec{a}$ має довжину $|\\alpha|\\cdot|\\vec{a}|$, той самий напрям при $\\alpha > 0$ і протилежний при $\\alpha < 0$.',
      ],
      formulas: [
        {
          id: 'm14-f-lin-ops',
          label: 'Властивості додавання, замкнена ламана та множення на число',
          latex:
            '\\begin{aligned} &\\vec{a}+\\vec{b}=\\vec{b}+\\vec{a}, \\quad (\\vec{a}+\\vec{b})+\\vec{c}=\\vec{a}+(\\vec{b}+\\vec{c}), \\quad \\vec{a}+\\vec{0}=\\vec{a}, \\quad \\vec{a}+(-\\vec{a})=\\vec{0}, \\\\ &\\vec{a}_1+\\cdots+\\vec{a}_n=\\vec{0} \\text{ (замкнена ламана)}, \\\\ &\\alpha(\\vec{a}+\\vec{b})=\\alpha\\vec{a}+\\alpha\\vec{b}, \\quad (\\alpha+\\beta)\\vec{a}=\\alpha\\vec{a}+\\beta\\vec{a}, \\quad \\alpha(\\beta\\vec{a})=(\\alpha\\beta)\\vec{a}. \\end{aligned}',
        },
      ],
      properties: [
        {
          id: 'm14-p-diff-trap',
          marker: 'Пастка:',
          text: 'Якщо вектори $\\vec{a}$ і $\\vec{b}$ відкладено зі спільного початку $O$, то вектор різниці $\\vec{a} - \\vec{b}$ спрямовано до кінця **зменшуваного** $\\vec{a}$ (від кінця $\\vec{b}$ до кінця $\\vec{a}$), а не навпаки!',
          highlight: true,
        },
        {
          id: 'm14-p-zero-col',
          marker: 'Увага:',
          text: 'Нульовий вектор $\\vec{0}$ не має визначеного напряму і вважається колінеарним будь-якому вектору (а також ортогональним будь-якому вектору).',
        },
      ],
      proof: {
        title: 'Рівність для замкненої ламаної та перевірка означення різниці',
        paragraphs: [
          'Нехай вектори $\\vec{a}_1 = \\overrightarrow{A_0 A_1}$, $\\vec{a}_2 = \\overrightarrow{A_1 A_2}$, $\\ldots$, $\\vec{a}_n = \\overrightarrow{A_{n-1} A_0}$. За послідовним застосуванням правила трикутника дістаємо $\\vec{a}_1 + \\cdots + \\vec{a}_n = \\overrightarrow{A_0 A_0} = \\vec{0}$.',
          'Різниця задовольняє $\\vec{a} - \\vec{b} = \\vec{a} + (-\\vec{b})$, оскільки $\\vec{b} + (\\vec{a} + (-\\vec{b})) = \\vec{a} + (\\vec{b} + (-\\vec{b})) = \\vec{a} + \\vec{0} = \\vec{a}$.',
        ],
        formulas: [
          {
            id: 'm14-pf-chain',
            label: 'Послідовне додавання за правилом трикутника',
            latex:
              '\\overrightarrow{A_0 A_1} + \\overrightarrow{A_1 A_2} + \\cdots + \\overrightarrow{A_{n-1} A_0} = \\overrightarrow{A_0 A_0} = \\vec{0}.',
          },
        ],
      },
    },
    {
      id: 'm14-lin-dep-basis',
      number: '4.2',
      title: 'Лінійна залежність векторів, компланарність і база (Теореми 1–7, Означення 9–15)',
      paragraphs: [
        '**Теорема 1 і Означення 9–10.** Якщо $\\vec{b}$ колінеарний ненульовому $\\vec{a}$, то $\\vec{b} = \\lambda\\vec{a}$. Система векторів $\\vec{a}_1, \\ldots, \\vec{a}_n$ **лінійно залежна**, якщо існують не всі нульові числа $\\alpha_1, \\ldots, \\alpha_n$ такі, що $\\alpha_1\\vec{a}_1 + \\cdots + \\alpha_n\\vec{a}_n = \\vec{0}$; інакше — **лінійно незалежна**. **Теорема 2:** система з нульовим вектором завжди лінійно залежна.',
        '**Теореми 3–5, Означення 11 і Наслідки 1–6.** Два вектори лінійно залежні $\\iff$ вони **колінеарні** (Наслідки 1–2). Три вектори **компланарні**, якщо лежать в одній або паралельних площинах. Три вектори лінійно залежні $\\iff$ вони **компланарні** (Наслідки 3–5). **Теорема 5:** будь-які **чотири** вектори простору лінійно залежні.',
        '**Означення 12–15 і Теореми 6–7.** **Базою на площині** (у просторі) є два (три) лінійно незалежні вектори. Будь-який вектор **єдиним чином** розкладається за базою: $\\vec{c} = \\lambda\\vec{a} + \\mu\\vec{b}$ (2) або $\\vec{d} = \\lambda\\vec{a} + \\mu\\vec{b} + \\nu\\vec{c}$ (3). Числа $\\lambda, \\mu, \\nu$ — **координати вектора** (а для $\\overrightarrow{OM}$ — **афінні координати точки $M$**). При додаванні векторів координати додаються, при множенні на число — множаться на це число.',
      ],
      formulas: [
        {
          id: 'm14-f-basis',
          label: 'Лінійна комбінація (1) та розклад за базою (2)–(3)',
          latex:
            '\\alpha_1\\vec{a}_1 + \\cdots + \\alpha_n\\vec{a}_n = \\vec{0}; \\qquad \\vec{c} = \\lambda\\vec{a} + \\mu\\vec{b}, \\qquad \\vec{d} = \\lambda\\vec{a} + \\mu\\vec{b} + \\nu\\vec{c}.',
        },
      ],
      properties: [
        {
          id: 'm14-p-four-trap',
          marker: 'Пастка:',
          text: 'У тривимірному просторі $\\mathbb{R}^3$ **будь-які 4 вектори** лінійно залежні (Теорема 5), навіть якщо жодні два з них не колінеарні й жодні три не компланарні!',
          highlight: true,
        },
        {
          id: 'm14-p-uniq',
          marker: 'Орієнтир:',
          text: 'База визначає єдиність координат: якщо $\\vec{d}$ має два розклади за однією базою, відповідні координати гарантовано збігаються.',
        },
      ],
      proof: {
        title: 'Доведення Теореми 3 і єдиності розкладу за базою (Теорема 6)',
        paragraphs: [
          '**Теорема 3.** Якщо $\\alpha\\vec{a} + \\beta\\vec{b} = \\vec{0}$ і $\\alpha \\ne 0$, то $\\vec{a} = (-\\beta/\\alpha)\\vec{b}$, отже вектори колінеарні. Навпаки, якщо $\\vec{a} = \\lambda\\vec{b}$, то $1\\cdot\\vec{a} - \\lambda\\vec{b} = \\vec{0}$ із коефіцієнтом $1 \\ne 0$, отже вектори лінійно залежні.',
          '**Єдиність (Теорема 6).** Припустимо, що $\\vec{d} = \\lambda_1\\vec{a} + \\mu_1\\vec{b} + \\nu_1\\vec{c} = \\lambda_2\\vec{a} + \\mu_2\\vec{b} + \\nu_2\\vec{c}$. Віднімемо друге рівняння від першого: $(\\lambda_1-\\lambda_2)\\vec{a} + (\\mu_1-\\mu_2)\\vec{b} + (\\nu_1-\\nu_2)\\vec{c} = \\vec{0}$. Оскільки база лінійно незалежна, усі коефіцієнти дорівнюють нулю: $\\lambda_1 = \\lambda_2$, $\\mu_1 = \\mu_2$, $\\nu_1 = \\nu_2$.',
        ],
        formulas: [
          {
            id: 'm14-pf-uniq',
            label: 'Єдиність координат у базі',
            latex:
              '(\\lambda_1 - \\lambda_2)\\vec{a} + (\\mu_1 - \\mu_2)\\vec{b} + (\\nu_1 - \\nu_2)\\vec{c} = \\vec{0} \\implies \\lambda_1 = \\lambda_2,\\; \\mu_1 = \\mu_2,\\; \\nu_1 = \\nu_2.',
          },
        ],
      },
    },
    {
      id: 'm14-proj-coords',
      number: '4.3',
      title: 'Проекція на вісь, декартовий репер і напрямні косинуси (Означення 16–20, Теореми 8–9)',
      paragraphs: [
        '**Означення 16–17 і Теорема 8.** **Віссю** $\\vec{u}$ називається пряма $u$ з вибраним напрямом. **Проекцією** $\\operatorname{pr}_{\\vec{u}}\\vec{a}$ вектора $\\vec{a} = \\overrightarrow{AB}$ на вісь $\\vec{u}$ називається число $\\pm|\\overrightarrow{AB\'}|$ (плюс при збігу напряму з $\\vec{u}$, мінус при протилежному). Якщо $\\varphi$ — кут між віссю $\\vec{u}$ та $\\vec{a}$, то $\\operatorname{pr}_{\\vec{u}}\\vec{a} = |\\vec{a}|\\cos\\varphi$.',
        '**Означення 18–20 і Теорема 9.** Точка $O$ та ортонормована трійка $\\vec{\\imath} = (1, 0, 0)$, $\\vec{\\jmath} = (0, 1, 0)$, $\\vec{k} = (0, 0, 1)$ утворюють **репер у просторі** і **прямокутну декартову систему координат** $\\mathbb{R}^3$ (а $\\vec{\\imath}, \\vec{\\jmath}$ — у $\\mathbb{R}^2$). Координати $x, y, z$ вектора $\\vec{d} = x\\vec{\\imath} + y\\vec{\\jmath} + z\\vec{k}$ дорівнюють його проекціям на осі $Ox, Oy, Oz$, а довжина обчислюється за формулою $|\\vec{d}| = \\sqrt{x^2 + y^2 + z^2}$.',
        '**Напрямні косинуси.** Якщо $\\alpha, \\beta, \\gamma$ — кути нахилу вектора $\\vec{d}$ до осей $Ox, Oy, Oz$, то $x = |\\vec{d}|\\cos\\alpha$, $y = |\\vec{d}|\\cos\\beta$, $z = |\\vec{d}|\\cos\\gamma$, і виконується тотожність $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$.',
      ],
      formulas: [
        {
          id: 'm14-f-proj-dircos',
          label: 'Проекція, довжина та напрямні косинуси вектора',
          latex:
            '\\operatorname{pr}_{\\vec{u}}\\vec{a} = |\\vec{a}|\\cos\\varphi, \\qquad |\\vec{d}| = \\sqrt{x^2 + y^2 + z^2}, \\qquad \\cos\\alpha = \\frac{x}{|\\vec{d}|},\\; \\cos\\beta = \\frac{y}{|\\vec{d}|},\\; \\cos\\gamma = \\frac{z}{|\\vec{d}|}, \\qquad \\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1.',
          note: 'Вектор однозначно задається або трьома координатами, або довжиною та трьома напрямними косинусами (на слайді 12 лекції була описка «напрямними векторами»).',
        },
      ],
      properties: [
        {
          id: 'm14-p-proj-sign',
          marker: 'Пастка:',
          text: 'Проекція вектора на вісь — це **число зі знаком**, а не довжина! При тупому куті ($90^\\circ < \\varphi \\le 180^\\circ$) маємо $\\cos\\varphi < 0$, отже $\\operatorname{pr}_{\\vec{u}}\\vec{a} < 0$.',
          highlight: true,
        },
      ],
      proof: {
        title: 'Доведення Теореми 8 та тотожності напрямних косинусів',
        paragraphs: [
          'У прямокутному трикутнику $ABB\'$ (де $B\'$ — ортогональна проекція $B$ на вісь $\\vec{u}$) гіпотенуза дорівнює $|\\vec{a}|$, а катет $|\\overrightarrow{AB\'}| = |\\vec{a}|\\,|\\cos\\varphi|$. При гострому куті $\\cos\\varphi > 0$ і знак «+», при тупому — $\\cos\\varphi < 0$ і знак «−», тож в обох випадках $\\operatorname{pr}_{\\vec{u}}\\vec{a} = |\\vec{a}|\\cos\\varphi$.',
          'Підносячи до квадрата формули напрямних косинусів і додаючи їх, дістаємо:',
        ],
        formulas: [
          {
            id: 'm14-pf-dircos',
            label: 'Сума квадратів напрямних косинусів',
            latex:
              '\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = \\frac{x^2 + y^2 + z^2}{(\\sqrt{x^2 + y^2 + z^2})^2} = 1.',
          },
        ],
      },
    },
    {
      id: 'm14-dot-product',
      number: '4.4',
      title: 'Скалярний добуток векторів, кут і робота сили (Означення 21–23, Теорема 10)',
      paragraphs: [
        '**Означення 21–22 і Теорема 10.** **Скалярним добутком** $(\\vec{a}, \\vec{b})$ називається число $|\\vec{a}||\\vec{b}|\\cos\\angle(\\vec{a}, \\vec{b}) = |\\vec{a}|\\operatorname{pr}_{\\vec{a}}\\vec{b} = |\\vec{b}|\\operatorname{pr}_{\\vec{b}}\\vec{a}$. Вектори **ортогональні**, якщо кут між ними $90^\\circ$. Для ненульових векторів: $\\vec{a} \\perp \\vec{b} \\iff (\\vec{a}, \\vec{b}) = 0$.',
        '**Властивості та координатна формула.** Скалярний добуток комутативний ($(\\vec{a}, \\vec{b}) = (\\vec{b}, \\vec{a})$), лінійний ($(\\alpha\\vec{a}, \\vec{b}) = \\alpha(\\vec{a}, \\vec{b})$, $(\\vec{a}+\\vec{b}, \\vec{c}) = (\\vec{a}, \\vec{c}) + (\\vec{b}, \\vec{c})$) і додатно визначений ($(\\vec{a}, \\vec{a}) = |\\vec{a}|^2 > 0$ при $\\vec{a} \\ne \\vec{0}$). У декартових координатах: $(\\vec{a}, \\vec{b}) = x_1x_2 + y_1y_2 + z_1z_2$.',
        '**Нерівність Мінковського і фізичний зміст (Означення 23, слайд 14).** Для всіх векторів виконується нерівність трикутника $|\\vec{a} + \\vec{b}| \\le |\\vec{a}| + |\\vec{b}|$. Механічний зміст: робота сили $\\vec{F}$ на переміщенні $\\vec{S}$ дорівнює $A = (\\vec{F}, \\vec{S}) = FS\\cos\\varphi$.',
      ],
      formulas: [
        {
          id: 'm14-f-dot',
          label: 'Скалярний добуток, косинус кута та робота сили',
          latex:
            '(\\vec{a}, \\vec{b}) = x_1x_2 + y_1y_2 + z_1z_2, \\qquad \\cos\\angle(\\vec{a}, \\vec{b}) = \\frac{x_1x_2 + y_1y_2 + z_1z_2}{\\sqrt{x_1^2 + y_1^2 + z_1^2}\\sqrt{x_2^2 + y_2^2 + z_2^2}}, \\qquad A = (\\vec{F}, \\vec{S}).',
        },
      ],
      properties: [
        {
          id: 'm14-p-dot-trap',
          marker: 'Пастка:',
          text: 'Скалярний добуток — це **число**, а не вектор! Тому вираз $((\\vec{a}, \\vec{b}), \\vec{c})$ позбавлений сенсу. Знак $(\\vec{a}, \\vec{b})$ миттєво показує тип кута: $> 0$ — гострий, $= 0$ — прямий, $< 0$ — тупий.',
          highlight: true,
        },
      ],
      proof: {
        title: 'Виведення координатної формули скалярного добутку (слайд 13)',
        paragraphs: [
          'Для ортонормованого репера маємо $(\\vec{\\imath}, \\vec{\\imath}) = (\\vec{\\jmath}, \\vec{\\jmath}) = (\\vec{k}, \\vec{k}) = 1$, а всі попарні скалярні добутки різних ортів дорівнюють $0$.',
          'Розкриваючи за лінійністю $(x_1\\vec{\\imath} + y_1\\vec{\\jmath} + z_1\\vec{k},\\; x_2\\vec{\\imath} + y_2\\vec{\\jmath} + z_2\\vec{k})$, усі 6 перехресних доданків обнуляються, залишаючи лише:',
        ],
        formulas: [
          {
            id: 'm14-pf-dot',
            label: 'Розкриття за лінійністю в репері (i, j, k)',
            latex:
              '(\\vec{a}, \\vec{b}) = x_1x_2(\\vec{\\imath}, \\vec{\\imath}) + y_1y_2(\\vec{\\jmath}, \\vec{\\jmath}) + z_1z_2(\\vec{k}, \\vec{k}) = x_1x_2 + y_1y_2 + z_1z_2.',
          },
        ],
      },
      interactiveLabId: 'm14-dot-proj-lab',
      mission: {
        id: 'mis-m14-orthogonal',
        title: 'Місія: зроби вектори ортогональними',
        description:
          'Пересуньте повзунки bₓ і bᵧ так, щоб ненульовий вектор b став перпендикулярним до a = (4; 0), тобто (a, b) = 0.',
        conditions: {
          isOrthogonal: { equals: 1 },
        },
        successMessage:
          'Точно! При bₓ = 0 (bᵧ ≠ 0) скалярний добуток (a, b) = 0, проекція дорівнює 0, а кут між векторами рівно 90°.',
      },
    },
    {
      id: 'm14-cross-triple',
      number: '4.5',
      title: 'Векторний і мішаний добутки векторів (Означення 24–26, Теореми 11–12, Зауваження 1)',
      paragraphs: [
        '**Означення 24–25 і Теорема 11.** Некомпланарна трійка $\\vec{a}, \\vec{b}, \\vec{c}$ — **права**, якщо підпорядкована правилу правого гвинта (інакше **ліва**). **Векторним добутком** $\\vec{c} = [\\vec{a}, \\vec{b}]$ називається вектор із модулем $|\\vec{c}| = |\\vec{a}||\\vec{b}|\\sin\\varphi$ ($0 \\le \\varphi \\le \\pi$), перпендикулярний до $\\vec{a}$ і $\\vec{b}$ так, що трійка $(\\vec{a}, \\vec{b}, \\vec{c})$ права. Властивості: $[\\vec{a}, \\vec{b}] = -[\\vec{b}, \\vec{a}]$, $[\\vec{a}, \\vec{a}] = \\vec{0}$, лінійність. **Теорема 11:** $\\vec{a} \\parallel \\vec{b} \\iff [\\vec{a}, \\vec{b}] = \\vec{0}$.',
        '**Геометричний і механічний зміст.** Модуль $|[\\vec{a}, \\vec{b}]|$ дорівнює **площі паралелограма** на векторах $\\vec{a}, \\vec{b}$. Момент сили $\\vec{F}$, прикладеної в точці $M$, відносно точки $A$ дорівнює $\\vec{c} = [\\overrightarrow{AM}, \\vec{F}] = [\\vec{F}, \\vec{S}]$ (де $\\vec{S} = \\overrightarrow{MA}$), $|\\vec{c}| = h|\\vec{F}|$.',
        '**Мішаний добуток (Означення 26, Теорема 12, Зауваження 1).** Число $\\vec{a}\\cdot\\vec{b}\\cdot\\vec{c} = ([\\vec{a}, \\vec{b}], \\vec{c})$ дорівнює об’єму паралелепіпеда зі знаком «+» (права трійка) або «−» (ліва трійка). Циклічна перестановка зберігає знак, обмін двох сусідніх змінює його. **Теорема 12:** вектори компланарні $\\iff \\vec{a}\\cdot\\vec{b}\\cdot\\vec{c} = 0$. **Зауваження 1:** $V_{\\text{піраміди}} = V_{\\text{паралелепіпеда}} / 6$.',
      ],
      formulas: [
        {
          id: 'm14-f-cross',
          label: 'Визначникова формула векторного добутку та площа паралелограма',
          latex:
            '[\\vec{a}, \\vec{b}] = \\begin{vmatrix} \\vec{\\imath} & \\vec{\\jmath} & \\vec{k} \\\\ a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\end{vmatrix}, \\qquad S = |[\\vec{a}, \\vec{b}]| = |\\vec{a}||\\vec{b}|\\sin\\varphi.',
        },
        {
          id: 'm14-f-triple',
          label: 'Координатна формула мішаного добутку та об’єм піраміди',
          latex:
            '\\vec{a}\\cdot\\vec{b}\\cdot\\vec{c} = ([\\vec{a}, \\vec{b}], \\vec{c}) = \\begin{vmatrix} a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\\\ c_1 & c_2 & c_3 \\end{vmatrix}, \\qquad V_{\\text{піраміди}} = \\frac{V_{\\text{паралелепіпеда}}}{6} = \\frac{|\\vec{a}\\cdot\\vec{b}\\cdot\\vec{c}|}{6}.',
        },
      ],
      properties: [
        {
          id: 'm14-p-cross-trap',
          marker: 'Пастка:',
          text: 'На слайді 14 лекції є описка $0 \\le \\sin\\angle(\\vec{a}, \\vec{b}) \\le \\pi$ — насправді мається на увазі кут $0 \\le \\angle(\\vec{a}, \\vec{b}) \\le \\pi$ (тоді $0 \\le \\sin\\varphi \\le 1$). А при розкладанні визначника $[\\vec{a}, \\vec{b}]$ не забудьте знак **мінус** перед $\\vec{\\jmath}$!',
          highlight: true,
        },
        {
          id: 'm14-p-triple-typo',
          marker: 'Примітка:',
          text: 'На слайді 17 перед виведенням координатної формули **мішаного** добутку було слово «векторного» — насправді це формула саме мішаного добутку $\\vec{a}\\cdot\\vec{b}\\cdot\\vec{c}$.',
        },
      ],
      proof: {
        title: 'Виведення визначникових формул для [a, b] та a·b·c (слайди 15, 17)',
        paragraphs: [
          'Для ортів маємо $[\\vec{\\imath}, \\vec{\\jmath}] = \\vec{k}$, $[\\vec{\\jmath}, \\vec{k}] = \\vec{\\imath}$, $[\\vec{k}, \\vec{\\imath}] = \\vec{\\jmath}$ (зі зміною знака при перестановці) та $[\\vec{\\imath}, \\vec{\\imath}] = [\\vec{\\jmath}, \\vec{\\jmath}] = [\\vec{k}, \\vec{k}] = \\vec{0}$. Розкриваючи $[a_1\\vec{\\imath}+a_2\\vec{\\jmath}+a_3\\vec{k},\\; b_1\\vec{\\imath}+b_2\\vec{\\jmath}+b_3\\vec{k}]$, отримуємо розклад визначника за 1-м рядком.',
          'Для мішаного добутку використовуємо циклічність $([\\vec{a}, \\vec{b}], \\vec{c}) = (\\vec{a}, [\\vec{b}, \\vec{c}])$ і підставляємо координати $[\\vec{b}, \\vec{c}]$ у скалярний добуток із $\\vec{a}$:',
        ],
        formulas: [
          {
            id: 'm14-pf-triple',
            label: 'Розклад за першим рядком',
            latex:
              '\\vec{a}\\cdot\\vec{b}\\cdot\\vec{c} = a_1\\begin{vmatrix} b_2 & b_3 \\\\ c_2 & c_3 \\end{vmatrix} - a_2\\begin{vmatrix} b_1 & b_3 \\\\ c_1 & c_3 \\end{vmatrix} + a_3\\begin{vmatrix} b_1 & b_2 \\\\ c_1 & c_2 \\end{vmatrix} = \\begin{vmatrix} a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\\\ c_1 & c_2 & c_3 \\end{vmatrix}.',
          },
        ],
      },
      interactiveLabId: 'm14-cross-area-lab',
      mission: {
        id: 'mis-m14-collinear',
        title: 'Місія: зроби вектори колінеарними ([a, b] = 0)',
        description:
          'Налаштуйте координати ненульових векторів a та b так, щоб площа паралелограма впала до 0 і [a, b] = 0 (Теорема 11).',
        conditions: {
          isCollinear: { equals: 1 },
        },
        successMessage:
          'Чудово! Вектори колінеарні (пропорційні), площа S = 0, а векторний добуток [a, b] = 0.',
      },
    },
  ],
  cheatSheet: [
    {
      id: 'm14-cs1',
      given: 'Лінійні операції та замкнена ламана',
      formulaLatex: '\\vec{a} + \\vec{b} = \\vec{b} + \\vec{a}, \\qquad \\sum_{k=1}^{n} \\vec{a}_k = \\vec{0}',
      tip: 'Вектор різниці a − b іде від кінця b до кінця a',
      anchorId: 'm14-vectors-linear',
    },
    {
      id: 'm14-cs2',
      given: 'Колінеарність, компланарність, база',
      formulaLatex: '\\vec{a} \\parallel \\vec{b} \\iff \\vec{a} = \\lambda\\vec{b}; \\qquad \\vec{d} = \\lambda\\vec{a} + \\mu\\vec{b} + \\nu\\vec{c}',
      tip: 'У ℝ³ будь-які 4 вектори лінійно залежні',
      anchorId: 'm14-lin-dep-basis',
    },
    {
      id: 'm14-cs3',
      given: 'Проекція, довжина, напрямні косинуси',
      formulaLatex: '\\operatorname{pr}_{\\vec{u}}\\vec{a} = |\\vec{a}|\\cos\\varphi, \\qquad \\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1',
      tip: 'При тупому куті проекція від’ємна',
      anchorId: 'm14-proj-coords',
    },
    {
      id: 'm14-cs4',
      given: 'Скалярний добуток та ортогональність',
      formulaLatex: '(\\vec{a}, \\vec{b}) = x_1x_2 + y_1y_2 + z_1z_2, \\qquad \\vec{a} \\perp \\vec{b} \\iff (\\vec{a}, \\vec{b}) = 0',
      tip: 'Результат — число; робота сили A = (F, S)',
      anchorId: 'm14-dot-product',
    },
    {
      id: 'm14-cs5',
      given: 'Векторний добуток і площа паралелограма',
      formulaLatex: '[\\vec{a}, \\vec{b}] = \\begin{vmatrix} \\vec{\\imath} & \\vec{\\jmath} & \\vec{k} \\\\ a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\end{vmatrix}, \\qquad S = |[\\vec{a}, \\vec{b}]|',
      tip: 'Не забудьте мінус перед j; [a, b] = 0 ⟺ a ∥ b',
      anchorId: 'm14-cross-triple',
    },
    {
      id: 'm14-cs6',
      given: 'Мішаний добуток та об’єми',
      formulaLatex: 'V_{\\text{пар.}} = |\\vec{a}\\cdot\\vec{b}\\cdot\\vec{c}|, \\qquad V_{\\text{пір.}} = \\frac{|\\vec{a}\\cdot\\vec{b}\\cdot\\vec{c}|}{6}',
      tip: 'a·b·c = 0 ⟺ вектори компланарні',
      anchorId: 'm14-cross-triple',
    },
  ],
  examples: [
    {
      id: 'ex-14-1-basic',
      subtopicId: '4.1',
      subtopicTitle: 'Довжина, проекція та скалярний добуток',
      level: 'basic',
      title: 'Скалярний добуток, довжина і робота сили',
      statement:
        'Знайдіть скалярний добуток $(\\vec{a}, \\vec{b})$ та довжину $|\\vec{a}|$ для $\\vec{a} = (3;\\, 4;\\, 0)$ і $\\vec{b} = (2;\\, -1;\\, 5)$, а також роботу сили $\\vec{a}$ на переміщенні $\\vec{b}$.',
      givens: [
        { id: 'g1', symbolLatex: '\\vec{a}', valueLatex: '(3;\\, 4;\\, 0)', color: 'blue' },
        { id: 'g2', symbolLatex: '\\vec{b}', valueLatex: '(2;\\, -1;\\, 5)', color: 'emerald' },
      ],
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Обчислюємо скалярний добуток (роботу A)',
          prompt: 'За формулою $x_1x_2 + y_1y_2 + z_1z_2$ знайдіть $(\\vec{a}, \\vec{b})$:',
          interaction: {
            type: 'numeric',
            label: '$(\\vec{a}, \\vec{b}) =$',
            expected: 2,
            placeholder: 'Число',
          },
          hint: '$3\\cdot 2 + 4\\cdot(-1) + 0\\cdot 5 = 6 - 4 + 0 = 2$.',
          why: 'Оскільки $(\\vec{a}, \\vec{b}) = 2 > 0$, кут між векторами гострий, і робота сили $A = 2$.',
          resultFormula: '(\\vec{a}, \\vec{b}) = 6 - 4 + 0 = 2',
          visualStep: 1,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Обчислюємо довжину |a|',
          prompt: 'Знайдіть $|\\vec{a}| = \\sqrt{3^2 + 4^2 + 0^2}$:',
          interaction: {
            type: 'numeric',
            label: '$|\\vec{a}| =$',
            expected: 5,
            placeholder: 'Число',
          },
          hint: '$\\sqrt{9 + 16 + 0} = \\sqrt{25} = 5$.',
          why: 'Це класична єгипетська трійка $(3; 4; 5)$: $\\cos\\alpha = 3/5$, $\\cos\\beta = 4/5$, $\\cos\\gamma = 0$.',
          resultFormula: '|\\vec{a}| = \\sqrt{25} = 5',
          visualStep: 1,
        },
      ],
      finalAnswer: '$(\\vec{a}, \\vec{b}) = 2$ (робота $A = 2$), $|\\vec{a}| = 5$.',
      visual: {
        dimension: '2d',
        caption: 'Проєкція на площину Oxy: вектори (3; 4) і (2; −1) утворюють гострий кут ((a, b) = 2 > 0).',
        scene: {
          kind: '2d-euclidean-vectors',
          x: [3, 4],
          y: [2, -1],
          showSum: true,
        },
      },
    },
    {
      id: 'ex-14-1-practical',
      subtopicId: '4.1',
      subtopicTitle: 'Довжина, проекція та скалярний добуток',
      level: 'practical',
      title: 'Проекція вектора на вектор і перевірка ортогональності',
      statement:
        'Знайдіть проекцію $\\operatorname{pr}_{\\vec{a}}\\vec{b}$ вектора $\\vec{b} = (2;\\, 1;\\, 2)$ на вісь вектора $\\vec{a} = (2;\\, 2;\\, 1)$, а також знайдіть параметр $t$, при якому $\\vec{a} \\perp (t;\\, 1;\\, -2)$.',
      givens: [
        { id: 'g1', symbolLatex: '\\vec{a}', valueLatex: '(2;\\, 2;\\, 1)', color: 'blue' },
        { id: 'g2', symbolLatex: '\\vec{b}', valueLatex: '(2;\\, 1;\\, 2)', color: 'emerald' },
      ],
      step0Plan: {
        prompt: 'Як знайти проекцію $\\operatorname{pr}_{\\vec{a}}\\vec{b}$, не обчислюючи кут $\\varphi$ через $\\arccos$?',
        options: [
          {
            id: 'a',
            text: 'Скористатися формулою $\\operatorname{pr}_{\\vec{a}}\\vec{b} = \\frac{(\\vec{a}, \\vec{b})}{|\\vec{a}|}$ безпосередньо з Означення 21',
          },
          {
            id: 'b',
            text: 'Поділити $(\\vec{a}, \\vec{b})$ на довжину $|\\vec{b}|$',
          },
          {
            id: 'c',
            text: 'Обчислити модуль векторного добутку $|[\\vec{a}, \\vec{b}]|$',
          },
        ],
        correctId: 'a',
        hint: 'Ділити потрібно на довжину того вектора, НА який проектуємо (тут $|\\vec{a}|$).',
        explanation:
          'Оскільки $(\\vec{a}, \\vec{b}) = |\\vec{a}|\\operatorname{pr}_{\\vec{a}}\\vec{b}$, миттєво дістаємо $\\operatorname{pr}_{\\vec{a}}\\vec{b} = (\\vec{a}, \\vec{b}) / |\\vec{a}|$.',
      },
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Обчислюємо (a, b) і |a|',
          prompt: 'Знайдіть скалярний добуток $(\\vec{a}, \\vec{b})$ і довжину $|\\vec{a}|$:',
          predictVisual: {
            prompt:
              'Координати обох векторів $\\vec{a} = (2; 2; 1)$ і $\\vec{b} = (2; 1; 2)$ додатні. Перед обчисленням передбачте знак проекції $\\operatorname{pr}_{\\vec{a}}\\vec{b}$:',
            options: [
              { id: 'a', text: 'Додатна (кут гострий)' },
              { id: 'b', text: 'Від’ємна (кут тупий)' },
              { id: 'c', text: 'Нульова (ортогональні)' },
            ],
            correctId: 'a',
            explanation: 'Сума попарних добутків додатних координат строго додатна, отже проекція $> 0$.',
          },
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: '(\\vec{a}, \\vec{b}) =' },
              { id: 'b1', kind: 'blank', blankId: 'dot', placeholder: '(a,b)', expected: ['8'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\qquad |\\vec{a}| =' },
              { id: 'b2', kind: 'blank', blankId: 'la', placeholder: '|a|', expected: ['3'], color: 'emerald', width: 'sm' },
            ],
          },
          hint: '$(\\vec{a}, \\vec{b}) = 2\\cdot 2 + 2\\cdot 1 + 1\\cdot 2 = 8$; $|\\vec{a}| = \\sqrt{4 + 4 + 1} = 3$.',
          why: 'Звідси $\\operatorname{pr}_{\\vec{a}}\\vec{b} = \\frac{8}{3}$.',
          resultFormula: '\\operatorname{pr}_{\\vec{a}}\\vec{b} = \\frac{8}{3}',
          visualStep: 1,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Знаходимо t із умови ортогональності',
          prompt: 'З умови $(\\vec{a}, (t; 1; -2)) = 0$ знайдіть $t$:',
          interaction: {
            type: 'numeric',
            label: '$t =$',
            expected: 0,
            placeholder: 'Число',
          },
          hint: '$2t + 2(1) + 1(-2) = 2t + 2 - 2 = 2t = 0 \\implies t = 0$.',
          why: 'Перевірка: $(2; 2; 1) \\cdot (0; 1; -2) = 0 + 2 - 2 = 0$, отже вектори ортогональні.',
          resultFormula: '2t + 2 - 2 = 0 \\implies t = 0',
          visualStep: 1,
        },
      ],
      finalAnswer: '$\\operatorname{pr}_{\\vec{a}}\\vec{b} = \\frac{8}{3}$, при $t = 0$ вектори ортогональні.',
      visual: {
        dimension: '2d',
        caption: 'Ілюстрація гострого кута між проекціями векторів (2; 2) і (2; 1) на площину Oxy.',
        scene: {
          kind: '2d-euclidean-vectors',
          x: [2, 2],
          y: [2, 1],
          showSum: true,
        },
      },
    },
    {
      id: 'ex-14-2-basic',
      subtopicId: '4.2',
      subtopicTitle: 'Векторний добуток і площа паралелограма',
      level: 'basic',
      title: 'Векторний добуток [a, b] та площа паралелограма',
      statement:
        'Для векторів $\\vec{a} = (2;\\, 1;\\, 0)$ і $\\vec{b} = (0;\\, 3;\\, 0)$ знайдіть векторний добуток $[\\vec{a}, \\vec{b}]$ і площу паралелограма на них.',
      givens: [
        { id: 'g1', symbolLatex: '\\vec{a}', valueLatex: '(2;\\, 1;\\, 0)', color: 'blue' },
        { id: 'g2', symbolLatex: '\\vec{b}', valueLatex: '(0;\\, 3;\\, 0)', color: 'emerald' },
      ],
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Обчислюємо координати [a, b] через визначник',
          prompt: 'Запишіть координати $[\\vec{a}, \\vec{b}] = (c_x;\\, c_y;\\, c_z)$:',
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: 'c_x=' },
              { id: 'b1', kind: 'blank', blankId: 'cx', placeholder: 'cₓ', expected: ['0'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\; c_y=' },
              { id: 'b2', kind: 'blank', blankId: 'cy', placeholder: 'cᵧ', expected: ['0'], color: 'emerald', width: 'sm' },
              { id: 'm3', kind: 'math', latex: ',\\; c_z=' },
              { id: 'b3', kind: 'blank', blankId: 'cz', placeholder: 'c_z', expected: ['6'], color: 'amber', width: 'sm' },
            ],
          },
          hint: '$c_z = \\begin{vmatrix} 2 & 1 \\\\ 0 & 3 \\end{vmatrix} = 6 - 0 = 6$.',
          why: 'Оскільки обидва вектори лежать у площині $Oxy$, їхній векторний добуток напрямлений уздовж осі $Oz$: $(0; 0; 6)$.',
          resultFormula: '[\\vec{a}, \\vec{b}] = (0;\\; 0;\\; 6) = 6\\vec{k}',
          visualStep: 1,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Знаходимо площу паралелограма S',
          prompt: 'Чому дорівнює площа паралелограма $S = |[\\vec{a}, \\vec{b}]|$?',
          interaction: {
            type: 'numeric',
            label: '$S =$',
            expected: 6,
            placeholder: 'Число',
          },
          hint: '$S = \\sqrt{0^2 + 0^2 + 6^2} = 6$.',
          why: 'Модуль векторного добутку завжди дорівнює площі паралелограма (а половина — площі трикутника: $S_{\\triangle} = 3$).',
          resultFormula: 'S = |[\\vec{a}, \\vec{b}]| = 6',
          visualStep: 1,
        },
      ],
      finalAnswer: '$[\\vec{a}, \\vec{b}] = (0;\\; 0;\\; 6)$, площа $S = 6$.',
      visual: {
        dimension: '2d',
        caption: 'Паралелограм на векторах (2; 1) і (0; 3) має площу S = |[a, b]| = 6.',
        scene: {
          kind: '2d-linear-basis',
          e1: [2, 1],
          e2: [0, 3],
          c1: 1,
          c2: 1,
          showParallelogram: true,
          targetLabel: 'S = 6',
        },
      },
    },
    {
      id: 'ex-14-2-practical',
      subtopicId: '4.2',
      subtopicTitle: 'Векторний добуток і площа паралелограма',
      level: 'practical',
      title: 'Векторний добуток у просторі та момент сили',
      statement:
        'Сила $\\vec{F} = (1;\\; 0;\\; 2)$ прикладена в точці $M$, причому $\\overrightarrow{AM} = (2;\\; 1;\\; 0)$. Знайдіть момент сили $\\vec{M} = [\\overrightarrow{AM}, \\vec{F}]$ відносно точки $A$.',
      givens: [
        { id: 'g1', symbolLatex: '\\overrightarrow{AM}', valueLatex: '(2;\\, 1;\\, 0)', color: 'blue' },
        { id: 'g2', symbolLatex: '\\vec{F}', valueLatex: '(1;\\, 0;\\, 2)', color: 'emerald' },
      ],
      step0Plan: {
        prompt: 'Який порядок множників у формулі моменту сили відносно точки $A$?',
        options: [
          {
            id: 'a',
            text: 'Записати визначник $\\begin{vmatrix} \\vec{\\imath} & \\vec{\\jmath} & \\vec{k} \\\\ 2 & 1 & 0 \\\\ 1 & 0 & 2 \\end{vmatrix}$ — вектор плеча $\\overrightarrow{AM}$ у 2-му рядку, силу $\\vec{F}$ у 3-му',
          },
          {
            id: 'b',
            text: 'Обчислити скалярний добуток $(\\overrightarrow{AM}, \\vec{F})$',
          },
          {
            id: 'c',
            text: 'Додати вектори $\\overrightarrow{AM} + \\vec{F}$',
          },
        ],
        correctId: 'a',
        hint: 'Момент сили — це векторний добуток $[\\overrightarrow{AM}, \\vec{F}]$, а перестановка рядків змінює його знак!',
        explanation:
          'За формулою зі слайда 16 момент сили відносно $A$ дорівнює векторному добутку $[\\overrightarrow{AM}, \\vec{F}]$.',
      },
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Обчислюємо всі три координати моменту сили',
          prompt: 'Розкладіть визначник $\\begin{vmatrix} \\vec{\\imath} & \\vec{\\jmath} & \\vec{k} \\\\ 2 & 1 & 0 \\\\ 1 & 0 & 2 \\end{vmatrix}$ за 1-м рядком (увага на знак перед $\\vec{\\jmath}$!):',
          predictVisual: {
            prompt:
              'Перед перевіркою векторного добутку, чи буде момент $\\vec{M}$ перпендикулярним і до $\\overrightarrow{AM}$, і до $\\vec{F}$?',
            options: [
              { id: 'a', text: 'Так, за Означенням 25 векторний добуток ортогональний до обох множників' },
              { id: 'b', text: 'Ні, він завжди лежить у площині цих двох векторів' },
            ],
            correctId: 'a',
            explanation:
              'Перевірити себе легко: $(\\vec{M}, \\overrightarrow{AM}) = 0$ та $(\\vec{M}, \\vec{F}) = 0$.',
          },
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: 'M_x=' },
              { id: 'b1', kind: 'blank', blankId: 'mx', placeholder: 'Mₓ', expected: ['2'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\; M_y=' },
              { id: 'b2', kind: 'blank', blankId: 'my', placeholder: 'Mᵧ', expected: ['-4'], color: 'rose', width: 'sm' },
              { id: 'm3', kind: 'math', latex: ',\\; M_z=' },
              { id: 'b3', kind: 'blank', blankId: 'mz', placeholder: 'M_z', expected: ['-1'], color: 'amber', width: 'sm' },
            ],
          },
          hint: '$M_x = 1\\cdot 2 - 0 = 2$; $M_y = -(2\\cdot 2 - 0) = -4$; $M_z = 2\\cdot 0 - 1\\cdot 1 = -1$.',
          why: 'Перевірка ортогональності: $2(2) + (-4)(1) + (-1)(0) = 0$ і $2(1) + (-4)(0) + (-1)(2) = 0$!',
          resultFormula: '\\vec{M} = (2;\\; -4;\\; -1)',
          visualStep: 1,
        },
      ],
      finalAnswer: 'Момент сили $\\vec{M} = (2;\\; -4;\\; -1)$.',
      visual: {
        dimension: '3d',
        caption: 'Плече AM(2; 1; 0), сила F(1; 0; 2) і момент M(2; −4; −1) утворюють праву ортогональну конфігурацію.',
        scene: {
          kind: '3d-parallelepiped',
          a: [2, 1, 0],
          b: [1, 0, 2],
          c: [2, -4, -1],
          mode: 'parallelepiped',
        },
      },
    },
    {
      id: 'ex-14-3-basic',
      subtopicId: '4.3',
      subtopicTitle: 'Мішаний добуток, компланарність і об’єми',
      level: 'basic',
      title: 'Об’єм паралелепіпеда та піраміди',
      statement:
        'Знайдіть мішаний добуток $\\vec{a}\\cdot\\vec{b}\\cdot\\vec{c}$, орієнтацію трійки, об’єм паралелепіпеда та піраміди на векторах $\\vec{a} = (3; 0; 0)$, $\\vec{b} = (1; 2; 0)$, $\\vec{c} = (2; 1; 4)$.',
      givens: [
        { id: 'g1', symbolLatex: '\\vec{a},\\vec{b},\\vec{c}', valueLatex: '(3;0;0),\\; (1;2;0),\\; (2;1;4)', color: 'blue' },
      ],
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Обчислюємо визначник 3×3 (трикутна матриця)',
          prompt: 'Знайдіть мішаний добуток $\\vec{a}\\cdot\\vec{b}\\cdot\\vec{c}$:',
          interaction: {
            type: 'numeric',
            label: '$\\vec{a}\\cdot\\vec{b}\\cdot\\vec{c} =$',
            expected: 24,
            placeholder: 'Число',
          },
          hint: 'Це нижньотрикутний визначник: $3 \\cdot 2 \\cdot 4 = 24 > 0$ (права трійка).',
          why: 'Оскільки результат додатний, трійка $(\\vec{a}, \\vec{b}, \\vec{c})$ права, а об’єм паралелепіпеда $V_{\\text{пар.}} = 24$.',
          resultFormula: '\\vec{a}\\cdot\\vec{b}\\cdot\\vec{c} = 3 \\cdot 2 \\cdot 4 = 24',
          visualStep: 1,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Обчислюємо об’єм піраміди (Зауваження 1)',
          prompt: 'Знайдіть $V_{\\text{піраміди}} = V_{\\text{паралелепіпеда}} / 6$:',
          interaction: {
            type: 'numeric',
            label: '$V_{\\text{пір.}} =$',
            expected: 4,
            placeholder: 'Число',
          },
          hint: '$24 / 6 = 4$.',
          why: 'Об’єм трикутної піраміди завжди дорівнює $1/6$ об’єму паралелепіпеда на тих самих ребрах.',
          resultFormula: 'V_{\\text{пір.}} = \\frac{24}{6} = 4',
          visualStep: 1,
        },
      ],
      finalAnswer: '$\\vec{a}\\cdot\\vec{b}\\cdot\\vec{c} = 24$ (права трійка), $V_{\\text{пар.}} = 24$, $V_{\\text{пір.}} = 4$.',
      visual: {
        dimension: '3d',
        caption: 'Паралелепіпед на векторах (3; 0; 0), (1; 2; 0), (2; 1; 4) має об’єм 24.',
        scene: {
          kind: '3d-parallelepiped',
          a: [3, 0, 0],
          b: [1, 2, 0],
          c: [2, 1, 4],
          mode: 'parallelepiped',
        },
      },
    },
    {
      id: 'ex-14-3-practical',
      subtopicId: '4.3',
      subtopicTitle: 'Мішаний добуток, компланарність і об’єми',
      level: 'practical',
      title: 'Перевірка компланарності з параметром (Теорема 12)',
      statement:
        'Знайдіть значення параметра $m$, при якому вектори $\\vec{a} = (1; 2; 1)$, $\\vec{b} = (2; 1; -1)$ і $\\vec{c} = (1; -1; m)$ є компланарними.',
      givens: [
        { id: 'g1', symbolLatex: '\\vec{a},\\vec{b},\\vec{c}', valueLatex: '(1;2;1),\\; (2;1;-1),\\; (1;-1;m)', color: 'blue' },
      ],
      step0Plan: {
        prompt: 'Який критерій визначає компланарність трьох векторів у просторі?',
        options: [
          {
            id: 'a',
            text: 'Прирівняти мішаний добуток (визначник $3\\times 3$ із координат векторів) до нуля і розв’язати рівняння відносно $m$',
          },
          {
            id: 'b',
            text: 'Прирівняти скалярний добуток $(\\vec{a}, \\vec{b})$ до нуля',
          },
          {
            id: 'c',
            text: 'Перевірити, чи сума координат кожного вектора однакова',
          },
        ],
        correctId: 'a',
        hint: 'Теорема 12: вектори компланарні $\\iff \\vec{a}\\cdot\\vec{b}\\cdot\\vec{c} = 0$.',
        explanation:
          'Прирівнявши визначник до нуля, отримаємо лінійне рівняння для $m$.',
      },
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Обчислюємо визначник як функцію від m',
          prompt: 'Розкладіть $\\begin{vmatrix} 1 & 2 & 1 \\\\ 2 & 1 & -1 \\\\ 1 & -1 & m \\end{vmatrix}$ за 1-м рядком і знайдіть значення $m$, при якому він дорівнює $0$:',
          predictVisual: {
            prompt:
              'Коли $\\vec{c} = \\vec{b} - \\vec{a}$ (перевірте при $m = -2$!), у якій фігурі опиняться всі три вектори на 3D-сцені?',
            options: [
              { id: 'a', text: 'У спільній площині (об’єм $V = 0$, компланарна трійка)' },
              { id: 'b', text: 'Утворюють куб з об’ємом $8$' },
            ],
            correctId: 'a',
            explanation:
              'Оскільки $\\vec{c}$ є лінійною комбінацією $\\vec{b} - \\vec{a}$, усі три вектори лежать в одній площині.',
          },
          interaction: {
            type: 'numeric',
            label: '$m =$',
            expected: -2,
            placeholder: 'Число',
          },
          hint: '$1(m - 1) - 2(2m + 1) + 1(-2 - 1) = -3m - 6 = 0 \\implies m = -2$.',
          why: 'Дійсно, при $m = -2$: $\\vec{b} - \\vec{a} = (2-1;\\, 1-2;\\, -1-1) = (1;\\, -1;\\, -2) = \\vec{c}$!',
          resultFormula: '-3m - 6 = 0 \\implies m = -2',
          visualStep: 1,
        },
      ],
      finalAnswer: 'При $m = -2$ вектори компланарні ($\\vec{a}\\cdot\\vec{b}\\cdot\\vec{c} = 0$).',
      visual: {
        dimension: '3d',
        caption: 'При m = −2 усі три вектори (1; 2; 1), (2; 1; −1), (1; −1; −2) компланарні (лежать в одній площині).',
        scene: {
          kind: '3d-parallelepiped',
          a: [1, 2, 1],
          b: [2, 1, -1],
          c: [1, -1, -2],
          mode: 'coplanar',
        },
      },
    },
  ],
  quiz: [
    {
      id: 'q-m14-1',
      moduleId: 'mod14',
      type: 'choice',
      prompt: 'Яка кількість векторів у просторі $\\mathbb{R}^3$ **завжди** утворює лінійно залежну систему (Теорема 5)?',
      options: [
        { id: 'a', text: 'Будь-які $4$ вектори' },
        { id: 'b', text: 'Лише паралельні вектори' },
        { id: 'c', text: 'Лише $2$ ненульові вектори' },
        { id: 'd', text: 'Тільки $3$ некомпланарні вектори' },
      ],
      correctId: 'a',
      explanation: 'За Теоремою 5 будь-які чотири вектори тривимірного простору лінійно залежні.',
      theoryModuleId: 'mod14',
      theoryAnchorId: 'm14-lin-dep-basis',
      theoryLinkLabel: 'Лінійна залежність векторів',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Чим визначається **база в просторі** $\\mathbb{R}^3$ (Означення 13)?',
          options: [
            { id: 'a', text: 'Трійкою довільних лінійно незалежних (некомпланарних) векторів' },
            { id: 'b', text: 'Будь-якими трьома векторами однієї площини' },
            { id: 'c', text: 'Двома неколінеарними векторами' },
            { id: 'd', text: 'Чотирма векторами з однаковими довжинами' },
          ],
          correctId: 'a',
          explanation: 'Три некомпланарні (лінійно незалежні) вектори утворюють базу в просторі.',
        },
        {
          variantId: 'v2',
          prompt: 'Яка умова гарантує, що система $\\vec{a}_1, \\ldots, \\vec{a}_n$ є **лінійно залежною** (Теорема 2)?',
          options: [
            { id: 'a', text: 'Серед векторів системи є нульовий вектор $\\vec{0}$' },
            { id: 'b', text: 'Усі вектори мають одиничну довжину' },
            { id: 'c', text: 'Усі вектори попарно перпендикулярні' },
          ],
          correctId: 'a',
          explanation: 'Якщо, наприклад, $\\vec{a}_1 = \\vec{0}$, то $1\\cdot\\vec{0} + 0\\cdot\\vec{a}_2 + \\cdots + 0\\cdot\\vec{a}_n = \\vec{0}$ (лінійна залежність).',
        },
      ],
    },
    {
      id: 'q-m14-2',
      moduleId: 'mod14',
      type: 'numeric',
      prompt: 'Знайдіть скалярний добуток $(\\vec{a}, \\vec{b})$ для векторів $\\vec{a} = (3; -2; 4)$ та $\\vec{b} = (2; 5; 1)$.',
      inputLabel: '$(\\vec{a}, \\vec{b}) =$',
      expected: 0,
      placeholder: 'Число',
      explanation: '$3\\cdot 2 + (-2)\\cdot 5 + 4\\cdot 1 = 6 - 10 + 4 = 0$ (вектори ортогональні!).',
      theoryModuleId: 'mod14',
      theoryAnchorId: 'm14-dot-product',
      theoryLinkLabel: 'Скалярний добуток',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Знайдіть роботу $A = (\\vec{F}, \\vec{S})$ сили $\\vec{F} = (4; 1; -2)$ на переміщенні $\\vec{S} = (3; -2; 1)$.',
          inputLabel: '$A =$',
          expected: 8,
          placeholder: 'Число',
          explanation: '$A = 4\\cdot 3 + 1\\cdot(-2) + (-2)\\cdot 1 = 12 - 2 - 2 = 8$.',
        },
        {
          variantId: 'v2',
          prompt: 'Знайдіть параметр $k$, при якому вектори $\\vec{a} = (2; k; -1)$ і $\\vec{b} = (3; 2; 4)$ ортогональні.',
          inputLabel: '$k =$',
          expected: -1,
          placeholder: 'Число',
          explanation: '$2\\cdot 3 + 2k + (-1)\\cdot 4 = 2 + 2k = 0 \\implies k = -1$.',
        },
      ],
    },
    {
      id: 'q-m14-3',
      moduleId: 'mod14',
      type: 'numeric',
      prompt: 'Знайдіть проекцію $\\operatorname{pr}_{\\vec{a}}\\vec{b}$ вектора $\\vec{b} = (2; 1; 1)$ на вісь вектора $\\vec{a} = (3; 0; 4)$.',
      inputLabel: '$\\operatorname{pr}_{\\vec{a}}\\vec{b} =$',
      expected: 2,
      placeholder: 'Число',
      checkpoint: {
        label: 'Проміжний крок: довжина $|\\vec{a}|$',
        placeholder: 'Число',
        expected: ['5'],
        numericExpected: 5,
        methodErrorHint: '$|\\vec{a}| = \\sqrt{3^2 + 0^2 + 4^2} = \\sqrt{25} = 5$.',
      },
      explanation: '$(\\vec{a}, \\vec{b}) = 6 + 0 + 4 = 10$, $|\\vec{a}| = 5$, отже $\\operatorname{pr}_{\\vec{a}}\\vec{b} = \\frac{10}{5} = 2$.',
      theoryModuleId: 'mod14',
      theoryAnchorId: 'm14-proj-coords',
      theoryLinkLabel: 'Проекція вектора на вісь',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Знайдіть проекцію $\\operatorname{pr}_{\\vec{a}}\\vec{b}$ вектора $\\vec{b} = (3; 2; 6)$ на вісь вектора $\\vec{a} = (3; 0; 4)$.',
          inputLabel: '$\\operatorname{pr}_{\\vec{a}}\\vec{b} =$',
          expected: 6.6,
          tolerance: 0.02,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: довжина $|\\vec{a}|$',
            placeholder: 'Число',
            expected: ['5'],
            numericExpected: 5,
            methodErrorHint: '$|\\vec{a}| = \\sqrt{3^2 + 0^2 + 4^2} = 5$.',
          },
          explanation: '$(\\vec{a}, \\vec{b}) = 9 + 0 + 24 = 33$, $|\\vec{a}| = 5$, отже $\\operatorname{pr}_{\\vec{a}}\\vec{b} = \\frac{33}{5} = 6.6$.',
        },
        {
          variantId: 'v2',
          prompt: 'Знайдіть проекцію $\\operatorname{pr}_{\\vec{a}}\\vec{b}$ вектора $\\vec{b} = (1; 2; 2)$ на вісь вектора $\\vec{a} = (6; 8; 0)$.',
          inputLabel: '$\\operatorname{pr}_{\\vec{a}}\\vec{b} =$',
          expected: 2.2,
          tolerance: 0.02,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: довжина $|\\vec{a}|$',
            placeholder: 'Число',
            expected: ['10'],
            numericExpected: 10,
            methodErrorHint: '$|\\vec{a}| = \\sqrt{36 + 64 + 0} = 10$.',
          },
          explanation: '$(\\vec{a}, \\vec{b}) = 6 + 16 + 0 = 22$, $|\\vec{a}| = 10$, отже $\\operatorname{pr}_{\\vec{a}}\\vec{b} = \\frac{22}{10} = 2.2$.',
        },
      ],
    },
    {
      id: 'q-m14-4',
      moduleId: 'mod14',
      type: 'numeric',
      prompt: 'Знайдіть площу паралелограма $S = |[\\vec{a}, \\vec{b}]|$, побудованого на векторах $\\vec{a} = (3; 0; 4)$ і $\\vec{b} = (0; 2; 0)$.',
      inputLabel: '$S =$',
      expected: 10,
      placeholder: 'Число',
      checkpoint: {
        label: 'Проміжний крок: $x$-координата векторного добутку $[\\vec{a}, \\vec{b}]_x$',
        placeholder: 'Число',
        expected: ['-8'],
        numericExpected: -8,
        methodErrorHint: '$[\\vec{a}, \\vec{b}]_x = a_2 b_3 - a_3 b_2 = 0\\cdot 0 - 4\\cdot 2 = -8$.',
      },
      explanation: '$[\\vec{a}, \\vec{b}] = (-8; 0; 6)$, тому $S = \\sqrt{(-8)^2 + 0^2 + 6^2} = \\sqrt{100} = 10$.',
      theoryModuleId: 'mod14',
      theoryAnchorId: 'm14-cross-triple',
      theoryLinkLabel: 'Векторний добуток і площа',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Знайдіть площу паралелограма на векторах $\\vec{a} = (3; 0; 0)$ та $\\vec{b} = (0; 4; 0)$.',
          inputLabel: '$S =$',
          expected: 12,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: $z$-координата $[\\vec{a}, \\vec{b}]_z$',
            placeholder: 'Число',
            expected: ['12'],
            numericExpected: 12,
            methodErrorHint: '$[\\vec{a}, \\vec{b}]_z = 3\\cdot 4 - 0\\cdot 0 = 12$.',
          },
          explanation: '$[\\vec{a}, \\vec{b}] = (0; 0; 12)$, отже $S = 12$.',
        },
        {
          variantId: 'v2',
          prompt: 'Знайдіть площу паралелограма на векторах $\\vec{a} = (1; 2; 0)$ та $\\vec{b} = (3; 1; 0)$.',
          inputLabel: '$S =$',
          expected: 5,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: $z$-координата $[\\vec{a}, \\vec{b}]_z$',
            placeholder: 'Число',
            expected: ['-5'],
            numericExpected: -5,
            methodErrorHint: '$[\\vec{a}, \\vec{b}]_z = 1\\cdot 1 - 2\\cdot 3 = -5$.',
          },
          explanation: '$[\\vec{a}, \\vec{b}] = (0; 0; -5)$, отже площа $S = |-5| = 5$.',
        },
      ],
    },
    {
      id: 'q-m14-5',
      moduleId: 'mod14',
      type: 'numeric',
      prompt: 'Знайдіть об’єм трикутної піраміди $V_{\\text{пір.}}$, побудованої на векторах $\\vec{a} = (3; 0; 0)$, $\\vec{b} = (1; 4; 0)$, $\\vec{c} = (2; 1; 3)$.',
      inputLabel: '$V_{\\text{пір.}} =$',
      expected: 6,
      placeholder: 'Число',
      checkpoint: {
        label: 'Проміжний крок: мішаний добуток $\\vec{a}\\cdot\\vec{b}\\cdot\\vec{c}$',
        placeholder: 'Число',
        expected: ['36'],
        numericExpected: 36,
        methodErrorHint: 'Визначник трикутної матриці: $3\\cdot 4\\cdot 3 = 36$.',
      },
      explanation: '$V_{\\text{пар.}} = 3\\cdot 4\\cdot 3 = 36$, отже $V_{\\text{пір.}} = \\frac{36}{6} = 6$.',
      theoryModuleId: 'mod14',
      theoryAnchorId: 'm14-cross-triple',
      theoryLinkLabel: 'Мішаний добуток і об’єми',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Знайдіть об’єм трикутної піраміди на векторах $\\vec{a} = (2; 0; 0)$, $\\vec{b} = (0; 3; 0)$, $\\vec{c} = (1; 1; 5)$.',
          inputLabel: '$V_{\\text{пір.}} =$',
          expected: 5,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: мішаний добуток $\\vec{a}\\cdot\\vec{b}\\cdot\\vec{c}$',
            placeholder: 'Число',
            expected: ['30'],
            numericExpected: 30,
            methodErrorHint: 'Визначник дорівнює $2\\cdot 3\\cdot 5 = 30$.',
          },
          explanation: '$V_{\\text{пар.}} = 30$, отже $V_{\\text{пір.}} = \\frac{30}{6} = 5$.',
        },
        {
          variantId: 'v2',
          prompt: 'Знайдіть об’єм трикутної піраміди на векторах $\\vec{a} = (4; 0; 0)$, $\\vec{b} = (1; 3; 0)$, $\\vec{c} = (0; 2; 2)$.',
          inputLabel: '$V_{\\text{пір.}} =$',
          expected: 4,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: мішаний добуток $\\vec{a}\\cdot\\vec{b}\\cdot\\vec{c}$',
            placeholder: 'Число',
            expected: ['24'],
            numericExpected: 24,
            methodErrorHint: 'Визначник дорівнює $4\\cdot 3\\cdot 2 = 24$.',
          },
          explanation: '$V_{\\text{пар.}} = 24$, отже $V_{\\text{пір.}} = \\frac{24}{6} = 4$.',
        },
      ],
    },
    {
      id: 'q-m14-6',
      moduleId: 'mod14',
      type: 'choice',
      prompt: 'Два вектори мають напрямні косинуси $\\cos\\alpha = \\frac{1}{3}$ і $\\cos\\beta = \\frac{2}{3}$. Чому дорівнює $|\\cos\\gamma|$?',
      options: [
        { id: 'a', text: '$\\frac{2}{3}$' },
        { id: 'b', text: '$\\frac{1}{3}$' },
        { id: 'c', text: '$\\frac{4}{9}$' },
        { id: 'd', text: '$0$' },
      ],
      correctId: 'a',
      explanation: '$\\cos^2\\gamma = 1 - \\frac{1}{9} - \\frac{4}{9} = \\frac{4}{9} \\implies |\\cos\\gamma| = \\frac{2}{3}$.',
      theoryModuleId: 'mod14',
      theoryAnchorId: 'm14-proj-coords',
      theoryLinkLabel: 'Напрямні косинуси',
      variants: [
        {
          variantId: 'v1',
          prompt: 'У вектора $\\cos\\alpha = \\frac{3}{5}$, $\\cos\\beta = 0$. Знайдіть $|\\cos\\gamma|$:',
          options: [
            { id: 'a', text: '$\\frac{4}{5}$' },
            { id: 'b', text: '$\\frac{2}{5}$' },
            { id: 'c', text: '$\\frac{16}{25}$' },
          ],
          correctId: 'a',
          explanation: '$\\cos^2\\gamma = 1 - \\frac{9}{25} = \\frac{16}{25} \\implies |\\cos\\gamma| = \\frac{4}{5}$.',
        },
        {
          variantId: 'v2',
          prompt: 'Яку тотожність завжди задовольняють напрямні косинуси довільного ненульового вектора?',
          options: [
            { id: 'a', text: '$\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$' },
            { id: 'b', text: '$\\cos\\alpha + \\cos\\beta + \\cos\\gamma = 1$' },
            { id: 'c', text: '$\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = |\\vec{d}|$' },
          ],
          correctId: 'a',
          explanation: 'Це базова тотожність одиничного напрямного вектора зі слайда 12 лекції.',
        },
      ],
    },
    {
      id: 'q-m14-7',
      moduleId: 'mod14',
      type: 'choice',
      prompt: 'На графіку показано вектори $\\vec{x} = (3; 0)$ та $\\vec{y} = (0; 4)$. Визначте тип кута, $(\\vec{x}, \\vec{y})$ та площу паралелограма:',
      visual: {
        dimension: '2d',
        caption: 'Ортогональні вектори (3; 0) і (0; 4) уздовж координатних осей.',
        scene: {
          kind: '2d-euclidean-vectors',
          x: [3, 0],
          y: [0, 4],
          showSum: true,
        },
      },
      options: [
        { id: 'a', text: '$(\\vec{x}, \\vec{y}) = 0$, кут $90^\\circ$, $S = 12$' },
        { id: 'b', text: '$(\\vec{x}, \\vec{y}) = 12$, кут $0^\\circ$, $S = 0$' },
        { id: 'c', text: '$(\\vec{x}, \\vec{y}) = 7$, кут $45^\\circ$, $S = 12$' },
      ],
      correctId: 'a',
      explanation: 'Вектори перпендикулярні: скалярний добуток дорівнює $0$, а площа прямокутника $3\\cdot 4 = 12$.',
      theoryModuleId: 'mod14',
      theoryAnchorId: 'm14-dot-product',
      theoryLinkLabel: 'Ортогональність векторів',
      variants: [
        {
          variantId: 'v1',
          prompt: 'На графіку зображено вектори $\\vec{x} = (3; 0)$ і $\\vec{y} = (-2; 3)$. Який знак має $(\\vec{x}, \\vec{y})$?',
          visual: {
            dimension: '2d',
            caption: 'Тупий кут між (3; 0) і (−2; 3).',
            scene: {
              kind: '2d-euclidean-vectors',
              x: [3, 0],
              y: [-2, 3],
              showSum: true,
            },
          },
          options: [
            { id: 'a', text: '$(\\vec{x}, \\vec{y}) < 0$ (кут тупий)' },
            { id: 'b', text: '$(\\vec{x}, \\vec{y}) > 0$ (кут гострий)' },
            { id: 'c', text: '$(\\vec{x}, \\vec{y}) = 0$ (кут прямий)' },
          ],
          correctId: 'a',
          explanation: 'Проекція $\\vec{y}$ на $\\vec{x}$ від’ємна ($-2 < 0$), тому $(\\vec{x}, \\vec{y}) = -6 < 0$.',
        },
        {
          variantId: 'v2',
          prompt: 'За графіком знайдіть площу паралелограма на векторах $(4; 0)$ та $(1; 2)$:',
          visual: {
            dimension: '2d',
            caption: 'Основа 4 на осі Ox і висота 2.',
            scene: {
              kind: '2d-linear-basis',
              e1: [4, 0],
              e2: [1, 2],
              c1: 1,
              c2: 1,
              showParallelogram: true,
              targetLabel: 'S = ?',
            },
          },
          options: [
            { id: 'a', text: '$S = 8$' },
            { id: 'b', text: '$S = 4$' },
            { id: 'c', text: '$S = 12$' },
          ],
          correctId: 'a',
          explanation: 'Основа дорівнює $4$, висота — $2$, отже $S = 4\\cdot 2 = 8 = |[\\vec{a}, \\vec{b}]|$.',
        },
      ],
    },
    {
      id: 'q-m14-8',
      moduleId: 'mod14',
      type: 'choice',
      prompt: 'На 3D-рисунку три вектори лежать в одній площині. Чому дорівнює їхній мішаний добуток $\\vec{a}\\cdot\\vec{b}\\cdot\\vec{c}$?',
      visual: {
        dimension: '3d',
        caption: 'Компланарна трійка векторів (1; 2; 1), (2; 1; −1), (1; −1; −2).',
        scene: {
          kind: '3d-parallelepiped',
          a: [1, 2, 1],
          b: [2, 1, -1],
          c: [1, -1, -2],
          mode: 'coplanar',
        },
      },
      options: [
        { id: 'a', text: '$\\vec{a}\\cdot\\vec{b}\\cdot\\vec{c} = 0$ (об’єм дорівнює $0$)' },
        { id: 'b', text: '$\\vec{a}\\cdot\\vec{b}\\cdot\\vec{c} > 0$ (права трійка)' },
        { id: 'c', text: '$\\vec{a}\\cdot\\vec{b}\\cdot\\vec{c} = 6$' },
      ],
      correctId: 'a',
      explanation: 'За Теоремою 12 вектори компланарні тоді і тільки тоді, коли їхній мішаний добуток дорівнює нулю.',
      theoryModuleId: 'mod14',
      theoryAnchorId: 'm14-cross-triple',
      theoryLinkLabel: 'Критерій компланарності',
      variants: [
        {
          variantId: 'v1',
          prompt: 'На 3D-рисунку паралелепіпед має ненульовий об’єм. Чи утворюють ці три вектори **базу** в $\\mathbb{R}^3$?',
          visual: {
            dimension: '3d',
            caption: 'Некомпланарна трійка векторів (3; 0; 0), (1; 2; 0), (2; 1; 4).',
            scene: {
              kind: '3d-parallelepiped',
              a: [3, 0, 0],
              b: [1, 2, 0],
              c: [2, 1, 4],
              mode: 'parallelepiped',
            },
          },
          options: [
            { id: 'a', text: 'Так, вони некомпланарні й лінійно незалежні ($\\vec{a}\\cdot\\vec{b}\\cdot\\vec{c} \\ne 0$)' },
            { id: 'b', text: 'Ні, база завжди складається з $4$ векторів' },
            { id: 'c', text: 'Ні, вони обов’язково залежні' },
          ],
          correctId: 'a',
          explanation: 'Ненульовий об’єм гарантує некомпланарність, а отже й лінійну незалежність трійки.',
        },
        {
          variantId: 'v2',
          prompt: 'Оцініть об’єм піраміди, зображеної всередині паралелепіпеда об’ємом $V = 24$:',
          visual: {
            dimension: '3d',
            caption: 'Трикутна піраміда на тих самих ребрах має 1/6 об’єму паралелепіпеда.',
            scene: {
              kind: '3d-parallelepiped',
              a: [3, 0, 0],
              b: [1, 2, 0],
              c: [2, 1, 4],
              mode: 'pyramid',
            },
          },
          options: [
            { id: 'a', text: '$V_{\\text{пір.}} = 4$' },
            { id: 'b', text: '$V_{\\text{пір.}} = 8$' },
            { id: 'c', text: '$V_{\\text{пір.}} = 12$' },
          ],
          correctId: 'a',
          explanation: 'За Зауваженням 1 $V_{\\text{піраміди}} = 24 / 6 = 4$.',
        },
      ],
    },
    {
      id: 'q-m14-9',
      moduleId: 'mod14',
      type: 'matching',
      prompt: 'Встановіть відповідність між геометричною умовою та алгебричним критерієм (Лекції 2–4):',
      leftItems: [
        { id: 'l1', text: 'Ортогональність $\\vec{a} \\perp \\vec{b}$' },
        { id: 'l2', text: 'Колінеарність $\\vec{a} \\parallel \\vec{b}$' },
        { id: 'l3', text: 'Компланарність $\\vec{a}, \\vec{b}, \\vec{c}$' },
        { id: 'l4', text: 'Оборотність матриці $A$ (Лекція 2)' },
      ],
      rightItems: [
        { id: 'r1', text: '$\\det A \\ne 0$' },
        { id: 'r2', text: '$[\\vec{a}, \\vec{b}] = \\vec{0}$' },
        { id: 'r3', text: '$(\\vec{a}, \\vec{b}) = 0$' },
        { id: 'r4', text: '$\\vec{a}\\cdot\\vec{b}\\cdot\\vec{c} = 0$' },
      ],
      correctPairs: { l1: 'r3', l2: 'r2', l3: 'r4', l4: 'r1' },
      explanation: 'Зведення головних критеріїв векторної алгебри та теорії визначників.',
      theoryModuleId: 'mod14',
      theoryAnchorId: 'm14-cross-triple',
      theoryLinkLabel: 'Критерії та властивості добутків',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Встановіть відповідність між добутком векторів та його фізичним / геометричним змістом:',
          leftItems: [
            { id: 'l1', text: '$(\\vec{F}, \\vec{S})$' },
            { id: 'l2', text: '$|[\\vec{a}, \\vec{b}]|$' },
            { id: 'l3', text: '$[\\overrightarrow{AM}, \\vec{F}]$' },
            { id: 'l4', text: '$|\\vec{a}\\cdot\\vec{b}\\cdot\\vec{c}| / 6$' },
          ],
          rightItems: [
            { id: 'r1', text: 'Площа паралелограма' },
            { id: 'r2', text: 'Момент сили відносно $A$' },
            { id: 'r3', text: 'Об’єм трикутної піраміди' },
            { id: 'r4', text: 'Робота сили на переміщенні' },
          ],
          correctPairs: { l1: 'r4', l2: 'r1', l3: 'r2', l4: 'r3' },
          explanation: 'Усі ключові застосування зі слайдів 14–17 лекції.',
        },
        {
          variantId: 'v2',
          prompt: 'Встановіть відповідність між операцією та типом її результату:',
          leftItems: [
            { id: 'l1', text: 'Скалярний добуток $(\\vec{a}, \\vec{b})$' },
            { id: 'l2', text: 'Векторний добуток $[\\vec{a}, \\vec{b}]$' },
            { id: 'l3', text: 'Мішаний добуток $\\vec{a}\\cdot\\vec{b}\\cdot\\vec{c}$' },
            { id: 'l4', text: 'Проекція $\\operatorname{pr}_{\\vec{u}}\\vec{a}$' },
          ],
          rightItems: [
            { id: 'r1', text: 'Число (об’єм зі знаком)' },
            { id: 'r2', text: 'Вектор $\\perp \\vec{a}, \\vec{b}$' },
            { id: 'r3', text: 'Число ($|\\vec{a}|\\cos\\varphi$)' },
            { id: 'r4', text: 'Число ($|\\vec{a}||\\vec{b}|\\cos\\varphi$)' },
          ],
          correctPairs: { l1: 'r4', l2: 'r2', l3: 'r1', l4: 'r3' },
          explanation: 'Лише векторний добуток повертає вектор; усі інші операції дають скаляр.',
        },
      ],
    },
    {
      id: 'q-m14-10',
      moduleId: 'mod14',
      type: 'find-error',
      prompt: 'Студент обчислював векторний добуток $[\\vec{a}, \\vec{b}]$ для $\\vec{a} = (1; 2; 3)$, $\\vec{b} = (2; 1; 0)$. Знайдіть крок із помилкою:',
      problemText: 'Розклад визначника за 1-м рядком:',
      solutionSteps: [
        { id: 'st1', stepNum: '1', text: '$[\\vec{a}, \\vec{b}] = \\begin{vmatrix} \\vec{\\imath} & \\vec{\\jmath} & \\vec{k} \\\\ 1 & 2 & 3 \\\\ 2 & 1 & 0 \\end{vmatrix}$.' },
        { id: 'st2', stepNum: '2', text: 'Отримуємо $(2\\cdot 0 - 3\\cdot 1)\\vec{\\imath} + (1\\cdot 0 - 3\\cdot 2)\\vec{\\jmath} + (1\\cdot 1 - 2\\cdot 2)\\vec{k}$.' },
        { id: 'st3', stepNum: '3', text: 'Записуємо результат: $(-3;\\; -6;\\; -3)$.' },
      ],
      errorStepId: 'st2',
      correction: 'Перед $\\vec{\\jmath}$ має стояти знак **мінус**: $-(1\\cdot 0 - 3\\cdot 2)\\vec{\\jmath} = +6\\vec{\\jmath}$. Правильний вектор: $(-3;\\; 6;\\; -3)$.',
      explanation: 'У кроці 2 пропущено знак $(-1)^{1+2} = -1$ перед другим мінором.',
      theoryModuleId: 'mod14',
      theoryAnchorId: 'm14-cross-triple',
      theoryLinkLabel: 'Векторний добуток у координатах',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Студент перевіряв ортогональність $\\vec{a} = (2; 1; -1)$ і $\\vec{b} = (1; 2; 4)$. Де помилка?',
          problemText: 'Обчислення кута між $\\vec{a}$ і $\\vec{b}$:',
          solutionSteps: [
            { id: 'st1', stepNum: '1', text: 'Обчислюємо скалярний добуток: $(\\vec{a}, \\vec{b}) = 2 + 2 - 4 = 0$.' },
            { id: 'st2', stepNum: '2', text: 'Оскільки добуток дорівнює $0$, вектори колінеарні (паралельні).' },
            { id: 'st3', stepNum: '3', text: 'Отже, кут між ними дорівнює $0^\\circ$.' },
          ],
          errorStepId: 'st2',
          correction: 'Нульовий **скалярний** добуток означає **ортогональність** ($\\angle = 90^\\circ$), а колінеарність перевіряється рівністю $[\\vec{a}, \\vec{b}] = \\vec{0}$.',
          explanation: 'Переплутано критерій ортогональності (Теорема 10) із критерієм колінеарності (Теорема 11).',
        },
        {
          variantId: 'v2',
          prompt: 'Знайдіть помилку в обчисленні об’єму піраміди, побудованої на $\\vec{a}, \\vec{b}, \\vec{c}$ з $\\vec{a}\\cdot\\vec{b}\\cdot\\vec{c} = -18$:',
          problemText: 'Обчислення $V_{\\text{пір.}}$:',
          solutionSteps: [
            { id: 'st1', stepNum: '1', text: 'Об’єм паралелепіпеда дорівнює $V_{\\text{пар.}} = |-18| = 18$.' },
            { id: 'st2', stepNum: '2', text: 'Об’єм піраміди беремо як половину: $V_{\\text{пір.}} = 18 / 2 = 9$.' },
            { id: 'st3', stepNum: '3', text: 'Отримуємо відповідь $V_{\\text{пір.}} = 9$.' },
          ],
          errorStepId: 'st2',
          correction: 'За Зауваженням 1 $V_{\\text{пір.}} = V_{\\text{пар.}} / 6 = 18 / 6 = 3$ (ділимо на $6$, а не на $2$).',
          explanation: 'Помилково застосовано формулу площі трикутника ($/2$) замість об’єму піраміди ($/6$).',
        },
      ],
    },
  ],
};
