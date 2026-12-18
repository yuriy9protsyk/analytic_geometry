import type { CourseModule } from '../types/course';

export const module13: CourseModule = {
  id: 'mod13',
  code: 'Лекція 3',
  shortTitle: 'Системи рівнянь (СЛАР)',
  title: 'Лекція 3. Системи лінійних алгебричних рівнянь',
  subtitle:
    'Матричний запис СЛАР, сумісність і визначеність, метод оберненої матриці, правило Крамера, теорема Кронекера–Капеллі та метод Гауса',
  intro:
    'Матеріал за конспектом **Лекції 3** (лектор — проф. Ільків В. С., доктор фіз.-мат. наук): означення і класифікація систем лінійних алгебричних рівнянь (СЛАР), метод оберненої матриці й правило Крамера, критерій сумісності Кронекера–Капеллі та універсальний метод Гауса для визначених, невизначених і несумісних систем.',
  prerequisites: ['mod11', 'mod12'],
  entryCheck: [
    {
      id: 'ec-m13-1',
      prompt: 'Коли квадратна матриця $A$ порядку $n$ має обернену матрицю $A^{-1}$ (Теорема 3 Лекції 2)?',
      options: [
        { id: 'a', text: 'Тоді і тільки тоді, коли $\\det A = |A| \\ne 0$' },
        { id: 'b', text: 'Тоді і тільки тоді, коли $\\det A = 0$' },
        { id: 'c', text: 'Для будь-якої прямокутної матриці $m \\times n$' },
        { id: 'd', text: 'Лише якщо всі елементи матриці додатні' },
      ],
      correctId: 'a',
      explanation:
        'Саме умова $|A| \\ne 0$ гарантує існування $A^{-1}$ і можливість застосувати як матричний метод $\\mathbf{x} = A^{-1}\\mathbf{b}$, так і правило Крамера.',
      recommendedModuleId: 'mod12',
    },
    {
      id: 'ec-m13-2',
      prompt: 'Як знайти ранг матриці після зведення її до східчастого вигляду (Лекція 2)?',
      options: [
        { id: 'a', text: 'Порахувати загальну кількість стовпців матриці' },
        { id: 'b', text: 'Порахувати кількість її ненульових рядків' },
        { id: 'c', text: 'Порахувати кількість нулів у першому рядку' },
        { id: 'd', text: 'Перемножити елементи головної діагоналі' },
      ],
      correctId: 'b',
      explanation:
        'У східчастій формі ранг дорівнює кількості ненульових рядків. На цьому факті базуються перевірка критерію Кронекера–Капеллі та метод Гауса.',
      recommendedModuleId: 'mod12',
    },
  ],
  theoryBlocks: [
    {
      id: 'm13-slar-basics',
      number: '3.1',
      title: 'Означення СЛАР, матричний запис, сумісність і визначеність (Означення 1–10)',
      paragraphs: [
        '**Означення 1–4.** Система $m$ лінійних алгебричних рівнянь з $n$ невідомими записується у вигляді (1) або скорочено в матричному вигляді (2): $A\\mathbf{x} = \\mathbf{b}$, де $A$ — **основна матриця** розміру $m \\times n$, $\\mathbf{x}$ — стовпець невідомих, $\\mathbf{b}$ — стовпець вільних членів. Система називається **однорідною**, якщо $\\mathbf{b} = \\operatorname{col}(0, \\ldots, 0)$, **неоднорідною** — якщо хоча б одне $b_i \\ne 0$, і **квадратною**, якщо $m = n$.',
        '**Означення 5–10.** **Розв’язком** називається набір чисел $(C_1, \\ldots, C_n)$, що перетворює всі рівняння в тотожності. Система **сумісна**, якщо має хоча б один розв’язок (**визначена** — єдиний; **невизначена** — принаймні два різні розв’язки), і **несумісна**, якщо розв’язків немає. Два розв’язки рівні, коли збігаються всі відповідні компоненти, і різні — якщо відрізняється хоча б одна.',
        '**Приклади зі слайда 3.** Система $\\begin{cases} x_1 + x_2 = 1, \\\\ 2x_1 + 2x_2 = 2 \\end{cases}$ сумісна (і невизначена), а система $\\begin{cases} x_1 + x_2 = 1, \\\\ x_1 + x_2 = 2 \\end{cases}$ несумісна.',
      ],
      formulas: [
        {
          id: 'm13-f-system',
          label: 'Загальний (1) і матричний (2) запис СЛАР',
          latex:
            '\\begin{cases} a_{11}x_1 + \\cdots + a_{1n}x_n = b_1, \\\\ \\vdots \\\\ a_{m1}x_1 + \\cdots + a_{mn}x_n = b_m \\end{cases} \\iff A\\mathbf{x} = \\mathbf{b}, \\qquad A \\in \\mathbb{R}^{m\\times n},\\; \\mathbf{x} \\in \\mathbb{R}^n,\\; \\mathbf{b} \\in \\mathbb{R}^m.',
          note: 'Три головні питання при дослідженні СЛАР: 1) сумісність; 2) визначеність; 3) знаходження всіх розв’язків.',
        },
      ],
      properties: [
        {
          id: 'm13-p-homog',
          marker: 'Властивість:',
          text: '**Однорідна** СЛАР $A\\mathbf{x} = \\mathbf{0}$ **завжди сумісна**, адже має нульовий (тривіальний) розв’язок $\\mathbf{x} = \\mathbf{0}$.',
        },
        {
          id: 'm13-p-2lines-trap',
          marker: 'Пастка:',
          text: 'Наявність двох **однакових** за змістом рівнянь ($x_1 + x_2 = 1$ і $2x_1 + 2x_2 = 2$) не робить систему несумісною — навпаки, з’являється безліч розв’язків. Несумісність виникає лише при суперечності типу $x_1 + x_2 = 1$ і $x_1 + x_2 = 2$.',
          highlight: true,
        },
      ],
      proof: {
        title: 'Чому невизначена СЛАР завжди має нескінченно багато розв’язків',
        paragraphs: [
          'Припустимо, що система $A\\mathbf{x} = \\mathbf{b}$ має принаймні два різні розв’язки $\\mathbf{x}^{(1)} \\ne \\mathbf{x}^{(2)}$, тобто $A\\mathbf{x}^{(1)} = \\mathbf{b}$ і $A\\mathbf{x}^{(2)} = \\mathbf{b}$.',
          'Тоді для будь-якого дійсного числа $t \\in \\mathbb{R}$ комбінація $\\mathbf{x}(t) = \\mathbf{x}^{(1)} + t(\\mathbf{x}^{(2)} - \\mathbf{x}^{(1)})$ також є розв’язком системи, а при різних $t$ ці вектори попарно різні (оскільки $\\mathbf{x}^{(2)} - \\mathbf{x}^{(1)} \\ne \\mathbf{0}$).',
        ],
        formulas: [
          {
            id: 'm13-pf-inf',
            label: 'Перевірка лінійної комбінації розв’язків',
            latex:
              'A\\mathbf{x}(t) = A\\mathbf{x}^{(1)} + t\\bigl(A\\mathbf{x}^{(2)} - A\\mathbf{x}^{(1)}\\bigr) = \\mathbf{b} + t(\\mathbf{b} - \\mathbf{b}) = \\mathbf{b}, \\qquad \\forall t \\in \\mathbb{R}.',
          },
        ],
      },
    },
    {
      id: 'm13-cramer-inverse',
      number: '3.2',
      title: 'Метод оберненої матриці та правило Крамера (Теорема 1, Приклади 1–2)',
      paragraphs: [
        '**Метод оберненої матриці (формули (3)–(4)).** Для квадратної ($m = n$) СЛАР $A\\mathbf{x} = \\mathbf{b}$ із $\\det A \\ne 0$ існує $A^{-1}$. Домноживши систему зліва на $A^{-1}$, отримуємо єдиний розв’язок $\\mathbf{x} = A^{-1}\\mathbf{b}$ (для $n = 2$ це явно розписано у **Прикладі 1**).',
        '**Теорема 1 (правило Крамера, формула (5)).** Якщо визначник квадратної системи $\\Delta = \\det A \\ne 0$, то система має єдиний розв’язок $x_j = \\frac{\\Delta_j}{\\Delta}$ ($j = 1, \\ldots, n$), де $\\Delta_j$ отримується з $A$ заміною **$j$-го стовпця** на стовпець вільних членів $\\mathbf{b}$. Зокрема, однорідна СЛАР при $\\Delta \\ne 0$ має лише тривіальний розв’язок $\\mathbf{x} = \\mathbf{0}$.',
        '**Приклад 2 лекції.** Для системи $\\begin{cases} x_1 + 2x_2 - x_3 = 2, \\\\ 2x_1 - 3x_2 + x_3 = 0, \\\\ -x_1 + x_2 - x_3 = -1 \\end{cases}$ точне обчислення дає $\\Delta = \\Delta_1 = \\Delta_2 = \\Delta_3 = 5$, звідки $x_1 = x_2 = x_3 = \\frac{5}{5} = 1$.',
      ],
      formulas: [
        {
          id: 'm13-f-cramer',
          label: 'Формули оберненої матриці (4) та Крамера (5)',
          latex:
            '\\mathbf{x} = A^{-1}\\mathbf{b}; \\qquad x_1 = \\frac{\\Delta_1}{\\Delta},\\; x_2 = \\frac{\\Delta_2}{\\Delta},\\; \\ldots,\\; x_n = \\frac{\\Delta_n}{\\Delta} \\quad (\\Delta = \\det A \\ne 0).',
        },
        {
          id: 'm13-f-ex1',
          label: 'Явна формула Прикладу 1 для n = 2',
          latex:
            '\\mathbf{x} = \\frac{1}{a_{11}a_{22} - a_{12}a_{21}} \\begin{pmatrix} a_{22}b_1 - a_{12}b_2 \\\\ a_{11}b_2 - a_{21}b_1 \\end{pmatrix}.',
        },
      ],
      properties: [
        {
          id: 'm13-p-cramer-trap',
          marker: 'Пастка:',
          text: 'Правило Крамера не працює, якщо $m \\ne n$ або $\\Delta = 0$! У **Прикладі 2** на слайді 7 лекції в усіх чотирьох визначниках пропущено знак $(-1)^{2+3} = -1$ (вийшло $-5$ замість $+5$), хоча відношення $\\frac{-5}{-5} = \\frac{5}{5} = 1$ випадково збіглося. Завжди пильно перевіряйте знаки мінорів!',
          highlight: true,
        },
        {
          id: 'm13-p-cramer-col',
          marker: 'Правило:',
          text: 'Для $\\Delta_j$ замінюємо стовпець $\\mathbf{b}$ саме на **$j$-й стовпець**, а не на $j$-й рядок.',
        },
      ],
      proof: {
        title: 'Доведення Теореми 1 (Крамера) через A⁻¹b (слайд 6)',
        paragraphs: [
          'Оскільки $\\Delta = \\det A \\ne 0$, матриця $A$ має єдину обернену $A^{-1} = \\frac{1}{\\Delta}(A_{ij})^T$, і єдиний розв’язок системи задається формулою $\\mathbf{x} = A^{-1}\\mathbf{b}$.',
          'Розписуючи $j$-ту координату добутку $(A_{ij})^T \\mathbf{b}$, отримуємо $\\sum_{i=1}^n b_i A_{ij}$, що є рівно розкладом визначника $\\Delta_j$ за його $j$-м стовпцем $(b_1, \\ldots, b_n)^T$:',
        ],
        formulas: [
          {
            id: 'm13-pf-cramer',
            label: 'Отримання формул Крамера з x = A⁻¹b',
            latex:
              '\\mathbf{x} = \\frac{1}{\\Delta} \\begin{pmatrix} A_{11} & \\cdots & A_{n1} \\\\ \\vdots & \\ddots & \\vdots \\\\ A_{1n} & \\cdots & A_{nn} \\end{pmatrix} \\begin{pmatrix} b_1 \\\\ \\vdots \\\\ b_n \\end{pmatrix} = \\frac{1}{\\Delta} \\begin{pmatrix} \\Delta_1 \\\\ \\vdots \\\\ \\Delta_n \\end{pmatrix} \\implies x_j = \\frac{\\Delta_j}{\\Delta}.',
          },
        ],
      },
      interactiveLabId: 'm13-cramer-2d-lab',
      mission: {
        id: 'mis-m13-inconsistent',
        title: 'Місія: зроби систему 2 × 2 несумісною',
        description:
          'Підберіть параметри k і b₂ так, щоб Δ = 0, а прямі на площині стали паралельними (система несумісна, розв’язків немає).',
        conditions: {
          status: { modeEquals: 'inconsistent' },
        },
        successMessage:
          'Правильно! При k = 2 і b₂ ≠ 4 маємо Δ = 0, прямі паралельні, тож система несумісна.',
      },
    },
    {
      id: 'm13-kronecker-capelli',
      number: '3.3',
      title: 'Розширена матриця і теорема Кронекера–Капеллі (Означення 11, Теорема 2)',
      paragraphs: [
        '**Означення 11.** Дописуванням стовпця вільних членів $\\mathbf{b}$ справа до основної матриці $A$ отримуємо **розширену матрицю системи** $A|\\mathbf{b}$ розміру $m \\times (n + 1)$.',
        '**Теорема 2 (Кронекера–Капеллі).** Довільна СЛАР $A\\mathbf{x} = \\mathbf{b}$ сумісна тоді і тільки тоді, коли **ранг основної матриці дорівнює рангу розширеної матриці**: $\\operatorname{rank} A = \\operatorname{rank} A|\\mathbf{b}$.',
        '**Зауваження 1 і 3 висновки.** Додавання одного стовпця $\\mathbf{b}$ або не змінює ранг, або збільшує його рівно на $1$: $\\operatorname{rank} A|\\mathbf{b} \\in \\{\\operatorname{rank} A,\\; 1 + \\operatorname{rank} A\\}$. Звідси: **1)** якщо $\\operatorname{rank} A \\ne \\operatorname{rank} A|\\mathbf{b}$ — система **несумісна**; **2)** якщо $\\operatorname{rank} A = \\operatorname{rank} A|\\mathbf{b} = n$ — **сумісна й визначена** (єдиний розв’язок); **3)** якщо $\\operatorname{rank} A = \\operatorname{rank} A|\\mathbf{b} < n$ — **сумісна й невизначена** (безліч розв’язків).',
      ],
      formulas: [
        {
          id: 'm13-f-kc',
          label: 'Критерій Кронекера–Капеллі та розширена матриця',
          latex:
            'A|\\mathbf{b} = \\left(\\begin{array}{ccc|c} a_{11} & \\cdots & a_{1n} & b_1 \\\\ \\vdots & \\ddots & \\vdots & \\vdots \\\\ a_{m1} & \\cdots & a_{mn} & b_m \\end{array}\\right); \\qquad \\operatorname{rank} A = \\operatorname{rank} A|\\mathbf{b}.',
        },
      ],
      properties: [
        {
          id: 'm13-p-kc-trap',
          marker: 'Пастка:',
          text: 'Не плутайте $n$ (кількість **невідомих**, тобто стовпців $A$) із $m$ (кількістю **рівнянь**, тобто рядків)! Єдиний розв’язок вимагає $\\operatorname{rank} A = \\operatorname{rank} A|\\mathbf{b} = \\mathbf{n}$.',
          highlight: true,
        },
        {
          id: 'm13-p-kc-homog',
          marker: 'Наслідок:',
          text: 'Для однорідної СЛАР $A\\mathbf{x} = \\mathbf{0}$ завжди $\\operatorname{rank} A = \\operatorname{rank} A|\\mathbf{0}$, і вона має нетривіальні розв’язки тоді і тільки тоді, коли $\\operatorname{rank} A < n$.',
        },
      ],
      proof: {
        title: 'Стовпцеве доведення теореми Кронекера–Капеллі та Зауваження 1',
        paragraphs: [
          'Позначимо стовпці матриці $A$ через $\\mathbf{a}_1, \\ldots, \\mathbf{a}_n$. Матричне рівняння $A\\mathbf{x} = \\mathbf{b}$ рівносильне векторному запису $x_1\\mathbf{a}_1 + \\cdots + x_n\\mathbf{a}_n = \\mathbf{b}$, тобто система сумісна тоді й лише тоді, коли стовпець $\\mathbf{b}$ є лінійною комбінацією стовпців $A$.',
          'За Теоремою про базовий мінор (Лекція 2) дописування лінійної комбінації не збільшує максимальну кількість лінійно незалежних стовпців, отже $r_{\\text{ст}}(A|\\mathbf{b}) = r_{\\text{ст}}(A)$. Якщо ж $\\mathbf{b}$ не є комбінацією стовпців $A$, то додавання одного незалежного стовпця збільшує ранг рівно на $1$.',
        ],
        formulas: [
          {
            id: 'm13-pf-kc',
            label: 'Рівносильність сумісності та рівності рангів',
            latex:
              'A\\mathbf{x} = \\mathbf{b} \\iff \\sum_{j=1}^{n} x_j \\mathbf{a}_j = \\mathbf{b} \\iff \\operatorname{rank}(A|\\mathbf{b}) = \\operatorname{rank} A.',
          },
        ],
      },
    },
    {
      id: 'm13-gauss-method',
      number: '3.4',
      title: 'Метод Гауса: прямий і зворотний хід (Теорема 3, Приклад 3)',
      paragraphs: [
        '**Теорема 3.** Множина розв’язків СЛАР **не змінюється** внаслідок елементарних перетворень рядків розширеної матриці $A|\\mathbf{b}$. Це дозволяє послідовно вилучати невідомі (**прямий хід** — зведення до східчастого вигляду) та знаходити їх знизу вгору (**зворотний хід**).',
        '**Приклад 3 лекції ($4 \\times 4$).** Зведення розширеної матриці приводить до трикутної системи з $4$ ненульовими рядками: $\\operatorname{rank} A = \\operatorname{rank} A|\\mathbf{b} = n = 4$. Зворотний хід дає $x_4 = 4$, $x_3 = (-2x_4 + 17)/3 = 3$, $x_2 = 3 + x_3 - x_4 = 2$, $x_1 = 30 - 2x_2 - 3x_3 - 4x_4 = 1$, тобто $\\mathbf{x} = (1, 2, 3, 4)^T$.',
      ],
      formulas: [
        {
          id: 'm13-f-ex3',
          label: 'Східчаста матриця та зворотний хід Прикладу 3',
          latex:
            'A|\\mathbf{b} \\sim \\left(\\begin{array}{cccc|c} 1 & 2 & 3 & 4 & 30 \\\\ 0 & 1 & -1 & 1 & 3 \\\\ 0 & 0 & -3 & -2 & -17 \\\\ 0 & 0 & 0 & 4 & 16 \\end{array}\\right) \\implies \\mathbf{x} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\\\ 4 \\end{pmatrix}.',
        },
      ],
      properties: [
        {
          id: 'm13-p-gauss-trap',
          marker: 'Пастка:',
          text: 'У **Прикладі 3** на слайді 10 лекції трапляється описка $x_2 = 3 + 2x_3 - x_4$, хоча з другого рівняння $x_2 - x_3 + x_4 = 3$ правильно виражати $x_2 = 3 + x_3 - x_4 = 3 + 3 - 4 = 2$. Обов’язково перевіряйте знайдений розв’язок підстановкою у вихідні рівняння!',
          highlight: true,
        },
        {
          id: 'm13-p-gauss-check',
          marker: 'Перевірка:',
          text: 'Елементарне перетворення застосовуйте до **всього** рядка $A|\\mathbf{b}$ — включно зі стовпцем вільних членів справа від риски.',
        },
      ],
      proof: {
        title: 'Чому елементарні перетворення рядків зберігають множину розв’язків',
        paragraphs: [
          'Перестановка двох рівнянь очевидно не змінює систему. Якщо $\\mathbf{x}$ задовольняє $i$-те і $j$-те рівняння ($\\mathbf{r}_i\\mathbf{x} = b_i$, $\\mathbf{r}_j\\mathbf{x} = b_j$), то він задовольняє і їхню лінійну комбінацію $(\\lambda\\mathbf{r}_i + \\mu\\mathbf{r}_j)\\mathbf{x} = \\lambda b_i + \\mu b_j$.',
          'Оскільки при $\\lambda \\ne 0$ перетворення оборотне ($\\mathbf{r}_i = \\frac{1}{\\lambda}\\mathbf{r}_i\' - \\frac{\\mu}{\\lambda}\\mathbf{r}_j$), будь-який розв’язок нової системи автоматично задовольняє й вихідну систему.',
        ],
        formulas: [
          {
            id: 'm13-pf-th3',
            label: 'Еквівалентність перетвореної системи',
            latex:
              '\\begin{cases} \\mathbf{r}_i \\mathbf{x} = b_i, \\\\ \\mathbf{r}_j \\mathbf{x} = b_j \\end{cases} \\iff \\begin{cases} (\\lambda\\mathbf{r}_i + \\mu\\mathbf{r}_j)\\mathbf{x} = \\lambda b_i + \\mu b_j, \\\\ \\mathbf{r}_j \\mathbf{x} = b_j \\end{cases} \\quad (\\lambda \\ne 0).',
          },
        ],
      },
      interactiveLabId: 'm13-gauss-kc-lab',
      mission: {
        id: 'mis-m13-infinite',
        title: 'Місія: знайди режим безлічі розв’язків',
        description:
          'Підберіть параметри a і c так, щоб rank A = rank A|b = 2 < 3, та перейдіть у режим «Східчастий вигляд», щоб побачити загальний розв’язок із параметром t.',
        conditions: {
          rankA: { equals: 2 },
          rankAug: { equals: 2 },
          mode: { modeEquals: 'echelon' },
        },
        successMessage:
          'Чудово! При a = 0 і c = 3 третій рядок повністю обнуляється, тому rank A = rank A|b = 2 < 3 і система має безліч розв’язків.',
      },
    },
    {
      id: 'm13-gauss-cases',
      number: '3.5',
      title: 'Невизначені та несумісні СЛАР у методі Гауса (Приклади 4–5)',
      paragraphs: [
        '**Невизначена СЛАР (Приклад 4 лекції).** Коли $\\operatorname{rank} A = \\operatorname{rank} A|\\mathbf{b} = r < n$, обираємо **$r$ базисних невідомих** (у стовпцях опорних елементів) та **$n - r$ вільних невідомих**, які переносяться в праву частину як довільні параметри. У Прикладі 4 ($r = 2 < n = 4$) базисними є $x_1, x_2$, а вільними — $x_3, x_4$.',
        '**Несумісна СЛАР (Приклад 5 лекції).** Якщо під час прямого ходу з’являється рядок виду $(0, 0, \\ldots, 0 \\mid d)$ із $d \\ne 0$, це означає суперечність $0 = d$, отже $\\operatorname{rank} A < \\operatorname{rank} A|\\mathbf{b}$ і розв’язків немає. У Прикладі 5 після коректного обнулення отримуємо рядок $(0, 0, 0, 0, 0 \\mid -1)$ ($0 = -1$), $\\operatorname{rank} A = 2 \\ne \\operatorname{rank} A|\\mathbf{b} = 3$.',
      ],
      formulas: [
        {
          id: 'm13-f-ex4',
          label: 'Загальний розв’язок Прикладу 4 (x₃, x₄ — довільні)',
          latex:
            '\\mathbf{x} = \\begin{pmatrix} -\\frac{2}{11} + \\frac{1}{11}x_3 - \\frac{9}{11}x_4 \\\\ \\frac{10}{11} - \\frac{5}{11}x_3 + \\frac{1}{11}x_4 \\\\ x_3 \\\\ x_4 \\end{pmatrix}, \\qquad \\operatorname{rank} A = \\operatorname{rank} A|\\mathbf{b} = 2 < 4.',
        },
        {
          id: 'm13-f-ex5',
          label: 'Східчастий вигляд Прикладу 5 (усі рядки узгоджені за знаками)',
          latex:
            'A|\\mathbf{b} \\sim \\left(\\begin{array}{ccccc|c} 1 & 1 & 1 & 1 & 1 & 1 \\\\ 0 & -1 & -2 & -2 & -6 & -3 \\\\ 0 & 0 & 0 & 0 & 0 & -1 \\\\ 0 & 0 & 0 & 0 & 0 & -1 \\end{array}\\right) \\implies 0 = -1 \\; (\\varnothing).',
        },
      ],
      properties: [
        {
          id: 'm13-p-ex5-trap',
          marker: 'Пастка:',
          text: 'У **Прикладі 5** (слайд 12) при зміні знаків у 3-му рядку $(0, 1, 2, 2, 6 \\mid 2)$ забули змінити знак правої частини ($-2$ замість $2$), через що отримали $0 = 5$ замість $0 = -1$. Висновок не змінився (система несумісна), але правильне перетворення $R_3 \\leftarrow R_3 + R_2\'$ дає $(0, 0, 0, 0, 0 \\mid -1)$.',
          highlight: true,
        },
        {
          id: 'm13-p-free-count',
          marker: 'Орієнтир:',
          text: 'Кількість вільних параметрів у загальному розв’язку сумісної СЛАР завжди дорівнює $n - r$, де $n$ — кількість невідомих, а $r = \\operatorname{rank} A$.',
        },
      ],
      proof: {
        title: 'Чому n − r вільних змінних однозначно задають усі розв’язки',
        paragraphs: [
          'Після зведення до східчастого вигляду з $r$ ненульовими рядками виділяємо $r$ стовпців з опорними елементами (базисні невідомі). Перенісши решту $n - r$ вільних змінних праворуч, отримуємо для будь-якого фіксованого набору вільних параметрів квадратну трикутну систему $r \\times r$ із ненульовою головною діагоналлю.',
          'Її визначник не дорівнює нулю, отже базисні невідомі однозначно виражаються через вільні параметри. При $n = r$ вільних змінних немає ($0$), і розв’язок єдиний.',
        ],
        formulas: [
          {
            id: 'm13-pf-free',
            label: 'Розбиття невідомих на базисні та вільні',
            latex:
              'r = \\operatorname{rank} A = \\operatorname{rank}(A|\\mathbf{b}) \\le n \\implies \\text{базисних: } r, \\quad \\text{вільних: } n - r.',
          },
        ],
      },
    },
  ],
  cheatSheet: [
    {
      id: 'm13-cs1',
      given: 'Матричний запис СЛАР',
      formulaLatex: 'A\\mathbf{x} = \\mathbf{b}, \\quad \\mathbf{b} = \\mathbf{0} \\text{ (однорідна)}',
      tip: 'Однорідна СЛАР завжди сумісна (має розв’язок x = 0)',
      anchorId: 'm13-slar-basics',
    },
    {
      id: 'm13-cs2',
      given: 'Метод оберненої матриці (m = n, |A| ≠ 0)',
      formulaLatex: '\\mathbf{x} = A^{-1}\\mathbf{b}',
      tip: 'Працює лише для квадратної невиродженої матриці A',
      anchorId: 'm13-cramer-inverse',
    },
    {
      id: 'm13-cs3',
      given: 'Правило Крамера (m = n, Δ ≠ 0)',
      formulaLatex: 'x_j = \\frac{\\Delta_j}{\\Delta}, \\qquad j = 1, \\ldots, n',
      tip: 'У Δⱼ замінюйте j-й СТОВПЕЦЬ на b, а не рядок',
      anchorId: 'm13-cramer-inverse',
    },
    {
      id: 'm13-cs4',
      given: 'Теорема Кронекера–Капеллі',
      formulaLatex: '\\text{сумісна} \\iff \\operatorname{rank} A = \\operatorname{rank}(A|\\mathbf{b})',
      tip: 'r = n → єдиний; r < n → безліч (n − r вільних); r_A ≠ r_Ab → ∅',
      anchorId: 'm13-kronecker-capelli',
    },
    {
      id: 'm13-cs5',
      given: 'Метод Гауса (прямий + зворотний хід)',
      formulaLatex: 'A|\\mathbf{b} \\sim \\text{східчаста форма}',
      tip: 'Перетворюйте весь рядок, включно зі стовпцем b',
      anchorId: 'm13-gauss-method',
    },
    {
      id: 'm13-cs6',
      given: 'Ознака несумісності у східчастій формі',
      formulaLatex: '(0, 0, \\ldots, 0 \\mid d), \\quad d \\ne 0 \\implies 0 = d \\;(\\varnothing)',
      tip: 'Тоді rank A|b = rank A + 1, розв’язків немає',
      anchorId: 'm13-gauss-cases',
    },
  ],
  examples: [
    {
      id: 'ex-13-1-basic',
      subtopicId: '3.1',
      subtopicTitle: 'Метод оберненої матриці та правило Крамера',
      level: 'basic',
      title: 'СЛАР 2×2 за правилом Крамера та матричним методом',
      statement:
        'Розв’яжіть систему $\\begin{cases} 3x_1 + 2x_2 = 7, \\\\ x_1 + x_2 = 3 \\end{cases}$ за допомогою формул Крамера (Приклад 1 лекції).',
      givens: [
        { id: 'g1', symbolLatex: 'A', valueLatex: '\\begin{pmatrix} 3 & 2 \\\\ 1 & 1 \\end{pmatrix}', color: 'blue' },
        { id: 'g2', symbolLatex: '\\mathbf{b}', valueLatex: '\\begin{pmatrix} 7 \\\\ 3 \\end{pmatrix}', color: 'emerald' },
      ],
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Обчислюємо головний визначник Δ',
          prompt: 'Знайдіть визначник системи $\\Delta = \\begin{vmatrix} 3 & 2 \\\\ 1 & 1 \\end{vmatrix}$:',
          interaction: {
            type: 'numeric',
            label: '$\\Delta =$',
            expected: 1,
            placeholder: 'Число',
          },
          hint: '$\\Delta = 3\\cdot 1 - 2\\cdot 1 = 1 \\ne 0$.',
          why: 'Оскільки $\\Delta \\ne 0$, система має єдиний розв’язок і правило Крамера застосовне.',
          resultFormula: '\\Delta = 3 - 2 = 1 \\ne 0',
          visualStep: 0,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Обчислюємо Δ₁, Δ₂ та знаходимо x₁, x₂',
          prompt: 'Замініть 1-й і 2-й стовпці на $\\mathbf{b} = (7; 3)^T$ та заповніть розв’язок:',
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: 'x_1 =' },
              { id: 'b1', kind: 'blank', blankId: 'x1', placeholder: 'x₁', expected: ['1'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\qquad x_2 =' },
              { id: 'b2', kind: 'blank', blankId: 'x2', placeholder: 'x₂', expected: ['2'], color: 'emerald', width: 'sm' },
            ],
          },
          hint: '$\\Delta_1 = \\begin{vmatrix} 7 & 2 \\\\ 3 & 1 \\end{vmatrix} = 7 - 6 = 1$; $\\Delta_2 = \\begin{vmatrix} 3 & 7 \\\\ 1 & 3 \\end{vmatrix} = 9 - 7 = 2$.',
          why: 'Перевірка: $3(1) + 2(2) = 7$ і $1 + 2 = 3$. Дві прямі перетинаються точно в точці $(1; 2)$.',
          resultFormula: 'x_1 = \\frac{1}{1} = 1, \\qquad x_2 = \\frac{2}{1} = 2',
          visualStep: 1,
        },
      ],
      finalAnswer: '$x_1 = 1$, $x_2 = 2$ (єдиний розв’язок).',
      visual: {
        dimension: '2d',
        caption: 'Прямі 3x₁ + 2x₂ = 7 та x₁ + x₂ = 3 перетинаються в точці розв’язку (1; 2).',
        scene: {
          kind: '2d-two-lines',
          k1: -1.5,
          b1: 3.5,
          k2: -1,
          b2: 3,
          label1: '3x₁ + 2x₂ = 7',
          label2: 'x₁ + x₂ = 3',
          highlightPoint: [1, 2],
        },
      },
    },
    {
      id: 'ex-13-1-practical',
      subtopicId: '3.1',
      subtopicTitle: 'Метод оберненої матриці та правило Крамера',
      level: 'practical',
      title: 'Правило Крамера для СЛАР 3×3 (Приклад 2 лекції)',
      statement:
        'Розв’яжіть систему $\\begin{cases} x_1 + 2x_2 - x_3 = 2, \\\\ 2x_1 - 3x_2 + x_3 = 0, \\\\ -x_1 + x_2 - x_3 = -1 \\end{cases}$ за правилом Крамера, контролюючи знаки визначників.',
      givens: [
        { id: 'g1', symbolLatex: 'A', valueLatex: '\\begin{pmatrix} 1 & 2 & -1 \\\\ 2 & -3 & 1 \\\\ -1 & 1 & -1 \\end{pmatrix}', color: 'blue' },
        { id: 'g2', symbolLatex: '\\mathbf{b}', valueLatex: '(2;\\; 0;\\; -1)^T', color: 'emerald' },
      ],
      step0Plan: {
        prompt: 'Яка перевірка потрібна ДО застосування формул Крамера $x_j = \\Delta_j / \\Delta$?',
        options: [
          {
            id: 'a',
            text: 'Переконатися, що система квадратна ($m = n = 3$), і спочатку обчислити головний визначник $\\Delta = \\det A$, щоб перевірити $\\Delta \\ne 0$',
          },
          {
            id: 'b',
            text: 'Одразу обчислювати $\\Delta_1, \\Delta_2, \\Delta_3$, а $\\Delta$ вважати рівним $1$',
          },
          {
            id: 'c',
            text: 'Замінювати стовпцем $\\mathbf{b}$ послідовно 1-й, 2-й і 3-й рядки матриці $A$',
          },
        ],
        correctId: 'a',
        hint: 'Якщо $\\Delta = 0$, ділити на $\\Delta$ не можна — тоді слід переходити до методу Гауса.',
        explanation:
          'Спершу перевіряємо $\\Delta \\ne 0$, потім замінюємо саме $j$-й стовпець на $\\mathbf{b}$ і контролюємо шахові знаки $(-1)^{i+j}$.',
      },
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Обчислюємо точне значення Δ (без втрати знака!)',
          prompt: 'Обчисліть визначник $\\Delta = \\begin{vmatrix} 1 & 2 & -1 \\\\ 2 & -3 & 1 \\\\ -1 & 1 & -1 \\end{vmatrix}$:',
          predictVisual: {
            prompt:
              'На 3D-сцені показано перші два рівняння системи як дві площини. Чи паралельні їхні нормалі $(1; 2; -1)$ і $(2; -3; 1)$?',
            options: [
              { id: 'a', text: 'Ні, площини перетинаються по прямій (потрібне 3-тє рівняння для єдиної точки)' },
              { id: 'b', text: 'Так, площини паралельні — система вже несумісна' },
            ],
            correctId: 'a',
            explanation:
              'Відношення координат нормалей різні ($1/2 \\ne 2/(-3)$), тому площини перетинаються по прямій.',
          },
          interaction: {
            type: 'numeric',
            label: '$\\Delta =$',
            expected: 5,
            placeholder: 'Число',
          },
          hint: '$1\\cdot(3 - 1) - 2\\cdot(-2 + 1) + (-1)\\cdot(2 - 3) = 2 + 2 + 1 = 5$.',
          why: 'Точне значення $\\Delta = +5$ (на слайді 7 лекції через пропущений знак мінора стояло $-5$).',
          resultFormula: '\\Delta = 2 + 2 + 1 = 5 \\ne 0',
          visualStep: 1,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Обчислюємо Δ₁, Δ₂, Δ₃ та знаходимо розв’язок',
          prompt: 'Обчисливши $\\Delta_1 = 5$, $\\Delta_2 = 5$, $\\Delta_3 = 5$, заповніть $(x_1, x_2, x_3)$:',
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: 'x_1=' },
              { id: 'b1', kind: 'blank', blankId: 'x1', placeholder: 'x₁', expected: ['1'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\; x_2=' },
              { id: 'b2', kind: 'blank', blankId: 'x2', placeholder: 'x₂', expected: ['1'], color: 'emerald', width: 'sm' },
              { id: 'm3', kind: 'math', latex: ',\\; x_3=' },
              { id: 'b3', kind: 'blank', blankId: 'x3', placeholder: 'x₃', expected: ['1'], color: 'amber', width: 'sm' },
            ],
          },
          hint: 'Кожна невідома дорівнює $\\frac{5}{5} = 1$.',
          why: 'Перевірка підстановкою: $1+2-1=2$, $2-3+1=0$, $-1+1-1=-1$ — усі 3 тотожності виконуються!',
          resultFormula: 'x_1 = \\frac{5}{5} = 1, \\quad x_2 = \\frac{5}{5} = 1, \\quad x_3 = \\frac{5}{5} = 1',
          visualStep: 1,
        },
      ],
      finalAnswer: '$\\Delta = \\Delta_1 = \\Delta_2 = \\Delta_3 = 5$, розв’язок $\\mathbf{x} = (1;\\; 1;\\; 1)^T$.',
      visual: {
        dimension: '3d',
        caption: 'Дві перші площини системи Прикладу 2 перетинаються по прямій; третя площина фіксує єдину точку (1; 1; 1).',
        scene: {
          kind: '3d-two-planes',
          p1: [1, 2, -1, -2],
          p2: [2, -3, 1, 0],
          showNormals: true,
        },
      },
    },
    {
      id: 'ex-13-2-basic',
      subtopicId: '3.2',
      subtopicTitle: 'Теорема Кронекера–Капеллі та визначений метод Гауса',
      level: 'basic',
      title: 'Діагностика сумісності за рангами (слайд 3 лекції)',
      statement:
        'Порівняйте дві системи: (І) $\\begin{cases} x_1 + x_2 = 1, \\\\ 2x_1 + 2x_2 = 2 \\end{cases}$ та (ІІ) $\\begin{cases} x_1 + x_2 = 1, \\\\ x_1 + x_2 = 2 \\end{cases}$ за теоремою Кронекера–Капеллі.',
      givens: [
        { id: 'g1', symbolLatex: '(I)\\; A|\\mathbf{b}', valueLatex: '\\left(\\begin{array}{cc|c} 1 & 1 & 1 \\\\ 2 & 2 & 2 \\end{array}\\right)', color: 'blue' },
        { id: 'g2', symbolLatex: '(II)\\; A|\\mathbf{b}', valueLatex: '\\left(\\begin{array}{cc|c} 1 & 1 & 1 \\\\ 1 & 1 & 2 \\end{array}\\right)', color: 'rose' },
      ],
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Знаходимо ранги для системи (І)',
          prompt: 'Після $R_2 \\leftarrow R_2 - 2R_1$ у (І) лишається рядок $(1, 1 \\mid 1)$ і нульовий рядок. Заповніть $\\operatorname{rank} A$ і $\\operatorname{rank}(A|\\mathbf{b})$ для (І):',
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: '\\operatorname{rank} A =' },
              { id: 'b1', kind: 'blank', blankId: 'r1a', placeholder: 'r(A)', expected: ['1'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\quad \\operatorname{rank}(A|\\mathbf{b}) =' },
              { id: 'b2', kind: 'blank', blankId: 'r1b', placeholder: 'r(A|b)', expected: ['1'], color: 'emerald', width: 'sm' },
            ],
          },
          hint: 'Обидві матриці мають по 1 ненульовому рядку, причому $1 < n = 2$.',
          why: 'Оскільки $\\operatorname{rank} A = \\operatorname{rank}(A|\\mathbf{b}) = 1 < 2$, система (І) сумісна і невизначена (одна пряма $x_1 + x_2 = 1$).',
          resultFormula: '(I):\\; \\operatorname{rank} A = \\operatorname{rank}(A|\\mathbf{b}) = 1 < 2',
          visualStep: 0,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Знаходимо ранги для системи (ІІ)',
          prompt: 'Після $R_2 \\leftarrow R_2 - R_1$ у (ІІ) отримуємо $(0, 0 \\mid 1)$. Чому дорівнює $\\operatorname{rank}(A|\\mathbf{b})$ для (ІІ)?',
          interaction: {
            type: 'numeric',
            label: '$\\operatorname{rank}(A|\\mathbf{b}) =$',
            expected: 2,
            placeholder: 'Число',
          },
          hint: 'У матриці $A$ лише 1 ненульовий рядок, а в $A|\\mathbf{b}$ — два ненульові рядки!',
          why: '$\\operatorname{rank} A = 1 \\ne \\operatorname{rank}(A|\\mathbf{b}) = 2$, тому система (ІІ) несумісна (паралельні прямі на рисунку).',
          resultFormula: '(II):\\; \\operatorname{rank} A = 1 \\ne \\operatorname{rank}(A|\\mathbf{b}) = 2 \\implies \\varnothing',
          visualStep: 1,
        },
      ],
      finalAnswer: '(І) сумісна й невизначена ($r = 1 < 2$); (ІІ) несумісна ($r_A = 1 \\ne r_{A|\\mathbf{b}} = 2$).',
      visual: {
        dimension: '2d',
        caption: 'Геометрія несумісної системи (ІІ): паралельні прямі x₁ + x₂ = 1 і x₁ + x₂ = 2 не мають спільних точок.',
        scene: {
          kind: '2d-two-lines',
          k1: -1,
          b1: 1,
          k2: -1,
          b2: 2,
          label1: 'x₁ + x₂ = 1',
          label2: 'x₁ + x₂ = 2',
        },
      },
    },
    {
      id: 'ex-13-2-practical',
      subtopicId: '3.2',
      subtopicTitle: 'Теорема Кронекера–Капеллі та визначений метод Гауса',
      level: 'practical',
      title: 'Метод Гауса для визначеної СЛАР 4×4 (Приклад 3 лекції)',
      statement:
        'Для зведеної до трикутного вигляду системи $\\begin{cases} x_1 + 2x_2 + 3x_3 + 4x_4 = 30, \\\\ x_2 - x_3 + x_4 = 3, \\\\ -3x_3 - 2x_4 = -17, \\\\ 4x_4 = 16 \\end{cases}$ виконайте зворотний хід методу Гауса.',
      givens: [
        { id: 'g1', symbolLatex: 'r', valueLatex: '\\operatorname{rank} A = \\operatorname{rank}(A|\\mathbf{b}) = n = 4', color: 'blue' },
      ],
      step0Plan: {
        prompt: 'Прямий хід уже завершено. У якому порядку знаходити невідомі?',
        options: [
          {
            id: 'a',
            text: 'Знизу вгору (зворотний хід): спочатку $x_4$ із 4-го рівняння, далі $x_3$ із 3-го, потім $x_2$ із 2-го і $x_1$ із 1-го рівняння',
          },
          {
            id: 'b',
            text: 'Зверху вниз: одразу знайти $x_1$ із 1-го рівняння',
          },
          {
            id: 'c',
            text: 'Покласти $x_3 = x_4 = 0$ як вільні параметри',
          },
        ],
        correctId: 'a',
        hint: 'У трикутній формі останнє рівняння містить лише одну невідому $x_4$, а вільних невідомих тут $n - r = 4 - 4 = 0$.',
        explanation:
          'Зворотний хід послідовно підставляє вже знайдені змінні в попередні рівняння без жодних визначників.',
      },
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Знаходимо x₄ і x₃',
          prompt: 'Із 4-го та 3-го рівнянь знайдіть $x_4$ і $x_3$:',
          predictVisual: {
            prompt:
              'Після підстановки $x_3 = 3, x_4 = 4$ у 2-ге рівняння $(x_2 - 3 + 4 = 3)$ і фіксованого $x_1 + x_2 = 3, x_1 - x_2 = -1$ передбачте, що покаже перетин двох прямих на графіку:',
            options: [
              { id: 'a', text: 'Перетин в одній точці $(x_1; x_2) = (1; 2)$' },
              { id: 'b', text: 'Паралельні прямі без перетину' },
            ],
            correctId: 'a',
            explanation:
              'Прямі з кутовими коефіцієнтами $-1$ та $+1$ перпендикулярні й перетинаються точно в $(1; 2)$.',
          },
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: 'x_4 =' },
              { id: 'b1', kind: 'blank', blankId: 'x4', placeholder: 'x₄', expected: ['4'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\qquad x_3 =' },
              { id: 'b2', kind: 'blank', blankId: 'x3', placeholder: 'x₃', expected: ['3'], color: 'emerald', width: 'sm' },
            ],
          },
          hint: '$x_4 = 16/4 = 4$; $-3x_3 = -17 + 2(4) = -9 \\implies x_3 = 3$.',
          why: 'Отримали нижні дві компоненти розв’язку.',
          resultFormula: 'x_4 = 4, \\qquad x_3 = 3',
          visualStep: 1,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Знаходимо x₂ і x₁ (увага на формулу x₂!)',
          prompt: 'Підставте $x_3 = 3, x_4 = 4$ у 2-ге, а потім у 1-ше рівняння:',
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: 'x_2 =' },
              { id: 'b1', kind: 'blank', blankId: 'x2', placeholder: 'x₂', expected: ['2'], color: 'amber', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\qquad x_1 =' },
              { id: 'b2', kind: 'blank', blankId: 'x1', placeholder: 'x₁', expected: ['1'], color: 'rose', width: 'sm' },
            ],
          },
          hint: '$x_2 = 3 + x_3 - x_4 = 3 + 3 - 4 = 2$; $x_1 = 30 - 2(2) - 3(3) - 4(4) = 1$.',
          why: 'Виправили описку слайда 10 ($3 + x_3 - x_4$, а не $3 + 2x_3 - x_4$) й отримали точний розв’язок $(1, 2, 3, 4)^T$.',
          resultFormula: '\\mathbf{x} = (1;\\; 2;\\; 3;\\; 4)^T',
          visualStep: 1,
        },
      ],
      finalAnswer: 'Єдиний розв’язок: $\\mathbf{x} = (1;\\; 2;\\; 3;\\; 4)^T$.',
      visual: {
        dimension: '2d',
        caption: 'Ілюстрація останніх двох координат: єдина точка перетину (1; 2) — визначена СЛАР.',
        scene: {
          kind: '2d-two-lines',
          k1: -1,
          b1: 3,
          k2: 1,
          b2: 1,
          label1: 'x₁ + x₂ = 3',
          label2: 'x₁ − x₂ = −1',
          highlightPoint: [1, 2],
        },
      },
    },
    {
      id: 'ex-13-3-basic',
      subtopicId: '3.3',
      subtopicTitle: 'Несумісні та невизначені СЛАР у методі Гауса',
      level: 'basic',
      title: 'Несумісна система 4×5 у методі Гауса (Приклад 5 лекції)',
      statement:
        'Для системи Прикладу 5 після 1-го кроку прямого ходу отримано: $R_2\' = (0,-1,-2,-2,-6 \\mid -3)$, $R_3 = (0,1,2,2,6 \\mid 2)$, $R_4\' = (0,-1,-2,-2,-6 \\mid -4)$. Виконайте обнулення та встановіть ранги.',
      givens: [
        { id: 'g1', symbolLatex: 'R_2\'', valueLatex: '(0, -1, -2, -2, -6 \\mid -3)', color: 'blue' },
        { id: 'g2', symbolLatex: 'R_3', valueLatex: '(0, 1, 2, 2, 6 \\mid 2)', color: 'emerald' },
      ],
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Додаємо R₂\' до R₃ (точно зі знаком правої частини!)',
          prompt: 'Після операції $R_3 \\leftarrow R_3 + R_2\'$ усі коефіцієнти зліва стали $0$. Яке число стоїть праворуч від риски?',
          interaction: {
            type: 'numeric',
            label: '$d =$',
            expected: -1,
            placeholder: 'Число',
          },
          hint: '$d = 2 + (-3) = -1$ (на слайді 12 через пропущений мінус було $5$).',
          why: 'Отримуємо суперечливе рівняння $0 = -1$ (як і з рядка $R_4\' - R_2\'$: $-4 - (-3) = -1$).',
          resultFormula: 'R_3 + R_2\' = (0, 0, 0, 0, 0 \\mid -1) \\implies 0 = -1',
          visualStep: 0,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Порівнюємо ранги A та A|b',
          prompt: 'Заповніть $\\operatorname{rank} A$ і $\\operatorname{rank}(A|\\mathbf{b})$:',
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: '\\operatorname{rank} A =' },
              { id: 'b1', kind: 'blank', blankId: 'ra', placeholder: 'r(A)', expected: ['2'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\quad \\operatorname{rank}(A|\\mathbf{b}) =' },
              { id: 'b2', kind: 'blank', blankId: 'rab', placeholder: 'r(A|b)', expected: ['3'], color: 'rose', width: 'sm' },
            ],
          },
          hint: 'У $A$ лишилося 2 ненульові рядки, а в $A|\\mathbf{b}$ — ще один рядок $(0,0,0,0,0 \\mid -1)$.',
          why: 'Оскільки $\\operatorname{rank} A = 2 \\ne \\operatorname{rank}(A|\\mathbf{b}) = 3$, система несумісна.',
          resultFormula: '\\operatorname{rank} A = 2 \\ne \\operatorname{rank}(A|\\mathbf{b}) = 3 \\implies \\varnothing',
          visualStep: 1,
        },
      ],
      finalAnswer: '$\\operatorname{rank} A = 2 \\ne \\operatorname{rank}(A|\\mathbf{b}) = 3$, система несумісна.',
      visual: {
        dimension: '3d',
        caption: 'Геометричний аналог несумісності у 3D: паралельні площини x + y + z = 1 і x + y + z = 3 не перетинаються.',
        scene: {
          kind: '3d-two-planes',
          p1: [1, 1, 1, -1],
          p2: [1, 1, 1, -3],
          showNormals: true,
        },
      },
    },
    {
      id: 'ex-13-3-practical',
      subtopicId: '3.3',
      subtopicTitle: 'Несумісні та невизначені СЛАР у методі Гауса',
      level: 'practical',
      title: 'Невизначена СЛАР 3×4 і частковий розв’язок (Приклад 4 лекції)',
      statement:
        'Для зведеної матриці Прикладу 4 $\\left(\\begin{array}{cccc|c} 2 & 7 & 3 & 1 & 6 \\\\ 0 & -11 & -5 & 1 & -10 \\\\ 0 & 0 & 0 & 0 & 0 \\end{array}\\right)$ визначте кількість вільних змінних і знайдіть частковий розв’язок при $x_3 = 0$, $x_4 = 1$.',
      givens: [
        { id: 'g1', symbolLatex: 'n', valueLatex: '4 \\text{ невідомі}', color: 'blue' },
        { id: 'g2', symbolLatex: 'r', valueLatex: '\\operatorname{rank} A = \\operatorname{rank}(A|\\mathbf{b}) = 2', color: 'emerald' },
      ],
      step0Plan: {
        prompt: 'Як діяти, коли після методу Гауса $\\operatorname{rank} A = \\operatorname{rank}(A|\\mathbf{b}) = 2 < n = 4$?',
        options: [
          {
            id: 'a',
            text: 'Відкинути нульовий рядок, обрати $2$ базисні невідомі ($x_1, x_2$) і $4 - 2 = 2$ вільні параметри ($x_3, x_4$), потім виразити $x_2$ і $x_1$ через них',
          },
          {
            id: 'b',
            text: 'Оголосити систему несумісною через появу нульового рядка',
          },
          {
            id: 'c',
            text: 'Застосувати правило Крамера до перших двох стовпців',
          },
        ],
        correctId: 'a',
        hint: 'Нульовий рядок $(0,0,0,0 \\mid 0)$ означає $0 = 0$ (тотожність), а не суперечність!',
        explanation:
          'Рівність $r = 2 < n = 4$ гарантує безліч розв’язків із $n - r = 2$ вільними параметрами.',
      },
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Визначаємо кількість вільних змінних',
          prompt: 'Скільки вільних параметрів входить у загальний розв’язок системи?',
          predictVisual: {
            prompt:
              'Два рівняння з 3 змінними ($2x_1 + 7x_2 + 3x_3 = 6$ та $-11x_2 - 5x_3 = -10$) задають дві площини у $\\mathbb{R}^3$. Який їхній перетин?',
            options: [
              { id: 'a', text: 'Пряма (безліч розв’язків із параметром)' },
              { id: 'b', text: 'Жодної спільної точки (паралельні)' },
            ],
            correctId: 'a',
            explanation:
              'Нормалі $(2; 7; 3)$ і $(0; -11; -5)$ не пропорційні, тому площини перетинаються по прямій.',
          },
          interaction: {
            type: 'numeric',
            label: '$n - r =$',
            expected: 2,
            placeholder: 'Число',
          },
          hint: '$n = 4$, $r = 2$, отже $n - r = 4 - 2 = 2$.',
          why: 'Обираємо вільними $x_3$ та $x_4$ (відповідають неопорним стовпцям).',
          resultFormula: 'n - r = 4 - 2 = 2 \\text{ вільні змінні } (x_3, x_4)',
          visualStep: 1,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Обчислюємо цілочисельний частковий розв’язок при x₃ = 0, x₄ = 1',
          prompt: 'Підставте $x_3 = 0, x_4 = 1$ у $-11x_2 + 1 = -10$ та $2x_1 + 7x_2 + 1 = 6$. Знайдіть $x_2$ і $x_1$:',
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: 'x_2 =' },
              { id: 'b1', kind: 'blank', blankId: 'x2', placeholder: 'x₂', expected: ['1'], color: 'emerald', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\qquad x_1 =' },
              { id: 'b2', kind: 'blank', blankId: 'x1', placeholder: 'x₁', expected: ['-1'], color: 'rose', width: 'sm' },
            ],
          },
          hint: '$-11x_2 = -11 \\implies x_2 = 1$; $2x_1 = 6 - 7 - 1 = -2 \\implies x_1 = -1$.',
          why: 'Перевірка у 3-му вихідному рівнянні Прикладу 4: $9(-1) + 4(1) + 0 + 7(1) = -9 + 4 + 7 = 2$ — збігається!',
          resultFormula: '\\mathbf{x}_{\\text{частк.}} = (-1;\\; 1;\\; 0;\\; 1)^T',
          visualStep: 1,
        },
      ],
      finalAnswer: '$n - r = 2$ вільні змінні; частковий розв’язок $(-1;\\; 1;\\; 0;\\; 1)^T$.',
      visual: {
        dimension: '3d',
        caption: 'Дві непропорційні площини зрізу Прикладу 4 (при x₄ = 0) перетинаються по прямій розв’язків.',
        scene: {
          kind: '3d-two-planes',
          p1: [2, 7, 3, -6],
          p2: [0, -11, -5, 10],
          showNormals: true,
        },
      },
    },
  ],
  quiz: [
    {
      id: 'q-m13-1',
      moduleId: 'mod13',
      type: 'choice',
      prompt: 'Яке твердження завжди правильне для **однорідної** СЛАР $A\\mathbf{x} = \\mathbf{0}$?',
      options: [
        { id: 'a', text: 'Вона завжди сумісна, адже має тривіальний розв’язок $\\mathbf{x} = \\mathbf{0}$' },
        { id: 'b', text: 'Вона ніколи не має ненульових розв’язків' },
        { id: 'c', text: 'Вона завжди визначена, навіть коли $m < n$' },
        { id: 'd', text: 'Вона несумісна, якщо $\\det A = 0$' },
      ],
      correctId: 'a',
      explanation: 'Підстановка $\\mathbf{x} = \\mathbf{0}$ обертає всі рівняння $A\\mathbf{x} = \\mathbf{0}$ у $0 = 0$, отже однорідна СЛАР завжди сумісна.',
      theoryModuleId: 'mod13',
      theoryAnchorId: 'm13-slar-basics',
      theoryLinkLabel: 'Класифікація СЛАР',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Сумісна СЛАР називається **визначеною**, якщо вона:',
          options: [
            { id: 'a', text: 'Має єдиний розв’язок' },
            { id: 'b', text: 'Не має жодного розв’язку' },
            { id: 'c', text: 'Має принаймні два різні розв’язки' },
            { id: 'd', text: 'Має стовпець вільних членів $\\mathbf{b} = \\mathbf{0}$' },
          ],
          correctId: 'a',
          explanation: 'За Означенням 7 сумісна СЛАР із єдиним розв’язком називається визначеною.',
        },
        {
          variantId: 'v2',
          prompt: 'Квадратна однорідна система $A\\mathbf{x} = \\mathbf{0}$ має **лише нульовий** розв’язок, коли:',
          options: [
            { id: 'a', text: '$\\det A \\ne 0$' },
            { id: 'b', text: '$\\det A = 0$' },
            { id: 'c', text: '$\\operatorname{rank} A < n$' },
            { id: 'd', text: '$A$ має нульовий рядок' },
          ],
          correctId: 'a',
          explanation: 'За правилом Крамера (слайд 6) при $\\Delta \\ne 0$ усі $\\Delta_j = 0$ (нульовий стовпець), отже $x_j = 0/\\Delta = 0$.',
        },
      ],
    },
    {
      id: 'q-m13-2',
      moduleId: 'mod13',
      type: 'numeric',
      prompt: 'Розв’яжіть систему $\\begin{cases} 3x_1 - x_2 = 5, \\\\ 2x_1 + 4x_2 = 8 \\end{cases}$ за правилом Крамера. Чому дорівнює $x_1$?',
      inputLabel: '$x_1 =$',
      expected: 2,
      placeholder: 'Число',
      checkpoint: {
        label: 'Проміжний крок: головний визначник $\\Delta$',
        placeholder: 'Число',
        expected: ['14'],
        numericExpected: 14,
        methodErrorHint: '$\\Delta = 3\\cdot 4 - (-1)\\cdot 2 = 12 + 2 = 14$.',
      },
      explanation: '$\\Delta = 14$, $\\Delta_1 = \\begin{vmatrix} 5 & -1 \\\\ 8 & 4 \\end{vmatrix} = 20 + 8 = 28$, отже $x_1 = \\frac{28}{14} = 2$.',
      theoryModuleId: 'mod13',
      theoryAnchorId: 'm13-cramer-inverse',
      theoryLinkLabel: 'Правило Крамера',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Розв’яжіть систему $\\begin{cases} 2x_1 + 3x_2 = 1, \\\\ 4x_1 - x_2 = 9 \\end{cases}$ за правилом Крамера. Чому дорівнює $x_2$?',
          inputLabel: '$x_2 =$',
          expected: -1,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: головний визначник $\\Delta$',
            placeholder: 'Число',
            expected: ['-14'],
            numericExpected: -14,
            methodErrorHint: '$\\Delta = 2\\cdot(-1) - 3\\cdot 4 = -2 - 12 = -14$.',
          },
          explanation: '$\\Delta = -14$, $\\Delta_2 = \\begin{vmatrix} 2 & 1 \\\\ 4 & 9 \\end{vmatrix} = 18 - 4 = 14$, отже $x_2 = \\frac{14}{-14} = -1$.',
        },
        {
          variantId: 'v2',
          prompt: 'Розв’яжіть систему $\\begin{cases} 5x_1 - 2x_2 = 11, \\\\ x_1 + 3x_2 = 9 \\end{cases}$ за правилом Крамера. Чому дорівнює $x_1$?',
          inputLabel: '$x_1 =$',
          expected: 3,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: головний визначник $\\Delta$',
            placeholder: 'Число',
            expected: ['17'],
            numericExpected: 17,
            methodErrorHint: '$\\Delta = 5\\cdot 3 - (-2)\\cdot 1 = 15 + 2 = 17$.',
          },
          explanation: '$\\Delta = 17$, $\\Delta_1 = \\begin{vmatrix} 11 & -2 \\\\ 9 & 3 \\end{vmatrix} = 33 + 18 = 51$, отже $x_1 = \\frac{51}{17} = 3$.',
        },
      ],
    },
    {
      id: 'q-m13-3',
      moduleId: 'mod13',
      type: 'numeric',
      prompt: 'Дано систему $\\begin{cases} x_1 + 2x_2 = 5, \\\\ 3x_1 - x_2 + x_3 = 4, \\\\ 2x_2 + x_3 = 7. \\end{cases}$ Знайдіть $x_3$ за правилом Крамера.',
      inputLabel: '$x_3 =$',
      expected: 3,
      placeholder: 'Число',
      checkpoint: {
        label: 'Проміжний крок: головний визначник $\\Delta$',
        placeholder: 'Число',
        expected: ['-9'],
        numericExpected: -9,
        methodErrorHint: 'Розкладіть $\\Delta$ за 1-м рядком: $1(-1 - 2) - 2(3 - 0) = -9$.',
      },
      explanation: '$\\Delta = -9$, $\\Delta_3 = -27$, отже $x_3 = 3$ (повний розв’язок: $(1; 2; 3)$).',
      theoryModuleId: 'mod13',
      theoryAnchorId: 'm13-cramer-inverse',
      theoryLinkLabel: 'Правило Крамера 3×3',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Дано систему $\\begin{cases} 2x_1 + x_2 = 4, \\\\ x_1 + x_3 = 4, \\\\ x_2 + 2x_3 = 8. \\end{cases}$ Знайдіть $x_2$.',
          inputLabel: '$x_2 =$',
          expected: 2,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: головний визначник $\\Delta$',
            placeholder: 'Число',
            expected: ['-4'],
            numericExpected: -4,
            methodErrorHint: '$\\Delta = 2(0 - 1) - 1(2 - 0) = -4$.',
          },
          explanation: '$\\Delta = -4$, $\\Delta_2 = -8$, отже $x_2 = 2$ (повний розв’язок: $(1; 2; 3)$).',
        },
        {
          variantId: 'v2',
          prompt: 'Дано систему $\\begin{cases} x_1 + x_2 = 3, \\\\ 2x_2 + x_3 = 5, \\\\ x_1 - x_3 = -1. \\end{cases}$ Знайдіть $x_1$.',
          inputLabel: '$x_1 =$',
          expected: 2,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: головний визначник $\\Delta$',
            placeholder: 'Число',
            expected: ['-1'],
            numericExpected: -1,
            methodErrorHint: '$\\Delta = 1(-2 - 0) - 1(0 - 1) = -1$.',
          },
          explanation: '$\\Delta = -1$, $\\Delta_1 = -2$, отже $x_1 = 2$ (повний розв’язок: $(2; 1; 3)$).',
        },
      ],
    },
    {
      id: 'q-m13-4',
      moduleId: 'mod13',
      type: 'choice',
      prompt: 'Нехай СЛАР має $n = 4$ невідомі, а після методу Гауса $\\operatorname{rank} A = \\operatorname{rank}(A|\\mathbf{b}) = 3$. Який висновок випливає з теореми Кронекера–Капеллі?',
      options: [
        { id: 'a', text: 'Система сумісна й невизначена (безліч розв’язків з $1$ вільним параметром)' },
        { id: 'b', text: 'Система сумісна й визначена (єдиний розв’язок)' },
        { id: 'c', text: 'Система несумісна (розв’язків немає)' },
        { id: 'd', text: 'Необхідно додатково перевірити $\\det A$' },
      ],
      correctId: 'a',
      explanation: 'Ранги збігаються (система сумісна), але $r = 3 < n = 4$, тому вона невизначена й має $4 - 3 = 1$ вільну змінну.',
      theoryModuleId: 'mod13',
      theoryAnchorId: 'm13-kronecker-capelli',
      theoryLinkLabel: 'Теорема Кронекера–Капеллі',
      variants: [
        {
          variantId: 'v1',
          prompt: 'У СЛАР із $n = 3$ невідомими $\\operatorname{rank} A = 2$ та $\\operatorname{rank}(A|\\mathbf{b}) = 3$. Який висновок?',
          options: [
            { id: 'a', text: 'Система несумісна (розв’язків немає)' },
            { id: 'b', text: 'Система має єдиний розв’язок' },
            { id: 'c', text: 'Система має безліч розв’язків' },
            { id: 'd', text: 'Помилка: $\\operatorname{rank}(A|\\mathbf{b})$ не може бути більшим за $\\operatorname{rank} A$' },
          ],
          correctId: 'a',
          explanation: 'Оскільки $\\operatorname{rank} A \\ne \\operatorname{rank}(A|\\mathbf{b})$, за Теоремою 2 система несумісна.',
        },
        {
          variantId: 'v2',
          prompt: 'Яке з тверджень **суперечить** Зауваженню 1 про ранги матриць $A$ та $A|\\mathbf{b}$?',
          options: [
            { id: 'a', text: '$\\operatorname{rank}(A|\\mathbf{b}) = \\operatorname{rank} A + 2$' },
            { id: 'b', text: '$\\operatorname{rank}(A|\\mathbf{b}) = \\operatorname{rank} A$' },
            { id: 'c', text: '$\\operatorname{rank}(A|\\mathbf{b}) = \\operatorname{rank} A + 1$' },
          ],
          correctId: 'a',
          explanation: 'Дописування одного стовпця $\\mathbf{b}$ може збільшити ранг максимум на $1$, але не на $2$.',
        },
      ],
    },
    {
      id: 'q-m13-5',
      moduleId: 'mod13',
      type: 'numeric',
      prompt: 'Виконайте зворотний хід методу Гауса для $\\begin{cases} x_1 + 2x_2 - x_3 = 4, \\\\ 2x_2 + x_3 = 4, \\\\ 3x_3 = 6. \\end{cases}$ Знайдіть $x_1$.',
      inputLabel: '$x_1 =$',
      expected: 4,
      placeholder: 'Число',
      checkpoint: {
        label: 'Проміжний крок: значення $x_2$',
        placeholder: 'Число',
        expected: ['1'],
        numericExpected: 1,
        methodErrorHint: 'Із 3-го рівняння $x_3 = 2$, далі підставте в 2-ге: $2x_2 + 2 = 4 \\implies x_2 = 1$.',
      },
      explanation: '$x_3 = 2$, $x_2 = 1$, отже $x_1 = 4 - 2(1) + 2 = 4$.',
      theoryModuleId: 'mod13',
      theoryAnchorId: 'm13-gauss-method',
      theoryLinkLabel: 'Зворотний хід методу Гауса',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Виконайте зворотний хід методу Гауса для $\\begin{cases} x_1 - x_2 + 2x_3 = 7, \\\\ 3x_2 - x_3 = 5, \\\\ 2x_3 = 2. \\end{cases}$ Знайдіть $x_1$.',
          inputLabel: '$x_1 =$',
          expected: 7,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: значення $x_2$',
            placeholder: 'Число',
            expected: ['2'],
            numericExpected: 2,
            methodErrorHint: '$x_3 = 1$, тому $3x_2 - 1 = 5 \\implies x_2 = 2$.',
          },
          explanation: '$x_3 = 1$, $x_2 = 2$, отже $x_1 = 7 + 2 - 2(1) = 7$.',
        },
        {
          variantId: 'v2',
          prompt: 'Виконайте зворотний хід методу Гауса для $\\begin{cases} x_1 + 3x_2 + x_3 = 2, \\\\ x_2 + 2x_3 = 7, \\\\ 4x_3 = 12. \\end{cases}$ Знайдіть $x_1$.',
          inputLabel: '$x_1 =$',
          expected: -4,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: значення $x_2$',
            placeholder: 'Число',
            expected: ['1'],
            numericExpected: 1,
            methodErrorHint: '$x_3 = 3$, тому $x_2 + 6 = 7 \\implies x_2 = 1$.',
          },
          explanation: '$x_3 = 3$, $x_2 = 1$, отже $x_1 = 2 - 3(1) - 3 = -4$.',
        },
      ],
    },
    {
      id: 'q-m13-6',
      moduleId: 'mod13',
      type: 'numeric',
      prompt: 'Сумісна СЛАР має $n = 5$ невідомих, а ранг її основної матриці дорівнює $r = 2$. Скільки вільних невідомих буде в її загальному розв’язку?',
      inputLabel: '$n - r =$',
      expected: 3,
      placeholder: 'Число',
      explanation: 'Базисних невідомих $r = 2$, тому вільних параметрів $n - r = 5 - 2 = 3$.',
      theoryModuleId: 'mod13',
      theoryAnchorId: 'm13-gauss-cases',
      theoryLinkLabel: 'Базисні та вільні невідомі',
      variants: [
        {
          variantId: 'v1',
          prompt: 'При якому значенні параметра $b$ система $\\begin{cases} x_1 + 2x_2 = 3, \\\\ 3x_1 + 6x_2 = b \\end{cases}$ є **сумісною**?',
          inputLabel: '$b =$',
          expected: 9,
          placeholder: 'Число',
          explanation: 'Після $R_2 \\leftarrow R_2 - 3R_1$ маємо $(0, 0 \\mid b - 9)$. Для сумісності потрібно $b - 9 = 0 \\implies b = 9$.',
        },
        {
          variantId: 'v2',
          prompt: 'При якому значенні $a$ однорідна система $\\begin{cases} 2x_1 + ax_2 = 0, \\\\ 4x_1 - 6x_2 = 0 \\end{cases}$ має **нетривіальні** розв’язки?',
          inputLabel: '$a =$',
          expected: -3,
          placeholder: 'Число',
          explanation: 'Потрібна умова $\\Delta = 2(-6) - 4a = -12 - 4a = 0 \\implies a = -3$.',
        },
      ],
    },
    {
      id: 'q-m13-7',
      moduleId: 'mod13',
      type: 'choice',
      prompt: 'На графіку зображено два рівняння СЛАР із двома невідомими. Який тип має ця система?',
      visual: {
        dimension: '2d',
        caption: 'Дві прямі перетинаються в єдиній точці (2; 3).',
        scene: {
          kind: '2d-two-lines',
          k1: 1,
          b1: 1,
          k2: -1,
          b2: 5,
          label1: 'y = x + 1',
          label2: 'y = 5 − x',
          highlightPoint: [2, 3],
        },
      },
      options: [
        { id: 'a', text: 'Сумісна й визначена ($\\Delta \\ne 0$, єдиний розв’язок $(2; 3)$)' },
        { id: 'b', text: 'Несумісна ($\\Delta = 0$, розв’язків немає)' },
        { id: 'c', text: 'Сумісна й невизначена (безліч розв’язків)' },
        { id: 'd', text: 'Однорідна (обов’язково проходить через $(0; 0)$)' },
      ],
      correctId: 'a',
      explanation: 'Єдина точка перетину $(2; 3)$ відповідає визначеній СЛАР із $\\Delta \\ne 0$.',
      theoryModuleId: 'mod13',
      theoryAnchorId: 'm13-cramer-inverse',
      theoryLinkLabel: 'Визначена СЛАР 2×2',
      variants: [
        {
          variantId: 'v1',
          prompt: 'На графіку зображено дві прямі, що задають СЛАР $2\\times 2$. Що можна сказати про її ранги та розв’язки?',
          visual: {
            dimension: '2d',
            caption: 'Дві паралельні прямі y = 2x + 1 і y = 2x − 2.',
            scene: {
              kind: '2d-two-lines',
              k1: 2,
              b1: 1,
              k2: 2,
              b2: -2,
              label1: 'y = 2x + 1',
              label2: 'y = 2x − 2',
            },
          },
          options: [
            { id: 'a', text: 'Несумісна: $\\operatorname{rank} A = 1 \\ne \\operatorname{rank}(A|\\mathbf{b}) = 2$' },
            { id: 'b', text: 'Визначена: $\\Delta \\ne 0$' },
            { id: 'c', text: 'Невизначена: $\\operatorname{rank} A = \\operatorname{rank}(A|\\mathbf{b}) = 1$' },
          ],
          correctId: 'a',
          explanation: 'Паралельні незбіжні прямі не мають спільних точок — це несумісна система.',
        },
        {
          variantId: 'v2',
          prompt: 'Визначте розв’язок і тип системи за графіком прямих:',
          visual: {
            dimension: '2d',
            caption: 'Дві перпендикулярні прямі перетинаються в точці (1; 2).',
            scene: {
              kind: '2d-two-lines',
              k1: 1,
              b1: 1,
              k2: -1,
              b2: 3,
              label1: 'y = x + 1',
              label2: 'y = 3 − x',
              highlightPoint: [1, 2],
              showPerp: true,
            },
          },
          options: [
            { id: 'a', text: 'Визначена, єдиний розв’язок $(1; 2)$' },
            { id: 'b', text: 'Невизначена, безліч розв’язків' },
            { id: 'c', text: 'Несумісна, розв’язків немає' },
          ],
          correctId: 'a',
          explanation: 'Точка перетину $(1; 2)$ є єдиним розв’язком визначеної системи.',
        },
      ],
    },
    {
      id: 'q-m13-8',
      moduleId: 'mod13',
      type: 'choice',
      prompt: 'На 3D-рисунку зображено два лінійні рівняння з трьома невідомими (дві площини). Визначте тип системи:',
      visual: {
        dimension: '3d',
        caption: 'Дві паралельні площини x + y + z = 1 і x + y + z = 4.',
        scene: {
          kind: '3d-two-planes',
          p1: [1, 1, 1, -1],
          p2: [1, 1, 1, -4],
          showNormals: true,
        },
      },
      options: [
        { id: 'a', text: 'Несумісна: $\\operatorname{rank} A = 1 \\ne \\operatorname{rank}(A|\\mathbf{b}) = 2$' },
        { id: 'b', text: 'Визначена: має єдиний розв’язок' },
        { id: 'c', text: 'Невизначена: має безліч розв’язків уздовж прямої' },
      ],
      correctId: 'a',
      explanation: 'Площини паралельні й не збігаються, отже система несумісна.',
      theoryModuleId: 'mod13',
      theoryAnchorId: 'm13-kronecker-capelli',
      theoryLinkLabel: 'Геометрія сумісності в 3D',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Дві площини з 3 невідомими перетинаються по прямій (див. рисунок). Який тип цієї СЛАР $2\\times 3$?',
          visual: {
            dimension: '3d',
            caption: 'Площини перетинаються по спільній прямій.',
            scene: {
              kind: '3d-two-planes',
              p1: [1, 1, 1, -2],
              p2: [1, -1, 0, 0],
              showNormals: true,
            },
          },
          options: [
            { id: 'a', text: 'Невизначена: $\\operatorname{rank} A = \\operatorname{rank}(A|\\mathbf{b}) = 2 < 3$ ($1$ вільний параметр)' },
            { id: 'b', text: 'Визначена: єдина точка перетину' },
            { id: 'c', text: 'Несумісна: розв’язків немає' },
          ],
          correctId: 'a',
          explanation: 'Спільна пряма містить безліч точок — рівно $n - r = 3 - 2 = 1$ вільний параметр.',
        },
        {
          variantId: 'v2',
          prompt: 'Дві площини $x = 1$ та $y = 2$ перетинаються у вертикальній прямій ($z$ довільне). Який ранг основної матриці та скільки вільних змінних?',
          visual: {
            dimension: '3d',
            caption: 'Перпендикулярні площини x = 1 і y = 2 перетинаються по прямій, паралельній Oz.',
            scene: {
              kind: '3d-two-planes',
              p1: [1, 0, 0, -1],
              p2: [0, 1, 0, -2],
              showNormals: true,
            },
          },
          options: [
            { id: 'a', text: '$r = 2$, $1$ вільна змінна ($z$)' },
            { id: 'b', text: '$r = 3$, $0$ вільних змінних' },
            { id: 'c', text: '$r = 1$, $2$ вільні змінні' },
          ],
          correctId: 'a',
          explanation: 'У системі $x = 1, y = 2$ ранг $r = 2$, а $z \\in \\mathbb{R}$ — вільний параметр.',
        },
      ],
    },
    {
      id: 'q-m13-9',
      moduleId: 'mod13',
      type: 'matching',
      prompt: 'Встановіть відповідність між твердженням (Лекції 1–3) та його записом:',
      leftItems: [
        { id: 'l1', text: 'Метод оберненої матриці (Лекція 3)' },
        { id: 'l2', text: 'Критерій оборотності (Лекція 2)' },
        { id: 'l3', text: 'Некомутативність добутку (Лекція 1)' },
        { id: 'l4', text: 'Критерій сумісності (Кронекер–Капеллі)' },
      ],
      rightItems: [
        { id: 'r1', text: '$\\operatorname{rank} A = \\operatorname{rank}(A|\\mathbf{b})$' },
        { id: 'r2', text: '$\\mathbf{x} = A^{-1}\\mathbf{b}$' },
        { id: 'r3', text: '$AB \\ne BA$ (зазвичай)' },
        { id: 'r4', text: '$\\det A \\ne 0 \\iff \\exists\\, A^{-1}$' },
      ],
      correctPairs: { l1: 'r2', l2: 'r4', l3: 'r3', l4: 'r1' },
      explanation: 'Зв’язок ключових формул із перших трьох лекцій курсу.',
      theoryModuleId: 'mod13',
      theoryAnchorId: 'm13-kronecker-capelli',
      theoryLinkLabel: 'Теорема Кронекера–Капеллі',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Встановіть відповідність між співвідношенням рангів СЛАР із $n$ невідомими та типом системи:',
          leftItems: [
            { id: 'l1', text: '$r_A = r_{A|\\mathbf{b}} = n$' },
            { id: 'l2', text: '$r_A = r_{A|\\mathbf{b}} < n$' },
            { id: 'l3', text: '$r_A < r_{A|\\mathbf{b}}$' },
            { id: 'l4', text: '$A\\mathbf{x} = \\mathbf{0},\\; r_A < n$' },
          ],
          rightItems: [
            { id: 'r1', text: 'Сумісна і визначена' },
            { id: 'r2', text: 'Несумісна ($\\varnothing$)' },
            { id: 'r3', text: 'Однорідна з нетривіальними розв’язками' },
            { id: 'r4', text: 'Сумісна і невизначена ($n - r$ вільних)' },
          ],
          correctPairs: { l1: 'r1', l2: 'r4', l3: 'r2', l4: 'r3' },
          explanation: 'Повна класифікація СЛАР за теоремою Кронекера–Капеллі.',
        },
        {
          variantId: 'v2',
          prompt: 'Встановіть відповідність між методом розв’язування СЛАР та умовою його застосування:',
          leftItems: [
            { id: 'l1', text: 'Правило Крамера' },
            { id: 'l2', text: 'Метод Гауса' },
            { id: 'l3', text: 'Обернена матриця $A^{-1} = \\frac{1}{|A|}(A_{ij})^T$' },
            { id: 'l4', text: 'Однорідна СЛАР' },
          ],
          rightItems: [
            { id: 'r1', text: 'Універсальний: будь-які $m, n$ і $\\det A$' },
            { id: 'r2', text: 'Квадратна система з $\\Delta \\ne 0$' },
            { id: 'r3', text: 'Завжди $\\mathbf{b} = \\mathbf{0}$ (має розв’язок $\\mathbf{0}$)' },
            { id: 'r4', text: 'Побудова матриці при $|A| \\ne 0$' },
          ],
          correctPairs: { l1: 'r2', l2: 'r1', l3: 'r4', l4: 'r3' },
          explanation: 'Метод Гауса — універсальний, тоді як Крамер і $A^{-1}$ вимагають $m = n$ і $\\det A \\ne 0$.',
        },
      ],
    },
    {
      id: 'q-m13-10',
      moduleId: 'mod13',
      type: 'find-error',
      prompt: 'Студент шукав $x_1$ за правилом Крамера для системи $\\begin{cases} 2x_1 + x_2 = 5, \\\\ x_1 + 3x_2 = 5. \\end{cases}$ Знайдіть крок із помилкою:',
      problemText: 'Обчислення $\\Delta_1$:',
      solutionSteps: [
        { id: 'st1', stepNum: '1', text: 'Головний визначник: $\\Delta = \\begin{vmatrix} 2 & 1 \\\\ 1 & 3 \\end{vmatrix} = 6 - 1 = 5 \\ne 0$.' },
        { id: 'st2', stepNum: '2', text: 'Замінюємо 1-й рядок на $\\mathbf{b}$: $\\Delta_1 = \\begin{vmatrix} 5 & 5 \\\\ 1 & 3 \\end{vmatrix} = 15 - 5 = 10$.' },
        { id: 'st3', stepNum: '3', text: 'Ділимо: $x_1 = \\Delta_1 / \\Delta = 10 / 5 = 2$.' },
      ],
      errorStepId: 'st2',
      correction: 'У правилі Крамера потрібно замінювати 1-й СТОВПЕЦЬ на $\\mathbf{b}$: $\\Delta_1 = \\begin{vmatrix} 5 & 1 \\\\ 5 & 3 \\end{vmatrix} = 15 - 5 = 10$. (У цьому прикладі $x_1 = 2$ збіглося випадково, але сама матриця $\\Delta_1$ хибна!)',
      explanation: 'У кроці 2 замінено рядок замість стовпця (Теорема 1).',
      theoryModuleId: 'mod13',
      theoryAnchorId: 'm13-cramer-inverse',
      theoryLinkLabel: 'Правило Крамера',
      variants: [
        {
          variantId: 'v1',
          prompt: 'У системі $\\begin{cases} x_1 + x_2 = 1, \\\\ 2x_1 + 2x_2 = 3 \\end{cases}$ студент виконував прямий хід методу Гауса. Знайдіть помилку:',
          problemText: 'Перетворення $R_2 \\leftarrow R_2 - 2R_1$:',
          solutionSteps: [
            { id: 'st1', stepNum: '1', text: 'Записуємо $A|\\mathbf{b} = \\left(\\begin{array}{cc|c} 1 & 1 & 1 \\\\ 2 & 2 & 3 \\end{array}\\right)$.' },
            { id: 'st2', stepNum: '2', text: 'Виконуємо $R_2 \\leftarrow R_2 - 2R_1$ і отримуємо $(0,\\; 0 \\mid 3)$.' },
            { id: 'st3', stepNum: '3', text: 'Робимо висновок, що $0 = 3$, система несумісна.' },
          ],
          errorStepId: 'st2',
          correction: 'Перетворення треба застосовувати і до правої частини: $3 - 2\\cdot 1 = 1$, отже правильний рядок $(0,\\; 0 \\mid 1)$ (аналог описки слайда 12 у Прикладі 5!).',
          explanation: 'У кроці 2 забули відняти $2b_1 = 2$ від вільного члена $b_2 = 3$.',
        },
        {
          variantId: 'v2',
          prompt: 'У СЛАР із $4$ невідомими після методу Гауса отримано $\\operatorname{rank} A = \\operatorname{rank}(A|\\mathbf{b}) = 2$. Знайдіть хибний висновок:',
          problemText: 'Висновок за теоремою Кронекера–Капеллі:',
          solutionSteps: [
            { id: 'st1', stepNum: '1', text: 'Ранги збігаються: $2 = 2$, отже система сумісна.' },
            { id: 'st2', stepNum: '2', text: 'Оскільки $\\operatorname{rank} A = 2 \\ne 0$, система має єдиний розв’язок.' },
            { id: 'st3', stepNum: '3', text: 'Отже, необхідно знайти одну єдину четвірку чисел $(x_1, x_2, x_3, x_4)$.' },
          ],
          errorStepId: 'st2',
          correction: 'Єдиний розв’язок буває лише при $r = n$ ($4 = 4$). Оскільки $r = 2 < n = 4$, система невизначена й має безліч розв’язків із $4 - 2 = 2$ вільними параметрами.',
          explanation: 'У кроці 2 переплутано умову $r = n$ з умовою $r \\ne 0$.',
        },
      ],
    },
  ],
};
