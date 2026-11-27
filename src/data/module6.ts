import type { CourseModule } from '../types/course';

export const module6: CourseModule = {
  id: 'mod6',
  code: 'Лекція 10',
  shortTitle: 'Лінійні та евклідові простори',
  title: '6. Лінійні, евклідові та нормовані простори',
  subtitle:
    'Аксіоми лінійного простору, база і розмірність, підпростори і пряма сума, матриця переходу, поворот і перенос, нерівність Коші–Буняковського та ортонормована база',
  intro:
    'Матеріал за конспектом **Лекції 10** (лектор — проф. Ільків В. С., доктор фіз.-мат. наук): узагальнення геометричних векторів на довільні лінійні, евклідові та нормовані простори, перетворення координат при зміні бази, поворот і паралельний перенос системи координат.',
  prerequisites: ['mod0', 'mod1'],
  entryCheck: [
    {
      id: 'ec-m6-1',
      prompt: 'При якій умові три вектори $\\vec{a}, \\vec{b}, \\vec{c} \\in \\mathbb{R}^3$ є компланарними (лінійно залежними)?',
      options: [
        { id: 'a', text: 'Кожен із векторів має одиничну довжину' },
        { id: 'b', text: 'Визначник $3 \\times 3$ із координат цих векторів (мішаний добуток) дорівнює $0$' },
        { id: 'c', text: 'Усі попарні скалярні добутки векторів додатні' },
        { id: 'd', text: 'Векторний добуток $\\vec{a} \\times \\vec{b}$ не дорівнює нульовому вектору' },
      ],
      correctId: 'b',
      explanation:
        'Три вектори в $\\mathbb{R}^3$ компланарні тоді й лише тоді, коли їхній мішаний добуток $\\vec{a}\\vec{b}\\vec{c} = \\det(\\vec{a}, \\vec{b}, \\vec{c}) = 0$. У Лекції 10 ця сама умова $\\det \\ne 0$ стане критерієм бази в $\\mathbb{R}^n$.',
      recommendedModuleId: 'mod0',
    },
    {
      id: 'ec-m6-2',
      prompt: 'Дано вектори $\\vec{u} = (3; -4)$ і $\\vec{v} = (4; 3)$ на площині. Чому дорівнює їхній скалярний добуток $\\vec{u} \\cdot \\vec{v}$ і що це означає?',
      options: [
        { id: 'a', text: '$\\vec{u} \\cdot \\vec{v} = 24$, вектори колінеарні' },
        { id: 'b', text: '$\\vec{u} \\cdot \\vec{v} = -24$, кут між ними тупий' },
        { id: 'c', text: '$\\vec{u} \\cdot \\vec{v} = 0$, вектори перпендикулярні (ортогональні)' },
        { id: 'd', text: '$\\vec{u} \\cdot \\vec{v} = 25$, вектори мають однакову довжину' },
      ],
      correctId: 'c',
      explanation:
        '$3 \\cdot 4 + (-4) \\cdot 3 = 12 - 12 = 0$, отже $\\vec{u} \\perp \\vec{v}$. Це прототип загального поняття ортогональності $(\\vec{x}, \\vec{y}) = 0$ в евклідовому просторі.',
      recommendedModuleId: 'mod1',
    },
  ],
  theoryBlocks: [
    {
      id: 'm6-linear-spaces',
      number: '1',
      title: 'Лінійні (афінні) простори: означення, аксіоми та приклади 1–7',
      paragraphs: [
        '**Означення 1.** Множина $R$ елементів $\\vec{x}, \\vec{y}, \\vec{z}, \\dots$ довільної природи називається **лінійним (афінним) простором**, якщо виконуються три умови: **I.** для довільних $\\vec{x}, \\vec{y} \\in R$ визначено суму $\\vec{z} = \\vec{x} + \\vec{y} \\in R$; **II.** довільному $\\vec{x} \\in R$ та $\\lambda \\in \\mathbb{R}$ ставиться у відповідність добуток $\\vec{u} = \\lambda\\vec{x} \\in R$; **III.** ці операції задовольняють 8 аксіом для довільних $\\vec{x}, \\vec{y}, \\vec{z} \\in R$ і $\\lambda, \\mu \\in \\mathbb{R}$:',
      ],
      formulas: [
        {
          id: 'm6-f-axioms',
          label: 'Вісім аксіом лінійного простору',
          latex:
            '\\begin{aligned} 1^\\circ\\;& \\vec{x} + \\vec{y} = \\vec{y} + \\vec{x}; & 5^\\circ\\;& 1 \\cdot \\vec{x} = \\vec{x}; \\\\ 2^\\circ\\;& (\\vec{x} + \\vec{y}) + \\vec{z} = \\vec{x} + (\\vec{y} + \\vec{z}); & 6^\\circ\\;& \\lambda(\\mu\\vec{x}) = (\\lambda\\mu)\\vec{x}; \\\\ 3^\\circ\\;& \\exists\\,\\vec{0} \\in R:\\; \\vec{x} + \\vec{0} = \\vec{x}; & 7^\\circ\\;& (\\lambda + \\mu)\\vec{x} = \\lambda\\vec{x} + \\mu\\vec{x}; \\\\ 4^\\circ\\;& \\exists\\,\\vec{x}\' \\in R:\\; \\vec{x} + \\vec{x}\' = \\vec{0}; & 8^\\circ\\;& \\lambda(\\vec{x} + \\vec{y}) = \\lambda\\vec{x} + \\lambda\\vec{y}. \\end{aligned}',
        },
        {
          id: 'm6-f-rplus',
          label: 'Приклад 2 — нестандартний лінійний простір R₊ = {x ∈ ℝ | x > 0}',
          latex:
            '\\vec{x} + \\vec{y} \\triangleq xy,\\qquad \\lambda\\vec{x} \\triangleq x^\\lambda,\\qquad \\vec{0} = 1,\\qquad \\vec{x}\' = \\frac{1}{x}.',
          note: 'Усі 8 аксіом справджуються: напр., $\\vec{x} + \\vec{0} = x \\cdot 1 = x$, $\\vec{x} + \\vec{x}\' = x \\cdot \\frac{1}{x} = 1 = \\vec{0}$, $\\lambda(\\mu\\vec{x}) = (x^\\mu)^\\lambda = x^{\\lambda\\mu}$, $(\\lambda+\\mu)\\vec{x} = x^{\\lambda+\\mu} = x^\\lambda x^\\mu = \\lambda\\vec{x} + \\mu\\vec{x}$, $\\lambda(\\vec{x}+\\vec{y}) = (xy)^\\lambda = x^\\lambda y^\\lambda$.',
        },
      ],
      properties: [
        {
          id: 'm6-ex1',
          marker: 'Приклад 1.',
          text: 'Множина всіх **вільних** векторів на прямій $\\mathbb{R}$, на площині $\\mathbb{R}^2$ та в просторі $\\mathbb{R}^3$ — лінійні простори.',
        },
        {
          id: 'm6-ex3',
          marker: 'Приклад 3.',
          text: '$\\mathbb{R}^n$ — $n$-вимірний координатний простір; елемент — **впорядкована сукупність $n$ дійсних чисел** $\\vec{x} = (x_1, \\dots, x_n)$ (координат вектора) з покомпонентними операціями, як у $\\mathbb{R}^3$.',
        },
        {
          id: 'm6-ex4',
          marker: 'Приклад 4.',
          text: '$R = \\mathbf{C}[a, b]$ — множина всіх функцій, визначених і неперервних на $[a, b]$.',
        },
        {
          id: 'm6-ex5',
          marker: 'Приклад 5.',
          text: '$R = \\{P = P(t) \\mid \\deg P \\le n\\}$ — многочлени степеня не вищого за $n$ (**є лінійним простором**).',
        },
        {
          id: 'm6-ex6',
          marker: 'Приклад 6.',
          text: '$R = \\{P = P(t) \\mid \\deg P = n\\}$ — многочлени степеня рівно $n$ (**не є лінійним простором**, бо при $n \\ge 1$ сума $t^n + (-t^n + 1) = 1$ має степінь $0 \\ne n$, а при будь-якому $n \\ge 0$ сума $t^n + (-t^n) = 0$ не має степеня $n$ — немає нульового многочлена).',
          highlight: true,
        },
        {
          id: 'm6-ex7',
          marker: 'Приклад 7.',
          text: '$R = \\{\\vec{x} = (x_1, x_2) \\in \\mathbb{R}^2 \\mid x_1 \\ge 0,\\; x_2 \\ge 0\\}$ — множина векторів **першого** координатного кута (**не є лінійним простором**, бо при множенні на $\\lambda < 0$ вектор виходить за межі 1-ї чверті й немає протилежних елементів).',
          highlight: true,
        },
      ],
      proof: {
        title: 'Найважливіші наслідки з 8 аксіом: єдиність нуля, 0·x = 0 та (−1)·x = x′',
        paragraphs: [
          'Єдиність нульового елемента випливає з аксіом $1^\\circ$ і $3^\\circ$: якщо існують два нульові елементи $\\vec{0}_1$ і $\\vec{0}_2$, то $\\vec{0}_1 = \\vec{0}_1 + \\vec{0}_2 = \\vec{0}_2 + \\vec{0}_1 = \\vec{0}_2$. Так само для кожного $\\vec{x}$ протилежний $\\vec{x}\'$ єдиний.',
          'Доведемо, що $0\\cdot\\vec{x} = \\vec{0}$: за аксіомою $7^\\circ$ маємо $0\\vec{x} = (0 + 0)\\vec{x} = 0\\vec{x} + 0\\vec{x}$. Додавши до обох частин елемент, протилежний до $0\\vec{x}$, дістаємо $\\vec{0} = 0\\vec{x}$.',
          'Звідси випливає рівність $(-1)\\vec{x} = \\vec{x}\'$: справді, $\\vec{x} + (-1)\\vec{x} = 1\\cdot\\vec{x} + (-1)\\vec{x} = (1 - 1)\\vec{x} = 0\\vec{x} = \\vec{0}$.',
        ],
        formulas: [
          {
            id: 'm6-pf-axioms',
            label: 'Базові тотожності будь-якого лінійного простору',
            latex: '0\\cdot\\vec{x} = \\vec{0},\\qquad (-1)\\cdot\\vec{x} = \\vec{x}\',\\qquad \\lambda\\cdot\\vec{0} = \\vec{0}.',
          },
        ],
      },
    },
    {
      id: 'm6-basis-dimension',
      number: '2',
      title: 'Лінійна залежність/незалежність, база і розмірність простору (Означення 2–9, Теореми 1–5)',
      paragraphs: [
        '**Означення 2.** **Лінійною комбінацією** елементів $\\vec{x}, \\vec{y}, \\dots, \\vec{z} \\in R$ з дійсними коефіцієнтами $\\alpha, \\beta, \\dots, \\gamma$ називається вираз $\\alpha\\vec{x} + \\beta\\vec{y} + \\dots + \\gamma\\vec{z}$ $(1)$.',
        '**Означення 3–4.** Елементи $\\vec{x}, \\vec{y}, \\dots, \\vec{z} \\in R$ називаються **лінійно залежними**, якщо комбінація $(1)$ дорівнює $\\vec{0}$ за умови, що хоча б одне з чисел $\\alpha, \\beta, \\dots, \\gamma$ не дорівнює нулеві. Якщо ж $(1)$ дорівнює $\\vec{0}$ тільки тоді, коли $\\alpha = \\beta = \\dots = \\gamma = 0$, то елементи називаються **лінійно незалежними**.',
        '**Приклади 8–9 (лінійно незалежні системи):** 8) стандартні вектори $\\vec{e}_1=(1,0,\\dots,0), \\dots, \\vec{e}_n=(0,\\dots,0,1)$ у $\\mathbb{R}^n$; 9) степенева система $\\vec{e}_1 = 1, \\vec{e}_2 = t, \\dots, \\vec{e}_{n+1} = t^n$ у просторі многочленів степеня $\\le n$ ($\\alpha_1 + \\alpha_2 t + \\dots + \\alpha_{n+1}t^n \\equiv 0 \\iff \\alpha_1 = \\dots = \\alpha_{n+1} = 0$).',
        '**Означення 5–6.** Сукупність $\\vec{e}_1, \\dots, \\vec{e}_n$ лінійно незалежних елементів простору $R$ називається **базою** цього простору, якщо для всіх $\\vec{x} \\in R$ існують числа $x_1, \\dots, x_n$ такі, що виконується **розклад вектора $\\vec{x}$ за базою**:',
        '**Означення 7–9.** Лінійний простір $R$ називається **$n$-вимірним** ($n = \\dim R$), якщо в ньому існує $n$ лінійно незалежних елементів, а будь-які $n + 1$ елементів є лінійно залежними. Простір називається **нескінченновимірним** ($\\dim R = \\infty$), якщо в ньому існує довільна кількість лінійно незалежних елементів (наприклад, $\\mathbf{C}[a, b]$).',
      ],
      formulas: [
        {
          id: 'm6-f-decomp',
          label: 'Розклад вектора за базою (2) та координатна лінійність',
          latex: '\\vec{x} = x_1\\vec{e}_1 + x_2\\vec{e}_2 + \\dots + x_n\\vec{e}_n; \\qquad n = \\dim R.',
        },
      ],
      properties: [
        {
          id: 'm6-th1',
          marker: 'Теорема 1.',
          text: 'Елементи $\\vec{x}, \\vec{y}, \\dots, \\vec{z}$ — лінійно залежні тоді і тільки тоді, коли хоча б один з них є лінійною комбінацією інших елементів.',
        },
        {
          id: 'm6-th2',
          marker: 'Теорема 2 (з доведенням).',
          text: 'Координати вектора $\\vec{x}$ в базі $\\vec{e}_1, \\dots, \\vec{e}_n$ визначаються **однозначно**. *Доведення (від супротивного):* якщо $\\vec{x} = \\sum x_i\\vec{e}_i = \\sum x_i\'\\vec{e}_i$, то після віднімання $\\sum (x_i - x_i\')\\vec{e}_i = \\vec{0}$; через лінійну незалежність бази всі $x_i - x_i\' = 0$, отже $x_i = x_i\'$.',
          highlight: true,
        },
        {
          id: 'm6-th3',
          marker: 'Теорема 3.',
          text: 'При додаванні двох елементів лінійного простору $R$ їх координати (відносно довільної бази) **додаються**, а при множенні на число $\\lambda$ усі координати **множаться** на $\\lambda$.',
        },
        {
          id: 'm6-th4',
          marker: 'Теорема 4.',
          text: 'Якщо $\\dim R = n$, то довільні $n$ лінійно незалежних елементів цього простору утворюють базу.',
        },
        {
          id: 'm6-th5',
          marker: 'Теорема 5.',
          text: 'Якщо $\\vec{e}_1, \\vec{e}_2, \\dots, \\vec{e}_n$ — база в просторі $R$, то $\\dim R = n$.',
        },
      ],
      proof: {
        title: 'Доведення Теореми 1 (критерій лінійної залежності) та Теореми 2 (єдиність координат)',
        paragraphs: [
          'Доведення Теореми 1 ($\\Rightarrow$): якщо $\\alpha_1\\vec{x}_1 + \\dots + \\alpha_k\\vec{x}_k = \\vec{0}$ і, наприклад, $\\alpha_1 \\ne 0$, то ділимо рівність на $\\alpha_1$ і переносимо інші доданки праворуч: $\\vec{x}_1 = -\\frac{\\alpha_2}{\\alpha_1}\\vec{x}_2 - \\dots - \\frac{\\alpha_k}{\\alpha_1}\\vec{x}_k$.',
          'Обернено ($\\Leftarrow$): якщо $\\vec{x}_1 = \\beta_2\\vec{x}_2 + \\dots + \\beta_k\\vec{x}_k$, то $1\\cdot\\vec{x}_1 - \\beta_2\\vec{x}_2 - \\dots - \\beta_k\\vec{x}_k = \\vec{0}$, де коефіцієнт $1 \\ne 0$, отже система лінійно залежна за Означенням 3.',
          'Доведення Теореми 2: нехай $\\vec{x} = \\sum_{i=1}^n x_i\\vec{e}_i = \\sum_{i=1}^n x_i\'\\vec{e}_i$. Віднімаючи обидва розклади, отримуємо $\\sum_{i=1}^n (x_i - x_i\')\\vec{e}_i = \\vec{0}$; оскільки база лінійно незалежна, $x_i - x_i\' = 0$ для всіх $i$.',
        ],
        formulas: [
          {
            id: 'm6-pf-uniq',
            label: 'Єдиність координат вектора у фіксованій базі',
            latex: '\\sum_{i=1}^n (x_i - x_i\')\\vec{e}_i = \\vec{0} \\;\\xrightarrow{\\text{лін. незал.}}\\; x_i = x_i\'\\quad (\\forall i = 1,\\dots,n).',
          },
        ],
      },
      interactiveLabId: 'm6-linear-comb-subspace',
      mission: {
        id: 'm6-mission-nontrivial-zero',
        title: 'Спіймай нетривіальну лінійну залежність: αe₁ + βe₂ = 0',
        description:
          'Зробіть ненульові вектори $\\vec{e}_1$ і $\\vec{e}_2$ лінійно залежними ($\\det = 0$, напр. кнопкою «Залежні»), а потім підберіть ненульові коефіцієнти $\\alpha \\ne 0$, $\\beta \\ne 0$ так, щоб їхня лінійна комбінація обнулилася: $\\vec{x} = (0; 0)$.',
        conditions: {
          det: { equals: 0, tolerance: 0.01 },
          rx: { equals: 0, tolerance: 0.01 },
          ry: { equals: 0, tolerance: 0.01 },
        },
        check: (params) => {
          const e1x = Number(params.e1x);
          const e1y = Number(params.e1y);
          const e2x = Number(params.e2x);
          const e2y = Number(params.e2y);
          const alpha = Number(params.alpha);
          const beta = Number(params.beta);
          const e1NonZero = e1x * e1x + e1y * e1y > 0;
          const e2NonZero = e2x * e2x + e2y * e2y > 0;
          return e1NonZero && e2NonZero && Math.abs(alpha) >= 0.5 && Math.abs(beta) >= 0.5;
        },
        successMessage:
          'Блискуче! Ви відтворили Означення 3 наживо: ненульова комбінація $\\alpha\\vec{e}_1 + \\beta\\vec{e}_2 = \\vec{0}$ можлива лише тоді, коли вектори колінеарні ($\\det = 0$).',
      },
    },
    {
      id: 'm6-subspaces-direct-sum',
      number: '3',
      title: 'Підпростори, лінійна оболонка, перетин, сума та пряма сума (Означення 10–13, Теореми 6–9)',
      paragraphs: [
        '**Означення 10.** Підмножина $L \\subset R$ називається **лінійним підпростором простору $R$**, якщо: 1) для всіх $\\vec{x}, \\vec{y} \\in L$ сума $\\vec{x} + \\vec{y} \\in L$; 2) для всіх $\\vec{x} \\in L$ і $\\lambda \\in \\mathbb{R}$ добуток $\\lambda\\vec{x} \\in L$. Лінійний підпростір $L$ сам є лінійним простором.',
        '**Приклади 10–13 підпросторів:** 10) $L = \\{\\vec{0}\\}$ — нульовий підпростір; 11) $L = R$ — весь простір є підпростором самого себе; 12) у $\\mathbf{C}[a, b]$ підпростір многочленів $L = \\{P(t) \\mid \\deg P \\le n\\}$; 13) у $\\mathbb{R}^3$ множина всіх вільних векторів, паралельних деякій площині $\\pi$.',
        '**Означення 11.** **Лінійною оболонкою** $L(\\vec{x}, \\vec{y}, \\dots, \\vec{z})$ називається сукупність усіх лінійних комбінацій цих елементів: $L(\\vec{x}, \\vec{y}, \\dots, \\vec{z}) = \\{\\alpha\\vec{x} + \\beta\\vec{y} + \\dots + \\gamma\\vec{z} \\mid \\alpha, \\beta, \\dots, \\gamma \\in \\mathbb{R}\\}$.',
        '**Означення 12–13.** Для двох підпросторів $L_1, L_2 \\subset R$ визначають перетин $L_1 \\cap L_2 = \\{\\vec{x} \\in R \\mid \\vec{x} \\in L_1,\\; \\vec{x} \\in L_2\\}$ та суму $L_1 + L_2 = \\{\\vec{x} + \\vec{y} \\mid \\vec{x} \\in L_1,\\; \\vec{y} \\in L_2\\}$. Простір $R$ є **прямою сумою** $R = R_1 \\oplus R_2$, якщо кожний $\\vec{x} \\in R$ **єдиним способом** зображується у вигляді $\\vec{x} = \\vec{x}_1 + \\vec{x}_2$ ($\\vec{x}_1 \\in R_1, \\vec{x}_2 \\in R_2$).',
      ],
      formulas: [
        {
          id: 'm6-f-grassmann',
          label: 'Теорема 8 (формула розмірності суми й перетину — формула Грассмана)',
          latex: '\\dim L_1 + \\dim L_2 = \\dim(L_1 \\cap L_2) + \\dim(L_1 + L_2).',
        },
        {
          id: 'm6-f-direct',
          label: 'Теорема 9 (критерій прямої суми)',
          latex: '\\dim R = \\dim R_1 + \\dim R_2 \\;\\text{ і }\\; R_1 \\cap R_2 = \\{\\vec{0}\\} \\implies R = R_1 \\oplus R_2.',
        },
      ],
      properties: [
        {
          id: 'm6-p-subspace-trap',
          marker: 'Швидкий тест:',
          text: 'Будь-який лінійний підпростір **обов’язково містить $\\vec{0}$** (бо $0\\cdot\\vec{x} = \\vec{0} \\in L$). Тому пряма або площина, що не проходить через початок координат (напр. $x + y = 1$), **не є** лінійним підпростором!',
          highlight: true,
        },
        {
          id: 'm6-th6',
          marker: 'Теорема 6.',
          text: 'Якщо елементи $\\vec{x}, \\vec{y}, \\dots, \\vec{z} \\in R$, то їхня лінійна оболонка $L(\\vec{x}, \\vec{y}, \\dots, \\vec{z})$ є лінійним підпростором простору $R$.',
        },
        {
          id: 'm6-th7',
          marker: 'Теорема 7.',
          text: 'Розмірність лінійної оболонки $L(\\vec{x}, \\dots, \\vec{z})$ дорівнює максимальній кількості лінійно незалежних елементів у цій системі. Зокрема, якщо система лінійно незалежна, то її елементи утворюють базу своєї лінійної оболонки.',
        },
        {
          id: 'm6-ex14',
          marker: 'Приклад 14.',
          text: 'У $\\mathbb{R}^3$: $L_1$ — вектори, паралельні площині $Oxy$; $L_2$ — вектори, паралельні площині $Oxz$. Тоді $L_1 \\cap L_2$ — вектори, паралельні осі $Ox$ ($\\dim = 1$), а $L_1 + L_2 = R$ ($\\dim = 3$), бо $2 + 2 = 1 + 3$.',
        },
        {
          id: 'm6-ex15',
          marker: 'Приклад 15.',
          text: 'У $\\mathbb{R}^3$: якщо $R_1, R_2, R_3$ — одновимірні підпростори векторів, паралельних осям $Ox, Oy, Oz$ відповідно, то $R = R_1 \\oplus R_2 \\oplus R_3$.',
        },
      ],
      proof: {
        title: 'Схема доведення формули Грассмана (Теорема 8) та критерію прямої суми (Теорема 9)',
        paragraphs: [
          'Нехай $k = \\dim(L_1 \\cap L_2)$ і $\\vec{e}_1, \\dots, \\vec{e}_k$ — база перетину $L_1 \\cap L_2$. Доповнимо її до бази $\\{\\vec{e}_1, \\dots, \\vec{e}_k, \\vec{u}_1, \\dots, \\vec{u}_p\\}$ підпростору $L_1$ ($\\dim L_1 = k + p$) та до бази $\\{\\vec{e}_1, \\dots, \\vec{e}_k, \\vec{v}_1, \\dots, \\vec{v}_q\\}$ підпростору $L_2$ ($\\dim L_2 = k + q$).',
          'Об’єднана система з $k + p + q$ векторів породжує всю суму $L_1 + L_2$ і є лінійно незалежною: якби $\\sum c_j \\vec{v}_j = -\\sum a_i \\vec{e}_i - \\sum b_r \\vec{u}_r$, то цей вектор належав би перетину $L_1 \\cap L_2$, отже розкладався б лише за $\\vec{e}_i$, що через незалежність бази $L_2$ дає всі $c_j = 0$, а далі всі $a_i = b_r = 0$.',
          'Якщо $R_1 \\cap R_2 = \\{\\vec{0}\\}$ ($k = 0$) і $\\dim R_1 + \\dim R_2 = \\dim R$, то $\\dim(R_1 + R_2) = \\dim R \\implies R_1 + R_2 = R$. А з рівності $\\vec{x}_1 + \\vec{x}_2 = \\vec{x}_1\' + \\vec{x}_2\'$ маємо $\\vec{x}_1 - \\vec{x}_1\' = \\vec{x}_2\' - \\vec{x}_2 \\in R_1 \\cap R_2 = \\{\\vec{0}\\}$, звідки $\\vec{x}_1 = \\vec{x}_1\'$ і $\\vec{x}_2 = \\vec{x}_2\'$.',
        ],
        formulas: [
          {
            id: 'm6-pf-grass',
            label: 'Підрахунок елементів бази суми підпросторів',
            latex: '\\dim(L_1 + L_2) = k + p + q = \\underbrace{(k + p)}_{\\dim L_1} + \\underbrace{(k + q)}_{\\dim L_2} - \\underbrace{k}_{\\dim(L_1 \\cap L_2)}.',
          },
        ],
      },
    },
    {
      id: 'm6-transition-rotation',
      number: '4',
      title: 'Матриця переходу, перетворення координат, поворот і паралельний перенос (Означення 14–19)',
      paragraphs: [
        'Нехай $\\vec{e}_1, \\dots, \\vec{e}_n$ та $\\vec{e}_1\', \\dots, \\vec{e}_n\'$ — дві бази в $\\mathbb{R}^n$, причому нові базисні вектори розкладаються за старими: $\\vec{e}_j\' = h_{1j}\\vec{e}_1 + h_{2j}\\vec{e}_2 + \\dots + h_{nj}\\vec{e}_n$ ($j = 1, \\dots, n$).',
        '**Означення 14.** Матриця $H = (h_{ij})$ (у стовпцях якої записано координати нових базисних векторів $\\vec{e}_j\'$ у старій базі!) називається **матрицею переходу** від бази $\\{\\vec{e}_i\\}$ до бази $\\{\\vec{e}_j\'\\}$. Оскільки обидві системи є базами, $\\det H \\ne 0$, а зворотний перехід задається оберненою матрицею $H^{-1}$.',
        'Прирівнявши два розклади одного вектора $\\sum_{i=1}^n x_i\\vec{e}_i = \\sum_{j=1}^n x_j\'\\vec{e}_j\'$ та підставивши $\\vec{e}_j\' = \\sum_{i=1}^n h_{ij}\\vec{e}_i$, отримуємо $\\sum_{i=1}^n \\left(x_i - \\sum_{j=1}^n h_{ij}x_j\'\\right)\\vec{e}_i = \\vec{0}$, звідки випливає закон перетворення координат вектора:',
        '**Означення 15–19 (поворот, паралельний перенос, ортогональна матриця).** При повороті прямокутної системи $Oxy$ навколо $O$ проти годинникової стрілки на кут $\\varphi$ маємо $\\vec{\\imath}\' = \\cos\\varphi\\,\\vec{\\imath} + \\sin\\varphi\\,\\vec{\\jmath}$ і $\\vec{\\jmath}\' = -\\sin\\varphi\\,\\vec{\\imath} + \\cos\\varphi\\,\\vec{\\jmath}$. При паралельному переносі початку координат у точку $O\'(a, b)$ маємо $\\overrightarrow{OM} = \\overrightarrow{OO\'} + \\overrightarrow{O\'M}$. Невироджена матриця $C$, для якої $C^T = C^{-1}$, називається **ортогональною** (матриця повороту $H$ — ортогональна!).',
      ],
      formulas: [
        {
          id: 'm6-f-transition',
          label: 'Матриця переходу H та закон перетворення координат',
          latex:
            'H = \\begin{pmatrix} h_{11} & h_{12} & \\cdots & h_{1n} \\\\ h_{21} & h_{22} & \\cdots & h_{2n} \\\\ \\cdots & \\cdots & \\cdots & \\cdots \\\\ h_{n1} & h_{n2} & \\cdots & h_{nn} \\end{pmatrix},\\qquad \\begin{pmatrix} x_1 \\\\ x_2 \\\\ \\vdots \\\\ x_n \\end{pmatrix} = H \\begin{pmatrix} x_1\' \\\\ x_2\' \\\\ \\vdots \\\\ x_n\' \\end{pmatrix}.',
          note: 'Зверніть увагу: старі координати виражаються через нові за допомогою $H$ ($X = H X\'$), а нові через старі — через обернену матрицю $X\' = H^{-1} X$!',
        },
        {
          id: 'm6-f-rotation',
          label: 'Формули повороту (3), паралельного переносу (4) та комбінованого перетворення',
          latex:
            'H(\\varphi) = \\begin{pmatrix} \\cos\\varphi & -\\sin\\varphi \\\\ \\sin\\varphi & \\cos\\varphi \\end{pmatrix};\\quad \\text{(3)}\\;\\begin{cases} x = \\cos\\varphi\\cdot x\' - \\sin\\varphi\\cdot y\', \\\\ y = \\sin\\varphi\\cdot x\' + \\cos\\varphi\\cdot y\'; \\end{cases}\\quad \\text{(4)}\\;\\begin{cases} x = a + x\', \\\\ y = b + y\'. \\end{cases}',
        },
        {
          id: 'm6-f-rot-trans',
          label: 'Об’єднані формули повороту на кут φ і паралельного переносу на (a, b)',
          latex:
            '\\begin{cases} x = \\cos\\varphi \\cdot x\' - \\sin\\varphi \\cdot y\' + a, \\\\ y = \\sin\\varphi \\cdot x\' + \\cos\\varphi \\cdot y\' + b; \\end{cases}\\qquad C^T = C^{-1}\\;\\text{(ортогональна матриця)}.',
        },
      ],
      properties: [
        {
          id: 'm6-p-trans-trap',
          marker: 'Головна пастка:',
          text: 'Координати нових базисних векторів $\\vec{e}_j\'$ записують у матрицю $H$ **по стовпцях**, а не по рядках! І сама матриця $H$ переводить **нові** координати у **старі** ($X = H X\'$); щоб знайти нові координати за старими, обов’язково беріть $X\' = H^{-1} X$.',
          highlight: true,
        },
        {
          id: 'm6-p-orth-rot',
          marker: 'Властивість повороту:',
          text: 'Матриця повороту $H(\\varphi)$ ортогональна ($H(\\varphi)^{-1} = H(\\varphi)^T = H(-\\varphi)$) і має $\\det H(\\varphi) = \\cos^2\\varphi + \\sin^2\\varphi = 1$ — поворот зберігає довжини й кути.',
        },
      ],
      proof: {
        title: 'Виведення закону X = H X′ та перевірка ортогональності матриці повороту',
        paragraphs: [
          'Порівняємо два розклади одного вектора $\\vec{x}$: $\\sum_{i=1}^n x_i\\vec{e}_i = \\sum_{j=1}^n x_j\'\\vec{e}_j\'$. Підставивши $\\vec{e}_j\' = \\sum_{i=1}^n h_{ij}\\vec{e}_i$ і переставивши знаки сум, отримуємо $\\sum_{i=1}^n x_i\\vec{e}_i = \\sum_{i=1}^n \\left(\\sum_{j=1}^n h_{ij} x_j\'\\right)\\vec{e}_i$.',
          'За Теоремою 2 (єдиність координат у старій базі $\\{\\vec{e}_i\\}$) прирівнюємо коефіцієнти при кожному $\\vec{e}_i$: $x_i = \\sum_{j=1}^n h_{ij} x_j\'$, що в матричному записі дає $X = H X\'$.',
          'Перевірка ортогональності $H(\\varphi)$: множення $H(\\varphi)^T H(\\varphi)$ дає $\\cos^2\\varphi + \\sin^2\\varphi = 1$ на головній діагоналі й $-\\cos\\varphi\\sin\\varphi + \\sin\\varphi\\cos\\varphi = 0$ на побічній:',
        ],
        formulas: [
          {
            id: 'm6-pf-orth',
            label: 'Перевірка умови H(φ)ᵀ H(φ) = E',
            latex:
              'H(\\varphi)^T H(\\varphi) = \\begin{pmatrix} \\cos\\varphi & \\sin\\varphi \\\\ -\\sin\\varphi & \\cos\\varphi \\end{pmatrix}\\begin{pmatrix} \\cos\\varphi & -\\sin\\varphi \\\\ \\sin\\varphi & \\cos\\varphi \\end{pmatrix} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix} = E.',
          },
        ],
      },
      interactiveLabId: 'm6-rotation-translation',
    },
    {
      id: 'm6-euclidean-normed',
      number: '5',
      title: 'Евклідові та нормовані лінійні простори, Коші–Буняковський та ортонормована база (Означення 20–23, Теореми 10–12)',
      paragraphs: [
        '**Означення 20.** Лінійний простір $R$ називається **евклідовим**, якщо будь-яким двом елементам $\\vec{x}, \\vec{y} \\in R$ поставлено у відповідність дійсне число $(\\vec{x}, \\vec{y})$ (**скалярний добуток**), що задовольняє 4 аксіоми: $1^\\circ\\; (\\vec{x},\\vec{y})=(\\vec{y},\\vec{x})$; $2^\\circ\\; (\\vec{x}+\\vec{y},\\vec{z})=(\\vec{x},\\vec{z})+(\\vec{y},\\vec{z})$; $3^\\circ\\; (\\alpha\\vec{x},\\vec{y})=\\alpha(\\vec{x},\\vec{y}),\\; \\alpha \\in \\mathbb{R}$; $4^\\circ\\; (\\vec{x},\\vec{x})\\ge 0$, причому $(\\vec{x},\\vec{x})=0 \\iff \\vec{x}=\\vec{0}$.',
        '**Приклади 16–17 евклідових просторів:** 16) $R = \\mathbf{C}[a, b]$ зі скалярним добутком $(\\vec{x}, \\vec{y}) = \\int_a^b x(t)y(t)\\,dt$; 17) $R = \\mathbb{R}^n$ зі скалярним добутком $(\\vec{x}, \\vec{y}) = x_1 y_1 + \\dots + x_n y_n$.',
        '**Означення 21.** Лінійний простір $R$ називається **нормованим**, якщо кожному $\\vec{x} \\in R$ відповідає число $\\|\\vec{x}\\|$ (**норма/довжина**), що задовольняє 3 аксіоми: $1^\\circ\\; \\|\\vec{x}\\| > 0$ при $\\vec{x}\\ne\\vec{0}$, $\\|\\vec{0}\\| = 0$; $2^\\circ\\; \\|\\lambda\\vec{x}\\| = |\\lambda|\\|\\vec{x}\\|$; $3^\\circ\\; \\|\\vec{x}+\\vec{y}\\| \\le \\|\\vec{x}\\| + \\|\\vec{y}\\|$ (**нерівність трикутника / Мінковського**).',
        '**Приклади 18–19:** у $\\mathbf{C}[a, b]$ евклідова норма $\\|\\vec{x}\\| = \\sqrt{\\int_a^b x^2(t)\\,dt}$, але можна ввести й іншу (неевклідову) норму $\\|\\vec{x}\\| = \\max_{t\\in[a,b]} |x(t)|$; у $\\mathbb{R}^n$ маємо $\\|\\vec{x}\\| = \\sqrt{x_1^2 + \\dots + x_n^2}$.',
        '**Означення 22–23.** База $\\vec{e}_1, \\dots, \\vec{e}_n$ в $n$-вимірному евклідовому просторі називається **ортонормованою**, якщо $(\\vec{e}_i, \\vec{e}_k) = 1$ при $i=k$ і $0$ при $i\\ne k$ (тоді $(\\vec{x},\\vec{y}) = \\sum x_i y_i$, де $x_i = (\\vec{x}, \\vec{e}_i)$). Елементи $\\vec{x}, \\vec{y}$ називаються **ортогональними**, якщо $(\\vec{x}, \\vec{y}) = 0$.',
      ],
      formulas: [
        {
          id: 'm6-f-cauchy',
          label: 'Теорема 10 (нерівність Коші–Буняковського, формула 5)',
          latex: '|(\\vec{x}, \\vec{y})| \\le \\sqrt{(\\vec{x}, \\vec{x})}\\sqrt{(\\vec{y}, \\vec{y})} = \\|\\vec{x}\\|\\cdot\\|\\vec{y}\\|.',
          note: '**Доведення:** для довільного $\\lambda \\in \\mathbb{R}$ за аксіомою $4^\\circ$ маємо $(\\lambda\\vec{x}-\\vec{y}, \\lambda\\vec{x}-\\vec{y}) = \\lambda^2(\\vec{x},\\vec{x}) - 2\\lambda(\\vec{x},\\vec{y}) + (\\vec{y},\\vec{y}) \\ge 0$. Оскільки квадратний тричлен невід’ємний, його дискримінант $D = 4(\\vec{x},\\vec{y})^2 - 4(\\vec{x},\\vec{x})(\\vec{y},\\vec{y}) \\le 0$, звідки випливає $(5)$.',
        },
        {
          id: 'm6-f-orthonormal',
          label: 'Теореми 11–12: індукована норма, ортонормована база та ортогональність',
          latex:
            '\\|\\vec{x}\\| = \\sqrt{(\\vec{x}, \\vec{x})}; \\qquad (\\vec{e}_i, \\vec{e}_k) = \\begin{cases} 1, & i = k, \\\\ 0, & i \\ne k; \\end{cases} \\qquad \\vec{x} \\perp \\vec{y} \\iff (\\vec{x}, \\vec{y}) = 0.',
        },
        {
          id: 'm6-f-ex18-19',
          label: 'Приклади 18–19: нерівності Коші–Буняковського та Мінковського у C[a, b] та ℝⁿ',
          latex:
            '\\begin{aligned} &\\mathbf{C}[a,b]:\\; \\left|\\int_a^b x(t)y(t)\\,dt\\right| \\le \\sqrt{\\int_a^b x^2(t)\\,dt}\\sqrt{\\int_a^b y^2(t)\\,dt}, \\quad \\sqrt{\\int_a^b (x(t)+y(t))^2\\,dt} \\le \\sqrt{\\int_a^b x^2(t)\\,dt} + \\sqrt{\\int_a^b y^2(t)\\,dt}; \\\\ &\\mathbb{R}^n:\\; \\left|\\sum_{i=1}^n x_i y_i\\right| \\le \\sqrt{\\sum_{i=1}^n x_i^2}\\sqrt{\\sum_{i=1}^n y_i^2}, \\quad \\sqrt{\\sum_{i=1}^n (x_i+y_i)^2} \\le \\sqrt{\\sum_{i=1}^n x_i^2} + \\sqrt{\\sum_{i=1}^n y_i^2}. \\end{aligned}',
        },
      ],
      properties: [
        {
          id: 'm6-p-norm-trap',
          marker: 'Пастка:',
          text: 'Кожний евклідів простір є нормованим із $\\|\\vec{x}\\| = \\sqrt{(\\vec{x},\\vec{x})}$, але **не кожна норма породжена скалярним добутком**! Наприклад, максимум-норма $\\|\\vec{x}\\|_\\infty = \\max(|x_1|, |x_2|)$ (квадратна одинична куля) не відповідає жодному скалярному добутку.',
          highlight: true,
        },
        {
          id: 'm6-th11',
          marker: 'Теорема 11.',
          text: 'Якщо $R$ — евклідів простір, то він є нормованим простором з нормою $\\|\\vec{x}\\| = \\sqrt{(\\vec{x}, \\vec{x})}$.',
        },
        {
          id: 'm6-th12',
          marker: 'Теорема 12.',
          text: 'У всякому (скінченновимірному) евклідовому просторі $R$ існує ортонормована база.',
        },
      ],
      proof: {
        title: 'Виведення нерівності трикутника (Мінковського) з нерівності Коші–Буняковського',
        paragraphs: [
          'З Теореми 10 вже відомо, що $|(\\vec{x}, \\vec{y})| \\le \\|\\vec{x}\\|\\cdot\\|\\vec{y}\\|$, причому рівність досягається тоді й лише тоді, коли вектори $\\vec{x}$ і $\\vec{y}$ лінійно залежні (колінеарні).',
          'Для доведення аксіоми $3^\\circ$ норми (Теорема 11) розкриємо квадрат норми суми $\\|\\vec{x} + \\vec{y}\\|^2 = (\\vec{x} + \\vec{y}, \\vec{x} + \\vec{y})$ за лінійністю та симетричністю скалярного добутку й оцінимо $(\\vec{x}, \\vec{y}) \\le |(\\vec{x}, \\vec{y})| \\le \\|\\vec{x}\\|\\|\\vec{y}\\|$',
          'Добувши арифметичний квадратний корінь з обох невід’ємних частин, отримуємо нерівність трикутника (Мінковського) $\\|\\vec{x} + \\vec{y}\\| \\le \\|\\vec{x}\\| + \\|\\vec{y}\\|$.',
        ],
        formulas: [
          {
            id: 'm6-pf-mink',
            label: 'Ланцюжок нерівностей для ||x + y||²',
            latex:
              '\\|\\vec{x} + \\vec{y}\\|^2 = \\|\\vec{x}\\|^2 + 2(\\vec{x}, \\vec{y}) + \\|\\vec{y}\\|^2 \\le \\|\\vec{x}\\|^2 + 2\\|\\vec{x}\\|\\|\\vec{y}\\| + \\|\\vec{y}\\|^2 = (\\|\\vec{x}\\| + \\|\\vec{y}\\|)^2.',
          },
        ],
      },
      interactiveLabId: 'm6-euclidean-norm',
      mission: {
        id: 'm6-mission-cauchy-equality',
        title: 'Спіймай граничний випадок рівності Коші–Буняковського',
        description:
          'У режимі «Евклідова норма (коло)» виставте два ненульові вектори $\\vec{x}$ і $\\vec{y}$ так, щоб нерівність Коші–Буняковського стала точною рівністю: $|(\\vec{x}, \\vec{y})| = \\|\\vec{x}\\|\\cdot\\|\\vec{y}\\|$ (коли це можливо?).',
        conditions: {
          mode: { modeEquals: 'l2' },
        },
        check: (params) => {
          const normX = Number(params.normX);
          const normY = Number(params.normY);
          const dot = Number(params.dot);
          return (
            Number.isFinite(normX) &&
            Number.isFinite(normY) &&
            Number.isFinite(dot) &&
            normX >= 0.5 &&
            normY >= 0.5 &&
            Math.abs(Math.abs(dot) - normX * normY) <= 0.02
          );
        },
        successMessage:
          'Точно в ціль! У нерівності Коші–Буняковського знак рівності $|(\\vec{x}, \\vec{y})| = \\|\\vec{x}\\|\\|\\vec{y}\\|$ досягається тоді й лише тоді, коли вектори лінійно залежні (колінеарні)!',
      },
    },
  ],
  cheatSheet: [
    {
      id: 'cs-m6-1',
      given: 'Перевірити, чи є підмножина $L \\subset R$ лінійним підпростором',
      formulaLatex: '\\vec{x}+\\vec{y} \\in L \\quad \\text{і} \\quad \\lambda\\vec{x} \\in L',
      tip: 'Швидкий тест: спершу перевір, чи містить $L$ нульовий елемент $\\vec{0}$ і чи замкнена при множенні на $-1$!',
      anchorId: 'm6-subspaces-direct-sum',
    },
    {
      id: 'cs-m6-2',
      given: 'Перевірити, чи утворюють $n$ векторів у $\\mathbb{R}^n$ базу',
      formulaLatex: '\\det(\\vec{e}_1, \\dots, \\vec{e}_n) \\ne 0',
      tip: 'За Теоремою 4 достатньо переконатись, що $n$ векторів лінійно незалежні ($\\det \\ne 0$).',
      anchorId: 'm6-basis-dimension',
    },
    {
      id: 'cs-m6-3',
      given: 'Знайти розмірність перетину або суми підпросторів / перевірити $R = R_1 \\oplus R_2$',
      formulaLatex: '\\dim L_1 + \\dim L_2 = \\dim(L_1 \\cap L_2) + \\dim(L_1 + L_2)',
      tip: 'Пряма сума $\\oplus$ вимагає одночасно $R_1 \\cap R_2 = \\{\\vec{0}\\}$ (тобто $\\dim = 0$) і $R_1 + R_2 = R$.',
      anchorId: 'm6-subspaces-direct-sum',
    },
    {
      id: 'cs-m6-4',
      given: 'Перерахувати координати при зміні бази, повороті на $\\varphi$ або переносі на $(a, b)$',
      formulaLatex: 'X = H X\',\\qquad X\' = H^{-1}X,\\qquad H(\\varphi) = \\begin{pmatrix}\\cos\\varphi & -\\sin\\varphi \\\\ \\sin\\varphi & \\cos\\varphi\\end{pmatrix}',
      tip: 'Стовпці матриці $H$ — це координати НОВИХ базисних векторів у СТАРІЙ базі. Для матриці повороту $H^{-1} = H^T$!',
      anchorId: 'm6-transition-rotation',
    },
    {
      id: 'cs-m6-5',
      given: 'Перевірити ортогональність або знайти довжину в евклідовому просторі ($\\mathbb{R}^n$ або $\\mathbf{C}[a,b]$)',
      formulaLatex: '(\\vec{x}, \\vec{y}) = 0,\\qquad \\|\\vec{x}\\| = \\sqrt{(\\vec{x}, \\vec{x})}',
      tip: 'У $\\mathbf{C}[a, b]$ обчислюй інтеграл $\\int_a^b f(t)g(t)\\,dt$, у $\\mathbb{R}^n$ — суму добутків координат.',
      anchorId: 'm6-euclidean-normed',
    },
  ],
  examples: [
    {
      id: 'ex-6-1-basic',
      subtopicId: '6.1',
      subtopicTitle: 'Лінійні простори, лінійна незалежність і база',
      level: 'basic',
      title: 'Перевірка бази в ℝ² та розклад вектора за новою базою',
      statement:
        'Перевірити, чи утворюють вектори $\\vec{e}_1 = (2; 1)$ і $\\vec{e}_2 = (1; 3)$ базу в просторі $\\mathbb{R}^2$, та знайти координати вектора $\\vec{x} = (5; 5)$ у цій базі.',
      givens: [
        { id: 'g1', symbolLatex: '\\vec{e}_1', valueLatex: '(2;\\, 1)', color: 'blue' },
        { id: 'g2', symbolLatex: '\\vec{e}_2', valueLatex: '(1;\\, 3)', color: 'emerald' },
        { id: 'g3', symbolLatex: '\\vec{x}', valueLatex: '(5;\\, 5)', color: 'rose' },
      ],
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Перевіряємо лінійну незалежність через визначник',
          prompt: 'Обчисліть визначник $\\det \\begin{pmatrix} 2 & 1 \\\\ 1 & 3 \\end{pmatrix}$ із координат векторів $\\vec{e}_1, \\vec{e}_2$:',
          interaction: {
            type: 'numeric',
            label: '$\\det =$',
            expected: 5,
            placeholder: 'Число',
          },
          hint: '$2 \\cdot 3 - 1 \\cdot 1 = 5 \\ne 0$.',
          why: 'За Теоремою 4, оскільки $\\dim \\mathbb{R}^2 = 2$, будь-які $2$ лінійно незалежні вектори ($\\det \\ne 0$) утворюють базу простору $\\mathbb{R}^2$.',
          resultFormula: '\\det \\begin{pmatrix} 2 & 1 \\\\ 1 & 3 \\end{pmatrix} = 5 \\ne 0 \\implies \\{\\vec{e}_1, \\vec{e}_2\\}\\;\\text{— база}',
          visualStep: 0,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Складаємо систему для розкладу $\\vec{x} = x_1\\vec{e}_1 + x_2\\vec{e}_2$',
          prompt: 'Із рівності $x_1(2; 1) + x_2(1; 3) = (5; 5)$ розв’яжіть систему $\\begin{cases} 2x_1 + x_2 = 5, \\\\ x_1 + 3x_2 = 5. \\end{cases}$ Заповніть координати $(x_1; x_2)$:',
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: '\\vec{x} = ' },
              { id: 'b1', kind: 'blank', blankId: 'x1', placeholder: 'x₁', expected: ['2'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: '\\vec{e}_1 + ' },
              { id: 'b2', kind: 'blank', blankId: 'x2', placeholder: 'x₂', expected: ['1'], color: 'emerald', width: 'sm' },
              { id: 'm3', kind: 'math', latex: '\\vec{e}_2' },
            ],
          },
          hint: 'З першого рівняння $x_2 = 5 - 2x_1$; підставте в друге: $x_1 + 3(5 - 2x_1) = 5 \\implies -5x_1 = -10 \\implies x_1 = 2, x_2 = 1$.',
          why: 'За Теоремою 2 координати вектора в заданій базі єдині! Перевірка: $2(2;1) + 1(1;3) = (4+1; 2+3) = (5;5)$.',
          substitutionDisplay: [
            { id: 'd1', kind: 'colored', latex: '2', color: 'blue' },
            { id: 'd2', kind: 'math', latex: '\\cdot(2; 1) + ' },
            { id: 'd3', kind: 'colored', latex: '1', color: 'emerald' },
            { id: 'd4', kind: 'math', latex: '\\cdot(1; 3) = ' },
            { id: 'd5', kind: 'colored', latex: '(5; 5)', color: 'rose' },
          ],
          resultFormula: '\\vec{x} = 2\\vec{e}_1 + 1\\vec{e}_2 \\implies (x_1; x_2) = (2; 1)',
          visualStep: 1,
        },
      ],
      finalAnswer: 'Вектори утворюють базу в $\\mathbb{R}^2$; координати вектора $\\vec{x}$ у цій базі: $(2; 1)$.',
      visual: {
        dimension: '2d',
        caption: 'Розклад вектора x(5; 5) = 2e₁ + 1e₂ за новою базою {e₁, e₂} за правилом паралелограма.',
        scene: {
          kind: '2d-linear-basis',
          e1: [2, 1],
          e2: [1, 3],
          c1: 2,
          c2: 1,
          showParallelogram: true,
          targetLabel: 'x(5; 5)',
        },
      },
    },
    {
      id: 'ex-6-1-practical',
      subtopicId: '6.1',
      subtopicTitle: 'Лінійні простори, лінійна незалежність і база',
      level: 'practical',
      title: 'Операції в нестандартному лінійному просторі R₊ (Приклад 2 лекції)',
      statement:
        'У лінійному просторі $R = \\mathbb{R}_+ = \\{x \\in \\mathbb{R} \\mid x > 0\\}$ з операціями $\\vec{x} \\oplus \\vec{y} = xy$ та $\\lambda \\odot \\vec{x} = x^\\lambda$ знайти протилежний елемент до $\\vec{x} = 4$ та обчислити лінійну комбінацію $(2 \\odot 3) \\oplus ((-1) \\odot 9)$.',
      givens: [
        { id: 'g1', symbolLatex: '\\vec{x} \\oplus \\vec{y}', valueLatex: 'xy', color: 'blue' },
        { id: 'g2', symbolLatex: '\\lambda \\odot \\vec{x}', valueLatex: 'x^\\lambda', color: 'emerald' },
        { id: 'g3', symbolLatex: '\\vec{0}', valueLatex: '1', color: 'amber' },
      ],
      step0Plan: {
        prompt:
          'Як коректно працювати з нестандартними операціями $\\vec{x} \\oplus \\vec{y} = xy$ та $\\lambda \\odot \\vec{x} = x^\\lambda$ у просторі $\\mathbb{R}_+$?',
        options: [
          {
            id: 'a',
            text: 'Перекладати кожну «векторну» дію за означенням простору: $\\oplus$ як звичайне множення, $\\odot$ як піднесення до степеня, а нуль $\\vec{0}$ — як число $1$',
          },
          {
            id: 'b',
            text: 'Використовувати звичайний нуль $0$ та протилежне $-4$, попри те, що $-4 \\notin \\mathbb{R}_+$',
          },
          {
            id: 'c',
            text: 'Обчислювати $(2 \\odot 3) \\oplus ((-1) \\odot 9)$ як $2\\cdot 3 + (-1)\\cdot 9 = -3$',
          },
        ],
        correctId: 'a',
        hint: 'У просторі $\\mathbb{R}_+$ числа $0$ та $-4$ взагалі не належать множині! Тому нуль і протилежний елемент шукаємо строго за новими операціями.',
        explanation:
          'Операція $\\oplus$ — це множення, тому нейтральний елемент $\\vec{0} = 1$, протилежний до $x$ — це $1/x$, а лінійна комбінація $(\\alpha \\odot x) \\oplus (\\beta \\odot y)$ зводиться до $x^\\alpha \\cdot y^\\beta$.',
      },
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Знаходимо протилежний елемент до $\\vec{x} = 4$',
          prompt: 'У просторі $\\mathbb{R}_+$ нульовим елементом є число $1$. Знайдіть $\\vec{x}\'$ такий, що $4 \\oplus \\vec{x}\' = 1$:',
          interaction: {
            type: 'numeric',
            label: '$\\vec{x}\' =$',
            expected: 0.25,
            placeholder: 'Дріб або десяткове число',
          },
          hint: 'Оскільки «додавання» — це звичайне множення, розв’язуємо $4 \\cdot x\' = 1 \\implies x\' = \\frac{1}{4}$.',
          why: 'Цей приклад із Лекції 10 наочно показує, що «сума», «нуль» і «протилежний елемент» у лінійному просторі можуть мати довільну природу, головне — виконання 8 аксіом.',
          resultFormula: '\\vec{x}\' = \\frac{1}{4} = 0.25 \\quad (4 \\cdot 0.25 = 1 = \\vec{0})',
          visualStep: 0,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Обчислюємо лінійну комбінацію $(2 \\odot 3) \\oplus ((-1) \\odot 9)$',
          prompt: 'Обчисліть значення $3^2 \\cdot 9^{-1}$:',
          predictVisual: {
            prompt:
              'На одновимірній векторній аналогії праворуч $\\vec{e}_1 = (1; 0)$ моделює елемент $3$, а $\\vec{e}_2 = (2; 0) = 2\\vec{e}_1$ — елемент $9 = 3^2$. Перед появою результуючого вектора $2\\vec{e}_1 + (-1)\\vec{e}_2$ передбачте, чим він виявиться:',
            options: [
              { id: 'a', text: 'Вектором довжини $4$, спрямованим праворуч уздовж $Ox$' },
              { id: 'b', text: 'Нульовим вектором $\\vec{0}$ (компоненти $2\\vec{e}_1$ і $-\\vec{e}_2$ взаємно скорочуються)' },
              { id: 'c', text: 'Вектором, перпендикулярним до осі $Ox$' },
              { id: 'd', text: 'Вектором $(-1; 0)$, спрямованим ліворуч' },
            ],
            correctId: 'b',
            explanation:
              'Оскільки $\\vec{e}_2 = 2\\vec{e}_1$, комбінація $2\\vec{e}_1 - \\vec{e}_2 = \\vec{0}$ — це ілюстрація лінійної залежності елементів $3$ і $9$ в одновимірному просторі $\\mathbb{R}_+$ (де $\\vec{0}$ відповідає числу $1$).',
          },
          interaction: {
            type: 'numeric',
            label: 'Результат $=$',
            expected: 1,
            placeholder: 'Число',
          },
          hint: '$2 \\odot 3 = 3^2 = 9$; $(-1) \\odot 9 = 9^{-1} = \\frac{1}{9}$; їхня «сума» $9 \\cdot \\frac{1}{9} = 1$.',
          why: 'Результат дорівнює $1$, тобто нульовому елементу $\\vec{0}$ простору $\\mathbb{R}_+$! Це означає, що елементи $3$ і $9$ лінійно залежні в $\\mathbb{R}_+$ (бо $\\dim \\mathbb{R}_+ = 1$).',
          resultFormula: '(2 \\odot 3) \\oplus ((-1) \\odot 9) = 3^2 \\cdot 9^{-1} = 1 = \\vec{0}',
          visualStep: 1,
        },
      ],
      finalAnswer: 'Протилежний до $4$ — число $\\frac{1}{4}$; значення комбінації дорівнює $1$ (тобто $\\vec{0}$ простору $\\mathbb{R}_+$).',
      visual: {
        dimension: '2d',
        caption: 'Ілюстрація лінійної залежності в 1-вимірному просторі (усі елементи кратні одному базисному елементу).',
        scene: { kind: '2d-linear-basis', e1: [1, 0], e2: [2, 0], c1: 2, c2: -1, targetLabel: '0' },
      },
    },
    {
      id: 'ex-6-2-basic',
      subtopicId: '6.2',
      subtopicTitle: 'Підпростори, лінійна оболонка та пряма сума',
      level: 'basic',
      title: 'Застосування формули Грассмана (Теореми 8 і 9)',
      statement:
        'У просторі $\\mathbb{R}^4$ задано два підпростори $L_1$ і $L_2$ з розмірностями $\\dim L_1 = 3$ і $\\dim L_2 = 2$, причому $L_1 + L_2 = \\mathbb{R}^4$. Знайти $\\dim(L_1 \\cap L_2)$ та з’ясувати, чи є сума прямою.',
      givens: [
        { id: 'g1', symbolLatex: '\\dim L_1', valueLatex: '3', color: 'blue' },
        { id: 'g2', symbolLatex: '\\dim L_2', valueLatex: '2', color: 'emerald' },
        { id: 'g3', symbolLatex: '\\dim(L_1 + L_2)', valueLatex: '4', color: 'amber' },
      ],
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Застосовуємо Теорему 8 (формулу Грассмана)',
          prompt: 'Із рівності $\\dim L_1 + \\dim L_2 = \\dim(L_1 \\cap L_2) + \\dim(L_1 + L_2)$ знайдіть $\\dim(L_1 \\cap L_2)$:',
          interaction: {
            type: 'numeric',
            label: '$\\dim(L_1 \\cap L_2) =$',
            expected: 1,
            placeholder: 'Число',
          },
          hint: '$3 + 2 = \\dim(L_1 \\cap L_2) + 4 \\implies \\dim(L_1 \\cap L_2) = 5 - 4 = 1$.',
          why: 'Формула Грассмана діє аналогічно принципу включень-виключень для множин: при додаванні розмірностей перетин враховується двічі.',
          substitutionDisplay: [
            { id: 'd1', kind: 'colored', latex: '3', color: 'blue' },
            { id: 'd2', kind: 'math', latex: ' + ' },
            { id: 'd3', kind: 'colored', latex: '2', color: 'emerald' },
            { id: 'd4', kind: 'math', latex: ' = \\dim(L_1 \\cap L_2) + ' },
            { id: 'd5', kind: 'colored', latex: '4', color: 'amber' },
            { id: 'd6', kind: 'math', latex: ' \\implies \\dim(L_1 \\cap L_2) = 1' },
          ],
          resultFormula: '\\dim(L_1 \\cap L_2) = 1',
          visualStep: 1,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Перевіряємо критерій прямої суми (Теорема 9)',
          prompt: 'Чи є сума $L_1 + L_2$ прямою ($\\mathbb{R}^4 = L_1 \\oplus L_2$)?',
          interaction: {
            type: 'choice',
            options: [
              { id: 'yes', text: 'Так, бо $L_1 + L_2 = \\mathbb{R}^4$' },
              { id: 'no', text: 'Ні, бо $\\dim(L_1 \\cap L_2) = 1 \\ne 0$, тобто $L_1 \\cap L_2 \\ne \\{\\vec{0}\\}$' },
            ],
            correctId: 'no',
          },
          hint: 'Для прямої суми перетин підпросторів має містити ТІЛЬКИ нульовий вектор ($\\dim = 0$).',
          why: 'Оскільки перетин $L_1 \\cap L_2$ є одновимірним (прямою), розклад $\\vec{x} = \\vec{x}_1 + \\vec{x}_2$ не є єдиним.',
          resultFormula: 'L_1 \\cap L_2 \\ne \\{\\vec{0}\\} \\implies \\text{сума не є прямою}',
          visualStep: 2,
        },
      ],
      finalAnswer: '$\\dim(L_1 \\cap L_2) = 1$; сума $L_1 + L_2$ **не є прямою**.',
      visual: {
        dimension: '3d',
        caption: 'Геометрична аналогія в ℝ³ (Приклад 14): дві площини L₁ та L₂ перетинаються по прямій (dim = 1), тому сума не пряма.',
        scene: { kind: '3d-two-planes', p1: [0, 0, 1, 0], p2: [0, 1, 0, 0], showNormals: false },
      },
    },
    {
      id: 'ex-6-2-practical',
      subtopicId: '6.2',
      subtopicTitle: 'Підпростори, лінійна оболонка та пряма сума',
      level: 'practical',
      title: 'Розмірність та база лінійної оболонки системи векторів у ℝ³',
      statement:
        'Знайти розмірність та одну з баз лінійної оболонки $L(\\vec{v}_1, \\vec{v}_2, \\vec{v}_3)$ векторів $\\vec{v}_1 = (1; 2; 0)$, $\\vec{v}_2 = (0; 1; 1)$, $\\vec{v}_3 = (2; 5; 1)$.',
      givens: [
        { id: 'g1', symbolLatex: '\\vec{v}_1', valueLatex: '(1;\\, 2;\\, 0)', color: 'blue' },
        { id: 'g2', symbolLatex: '\\vec{v}_2', valueLatex: '(0;\\, 1;\\, 1)', color: 'emerald' },
        { id: 'g3', symbolLatex: '\\vec{v}_3', valueLatex: '(2;\\, 5;\\, 1)', color: 'amber' },
      ],
      step0Plan: {
        prompt:
          'Який алгоритм дозволяє знайти розмірність і базу лінійної оболонки трьох векторів $\\vec{v}_1, \\vec{v}_2, \\vec{v}_3$ у просторі $\\mathbb{R}^3$?',
        options: [
          {
            id: 'a',
            text: 'Автоматично вважати $\\dim L = 3$, бо задано три вектори з трьома координатами',
          },
          {
            id: 'b',
            text: 'Обчислити визначник $3\\times 3$ із координат векторів: якщо $\\det \\ne 0$, то всі три незалежні ($\\dim L = 3$); якщо $\\det = 0$, знайти максимальну лінійно незалежну підсистему за Теоремою 7',
          },
          {
            id: 'c',
            text: 'Обчислити суму довжин усіх трьох векторів і поділити на $3$',
          },
        ],
        correctId: 'b',
        hint: 'Три вектори в $\\mathbb{R}^3$ можуть бути компланарними (лінійно залежними), тоді один із них виражається через інші й не збільшує розмірності оболонки.',
        explanation:
          'Визначник $3\\times 3$ перевіряє лінійну незалежність усієї трійки. При $\\det = 0$ відкидаємо залежні вектори й залишаємо максимальну лінійно незалежну підсистему — її кількість елементів і є $\\dim L$.',
      },
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Перевіряємо, чи лінійно незалежна вся трійка (визначник 3×3)',
          prompt: 'Обчисліть визначник $\\begin{vmatrix} 1 & 2 & 0 \\\\ 0 & 1 & 1 \\\\ 2 & 5 & 1 \\end{vmatrix}$:',
          interaction: {
            type: 'numeric',
            label: '$\\det =$',
            expected: 0,
            placeholder: 'Число',
          },
          hint: '$1(1\\cdot 1 - 1\\cdot 5) - 2(0\\cdot 1 - 1\\cdot 2) + 0 = -4 + 4 = 0$. Помітьте також, що $\\vec{v}_3 = 2\\vec{v}_1 + \\vec{v}_2$!',
          why: 'Нульовий визначник означає, що трійка лінійно залежна (компланарна), тому $\\dim L < 3$.',
          resultFormula: '\\det = 0 \\quad (\\vec{v}_3 = 2\\vec{v}_1 + \\vec{v}_2)',
          visualStep: 0,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Знаходимо максимальну кількість лінійно незалежних векторів (Теорема 7)',
          prompt: 'Оскільки $\\vec{v}_1=(1;2;0)$ і $\\vec{v}_2=(0;1;1)$ непропорційні (мінор $\\begin{vmatrix}1&2\\\\0&1\\end{vmatrix} = 1 \\ne 0$), чому дорівнює $\\dim L(\\vec{v}_1, \\vec{v}_2, \\vec{v}_3)$?',
          predictVisual: {
            prompt:
              'На 3D-сцені показано три вектори $\\vec{a}=\\vec{v}_1$, $\\vec{b}=\\vec{v}_2$, $\\vec{c}=\\vec{v}_3$. Оскільки $\\det = 0$, але $\\vec{v}_1$ і $\\vec{v}_2$ не колінеарні, передбачте геометричний вигляд їхньої лінійної оболонки до її побудови:',
            options: [
              { id: 'a', text: 'Невироджений тривимірний паралелепіпед, що заповнює весь простір $\\mathbb{R}^3$' },
              { id: 'b', text: 'Одна пряма через початок координат, на якій лежать усі три вектори' },
              { id: 'c', text: 'Площина через початок координат, натягнута на $\\vec{v}_1$ і $\\vec{v}_2$, у якій лежить і $\\vec{v}_3$' },
              { id: 'd', text: 'Лише одна точка — початок координат $O(0; 0; 0)$' },
            ],
            correctId: 'c',
            explanation:
              'Два неколінеарні вектори $\\vec{v}_1, \\vec{v}_2$ натягують площину (паралелограм), а компланарний вектор $\\vec{v}_3 = 2\\vec{v}_1 + \\vec{v}_2$ повністю лежить у тій самій площині.',
          },
          interaction: {
            type: 'numeric',
            label: '$\\dim L =$',
            expected: 2,
            placeholder: 'Число',
          },
          hint: 'За Теоремою 7 розмірність лінійної оболонки дорівнює максимальній кількості лінійно незалежних векторів (рангу матриці координат).',
          why: 'Вектор $\\vec{v}_3$ виражається через $\\vec{v}_1$ і $\\vec{v}_2$, тому не додає нового напряму: лінійна оболонка — це двовимірна площина з базою $\\{\\vec{v}_1, \\vec{v}_2\\}$.',
          resultFormula: '\\dim L = 2;\\qquad \\text{база: } \\{\\vec{v}_1, \\vec{v}_2\\}',
          visualStep: 1,
        },
      ],
      finalAnswer: '$\\dim L(\\vec{v}_1, \\vec{v}_2, \\vec{v}_3) = 2$; одна з баз — $\\{\\vec{v}_1, \\vec{v}_2\\}$.',
      visual: {
        dimension: '3d',
        caption: 'Вектори v₁, v₂, v₃ компланарні (v₃ = 2v₁ + v₂), тому їхня лінійна оболонка — двовимірна площина.',
        scene: { kind: '3d-parallelepiped', a: [1, 2, 0], b: [0, 1, 1], c: [2, 5, 1], mode: 'coplanar' },
      },
    },
    {
      id: 'ex-6-3-basic',
      subtopicId: '6.3',
      subtopicTitle: 'Матриця переходу, поворот і паралельний перенос',
      level: 'basic',
      title: 'Поворот системи координат Oxy на 90°',
      statement:
        'Система координат $Oxy$ повертається навколо початку $O$ на кут $\\varphi = 90^\\circ$ проти годинникової стрілки. Знайти старі координати $(x; y)$ точки $M$, яка в новій системі має координати $(x\'; y\') = (3; 2)$.',
      givens: [
        { id: 'g1', symbolLatex: '\\varphi', valueLatex: '90^\\circ', color: 'amber' },
        { id: 'g2', symbolLatex: 'x\'', valueLatex: '3', color: 'blue' },
        { id: 'g3', symbolLatex: 'y\'', valueLatex: '2', color: 'emerald' },
      ],
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Записуємо матрицю повороту H(90°)',
          prompt: 'Оберіть правильну матрицю повороту $H = \\begin{pmatrix} \\cos 90^\\circ & -\\sin 90^\\circ \\\\ \\sin 90^\\circ & \\cos 90^\\circ \\end{pmatrix}$:',
          interaction: {
            type: 'choice',
            options: [
              { id: 'a', text: '$H = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$' },
              { id: 'b', text: '$H = \\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix}$' },
              { id: 'c', text: '$H = \\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$' },
            ],
            correctId: 'a',
          },
          hint: '$\\cos 90^\\circ = 0$, $\\sin 90^\\circ = 1$, мінус стоїть у правому верхньому елементі $(-\\sin\\varphi)$.',
          why: 'Після повороту на $90^\\circ$ новий орт $\\vec{\\imath}\'$ збігається з $(0; 1)$ (1-й стовпець $H$), а $\\vec{\\jmath}\'$ — із $(-1; 0)$ (2-й стовпець $H$).',
          resultFormula: 'H(90^\\circ) = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}',
          visualStep: 1,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Обчислюємо старі координати (x; y) за формулами (3)',
          prompt: 'Заповніть старі координати $x = 0\\cdot 3 - 1\\cdot 2$ та $y = 1\\cdot 3 + 0\\cdot 2$:',
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: 'x = ' },
              { id: 'b1', kind: 'blank', blankId: 'x', placeholder: 'x', expected: ['-2'], color: 'emerald', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\qquad y = ' },
              { id: 'b2', kind: 'blank', blankId: 'y', placeholder: 'y', expected: ['3'], color: 'blue', width: 'sm' },
            ],
          },
          hint: '$x = -y\' = -2$, $y = x\' = 3$.',
          why: 'Перевірте геометрично на графіку праворуч: вздовж нової осі $x\'$ (яка дивиться вгору) відкладаємо $3$, а вздовж $y\'$ (яка дивиться вліво) — $2$, потрапляючи в $(-2; 3)$!',
          resultFormula: 'M(x; y) = (-2;\\, 3)',
          visualStep: 2,
        },
      ],
      finalAnswer: 'Старі координати точки: $M(-2; 3)$.',
      visual: {
        dimension: '2d',
        caption: 'Поворот осей на φ = 90°: точка з новими координатами (3; 2) у вихідній системі Oxy має координати (−2; 3).',
        scene: { kind: '2d-coord-transform', phiDeg: 90, shiftA: 0, shiftB: 0, pointPrime: [3, 2], showTriangle: false },
      },
    },
    {
      id: 'ex-6-3-practical',
      subtopicId: '6.3',
      subtopicTitle: 'Матриця переходу, поворот і паралельний перенос',
      level: 'practical',
      title: 'Знаходження нових координат вектора за матрицею переходу H',
      statement:
        'Перехід від старої бази $\\{\\vec{e}_1, \\vec{e}_2\\}$ до нової $\\{\\vec{e}_1\', \\vec{e}_2\'\\}$ задано матрицею $H = \\begin{pmatrix} 1 & 2 \\\\ 1 & 3 \\end{pmatrix}$. Вектор $\\vec{x}$ має старі координати $(x_1; x_2) = (5; 7)$. Знайти його координати $(x_1\'; x_2\')$ у новій базі.',
      givens: [
        { id: 'g1', symbolLatex: 'H', valueLatex: '\\begin{pmatrix} 1 & 2 \\\\ 1 & 3 \\end{pmatrix}', color: 'amber' },
        { id: 'g2', symbolLatex: '(x_1;\\, x_2)^T', valueLatex: '(5;\\, 7)^T', color: 'blue' },
      ],
      step0Plan: {
        prompt:
          'Відомо матрицю переходу $H$ (від старої бази до нової) та старі координати $X = (5; 7)^T$. Як знайти нові координати $X\'$?',
        options: [
          {
            id: 'a',
            text: 'Помножити матрицю $H$ напряму на вектор $X$: $X\' = H X$',
          },
          {
            id: 'b',
            text: 'Транспонувати $H$ і помножити $X\' = H^T X$ (адже для довільної бази $H^{-1} = H^T$)',
          },
          {
            id: 'c',
            text: 'Скористатися законом $X = H X\'$, знайти обернену матрицю $H^{-1}$ і обчислити $X\' = H^{-1} X$',
          },
        ],
        correctId: 'c',
        hint: 'Рівність $H^{-1} = H^T$ виконується ЛИШЕ для ортогональних матриць! Тут $\\vec{e}_1\'=(1;1)$ і $\\vec{e}_2\'=(2;3)$ не ортонормовані, тому потрібно знайти саме $H^{-1}$.',
        explanation:
          'Закон перетворення координат має вигляд $X = H X\'$, тому для переходу до нових координат множимо ліворуч на $H^{-1}$: $X\' = H^{-1} X$.',
      },
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Знаходимо обернену матрицю $H^{-1}$ для переходу до нових координат',
          prompt: 'Оскільки $X = H X\'$, то $X\' = H^{-1} X$. Обчисліть $\\det H = 1\\cdot 3 - 2\\cdot 1 = 1$ та оберіть правильну $H^{-1}$:',
          interaction: {
            type: 'choice',
            options: [
              { id: 'a', text: '$H^{-1} = \\begin{pmatrix} 3 & -2 \\\\ -1 & 1 \\end{pmatrix}$' },
              { id: 'b', text: '$H^{-1} = \\begin{pmatrix} 3 & 2 \\\\ 1 & 1 \\end{pmatrix}$' },
              { id: 'c', text: '$H^{-1} = \\begin{pmatrix} 1 & -1 \\\\ -2 & 3 \\end{pmatrix}$' },
            ],
            correctId: 'a',
          },
          hint: 'Для матриці $2\\times 2$ з $\\det = 1$: міняємо місцями головну діагональ $(1 \\leftrightarrow 3)$ і змінюємо знаки на побічній $(-2, -1)$.',
          why: 'Перевірка: $H\\cdot H^{-1} = \\begin{pmatrix}1&2\\\\1&3\\end{pmatrix}\\begin{pmatrix}3&-2\\\\-1&1\\end{pmatrix} = \\begin{pmatrix}1&0\\\\0&1\\end{pmatrix} = E$.',
          resultFormula: 'H^{-1} = \\begin{pmatrix} 3 & -2 \\\\ -1 & 1 \\end{pmatrix}',
          visualStep: 0,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Обчислюємо нові координати $X\' = H^{-1} X$',
          prompt: 'Перемножте $\\begin{pmatrix} 3 & -2 \\\\ -1 & 1 \\end{pmatrix} \\begin{pmatrix} 5 \\\\ 7 \\end{pmatrix}$ і заповніть $(x_1\'; x_2\')$:',
          predictVisual: {
            prompt:
              'Подивіться на нові базисні вектори $\\vec{e}_1\' = (1; 1)$ і $\\vec{e}_2\' = (2; 3)$ на площині. Вектор $\\vec{x} = (5; 7)$ лежить строго між їхніми променями (нахил $\\frac{7}{5} = 1.4$ лежить між $1$ і $1.5$). До побудови паралелограма розкладу передбачте знаки нових координат $(x_1\'; x_2\')$:',
            options: [
              { id: 'a', text: 'Обидві нові координати додатні ($x_1\' > 0,\\; x_2\' > 0$)' },
              { id: 'b', text: '$x_1\' > 0$, а $x_2\' < 0$' },
              { id: 'c', text: '$x_1\' < 0$, а $x_2\' > 0$' },
              { id: 'd', text: 'Обидві нові координати від’ємні ($x_1\' < 0,\\; x_2\' < 0$)' },
            ],
            correctId: 'a',
            explanation:
              'Оскільки вектор $\\vec{x}$ лежить усередині гострого кута (конуса), обмеженого додатними променями $\\vec{e}_1\'$ і $\\vec{e}_2\'$, обидва коефіцієнти його розкладу за цією базою додатні.',
          },
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: 'x_1\' = ' },
              { id: 'b1', kind: 'blank', blankId: 'xp1', placeholder: "x₁'", expected: ['1'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\qquad x_2\' = ' },
              { id: 'b2', kind: 'blank', blankId: 'xp2', placeholder: "x₂'", expected: ['2'], color: 'emerald', width: 'sm' },
            ],
          },
          hint: '$x_1\' = 3\\cdot 5 + (-2)\\cdot 7 = 15 - 14 = 1$; $x_2\' = (-1)\\cdot 5 + 1\\cdot 7 = -5 + 7 = 2$.',
          why: 'Обов’язково перевіряємо прямою формулою $X = H X\'$: $1\\cdot(1;1) + 2\\cdot(2;3) = (5; 7)$ — точний збіг!',
          resultFormula: '(x_1\';\\, x_2\') = (1;\\, 2)',
          visualStep: 1,
        },
      ],
      finalAnswer: 'Нові координати вектора: $(x_1\'; x_2\') = (1; 2)$.',
      visual: {
        dimension: '2d',
        caption: 'Нова база e₁\'(1; 1), e₂\'(2; 3) (стовпці матриці H) та розклад x(5; 7) = 1·e₁\' + 2·e₂\'.',
        scene: {
          kind: '2d-linear-basis',
          e1: [1, 1],
          e2: [2, 3],
          c1: 1,
          c2: 2,
          showParallelogram: true,
          targetLabel: 'x(5; 7)',
        },
      },
    },
    {
      id: 'ex-6-4-basic',
      subtopicId: '6.4',
      subtopicTitle: 'Евклідові та нормовані простори',
      level: 'basic',
      title: 'Норма, скалярний добуток та ортогональність у ℝ³',
      statement:
        'У евклідовому просторі $\\mathbb{R}^3$ зі стандартним скалярним добутком дано вектори $\\vec{x} = (3; -4; 0)$ і $\\vec{y} = (4; 3; 5)$. Обчислити норму $\\|\\vec{x}\\|$, скалярний добуток $(\\vec{x}, \\vec{y})$ та перевірити ортогональність.',
      givens: [
        { id: 'g1', symbolLatex: '\\vec{x}', valueLatex: '(3;\\, -4;\\, 0)', color: 'blue' },
        { id: 'g2', symbolLatex: '\\vec{y}', valueLatex: '(4;\\, 3;\\, 5)', color: 'emerald' },
      ],
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Знаходимо евклідову норму $\\|\\vec{x}\\| = \\sqrt{(\\vec{x}, \\vec{x})}$',
          prompt: 'Обчисліть $\\|\\vec{x}\\| = \\sqrt{3^2 + (-4)^2 + 0^2}$:',
          interaction: {
            type: 'numeric',
            label: '$\\|\\vec{x}\\| =$',
            expected: 5,
            placeholder: 'Число',
          },
          hint: '$\\sqrt{9 + 16 + 0} = \\sqrt{25} = 5$.',
          why: 'За Теоремою 11 кожний евклідів простір є нормованим із нормою $\\|\\vec{x}\\| = \\sqrt{(\\vec{x}, \\vec{x})}$.',
          resultFormula: '\\|\\vec{x}\\| = \\sqrt{9 + 16 + 0} = 5',
          visualStep: 0,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Обчислюємо скалярний добуток $(\\vec{x}, \\vec{y})$ і перевіряємо ортогональність',
          prompt: 'Знайдіть $(\\vec{x}, \\vec{y}) = 3\\cdot 4 + (-4)\\cdot 3 + 0\\cdot 5$:',
          interaction: {
            type: 'numeric',
            label: '$(\\vec{x}, \\vec{y}) =$',
            expected: 0,
            placeholder: 'Число',
          },
          hint: '$12 - 12 + 0 = 0$.',
          why: 'За Означенням 23, оскільки $(\\vec{x}, \\vec{y}) = 0$, вектори $\\vec{x}$ і $\\vec{y}$ **ортогональні** ($\\vec{x} \\perp \\vec{y}$).',
          resultFormula: '(\\vec{x}, \\vec{y}) = 0 \\implies \\vec{x} \\perp \\vec{y}',
          visualStep: 1,
        },
      ],
      finalAnswer: '$\\|\\vec{x}\\| = 5$, $(\\vec{x}, \\vec{y}) = 0$ — вектори **ортогональні**.',
      visual: {
        dimension: '2d',
        caption: 'Проєкція векторів (3; −4) і (4; 3) у площині Oxy: прямий кут (ортогональність).',
        scene: { kind: '2d-euclidean-vectors', x: [3, -4], y: [4, 3], normType: 'l2', showSum: false },
      },
    },
    {
      id: 'ex-6-4-practical',
      subtopicId: '6.4',
      subtopicTitle: 'Евклідові та нормовані простори',
      level: 'practical',
      title: 'Ортогональність функцій у евклідовому просторі C[0, 1]',
      statement:
        'У функціональному евклідовому просторі $\\mathbf{C}[0, 1]$ зі скалярним добутком $(f, g) = \\int_0^1 f(t)g(t)\\,dt$ (Приклад 16) знайти константу $c$, при якій функції $f(t) = 1$ і $g(t) = t - c$ є ортогональними, а також обчислити норму $\\|f\\|$.',
      givens: [
        { id: 'g1', symbolLatex: 'f(t)', valueLatex: '1', color: 'blue' },
        { id: 'g2', symbolLatex: 'g(t)', valueLatex: 't - c', color: 'emerald' },
        { id: 'g3', symbolLatex: '(f, g)', valueLatex: '\\int_0^1 f(t)g(t)\\,dt', color: 'amber' },
      ],
      step0Plan: {
        prompt:
          'Як знайти константу $c$ для ортогональності функцій $f(t) = 1$ і $g(t) = t - c$ у $\\mathbf{C}[0, 1]$ та обчислити норму $\\|f\\|$?',
        options: [
          {
            id: 'a',
            text: 'Прирівняти самі функції $f(t) = g(t)$ у точці $t = 1$, щоб знайти $c$',
          },
          {
            id: 'b',
            text: 'Записати умову ортогональності $(f, g) = \\int_0^1 f(t)g(t)\\,dt = 0$ для знаходження $c$, а норму обчислити за формулою $\\|f\\| = \\sqrt{\\int_0^1 f^2(t)\\,dt}$',
          },
          {
            id: 'c',
            text: 'Знайти похідні $f\'(t)$ і $g\'(t)$ та перевірити умову $f\'(t)\\cdot g\'(t) = -1$',
          },
        ],
        correctId: 'b',
        hint: 'У евклідовому просторі $\\mathbf{C}[0, 1]$ роль скалярного добутку виконує визначений інтеграл на $[0, 1]$, а не значення функцій чи їхніх похідних.',
        explanation:
          'Ортогональність у $\\mathbf{C}[0, 1]$ означає обнулення інтеграла $\\int_0^1 f(t)g(t)\\,dt = 0$, а евклідова норма індукується тим самим скалярним добутком: $\\|f\\| = \\sqrt{(f, f)}$.',
      },
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Обчислюємо інтегральний скалярний добуток і прирівнюємо до 0',
          prompt: 'Із умови ортогональності $\\int_0^1 1\\cdot(t - c)\\,dt = \\left[\\frac{t^2}{2} - ct\\right]_0^1 = \\frac{1}{2} - c = 0$ знайдіть константу $c$:',
          interaction: {
            type: 'numeric',
            label: '$c =$',
            expected: 0.5,
            placeholder: 'Дріб або десяткове число',
          },
          hint: '$\\frac{1}{2} - c = 0 \\implies c = \\frac{1}{2} = 0.5$.',
          why: 'Ортогональність у $\\mathbf{C}[0, 1]$ означає, що інтеграл від добутку двох функцій дорівнює нулю — це основа рядів Фур’є та методу найменших квадратів!',
          resultFormula: '\\frac{1}{2} - c = 0 \\implies c = \\frac{1}{2} = 0.5',
          visualStep: 0,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Знаходимо евклідову норму функції $f(t) = 1$',
          prompt: 'Обчисліть $\\|f\\| = \\sqrt{\\int_0^1 1^2\\,dt}$:',
          predictVisual: {
            prompt:
              'На геометричній моделі праворуч два ортогональні елементи зображено перпендикулярними векторами $\\vec{x} \\perp \\vec{y}$. Перед появою вектора суми $\\vec{x} + \\vec{y}$ передбачте, яке співвідношення виконується для норми суми будь-яких ортогональних елементів $f \\perp g$:',
            options: [
              { id: 'a', text: '$\\|f + g\\|^2 < \\|f\\|^2 + \\|g\\|^2$' },
              { id: 'b', text: '$\\|f + g\\|^2 = \\|f\\|^2 + \\|g\\|^2$ (теорема Піфагора, бо $(f, g) = 0$)' },
              { id: 'c', text: '$\\|f + g\\| = \\|f\\| + \\|g\\|$ (строга рівність у нерівності трикутника)' },
              { id: 'd', text: '$\\|f + g\\| = 0$' },
            ],
            correctId: 'b',
            explanation:
              'Оскільки $(f, g) = 0$, розклад $\\|f + g\\|^2 = \\|f\\|^2 + 2(f, g) + \\|g\\|^2$ перетворюється на абстрактну теорему Піфагора $\\|f + g\\|^2 = \\|f\\|^2 + \\|g\\|^2$.',
          },
          interaction: {
            type: 'numeric',
            label: '$\\|f\\| =$',
            expected: 1,
            placeholder: 'Число',
          },
          hint: '$\\int_0^1 1\\,dt = 1$, $\\sqrt{1} = 1$.',
          why: 'Функція $f(t) = 1$ має одиничну норму на відрізку $[0, 1]$ (і в нормі $L_2$, і в нормі $\\max_{t\\in[0,1]}|f(t)| = 1$).',
          resultFormula: '\\|f\\| = \\sqrt{\\int_0^1 1\\,dt} = 1',
          visualStep: 1,
        },
      ],
      finalAnswer: 'При $c = 0.5$ функції $f(t) = 1$ і $g(t) = t - 0.5$ ортогональні в $\\mathbf{C}[0, 1]$; $\\|f\\| = 1$.',
      visual: {
        dimension: '2d',
        caption: 'Абстрактна ортогональність у евклідовому просторі C[0, 1] відповідає прямому куту й теоремі Піфагора для суми.',
        scene: { kind: '2d-euclidean-vectors', x: [1, 0], y: [0, 1], normType: 'l2', showSum: true },
      },
    },
  ],
  quiz: [
    {
      id: 'q6-1',
      moduleId: 'mod6',
      type: 'choice',
      prompt: 'Яка з наведених множин **НЕ є** лінійним простором (зі стандартними операціями)?',
      options: [
        { id: 'a', text: 'Множина многочленів степеня не вищого за $n$: $\\{P(t) \\mid \\deg P \\le n\\}$' },
        { id: 'b', text: 'Множина многочленів степеня рівно $n$: $\\{P(t) \\mid \\deg P = n\\}$' },
        { id: 'c', text: 'Множина неперервних функцій $\\mathbf{C}[a, b]$' },
        { id: 'd', text: 'Координатний простір $\\mathbb{R}^n$' },
      ],
      correctId: 'b',
      explanation: 'У Прикладі 6 лекції показано: сума двох многочленів степеня $n$ може мати менший степінь (якщо старші члени взаємно знищаться), і нульовий многочлен не має степеня $n$.',
      theoryModuleId: 'mod6',
      theoryAnchorId: 'm6-linear-spaces',
      theoryLinkLabel: 'Приклади лінійних просторів (Приклад 6)',
      variants: [
        {
          variantId: 'q6-1-v1',
          prompt: 'Яка з наведених підмножин площини $\\mathbb{R}^2$ **НЕ є** лінійним простором (зі стандартними операціями)?',
          options: [
            { id: 'a', text: 'Нульова підмножина $\\{(0; 0)\\}$' },
            { id: 'b', text: 'Пряма $y = 2x$, що проходить через початок координат' },
            { id: 'c', text: 'Перший координатний кут $\\{(x_1; x_2) \\in \\mathbb{R}^2 \\mid x_1 \\ge 0,\\; x_2 \\ge 0\\}$' },
            { id: 'd', text: 'Уся площина $\\mathbb{R}^2$' },
          ],
          correctId: 'c',
          explanation: 'У Прикладі 7 лекції показано: при множенні вектора $(1; 1)$ на $\\lambda = -1$ отримуємо $(-1; -1)$, що виходить за межі 1-ї чверті.',
        },
        {
          variantId: 'q6-1-v2',
          prompt: 'Яка з наведених підмножин у $\\mathbb{R}^2$ **НЕ є** лінійним підпростором?',
          options: [
            { id: 'a', text: 'Вісь абсцис $\\{(x; 0) \\mid x \\in \\mathbb{R}\\}$' },
            { id: 'b', text: 'Пряма $x - 3y = 0$' },
            { id: 'c', text: 'Нульовий простір $\\{(0; 0)\\}$' },
            { id: 'd', text: 'Пряма $x + y = 1$' },
          ],
          correctId: 'd',
          explanation: 'Пряма $x + y = 1$ не містить нульового вектора $(0; 0)$ (бо $0 + 0 \\ne 1$), тому не може бути лінійним підпростором.',
        },
      ],
    },
    {
      id: 'q6-2',
      moduleId: 'mod6',
      type: 'numeric',
      prompt: 'У нестандартному лінійному просторі $\\mathbb{R}_+$ з операціями $\\vec{x} \\oplus \\vec{y} = xy$ та $\\lambda \\odot \\vec{x} = x^\\lambda$ (Приклад 2) яке число виконує роль **нульового елемента** $\\vec{0}$?',
      inputLabel: '$\\vec{0} =$',
      expected: 1,
      placeholder: 'Число',
      explanation: 'Нульовий елемент має задовольняти $\\vec{x} \\oplus \\vec{0} = \\vec{x}$, тобто $x \\cdot e = x$, звідки $e = 1$.',
      theoryModuleId: 'mod6',
      theoryAnchorId: 'm6-linear-spaces',
      theoryLinkLabel: 'Приклад 2 (простір R₊)',
      variants: [
        {
          variantId: 'q6-2-v1',
          prompt: 'У нестандартному лінійному просторі $\\mathbb{R}_+$ з операціями $\\vec{x} \\oplus \\vec{y} = xy$ та $\\lambda \\odot \\vec{x} = x^\\lambda$ знайдіть **протилежний елемент** $\\vec{x}\'$ до $\\vec{x} = 5$.',
          inputLabel: '$\\vec{x}\' =$',
          expected: 0.2,
          placeholder: 'Напр. 0.2 або 1/5',
          formatHint: 'Десятковий дріб (0.2) або звичайний (1/5)',
          explanation: 'У $\\mathbb{R}_+$ нульовий елемент $\\vec{0} = 1$, тому з рівності $5 \\oplus x\' = 5 \\cdot x\' = 1$ отримуємо $x\' = \\frac{1}{5} = 0.2$.',
        },
        {
          variantId: 'q6-2-v2',
          prompt: 'У нестандартному лінійному просторі $\\mathbb{R}_+$ з операціями $\\vec{x} \\oplus \\vec{y} = xy$ та $\\lambda \\odot \\vec{x} = x^\\lambda$ обчисліть добуток $3 \\odot 2$.',
          inputLabel: '$3 \\odot 2 =$',
          expected: 8,
          placeholder: 'Число',
          explanation: 'За означенням множення на скаляр у $\\mathbb{R}_+$ маємо $\\lambda \\odot x = x^\\lambda$, отже $3 \\odot 2 = 2^3 = 8$.',
        },
      ],
    },
    {
      id: 'q6-3',
      moduleId: 'mod6',
      type: 'numeric',
      prompt: 'Чому дорівнює розмірність простору многочленів $P_3 = \\{P(t) \\mid \\deg P \\le 3\\}$?',
      inputLabel: '$\\dim P_3 =$',
      expected: 4,
      placeholder: 'Число',
      explanation: 'Базу утворюють $4$ лінійно незалежні елементи: $1, t, t^2, t^3$ (Приклад 9: для степеня $\\le n$ розмірність дорівнює $n + 1$).',
      theoryModuleId: 'mod6',
      theoryAnchorId: 'm6-basis-dimension',
      theoryLinkLabel: 'База і розмірність простору',
      variants: [
        {
          variantId: 'q6-3-v1',
          prompt: 'Чому дорівнює розмірність простору многочленів $P_4 = \\{P(t) \\mid \\deg P \\le 4\\}$?',
          inputLabel: '$\\dim P_4 =$',
          expected: 5,
          placeholder: 'Число',
          explanation: 'Степенева база $1, t, t^2, t^3, t^4$ містить $4 + 1 = 5$ лінійно незалежних елементів.',
        },
        {
          variantId: 'q6-3-v2',
          prompt: 'Чому дорівнює розмірність простору многочленів $P_6 = \\{P(t) \\mid \\deg P \\le 6\\}$?',
          inputLabel: '$\\dim P_6 =$',
          expected: 7,
          placeholder: 'Число',
          explanation: 'База $1, t, t^2, t^3, t^4, t^5, t^6$ містить $6 + 1 = 7$ елементів, отже $\\dim P_6 = 7$.',
        },
      ],
    },
    {
      id: 'q6-4',
      moduleId: 'mod6',
      type: 'numeric',
      prompt: 'У $\\mathbb{R}^5$ задано два підпростори з $\\dim L_1 = 3$, $\\dim L_2 = 4$ і $L_1 + L_2 = \\mathbb{R}^5$. Знайдіть $\\dim(L_1 \\cap L_2)$.',
      inputLabel: '$\\dim(L_1 \\cap L_2) =$',
      expected: 2,
      placeholder: 'Число',
      explanation: 'За Теоремою 8: $\\dim(L_1 \\cap L_2) = \\dim L_1 + \\dim L_2 - \\dim(L_1 + L_2) = 3 + 4 - 5 = 2$.',
      theoryModuleId: 'mod6',
      theoryAnchorId: 'm6-subspaces-direct-sum',
      theoryLinkLabel: 'Теорема 8 (формула Грассмана)',
      variants: [
        {
          variantId: 'q6-4-v1',
          prompt: 'У $\\mathbb{R}^6$ задано два підпростори з $\\dim L_1 = 4$, $\\dim L_2 = 3$ і $L_1 + L_2 = \\mathbb{R}^6$. Знайдіть $\\dim(L_1 \\cap L_2)$.',
          inputLabel: '$\\dim(L_1 \\cap L_2) =$',
          expected: 1,
          placeholder: 'Число',
          explanation: 'За формулою Грассмана: $\\dim(L_1 \\cap L_2) = 4 + 3 - 6 = 1$.',
        },
        {
          variantId: 'q6-4-v2',
          prompt: 'У $\\mathbb{R}^5$ задано два підпростори з $\\dim L_1 = 2$, $\\dim L_2 = 3$ і $\\dim(L_1 \\cap L_2) = 1$. Знайдіть $\\dim(L_1 + L_2)$.',
          inputLabel: '$\\dim(L_1 + L_2) =$',
          expected: 4,
          placeholder: 'Число',
          explanation: 'За формулою Грассмана: $\\dim(L_1 + L_2) = \\dim L_1 + \\dim L_2 - \\dim(L_1 \\cap L_2) = 2 + 3 - 1 = 4$.',
        },
      ],
    },
    {
      id: 'q6-5',
      moduleId: 'mod6',
      type: 'choice',
      prompt: 'Яка умова визначає **ортогональну матрицю** $C$ (Означення 19)?',
      options: [
        { id: 'a', text: '$C^T = C^{-1}$' },
        { id: 'b', text: '$C^T = -C$' },
        { id: 'c', text: '$\\det C = 0$' },
        { id: 'd', text: '$C^2 = 0$' },
      ],
      correctId: 'a',
      explanation: 'За Означенням 19 невироджена квадратна матриця $C$, для якої $C^T = C^{-1}$, називається ортогональною (зокрема, такою є матриця повороту).',
      theoryModuleId: 'mod6',
      theoryAnchorId: 'm6-transition-rotation',
      theoryLinkLabel: 'Ортогональна матриця та поворот',
      variants: [
        {
          variantId: 'q6-5-v1',
          prompt: 'Яка з наведених матриць є **ортогональною** ($C^T C = E$)?',
          options: [
            { id: 'a', text: '$\\begin{pmatrix} 2 & 0 \\\\ 0 & 2 \\end{pmatrix}$' },
            { id: 'b', text: '$\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$' },
            { id: 'c', text: '$\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$' },
            { id: 'd', text: '$\\begin{pmatrix} 1 & 2 \\\\ 2 & 1 \\end{pmatrix}$' },
          ],
          correctId: 'c',
          explanation: 'Для $C = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$ маємо $C^T C = \\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix}\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix} = E$ — це матриця повороту на $90^\\circ$.',
        },
        {
          variantId: 'q6-5-v2',
          prompt: 'Якщо $H(\\varphi)$ — матриця повороту осей на кут $\\varphi$, то обернена матриця $H(\\varphi)^{-1}$ дорівнює:',
          options: [
            { id: 'a', text: '$-H(\\varphi)$' },
            { id: 'b', text: '$H(\\varphi)^T = H(-\\varphi)$' },
            { id: 'c', text: '$2 H(\\varphi)$' },
            { id: 'd', text: 'Оберненої матриці не існує при $\\varphi = 90^\\circ$' },
          ],
          correctId: 'b',
          explanation: 'Матриця повороту ортогональна ($H^{-1} = H^T$), а геометрично оберненим до повороту на $+\\varphi$ є поворот на $-\\varphi$.',
        },
      ],
    },
    {
      id: 'q6-6',
      moduleId: 'mod6',
      type: 'numeric',
      prompt: 'Виконано паралельний перенос початку координат у точку $O\'(3; -2)$ без повороту. Точка $M$ має нові координати $(x\'; y\') = (4; 5)$. Знайдіть її стару координату $x$.',
      inputLabel: '$x =$',
      expected: 7,
      placeholder: 'Число',
      explanation: 'За формулою паралельного переносу (4): $x = a + x\' = 3 + 4 = 7$ (а $y = b + y\' = -2 + 5 = 3$).',
      theoryModuleId: 'mod6',
      theoryAnchorId: 'm6-transition-rotation',
      theoryLinkLabel: 'Формули паралельного переносу (4)',
      variants: [
        {
          variantId: 'q6-6-v1',
          prompt: 'Виконано паралельний перенос початку координат у точку $O\'(-4; 5)$ без повороту. Точка $M$ має нові координати $(x\'; y\') = (6; -2)$. Знайдіть її стару координату $y$.',
          inputLabel: '$y =$',
          expected: 3,
          placeholder: 'Число',
          explanation: 'За формулою (4): $y = b + y\' = 5 + (-2) = 3$.',
        },
        {
          variantId: 'q6-6-v2',
          prompt: 'Виконано паралельний перенос початку координат у точку $O\'(5; -1)$ без повороту. Точка $M$ має **старі** координати $(x; y) = (9; 3)$. Знайдіть її **нову** координату $x\'$.',
          inputLabel: '$x\' =$',
          expected: 4,
          placeholder: 'Число',
          explanation: 'Із формули $x = a + x\'$ виражаємо $x\' = x - a = 9 - 5 = 4$.',
        },
      ],
    },
    {
      id: 'q6-7',
      moduleId: 'mod6',
      type: 'matching',
      prompt: 'Встановіть відповідність між поняттям Лекції 10 та його математичним записом:',
      leftItems: [
        { id: 'l1', text: 'Нерівність Коші–Буняковського' },
        { id: 'l2', text: 'Нерівність трикутника (Мінковського)' },
        { id: 'l3', text: 'Критерій ортогональності' },
        { id: 'l4', text: 'Перетворення координат при зміні бази' },
      ],
      rightItems: [
        { id: 'r1', text: '$\\|\\vec{x} + \\vec{y}\\| \\le \\|\\vec{x}\\| + \\|\\vec{y}\\|$' },
        { id: 'r2', text: '$(\\vec{x}, \\vec{y}) = 0$' },
        { id: 'r3', text: '$X = H X\'$' },
        { id: 'r4', text: '$|(\\vec{x}, \\vec{y})| \\le \\sqrt{(\\vec{x}, \\vec{x})}\\sqrt{(\\vec{y}, \\vec{y})}$' },
      ],
      correctPairs: { l1: 'r4', l2: 'r1', l3: 'r2', l4: 'r3' },
      explanation: 'Кожне фундаментальне співвідношення Лекції 10 закріплює відповідну структуру простору: базисну, нормовану чи евклідову.',
      theoryModuleId: 'mod6',
      theoryAnchorId: 'm6-euclidean-normed',
      theoryLinkLabel: 'Евклідові та нормовані простори',
      variants: [
        {
          variantId: 'q6-7-v1',
          prompt: 'Встановіть відповідність між теоремою/означенням Лекції 10 та її формулою:',
          leftItems: [
            { id: 'l1', text: 'Формула Грассмана (Теорема 8)' },
            { id: 'l2', text: 'Ортогональна матриця (Означення 19)' },
            { id: 'l3', text: 'Індукована евклідова норма (Теорема 11)' },
            { id: 'l4', text: 'Критерій прямої суми (Теорема 9)' },
          ],
          rightItems: [
            { id: 'r1', text: '$\\|\\vec{x}\\| = \\sqrt{(\\vec{x}, \\vec{x})}$' },
            { id: 'r2', text: '$C^T = C^{-1}$' },
            { id: 'r3', text: '$\\dim R = \\dim R_1 + \\dim R_2,\\; R_1 \\cap R_2 = \\{\\vec{0}\\}$' },
            { id: 'r4', text: '$\\dim L_1 + \\dim L_2 = \\dim(L_1 \\cap L_2) + \\dim(L_1 + L_2)$' },
          ],
          correctPairs: { l1: 'r4', l2: 'r2', l3: 'r1', l4: 'r3' },
          explanation: 'Формула Грассмана пов’язує розмірності суми й перетину; ортогональна матриця має $C^T = C^{-1}$; евклідова норма $\\sqrt{(\\vec{x},\\vec{x})}$; пряма сума потребує нульового перетину і суми розмірностей.',
        },
        {
          variantId: 'q6-7-v2',
          prompt: 'Встановіть відповідність між простором із Лекції 10 та його розмірністю чи структурою:',
          leftItems: [
            { id: 'l1', text: '$\\mathbf{C}[a, b]$' },
            { id: 'l2', text: '$\\{P(t) \\mid \\deg P \\le n\\}$' },
            { id: 'l3', text: '$\\mathbb{R}_+$ з $\\vec{x}\\oplus\\vec{y}=xy$' },
            { id: 'l4', text: 'Ортонормована база $\\{\\vec{e}_i\\}$' },
          ],
          rightItems: [
            { id: 'r1', text: '$\\dim R = n + 1$' },
            { id: 'r2', text: 'Нескінченновимірний простір ($\\dim = \\infty$)' },
            { id: 'r3', text: '$(\\vec{e}_i, \\vec{e}_k) = 1$ при $i=k$, $0$ при $i \\ne k$' },
            { id: 'r4', text: 'Нульовий елемент $\\vec{0} = 1$, $\\vec{x}\' = 1/x$' },
          ],
          correctPairs: { l1: 'r2', l2: 'r1', l3: 'r4', l4: 'r3' },
          explanation: 'Простір неперервних функцій $\\mathbf{C}[a, b]$ нескінченновимірний; многочлени степеня $\\le n$ мають розмірність $n + 1$; у $\\mathbb{R}_+$ нулем є $1$; в ортонормованій базі $(\\vec{e}_i, \\vec{e}_k) = \\delta_{ik}$.',
        },
      ],
    },
    {
      id: 'q6-8',
      moduleId: 'mod6',
      type: 'find-error',
      prompt: 'Знайдіть крок із типовою помилкою при складанні матриці переходу $H$:',
      problemText:
        'Задано нову базу $\\vec{e}_1\' = 2\\vec{e}_1 + 3\\vec{e}_2$, $\\vec{e}_2\' = 1\\vec{e}_1 + 4\\vec{e}_2$. Записати матрицю переходу $H$ і знайти старі координати $(x_1; x_2)$ вектора з новими координатами $(x_1\'; x_2\') = (1; 2)$.',
      solutionSteps: [
        { id: 'st1', stepNum: 'Крок 1', text: 'Записуємо матрицю переходу $H$ за рядками: $H = \\begin{pmatrix} 2 & 3 \\\\ 1 & 4 \\end{pmatrix}$.' },
        { id: 'st2', stepNum: 'Крок 2', text: 'Застосовуємо формулу переходу координат $X = H X\'$.' },
        { id: 'st3', stepNum: 'Крок 3', text: 'Обчислюємо $X = \\begin{pmatrix} 2 & 3 \\\\ 1 & 4 \\end{pmatrix}\\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix} = \\begin{pmatrix} 8 \\\\ 9 \\end{pmatrix}$.' },
      ],
      errorStepId: 'st1',
      correction:
        'Координати нових базисних векторів записуються в матрицю $H$ **по стовпцях**, а не по рядках! Правильна матриця: $H = \\begin{pmatrix} 2 & 1 \\\\ 3 & 4 \\end{pmatrix}$, і тоді $X = \\begin{pmatrix} 2\\cdot 1 + 1\\cdot 2 \\\\ 3\\cdot 1 + 4\\cdot 2 \\end{pmatrix} = \\begin{pmatrix} 4 \\\\ 11 \\end{pmatrix}$ (перевірка: $1\\cdot(2;3) + 2\\cdot(1;4) = (4;11)$).',
      explanation: 'Плутанина між рядками й стовпцями в матриці переходу $H$ — найпоширеніша помилка в лінійній алгебрі. Завжди перевіряйте: $j$-й стовпець $H$ — це координати $\\vec{e}_j\'$.',
      theoryModuleId: 'mod6',
      theoryAnchorId: 'm6-transition-rotation',
      theoryLinkLabel: 'Матриця переходу H (Означення 14)',
      variants: [
        {
          variantId: 'q6-8-v1',
          prompt: 'Знайдіть крок із типовою помилкою при переході до нових координат:',
          problemText:
            'Матриця переходу від старої бази до нової дорівнює $H = \\begin{pmatrix} 1 & 2 \\\\ 0 & 1 \\end{pmatrix}$. Вектор має старі координати $X = (5; 2)^T$. Знайти нові координати $X\'$.',
          solutionSteps: [
            { id: 'st1', stepNum: 'Крок 1', text: 'Перевіряємо невиродженість матриці переходу: $\\det H = 1\\cdot 1 - 2\\cdot 0 = 1 \\ne 0$.' },
            { id: 'st2', stepNum: 'Крок 2', text: 'Щоб перейти від старих координат до нових, множимо $X\' = H X$.' },
            { id: 'st3', stepNum: 'Крок 3', text: 'Отримуємо $X\' = \\begin{pmatrix} 1 & 2 \\\\ 0 & 1 \\end{pmatrix}\\begin{pmatrix} 5 \\\\ 2 \\end{pmatrix} = \\begin{pmatrix} 9 \\\\ 2 \\end{pmatrix}$.' },
          ],
          errorStepId: 'st2',
          correction:
            'Матриця $H$ переводить **нові** координати у **старі** ($X = H X\'$), тому для знаходження $X\'$ потрібна обернена матриця: $X\' = H^{-1} X = \\begin{pmatrix} 1 & -2 \\\\ 0 & 1 \\end{pmatrix}\\begin{pmatrix} 5 \\\\ 2 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix}$.',
          explanation: 'Завжди пам’ятайте напрям формули: $X = H X\'$ і $X\' = H^{-1} X$.',
        },
        {
          variantId: 'q6-8-v2',
          prompt: 'Знайдіть крок із помилкою при складанні матриці переходу $H$:',
          problemText:
            'Задано нову базу $\\vec{e}_1\' = 3\\vec{e}_1 + \\vec{e}_2$, $\\vec{e}_2\' = 2\\vec{e}_1 + 5\\vec{e}_2$. Знайти старі координати вектора з $X\' = (2; 1)^T$.',
          solutionSteps: [
            { id: 'st1', stepNum: 'Крок 1', text: 'Записуємо матрицю переходу за рядками: $H = \\begin{pmatrix} 3 & 1 \\\\ 2 & 5 \\end{pmatrix}$.' },
            { id: 'st2', stepNum: 'Крок 2', text: 'Використовуємо формулу $X = H X\'$.' },
            { id: 'st3', stepNum: 'Крок 3', text: 'Обчислюємо $X = \\begin{pmatrix} 3\\cdot 2 + 1\\cdot 1 \\\\ 2\\cdot 2 + 5\\cdot 1 \\end{pmatrix} = \\begin{pmatrix} 7 \\\\ 9 \\end{pmatrix}$.' },
          ],
          errorStepId: 'st1',
          correction:
            'Координати $\\vec{e}_1\' = (3; 1)$ і $\\vec{e}_2\' = (2; 5)$ записуються в $H$ **по стовпцях**: $H = \\begin{pmatrix} 3 & 2 \\\\ 1 & 5 \\end{pmatrix}$, звідки $X = \\begin{pmatrix} 3\\cdot 2 + 2\\cdot 1 \\\\ 1\\cdot 2 + 5\\cdot 1 \\end{pmatrix} = \\begin{pmatrix} 8 \\\\ 7 \\end{pmatrix}$.',
          explanation: 'Стовпці матриці переходу $H$ — це координати нових базисних векторів у старій базі.',
        },
      ],
    },
    {
      id: 'q6-9',
      moduleId: 'mod6',
      type: 'numeric',
      prompt: 'При якому значенні $k$ вектори $\\vec{x} = (2; -1; 3)$ та $\\vec{y} = (k; 4; 2)$ є ортогональними в евклідовому просторі $\\mathbb{R}^3$?',
      inputLabel: '$k =$',
      expected: -1,
      placeholder: 'Число',
      checkpoint: {
        label: 'Сума двох відомих доданків у скалярному добутку: $(-1)\\cdot 4 + 3\\cdot 2$',
        placeholder: 'Напр. 2',
        expected: ['2'],
        numericExpected: 2,
        methodErrorHint:
          'У скалярному добутку $(\\vec{x}, \\vec{y}) = 2k + (-1)\\cdot 4 + 3\\cdot 2$ сума відомих доданків дорівнює $-4 + 6 = 2$.',
      },
      explanation: 'Умова ортогональності: $(\\vec{x}, \\vec{y}) = 2k + (-1)\\cdot 4 + 3\\cdot 2 = 2k + 2 = 0 \\implies k = -1$.',
      theoryModuleId: 'mod6',
      theoryAnchorId: 'm6-euclidean-normed',
      theoryLinkLabel: 'Ортогональність (Означення 23)',
      variants: [
        {
          variantId: 'q6-9-v1',
          prompt: 'При якому значенні $k$ вектори $\\vec{x} = (3; 2; -1)$ та $\\vec{y} = (k; -3; 6)$ є ортогональними в евклідовому просторі $\\mathbb{R}^3$?',
          expected: 4,
          placeholder: 'Число',
          checkpoint: {
            label: 'Сума двох відомих доданків у скалярному добутку: $2\\cdot(-3) + (-1)\\cdot 6$',
            placeholder: 'Напр. -12',
            expected: ['-12'],
            numericExpected: -12,
            methodErrorHint:
              'Обчисліть суму відомих добутків: $2\\cdot(-3) + (-1)\\cdot 6 = -6 - 6 = -12$, тоді $3k - 12 = 0$.',
          },
          explanation: 'Умова ортогональності: $(\\vec{x}, \\vec{y}) = 3k + 2\\cdot(-3) + (-1)\\cdot 6 = 3k - 12 = 0 \\implies k = 4$.',
        },
        {
          variantId: 'q6-9-v2',
          prompt: 'При якому значенні $k$ вектори $\\vec{x} = (4; -2; 5)$ та $\\vec{y} = (k; 7; 2)$ є ортогональними в евклідовому просторі $\\mathbb{R}^3$?',
          expected: 1,
          placeholder: 'Число',
          checkpoint: {
            label: 'Сума двох відомих доданків у скалярному добутку: $(-2)\\cdot 7 + 5\\cdot 2$',
            placeholder: 'Напр. -4',
            expected: ['-4'],
            numericExpected: -4,
            methodErrorHint:
              'Сума відомих добутків: $(-2)\\cdot 7 + 5\\cdot 2 = -14 + 10 = -4$, отже $4k - 4 = 0$.',
          },
          explanation: 'Умова ортогональності: $(\\vec{x}, \\vec{y}) = 4k + (-2)\\cdot 7 + 5\\cdot 2 = 4k - 4 = 0 \\implies k = 1$.',
        },
      ],
    },
    {
      id: 'q6-10',
      moduleId: 'mod6',
      type: 'choice',
      prompt: 'Без обчислень визначте, яка норма задає зображену одиничну «кулю» (пунктирну межу $\\|\\vec{x}\\| = 1$):',
      visual: {
        dimension: '2d',
        caption: 'Пунктирна межа показує множину векторів із нормою ‖x‖ = 1.',
        scene: { kind: '2d-euclidean-vectors', x: [1, 0.5], y: [-0.5, 1], normType: 'linf', showSum: false },
      },
      options: [
        { id: 'a', text: 'Максимум-норма $\\|\\vec{x}\\| = \\max(|x_1|, |x_2|)$' },
        { id: 'b', text: 'Евклідова норма $\\|\\vec{x}\\| = \\sqrt{x_1^2 + x_2^2}$' },
        { id: 'c', text: 'Скалярний добуток $(\\vec{x}, \\vec{y})$' },
        { id: 'd', text: 'Мішаний добуток векторів' },
      ],
      correctId: 'a',
      explanation: 'Для евклідової норми одинична куля — коло $x_1^2+x_2^2=1$, а для максимум-норми $\\max(|x_1|, |x_2|) = 1$ — квадрат зі стороною $2$ (аналог $\\max_{t\\in[a,b]}|x(t)|$ із Прикладу 18).',
      theoryModuleId: 'mod6',
      theoryAnchorId: 'm6-euclidean-normed',
      theoryLinkLabel: 'Нормовані простори (Приклад 18)',
      variants: [
        {
          variantId: 'q6-10-v1',
          prompt: 'Без обчислень визначте, яка норма задає зображену одиничну «кулю» (пунктирне коло $\\|\\vec{x}\\| = 1$):',
          visual: {
            dimension: '2d',
            caption: 'Пунктирна межа показує множину векторів із нормою ‖x‖ = 1.',
            scene: { kind: '2d-euclidean-vectors', x: [0.8, 0.6], y: [-0.6, 0.8], normType: 'l2', showSum: false },
          },
          options: [
            { id: 'a', text: 'Максимум-норма $\\|\\vec{x}\\| = \\max(|x_1|, |x_2|)$' },
            { id: 'b', text: 'Евклідова норма $\\|\\vec{x}\\| = \\sqrt{x_1^2 + x_2^2}$' },
            { id: 'c', text: 'Визначник матриці переходу $\\det H$' },
            { id: 'd', text: 'Лінійна оболонка $L(\\vec{x}, \\vec{y})$' },
          ],
          correctId: 'b',
          explanation: 'Одиничне коло $x_1^2 + x_2^2 = 1$ є геометричним місцем векторів одиничної довжини саме для евклідової норми $\\|\\vec{x}\\| = \\sqrt{x_1^2 + x_2^2}$.',
        },
        {
          variantId: 'q6-10-v2',
          prompt: 'Без обчислень визначте, яка норма задає зображену пунктирну межу одиничної «кулі» $\\|\\vec{x}\\| = 1$:',
          visual: {
            dimension: '2d',
            caption: 'Пунктирна межа показує множину векторів із нормою ‖x‖ = 1.',
            scene: { kind: '2d-euclidean-vectors', x: [1, -1], y: [0.5, 1], normType: 'linf', showSum: false },
          },
          options: [
            { id: 'a', text: 'Евклідова норма $\\|\\vec{x}\\| = \\sqrt{x_1^2 + x_2^2}$' },
            { id: 'b', text: 'Скалярний добуток $(\\vec{x}, \\vec{y})$' },
            { id: 'c', text: 'Максимум-норма $\\|\\vec{x}\\| = \\max(|x_1|, |x_2|)$' },
            { id: 'd', text: 'Матриця повороту $H(\\varphi)$' },
          ],
          correctId: 'c',
          explanation: 'Одинична куля у вигляді квадрата $|x_1| \\le 1,\\; |x_2| \\le 1$ (з вершиною у $(1; -1)$ на межі!) відповідає максимум-нормі $\\max(|x_1|, |x_2|)$.',
        },
      ],
    },
    {
      id: 'q6-11',
      moduleId: 'mod6',
      type: 'choice',
      prompt:
        'Без обчислень, лише за напрямами нових зелених базисних ортів $\\vec{\\imath}\'$ і $\\vec{\\jmath}\'$ на графіку, визначте матрицю переходу (повороту) $H$:',
      visual: {
        dimension: '2d',
        caption: 'Визначте координати нових ортів i′ та j′ у старій системі й запишіть їх у стовпці матриці H.',
        scene: { kind: '2d-coord-transform', phiDeg: 90, shiftA: 0, shiftB: 0, pointPrime: [2, 0], showTriangle: false },
      },
      options: [
        { id: 'a', text: '$H = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$' },
        { id: 'b', text: '$H = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$' },
        { id: 'c', text: '$H = \\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix}$' },
        { id: 'd', text: '$H = \\begin{pmatrix} -1 & 0 \\\\ 0 & -1 \\end{pmatrix}$' },
      ],
      correctId: 'b',
      explanation:
        'На графіку $\\vec{\\imath}\'$ напрямлений вгору $(0; 1)$ (1-й стовпець $H$), а $\\vec{\\jmath}\'$ — ліворуч $(-1; 0)$ (2-й стовпець $H$). Це поворот на $+90^\\circ$: $H = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$.',
      theoryModuleId: 'mod6',
      theoryAnchorId: 'm6-transition-rotation',
      theoryLinkLabel: 'Матриця повороту H(φ)',
      variants: [
        {
          variantId: 'q6-11-v1',
          prompt:
            'Без обчислень, лише за напрямами нових зелених базисних ортів $\\vec{\\imath}\'$ і $\\vec{\\jmath}\'$ на графіку, визначте матрицю переходу (повороту) $H$:',
          visual: {
            dimension: '2d',
            caption: 'Визначте координати нових ортів i′ та j′ у старій системі й запишіть їх у стовпці матриці H.',
            scene: { kind: '2d-coord-transform', phiDeg: 180, shiftA: 0, shiftB: 0, pointPrime: [2, 0], showTriangle: false },
          },
          options: [
            { id: 'a', text: '$H = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$' },
            { id: 'b', text: '$H = \\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$' },
            { id: 'c', text: '$H = \\begin{pmatrix} -1 & 0 \\\\ 0 & -1 \\end{pmatrix}$' },
            { id: 'd', text: '$H = \\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix}$' },
          ],
          correctId: 'c',
          explanation:
            'Нові орти протилежні до старих: $\\vec{\\imath}\' = (-1; 0)$ і $\\vec{\\jmath}\' = (0; -1)$ (поворот на $180^\\circ$), отже $H = \\begin{pmatrix} -1 & 0 \\\\ 0 & -1 \\end{pmatrix}$.',
        },
        {
          variantId: 'q6-11-v2',
          prompt:
            'Без обчислень, лише за напрямами нових зелених базисних ортів $\\vec{\\imath}\'$ і $\\vec{\\jmath}\'$ на графіку, визначте матрицю переходу (повороту) $H$:',
          visual: {
            dimension: '2d',
            caption: 'Визначте координати нових ортів i′ та j′ у старій системі й запишіть їх у стовпці матриці H.',
            scene: { kind: '2d-coord-transform', phiDeg: -90, shiftA: 0, shiftB: 0, pointPrime: [2, 0], showTriangle: false },
          },
          options: [
            { id: 'a', text: '$H = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$' },
            { id: 'b', text: '$H = \\begin{pmatrix} -1 & 0 \\\\ 0 & -1 \\end{pmatrix}$' },
            { id: 'c', text: '$H = \\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$' },
            { id: 'd', text: '$H = \\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix}$' },
          ],
          correctId: 'd',
          explanation:
            'На графіку $\\vec{\\imath}\'$ дивиться вниз $(0; -1)$ (1-й стовпець $H$), а $\\vec{\\jmath}\'$ — праворуч $(1; 0)$ (2-й стовпець $H$). Це поворот на $-90^\\circ$: $H = \\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix}$.',
        },
      ],
    },
    {
      id: 'q6-12',
      moduleId: 'mod6',
      type: 'numeric',
      prompt:
        'При якому значенні $k$ три вектори $\\vec{e}_1 = (1; 2; 0)$, $\\vec{e}_2 = (0; 1; 1)$, $\\vec{e}_3 = (2; k; 1)$ **НЕ утворюють** базу простору $\\mathbb{R}^3$ (компланарні, $\\det = 0$; зв’язок із §3.0)?',
      inputLabel: '$k =$',
      expected: 5,
      placeholder: 'Число',
      explanation:
        'Обчислюємо визначник $3\\times 3$: $\\begin{vmatrix} 1 & 2 & 0 \\\\ 0 & 1 & 1 \\\\ 2 & k & 1 \\end{vmatrix} = 1(1 - k) - 2(0 - 2) = 5 - k = 0 \\implies k = 5$ (тоді $\\vec{e}_3 = 2\\vec{e}_1 + \\vec{e}_2$).',
      theoryModuleId: 'mod0',
      theoryAnchorId: 'm0-coplanar',
      theoryLinkLabel: 'Компланарність (§3.0) та критерій бази в ℝ³ (Лекція 10)',
      variants: [
        {
          variantId: 'q6-12-v1',
          prompt:
            'При якому значенні $k$ три вектори $\\vec{e}_1 = (1; 0; 2)$, $\\vec{e}_2 = (2; 1; 0)$, $\\vec{e}_3 = (k; 1; 4)$ **НЕ утворюють** базу простору $\\mathbb{R}^3$ ($\\det = 0$)?',
          expected: 4,
          placeholder: 'Число',
          explanation:
            '$\\begin{vmatrix} 1 & 0 & 2 \\\\ 2 & 1 & 0 \\\\ k & 1 & 4 \\end{vmatrix} = 1(4 - 0) + 2(2 - k) = 8 - 2k = 0 \\implies k = 4$ (тоді $\\vec{e}_3 = 2\\vec{e}_1 + \\vec{e}_2$).',
        },
        {
          variantId: 'q6-12-v2',
          prompt:
            'При якому значенні $k$ три вектори $\\vec{e}_1 = (2; 1; 0)$, $\\vec{e}_2 = (0; 1; 2)$, $\\vec{e}_3 = (4; k; 2)$ **НЕ утворюють** базу простору $\\mathbb{R}^3$ ($\\det = 0$)?',
          expected: 3,
          placeholder: 'Число',
          explanation:
            '$\\begin{vmatrix} 2 & 1 & 0 \\\\ 0 & 1 & 2 \\\\ 4 & k & 2 \\end{vmatrix} = 2(2 - 2k) - 1(0 - 8) = 12 - 4k = 0 \\implies k = 3$ (тоді $\\vec{e}_3 = 2\\vec{e}_1 + \\vec{e}_2$).',
        },
      ],
    },
    {
      id: 'q6-13',
      moduleId: 'mod6',
      type: 'numeric',
      prompt:
        'Систему координат $Oxy$ перенесено в $O\'(1; 1)$ і повернуто на $\\varphi = 90^\\circ$ проти годинникової стрілки. Точка $M$ має нові координати $(x\'; y\') = (3; 4)$. Знайдіть відстань $\\|\\overrightarrow{OM}\\|$ від старого початку координат $O(0; 0)$ до $M$ (зв’язок із §3.1).',
      inputLabel: '$\\|\\overrightarrow{OM}\\| =$',
      expected: 5,
      placeholder: 'Число',
      checkpoint: {
        label: 'Старі координати точки $M(x; y)$ у системі $Oxy$ після повороту й переносу',
        placeholder: 'Напр. (-3; 4)',
        expected: ['(-3; 4)', '-3; 4'],
        methodErrorHint:
          'За об’єднаною формулою (3)+(4) при $\\varphi = 90^\\circ$: $x = -y\' + a = -4 + 1 = -3$, $y = x\' + b = 3 + 1 = 4$.',
      },
      explanation:
        'При $\\varphi = 90^\\circ$ ($\\cos = 0, \\sin = 1$): $x = -4 + 1 = -3$, $y = 3 + 1 = 4$. Отже, евклідова норма $\\|\\overrightarrow{OM}\\| = \\sqrt{(-3)^2 + 4^2} = \\sqrt{25} = 5$.',
      theoryModuleId: 'mod6',
      theoryAnchorId: 'm6-transition-rotation',
      theoryLinkLabel: 'Поворот, перенос та евклідова норма',
      variants: [
        {
          variantId: 'q6-13-v1',
          prompt:
            'Систему координат $Oxy$ перенесено в $O\'(2; 2)$ і повернуто на $\\varphi = 90^\\circ$ проти годинникової стрілки. Точка $M$ має нові координати $(x\'; y\') = (6; -4)$. Знайдіть відстань $\\|\\overrightarrow{OM}\\|$ від старого початку координат $O(0; 0)$ до $M$.',
          expected: 10,
          placeholder: 'Число',
          checkpoint: {
            label: 'Старі координати точки $M(x; y)$ у системі $Oxy$ після повороту й переносу',
            placeholder: 'Напр. (6; 8)',
            expected: ['(6; 8)', '6; 8'],
            methodErrorHint:
              'При $\\varphi = 90^\\circ$: $x = -y\' + a = -(-4) + 2 = 6$, $y = x\' + b = 6 + 2 = 8$.',
          },
          explanation:
            'Обчислюємо старі координати: $x = -(-4) + 2 = 6$, $y = 6 + 2 = 8$. Тоді $\\|\\overrightarrow{OM}\\| = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10$.',
        },
        {
          variantId: 'q6-13-v2',
          prompt:
            'Систему координат $Oxy$ перенесено в $O\'(-1; 3)$ і повернуто на $\\varphi = 90^\\circ$ проти годинникової стрілки. Точка $M$ має нові координати $(x\'; y\') = (9; 4)$. Знайдіть відстань $\\|\\overrightarrow{OM}\\|$ від старого початку координат $O(0; 0)$ до $M$.',
          expected: 13,
          placeholder: 'Число',
          checkpoint: {
            label: 'Старі координати точки $M(x; y)$ у системі $Oxy$ після повороту й переносу',
            placeholder: 'Напр. (-5; 12)',
            expected: ['(-5; 12)', '-5; 12'],
            methodErrorHint:
              'При $\\varphi = 90^\\circ$: $x = -y\' + a = -4 + (-1) = -5$, $y = x\' + b = 9 + 3 = 12$.',
          },
          explanation:
            'Старі координати: $x = -4 - 1 = -5$, $y = 9 + 3 = 12$. Евклідова норма: $\\|\\overrightarrow{OM}\\| = \\sqrt{(-5)^2 + 12^2} = \\sqrt{169} = 13$.',
        },
      ],
    },
  ],
};
