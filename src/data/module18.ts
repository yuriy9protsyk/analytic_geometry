import type { CourseModule } from '../types/course';

export const module18: CourseModule = {
  id: 'mod18',
  code: 'Лекція 9',
  shortTitle: 'Криві 2-го порядку',
  title: 'Лекція 9. Криві другого порядку',
  subtitle:
    'Конічні перерізи, еліпс, гіпербола, парабола, ексцентриситет і директриси, полярні рівняння, дотичні та оптичні властивості',
  intro:
    'Матеріал за конспектом **Лекції 9** (лектор — проф. Ільків В. С., доктор фіз.-мат. наук): перетини кругового конуса площиною, геометричні означення й канонічні рівняння еліпса, гіперболи та параболи, фокальні радіуси, асимптоти і спряжена гіпербола, ексцентриситет $\\varepsilon$, директриси, полярні рівняння (зокрема лівої вітки $W_1$ гіперболи), рівняння дотичних, оптичні властивості та Теорема 2 про еквівалентність конічним перерізам.',
  prerequisites: ['mod15', 'mod17'],
  entryCheck: [
    {
      id: 'ec-m18-1',
      prompt: 'За якою формулою обчислюється відстань $r = |FM|$ між двома точками $F(x_1; y_1)$ і $M(x; y)$ на площині (Лекція 5)?',
      options: [
        { id: 'a', text: '$r = \\sqrt{(x - x_1)^2 + (y - y_1)^2}$' },
        { id: 'b', text: '$r = |x - x_1| + |y - y_1|$' },
        { id: 'c', text: '$r = (x - x_1)^2 + (y - y_1)^2$' },
      ],
      correctId: 'a',
      explanation:
        'Формула відстані між точками площини лежить в основі виведення канонічних рівнянь еліпса, гіперболи та параболи з їхніх фокальних означень.',
      recommendedModuleId: 'mod15',
    },
    {
      id: 'ec-m18-2',
      prompt: 'Який зв’язок між декартовими $(x; y)$ і полярними $(\\rho; \\varphi)$ координатами точки на площині (Лекція 5)?',
      options: [
        { id: 'a', text: '$x = \\rho\\cos\\varphi,\\quad y = \\rho\\sin\\varphi$' },
        { id: 'b', text: '$x = \\rho\\sin\\varphi,\\quad y = \\rho\\cos\\varphi$' },
        { id: 'c', text: '$x = \\rho + \\cos\\varphi,\\quad y = \\rho + \\sin\\varphi$' },
      ],
      correctId: 'a',
      explanation:
        'Заміна $x = \\rho\\cos\\varphi$, $y = \\rho\\sin\\varphi$ дає полярне рівняння кола $\\rho = R$ та допомагає записати полярне рівняння конічних перерізів (5).',
      recommendedModuleId: 'mod15',
    },
  ],
  theoryBlocks: [
    {
      id: 'm18-ellipse',
      number: '9.1',
      title: 'Конічні перерізи та еліпс (Означення 1–4, Зауваження 1)',
      paragraphs: [
        '**Конічні перерізи (слайд 2).** Криві другого порядку (еліпс, гіпербола, парабола) історично вводяться як перетини кругового конуса площинами, що **не проходять через його вершину**.',
        '**Означення 1–2 (еліпс, фокальні радіуси).** **Еліпсом** називається геометричне місце точок площини, для яких сума відстаней до двох фіксованих точок (**фокусів**) $F_1$ і $F_2$ стала й дорівнює додатному числу $2a$: $r_1 + r_2 = 2a$. Вектори $\\vec{r}_1 = \\overrightarrow{F_1M}$, $\\vec{r}_2 = \\overrightarrow{F_2M}$ називаються **фокальними радіус-векторами**, а числа $r_1, r_2$ — **фокальними радіусами** точки $M(x, y)$.',
        '**Зауваження 1 (граничні випадки).** Нехай відстань між фокусами $F_1(-c, 0)$ і $F_2(c, 0)$ дорівнює $2c$. Якщо $2c = 0$ (фокуси збігаються) — еліпс є **колом**; якщо $2c = 2a$ — **відрізком** $F_1F_2$; якщо $2c > 2a$ — **порожньою множиною** $\\varnothing$.',
        '**Означення 3–4 (канонічне рівняння та елементи).** При $c < a$ вводимо $b^2 = a^2 - c^2$ і отримуємо канонічне рівняння еліпса (2). Величини $a$ та $b$ — **велика та мала півосі**; точки $A(-a, 0)$, $B(0, b)$, $C(a, 0)$, $D(0, -b)$ — **вершини**; $O(0, 0)$ — **центр**; осі $Ox, Oy$ — **головні осі** еліпса.',
      ],
      formulas: [
        {
          id: 'm18-f-ellipse-eq',
          label: 'Канонічне рівняння еліпса (2) і зв’язок півосей',
          latex: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1, \\qquad b^2 = a^2 - c^2 \\quad (c < a).',
        },
        {
          id: 'm18-f-ellipse-radii',
          label: 'Фокальні радіуси еліпса',
          latex: 'r_1 = a + \\frac{c}{a}x, \\qquad r_2 = a - \\frac{c}{a}x \\qquad (r_1 + r_2 = 2a).',
        },
      ],
      properties: [
        {
          id: 'm18-p-ellipse-trap',
          marker: 'Пастка:',
          text: 'Для еліпса **найбільшим** із чисел $(a, b, c)$ є піввісь $a$ (коли фокуси на $Ox$): $a^2 = b^2 + c^2$, тому $b^2 = a^2 - c^2$!',
          highlight: true,
        },
      ],
      proof: {
        title: 'Виведення канонічного рівняння (2) та формул фокальних радіусів',
        paragraphs: [
          'Оскільки $\\vec{r}_1 = (x+c, y)$ і $\\vec{r}_2 = (x-c, y)$ (1), маємо $r_1^2 = (x+c)^2 + y^2$, $r_2^2 = (x-c)^2 + y^2$. Умова $r_1 + r_2 = 2a$ дає $\\sqrt{(x+c)^2+y^2} = 2a - \\sqrt{(x-c)^2+y^2}$.',
          'Підносимо до квадрату: $x^2 + 2cx + c^2 + y^2 = 4a^2 - 4a\\sqrt{(x-c)^2+y^2} + x^2 - 2cx + c^2 + y^2$, звідки $\\frac{cx}{a} - a = -r_2$, тобто $r_2 = a - \\frac{c}{a}x$.',
          'Повторно підносимо до квадрату: $\\frac{c^2x^2}{a^2} - 2cx + a^2 = x^2 - 2cx + c^2 + y^2 \\implies x^2(1 - c^2/a^2) + y^2 = a^2 - c^2$. Поділивши на $a^2 - c^2 = b^2$, отримуємо $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$.',
        ],
        formulas: [
          {
            id: 'm18-pf-ellipse-r1',
            label: 'Швидке доведення формули фокального радіуса (слайд 5)',
            latex:
              'r_1 = \\frac{1}{2}\\bigl((r_1+r_2)+(r_1-r_2)\\bigr) = \\frac{r_1+r_2}{2} + \\frac{r_1^2-r_2^2}{2(r_1+r_2)} = \\frac{2a}{2} + \\frac{4cx}{4a} = a + \\frac{c}{a}x.',
          },
        ],
      },
    },
    {
      id: 'm18-hyperbola',
      number: '9.2',
      title: 'Гіпербола: рівняння, фокальні радіуси, асимптоти та спряжена гіпербола (Означення 5–8)',
      paragraphs: [
        '**Означення 5–6 (гіпербола).** **Гіперболою** називається геометричне місце точок площини, для яких абсолютна величина різниці відстаней до фокусів $F_1(-c, 0)$ і $F_2(c, 0)$ стала: $|r_1 - r_2| = 2a$ ($c > a$). Покладаючи $b^2 = c^2 - a^2$, дістаємо **канонічне рівняння гіперболи** (3).',
        '**Означення 7 (елементи та асимптоти).** $a$ — **дійсна піввісь**, $b$ — **уявна піввісь**, $A(-a, 0)$ і $B(a, 0)$ — **вершини**, $O(0, 0)$ — **центр**, $Ox, Oy$ — **осі симетрії**. Крива складається з двох необмежених віток: лівої $W_1$ ($x \\le -a$) та правої $W_2$ ($x \\ge a$), і має дві асимптоти $OM: y = \\frac{b}{a}x$ і $ON: y = -\\frac{b}{a}x$.',
        '**Означення 8 (спряжена гіпербола).** Гіпербола $\\frac{y^2}{b^2} - \\frac{x^2}{a^2} = 1$ називається **спряженою** до гіперболи (3). Вона має ті самі асимптоти $y = \\pm\\frac{b}{a}x$, але її дійсні вершини лежать на осі $Oy$ у точках $(0; \\pm b)$.',
      ],
      formulas: [
        {
          id: 'm18-f-hyp-eq',
          label: 'Канонічне рівняння гіперболи (3) і асимптоти',
          latex:
            '\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1, \\qquad b^2 = c^2 - a^2 \\quad (c > a), \\qquad y = \\pm\\frac{b}{a}x.',
        },
        {
          id: 'm18-f-hyp-radii',
          label: 'Фокальні радіуси гіперболи (слайд 7)',
          latex:
            'r_1 = \\begin{cases} a + \\frac{c}{a}x, & x > 0, \\\\ -a - \\frac{c}{a}x, & x < 0, \\end{cases} \\qquad r_2 = \\begin{cases} -a + \\frac{c}{a}x, & x > 0, \\\\ a - \\frac{c}{a}x, & x < 0. \\end{cases}',
        },
      ],
      properties: [
        {
          id: 'm18-p-hyp-trap',
          marker: 'Пастка:',
          text: 'У гіперболи **найбільшим** завжди є число $c$ ($c^2 = a^2 + b^2$), причому $a$ може бути меншим за $b$! Не плутайте з еліпсом ($c^2 = a^2 - b^2$).',
          highlight: true,
        },
      ],
      proof: {
        title: 'Виведення (3) та уточнене доведення асимптот (слайд 8)',
        paragraphs: [
          'Із $r_1 = r_2 \\pm 2a$ після піднесення до квадрату дістаємо $\\frac{cx}{a} - a = \\pm\\sqrt{(x-c)^2 + y^2}$, а після другого піднесення — $x^2\\frac{c^2 - a^2}{a^2} - y^2 = c^2 - a^2$. Позначивши $b^2 = c^2 - a^2$, маємо (3).',
          'Для першої чверті ($x \\ge a$, $y \\ge 0$) на слайді 8 показано відношення: $\\lim_{x\\to+\\infty}\\frac{y(x)}{(b/a)x} = \\lim_{x\\to+\\infty}\\sqrt{1 - (a/x)^2} = 1$. **Важливе уточнення:** саме відношення $\\to 1$ ще не гарантує, що різниця $\\to 0$; суворо нульова вертикальна відстань випливає з домноження на спряжений вираз:',
        ],
        formulas: [
          {
            id: 'm18-pf-hyp-asymp',
            label: 'Точна границя різниці (суворий доказ асимптоти)',
            latex:
              '\\lim_{x\\to+\\infty}\\left(\\frac{b}{a}\\sqrt{x^2-a^2} - \\frac{b}{a}x\\right) = \\lim_{x\\to+\\infty}\\frac{b}{a}\\cdot\\frac{(x^2-a^2)-x^2}{\\sqrt{x^2-a^2}+x} = \\lim_{x\\to+\\infty}\\frac{-ab}{\\sqrt{x^2-a^2}+x} = 0.',
          },
        ],
      },
    },
    {
      id: 'm18-parabola',
      number: '9.3',
      title: 'Парабола: означення, фокус, директриса та параметр (Означення 9–10)',
      paragraphs: [
        '**Означення 9.** **Параболою** називається геометричне місце точок площини, відстань від яких до фіксованої точки $F$ (**фокуса**) дорівнює відстані до фіксованої прямої $D$ (**директриси**): $r = d$. Відстань $p > 0$ від фокуса до директриси називається **параметром параболи**.',
        '**Означення 10 (канонічне рівняння).** Якщо $Ox \\perp D$, вершина лежить у початку координат $O(0, 0)$, фокус має координати $F(p/2, 0)$, а директриса задається рівнянням $D: x = -p/2$, то отримуємо **канонічне рівняння параболи** (4): $y^2 = 2px$. Вісь $Ox$ — **вісь симетрії**, $O$ — **вершина**.',
        'Рівняння $y^2 = -2px$ задає параболу, симетричну до (4) відносно осі $Oy$ (відкривається вліво, фокус $F(-p/2, 0)$, директриса $x = p/2$).',
      ],
      formulas: [
        {
          id: 'm18-f-parabola',
          label: 'Канонічне рівняння параболи (4), фокус, директриса і фокальний радіус',
          latex:
            'y^2 = 2px, \\qquad F\\left(\\frac{p}{2};\\, 0\\right), \\qquad D:\\; x = -\\frac{p}{2}, \\qquad r = d = x + \\frac{p}{2}.',
        },
      ],
      properties: [
        {
          id: 'm18-p-parab-trap',
          marker: 'Пастка:',
          text: 'У записі $y^2 = 8x$ параметр $p$ дорівнює **4** (адже $2p = 8$), а координата фокуса $p/2 = 2$, не $8$ і не $4$!',
          highlight: true,
        },
      ],
      proof: {
        title: 'Виведення канонічного рівняння параболи (слайди 9–10)',
        paragraphs: [
          'Для точки $M(x, y)$ маємо $\\vec{r} = \\overrightarrow{FM} = (x - p/2, y)$ і відстань до директриси $x = -p/2$, рівну $d = x + p/2$ (для $x \\ge -p/2$).',
          'З умови $r = d$ підносимо обидві частини до квадрату:',
        ],
        formulas: [
          {
            id: 'm18-pf-parabola',
            label: 'Алгебричне перетворення',
            latex:
              '\\left(x - \\frac{p}{2}\\right)^2 + y^2 = \\left(x + \\frac{p}{2}\\right)^2 \\iff x^2 - px + \\frac{p^2}{4} + y^2 = x^2 + px + \\frac{p^2}{4} \\iff y^2 = 2px.',
          },
        ],
      },
    },
    {
      id: 'm18-eccentricity-polar',
      number: '9.4',
      title: 'Ексцентриситет, директриси та полярні рівняння кривих (Означення 11–15, Теорема 1)',
      paragraphs: [
        '**Означення 11–12.** **Ексцентриситетом** еліпса або гіперболи називається число $\\varepsilon = \\frac{c}{a}$. **Директрисами** називаються вертикальні прямі $D_1: x = -\\frac{a}{\\varepsilon}$ та $D_2: x = \\frac{a}{\\varepsilon}$.',
        'Для **еліпса** $\\varepsilon = \\sqrt{1 - b^2/a^2} < 1$ (окремий випадок — **коло**: $a = b$, $\\varepsilon = 0$, директрис немає; сам еліпс лежить між директрисами, бо $a/\\varepsilon > a$). Для **гіперболи** $\\varepsilon = \\sqrt{1 + b^2/a^2} > 1$ (директриси лежать між вітками, бо $a/\\varepsilon < a$). Для **параболи** (Зауваження 1) $r = d \\implies \\varepsilon = r/d = 1$.',
        '**Теорема 1 (директоріальна властивість).** Для довільної точки $M(x, y)$ еліпса або гіперболи відношення фокального радіуса до відстані до відповідної директриси є сталим і дорівнює ексцентриситету: $\\frac{r_1}{d_1} = \\frac{r_2}{d_2} = \\varepsilon$.',
        '**Означення 13–15 (полярні рівняння).** Для кола $x^2 + y^2 = R^2$ підстановка $x = \\rho\\cos\\varphi$, $y = \\rho\\sin\\varphi$ дає $\\rho = R$. Якщо полюс розмістити у фокусі $F$, а полярну вісь спрямувати вздовж $Ox$, то через **фокальний параметр** $p = |FS| = b^2/a$ (відрізок, перпендикулярний до $Ox$ у фокусі) отримуємо єдине полярне рівняння (5) для еліпса, параболи та правої вітки $W_2$ гіперболи, а також окреме рівняння для лівої вітки $W_1$ гіперболи.',
      ],
      formulas: [
        {
          id: 'm18-f-ecc-dir',
          label: 'Ексцентриситет, директриси та Теорема 1',
          latex:
            '\\varepsilon = \\frac{c}{a}, \\qquad D_{1,2}:\\; x = \\pm\\frac{a}{\\varepsilon}, \\qquad \\frac{r_1}{d_1} = \\frac{r_2}{d_2} = \\varepsilon.',
        },
        {
          id: 'm18-f-polar',
          label: 'Полярне рівняння (5) і ліва вітка W₁ гіперболи',
          latex:
            '\\rho = R; \\qquad \\rho = \\frac{p}{1 - \\varepsilon\\cos\\varphi}; \\qquad W_1:\\; \\rho = \\frac{-p}{1 + \\varepsilon\\cos\\varphi} \\quad \\left(p = \\frac{b^2}{a}\\right).',
        },
      ],
      properties: [
        {
          id: 'm18-p-polar-sign',
          marker: 'Увага:',
          text: 'Для правої вітки $W_2$ гіперболи $\\rho = \\frac{p}{1 - \\varepsilon\\cos\\varphi} > 0$ при $1 - \\varepsilon\\cos\\varphi > 0$. Для лівої вітки $W_1$ формула $\\rho = \\frac{-p}{1 + \\varepsilon\\cos\\varphi}$ дає $\\rho > 0$, коли $1 + \\varepsilon\\cos\\varphi < 0$ (тобто $\\cos\\varphi < -1/\\varepsilon$).',
          highlight: true,
        },
      ],
      proof: {
        title: 'Виведення полярних рівнянь (5) і лівої вітки W₁ (слайди 12–13)',
        paragraphs: [
          'Для еліпса з полюсом у лівому фокусі $F_1$ і директрисою $D_1$ маємо $p = \\varepsilon\\left(\\frac{a}{\\varepsilon} - c\\right) = a - c\\varepsilon = \\frac{a^2 - c^2}{a} = \\frac{b^2}{a}$. Для гіперболи з полюсом у правому фокусі $F_2$ і правою директрисою $D_2$ ($x = a/\\varepsilon < c$): $p = \\varepsilon\\left(c - \\frac{a}{\\varepsilon}\\right) = c\\varepsilon - a = \\frac{b^2}{a} > 0$.',
          'За Теоремою 1: $\\rho = |FM| = \\varepsilon|MP| = \\varepsilon\\left(\\frac{p}{\\varepsilon} + \\rho\\cos\\varphi\\right) = p + \\varepsilon\\rho\\cos\\varphi \\implies \\rho(1 - \\varepsilon\\cos\\varphi) = p$. Для лівої вітки $W_1$ ($x < -a$): $\\rho = \\varepsilon(-\\rho\\cos\\varphi - p/\\varepsilon) = -\\varepsilon\\rho\\cos\\varphi - p$.',
        ],
        formulas: [
          {
            id: 'm18-pf-polar',
            label: 'Розв’язання відносно ρ для W₂ та W₁',
            latex:
              '\\rho = \\frac{p}{1 - \\varepsilon\\cos\\varphi} \\qquad \\text{і} \\qquad \\rho = \\frac{-p}{1 + \\varepsilon\\cos\\varphi}.',
          },
        ],
      },
      interactiveLabId: 'm18-conic-ecc-lab',
      mission: {
        id: 'mis-m18-circle',
        title: 'Місія: перетвори еліпс на коло (ε = 0)',
        description:
          'У режимі «Еліпс» вирівняйте півосі a і b так, щоб ексцентриситет ε став рівним 0 і директриси зникли.',
        conditions: {
          mode: { modeEquals: 'ellipse' },
          isCircle: { equals: 1 },
        },
        successMessage:
          'Точно! При a = b фокуси збігаються (c = 0), ε = 0, а еліпс перетворюється на коло ρ = R без директрис.',
      },
    },
    {
      id: 'm18-tangents-optics',
      number: '9.5',
      title: 'Дотичні, оптичні властивості та Теорема 2 (Означення 16–17)',
      paragraphs: [
        '**Означення 16–17 (рівняння дотичних).** Щоб записати дотичну до канонічної кривої другого порядку в точці дотику $M_0(x_0, y_0)$, що лежить на кривій, діє універсальне правило заміни: $x^2 \\to x_0x$, $y^2 \\to y_0y$, $2x \\to x_0 + x$.',
        '**Оптичні властивості (слайди 15–16).** Якщо $LP$ — дотична в точці $M_0(x_0, y_0)$: (1) для **еліпса** $\\angle LM_0F_1 = \\angle PM_0F_2$ — промінь із фокуса $F_1$ відбивається точно в інший фокус $F_2$; (2) для **гіперболи** $\\angle LM_0F_1 = \\angle PM_0F_2$ — промінь із фокуса $F_2$ відбивається так, ніби виходить із $F_1$ (протилежно до $F_1$); (3) для **параболи** $\\angle LM_0F = \\angle PM_0Q$ — промінь із фокуса $F$ відбивається паралельно осі симетрії $Ox$ (принцип прожекторів і супутникових антен).',
        '**Теорема 2 (еквівалентність конічним перерізам).** Для будь-якого еліпса, гіперболи або параболи $L$ існують круговий конус $K$ і площина $\\pi$ такі, що перетин $K \\cap \\pi$ збігається з кривою $L$.',
      ],
      formulas: [
        {
          id: 'm18-f-tangents',
          label: 'Рівняння дотичних у точці M₀(x₀, y₀)',
          latex:
            '\\text{Еліпс: } \\frac{x_0x}{a^2} + \\frac{y_0y}{b^2} = 1; \\qquad \\text{Гіпербола: } \\frac{x_0x}{a^2} - \\frac{y_0y}{b^2} = 1; \\qquad \\text{Парабола: } y_0y = p(x_0 + x).',
        },
        {
          id: 'm18-f-optics',
          label: 'Оптичні співвідношення кутів із дотичною LP',
          latex:
            '\\text{Еліпс / гіпербола: } \\angle LM_0F_1 = \\angle PM_0F_2; \\qquad \\text{Парабола: } \\angle LM_0F = \\angle PM_0Q.',
        },
      ],
      properties: [
        {
          id: 'm18-p-tan-trap',
          marker: 'Пастка:',
          text: 'Формула $\\frac{x_0x}{a^2} \\pm \\frac{y_0y}{b^2} = 1$ задає **дотичну** лише тоді, коли точка $M_0(x_0, y_0)$ **лежить на самій кривій**! Якщо $M_0$ поза кривою, це вже не дотична, а поляра.',
          highlight: true,
        },
      ],
      proof: {
        title: 'Виведення рівняння дотичної до еліпса (слайд 14)',
        paragraphs: [
          'Виражаємо гілки еліпса явно: $y = \\pm b\\sqrt{1 - x^2/a^2}$. Диференціюємо: $y\' = \\mp\\frac{xb}{a^2\\sqrt{1 - x^2/a^2}} = -\\frac{xb^2}{a^2y}$ (оскільки $\\pm b\\sqrt{1 - x^2/a^2} = y$).',
          'Підставляємо похідну в рівняння дотичної $y - y_0 = y\'(x_0)(x - x_0)$ і враховуємо рівність $\\frac{x_0^2}{a^2} + \\frac{y_0^2}{b^2} = 1$:',
        ],
        formulas: [
          {
            id: 'm18-pf-tangent',
            label: 'Спрощення через належність M₀ еліпсу',
            latex:
              'y - y_0 = -\\frac{x_0b^2}{a^2y_0}(x - x_0) \\iff \\frac{y_0y}{b^2} - \\frac{y_0^2}{b^2} = -\\frac{x_0x}{a^2} + \\frac{x_0^2}{a^2} \\iff \\frac{x_0x}{a^2} + \\frac{y_0y}{b^2} = 1.',
          },
        ],
      },
      interactiveLabId: 'm18-tangent-lab',
      mission: {
        id: 'mis-m18-ellipse-vertex',
        title: 'Місія: спіймай вертикальну дотичну у вершині',
        description:
          'Перетягніть точку дотику M₀ еліпса x²/25 + y²/9 = 1 в одну з вершин на осі Ox так, щоб дотична стала вертикальною (x = ±5).',
        conditions: {
          isVertex: { equals: 1 },
        },
        successMessage:
          'Чудово! У вершині (±5; 0) маємо y₀ = 0, дотична набуває вигляду ±5x/25 = 1, тобто вертикальна пряма x = ±5, а r₁ + r₂ все одно дорівнює 10.',
      },
    },
  ],
  cheatSheet: [
    {
      id: 'm18-cs1',
      given: 'Еліпс (сума відстаней r₁ + r₂ = 2a)',
      formulaLatex: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1, \\; b^2 = a^2 - c^2, \\; r_{1,2} = a \\pm \\frac{c}{a}x',
      tip: 'c < a, ε = c/a < 1; коло при a = b (ε = 0)',
      anchorId: 'm18-ellipse',
    },
    {
      id: 'm18-cs2',
      given: 'Гіпербола (різниця |r₁ − r₂| = 2a)',
      formulaLatex: '\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1, \\; b^2 = c^2 - a^2, \\; y = \\pm\\frac{b}{a}x',
      tip: 'c > a, ε = c/a > 1; спряжена: y²/b² − x²/a² = 1',
      anchorId: 'm18-hyperbola',
    },
    {
      id: 'm18-cs3',
      given: 'Парабола (r = d)',
      formulaLatex: 'y^2 = 2px, \\; F(p/2; 0), \\; D:\\, x = -p/2, \\; r = x + p/2',
      tip: 'Параметр p — відстань від фокуса до директриси; ε = 1',
      anchorId: 'm18-parabola',
    },
    {
      id: 'm18-cs4',
      given: 'Директриси та Теорема 1',
      formulaLatex: 'D_{1,2}:\\, x = \\pm\\frac{a}{\\varepsilon}, \\qquad \\frac{r_1}{d_1} = \\frac{r_2}{d_2} = \\varepsilon',
      tip: 'Еліпс — між директрисами; директриси — між вітками гіперболи',
      anchorId: 'm18-eccentricity-polar',
    },
    {
      id: 'm18-cs5',
      given: 'Полярні рівняння (фокус у полюсі)',
      formulaLatex: '\\rho = \\frac{p}{1 - \\varepsilon\\cos\\varphi}, \\quad W_1:\\, \\rho = \\frac{-p}{1 + \\varepsilon\\cos\\varphi}',
      tip: 'Фокальний параметр p = b²/a (для кола ρ = R)',
      anchorId: 'm18-eccentricity-polar',
    },
    {
      id: 'm18-cs6',
      given: 'Дотичні у точці M₀(x₀, y₀)',
      formulaLatex: '\\frac{x_0x}{a^2} \\pm \\frac{y_0y}{b^2} = 1; \\qquad y_0y = p(x_0 + x)',
      tip: 'Знак «+» — еліпс, «−» — гіпербола; заміна x² → x₀x',
      anchorId: 'm18-tangents-optics',
    },
  ],
  examples: [
    {
      id: 'ex-18-1-basic',
      subtopicId: '9.1',
      subtopicTitle: 'Еліпс та фокальні радіуси',
      level: 'basic',
      title: 'Півосі, фокуси та фокальні радіуси еліпса',
      statement:
        'Дано еліпс $\\frac{x^2}{25} + \\frac{y^2}{9} = 1$. Знайдіть піввісь $a$, фокальну напіввідстань $c$ та фокальні радіуси $r_1, r_2$ точки $M$ цього еліпса з абсцисою $x = 3$.',
      givens: [
        { id: 'g1', symbolLatex: 'a^2, b^2', valueLatex: '25,\\; 9', color: 'blue' },
        { id: 'g2', symbolLatex: 'x_M', valueLatex: '3', color: 'emerald' },
      ],
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Знаходимо a, b і c',
          prompt: 'За формулою $c = \\sqrt{a^2 - b^2}$ заповніть $a$ та $c$:',
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: 'a =' },
              { id: 'b1', kind: 'blank', blankId: 'a', placeholder: 'a', expected: ['5'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\qquad c =' },
              { id: 'b2', kind: 'blank', blankId: 'c', placeholder: 'c', expected: ['4'], color: 'emerald', width: 'sm' },
            ],
          },
          hint: '$a = \\sqrt{25} = 5$, $b = \\sqrt{9} = 3$, $c = \\sqrt{25 - 9} = \\sqrt{16} = 4$.',
          why: 'Ексцентриситет становить $\\varepsilon = c/a = 4/5 = 0.8$.',
          resultFormula: 'a = 5, \\quad b = 3, \\quad c = 4, \\quad \\varepsilon = 0.8',
          visualStep: 2,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Обчислюємо фокальні радіуси r₁ і r₂',
          prompt: 'Підставте $x = 3$ у $r_1 = a + \\frac{c}{a}x$ та $r_2 = a - \\frac{c}{a}x$:',
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: 'r_1 =' },
              { id: 'b1', kind: 'blank', blankId: 'r1', placeholder: 'r₁', expected: ['7.4', '7,4'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\qquad r_2 =' },
              { id: 'b2', kind: 'blank', blankId: 'r2', placeholder: 'r₂', expected: ['2.6', '2,6'], color: 'rose', width: 'sm' },
            ],
          },
          hint: '$r_1 = 5 + 0.8\\cdot 3 = 7.4$, $r_2 = 5 - 0.8\\cdot 3 = 2.6$.',
          why: 'Контрольна перевірка: $r_1 + r_2 = 7.4 + 2.6 = 10 = 2a$.',
          resultFormula: 'r_1 = 7.4, \\quad r_2 = 2.6',
          visualStep: 3,
        },
      ],
      finalAnswer: '$a = 5$, $c = 4$, $r_1 = 7.4$, $r_2 = 2.6$.',
      visual: {
        dimension: '2d',
        caption: 'Еліпс x²/25 + y²/9 = 1 із фокусами F₁(−4; 0), F₂(4; 0) і директрисами x = ±6.25.',
        scene: { kind: '2d-ellipse', a: 5, b: 3, showDirectrices: true },
      },
    },
    {
      id: 'ex-18-1-practical',
      subtopicId: '9.1',
      subtopicTitle: 'Еліпс та фокальні радіуси',
      level: 'practical',
      title: 'Побудова рівняння еліпса за малою піввіссю та ексцентриситетом',
      statement:
        'Складіть канонічне рівняння еліпса з фокусами на осі $Ox$, якщо він проходить через верхню вершину $B(0; 8)$ і має ексцентриситет $\\varepsilon = 0.6$.',
      givens: [
        { id: 'g1', symbolLatex: 'b', valueLatex: '8', color: 'blue' },
        { id: 'g2', symbolLatex: '\\varepsilon', valueLatex: '0.6', color: 'emerald' },
      ],
      step0Plan: {
        prompt: 'Як найшвидше знайти велику піввісь $a$, якщо відомі мала піввісь $b$ і ексцентриситет $\\varepsilon$?',
        options: [
          { id: 'a', text: 'Скористатися співвідношенням $\\varepsilon = \\sqrt{1 - b^2/a^2}$' },
          { id: 'b', text: 'Взяти $a = b / \\varepsilon$' },
          { id: 'c', text: 'Застосувати $\\varepsilon = \\sqrt{1 + b^2/a^2}$' },
        ],
        correctId: 'a',
        hint: 'Для еліпса $\\varepsilon^2 = 1 - b^2/a^2$, отже $b^2/a^2 = 1 - \\varepsilon^2$.',
        explanation: 'Зв’язок $\\varepsilon^2 = 1 - b^2/a^2$ дозволяє знайти $a$ без складання систем рівнянь.',
      },
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Знаходимо велику піввісь a',
          prompt: 'Із $b^2/a^2 = 1 - 0.6^2 = 0.64$ та $b = 8$ обчисліть $a$:',
          predictVisual: {
            prompt: 'Порівняйте велику піввісь $a$ і малу піввісь $b = 8$ цього еліпса:',
            options: [
              { id: 'a', text: '$a > 8$ (еліпс витягнутий уздовж $Ox$)' },
              { id: 'b', text: '$a < 8$ (еліпс витягнутий уздовж $Oy$)' },
            ],
            correctId: 'a',
            explanation: 'Фокуси лежать на осі $Ox$, тому велика піввісь $a$ більша за малу $b = 8$.',
          },
          interaction: {
            type: 'numeric',
            label: '$a =$',
            expected: 10,
            placeholder: 'Число',
          },
          hint: '$a^2 = 64 / 0.64 = 100 \\implies a = 10$.',
          why: 'Велика піввісь дорівнює $10$, отже канонічне рівняння: $\\frac{x^2}{100} + \\frac{y^2}{64} = 1$.',
          resultFormula: 'a = 10 \\implies \\frac{x^2}{100} + \\frac{y^2}{64} = 1',
          visualStep: 1,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Обчислюємо відстань між фокусами 2c',
          prompt: 'Знайдіть фокальну відстань $2c$:',
          interaction: {
            type: 'numeric',
            label: '$2c =$',
            expected: 12,
            placeholder: 'Число',
          },
          hint: '$c = \\varepsilon a = 0.6 \\cdot 10 = 6 \\implies 2c = 12$.',
          why: 'Перевірка: $c^2 + b^2 = 36 + 64 = 100 = a^2$.',
          resultFormula: 'c = 6, \\qquad F_1F_2 = 2c = 12',
          visualStep: 3,
        },
      ],
      finalAnswer: '$\\frac{x^2}{100} + \\frac{y^2}{64} = 1$, $2c = 12$.',
      visual: {
        dimension: '2d',
        caption: 'Еліпс x²/100 + y²/64 = 1 (a = 10, b = 8, c = 6, ε = 0.6).',
        scene: { kind: '2d-ellipse', a: 10, b: 8, showDirectrices: true },
      },
    },
    {
      id: 'ex-18-2-basic',
      subtopicId: '9.2',
      subtopicTitle: 'Гіпербола і парабола',
      level: 'basic',
      title: 'Фокуси, асимптоти та фокальні радіуси гіперболи',
      statement:
        'Для гіперболи $\\frac{x^2}{9} - \\frac{y^2}{16} = 1$ знайдіть фокальну напіввідстань $c$ та фокальні радіуси $r_1, r_2$ точки на правій вітці $W_2$ з абсцисою $x = 6$.',
      givens: [
        { id: 'g1', symbolLatex: 'a^2, b^2', valueLatex: '9,\\; 16', color: 'blue' },
        { id: 'g2', symbolLatex: 'x_M', valueLatex: '6', color: 'emerald' },
      ],
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Знаходимо a, b і c',
          prompt: 'Оскільки для гіперболи $c = \\sqrt{a^2 + b^2}$, обчисліть $c$:',
          interaction: {
            type: 'numeric',
            label: '$c =$',
            expected: 5,
            placeholder: 'Число',
          },
          hint: '$c = \\sqrt{9 + 16} = \\sqrt{25} = 5$ ($a = 3, b = 4$, асимптоти $y = \\pm\\frac{4}{3}x$).',
          why: 'Фокуси гіперболи $F_1(-5; 0)$ і $F_2(5; 0)$ розташовані за вершинами $(\\pm 3; 0)$.',
          resultFormula: 'a = 3, \\; b = 4, \\; c = 5, \\; y = \\pm\\frac{4}{3}x',
          visualStep: 2,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Обчислюємо r₁ і r₂ на правій вітці (x > 0)',
          prompt: 'За формулами $r_1 = a + \\frac{c}{a}x$, $r_2 = -a + \\frac{c}{a}x$ при $x = 6$ знайдіть $r_1$ і $r_2$:',
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: 'r_1 =' },
              { id: 'b1', kind: 'blank', blankId: 'r1', placeholder: 'r₁', expected: ['13'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\qquad r_2 =' },
              { id: 'b2', kind: 'blank', blankId: 'r2', placeholder: 'r₂', expected: ['7'], color: 'rose', width: 'sm' },
            ],
          },
          hint: '$\\frac{c}{a}x = \\frac{5}{3}\\cdot 6 = 10$, тому $r_1 = 3 + 10 = 13$, $r_2 = -3 + 10 = 7$.',
          why: 'Перевірка: $r_1 - r_2 = 13 - 7 = 6 = 2a$.',
          resultFormula: 'r_1 = 13, \\quad r_2 = 7',
          visualStep: 3,
        },
      ],
      finalAnswer: '$c = 5$, $r_1 = 13$, $r_2 = 7$.',
      visual: {
        dimension: '2d',
        caption: 'Гіпербола x²/9 − y²/16 = 1, її асимптоти y = ±4x/3 та спряжена гіпербола.',
        scene: { kind: '2d-hyperbola', a: 3, b: 4, showConjugate: true, showDirectrices: false },
      },
    },
    {
      id: 'ex-18-2-practical',
      subtopicId: '9.2',
      subtopicTitle: 'Гіпербола і парабола',
      level: 'practical',
      title: 'Параметр, фокус, директриса та фокальний радіус параболи',
      statement:
        'Для параболи $y^2 = 8x$ знайдіть її параметр $p$, абсцису фокуса $x_F$, рівняння директриси та фокальний радіус точки $M(2; 4)$.',
      givens: [
        { id: 'g1', symbolLatex: '2p', valueLatex: '8', color: 'blue' },
        { id: 'g2', symbolLatex: 'M', valueLatex: '(2;\\, 4)', color: 'emerald' },
      ],
      step0Plan: {
        prompt: 'Як найзручніше обчислити відстань від точки $M(2; 4)$ до фокуса параболи $y^2 = 8x$?',
        options: [
          { id: 'a', text: 'Використати означення параболи $r = d = x_M + p/2$' },
          { id: 'b', text: 'Підставити у формулу $r = a + \\frac{c}{a}x$' },
          { id: 'c', text: 'Поділити $y_M$ на $2$' },
        ],
        correctId: 'a',
        hint: 'Для кожної точки параболи відстань до фокуса точно дорівнює відстані до директриси.',
        explanation: 'Формула $r = x + p/2$ миттєво дає точну відстань без квадратного кореня!',
      },
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Знаходимо параметр p і директрису',
          prompt: 'Із $2p = 8$ визначте $p$ та абсцису директриси $x_D = -p/2$:',
          predictVisual: {
            prompt: 'У який бік відкрита парабола $y^2 = 8x$?',
            options: [
              { id: 'a', text: 'Праворуч (вздовж додатного напряму $Ox$, бо $x \\ge 0$)' },
              { id: 'b', text: 'Вгору (вздовж додатного напряму $Oy$)' },
            ],
            correctId: 'a',
            explanation: 'Оскільки $y^2 \\ge 0$ і $8 > 0$, маємо $x = y^2/8 \\ge 0$.',
          },
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: 'p =' },
              { id: 'b1', kind: 'blank', blankId: 'p', placeholder: 'p', expected: ['4'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\qquad x_D =' },
              { id: 'b2', kind: 'blank', blankId: 'xd', placeholder: 'x_D', expected: ['-2'], color: 'amber', width: 'sm' },
            ],
          },
          hint: '$p = 8/2 = 4$, фокус $F(2; 0)$, директриса $x = -2$.',
          why: 'Відстань між фокусом $F(2; 0)$ і директрисою $x = -2$ дорівнює $p = 4$.',
          resultFormula: 'p = 4, \\quad F(2;\\, 0), \\quad D:\\; x = -2',
          visualStep: 2,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Обчислюємо фокальний радіус M(2; 4)',
          prompt: 'Знайдіть $r = x_M + p/2$:',
          interaction: {
            type: 'numeric',
            label: '$r =$',
            expected: 4,
            placeholder: 'Число',
          },
          hint: '$r = 2 + 2 = 4$.',
          why: 'Перевірка: $M(2; 4)$ лежить прямо над фокусом $F(2; 0)$, відстань дорівнює $4$.',
          resultFormula: 'r = d = 2 + 2 = 4',
          visualStep: 3,
        },
      ],
      finalAnswer: '$p = 4$, $F(2; 0)$, $D: x = -2$, $r = 4$.',
      visual: {
        dimension: '2d',
        caption: 'Парабола y² = 8x із точкою M(2; 4) над фокусом F(2; 0).',
        scene: { kind: '2d-parabola', p: 4, highlightPoint: { x: 2, y: 4, label: 'M(2; 4)' } },
      },
    },
    {
      id: 'ex-18-3-basic',
      subtopicId: '9.3',
      subtopicTitle: 'Полярні рівняння та дотичні',
      level: 'basic',
      title: 'Аналіз кривої за полярним рівнянням (5)',
      statement:
        'Крива задана полярним рівнянням $\\rho = \\frac{3.2}{1 - 0.6\\cos\\varphi}$. Визначте тип кривої та знайдіть найбільшу й найменшу відстані $\\rho(0)$ і $\\rho(\\pi)$ від фокуса до вершин кривої.',
      givens: [
        { id: 'g1', symbolLatex: 'p', valueLatex: '3.2', color: 'blue' },
        { id: 'g2', symbolLatex: '\\varepsilon', valueLatex: '0.6', color: 'emerald' },
      ],
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Обчислюємо ρ(0) та ρ(π)',
          prompt: 'Оскільки $\\varepsilon = 0.6 < 1$, це еліпс. Підставте $\\varphi = 0$ і $\\varphi = \\pi$:',
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: '\\rho(0) =' },
              { id: 'b1', kind: 'blank', blankId: 'r0', placeholder: 'ρ(0)', expected: ['8'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\qquad \\rho(\\pi) =' },
              { id: 'b2', kind: 'blank', blankId: 'rpi', placeholder: 'ρ(π)', expected: ['2'], color: 'emerald', width: 'sm' },
            ],
          },
          hint: '$\\rho(0) = \\frac{3.2}{1 - 0.6} = \\frac{3.2}{0.4} = 8$; $\\rho(\\pi) = \\frac{3.2}{1 + 0.6} = \\frac{3.2}{1.6} = 2$.',
          why: 'Велика вісь $2a = \\rho(0) + \\rho(\\pi) = 10 \\implies a = 5$, $c = 3$, $b = 4$ (перевірка: $b^2/a = 16/5 = 3.2 = p$).',
          resultFormula: '\\rho(0) = 8, \\quad \\rho(\\pi) = 2, \\quad a = 5, \\; b = 4',
          visualStep: 3,
        },
      ],
      finalAnswer: 'Еліпс ($a = 5, b = 4, c = 3$); $\\rho(0) = 8$, $\\rho(\\pi) = 2$.',
      visual: {
        dimension: '2d',
        caption: 'Той самий еліпс x²/25 + y²/16 = 1 у декартових і полярних координатах.',
        scene: { kind: '2d-ellipse', a: 5, b: 4, showDirectrices: true },
      },
    },
    {
      id: 'ex-18-3-practical',
      subtopicId: '9.3',
      subtopicTitle: 'Полярні рівняння та дотичні',
      level: 'practical',
      title: 'Рівняння дотичної до еліпса та її перетин із віссю Oy',
      statement:
        'Запишіть рівняння дотичної до еліпса $\\frac{x^2}{25} + \\frac{y^2}{16} = 1$ у точці $M_0(3; 3.2)$ та знайдіть ординату її перетину з віссю $Oy$.',
      givens: [
        { id: 'g1', symbolLatex: 'M_0', valueLatex: '(3;\\, 3.2)', color: 'blue' },
        { id: 'g2', symbolLatex: 'a^2, b^2', valueLatex: '25,\\; 16', color: 'emerald' },
      ],
      step0Plan: {
        prompt: 'Як найшвидше записати рівняння дотичної до еліпса в заданій точці $M_0(3; 3.2)$ на ньому?',
        options: [
          { id: 'a', text: 'Підставити $M_0$ у формулу $\\frac{x_0x}{a^2} + \\frac{y_0y}{b^2} = 1$' },
          { id: 'b', text: 'Виражати $y = b\\sqrt{1 - x^2/a^2}$ і шукати другу похідну' },
          { id: 'c', text: 'Використати формулу $y_0y = p(x_0 + x)$' },
        ],
        correctId: 'a',
        hint: 'Спочатку перевірте, що $9/25 + 3.2^2/16 = 0.36 + 0.64 = 1$ — точка точно на еліпсі!',
        explanation: 'Означення 16 дає рівняння дотичної за один рядок без диференціювання.',
      },
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Спрощуємо рівняння дотичної до вигляду 3x + 5y = C',
          prompt: 'Помноживши $\\frac{3x}{25} + \\frac{3.2y}{16} = 1$ на $25$, знайдіть сталу $C$:',
          predictVisual: {
            prompt: 'Точка $M_0(3; 3.2)$ лежить у I чверті на верхній дузі еліпса. Який знак має кутовий коефіцієнт дотичної?',
            options: [
              { id: 'a', text: 'Від’ємний (дотична спадає праворуч)' },
              { id: 'b', text: 'Додатний (дотична зростає праворуч)' },
            ],
            correctId: 'a',
            explanation: 'У I чверті верхня дуга еліпса опускається від $(0; 4)$ до $(5; 0)$, тому нахил дотичної від’ємний.',
          },
          interaction: {
            type: 'numeric',
            label: '$C =$',
            expected: 25,
            placeholder: 'Число',
          },
          hint: '$\\frac{3.2}{16} = 0.2 = \\frac{1}{5}$, отже $\\frac{3x}{25} + \\frac{y}{5} = 1 \\iff 3x + 5y = 25$.',
          why: 'Рівняння дотичної: $3x + 5y = 25$ (кутовий коефіцієнт $k = -0.6 < 0$).',
          resultFormula: '3x + 5y = 25',
          visualStep: 2,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Знаходимо перетин з віссю Oy (x = 0)',
          prompt: 'Підставте $x = 0$ у $3x + 5y = 25$ і знайдіть $y$:',
          interaction: {
            type: 'numeric',
            label: '$y =$',
            expected: 5,
            placeholder: 'Число',
          },
          hint: '$5y = 25 \\implies y = 5$.',
          why: 'Точка $(0; 5)$ розташована вище вершини $(0; 4)$, як і має бути для дотичної!',
          resultFormula: 'x = 0 \\implies y = 5',
          visualStep: 3,
        },
      ],
      finalAnswer: 'Дотична $3x + 5y = 25$; перетин із $Oy$ у точці $(0; 5)$.',
      visual: {
        dimension: '2d',
        caption: 'Еліпс x²/25 + y²/16 = 1; дотична в M₀(3; 3.2) перетинає вісь Oy у точці (0; 5).',
        scene: { kind: '2d-ellipse', a: 5, b: 4, showDirectrices: true },
      },
    },
  ],
  quiz: [
    {
      id: 'q-m18-1',
      moduleId: 'mod18',
      type: 'choice',
      prompt: 'За Зауваженням 1 (слайд 3), яку фігуру утворює ГМТ $r_1 + r_2 = 2a$, якщо відстань між фокусами $2c = 2a$?',
      options: [
        { id: 'a', text: 'Відрізок $F_1F_2$' },
        { id: 'b', text: 'Коло радіуса $a$' },
        { id: 'c', text: 'Порожню множину $\\varnothing$' },
      ],
      correctId: 'a',
      explanation: 'За нерівністю трикутника $r_1 + r_2 = F_1F_2$ виконується тоді й лише тоді, коли точка лежить на відрізку $F_1F_2$.',
      theoryModuleId: 'mod18',
      theoryAnchorId: 'm18-ellipse',
      theoryLinkLabel: 'Означення еліпса та Зауваження 1',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Яку фігуру задає умова $r_1 + r_2 = 2a$, коли відстань між фокусами $2c = 0$?',
          options: [
            { id: 'a', text: 'Коло радіуса $a$' },
            { id: 'b', text: 'Одну точку $F_1$' },
            { id: 'c', text: 'Порожню множину $\\varnothing$' },
          ],
          correctId: 'a',
          explanation: 'Якщо фокуси збігаються ($F_1 = F_2$), маємо $2r = 2a \\implies r = a$ — коло радіуса $a$.',
        },
        {
          variantId: 'v2',
          prompt: 'Якою множиною є ГМТ $r_1 + r_2 = 2a$, якщо відстань між фокусами $2c > 2a$?',
          options: [
            { id: 'a', text: 'Порожньою множиною $\\varnothing$' },
            { id: 'b', text: 'Гіперболою' },
            { id: 'c', text: 'Відрізком $F_1F_2$' },
          ],
          correctId: 'a',
          explanation: 'Сума двох сторін трикутника $F_1MF_2$ не може бути меншою за третю сторону $2c$.',
        },
      ],
    },
    {
      id: 'q-m18-2',
      moduleId: 'mod18',
      type: 'numeric',
      prompt: 'Знайдіть фокальну відстань $2c$ еліпса $\\frac{x^2}{25} + \\frac{y^2}{16} = 1$.',
      inputLabel: '$2c =$',
      expected: 6,
      placeholder: 'Число',
      checkpoint: {
        label: 'Проміжний крок: значення $c^2$',
        placeholder: 'Число',
        expected: ['9'],
        numericExpected: 9,
        methodErrorHint: 'Для еліпса $c^2 = a^2 - b^2 = 25 - 16 = 9$.',
      },
      explanation: '$c = \\sqrt{9} = 3$, тому фокальна відстань $2c = 6$.',
      theoryModuleId: 'mod18',
      theoryAnchorId: 'm18-ellipse',
      theoryLinkLabel: 'Зв’язок півосей еліпса',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Знайдіть фокальну відстань $2c$ еліпса $\\frac{x^2}{169} + \\frac{y^2}{144} = 1$.',
          inputLabel: '$2c =$',
          expected: 10,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: значення $c^2$',
            placeholder: 'Число',
            expected: ['25'],
            numericExpected: 25,
            methodErrorHint: '$c^2 = 169 - 144 = 25$.',
          },
          explanation: '$c = \\sqrt{25} = 5$, отже $2c = 10$.',
        },
        {
          variantId: 'v2',
          prompt: 'Знайдіть фокальну відстань $2c$ гіперболи $\\frac{x^2}{16} - \\frac{y^2}{9} = 1$.',
          inputLabel: '$2c =$',
          expected: 10,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: значення $c^2$',
            placeholder: 'Число',
            expected: ['25'],
            numericExpected: 25,
            methodErrorHint: 'Для гіперболи $c^2 = a^2 + b^2 = 16 + 9 = 25$.',
          },
          explanation: '$c = \\sqrt{25} = 5$, отже $2c = 10$.',
        },
      ],
    },
    {
      id: 'q-m18-3',
      moduleId: 'mod18',
      type: 'numeric',
      prompt: 'Точка $M$ лежить на еліпсі $\\frac{x^2}{100} + \\frac{y^2}{36} = 1$ ($a = 10, c = 8$) і має абсцису $x = 5$. Знайдіть її фокальний радіус $r_1 = a + \\frac{c}{a}x$.',
      inputLabel: '$r_1 =$',
      expected: 14,
      placeholder: 'Число',
      checkpoint: {
        label: 'Проміжний крок: ексцентриситет $\\varepsilon = c/a$',
        placeholder: 'Дріб або десяткове число',
        expected: ['0.8', '0,8', '4/5'],
        numericExpected: 0.8,
        methodErrorHint: '$\\varepsilon = 8/10 = 0.8$.',
      },
      explanation: '$r_1 = 10 + 0.8 \\cdot 5 = 10 + 4 = 14$.',
      theoryModuleId: 'mod18',
      theoryAnchorId: 'm18-ellipse',
      theoryLinkLabel: 'Фокальні радіуси еліпса',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Точка $M$ лежить на правій вітці $W_2$ гіперболи $\\frac{x^2}{25} - \\frac{y^2}{144} = 1$ ($a = 5, c = 13$) і має $x = 10$. Знайдіть $r_2 = -a + \\frac{c}{a}x$.',
          inputLabel: '$r_2 =$',
          expected: 21,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: значення $\\frac{c}{a}x$',
            placeholder: 'Число',
            expected: ['26'],
            numericExpected: 26,
            methodErrorHint: '$\\frac{13}{5} \\cdot 10 = 26$.',
          },
          explanation: '$r_2 = -5 + 26 = 21$ (а $r_1 = 5 + 26 = 31$, різниця $10 = 2a$).',
        },
        {
          variantId: 'v2',
          prompt: 'Точка $M(3; 6)$ лежить на параболі $y^2 = 12x$. Знайдіть її фокальний радіус $r$.',
          inputLabel: '$r =$',
          expected: 6,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: значення $p/2$',
            placeholder: 'Число',
            expected: ['3'],
            numericExpected: 3,
            methodErrorHint: '$2p = 12 \\implies p = 6 \\implies p/2 = 3$.',
          },
          explanation: '$r = d = x + p/2 = 3 + 3 = 6$.',
        },
      ],
    },
    {
      id: 'q-m18-4',
      moduleId: 'mod18',
      type: 'choice',
      prompt: 'Визначте канонічне рівняння зображеного еліпса без додаткових обчислень:',
      visual: {
        dimension: '2d',
        caption: 'Прочитайте координати вершин еліпса з осей.',
        scene: { kind: '2d-ellipse', a: 6, b: 3, showDirectrices: false },
      },
      options: [
        { id: 'a', text: '$\\frac{x^2}{36} + \\frac{y^2}{9} = 1$' },
        { id: 'b', text: '$\\frac{x^2}{6} + \\frac{y^2}{3} = 1$' },
        { id: 'c', text: '$\\frac{x^2}{9} + \\frac{y^2}{36} = 1$' },
      ],
      correctId: 'a',
      explanation: 'Вершини лежать у $(\\pm 6; 0)$ і $(0; \\pm 3)$, отже $a^2 = 36$, $b^2 = 9$.',
      theoryModuleId: 'mod18',
      theoryAnchorId: 'm18-ellipse',
      theoryLinkLabel: 'Канонічне рівняння еліпса',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Яке рівняння відповідає зображеному еліпсу?',
          visual: {
            dimension: '2d',
            caption: 'Прочитайте півосі a та b з рисунка.',
            scene: { kind: '2d-ellipse', a: 5, b: 2, showDirectrices: false },
          },
          options: [
            { id: 'a', text: '$\\frac{x^2}{25} + \\frac{y^2}{4} = 1$' },
            { id: 'b', text: '$\\frac{x^2}{5} + \\frac{y^2}{2} = 1$' },
            { id: 'c', text: '$\\frac{x^2}{25} - \\frac{y^2}{4} = 1$' },
          ],
          correctId: 'a',
          explanation: 'Півосі $a = 5$ ($a^2 = 25$) і $b = 2$ ($b^2 = 4$).',
        },
        {
          variantId: 'v2',
          prompt: 'Яке рівняння відповідає зображеній гіперболі?',
          visual: {
            dimension: '2d',
            caption: 'Оцініть вершини (±3; 0) і прямокутник 2a × 2b.',
            scene: { kind: '2d-hyperbola', a: 3, b: 4, showConjugate: false, showDirectrices: false },
          },
          options: [
            { id: 'a', text: '$\\frac{x^2}{9} - \\frac{y^2}{16} = 1$' },
            { id: 'b', text: '$\\frac{y^2}{16} - \\frac{x^2}{9} = 1$' },
            { id: 'c', text: '$\\frac{x^2}{9} + \\frac{y^2}{16} = 1$' },
          ],
          correctId: 'a',
          explanation: 'Дійсні вершини лежать на $Ox$ у $(\\pm 3; 0)$, а висота основного прямокутника задає $b = 4$.',
        },
      ],
    },
    {
      id: 'q-m18-5',
      moduleId: 'mod18',
      type: 'choice',
      prompt: 'Зчитайте з графіка рівняння асимптот зображеної гіперболи:',
      visual: {
        dimension: '2d',
        caption: 'Основний прямокутник має півосі a = 4, b = 2.',
        scene: { kind: '2d-hyperbola', a: 4, b: 2, showConjugate: false, showDirectrices: false },
      },
      options: [
        { id: 'a', text: '$y = \\pm\\frac{1}{2}x$' },
        { id: 'b', text: '$y = \\pm 2x$' },
        { id: 'c', text: '$y = \\pm 4x$' },
      ],
      correctId: 'a',
      explanation: 'Асимптоти гіперболи задаються рівняннями $y = \\pm\\frac{b}{a}x = \\pm\\frac{2}{4}x = \\pm\\frac{1}{2}x$.',
      theoryModuleId: 'mod18',
      theoryAnchorId: 'm18-hyperbola',
      theoryLinkLabel: 'Асимптоти гіперболи',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Оберіть канонічне рівняння зображеної параболи, що проходить через $M(1; 2)$:',
          visual: {
            dimension: '2d',
            caption: 'Парабола симетрична відносно Ox і проходить через M(1; 2).',
            scene: { kind: '2d-parabola', p: 2, highlightPoint: { x: 1, y: 2, label: 'M(1; 2)' } },
          },
          options: [
            { id: 'a', text: '$y^2 = 4x$' },
            { id: 'b', text: '$y^2 = 2x$' },
            { id: 'c', text: '$y^2 = -4x$' },
          ],
          correctId: 'a',
          explanation: 'Підставляємо $M(1; 2)$ у $y^2 = 2px$: $4 = 2p\\cdot 1 \\implies 2p = 4 \\implies y^2 = 4x$.',
        },
        {
          variantId: 'v2',
          prompt: 'Яке рівняння задає **спряжену** гіперболу до $\\frac{x^2}{9} - \\frac{y^2}{4} = 1$ (показана на графіку)?',
          visual: {
            dimension: '2d',
            caption: 'Спільні асимптоти для основної та спряженої гіпербол.',
            scene: { kind: '2d-hyperbola', a: 3, b: 2, showConjugate: true, showDirectrices: false },
          },
          options: [
            { id: 'a', text: '$\\frac{y^2}{4} - \\frac{x^2}{9} = 1$' },
            { id: 'b', text: '$\\frac{x^2}{4} - \\frac{y^2}{9} = 1$' },
            { id: 'c', text: '$\\frac{x^2}{9} + \\frac{y^2}{4} = 1$' },
          ],
          correctId: 'a',
          explanation: 'За Означенням 8 спряженою до $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$ є $\\frac{y^2}{b^2} - \\frac{x^2}{a^2} = 1$.',
        },
      ],
    },
    {
      id: 'q-m18-6',
      moduleId: 'mod18',
      type: 'numeric',
      prompt: 'Знайдіть абсцису $x = a/\\varepsilon$ правої директриси $D_2$ еліпса $\\frac{x^2}{25} + \\frac{y^2}{9} = 1$ ($a = 5, c = 4$).',
      inputLabel: '$x =$',
      expected: 6.25,
      tolerance: 0.01,
      placeholder: 'Число',
      checkpoint: {
        label: 'Проміжний крок: ексцентриситет $\\varepsilon$',
        placeholder: 'Дріб або десяткове число',
        expected: ['0.8', '0,8', '4/5'],
        numericExpected: 0.8,
        methodErrorHint: '$\\varepsilon = c/a = 4/5 = 0.8$.',
      },
      explanation: '$x = \\frac{a}{\\varepsilon} = \\frac{5}{0.8} = 6.25$ (директриса поза еліпсом, бо $6.25 > 5$).',
      theoryModuleId: 'mod18',
      theoryAnchorId: 'm18-eccentricity-polar',
      theoryLinkLabel: 'Директриси еліпса та гіперболи',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Знайдіть абсцису $x = a/\\varepsilon$ правої директриси $D_2$ гіперболи $\\frac{x^2}{16} - \\frac{y^2}{9} = 1$ ($a = 4, c = 5$).',
          inputLabel: '$x =$',
          expected: 3.2,
          tolerance: 0.01,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: ексцентриситет $\\varepsilon$',
            placeholder: 'Дріб або десяткове число',
            expected: ['1.25', '1,25', '5/4'],
            numericExpected: 1.25,
            methodErrorHint: '$\\varepsilon = c/a = 5/4 = 1.25$.',
          },
          explanation: '$x = \\frac{4}{1.25} = 3.2$ (директриса між вітками, бо $3.2 < 4$).',
        },
        {
          variantId: 'v2',
          prompt: 'Знайдіть значення $\\rho(0)$ для кривої $\\rho = \\frac{6}{1 - 0.5\\cos\\varphi}$.',
          inputLabel: '$\\rho(0) =$',
          expected: 12,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: знаменник при $\\varphi = 0$',
            placeholder: 'Число',
            expected: ['0.5', '0,5', '1/2'],
            numericExpected: 0.5,
            methodErrorHint: '$1 - 0.5\\cos 0 = 1 - 0.5 = 0.5$.',
          },
          explanation: '$\\rho(0) = \\frac{6}{0.5} = 12$.',
        },
      ],
    },
    {
      id: 'q-m18-7',
      moduleId: 'mod18',
      type: 'matching',
      prompt: 'Встановіть відповідність між кривою другого порядку та значенням її ексцентриситету $\\varepsilon$:',
      leftItems: [
        { id: 'l1', text: 'Коло' },
        { id: 'l2', text: 'Еліпс (не коло)' },
        { id: 'l3', text: 'Парабола' },
        { id: 'l4', text: 'Гіпербола' },
      ],
      rightItems: [
        { id: 'r1', text: '$\\varepsilon = 1$' },
        { id: 'r2', text: '$0 < \\varepsilon < 1$' },
        { id: 'r3', text: '$\\varepsilon > 1$' },
        { id: 'r4', text: '$\\varepsilon = 0$' },
      ],
      correctPairs: { l1: 'r4', l2: 'r2', l3: 'r1', l4: 'r3' },
      explanation: 'Ексцентриситет повністю класифікує тип конічного перерізу: $0$, $(0;1)$, $1$ та $(1;+\\infty)$.',
      theoryModuleId: 'mod18',
      theoryAnchorId: 'm18-eccentricity-polar',
      theoryLinkLabel: 'Класифікація за ексцентриситетом',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Установіть відповідність між рівнянням і типом кривої:',
          leftItems: [
            { id: 'l1', text: '$\\frac{x^2}{9} + \\frac{y^2}{4} = 1$' },
            { id: 'l2', text: '$\\frac{x^2}{9} - \\frac{y^2}{4} = 1$' },
            { id: 'l3', text: '$y^2 = 6x$' },
            { id: 'l4', text: '$\\rho = 5$' },
          ],
          rightItems: [
            { id: 'r1', text: 'Гіпербола' },
            { id: 'r2', text: 'Коло' },
            { id: 'r3', text: 'Еліпс' },
            { id: 'r4', text: 'Парабола' },
          ],
          correctPairs: { l1: 'r3', l2: 'r1', l3: 'r4', l4: 'r2' },
          explanation: 'Знаки та степені у канонічних і полярному рівняннях однозначно визначають криву.',
        },
        {
          variantId: 'v2',
          prompt: 'Установіть відповідність між кривою та рівнянням дотичної до неї в точці $(x_0, y_0)$:',
          leftItems: [
            { id: 'l1', text: 'Еліпс $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$' },
            { id: 'l2', text: 'Гіпербола $\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1$' },
            { id: 'l3', text: 'Парабола $y^2 = 2px$' },
            { id: 'l4', text: 'Коло $x^2 + y^2 = R^2$' },
          ],
          rightItems: [
            { id: 'r1', text: '$y_0y = p(x_0 + x)$' },
            { id: 'r2', text: '$x_0x + y_0y = R^2$' },
            { id: 'r3', text: '$\\frac{x_0x}{a^2} - \\frac{y_0y}{b^2} = 1$' },
            { id: 'r4', text: '$\\frac{x_0x}{a^2} + \\frac{y_0y}{b^2} = 1$' },
          ],
          correctPairs: { l1: 'r4', l2: 'r3', l3: 'r1', l4: 'r2' },
          explanation: 'Усі чотири формули отримуються заміною $x^2 \\to x_0x$, $y^2 \\to y_0y$, $2x \\to x_0 + x$.',
        },
      ],
    },
    {
      id: 'q-m18-8',
      moduleId: 'mod18',
      type: 'choice',
      prompt: 'Запишіть рівняння дотичної до параболи $y^2 = 8x$ ($p = 4$) у точці $M_0(2; 4)$:',
      options: [
        { id: 'a', text: '$y = x + 2$' },
        { id: 'b', text: '$y = 2x$' },
        { id: 'c', text: '$y = x - 2$' },
      ],
      correctId: 'a',
      explanation: '$y_0y = p(x_0 + x) \\implies 4y = 4(2 + x) \\implies y = x + 2$.',
      theoryModuleId: 'mod18',
      theoryAnchorId: 'm18-tangents-optics',
      theoryLinkLabel: 'Дотичні та оптичні властивості',
      variants: [
        {
          variantId: 'v1',
          prompt: 'У чому полягає **оптична властивість параболи** (слайд 16)?',
          options: [
            { id: 'a', text: 'Промінь із фокуса $F$ відбивається паралельно осі $Ox$' },
            { id: 'b', text: 'Промінь із фокуса $F$ повертається назад у $F$' },
            { id: 'c', text: 'Промінь відбивається перпендикулярно до директриси' },
          ],
          correctId: 'a',
          explanation: 'Кутова рівність $\\angle LM_0F = \\angle PM_0Q$ спрямовує відбитий промінь паралельно осі симетрії $Ox$.',
        },
        {
          variantId: 'v2',
          prompt: 'У чому полягає **оптична властивість еліпса** (слайд 15)?',
          options: [
            { id: 'a', text: 'Промінь із фокуса $F_1$ відбивається в інший фокус $F_2$' },
            { id: 'b', text: 'Промінь із фокуса $F_1$ відбивається паралельно осі $Ox$' },
            { id: 'c', text: 'Промінь проходить крізь еліпс без відбиття' },
          ],
          correctId: 'a',
          explanation: 'Оскільки $\\angle LM_0F_1 = \\angle PM_0F_2$, кожен промінь з одного фокуса фокусується в іншому.',
        },
      ],
    },
    {
      id: 'q-m18-9',
      moduleId: 'mod18',
      type: 'find-error',
      prompt: 'Знайдіть помилку в обчисленні ексцентриситету гіперболи:',
      problemText: 'Обчислити ексцентриситет гіперболи $\\frac{x^2}{16} - \\frac{y^2}{9} = 1$.',
      solutionSteps: [
        { id: 'st1', stepNum: 'Крок 1', text: 'Зчитуємо півосі: $a^2 = 16$ ($a = 4$), $b^2 = 9$ ($b = 3$).' },
        { id: 'st2', stepNum: 'Крок 2', text: 'Знаходимо фокальну напіввідстань: $c = \\sqrt{a^2 - b^2} = \\sqrt{7}$.' },
        { id: 'st3', stepNum: 'Крок 3', text: 'Записуємо ексцентриситет: $\\varepsilon = c / a$.' },
      ],
      errorStepId: 'st2',
      correction:
        'Для гіперболи діє формула $c^2 = a^2 + b^2 = 16 + 9 = 25 \\implies c = 5$, тому $\\varepsilon = 5/4 = 1.25 > 1$!',
      explanation: 'У гіперболи $c > a$, тому під коренем завжди сума $a^2 + b^2$, а не різниця.',
      theoryModuleId: 'mod18',
      theoryAnchorId: 'm18-hyperbola',
      theoryLinkLabel: 'Гіпербола: зв’язок a, b, c',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Знайдіть помилку у визначенні фокуса параболи:',
          problemText: 'Знайти фокус параболи $y^2 = 10x$.',
          solutionSteps: [
            { id: 'st1', stepNum: 'Крок 1', text: 'Порівнюємо з канонічною формою $y^2 = 2px$.' },
            { id: 'st2', stepNum: 'Крок 2', text: 'Записуємо параметр $p = 10$.' },
            { id: 'st3', stepNum: 'Крок 3', text: 'Беремо фокус $F(p/2; 0) = (5; 0)$.' },
          ],
          errorStepId: 'st2',
          correction: 'Коефіцієнт біля $x$ дорівнює $2p$, а не $p$! Правильно: $2p = 10 \\implies p = 5$, фокус $F(2.5; 0)$.',
          explanation: 'Не забувайте ділити коефіцієнт біля $x$ навпіл для знаходження $p$, і ще раз навпіл для фокуса $p/2$.',
        },
        {
          variantId: 'v2',
          prompt: 'Знайдіть помилку у записі дотичної до гіперболи:',
          problemText: 'Записати рівняння дотичної до $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$ у точці $(x_0, y_0)$.',
          solutionSteps: [
            { id: 'st1', stepNum: 'Крок 1', text: 'Виписуємо шаблон дотичної для кривих другого порядку.' },
            { id: 'st2', stepNum: 'Крок 2', text: 'Записуємо $\\frac{x_0x}{a^2} + \\frac{y_0y}{b^2} = 1$.' },
            { id: 'st3', stepNum: 'Крок 3', text: 'Перевіряємо, що точка $(x_0, y_0)$ лежить на кривій.' },
          ],
          errorStepId: 'st2',
          correction: 'Між доданками має бути знак «$-$», як у самому рівнянні гіперболи: $\\frac{x_0x}{a^2} - \\frac{y_0y}{b^2} = 1$.',
          explanation: 'Знак перед $y^2$ у канонічному рівнянні зберігається у формулі дотичної.',
        },
      ],
    },
    {
      id: 'q-m18-10',
      moduleId: 'mod18',
      type: 'numeric',
      prompt:
        '[Інтегроване повторення: Лекції 5 і 8] Еліпс $\\frac{x^2}{25} + \\frac{y^2}{9} = 1$ у площині $Oxy$ має фокуси $F_1(-4; 0; 0)$ і $F_2(4; 0; 0)$. Пряма через $F_2$, перпендикулярна до $Oxy$, перетинає площину $z = 6$ у точці $M(4; 0; 6)$. Знайдіть відстань $\\rho(F_1, M)$.',
      inputLabel: '$\\rho(F_1, M) =$',
      expected: 10,
      placeholder: 'Число',
      explanation: 'Різниця координат $\\overrightarrow{F_1M} = (8; 0; 6)$, тому $\\rho(F_1, M) = \\sqrt{8^2 + 0^2 + 6^2} = \\sqrt{100} = 10$.',
      theoryModuleId: 'mod15',
      theoryAnchorId: 'm15-coords-distance',
      theoryLinkLabel: 'Відстань між точками у просторі',
      variants: [
        {
          variantId: 'v1',
          prompt: '[Інтегроване повторення: Лекція 5] Точка $M$ на кривій має полярні координати $\\rho = 10$, $\\varphi = 60^\\circ$. Знайдіть її декартову абсцису $x$.',
          inputLabel: '$x =$',
          expected: 5,
          placeholder: 'Число',
          explanation: '$x = \\rho\\cos\\varphi = 10 \\cdot \\cos 60^\\circ = 10 \\cdot 0.5 = 5$.',
        },
        {
          variantId: 'v2',
          prompt: '[Інтегроване повторення: Лекція 8] Знайдіть кут (у градусах) між прямою $x = t,\\; y = 0,\\; z = t$ і площиною $Oxy$ ($z = 0$), у якій лежать фокуси конічних перерізів.',
          inputLabel: '$\\varphi =$',
          expected: 45,
          placeholder: 'Градуси',
          explanation: '$\\vec{q} = (1; 0; 1)$, $\\vec{n} = (0; 0; 1)$, $\\sin\\varphi = \\frac{1}{\\sqrt{2}} \\implies \\varphi = 45^\\circ$.',
        },
      ],
    },
  ],
};
