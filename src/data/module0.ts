import type { CourseModule } from '../types/course';

export const module0: CourseModule = {
  id: 'mod0',
  code: 'Модуль 0',
  shortTitle: 'Мішаний добуток',
  title: 'Мішаний добуток векторів',
  subtitle: "Вступний блок: об'єм паралелепіпеда, об'єм піраміди, умова компланарності",
  intro:
    'Мішаний добуток трьох векторів є ключовим інструментом просторової аналітичної геометрії: саме з умови компланарності виводиться рівняння площини через три точки, а через модуль визначника обчислюються об’єми паралелепіпедів і трикутних пірамід.',
  theoryBlocks: [
    {
      id: 'm0-def',
      number: '1',
      title: 'Означення та координатна формула мішаного добутку',
      paragraphs: [
        '**Мішаним (векторно-скалярним) добутком** трьох векторів $\\vec{a}$, $\\vec{b}$, $\\vec{c}$ називають число, яке дорівнює скалярному добутку векторного добутку $\\vec{a} \\times \\vec{b}$ на вектор $\\vec{c}$. Його позначають $\\vec{a}\\vec{b}\\vec{c}$ або $(\\vec{a} \\times \\vec{b}) \\cdot \\vec{c}$.',
        'Якщо вектори задано своїми координатами в прямокутній декартовій системі координат $\\vec{a} = (a_x; a_y; a_z)$, $\\vec{b} = (b_x; b_y; b_z)$, $\\vec{c} = (c_x; c_y; c_z)$, то мішаний добуток дорівнює визначнику третього порядку, складеному з їхніх координат:',
      ],
      formulas: [
        {
          id: 'm0-f-det',
          label: 'Формула мішаного добутку в координатах',
          latex:
            '\\vec{a}\\vec{b}\\vec{c} = (\\vec{a} \\times \\vec{b}) \\cdot \\vec{c} = \\begin{vmatrix} a_x & a_y & a_z \\\\ b_x & b_y & b_z \\\\ c_x & c_y & c_z \\end{vmatrix}',
          note: 'Координати векторів $\\vec{a}, \\vec{b}, \\vec{c}$ записують у рядки (або стовпці) визначника в тому самому порядку.',
        },
      ],
      properties: [
        {
          id: 'm0-p1',
          marker: '1)',
          text: 'Циклічна перестановка множників не змінює мішаний добуток: $\\vec{a}\\vec{b}\\vec{c} = \\vec{b}\\vec{c}\\vec{a} = \\vec{c}\\vec{a}\\vec{b}$.',
        },
        {
          id: 'm0-p2',
          marker: '2)',
          text: 'Перестановка двох сусідніх векторів змінює знак мішаного добутку на протилежний: $\\vec{b}\\vec{a}\\vec{c} = -\\vec{a}\\vec{b}\\vec{c}$.',
        },
        {
          id: 'm0-p3',
          marker: '3)',
          text: 'Знак мішаного добутку визначає орієнтацію трійки: якщо $\\vec{a}\\vec{b}\\vec{c} > 0$, то трійка $(\\vec{a}, \\vec{b}, \\vec{c})$ — **права**; якщо $\\vec{a}\\vec{b}\\vec{c} < 0$ — **ліва**.',
        },
        {
          id: 'm0-p4-trap',
          marker: 'Пастка:',
          text: 'Розкладаючи визначник $3\\times 3$ за першим рядком, **не забудьте знак «мінус»** перед другим доданком: $+a_x M_{11} - a_y M_{12} + a_z M_{13}$. А перестановка **двох** векторів змінює знак результату, тоді як циклічний зсув зберігає його.',
          highlight: true,
        },
      ],
      proof: {
        title: 'Виведення координатної формули через векторний і скалярний добутки',
        paragraphs: [
          'Запишемо векторний добуток $\\vec{a} \\times \\vec{b}$ у прямокутному ортонормованому базисі $(\\vec{i}, \\vec{j}, \\vec{k})$ через мінори $2\\times 2$ зі знаками, що чергуються ($+, -, +$).',
          'Помноживши отриманий вектор скалярно на $\\vec{c} = c_x\\vec{i} + c_y\\vec{j} + c_z\\vec{k}$, дістаємо розкладання визначника $3\\times 3$ за третім рядком, яке збігається з визначником із рядків $\\vec{a}, \\vec{b}, \\vec{c}$:',
        ],
        formulas: [
          {
            id: 'm0-pf-1',
            label: 'Перехід від векторного та скалярного добутків до визначника',
            latex:
              '(\\vec{a}\\times\\vec{b})\\cdot\\vec{c} = c_x\\begin{vmatrix}a_y&a_z\\\\b_y&b_z\\end{vmatrix} - c_y\\begin{vmatrix}a_x&a_z\\\\b_x&b_z\\end{vmatrix} + c_z\\begin{vmatrix}a_x&a_y\\\\b_x&b_y\\end{vmatrix} = \\begin{vmatrix}a_x&a_y&a_z\\\\b_x&b_y&b_z\\\\c_x&c_y&c_z\\end{vmatrix}.',
          },
        ],
      },
    },
    {
      id: 'm0-volumes',
      number: '2',
      title: "Геометричний зміст: об'єм паралелепіпеда та трикутної піраміди",
      paragraphs: [
        "Модуль мішаного добутку трьох некомпланарних векторів $\\vec{a}$, $\\vec{b}$, $\\vec{c}$ чисельно дорівнює **об'єму паралелепіпеда**, побудованого на цих векторах як на ребрах, що виходять з однієї вершини:",
      ],
      formulas: [
        {
          id: 'm0-f-vpar',
          label: "Об'єм паралелепіпеда",
          latex: 'V_{\\text{пар.}} = |\\vec{a}\\vec{b}\\vec{c}|',
        },
        {
          id: 'm0-f-vpir',
          label: "Об'єм трикутної піраміди (тетраедра) ABCD",
          latex:
            'V_{\\text{пір.}} = \\frac{1}{6}|\\vec{a}\\vec{b}\\vec{c}| = \\frac{1}{6}\\left|\\overrightarrow{AB}\\,\\overrightarrow{AC}\\,\\overrightarrow{AD}\\right|',
          note: "Оскільки площа трикутника в основі дорівнює половині площі паралелограма, а об'єм піраміди — третині добутку площі основи на висоту, отримуємо множник $\\frac{1}{2}\\cdot\\frac{1}{3} = \\frac{1}{6}$.",
        },
        {
          id: 'm0-f-height',
          label: 'Довжина висоти піраміди, опущеної з вершини D на грань ABC',
          latex:
            'H = \\frac{3V_{\\text{пір.}}}{S_{\\triangle ABC}} = \\frac{\\left|\\overrightarrow{AB}\\,\\overrightarrow{AC}\\,\\overrightarrow{AD}\\right|}{\\left|\\overrightarrow{AB} \\times \\overrightarrow{AC}\\right|}',
        },
      ],
      properties: [
        {
          id: 'm0-p-vol-trap',
          marker: 'Головна пастка:',
          text: "Для об'єму **піраміди** $V_{\\text{пір.}}$ завжди діліть модуль визначника на **$6$** (а не на $3$!), а для вершин $A, B, C, D$ спочатку утворюйте три вектори з **однієї спільної вершини** ($\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD}$), а не підставляйте координати точок напряму!",
          highlight: true,
        },
        {
          id: 'm0-p-vol-geom',
          marker: 'Геометрія:',
          text: 'Мішаний добуток може бути від’ємним (для лівої трійки), тому в усіх формулах об’єму та висоти знак модуля $|\\cdot|$ є обов’язковим.',
        },
      ],
      proof: {
        title: "Доведення геометричного змісту мішаного добутку та коефіцієнта 1/6",
        paragraphs: [
          'Позначимо $\\vec{d} = \\vec{a} \\times \\vec{b}$. За геометричним змістом векторного добутку $|\\vec{d}| = S_{\\text{осн.}}$ — площа паралелограма основи, а сам вектор $\\vec{d}$ перпендикулярний до площини основи.',
          'Якщо $\\theta$ — кут між $\\vec{d}$ і ребром $\\vec{c}$, то висота паралелепіпеда дорівнює $H = |\\vec{c}|\\cdot|\\cos\\theta|$. Звідси $|(\\vec{a}\\times\\vec{b})\\cdot\\vec{c}| = |\\vec{d}|\\cdot|\\vec{c}|\\cdot|\\cos\\theta| = S_{\\text{осн.}}H = V_{\\text{пар.}}$, а знак $\\cos\\theta$ визначає орієнтацію трійки (гострий кут $\\implies$ права, тупий $\\implies$ ліва):',
        ],
        formulas: [
          {
            id: 'm0-pf-2',
            label: "Зв'язок об'єму паралелепіпеда та трикутної піраміди",
            latex:
              'V_{\\text{пар.}} = |\\vec{a}\\times\\vec{b}|\\cdot|\\vec{c}||\\cos\\theta| = |\\vec{a}\\vec{b}\\vec{c}|,\\qquad V_{\\text{пір.}} = \\frac{1}{3}\\left(\\frac{1}{2}S_{\\text{осн.}}\\right)H = \\frac{1}{6}V_{\\text{пар.}}.',
          },
        ],
      },
      interactiveLabId: 'm0-triple-product',
      mission: {
        id: 'm0-mission-coplanar-collapse',
        title: 'Спіймай компланарне виродження (V = 0)',
        description:
          'Залишаючись у режимі «Паралелепіпед» (не перемикаючись на готову кнопку «Компланарні»), пересуньте повзунок висоти $c_z$ так, щоб об’єм паралелепіпеда обнулився ($V_{\\text{пар.}} = 0$) і три ненульові вектори лягли в одну площину $Oxy$. Зверніть увагу, як при переході через $0$ змінюється орієнтація трійки з правої на ліву.',
        conditions: {
          mode: { modeEquals: 'parallelepiped' },
          vPar: { equals: 0, tolerance: 0.05 },
        },
        successMessage:
          'Точно в ціль! При $c_z = 0$ третій вектор втрачає вертикальну складову і потрапляє в площину $Oxy$ векторів $\\vec{a}$ та $\\vec{b}$ — визначник і об’єм стають рівними нулю (компланарність).',
      },
    },
    {
      id: 'm0-coplanar',
      number: '3',
      title: 'Умова компланарності трьох векторів та належності чотирьох точок одній площині',
      paragraphs: [
        'Три вектори називають **компланарними**, якщо вони лежать в одній площині або в паралельних площинах. У цьому випадку паралелепіпед, побудований на них, вироджується в плоску фігуру, тобто його об’єм дорівнює нулю.',
      ],
      formulas: [
        {
          id: 'm0-f-copl',
          label: 'Необхідна і достатня умова компланарності трьох векторів',
          latex:
            '\\vec{a}\\vec{b}\\vec{c} = 0 \\iff \\begin{vmatrix} a_x & a_y & a_z \\\\ b_x & b_y & b_z \\\\ c_x & c_y & c_z \\end{vmatrix} = 0',
        },
        {
          id: 'm0-f-4pts',
          label: 'Умова належності чотирьох точок A, B, C, D одній площині',
          latex:
            '\\overrightarrow{AB}\\,\\overrightarrow{AC}\\,\\overrightarrow{AD} = 0 \\iff \\begin{vmatrix} x_B - x_A & y_B - y_A & z_B - z_A \\\\ x_C - x_A & y_C - y_A & z_C - z_A \\\\ x_D - x_A & y_D - y_A & z_D - z_A \\end{vmatrix} = 0',
          note: 'Саме ця умова далі в §3.2 дозволяє миттєво записати рівняння площини через три точки!',
        },
      ],
      properties: [
        {
          id: 'm0-p-copl-trap',
          marker: 'Пастка:',
          text: 'Щоб перевірити належність **4 точок** $A, B, C, D$ одній площині, не підставляйте координати точок у визначник $3\\times 3$! Спочатку відніміть координати однієї опорної точки (напр. $A$), утворивши вектори $\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD}$.',
          highlight: true,
        },
        {
          id: 'm0-p-copl-lin',
          marker: 'Алгебраїчний зв’язок:',
          text: 'Компланарність трьох векторів у просторі рівносильна їхній **лінійній залежності**: якщо, наприклад, $\\vec{c} = \\alpha\\vec{a} + \\beta\\vec{b}$, то визначник одразу дорівнює $0$ без повного розкриття.',
        },
      ],
      proof: {
        title: 'Доведення критерію компланарності та умови для чотирьох точок',
        paragraphs: [
          'Необхідність ($\\implies$): якщо $\\vec{a}, \\vec{b}, \\vec{c}$ компланарні, то або $\\vec{a} \\parallel \\vec{b}$ (тоді $\\vec{a}\\times\\vec{b} = \\vec{0}$, отже $(\\vec{a}\\times\\vec{b})\\cdot\\vec{c} = 0$), або $\\vec{a}, \\vec{b}$ задають площину $\\Pi$, якій паралельний $\\vec{c}$. Тоді вектор $\\vec{a}\\times\\vec{b} \\perp \\Pi$, звідки $(\\vec{a}\\times\\vec{b}) \\perp \\vec{c}$, і скалярний добуток знову дорівнює $0$.',
          'Достатність ($\\Longleftarrow$): якщо $(\\vec{a}\\times\\vec{b})\\cdot\\vec{c} = 0$, то або $\\vec{a}\\times\\vec{b} = \\vec{0}$ (колінеарні $\\vec{a}, \\vec{b}$ компланарні з будь-яким $\\vec{c}$), або $\\vec{c} \\perp (\\vec{a}\\times\\vec{b})$, отже $\\vec{c}$ паралельний площині $\\vec{a}, \\vec{b}$. Для чотирьох точок $A, B, C, D$ їхня належність одній площині рівносильна компланарності трьох векторів зі спільної вершини $A$:',
        ],
        formulas: [
          {
            id: 'm0-pf-3',
            label: 'Еквівалентність для 4 точок простору',
            latex:
              'A, B, C, D \\in \\Pi \\iff \\overrightarrow{AB},\\, \\overrightarrow{AC},\\, \\overrightarrow{AD}\\text{ компланарні} \\iff (\\overrightarrow{AB}\\times\\overrightarrow{AC})\\cdot\\overrightarrow{AD} = 0.',
          },
        ],
      },
    },
  ],
  cheatSheet: [
    {
      id: 'cs-m0-1',
      given: 'Дано 3 вектори $\\vec{a}, \\vec{b}, \\vec{c}$ — знайти об’єм паралелепіпеда',
      formulaLatex: 'V_{\\text{пар.}} = |\\vec{a}\\vec{b}\\vec{c}|',
      tip: 'Склади визначник $3\\times 3$ із координат векторів і візьми модуль результату.',
      anchorId: 'm0-volumes',
    },
    {
      id: 'cs-m0-2',
      given: 'Дано 4 вершини піраміди $A, B, C, D$ — знайти $V_{\\text{пір.}}$',
      formulaLatex: 'V_{\\text{пір.}} = \\frac{1}{6}\\left|\\overrightarrow{AB}\\,\\overrightarrow{AC}\\,\\overrightarrow{AD}\\right|',
      tip: 'Спочатку знайди 3 вектори з однієї спільної вершини (наприклад $A$), потім обчисли $\\frac{1}{6}|\\det|$.',
      anchorId: 'm0-volumes',
    },
    {
      id: 'cs-m0-3',
      given: 'Перевірити компланарність 3 векторів або чи лежать 4 точки в одній площині',
      formulaLatex: '\\vec{a}\\vec{b}\\vec{c} = 0',
      tip: 'Якщо визначник дорівнює $0$ — вектори компланарні (точки в одній площині).',
      anchorId: 'm0-coplanar',
    },
  ],
  examples: [
    {
      id: 'ex-0-1-basic',
      subtopicId: '0.1',
      subtopicTitle: 'Обчислення мішаного добутку',
      level: 'basic',
      title: 'Мішаний добуток трьох векторів через визначник',
      statement:
        'Обчислити мішаний добуток векторів $\\vec{a} = (2; -1; 3)$, $\\vec{b} = (1; 2; -1)$, $\\vec{c} = (3; 0; 2)$ та визначити орієнтацію трійки.',
      givens: [
        { id: 'g1', symbolLatex: '\\vec{a}', valueLatex: '(2;\\, -1;\\, 3)', color: 'blue' },
        { id: 'g2', symbolLatex: '\\vec{b}', valueLatex: '(1;\\, 2;\\, -1)', color: 'emerald' },
        { id: 'g3', symbolLatex: '\\vec{c}', valueLatex: '(3;\\, 0;\\, 2)', color: 'amber' },
      ],
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Записуємо визначник із координат векторів',
          prompt: 'Оберіть правильне розкладання визначника $\\begin{vmatrix} 2 & -1 & 3 \\\\ 1 & 2 & -1 \\\\ 3 & 0 & 2 \\end{vmatrix}$ за першим рядком:',
          interaction: {
            type: 'choice',
            options: [
              {
                id: 'a',
                text: '$2\\begin{vmatrix}2&-1\\\\0&2\\end{vmatrix} - (-1)\\begin{vmatrix}1&-1\\\\3&2\\end{vmatrix} + 3\\begin{vmatrix}1&2\\\\3&0\\end{vmatrix}$',
              },
              {
                id: 'b',
                text: '$2\\begin{vmatrix}2&-1\\\\0&2\\end{vmatrix} + (-1)\\begin{vmatrix}1&-1\\\\3&2\\end{vmatrix} + 3\\begin{vmatrix}1&2\\\\3&0\\end{vmatrix}$',
              },
              {
                id: 'c',
                text: '$2\\begin{vmatrix}1&-1\\\\3&2\\end{vmatrix} - (-1)\\begin{vmatrix}2&-1\\\\0&2\\end{vmatrix} + 3\\begin{vmatrix}1&2\\\\3&0\\end{vmatrix}$',
              },
            ],
            correctId: 'a',
          },
          hint: 'При розкладанні за 1-м рядком знаки алгебраїчних доповнень чергуються: $+$, $-$, $+$. Зверніть увагу на подвійний мінус біля $-1$!',
          why: 'Кожен елемент першого рядка множиться на свій мінор зі знаком $(-1)^{1+j}$, тому перед другим доданком стоїть мінус, а $-(-1) = +1$.',
          substitutionDisplay: [
            { id: 'd1', kind: 'colored', latex: '2', color: 'blue' },
            { id: 'd2', kind: 'math', latex: '(2\\cdot 2 - (-1)\\cdot 0) - (' },
            { id: 'd3', kind: 'colored', latex: '-1', color: 'blue' },
            { id: 'd4', kind: 'math', latex: ')(1\\cdot 2 - (-1)\\cdot 3) + ' },
            { id: 'd5', kind: 'colored', latex: '3', color: 'blue' },
            { id: 'd6', kind: 'math', latex: '(1\\cdot 0 - 2\\cdot 3)' },
          ],
          resultFormula: '\\vec{a}\\vec{b}\\vec{c} = 2\\cdot 4 + 1\\cdot 5 + 3\\cdot(-6)',
          visualStep: 0,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Обчислюємо значення мішаного добутку',
          prompt: 'Обчисліть суму $2\\cdot 4 + 1\\cdot 5 + 3\\cdot(-6)$:',
          interaction: {
            type: 'numeric',
            label: '$\\vec{a}\\vec{b}\\vec{c} =$',
            expected: -5,
            placeholder: 'Напр. -5',
          },
          hint: 'Порахуйте кожен доданок окремо: $8 + 5 - 18$.',
          why: 'Арифметичне підсумовування трьох добутків дає точне значення визначника зі знаком.',
          resultFormula: '\\vec{a}\\vec{b}\\vec{c} = 8 + 5 - 18 = -5',
          visualStep: 1,
        },
        {
          id: 's3',
          microGoal: 'Крок 3: Визначаємо орієнтацію трійки векторів',
          prompt: 'Оскільки $\\vec{a}\\vec{b}\\vec{c} = -5 < 0$, яка це трійка векторів?',
          interaction: {
            type: 'choice',
            options: [
              { id: 'right', text: 'Права трійка векторів' },
              { id: 'left', text: 'Ліва трійка векторів' },
              { id: 'copl', text: 'Вектори компланарні' },
            ],
            correctId: 'left',
          },
          hint: 'Згадайте ознаку орієнтації за знаком мішаного добутку.',
          why: 'Додатний мішаний добуток відповідає правій трійці, від’ємний — лівій, нульовий — компланарним векторам.',
          resultFormula: '\\vec{a}\\vec{b}\\vec{c} = -5 < 0 \\implies \\text{ліва трійка},\\quad V_{\\text{пар.}} = |-5| = 5',
          visualStep: 1,
        },
      ],
      finalAnswer: '$\\vec{a}\\vec{b}\\vec{c} = -5$; трійка векторів — ліва (об’єм паралелепіпеда дорівнює $5$).',
      visual: {
        dimension: '3d',
        caption: 'Паралелепіпед, побудований на векторах a, b, c (поверніть мишею для огляду).',
        scene: { kind: '3d-parallelepiped', a: [2, -1, 3], b: [1, 2, -1], c: [3, 0, 2], mode: 'parallelepiped' },
      },
    },
    {
      id: 'ex-0-1-practical',
      subtopicId: '0.1',
      subtopicTitle: 'Обчислення мішаного добутку',
      level: 'practical',
      title: "Об'єм паралелепіпеда та орієнтація трійки",
      statement:
        "Знайти об'єм паралелепіпеда, побудованого на векторах $\\vec{a} = (1; 2; 0)$, $\\vec{b} = (-1; 1; 2)$, $\\vec{c} = (2; 0; 3)$, і з’ясувати орієнтацію трійки.",
      givens: [
        { id: 'g1', symbolLatex: '\\vec{a}', valueLatex: '(1;\\, 2;\\, 0)', color: 'blue' },
        { id: 'g2', symbolLatex: '\\vec{b}', valueLatex: '(-1;\\, 1;\\, 2)', color: 'emerald' },
        { id: 'g3', symbolLatex: '\\vec{c}', valueLatex: '(2;\\, 0;\\, 3)', color: 'amber' },
      ],
      step0Plan: {
        prompt:
          "Дано три вектори-ребра $\\vec{a}, \\vec{b}, \\vec{c}$. Який план дій дає одночасно об'єм паралелепіпеда та орієнтацію трійки?",
        options: [
          {
            id: 'a',
            text: "Скласти визначник $3\\times 3$ із координат векторів і обчислити $\\vec{a}\\vec{b}\\vec{c}$: модуль дасть $V_{\\text{пар.}}$, а знак — орієнтацію трійки ($>0$ права, $<0$ ліва)",
          },
          {
            id: 'b',
            text: 'Знайти довжини $|\\vec{a}|, |\\vec{b}|, |\\vec{c}|$ та перемножити їх — це завжди дорівнює об’єму паралелепіпеда',
          },
          {
            id: 'c',
            text: "Обчислити визначник $3\\times 3$ і поділити його модуль на $6$, щоб отримати об'єм паралелепіпеда",
          },
        ],
        correctId: 'a',
        hint: 'Добуток довжин працює лише для взаємно перпендикулярних ребер, а ділення на $6$ застосовують для трикутної піраміди, не для паралелепіпеда.',
        explanation:
          "Мішаний добуток (визначник $3\\times 3$) одразу враховує нахил ребер: $|\\vec{a}\\vec{b}\\vec{c}|$ дорівнює об'єму паралелепіпеда, а знак визначає орієнтацію трійки.",
      },
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Підставляємо числа в розкладання визначника',
          prompt: 'Заповніть пропуски при розкладанні $\\begin{vmatrix} 1 & 2 & 0 \\\\ -1 & 1 & 2 \\\\ 2 & 0 & 3 \\end{vmatrix}$ за першим рядком:',
          interaction: {
            type: 'fill',
            segments: [
              { id: 'f1', kind: 'math', latex: '1\\cdot(1\\cdot 3 - 2\\cdot 0) - ' },
              { id: 'b1', kind: 'blank', blankId: 'c1', placeholder: '?', expected: ['2'], color: 'blue', width: 'sm' },
              { id: 'f2', kind: 'math', latex: '\\cdot((-1)\\cdot 3 - 2\\cdot ' },
              { id: 'b2', kind: 'blank', blankId: 'c2', placeholder: '?', expected: ['2'], color: 'amber', width: 'sm' },
              { id: 'f3', kind: 'math', latex: ') + 0' },
            ],
          },
          hint: 'Другий елемент 1-го рядка дорівнює $2$, а у другому мінорі елемент $c_x = 2$.',
          why: 'Оскільки третій елемент першого рядка $a_z = 0$, третій мінор можна не обчислювати — це суттєво економить час на іспиті.',
          substitutionDisplay: [
            { id: 'd1', kind: 'colored', latex: '1', color: 'blue' },
            { id: 'd2', kind: 'math', latex: '\\cdot(3 - 0) - ' },
            { id: 'd3', kind: 'colored', latex: '2', color: 'blue' },
            { id: 'd4', kind: 'math', latex: '\\cdot(-3 - 4) + 0 = 3 - 2\\cdot(-7)' },
          ],
          resultFormula: '\\vec{a}\\vec{b}\\vec{c} = 3 - 2\\cdot(-7) = 3 + 14 = 17',
          visualStep: 0,
        },
        {
          id: 's2',
          microGoal: "Крок 2: Знаходимо об'єм паралелепіпеда",
          prompt: "Чому дорівнює об'єм паралелепіпеда $V_{\\text{пар.}} = |\\vec{a}\\vec{b}\\vec{c}|$?",
          predictVisual: {
            prompt:
              'Погляньте на три вектори $\\vec{a}, \\vec{b}, \\vec{c}$ на 3D-сцені. Перш ніж з’являться грані паралелепіпеда, передбачте геометричний вигляд фігури та орієнтацію трійки:',
            options: [
              { id: 'a', text: 'Невироджений похилий 3D-паралелепіпед ($V > 0$), трійка векторів — права' },
              { id: 'b', text: 'Невироджений 3D-паралелепіпед ($V > 0$), трійка векторів — ліва' },
              { id: 'c', text: 'Плоский паралелограм у площині $Oxy$ ($V = 0$), вектори компланарні' },
              { id: 'd', text: 'Прямокутний паралелепіпед із попарно перпендикулярними ребрами' },
            ],
            correctId: 'a',
            explanation:
              'Мішаний добуток додатний ($> 0$), тому вектори некомпланарні й утворюють праву трійку. Оскільки $\\vec{a}\\cdot\\vec{b} = -1 + 2 + 0 = 1 \\neq 0$, ребра не перпендикулярні — паралелепіпед похилий.',
          },
          interaction: {
            type: 'numeric',
            label: '$V_{\\text{пар.}} =$',
            expected: 17,
            placeholder: 'Число',
          },
          hint: 'Обчисліть $3 + 14$ і візьміть модуль.',
          why: "Геометричний об'єм завжди невід'ємний, а додатний знак визначника означає, що трійка векторів — права.",
          resultFormula: 'V_{\\text{пар.}} = |17| = 17\\;\\text{куб. од.}',
          visualStep: 1,
        },
      ],
      finalAnswer: '$V_{\\text{пар.}} = 17$ куб. од.; оскільки $\\vec{a}\\vec{b}\\vec{c} = 17 > 0$, трійка права.',
      visual: {
        dimension: '3d',
        caption: 'Паралелепіпед на ребрах a(1;2;0), b(-1;1;2), c(2;0;3).',
        scene: { kind: '3d-parallelepiped', a: [1, 2, 0], b: [-1, 1, 2], c: [2, 0, 3], mode: 'parallelepiped' },
      },
    },
    {
      id: 'ex-0-2-basic',
      subtopicId: '0.2',
      subtopicTitle: "Об'єм трикутної піраміди",
      level: 'basic',
      title: "Об'єм піраміди за координатами чотирьох вершин",
      statement:
        "Знайти об'єм трикутної піраміди $ABCD$ з вершинами $A(1; 0; 1)$, $B(3; 1; 1)$, $C(2; 3; 1)$, $D(1; 1; 7)$.",
      givens: [
        { id: 'g1', symbolLatex: 'A', valueLatex: '(1;\\, 0;\\, 1)', color: 'blue' },
        { id: 'g2', symbolLatex: 'B', valueLatex: '(3;\\, 1;\\, 1)', color: 'emerald' },
        { id: 'g3', symbolLatex: 'C', valueLatex: '(2;\\, 3;\\, 1)', color: 'amber' },
        { id: 'g4', symbolLatex: 'D', valueLatex: '(1;\\, 1;\\, 7)', color: 'rose' },
      ],
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Знаходимо координати трьох ребер із вершини A',
          prompt: 'Заповніть координати векторів $\\overrightarrow{AB} = B - A$, $\\overrightarrow{AC} = C - A$, $\\overrightarrow{AD} = D - A$:',
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: '\\overrightarrow{AB} = (' },
              { id: 'b1', kind: 'blank', blankId: 'abx', placeholder: 'x', expected: ['2'], color: 'emerald', width: 'sm' },
              { id: 'm2', kind: 'math', latex: '; 1; 0),\\quad \\overrightarrow{AC} = (1; ' },
              { id: 'b2', kind: 'blank', blankId: 'acy', placeholder: 'y', expected: ['3'], color: 'amber', width: 'sm' },
              { id: 'm3', kind: 'math', latex: '; 0),\\quad \\overrightarrow{AD} = (0; 1; ' },
              { id: 'b3', kind: 'blank', blankId: 'adz', placeholder: 'z', expected: ['6'], color: 'rose', width: 'sm' },
              { id: 'm4', kind: 'math', latex: ')' },
            ],
          },
          hint: 'Від координат кінця вектора віднімаємо координати початку $A(1; 0; 1)$: $3-1=2$, $3-0=3$, $7-1=6$.',
          why: 'Щоб застосувати формулу об’єму піраміди, потрібні саме три вектори-ребра, що виходять з однієї спільної вершини.',
          substitutionDisplay: [
            { id: 'd1', kind: 'math', latex: '\\overrightarrow{AB} = (' },
            { id: 'd2', kind: 'colored', latex: '3', color: 'emerald' },
            { id: 'd3', kind: 'math', latex: '-' },
            { id: 'd4', kind: 'colored', latex: '1', color: 'blue' },
            { id: 'd5', kind: 'math', latex: ';\\, 1-0;\\, 1-1) = (2; 1; 0),\\;\\; \\overrightarrow{AD} = (0; 1; ' },
            { id: 'd6', kind: 'colored', latex: '7', color: 'rose' },
            { id: 'd7', kind: 'math', latex: '-' },
            { id: 'd8', kind: 'colored', latex: '1', color: 'blue' },
            { id: 'd9', kind: 'math', latex: ') = (0; 1; 6)' },
          ],
          resultFormula: '\\overrightarrow{AB}=(2;1;0),\\quad \\overrightarrow{AC}=(1;3;0),\\quad \\overrightarrow{AD}=(0;1;6)',
          visualStep: 0,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Обчислюємо визначник із координат цих векторів',
          prompt: 'Обчисліть визначник $\\begin{vmatrix} 2 & 1 & 0 \\\\ 1 & 3 & 0 \\\\ 0 & 1 & 6 \\end{vmatrix}$ (зручно розкласти за 3-м стовпцем!):',
          interaction: {
            type: 'numeric',
            label: '$\\det =$',
            expected: 30,
            placeholder: 'Число',
          },
          hint: 'У 3-му стовпці два нулі, тому $\\det = 6 \\cdot \\begin{vmatrix}2 & 1 \\\\ 1 & 3\\end{vmatrix} = 6\\cdot(6 - 1)$.',
          why: 'Розкладання за рядком або стовпцем із найбільшою кількістю нулів миттєво спрощує обчислення.',
          resultFormula: '\\overrightarrow{AB}\\,\\overrightarrow{AC}\\,\\overrightarrow{AD} = 6\\cdot(2\\cdot 3 - 1\\cdot 1) = 30',
          visualStep: 1,
        },
        {
          id: 's3',
          microGoal: "Крок 3: Обчислюємо об'єм піраміди",
          prompt: "Застосуйте формулу $V_{\\text{пір.}} = \\frac{1}{6}|\\det|$:",
          interaction: {
            type: 'numeric',
            label: '$V_{\\text{пір.}} =$',
            expected: 5,
            placeholder: 'Число',
          },
          hint: 'Не забудьте поділити модуль визначника на $6$!',
          why: "Трикутна піраміда займає рівно одну шосту частину об'єму відповідного паралелепіпеда.",
          resultFormula: 'V_{\\text{пір.}} = \\frac{1}{6}|30| = 5',
          visualStep: 1,
        },
      ],
      finalAnswer: '$V_{\\text{пір.}} = 5$ куб. од.',
      visual: {
        dimension: '3d',
        caption: 'Трикутна піраміда ABCD із векторами-ребрами AB, AC, AD.',
        scene: { kind: '3d-parallelepiped', a: [2, 1, 0], b: [1, 3, 0], c: [0, 1, 6], mode: 'pyramid' },
      },
    },
    {
      id: 'ex-0-2-practical',
      subtopicId: '0.2',
      subtopicTitle: "Об'єм трикутної піраміди",
      level: 'practical',
      title: "Об'єм і довжина висоти піраміди",
      statement:
        "Дано вершини піраміди $A(1; 1; 1)$, $B(4; 1; 1)$, $C(1; 5; 1)$, $D(2; 2; 5)$. Знайти об'єм піраміди $V_{\\text{пір.}}$ і довжину висоти $H$, опущеної з вершини $D$ на грань $ABC$.",
      givens: [
        { id: 'g1', symbolLatex: '\\overrightarrow{AB}', valueLatex: '(3;\\, 0;\\, 0)', color: 'blue' },
        { id: 'g2', symbolLatex: '\\overrightarrow{AC}', valueLatex: '(0;\\, 4;\\, 0)', color: 'emerald' },
        { id: 'g3', symbolLatex: '\\overrightarrow{AD}', valueLatex: '(1;\\, 1;\\, 4)', color: 'amber' },
      ],
      step0Plan: {
        prompt:
          "Як знайти об'єм піраміди $ABCD$ і довжину висоти $H$, опущеної з вершини $D$ на грань $ABC$, не складаючи рівняння площини $ABC$?",
        options: [
          {
            id: 'a',
            text: 'Знайти центр мас грані $ABC$ та обчислити відстань від $D$ до нього за формулою відстані між точками',
          },
          {
            id: 'b',
            text: "Обчислити $V_{\\text{пір.}} = \\frac{1}{6}|\\overrightarrow{AB}\\,\\overrightarrow{AC}\\,\\overrightarrow{AD}|$ і площу основи $S_{\\triangle ABC} = \\frac{1}{2}|\\overrightarrow{AB}\\times\\overrightarrow{AC}|$, а потім виразити $H = \\frac{3V_{\\text{пір.}}}{S_{\\triangle ABC}}$",
          },
          {
            id: 'c',
            text: 'Обчислити довжину бічного ребра $|\\overrightarrow{AD}|$ — вона завжди дорівнює висоті піраміди',
          },
        ],
        correctId: 'b',
        hint: 'У похилій піраміді висота не збігається ані з бічним ребром $|\\overrightarrow{AD}|$, ані з відрізком до центра мас основи. Використайте зв’язок $V_{\\text{пір.}} = \\frac{1}{3}S_{\\triangle ABC}H$.',
        explanation:
          "Мішаний добуток дає об'єм піраміди, векторний добуток — площу трикутника основи, а їхнє відношення миттєво дає довжину перпендикуляра $H$.",
      },
      steps: [
        {
          id: 's1',
          microGoal: "Крок 1: Знаходимо об'єм піраміди через мішаний добуток",
          prompt: 'Обчисліть $V_{\\text{пір.}} = \\frac{1}{6}\\left|\\begin{vmatrix} 3 & 0 & 0 \\\\ 0 & 4 & 0 \\\\ 1 & 1 & 4 \\end{vmatrix}\\right|$:',
          interaction: {
            type: 'numeric',
            label: '$V_{\\text{пір.}} =$',
            expected: 8,
            placeholder: 'Число',
          },
          hint: 'Це нижньотрикутна матриця, її визначник дорівнює добутку діагональних елементів: $3\\cdot 4\\cdot 4 = 48$. Поділіть на $6$.',
          why: 'Визначник трикутної матриці завжди дорівнює добутку елементів головної діагоналі.',
          resultFormula: 'V_{\\text{пір.}} = \\frac{1}{6}|3\\cdot 4\\cdot 4| = \\frac{48}{6} = 8',
          visualStep: 0,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Знаходимо площу грані основи $\\triangle ABC$',
          prompt: 'Через векторний добуток $\\overrightarrow{AB} \\times \\overrightarrow{AC} = (0; 0; 12)$ знайдіть площу $S_{\\triangle ABC} = \\frac{1}{2}|\\overrightarrow{AB} \\times \\overrightarrow{AC}|$:',
          predictVisual: {
            prompt:
              'Подивіться на вектори-ребра $\\overrightarrow{AB}=(3;0;0)$, $\\overrightarrow{AC}=(0;4;0)$ і $\\overrightarrow{AD}=(1;1;4)$ на 3D-сцені. Перш ніж з’являться грані піраміди, передбачте форму основи $\\triangle ABC$ та положення ребра $\\overrightarrow{AD}$:',
            options: [
              { id: 'a', text: 'Основа $\\triangle ABC$ — рівносторонній трикутник у похилій площині' },
              { id: 'b', text: 'Основа $\\triangle ABC$ — прямокутний трикутник у площині, паралельній $Oxy$, а ребро $\\overrightarrow{AD}$ нахилене до основи' },
              { id: 'c', text: 'Усі чотири вершини лежать в одній площині ($V = 0$)' },
              { id: 'd', text: 'Ребро $\\overrightarrow{AD}$ перпендикулярне до основи $ABC$' },
            ],
            correctId: 'b',
            explanation:
              'Вектори $\\overrightarrow{AB}=(3;0;0)$ і $\\overrightarrow{AC}=(0;4;0)$ паралельні осям $Ox$ та $Oy$, тому утворюють прямий кут у горизонтальній площині. Вектор $\\overrightarrow{AD}=(1;1;4)$ має ненульові $x, y$-компоненти, тому він нахилений.',
          },
          interaction: {
            type: 'numeric',
            label: '$S_{\\triangle ABC} =$',
            expected: 6,
            placeholder: 'Число',
          },
          hint: 'Довжина вектора $(0; 0; 12)$ дорівнює $12$, а площа трикутника — це половина цієї довжини.',
          why: 'Модуль векторного добутку дорівнює площі паралелограма, а трикутник — це рівно його половина.',
          resultFormula: 'S_{\\triangle ABC} = \\frac{1}{2}\\cdot 12 = 6',
          visualStep: 1,
        },
        {
          id: 's3',
          microGoal: 'Крок 3: Виражаємо висоту H зі шкільної формули об’єму',
          prompt: 'Знайдіть висоту $H = \\frac{3V_{\\text{пір.}}}{S_{\\triangle ABC}}$:',
          interaction: {
            type: 'numeric',
            label: '$H =$',
            expected: 4,
            placeholder: 'Число',
          },
          hint: 'Підставте $V_{\\text{пір.}} = 8$ і $S_{\\triangle ABC} = 6$ у формулу $H = \\frac{3\\cdot 8}{6}$.',
          why: 'Оскільки $V_{\\text{пір.}} = \\frac{1}{3} S_{\\text{осн.}} H$, то $H = \\frac{3V_{\\text{пір.}}}{S_{\\text{осн.}}}$. Цей прийом дозволяє знайти висоту піраміди без складання рівняння площини основи!',
          resultFormula: 'H = \\frac{3 \\cdot 8}{6} = 4',
          visualStep: 1,
        },
      ],
      finalAnswer: '$V_{\\text{пір.}} = 8$ куб. од., висота $H = 4$.',
      visual: {
        dimension: '3d',
        caption: 'Піраміда ABCD (ребра AB, AC, AD відкладені від початку координат) із висотою H = 4.',
        scene: { kind: '3d-parallelepiped', a: [3, 0, 0], b: [0, 4, 0], c: [1, 1, 4], mode: 'pyramid' },
      },
    },
    {
      id: 'ex-0-3-basic',
      subtopicId: '0.3',
      subtopicTitle: 'Умова компланарності векторів',
      level: 'basic',
      title: 'Перевірка компланарності трьох векторів',
      statement: 'Перевірити, чи є вектори $\\vec{a} = (1; 2; 3)$, $\\vec{b} = (2; 1; 0)$, $\\vec{c} = (3; 3; 3)$ компланарними.',
      givens: [
        { id: 'g1', symbolLatex: '\\vec{a}', valueLatex: '(1;\\, 2;\\, 3)', color: 'blue' },
        { id: 'g2', symbolLatex: '\\vec{b}', valueLatex: '(2;\\, 1;\\, 0)', color: 'emerald' },
        { id: 'g3', symbolLatex: '\\vec{c}', valueLatex: '(3;\\, 3;\\, 3)', color: 'amber' },
      ],
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Обираємо критерій компланарності',
          prompt: 'Яку умову потрібно перевірити для трьох векторів?',
          interaction: {
            type: 'choice',
            options: [
              { id: 'a', text: '$\\vec{a}\\vec{b}\\vec{c} = 0$' },
              { id: 'b', text: '$\\vec{a} \\cdot \\vec{b} = 0$' },
              { id: 'c', text: '$|\\vec{a} \\times \\vec{b}| = 1$' },
            ],
            correctId: 'a',
          },
          hint: 'Три вектори лежать в одній площині тоді й тільки тоді, коли об’єм паралелепіпеда на них дорівнює нулю.',
          why: 'Компланарність означає, що жоден вектор не «виходить» із площини двох інших, тому мішаний добуток дорівнює нулю.',
          resultFormula: '\\vec{a}\\vec{b}\\vec{c} = \\begin{vmatrix} 1 & 2 & 3 \\\\ 2 & 1 & 0 \\\\ 3 & 3 & 3 \\end{vmatrix}',
          visualStep: 0,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Обчислюємо визначник',
          prompt: 'Знайдіть значення визначника $1(3-0) - 2(6-0) + 3(6-3)$:',
          interaction: {
            type: 'numeric',
            label: '$\\vec{a}\\vec{b}\\vec{c} =$',
            expected: 0,
            placeholder: 'Число',
          },
          hint: 'Порахуйте: $3 - 12 + 9$. До того ж помітьте, що третій рядок є сумою перших двох!',
          why: 'Оскільки $\\vec{c} = \\vec{a} + \\vec{b}$, вектори лінійно залежні, а отже визначник дорівнює $0$ — вектори компланарні.',
          resultFormula: '\\vec{a}\\vec{b}\\vec{c} = 3 - 12 + 9 = 0 \\implies \\text{вектори компланарні}',
          visualStep: 1,
        },
      ],
      finalAnswer: 'Оскільки $\\vec{a}\\vec{b}\\vec{c} = 0$, вектори $\\vec{a}, \\vec{b}, \\vec{c}$ **компланарні**.',
      visual: {
        dimension: '3d',
        caption: 'Усі три вектори лежать в одній площині (об’єм паралелепіпеда дорівнює 0).',
        scene: { kind: '3d-parallelepiped', a: [1, 2, 3], b: [2, 1, 0], c: [3, 3, 3], mode: 'coplanar' },
      },
    },
    {
      id: 'ex-0-3-practical',
      subtopicId: '0.3',
      subtopicTitle: 'Умова компланарності векторів',
      level: 'practical',
      title: 'Знаходження параметра, при якому 4 точки лежать в одній площині',
      statement:
        'При якому значенні параметра $\\lambda$ чотири точки $A(1; 0; 1)$, $B(2; 2; 2)$, $C(3; 1; 0)$, $D(2; 3; \\lambda)$ лежать в одній площині?',
      givens: [
        { id: 'g1', symbolLatex: '\\overrightarrow{AB}', valueLatex: '(1;\\, 2;\\, 1)', color: 'blue' },
        { id: 'g2', symbolLatex: '\\overrightarrow{AC}', valueLatex: '(2;\\, 1;\\, -1)', color: 'emerald' },
        { id: 'g3', symbolLatex: '\\overrightarrow{AD}', valueLatex: '(1;\\, 3;\\, \\lambda - 1)', color: 'amber' },
      ],
      step0Plan: {
        prompt:
          'Який аналітичний план дозволяє знайти параметр $\\lambda$, при якому чотири точки $A, B, C, D$ належать одній площині?',
        options: [
          {
            id: 'a',
            text: 'Прирівняти до нуля скалярний добуток $\\overrightarrow{AB} \\cdot \\overrightarrow{AD} = 0$',
          },
          {
            id: 'b',
            text: 'Записати координати точок $B, C, D$ безпосередньо у визначник $3\\times 3$ і прирівняти його до нуля',
          },
          {
            id: 'c',
            text: 'Утворити три вектори зі спільної вершини ($\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD}$) і прирівняти їхній мішаний добуток (визначник $3\\times 3$) до нуля',
          },
        ],
        correctId: 'c',
        hint: 'Чотири точки лежать в одній площині тоді й тільки тоді, коли три вектори з однієї спільної вершини є компланарними.',
        explanation:
          'Перехід до векторів $\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD}$ виключає залежність від початку координат, а рівність $\\det = 0$ дає лінійне рівняння для $\\lambda$.',
      },
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Розкладаємо визначник умови компланарності',
          prompt:
            'Розкрийте визначник $\\begin{vmatrix} 1 & 2 & 1 \\\\ 2 & 1 & -1 \\\\ 1 & 3 & \\lambda - 1 \\end{vmatrix} = 0$ за першим рядком. Яке лінійне рівняння відносно $\\lambda$ виходить?',
          interaction: {
            type: 'choice',
            options: [
              { id: 'a', text: '$-3\\lambda + 9 = 0$' },
              { id: 'b', text: '$3\\lambda + 9 = 0$' },
              { id: 'c', text: '$-3\\lambda + 3 = 0$' },
            ],
            correctId: 'a',
          },
          hint: 'Обчисліть кожен доданок: $1\\cdot((\\lambda-1) + 3) - 2\\cdot(2(\\lambda-1) + 1) + 1\\cdot(6 - 1)$.',
          why: 'Маємо $(\\lambda + 2) - 2(2\\lambda - 1) + 5 = \\lambda + 2 - 4\\lambda + 2 + 5 = -3\\lambda + 9 = 0$.',
          substitutionDisplay: [
            { id: 'd1', kind: 'math', latex: '1\\cdot(' },
            { id: 'd2', kind: 'colored', latex: '\\lambda - 1', color: 'amber' },
            { id: 'd3', kind: 'math', latex: '+ 3) - 2\\cdot(2(' },
            { id: 'd4', kind: 'colored', latex: '\\lambda - 1', color: 'amber' },
            { id: 'd5', kind: 'math', latex: ') + 1) + 1\\cdot(6 - 1) = -3\\lambda + 9 = 0' },
          ],
          resultFormula: '-3\\lambda + 9 = 0',
          visualStep: 0,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Знаходимо параметр $\\lambda$',
          prompt: 'Розв’яжіть рівняння $-3\\lambda + 9 = 0$:',
          predictVisual: {
            prompt:
              'Подивіться на три вектори $\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD}$ на 3D-сцені. Перш ніж з’явиться площина основи, передбачте геометричне розташування $\\overrightarrow{AD}$ при шуканому значенні $\\lambda$:',
            options: [
              { id: 'a', text: 'Вектор $\\overrightarrow{AD}$ стане перпендикулярним до площини векторів $\\overrightarrow{AB}$ і $\\overrightarrow{AC}$' },
              { id: 'b', text: 'Вектор $\\overrightarrow{AD}$ повністю ляже в площину паралелограма, натягнутого на $\\overrightarrow{AB}$ і $\\overrightarrow{AC}$ (об’єм дорівнюватиме $0$)' },
              { id: 'c', text: 'Вектор $\\overrightarrow{AD}$ стане нульовим вектором $(0; 0; 0)$' },
              { id: 'd', text: 'Вектор $\\overrightarrow{AD}$ обов’язково стане колінеарним до $\\overrightarrow{AB}$' },
            ],
            correctId: 'b',
            explanation:
              'Умова компланарності означає, що $\\overrightarrow{AD}$ є лінійною комбінацією $\\overrightarrow{AB}$ і $\\overrightarrow{AC}$, тому повністю належить їхній спільній площині.',
          },
          interaction: {
            type: 'numeric',
            label: '$\\lambda =$',
            expected: 3,
            placeholder: 'Число',
          },
          hint: 'Перенесіть $9$ у праву частину і поділіть на $-3$.',
          why: 'При $\\lambda = 3$ вектор $\\overrightarrow{AD} = (1; 3; 2)$ лежить у площині векторів $\\overrightarrow{AB}$ і $\\overrightarrow{AC}$.',
          resultFormula: '\\lambda = 3',
          visualStep: 1,
        },
      ],
      finalAnswer: 'При $\\lambda = 3$ усі чотири точки лежать в одній площині.',
      visual: {
        dimension: '3d',
        caption: 'При λ = 3 вектори AB, AC і AD лежать в одній площині.',
        scene: { kind: '3d-parallelepiped', a: [1, 2, 1], b: [2, 1, -1], c: [1, 3, 2], mode: 'coplanar' },
      },
    },
  ],
  quiz: [
    {
      id: 'q0-1',
      moduleId: 'mod0',
      type: 'choice',
      prompt: 'Як зміниться мішаний добуток $\\vec{a}\\vec{b}\\vec{c}$, якщо поміняти місцями вектори $\\vec{a}$ і $\\vec{b}$?',
      options: [
        { id: 'a', text: 'Не зміниться' },
        { id: 'b', text: 'Змінить знак на протилежний' },
        { id: 'c', text: 'Зменшиться в $6$ разів' },
        { id: 'd', text: 'Стане рівним нулю' },
      ],
      correctId: 'b',
      explanation:
        'Перестановка двох рядків визначника змінює його знак на протилежний: $\\vec{b}\\vec{a}\\vec{c} = -\\vec{a}\\vec{b}\\vec{c}$.',
      theoryModuleId: 'mod0',
      theoryAnchorId: 'm0-def',
      theoryLinkLabel: 'Властивості мішаного добутку',
      variants: [
        {
          variantId: 'q0-1-v1',
          prompt: 'Як зміниться мішаний добуток $\\vec{a}\\vec{b}\\vec{c}$ після циклічної перестановки $\\vec{b}\\vec{c}\\vec{a}$?',
          options: [
            { id: 'a', text: 'Не зміниться' },
            { id: 'b', text: 'Змінить знак на протилежний' },
            { id: 'c', text: 'Збільшиться вдвічі' },
            { id: 'd', text: 'Стане рівним нулю' },
          ],
          correctId: 'a',
          explanation:
            'Циклічний зсув еквівалентний двом послідовним перестановкам рядків, тому знак змінюється двічі: $\\vec{b}\\vec{c}\\vec{a} = \\vec{a}\\vec{b}\\vec{c}$.',
        },
        {
          variantId: 'q0-1-v2',
          prompt: 'Відомо, що $\\vec{a}\\vec{b}\\vec{c} = 14$. Чому дорівнює мішаний добуток $\\vec{a}\\vec{c}\\vec{b}$?',
          options: [
            { id: 'a', text: '$14$' },
            { id: 'b', text: '$0$' },
            { id: 'c', text: '$-14$' },
            { id: 'd', text: '$7$' },
          ],
          correctId: 'c',
          explanation:
            'У $\\vec{a}\\vec{c}\\vec{b}$ поміняно місцями два сусідні вектори $\\vec{b}$ і $\\vec{c}$, тому знак змінюється на протилежний: $\\vec{a}\\vec{c}\\vec{b} = -14$.',
        },
      ],
    },
    {
      id: 'q0-2',
      moduleId: 'mod0',
      type: 'numeric',
      prompt:
        "Знайдіть об'єм паралелепіпеда $V_{\\text{пар.}}$, побудованого на векторах $\\vec{a} = (2; 0; 0)$, $\\vec{b} = (1; 3; 0)$, $\\vec{c} = (4; -2; 5)$.",
      inputLabel: '$V_{\\text{пар.}} =$',
      expected: 30,
      placeholder: 'Введіть число',
      explanation:
        'Матриця трикутна, тому $\\det = 2 \\cdot 3 \\cdot 5 = 30$, отже $V_{\\text{пар.}} = |30| = 30$.',
      theoryModuleId: 'mod0',
      theoryAnchorId: 'm0-volumes',
      theoryLinkLabel: "Об'єм паралелепіпеда",
      variants: [
        {
          variantId: 'q0-2-v1',
          prompt:
            "Знайдіть об'єм паралелепіпеда $V_{\\text{пар.}}$, побудованого на векторах $\\vec{a} = (3; 0; 0)$, $\\vec{b} = (-2; 4; 0)$, $\\vec{c} = (1; 5; -2)$.",
          expected: 24,
          placeholder: 'Введіть число',
          explanation:
            'Визначник нижньотрикутної матриці дорівнює добутку діагоналі: $3 \\cdot 4 \\cdot (-2) = -24$. Об’єм завжди невід’ємний: $V_{\\text{пар.}} = |-24| = 24$.',
        },
        {
          variantId: 'q0-2-v2',
          prompt:
            "Знайдіть об'єм паралелепіпеда $V_{\\text{пар.}}$, побудованого на векторах $\\vec{a} = (1; 2; 0)$, $\\vec{b} = (0; 2; 1)$, $\\vec{c} = (3; 0; 2)$.",
          expected: 10,
          placeholder: 'Введіть число',
          explanation:
            'Розкладаємо визначник за першим рядком: $1\\cdot(2\\cdot 2 - 1\\cdot 0) - 2\\cdot(0\\cdot 2 - 1\\cdot 3) + 0 = 4 + 6 = 10$, отже $V_{\\text{пар.}} = 10$.',
        },
      ],
    },
    {
      id: 'q0-3',
      moduleId: 'mod0',
      type: 'numeric',
      prompt:
        "Знайдіть об'єм трикутної піраміди $V_{\\text{пір.}}$, побудованої на векторах $\\vec{a} = (3; 0; 0)$, $\\vec{b} = (0; 4; 0)$, $\\vec{c} = (0; 0; 2)$.",
      inputLabel: '$V_{\\text{пір.}} =$',
      expected: 4,
      placeholder: 'Введіть число',
      checkpoint: {
        label: 'Модуль мішаного добутку $|\\vec{a}\\vec{b}\\vec{c}|$ (до ділення на $6$)',
        placeholder: 'Напр. 24',
        expected: ['24'],
        numericExpected: 24,
        methodErrorHint:
          'Спочатку обчисліть $|\\vec{a}\\vec{b}\\vec{c}| = |3\\cdot 4\\cdot 2| = 24$, а потім поділіть на $6$.',
      },
      explanation:
        'Мішаний добуток дорівнює $3 \\cdot 4 \\cdot 2 = 24$. Для піраміди ділимо на $6$: $V_{\\text{пір.}} = \\frac{24}{6} = 4$.',
      theoryModuleId: 'mod0',
      theoryAnchorId: 'm0-volumes',
      theoryLinkLabel: "Об'єм трикутної піраміди",
      variants: [
        {
          variantId: 'q0-3-v1',
          prompt:
            "Знайдіть об'єм трикутної піраміди $V_{\\text{пір.}}$, побудованої на векторах $\\vec{a} = (2; 0; 0)$, $\\vec{b} = (1; 3; 0)$, $\\vec{c} = (0; -1; 6)$.",
          expected: 6,
          placeholder: 'Введіть число',
          checkpoint: {
            label: 'Модуль мішаного добутку $|\\vec{a}\\vec{b}\\vec{c}|$ (до ділення на $6$)',
            placeholder: 'Напр. 36',
            expected: ['36'],
            numericExpected: 36,
            methodErrorHint:
              'Визначник трикутної матриці дорівнює $2 \\cdot 3 \\cdot 6 = 36$, після чого для піраміди ділимо на $6$.',
          },
          explanation:
            'Визначник дорівнює $2 \\cdot 3 \\cdot 6 = 36$. Об’єм піраміди: $V_{\\text{пір.}} = \\frac{36}{6} = 6$.',
        },
        {
          variantId: 'q0-3-v2',
          prompt:
            "Знайдіть об'єм трикутної піраміди $V_{\\text{пір.}}$, побудованої на векторах $\\vec{a} = (5; 0; 0)$, $\\vec{b} = (0; 3; 0)$, $\\vec{c} = (1; 2; -2)$.",
          expected: 5,
          placeholder: 'Введіть число',
          checkpoint: {
            label: 'Модуль мішаного добутку $|\\vec{a}\\vec{b}\\vec{c}|$ (до ділення на $6$)',
            placeholder: 'Напр. 30',
            expected: ['30'],
            numericExpected: 30,
            methodErrorHint:
              'Визначник дорівнює $5\\cdot 3\\cdot(-2) = -30$, отже модуль $|\\vec{a}\\vec{b}\\vec{c}| = 30$.',
          },
          explanation:
            'Мішаний добуток дорівнює $-30$, тому $|\\vec{a}\\vec{b}\\vec{c}| = 30$, а $V_{\\text{пір.}} = \\frac{30}{6} = 5$.',
        },
      ],
    },
    {
      id: 'q0-4',
      moduleId: 'mod0',
      type: 'numeric',
      prompt:
        'При якому значенні $k$ вектори $\\vec{a} = (1; 0; 2)$, $\\vec{b} = (0; 3; 1)$ і $\\vec{c} = (2; 3; k)$ є компланарними?',
      inputLabel: '$k =$',
      expected: 5,
      placeholder: 'Введіть число',
      checkpoint: {
        label: 'Векторний добуток $\\vec{a} \\times \\vec{b}$ (нормаль до площини векторів $\\vec{a}, \\vec{b}$, допускається колінеарний вектор)',
        placeholder: 'Напр. (-6; -1; 3)',
        expected: ['(-6; -1; 3)'],
        allowCollinear: true,
        methodErrorHint:
          'Для $\\vec{a}=(1;0;2)$ і $\\vec{b}=(0;3;1)$ маємо $\\vec{a}\\times\\vec{b} = (0\\cdot 1 - 2\\cdot 3;\\; 2\\cdot 0 - 1\\cdot 1;\\; 1\\cdot 3 - 0\\cdot 0) = (-6; -1; 3)$. Компланарність означає $(\\vec{a}\\times\\vec{b})\\cdot\\vec{c} = 0$.',
      },
      explanation:
        'Складаємо визначник: $\\begin{vmatrix}1&0&2\\\\0&3&1\\\\2&3&k\\end{vmatrix} = 1(3k-3) + 2(0-6) = 3k - 15 = 0 \\implies k = 5$. (Можна помітити, що $\\vec{c} = 2\\vec{a} + \\vec{b}$, тоді $k = 2\\cdot 2 + 1 = 5$.)',
      theoryModuleId: 'mod0',
      theoryAnchorId: 'm0-coplanar',
      theoryLinkLabel: 'Умова компланарності',
      variants: [
        {
          variantId: 'q0-4-v1',
          prompt:
            'При якому значенні $k$ вектори $\\vec{a} = (1; 2; 0)$, $\\vec{b} = (0; 1; 2)$ і $\\vec{c} = (2; 3; k)$ є компланарними?',
          expected: -2,
          placeholder: 'Введіть число',
          checkpoint: {
            label: 'Векторний добуток $\\vec{a} \\times \\vec{b}$ (допускається колінеарний вектор)',
            placeholder: 'Напр. (4; -2; 1)',
            expected: ['(4; -2; 1)'],
            allowCollinear: true,
            methodErrorHint:
              'Обчисліть $\\vec{a}\\times\\vec{b} = (2\\cdot 2 - 0;\\; 0 - 1\\cdot 2;\\; 1\\cdot 1 - 0) = (4; -2; 1)$, а потім прирівняйте $(4; -2; 1)\\cdot(2; 3; k) = 0$.',
          },
          explanation:
            'Оскільки $\\vec{a}\\times\\vec{b} = (4; -2; 1)$, умова компланарності дає $4\\cdot 2 + (-2)\\cdot 3 + 1\\cdot k = 2 + k = 0 \\implies k = -2$.',
        },
        {
          variantId: 'q0-4-v2',
          prompt:
            'При якому значенні $k$ вектори $\\vec{a} = (2; 1; 0)$, $\\vec{b} = (1; 0; 1)$ і $\\vec{c} = (4; 1; k)$ є компланарними?',
          expected: 2,
          placeholder: 'Введіть число',
          checkpoint: {
            label: 'Векторний добуток $\\vec{a} \\times \\vec{b}$ (допускається колінеарний вектор)',
            placeholder: 'Напр. (1; -2; -1)',
            expected: ['(1; -2; -1)'],
            allowCollinear: true,
            methodErrorHint:
              'Тут $\\vec{a}\\times\\vec{b} = (1\\cdot 1 - 0;\\; 0 - 2\\cdot 1;\\; 2\\cdot 0 - 1\\cdot 1) = (1; -2; -1)$. Далі розв’яжіть $(1; -2; -1)\\cdot(4; 1; k) = 0$.',
          },
          explanation:
            'Маємо $(\\vec{a}\\times\\vec{b})\\cdot\\vec{c} = 1\\cdot 4 - 2\\cdot 1 - 1\\cdot k = 2 - k = 0 \\implies k = 2$ (справді, $\\vec{c} = \\vec{a} + 2\\vec{b}$).',
        },
      ],
    },
    {
      id: 'q0-5',
      moduleId: 'mod0',
      type: 'matching',
      prompt: 'Встановіть відповідність між умовою та геометричним висновком:',
      leftItems: [
        { id: 'l1', text: '$\\vec{a}\\vec{b}\\vec{c} = 0$' },
        { id: 'l2', text: '$\\vec{a}\\vec{b}\\vec{c} > 0$' },
        { id: 'l3', text: '$\\frac{1}{6}|\\vec{a}\\vec{b}\\vec{c}|$' },
        { id: 'l4', text: '$|\\vec{a}\\vec{b}\\vec{c}|$' },
      ],
      rightItems: [
        { id: 'r1', text: "Об'єм паралелепіпеда" },
        { id: 'r2', text: 'Вектори компланарні' },
        { id: 'r3', text: 'Права трійка векторів' },
        { id: 'r4', text: "Об'єм трикутної піраміди" },
      ],
      correctPairs: { l1: 'r2', l2: 'r3', l3: 'r4', l4: 'r1' },
      explanation:
        'Нульовий мішаний добуток означає компланарність; додатний — праву трійку; модуль — $V_{\\text{пар.}}$; шоста частина модуля — $V_{\\text{пір.}}$.',
      theoryModuleId: 'mod0',
      theoryAnchorId: 'm0-volumes',
      theoryLinkLabel: 'Геометричний зміст мішаного добутку',
    },
    {
      id: 'q0-6',
      moduleId: 'mod0',
      type: 'find-error',
      prompt: 'Знайдіть крок із типовою помилкою у розв’язанні студента:',
      problemText:
        "Знайти об'єм піраміди $ABCD$ з вершинами $A(1; 1; 0)$, $B(3; 1; 0)$, $C(1; 4; 0)$, $D(1; 1; 2)$.",
      solutionSteps: [
        {
          id: 'st1',
          stepNum: 'Крок 1',
          text: 'Знаходимо три вектори з вершини $A$: $\\overrightarrow{AB}=(2;0;0)$, $\\overrightarrow{AC}=(0;3;0)$, $\\overrightarrow{AD}=(0;0;2)$.',
        },
        {
          id: 'st2',
          stepNum: 'Крок 2',
          text: 'Обчислюємо мішаний добуток: $\\begin{vmatrix}2&0&0\\\\0&3&0\\\\0&0&2\\end{vmatrix} = 2\\cdot 3\\cdot 2 = 12$.',
        },
        {
          id: 'st3',
          stepNum: 'Крок 3',
          text: "Знаходимо об'єм піраміди: $V_{\\text{пір.}} = \\frac{1}{3}|12| = 4$.",
        },
      ],
      errorStepId: 'st3',
      correction:
        "У формулі об'єму трикутної піраміди стоїть коефіцієнт $\\frac{1}{6}$, а не $\\frac{1}{3}$! Правильна відповідь: $V_{\\text{пір.}} = \\frac{1}{6}\\cdot 12 = 2$.",
      explanation:
        'Часта помилка — плутати $V = \\frac{1}{3}S_{\\triangle}H$ з формулою через мішаний добуток, де вже враховано $S_{\\triangle} = \\frac{1}{2}S_{\\text{пар.}}$, тому коефіцієнт саме $\\frac{1}{6}$.',
      theoryModuleId: 'mod0',
      theoryAnchorId: 'm0-volumes',
      theoryLinkLabel: "Формула об'єму піраміди",
      variants: [
        {
          variantId: 'q0-6-v1',
          prompt: 'Знайдіть крок із типовою помилкою у розв’язанні студента:',
          problemText:
            "Знайти об'єм піраміди $ABCD$ з вершинами $A(1; 1; 1)$, $B(3; 1; 1)$, $C(1; 4; 1)$, $D(1; 1; 3)$.",
          solutionSteps: [
            {
              id: 'st1',
              stepNum: 'Крок 1',
              text: 'Записуємо координати вершин $B, C, D$ у рядки визначника: $(3; 1; 1)$, $(1; 4; 1)$, $(1; 1; 3)$.',
            },
            {
              id: 'st2',
              stepNum: 'Крок 2',
              text: 'Обчислюємо визначник: $3(12 - 1) - 1(3 - 1) + 1(1 - 4) = 33 - 2 - 3 = 28$.',
            },
            {
              id: 'st3',
              stepNum: 'Крок 3',
              text: "Знаходимо об'єм піраміди: $V_{\\text{пір.}} = \\frac{1}{6}|28| = \\frac{14}{3}$.",
            },
          ],
          errorStepId: 'st1',
          correction:
            'У визначник підставляють не координати точок $B, C, D$, а координати трьох ребер зі спільної вершини $A$: $\\overrightarrow{AB}=(2;0;0)$, $\\overrightarrow{AC}=(0;3;0)$, $\\overrightarrow{AD}=(0;0;2)$. Правильний визначник $12$, а $V_{\\text{пір.}} = \\frac{12}{6} = 2$.',
          explanation:
            'Формула $\\frac{1}{6}|\\overrightarrow{AB}\\,\\overrightarrow{AC}\\,\\overrightarrow{AD}|$ вимагає саме векторів-ребер, що виходять з однієї вершини.',
        },
        {
          variantId: 'q0-6-v2',
          prompt: 'Знайдіть крок із помилкою в обчисленні мішаного добутку:',
          problemText:
            'Обчислити мішаний добуток векторів $\\vec{a} = (1; 2; 0)$, $\\vec{b} = (0; 1; 3)$, $\\vec{c} = (2; 0; 1)$ і визначити орієнтацію трійки.',
          solutionSteps: [
            {
              id: 'st1',
              stepNum: 'Крок 1',
              text: 'Складаємо визначник $\\begin{vmatrix}1&2&0\\\\0&1&3\\\\2&0&1\\end{vmatrix}$.',
            },
            {
              id: 'st2',
              stepNum: 'Крок 2',
              text: 'Розкладаємо за 1-м рядком: $1\\cdot(1\\cdot 1 - 3\\cdot 0) + 2\\cdot(0\\cdot 1 - 3\\cdot 2) + 0 = 1 - 12 = -11$.',
            },
            {
              id: 'st3',
              stepNum: 'Крок 3',
              text: 'Оскільки результат від’ємний, трійка ліва і $V_{\\text{пар.}} = 11$.',
            },
          ],
          errorStepId: 'st2',
          correction:
            'При розкладанні визначника за 1-м рядком перед другим доданком має стояти знак «мінус»: $1\\cdot 1 - 2\\cdot(-6) = 1 + 12 = 13$. Насправді трійка права, а $V_{\\text{пар.}} = 13$.',
          explanation:
            'Знаки алгебраїчних доповнень у першому рядку завжди чергуються: $+, -, +$.',
        },
      ],
    },
    {
      id: 'q0-7',
      moduleId: 'mod0',
      type: 'choice',
      prompt: 'Яке значення має мішаний добуток $\\vec{i}\\vec{j}\\vec{k}$ ортів правої декартової системи координат?',
      options: [
        { id: 'a', text: '$0$' },
        { id: 'b', text: '$1$' },
        { id: 'c', text: '$-1$' },
        { id: 'd', text: '$6$' },
      ],
      correctId: 'b',
      explanation:
        'Орти $\\vec{i}=(1;0;0)$, $\\vec{j}=(0;1;0)$, $\\vec{k}=(0;0;1)$ утворюють одиничну матрицю з визначником $1$ — це одиничний куб правої орієнтації.',
      theoryModuleId: 'mod0',
      theoryAnchorId: 'm0-def',
      theoryLinkLabel: 'Означення мішаного добутку',
      variants: [
        {
          variantId: 'q0-7-v1',
          prompt: 'Яке значення має мішаний добуток $\\vec{j}\\vec{i}\\vec{k}$ ортів правої декартової системи координат?',
          options: [
            { id: 'a', text: '$1$' },
            { id: 'b', text: '$0$' },
            { id: 'c', text: '$-1$' },
            { id: 'd', text: '$-6$' },
          ],
          correctId: 'c',
          explanation:
            'Перестановка $\\vec{i}$ та $\\vec{j}$ змінює знак одиничного визначника: $\\vec{j}\\vec{i}\\vec{k} = -\\vec{i}\\vec{j}\\vec{k} = -1$ (ліва трійка).',
        },
        {
          variantId: 'q0-7-v2',
          prompt: 'Яке значення має мішаний добуток $\\vec{k}\\vec{i}\\vec{j}$ ортів правої декартової системи координат?',
          options: [
            { id: 'a', text: '$1$' },
            { id: 'b', text: '$-1$' },
            { id: 'c', text: '$0$' },
            { id: 'd', text: '$3$' },
          ],
          correctId: 'a',
          explanation:
            '$(\\vec{k}, \\vec{i}, \\vec{j})$ — це циклічна перестановка правої трійки $(\\vec{i}, \\vec{j}, \\vec{k})$, тому $\\vec{k}\\vec{i}\\vec{j} = \\vec{i}\\vec{j}\\vec{k} = 1$.',
        },
      ],
    },
    {
      id: 'q0-8',
      moduleId: 'mod0',
      type: 'choice',
      prompt:
        'Без обчислень, лише за 3D-зображенням трьох векторів $\\vec{a}, \\vec{b}, \\vec{c}$, визначте їхній мішаний добуток $\\vec{a}\\vec{b}\\vec{c}$:',
      visual: {
        dimension: '3d',
        caption: 'Поверніть 3D-сцену та оцініть взаємне розташування векторів a, b, c.',
        scene: { kind: '3d-parallelepiped', a: [2, 1, 0], b: [0, 2, 0], c: [2, 3, 0], mode: 'coplanar' },
      },
      options: [
        { id: 'a', text: '$\\vec{a}\\vec{b}\\vec{c} > 0$ (права некомпланарна трійка)' },
        { id: 'b', text: '$\\vec{a}\\vec{b}\\vec{c} < 0$ (ліва некомпланарна трійка)' },
        { id: 'c', text: '$\\vec{a}\\vec{b}\\vec{c} = 0$ (усі три вектори компланарні)' },
        { id: 'd', text: 'Знак неможливо визначити за геометричним розташуванням' },
      ],
      correctId: 'c',
      explanation:
        'На 3D-сцені всі три вектори лежать в одній площині $Oxy$ (паралелепіпед виродився в плоску фігуру), отже їхній мішаний добуток дорівнює $0$.',
      theoryModuleId: 'mod0',
      theoryAnchorId: 'm0-coplanar',
      theoryLinkLabel: 'Умова компланарності',
      variants: [
        {
          variantId: 'q0-8-v1',
          prompt:
            'Без обчислення визначника, за орієнтацією трьох ребер на 3D-сцені ($\\vec{a}$ уздовж $+Ox$, $\\vec{b}$ уздовж $+Oy$, $\\vec{c}$ уздовж $+Oz$), визначте знак мішаного добутку $\\vec{a}\\vec{b}\\vec{c}$:',
          visual: {
            dimension: '3d',
            caption: 'Оцініть орієнтацію трійки векторів (a, b, c) за правилом правої руки.',
            scene: { kind: '3d-parallelepiped', a: [3, 0, 0], b: [0, 2, 0], c: [0, 0, 2], mode: 'parallelepiped' },
          },
          options: [
            { id: 'a', text: '$\\vec{a}\\vec{b}\\vec{c} > 0$ (права трійка)' },
            { id: 'b', text: '$\\vec{a}\\vec{b}\\vec{c} < 0$ (ліва трійка)' },
            { id: 'c', text: '$\\vec{a}\\vec{b}\\vec{c} = 0$ (компланарні)' },
            { id: 'd', text: 'Об’єм дорівнює $1$' },
          ],
          correctId: 'a',
          explanation:
            'Вектори співнапрямлені з додатною правою трійкою осей $(+Ox, +Oy, +Oz)$, тому $\\vec{a}\\times\\vec{b}$ дивиться вгору (уздовж $\\vec{c}$), і $\\vec{a}\\vec{b}\\vec{c} > 0$.',
        },
        {
          variantId: 'q0-8-v2',
          prompt:
            'Без обчислення визначника, за 3D-сценою (вектор $\\vec{a}$ уздовж $+Oy$, $\\vec{b}$ уздовж $+Ox$, $\\vec{c}$ уздовж $+Oz$), визначте знак мішаного добутку $\\vec{a}\\vec{b}\\vec{c}$:',
          visual: {
            dimension: '3d',
            caption: 'Зверніть увагу на порядок векторів a (на Oy) та b (на Ox) за правилом правої руки.',
            scene: { kind: '3d-parallelepiped', a: [0, 3, 0], b: [2, 0, 0], c: [0, 0, 2], mode: 'parallelepiped' },
          },
          options: [
            { id: 'a', text: '$\\vec{a}\\vec{b}\\vec{c} = 0$ (компланарні)' },
            { id: 'b', text: '$\\vec{a}\\vec{b}\\vec{c} > 0$ (права трійка)' },
            { id: 'c', text: 'Трійка права, бо всі координати додатні' },
            { id: 'd', text: '$\\vec{a}\\vec{b}\\vec{c} < 0$ (ліва трійка)' },
          ],
          correctId: 'd',
          explanation:
            'Обертання від $\\vec{a}$ ($+Oy$) до $\\vec{b}$ ($+Ox$) за правилом правої руки спрямовує $\\vec{a}\\times\\vec{b}$ вниз ($-Oz$), протилежно до $\\vec{c}$, отже $\\vec{a}\\vec{b}\\vec{c} < 0$ (ліва трійка).',
        },
      ],
    },
    {
      id: 'q0-9',
      moduleId: 'mod0',
      type: 'numeric',
      prompt:
        "Знайдіть об'єм трикутної піраміди $ABCD$ з вершинами $A(1; 0; 2)$, $B(4; 0; 2)$, $C(1; 2; 2)$, $D(2; 1; 6)$.",
      inputLabel: '$V_{\\text{пір.}} =$',
      expected: 4,
      placeholder: 'Введіть число',
      checkpoint: {
        label: 'Модуль мішаного добутку $\\left|\\overrightarrow{AB}\\,\\overrightarrow{AC}\\,\\overrightarrow{AD}\\right|$',
        placeholder: 'Напр. 24',
        expected: ['24'],
        numericExpected: 24,
        methodErrorHint:
          'Знайдіть ребра з вершини $A$: $\\overrightarrow{AB}=(3;0;0)$, $\\overrightarrow{AC}=(0;2;0)$, $\\overrightarrow{AD}=(1;1;4)$. Визначник цієї трикутної матриці дорівнює $3\\cdot 2\\cdot 4 = 24$.',
      },
      explanation:
        'Маємо $\\overrightarrow{AB}=(3;0;0)$, $\\overrightarrow{AC}=(0;2;0)$, $\\overrightarrow{AD}=(1;1;4)$. Визначник дорівнює $3\\cdot 2\\cdot 4 = 24$, тому $V_{\\text{пір.}} = \\frac{24}{6} = 4$.',
      theoryModuleId: 'mod0',
      theoryAnchorId: 'm0-volumes',
      theoryLinkLabel: "Об'єм піраміди за 4 вершинами",
      variants: [
        {
          variantId: 'q0-9-v1',
          prompt:
            "Знайдіть об'єм трикутної піраміди $ABCD$ з вершинами $A(0; 1; -1)$, $B(2; 1; -1)$, $C(0; 4; -1)$, $D(1; 2; 4)$.",
          expected: 5,
          placeholder: 'Введіть число',
          checkpoint: {
            label: 'Модуль мішаного добутку $\\left|\\overrightarrow{AB}\\,\\overrightarrow{AC}\\,\\overrightarrow{AD}\\right|$',
            placeholder: 'Напр. 30',
            expected: ['30'],
            numericExpected: 30,
            methodErrorHint:
              'Ребра з вершини $A$: $\\overrightarrow{AB}=(2;0;0)$, $\\overrightarrow{AC}=(0;3;0)$, $\\overrightarrow{AD}=(1;1;5)$, отже $|\\det| = 2\\cdot 3\\cdot 5 = 30$.',
          },
          explanation:
            'Знаходимо $\\overrightarrow{AB}=(2;0;0)$, $\\overrightarrow{AC}=(0;3;0)$, $\\overrightarrow{AD}=(1;1;5)$. Визначник $2\\cdot 3\\cdot 5 = 30$, звідки $V_{\\text{пір.}} = \\frac{30}{6} = 5$.',
        },
        {
          variantId: 'q0-9-v2',
          prompt:
            "Знайдіть об'єм трикутної піраміди $ABCD$ з вершинами $A(2; -1; 0)$, $B(5; -1; 0)$, $C(2; 3; 0)$, $D(3; 1; 3)$.",
          expected: 6,
          placeholder: 'Введіть число',
          checkpoint: {
            label: 'Модуль мішаного добутку $\\left|\\overrightarrow{AB}\\,\\overrightarrow{AC}\\,\\overrightarrow{AD}\\right|$',
            placeholder: 'Напр. 36',
            expected: ['36'],
            numericExpected: 36,
            methodErrorHint:
              'Ребра з вершини $A$: $\\overrightarrow{AB}=(3;0;0)$, $\\overrightarrow{AC}=(0;4;0)$, $\\overrightarrow{AD}=(1;2;3)$, тому $|\\det| = 3\\cdot 4\\cdot 3 = 36$.',
          },
          explanation:
            'Маємо $\\overrightarrow{AB}=(3;0;0)$, $\\overrightarrow{AC}=(0;4;0)$, $\\overrightarrow{AD}=(1;2;3)$. Визначник $3\\cdot 4\\cdot 3 = 36$, отже $V_{\\text{пір.}} = \\frac{36}{6} = 6$.',
        },
      ],
    },
  ],
};
