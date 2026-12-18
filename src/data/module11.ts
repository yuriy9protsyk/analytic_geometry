import type { CourseModule } from '../types/course';

export const module11: CourseModule = {
  id: 'mod11',
  code: 'Лекція 1',
  shortTitle: 'Матриці та операції',
  title: 'Лекція 1. Матриці та операції над ними',
  subtitle:
    'Означення і типи матриць, транспонування, лінійні операції, добуток матриць, властивості та обернена матриця',
  intro:
    'Матеріал за конспектом **Лекції 1** (лектор — проф. Ільків В. С., доктор фіз.-мат. наук): базові поняття матричної алгебри — від означень і типів матриць та транспонування до лінійних операцій, множення матриць, його властивостей і перевірки оберненої матриці.',
  theoryBlocks: [
    {
      id: 'm11-definitions',
      number: '1.1',
      title: 'Означення, позначення та основні типи матриць (Означення 1–8)',
      paragraphs: [
        '**Означення 1–2.** Прямокутна таблиця $A$ чисел, що складається з $m$ стрічок (рядків) та $n$ стовпців (колонок), називається **матрицею порядку (розміру) $m \\times n$**. Число $a_{ij}$ називається **елементом матриці**, де перший індекс $i$ задає номер рядка, а другий $j$ — номер стовпця.',
        '**Означення 3–5.** Якщо $m = n$, матриця називається **квадратною порядку $n$**. Матриця $B = (b_{ij})$ порядку $m \\times n$ **дорівнює** матриці $A = (a_{ij})$ порядку $m \\times n$, якщо $a_{ij} = b_{ij}$ для всіх $i, j$. Матриця $\\mathbf{0} = (0)_{i,j}$ з усіма нульовими елементами називається **нульовою** (нуль-матрицею).',
        '**Означення 6–8.** Квадратна матриця називається **діагональною** ($A = \\operatorname{diag}(a_{11}, \\ldots, a_{nn})$), якщо всі елементи поза головною діагоналлю дорівнюють нулю. Діагональна матриця $E = \\operatorname{diag}(1, \\ldots, 1)$ називається **одиничною**. Елементи $a_{11}, a_{22}, \\ldots, a_{nn}$ утворюють **головну діагональ**, а $a_{1n}, a_{2,n-1}, \\ldots, a_{n1}$ — **побічну діагональ (антидіагональ)**. Якщо $n = 1$, матриця називається **матрицею-стовпцем**, якщо $m = 1$ — **матрицею-рядком**.',
      ],
      formulas: [
        {
          id: 'm11-f-general',
          label: 'Загальний вигляд та скорочене позначення матриці порядку m × n',
          latex:
            'A = \\begin{pmatrix} a_{11} & a_{12} & \\cdots & a_{1n} \\\\ a_{21} & a_{22} & \\cdots & a_{2n} \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ a_{m1} & a_{m2} & \\cdots & a_{mn} \\end{pmatrix} = (a_{ij}) = (a_{ij})_{\\substack{i=1,\\ldots,m\\\\ j=1,\\ldots,n}}.',
          note: 'Перше число в розмірі $m \\times n$ — це завжди кількість **рядків**, друге — кількість **стовпців**.',
        },
        {
          id: 'm11-f-diag-id',
          label: 'Діагональна та одинична матриці порядку n',
          latex:
            'A = \\begin{pmatrix} a_{11} & 0 & \\cdots & 0 \\\\ 0 & a_{22} & \\cdots & 0 \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ 0 & 0 & \\cdots & a_{nn} \\end{pmatrix} = \\operatorname{diag}(a_{11}, \\ldots, a_{nn}), \\qquad E = \\begin{pmatrix} 1 & 0 & \\cdots & 0 \\\\ 0 & 1 & \\cdots & 0 \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ 0 & 0 & \\cdots & 1 \\end{pmatrix} = \\operatorname{diag}(1, \\ldots, 1).',
        },
        {
          id: 'm11-f-col-row',
          label: 'Матриця-стовпець (n = 1) і матриця-рядок (m = 1)',
          latex:
            '\\begin{pmatrix} a_{11} \\\\ a_{21} \\\\ \\vdots \\\\ a_{m1} \\end{pmatrix}, \\qquad \\begin{pmatrix} a_{11} & a_{12} & \\cdots & a_{1n} \\end{pmatrix}.',
        },
      ],
      properties: [
        {
          id: 'm11-p-idx-trap',
          marker: 'Пастка:',
          text: 'Не плутайте порядок індексів: $a_{23}$ — це елемент у **2-му рядку та 3-му стовпці**, а не навпаки! Так само $m \\times n$ означає $m$ рядків і $n$ стовпців.',
          highlight: true,
        },
        {
          id: 'm11-p-diag-geom',
          marker: 'Геометрія:',
          text: 'Діагональна матриця $\\operatorname{diag}(\\alpha, \\beta)$ у $\\mathbb{R}^2$ розтягує (або стискає / відбиває при від’ємних числах) простір уздовж осей $Ox$ у $|\\alpha|$ разів та $Oy$ у $|\\beta|$ разів; одинична матриця $E = \\operatorname{diag}(1, 1)$ залишає кожен вектор на місці.',
        },
      ],
      proof: {
        title: 'Індексні правила головної та побічної діагоналей',
        paragraphs: [
          'У квадратній матриці порядку $n$ обидва індекси $i, j$ пробігають множину $\\{1, 2, \\ldots, n\\}$. Елемент $a_{ij}$ лежить на **головній діагоналі** (від лівого верхнього до правого нижнього кута) тоді і тільки тоді, коли $i = j$.',
          'Елемент $a_{ij}$ лежить на **побічній діагоналі (антидіагоналі)** (від правого верхнього кута $(1, n)$ до лівого нижнього $(n, 1)$) тоді і тільки тоді, коли при збільшенні номера рядка $i$ на $1$ номер стовпця $j$ зменшується на $1$, тобто сума індексів стала:',
        ],
        formulas: [
          {
            id: 'm11-pf-diag',
            label: 'Характеризація обох діагоналей',
            latex:
              '\\text{головна: } i = j \\;(a_{11}, \\ldots, a_{nn}); \\qquad \\text{побічна: } i + j = n + 1 \\iff j = n + 1 - i \\;(a_{1n}, a_{2,n-1}, \\ldots, a_{n1}).',
          },
        ],
      },
    },
    {
      id: 'm11-transpose',
      number: '1.2',
      title: 'Транспонування матриці (Означення 9, Зауваження 1)',
      paragraphs: [
        '**Означення 9.** Нехай $A$ — матриця порядку $m \\times n$. Матрицю $A^T$ порядку $n \\times m$, рядками якої є відповідні стовпці матриці $A$ (і, навпаки, стовпцями якої є відповідні рядки матриці $A$), називають **транспонованою** до матриці $A$.',
        '**Зауваження 1.** Якщо $A = (a_{ij})$ при $i = 1, \\ldots, m$, $j = 1, \\ldots, n$, то $A^T = (a_{ji})$ при $i = 1, \\ldots, n$, $j = 1, \\ldots, m$. Зокрема, матриця-стовпець переходить у матрицю-рядок, а повторне транспонування повертає вихідну матрицю: $(A^T)^T = A$.',
      ],
      formulas: [
        {
          id: 'm11-f-transpose',
          label: 'Вигляд матриць A та Aᵀ',
          latex:
            'A = \\begin{pmatrix} a_{11} & a_{12} & \\cdots & a_{1n} \\\\ a_{21} & a_{22} & \\cdots & a_{2n} \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ a_{m1} & a_{m2} & \\cdots & a_{mn} \\end{pmatrix}, \\qquad A^T = \\begin{pmatrix} a_{11} & a_{21} & \\cdots & a_{m1} \\\\ a_{12} & a_{22} & \\cdots & a_{m2} \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ a_{1n} & a_{2n} & \\cdots & a_{mn} \\end{pmatrix}.',
        },
        {
          id: 'm11-f-transpose-props',
          label: 'Приклад і базові властивості транспонування',
          latex:
            '\\begin{pmatrix} a \\\\ b \\\\ \\vdots \\\\ c \\end{pmatrix}^T = \\begin{pmatrix} a & b & \\cdots & c \\end{pmatrix}, \\qquad (A^T)^T = A, \\qquad (AB)^T = B^T A^T.',
        },
      ],
      properties: [
        {
          id: 'm11-p-tr-trap',
          marker: 'Пастка:',
          text: 'Під час транспонування **добутку** порядок множників змінюється на протилежний: $(AB)^T = B^T A^T$, а **не** $A^T B^T$! Для прямокутних матриць вираз $A^T B^T$ найчастіше взагалі не визначений.',
          highlight: true,
        },
        {
          id: 'm11-p-tr-diag',
          marker: 'Властивість:',
          text: 'Головна діагональ квадратної матриці при транспонуванні залишається незмінною ($a_{ii} = a_{ii}$), а прямокутна матриця розміру $m \\times n$ змінює розмір на $n \\times m$.',
        },
      ],
      proof: {
        title: 'Поелементне доведення (Aᵀ)ᵀ = A та (AB)ᵀ = BᵀAᵀ',
        paragraphs: [
          'Позначимо $B = A^T$ порядку $n \\times m$, де $b_{ji} = a_{ij}$. Застосуємо транспонування ще раз: матриця $C = B^T = (A^T)^T$ має порядок $m \\times n$, а її елемент на позиції $(i, j)$ дорівнює $c_{ij} = b_{ji} = a_{ij}$ для всіх $i, j$. Отже, $(A^T)^T = A$.',
          'Нехай тепер $A$ має розмір $m \\times n$, а $B$ — $n \\times k$. Тоді $AB$ має розмір $m \\times k$, отже $(AB)^T$ має розмір $k \\times m$, як і $B^T A^T$ (бо $B^T$ є $k \\times n$, а $A^T$ є $n \\times m$). Порівнюємо $(i, j)$-й елемент обох матриць ($i = 1, \\ldots, k$, $j = 1, \\ldots, m$):',
        ],
        formulas: [
          {
            id: 'm11-pf-tr-prod',
            label: 'Рівність елементів (AB)ᵀ та BᵀAᵀ',
            latex:
              '\\bigl((AB)^T\\bigr)_{ij} = (AB)_{ji} = \\sum_{s=1}^{n} a_{js} b_{si} = \\sum_{s=1}^{n} (B^T)_{is} (A^T)_{sj} = (B^T A^T)_{ij}.',
          },
        ],
      },
    },
    {
      id: 'm11-linear-ops',
      number: '1.3',
      title: 'Лінійні операції: додавання матриць і множення на число (Означення 10–13)',
      paragraphs: [
        '**Означення 10–11.** **Сумою** двох матриць $A$ і $B$ **однакового розміру** $m \\times n$ називається матриця $C = A + B$ того ж розміру, елементи якої дорівнюють сумі відповідних елементів: $c_{ij} = a_{ij} + b_{ij}$. Для додавання справджуються **переставний** закон (комутативність) $A + B = B + A$ та **сполучний** закон (асоціативність) $(A + B) + C = A + (B + C)$.',
        '**Означення 12–13.** **Добутком числа $\\lambda$ на матрицю $A$** (або матриці $A$ на число $\\lambda$) називається матриця $\\lambda A = A\\lambda = (\\lambda a_{ij})$. Справджуються закони **дистрибутивності**: $\\lambda(A + B) = \\lambda A + \\lambda B$ та $(\\lambda + \\mu)A = \\lambda A + \\mu A$, а також рівності для нуля й одиниці: $A + \\mathbf{0} = A$, $0 \\cdot A = \\mathbf{0}$, $1 \\cdot A = A$.',
        '**Приклад 1 і Приклад 2 лекції.** Для $A = \\begin{pmatrix} 1 & 3 & 2 \\\\ 0 & 5 & -1 \\end{pmatrix}$ та $B = \\begin{pmatrix} 2 & 4 & 0 \\\\ 6 & -3 & 0 \\end{pmatrix}$ маємо $A + B = \\begin{pmatrix} 3 & 7 & 2 \\\\ 6 & 2 & -1 \\end{pmatrix}$. Для $A = \\begin{pmatrix} 1 & 0 & 2 \\\\ 0 & 3 & 1 \\end{pmatrix}$ і $B = \\begin{pmatrix} 9 & 3 & 0 \\\\ -2 & 0 & 6 \\end{pmatrix}$ комбінація $2A - B = \\begin{pmatrix} 2 & 0 & 4 \\\\ 0 & 6 & 2 \\end{pmatrix} - \\begin{pmatrix} 9 & 3 & 0 \\\\ -2 & 0 & 6 \\end{pmatrix} = \\begin{pmatrix} -7 & -3 & 4 \\\\ 2 & 6 & -4 \\end{pmatrix}$.',
      ],
      formulas: [
        {
          id: 'm11-f-add-scalar',
          label: 'Означення суми A + B та добутку λA',
          latex:
            'A + B = (a_{ij} + b_{ij}), \\qquad \\lambda A = A\\lambda = (\\lambda a_{ij}).',
        },
        {
          id: 'm11-f-lin-laws',
          label: 'Закони лінійних операцій та властивості 0 і 1',
          latex:
            '\\begin{aligned} &A + B = B + A, \\qquad (A + B) + C = A + (B + C), \\\\ &\\lambda(A + B) = \\lambda A + \\lambda B, \\qquad (\\lambda + \\mu)A = \\lambda A + \\mu A, \\\\ &A + \\mathbf{0} = A, \\qquad 0 \\cdot A = \\mathbf{0}, \\qquad 1 \\cdot A = A. \\end{aligned}',
        },
      ],
      properties: [
        {
          id: 'm11-p-minus-trap',
          marker: 'Пастка:',
          text: 'Різниця $A - B$ — це скорочений запис $A + (-1)\\cdot B$. У **Прикладі 2** лекції на слайді 6 інколи трапляється одруківка $c_{21} = 6$, але правильне обчислення: $c_{21} = 2 \\cdot 0 - (-2) = 0 + 2 = 2$. Завжди беріть від’ємні елементи $B$ у дужки!',
          highlight: true,
        },
        {
          id: 'm11-p-size-add',
          marker: 'Умова:',
          text: 'Матриці **різних** розмірів додавати чи віднімати не можна — сума $A + B$ просто не визначена (Зауваження 2).',
        },
      ],
      proof: {
        title: 'Виведення комутативності та дистрибутивності з властивостей дійсних чисел',
        paragraphs: [
          'Оскільки лінійні операції над матрицями одного розміру $m \\times n$ виконуються поелементно, кожна матрична тотожність зводиться до відповідної аксіоми дійсних чисел для довільної пари індексів $(i, j)$:',
          'Аналогічно доводяться асоціативність додавання $((a_{ij}+b_{ij})+c_{ij} = a_{ij}+(b_{ij}+c_{ij}))$ і властивості нейтральних елементів ($a_{ij}+0 = a_{ij}$, $0\\cdot a_{ij}=0$, $1\\cdot a_{ij}=a_{ij}$).',
        ],
        formulas: [
          {
            id: 'm11-pf-lin-laws',
            label: 'Поелементна перевірка законів',
            latex:
              '\\begin{aligned} &(A + B)_{ij} = a_{ij} + b_{ij} = b_{ij} + a_{ij} = (B + A)_{ij}, \\\\ &\\bigl(\\lambda(A + B)\\bigr)_{ij} = \\lambda(a_{ij} + b_{ij}) = \\lambda a_{ij} + \\lambda b_{ij} = (\\lambda A + \\lambda B)_{ij}, \\\\ &\\bigl((\\lambda + \\mu)A\\bigr)_{ij} = (\\lambda + \\mu)a_{ij} = \\lambda a_{ij} + \\mu a_{ij} = (\\lambda A + \\mu A)_{ij}. \\end{aligned}',
          },
        ],
      },
      interactiveLabId: 'm11-matrix-ops-lab',
      mission: {
        id: 'mis-m11-linear-ops',
        title: 'Місія: відтвори Приклад 2 та транспонуй',
        description:
          'Виставте коефіцієнти для обчислення C = 2A − B (λ = 2, μ = −1) і перемкніть режим на показ транспонованої матриці Cᵀ.',
        conditions: {
          lambda: { equals: 2 },
          mu: { equals: -1 },
          view: { modeEquals: 'transpose' },
        },
        successMessage:
          'Чудово! Отримано C = 2A − B із правильним елементом c₂₁ = 2 та транспоновану матрицю Cᵀ розміру 3 × 2.',
      },
    },
    {
      id: 'm11-multiplication',
      number: '1.4',
      title: 'Добуток матриць та властивості множення (Означення 14, Зауваження 2–4)',
      paragraphs: [
        '**Означення 14.** **Добутком** матриці $A$ розміру $m \\times n$ на матрицю $B$ розміру $n \\times k$ називається матриця $C = AB$ розміру $m \\times k$, кожен елемент $c_{ij}$ якої дорівнює сумі добутків елементів $i$-го рядка матриці $A$ на відповідні елементи $j$-го стовпця матриці $B$.',
        '**Зауваження 2–4.** Якщо кількість стовпців $A$ не дорівнює кількості рядків $B$, добуток $AB$ не визначений. Для квадратних матриць однакового порядку $AB$, $BA$, $A+B$, $B+A$ визначені завжди; для **будь-якої** матриці $A$ завжди визначені добутки $A^T A$ і $A A^T$. Проте множення матриць **некомутативне**: зазвичай $AB \\ne BA$ (Приклад 5: $AB = \\mathbf{0}$, але $BA \\ne \\mathbf{0}$).',
        '**Властивості та одинична матриця (слайд 9, Приклад 6).** Справджуються **розподільний** закон $(A+B)C = AC+BC$, $C(A+B) = CA+CB$ та **сполучний** закон $(AB)C = A(BC)$. Для будь-якої квадратної матриці $A$ порядку $n$ одинична матриця $E$ є нейтральною щодо множення: $A \\cdot E = E \\cdot A = A$.',
      ],
      formulas: [
        {
          id: 'm11-f-mul',
          label: 'Правило «рядок на стовпець» для AB',
          latex:
            'c_{ij} = a_{i1}b_{1j} + a_{i2}b_{2j} + \\cdots + a_{in}b_{nj} = \\sum_{s=1}^{n} a_{is} b_{sj} \\qquad (A_{m\\times n} \\cdot B_{n\\times k} = C_{m\\times k}).',
          note: 'Узгодження внутрішніх індексів: $(m \\times \\mathbf{n}) \\cdot (\\mathbf{n} \\times k) \\to m \\times k$.',
        },
        {
          id: 'm11-f-mul-laws',
          label: 'Дистрибутивність, асоціативність і нейтральність E',
          latex:
            '(A + B)C = AC + BC, \\quad C(A + B) = CA + CB, \\quad (AB)C = A(BC), \\quad A\\cdot E = E\\cdot A = A.',
        },
        {
          id: 'm11-f-ex5',
          label: 'Приклад 5 лекції — порушення комутативності та дільники нуля',
          latex:
            'A = \\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix},\\; B = \\begin{pmatrix} 0 & 0 \\\\ 1 & 0 \\end{pmatrix} \\implies AB = \\begin{pmatrix} 0 & 0 \\\\ 0 & 0 \\end{pmatrix}, \\quad BA = \\begin{pmatrix} 0 & 0 \\\\ 1 & 0 \\end{pmatrix} \\ne AB.',
        },
      ],
      properties: [
        {
          id: 'm11-p-mul-trap',
          marker: 'Пастка:',
          text: 'У матричній алгебрі з рівності $AB = \\mathbf{0}$ **не випливає**, що $A = \\mathbf{0}$ або $B = \\mathbf{0}$ (це показано у Прикладі 5!). Так само формула $(A+B)^2 = A^2 + 2AB + B^2$ хибна, якщо $AB \\ne BA$ — правильно $A^2 + AB + BA + B^2$.',
          highlight: true,
        },
        {
          id: 'm11-p-ata-size',
          marker: 'Орієнтир:',
          text: 'Якщо $A$ має розмір $m \\times n$, то $A^T A$ завжди є **квадратною** матрицею порядку $n$, а $A A^T$ — **квадратною** матрицею порядку $m$.',
        },
      ],
      proof: {
        title: 'Доведення асоціативності (AB)C = A(BC) і рівності AE = EA = A',
        paragraphs: [
          'Нехай $A$ має розмір $m \\times n$, $B$ — $n \\times k$, $C$ — $k \\times p$. За означенням добутку розпишемо $(i, j)$-й елемент матриці $(AB)C$ через подвійну суму і змінимо порядок підсумовування за $s$ і $r$:',
          'Для одиничної матриці $E = (\\delta_{sj})$, де символ Кронекера $\\delta_{sj} = 1$ при $s = j$ і $\\delta_{sj} = 0$ при $s \\ne j$, у сумі залишається єдиний ненульовий доданок: $(AE)_{ij} = \\sum_{s=1}^n a_{is}\\delta_{sj} = a_{ij}$, і аналогічно $(EA)_{ij} = \\sum_{s=1}^n \\delta_{is}a_{sj} = a_{ij}$.',
        ],
        formulas: [
          {
            id: 'm11-pf-assoc',
            label: 'Перестановка сум у добутку трьох матриць',
            latex:
              '\\bigl((AB)C\\bigr)_{ij} = \\sum_{r=1}^{k} \\left(\\sum_{s=1}^{n} a_{is} b_{sr}\\right) c_{rj} = \\sum_{s=1}^{n} a_{is} \\left(\\sum_{r=1}^{k} b_{sr} c_{rj}\\right) = \\bigl(A(BC)\\bigr)_{ij}.',
          },
        ],
      },
    },
    {
      id: 'm11-inverse',
      number: '1.5',
      title: 'Обернена матриця та перевірка умови A·A⁻¹ = E (Означення 15, Зауваження 5)',
      paragraphs: [
        '**Означення 15.** Квадратна матриця $A^{-1}$ називається **оберненою** до квадратної матриці $A$ того ж порядку $n$, якщо виконується двостороння рівність $A \\cdot A^{-1} = A^{-1} \\cdot A = E$.',
        '**Зауваження 5.** Якщо матриця не є квадратною ($m \\ne n$), вона **не має** оберненої. Крім того, не кожна квадратна матриця має обернену (наприклад, нульова матриця або матриця з нульовим рядком не мають оберненої, адже добуток на будь-яку матрицю дасть нуль або нульовий рядок, а не $E$).',
        '**Швидка формула для $2 \\times 2$ і Приклад 7 лекції.** Для $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ при $ad - bc \\ne 0$ обернена знаходиться миттєво через обмін елементів головної діагоналі й зміну знаків на побічній. У Прикладі 7 (слайд 10) перевіряється, що для $A = \\begin{pmatrix} 1 & 3 & -3 \\\\ 2 & -3 & 3 \\\\ 1 & 0 & 1 \\end{pmatrix}$ оберненою є $A^{-1} = \\begin{pmatrix} 1/3 & 1/3 & 0 \\\\ -1/9 & -4/9 & 1 \\\\ -1/3 & -1/3 & 1 \\end{pmatrix}$.',
      ],
      formulas: [
        {
          id: 'm11-f-inv-def',
          label: 'Означення оберненої матриці та правило для добутку',
          latex:
            'A \\cdot A^{-1} = A^{-1} \\cdot A = E, \\qquad (AB)^{-1} = B^{-1} A^{-1}.',
        },
        {
          id: 'm11-f-inv-2x2',
          label: 'Швидка формула оберненої матриці 2 × 2 (при ad − bc ≠ 0)',
          latex:
            '\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}^{-1} = \\frac{1}{ad - bc} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}.',
        },
        {
          id: 'm11-f-inv-ex7',
          label: 'Перевірка з Прикладу 7 лекції',
          latex:
            '\\begin{pmatrix} 1 & 3 & -3 \\\\ 2 & -3 & 3 \\\\ 1 & 0 & 1 \\end{pmatrix} \\begin{pmatrix} 1/3 & 1/3 & 0 \\\\ -1/9 & -4/9 & 1 \\\\ -1/3 & -1/3 & 1 \\end{pmatrix} = \\begin{pmatrix} 1/3 - 1/3 + 1 & 1/3 - 4/3 + 1 & 0 + 3 - 3 \\\\ 2/3 + 1/3 - 1 & 2/3 + 4/3 - 1 & 0 - 3 + 3 \\\\ 1/3 + 0 - 1/3 & 1/3 + 0 - 1/3 & 0 + 0 + 1 \\end{pmatrix} = E.',
        },
      ],
      properties: [
        {
          id: 'm11-p-inv-trap',
          marker: 'Пастка:',
          text: 'Обернена матриця $A^{-1}$ — це **не** матриця з обернених чисел $(1/a_{ij})$! Також для добутку діє «правило шкарпеток і черевиків»: $(AB)^{-1} = B^{-1} A^{-1}$ (спочатку роззуваємо черевики, потім знімаємо шкарпетки).',
          highlight: true,
        },
        {
          id: 'm11-p-inv-geom',
          marker: 'Геометрія:',
          text: 'Якщо $A$ задає лінійне перетворення площини, то $A^{-1}$ точно **повертає** кожен вектор назад: спочатку дія $B = A^{-1}$, потім $A$ (або навпаки) залишає всі вектори нерухомими ($AB\\vec{x} = E\\vec{x} = \\vec{x}$).',
        },
      ],
      proof: {
        title: 'Єдиність оберненої матриці та формула (AB)⁻¹ = B⁻¹A⁻¹',
        paragraphs: [
          'Припустимо, що квадратна матриця $A$ має дві обернені матриці $B$ і $C$, тобто $AB = BA = E$ і $AC = CA = E$. Використовуючи асоціативність множення та нейтральність $E$, маємо $B = BE = B(AC) = (BA)C = EC = C$. Отже, обернена матриця єдина.',
          'Якщо $A$ і $B$ — оборотні квадратні матриці порядку $n$, перевіримо, що матриця $B^{-1}A^{-1}$ задовольняє означення оберненої до $AB$:',
        ],
        formulas: [
          {
            id: 'm11-pf-inv-prod',
            label: 'Двостороння перевірка оберненої до добутку',
            latex:
              '(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = AEA^{-1} = AA^{-1} = E, \\qquad (B^{-1}A^{-1})(AB) = B^{-1}(A^{-1}A)B = B^{-1}EB = B^{-1}B = E.',
          },
        ],
      },
      interactiveLabId: 'm11-matrix-mult-lab',
      mission: {
        id: 'mis-m11-inverse',
        title: 'Місія: знайди обернену матрицю B = A⁻¹',
        description:
          'Залиште пресет «Некомутативна» (A = [[2, 1], [1, 1]]) і підберіть повзунками елементи матриці B так, щоб AB = BA = E.',
        conditions: {
          preset: { modeEquals: 'noncomm' },
          isIdentity: { equals: 1 },
        },
        successMessage:
          'Точно в ціль! B = [[1, −1], [−1, 2]] — єдина обернена матриця A⁻¹, тому вектор (1; 1) під дією AB не змінюється.',
      },
    },
  ],
  cheatSheet: [
    {
      id: 'm11-cs1',
      given: 'Матриця A розміру m × n, головна й побічна діагоналі',
      formulaLatex: 'A = (a_{ij}), \\quad \\text{головна: } i = j, \\quad \\text{побічна: } i + j = n + 1',
      tip: 'Перший індекс завжди рядок, другий — стовпець',
      anchorId: 'm11-definitions',
    },
    {
      id: 'm11-cs2',
      given: 'Транспонована матриця Aᵀ',
      formulaLatex: '(A^T)_{ji} = a_{ij}, \\quad (A^T)^T = A, \\quad (AB)^T = B^T A^T',
      tip: 'Рядки стають стовпцями; у добутку порядок множників змінюється',
      anchorId: 'm11-transpose',
    },
    {
      id: 'm11-cs3',
      given: 'Сума матриць та множення на число',
      formulaLatex: '(A + B)_{ij} = a_{ij} + b_{ij}, \\quad (\\lambda A)_{ij} = \\lambda a_{ij}',
      tip: 'Працює лише для матриць однакового розміру',
      anchorId: 'm11-linear-ops',
    },
    {
      id: 'm11-cs4',
      given: 'Добуток A(m×n) · B(n×k)',
      formulaLatex: 'c_{ij} = \\sum_{s=1}^{n} a_{is} b_{sj}, \\quad AB \\ne BA \\text{ (зазвичай)}',
      tip: 'Множимо i-й рядок A на j-й стовпець B; AᵀA і AAᵀ існують завжди',
      anchorId: 'm11-multiplication',
    },
    {
      id: 'm11-cs5',
      given: 'Перевірка оберненої матриці',
      formulaLatex: 'A \\cdot A^{-1} = A^{-1} \\cdot A = E, \\quad (AB)^{-1} = B^{-1}A^{-1}',
      tip: 'Неквадратна матриця не має оберненої',
      anchorId: 'm11-inverse',
    },
    {
      id: 'm11-cs6',
      given: 'Обернена матриця 2 × 2',
      formulaLatex: '\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}^{-1} = \\frac{1}{ad - bc} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}',
      tip: 'Існує лише коли ad − bc ≠ 0',
      anchorId: 'm11-inverse',
    },
  ],
  examples: [
    {
      id: 'ex-11-1-basic',
      subtopicId: '1.1',
      subtopicTitle: 'Лінійні операції та транспонування',
      level: 'basic',
      title: 'Додавання матриць та елемент транспонованої (Приклад 1 лекції)',
      statement:
        'Обчисліть суму $C = A + B$ для матриць $A = \\begin{pmatrix} 1 & 3 & 2 \\\\ 0 & 5 & -1 \\end{pmatrix}$ та $B = \\begin{pmatrix} 2 & 4 & 0 \\\\ 6 & -3 & 0 \\end{pmatrix}$, а потім знайдіть елемент $(C^T)_{32}$.',
      givens: [
        { id: 'g1', symbolLatex: 'A', valueLatex: '\\begin{pmatrix} 1 & 3 & 2 \\\\ 0 & 5 & -1 \\end{pmatrix}', color: 'blue' },
        { id: 'g2', symbolLatex: 'B', valueLatex: '\\begin{pmatrix} 2 & 4 & 0 \\\\ 6 & -3 & 0 \\end{pmatrix}', color: 'emerald' },
      ],
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Додаємо відповідні елементи першого рядка',
          prompt: 'Обчисліть елементи першого рядка матриці $C = A + B$:',
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: 'c_{11} =' },
              { id: 'b1', kind: 'blank', blankId: 'c11', placeholder: 'c₁₁', expected: ['3'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\; c_{12} =' },
              { id: 'b2', kind: 'blank', blankId: 'c12', placeholder: 'c₁₂', expected: ['7'], color: 'emerald', width: 'sm' },
              { id: 'm3', kind: 'math', latex: ',\\; c_{13} =' },
              { id: 'b3', kind: 'blank', blankId: 'c13', placeholder: 'c₁₃', expected: ['2'], color: 'amber', width: 'sm' },
            ],
          },
          hint: 'Додайте попарно: $1+2$, $3+4$ і $2+0$.',
          why: 'Матриці обоє мають розмір $2 \\times 3$, тому сума $A + B$ визначена і виконується поелементно.',
          resultFormula: 'c_{11} = 3,\\quad c_{12} = 7,\\quad c_{13} = 2',
          visualStep: 1,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Обчислюємо другий рядок C',
          prompt: 'Заповніть елементи другого рядка матриці $C = A + B$:',
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: 'c_{21} =' },
              { id: 'b1', kind: 'blank', blankId: 'c21', placeholder: 'c₂₁', expected: ['6'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\; c_{22} =' },
              { id: 'b2', kind: 'blank', blankId: 'c22', placeholder: 'c₂₂', expected: ['2'], color: 'emerald', width: 'sm' },
              { id: 'm3', kind: 'math', latex: ',\\; c_{23} =' },
              { id: 'b3', kind: 'blank', blankId: 'c23', placeholder: 'c₂₃', expected: ['-1'], color: 'rose', width: 'sm' },
            ],
          },
          hint: 'Обчисліть $0+6$, $5+(-3)$ і $(-1)+0$.',
          why: 'Отримуємо повну суму матриць із Прикладу 1 лекції.',
          resultFormula: 'C = \\begin{pmatrix} 3 & 7 & 2 \\\\ 6 & 2 & -1 \\end{pmatrix}',
          visualStep: 1,
        },
        {
          id: 's3',
          microGoal: 'Крок 3: Знаходимо елемент транспонованої матриці (Cᵀ)₃₂',
          prompt: 'Чому дорівнює елемент $(C^T)_{32}$ у 3-му рядку та 2-му стовпці матриці $C^T$?',
          interaction: {
            type: 'numeric',
            label: '$(C^T)_{32} =$',
            expected: -1,
            placeholder: 'Число',
          },
          hint: 'За означенням транспонування $(C^T)_{32} = c_{23}$.',
          why: 'Транспонування міняє індекси місцями: 2-й рядок $C$ стає 2-м стовпцем $C^T$, тому $(C^T)_{32} = c_{23} = -1$.',
          resultFormula: 'C^T = \\begin{pmatrix} 3 & 6 \\\\ 7 & 2 \\\\ 2 & -1 \\end{pmatrix} \\implies (C^T)_{32} = -1',
          visualStep: 1,
        },
      ],
      finalAnswer: '$C = \\begin{pmatrix} 3 & 7 & 2 \\\\ 6 & 2 & -1 \\end{pmatrix}$, $(C^T)_{32} = -1$.',
      visual: {
        dimension: '2d',
        caption: 'Поелементне додавання перших двох стовпців A і B як додавання векторів (1; 3) + (2; 4) = (3; 7).',
        scene: {
          kind: '2d-euclidean-vectors',
          x: [1, 3],
          y: [2, 4],
          showSum: true,
        },
      },
    },
    {
      id: 'ex-11-1-practical',
      subtopicId: '1.1',
      subtopicTitle: 'Лінійні операції та транспонування',
      level: 'practical',
      title: 'Лінійна комбінація 2A − B і транспонування (Приклад 2 лекції)',
      statement:
        'Дано матриці $A = \\begin{pmatrix} 1 & 0 & 2 \\\\ 0 & 3 & 1 \\end{pmatrix}$ та $B = \\begin{pmatrix} 9 & 3 & 0 \\\\ -2 & 0 & 6 \\end{pmatrix}$. Знайдіть $C = 2A - B$ (зверніть увагу на знак $c_{21}$!) і суму елементів першого стовпця матриці $C^T$.',
      givens: [
        { id: 'g1', symbolLatex: 'A', valueLatex: '\\begin{pmatrix} 1 & 0 & 2 \\\\ 0 & 3 & 1 \\end{pmatrix}', color: 'blue' },
        { id: 'g2', symbolLatex: 'B', valueLatex: '\\begin{pmatrix} 9 & 3 & 0 \\\\ -2 & 0 & 6 \\end{pmatrix}', color: 'emerald' },
        { id: 'g3', symbolLatex: '\\lambda,\\; \\mu', valueLatex: '2,\\; -1', color: 'amber' },
      ],
      step0Plan: {
        prompt:
          'Потрібно знайти $C = 2A - B$ та суму елементів першого стовпця транспонованої матриці $C^T$. Який план дій є найзручнішим і захищає від помилок зі знаками?',
        options: [
          {
            id: 'a',
            text: 'Спочатку помножити всі елементи $A$ на $2$, далі поелементно відняти відповідні елементи $B$ (взявши від’ємні в дужки), а потім записати 1-й рядок $C$ як 1-й стовпець $C^T$ і додати його елементи',
          },
          {
            id: 'b',
            text: 'Спочатку помножити матрицю $A$ на $B$, а потім помножити результат на $2$',
          },
          {
            id: 'c',
            text: 'Відняти від $A$ матрицю $B$, а на $2$ помножити лише елементи першого рядка',
          },
        ],
        correctId: 'a',
        hint: 'При множенні на скаляр $2$ масштабується КОЖЕН елемент матриці $A$, а 1-й стовпець $C^T$ — це 1-й рядок $C$.',
        explanation:
          'Окреме обчислення $2A$ перед відніманням $B$ усуває типові арифметичні помилки на подвійних мінусах на кшталт $0 - (-2) = 2$.',
      },
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Обчислюємо 2A та перший рядок C = 2A − B',
          prompt: 'У $2A = \\begin{pmatrix} 2 & 0 & 4 \\\\ 0 & 6 & 2 \\end{pmatrix}$ відніміть $B$. Заповніть перший рядок матриці $C$:',
          predictVisual: {
            prompt:
              'Для другого стовпця $A$ — вектор $\\vec{e}_1 = (0; 3)$ і другого стовпця $B$ — вектор $\\vec{e}_2 = (3; 0)$ до побудови комбінації $2\\vec{e}_1 - \\vec{e}_2$ передбачте, у якій координатній чверті лежатиме результуючий вектор:',
            options: [
              { id: 'a', text: 'У II чверті ($x < 0$, $y > 0$)' },
              { id: 'b', text: 'У I чверті ($x > 0$, $y > 0$)' },
              { id: 'c', text: 'У III чверті ($x < 0$, $y < 0$)' },
              { id: 'd', text: 'У IV чверті ($x > 0$, $y < 0$)' },
            ],
            correctId: 'a',
            explanation:
              '$2(0; 3) - (3; 0) = (-3; 6)$: абсциса від’ємна ($-3 < 0$), ордината додатна ($6 > 0$), отже вектор потрапляє у II чверть.',
          },
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: 'c_{11} =' },
              { id: 'b1', kind: 'blank', blankId: 'c11', placeholder: 'c₁₁', expected: ['-7'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\; c_{12} =' },
              { id: 'b2', kind: 'blank', blankId: 'c12', placeholder: 'c₁₂', expected: ['-3'], color: 'emerald', width: 'sm' },
              { id: 'm3', kind: 'math', latex: ',\\; c_{13} =' },
              { id: 'b3', kind: 'blank', blankId: 'c13', placeholder: 'c₁₃', expected: ['4'], color: 'amber', width: 'sm' },
            ],
          },
          hint: 'Обчисліть $2 - 9$, $0 - 3$ і $4 - 0$.',
          why: 'Отримали перший рядок $(-7,\\; -3,\\; 4)$ матриці $C$.',
          resultFormula: 'c_{11} = -7,\\quad c_{12} = -3,\\quad c_{13} = 4',
          visualStep: 1,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Обчислюємо другий рядок C (увага на подвійний мінус!)',
          prompt: 'Заповніть елементи другого рядка матриці $C = 2A - B$:',
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: 'c_{21} =' },
              { id: 'b1', kind: 'blank', blankId: 'c21', placeholder: 'c₂₁', expected: ['2'], color: 'rose', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\; c_{22} =' },
              { id: 'b2', kind: 'blank', blankId: 'c22', placeholder: 'c₂₂', expected: ['6'], color: 'emerald', width: 'sm' },
              { id: 'm3', kind: 'math', latex: ',\\; c_{23} =' },
              { id: 'b3', kind: 'blank', blankId: 'c23', placeholder: 'c₂₃', expected: ['-4'], color: 'amber', width: 'sm' },
            ],
          },
          hint: 'Обчисліть $0 - (-2) = 2$, $6 - 0 = 6$ та $2 - 6 = -4$.',
          why: 'Саме тут на слайді 6 лекції інколи трапляється одруківка $6$ замість $2$: насправді $2 \\cdot 0 - (-2) = 2$.',
          resultFormula: 'C = \\begin{pmatrix} -7 & -3 & 4 \\\\ 2 & 6 & -4 \\end{pmatrix}',
          visualStep: 1,
        },
        {
          id: 's3',
          microGoal: 'Крок 3: Сума елементів першого стовпця матриці Cᵀ',
          prompt: 'Запишіть перший стовпець матриці $C^T$ (це перший рядок $C$) і обчисліть суму його елементів:',
          interaction: {
            type: 'numeric',
            label: '$S =$',
            expected: -6,
            placeholder: 'Число',
          },
          hint: 'Перший стовпець $C^T$ — це $(-7,\\; -3,\\; 4)^T$. Додайте $-7 + (-3) + 4$.',
          why: 'При транспонуванні 1-й рядок $C$ повністю переходить у 1-й стовпець $C^T$.',
          resultFormula: 'S = -7 + (-3) + 4 = -6',
          visualStep: 1,
        },
      ],
      finalAnswer: '$C = \\begin{pmatrix} -7 & -3 & 4 \\\\ 2 & 6 & -4 \\end{pmatrix}$, сума 1-го стовпця $C^T$ дорівнює $-6$.',
      visual: {
        dimension: '2d',
        caption: 'Лінійна комбінація других стовпців матриць A і B: 2·(0; 3) − (3; 0) = (−3; 6) у II чверті.',
        scene: {
          kind: '2d-linear-basis',
          e1: [0, 3],
          e2: [3, 0],
          c1: 2,
          c2: -1,
          showParallelogram: true,
          highlightFirstQuadrant: true,
          targetLabel: '(-3; 6)',
        },
      },
    },
    {
      id: 'ex-11-2-basic',
      subtopicId: '1.2',
      subtopicTitle: 'Множення матриць та некомутативність',
      level: 'basic',
      title: 'Добуток прямокутної та квадратної матриць (Приклад 3 лекції)',
      statement:
        'Обчисліть добуток $C = A \\cdot B$, де $A = \\begin{pmatrix} 3 & -1 \\\\ 2 & 5 \\\\ 1 & -4 \\end{pmatrix}$ та $B = \\begin{pmatrix} 5 & -2 \\\\ 4 & 3 \\end{pmatrix}$, і перевірте, чи визначено $B \\cdot A$.',
      givens: [
        { id: 'g1', symbolLatex: 'A', valueLatex: '\\begin{pmatrix} 3 & -1 \\\\ 2 & 5 \\\\ 1 & -4 \\end{pmatrix}\\;(3\\times 2)', color: 'blue' },
        { id: 'g2', symbolLatex: 'B', valueLatex: '\\begin{pmatrix} 5 & -2 \\\\ 4 & 3 \\end{pmatrix}\\;(2\\times 2)', color: 'emerald' },
      ],
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Перевіряємо існування та розміри добутків AB і BA',
          prompt: 'Оберіть правильне твердження про розміри $AB$ і $BA$:',
          interaction: {
            type: 'choice',
            options: [
              { id: 'a', text: '$AB$ визначений і має розмір $3 \\times 2$; $BA$ не визначений' },
              { id: 'b', text: '$AB$ визначений і має розмір $2 \\times 3$; $BA$ визначений' },
              { id: 'c', text: 'Обидва добутки не визначені через різні розміри' },
            ],
            correctId: 'a',
          },
          hint: 'Порівняйте внутрішні розміри: $(3 \\times 2)\\cdot(2 \\times 2)$ проти $(2 \\times 2)\\cdot(3 \\times 2)$.',
          why: 'Кількість стовпців $A$ (2) дорівнює кількості рядків $B$ (2), тому $AB$ має розмір $3 \\times 2$; для $BA$ маємо $2 \\ne 3$.',
          resultFormula: 'A_{3\\times 2} B_{2\\times 2} = C_{3\\times 2}, \\qquad BA \\text{ — не визначений}',
          visualStep: 0,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Обчислюємо перший рядок матриці C = AB',
          prompt: 'Заповніть елементи першого рядка $c_{11}$ та $c_{12}$:',
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: 'c_{11} =' },
              { id: 'b1', kind: 'blank', blankId: 'c11', placeholder: 'c₁₁', expected: ['11'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\qquad c_{12} =' },
              { id: 'b2', kind: 'blank', blankId: 'c12', placeholder: 'c₁₂', expected: ['-9'], color: 'rose', width: 'sm' },
            ],
          },
          hint: '$c_{11} = 3\\cdot 5 + (-1)\\cdot 4 = 15 - 4$; $c_{12} = 3\\cdot(-2) + (-1)\\cdot 3 = -6 - 3$.',
          why: 'Множимо 1-й рядок $A$ послідовно на 1-й та 2-й стовпці $B$.',
          resultFormula: 'c_{11} = 11,\\quad c_{12} = -9',
          visualStep: 1,
        },
        {
          id: 's3',
          microGoal: 'Крок 3: Обчислюємо другий та третій рядки C',
          prompt: 'Заповніть решту елементів $c_{21}, c_{22}, c_{31}, c_{32}$:',
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: 'c_{21}=' },
              { id: 'b1', kind: 'blank', blankId: 'c21', placeholder: 'c₂₁', expected: ['30'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\; c_{22}=' },
              { id: 'b2', kind: 'blank', blankId: 'c22', placeholder: 'c₂₂', expected: ['11'], color: 'emerald', width: 'sm' },
              { id: 'm3', kind: 'math', latex: ',\\; c_{31}=' },
              { id: 'b3', kind: 'blank', blankId: 'c31', placeholder: 'c₃₁', expected: ['-11'], color: 'amber', width: 'sm' },
              { id: 'm4', kind: 'math', latex: ',\\; c_{32}=' },
              { id: 'b4', kind: 'blank', blankId: 'c32', placeholder: 'c₃₂', expected: ['-14'], color: 'rose', width: 'sm' },
            ],
          },
          hint: 'Рядок 2: $2\\cdot 5+5\\cdot 4$, $2(-2)+5\\cdot 3$. Рядок 3: $1\\cdot 5-4\\cdot 4$, $1(-2)-4\\cdot 3$.',
          why: 'Усі 6 елементів точно відтворюють Приклад 3 лекції.',
          resultFormula: 'AB = \\begin{pmatrix} 11 & -9 \\\\ 30 & 11 \\\\ -11 & -14 \\end{pmatrix}',
          visualStep: 1,
        },
      ],
      finalAnswer: '$AB = \\begin{pmatrix} 11 & -9 \\\\ 30 & 11 \\\\ -11 & -14 \\end{pmatrix}$, добуток $BA$ не визначений.',
      visual: {
        dimension: '2d',
        caption: 'Дія матриці B на перший базисний вектор (1; 0): результатом є перший стовпець (5; 4).',
        scene: {
          kind: '2d-linear-transform',
          matrix: [
            [5, -2],
            [4, 3],
          ],
          testVec: [1, 0],
          showUnitCircleImage: false,
        },
      },
    },
    {
      id: 'ex-11-2-practical',
      subtopicId: '1.2',
      subtopicTitle: 'Множення матриць та некомутативність',
      level: 'practical',
      title: 'Множення на вектор-стовпець і дільники нуля (Приклади 4–5 лекції)',
      statement:
        'Обчисліть добуток $A\\vec{x}$ для $A = \\begin{pmatrix} 2 & 5 & 4 & 3 \\\\ 3 & -2 & 1 & 6 \\\\ 2 & 1 & -3 & 5 \\end{pmatrix}$, $\\vec{x} = \\begin{pmatrix} 1 \\\\ -2 \\\\ 3 \\\\ 7 \\end{pmatrix}$, а також перевірте некомутативність матриць $P = \\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}$ і $Q = \\begin{pmatrix} 0 & 0 \\\\ 1 & 0 \\end{pmatrix}$.',
      givens: [
        { id: 'g1', symbolLatex: 'A', valueLatex: '\\begin{pmatrix} 2 & 5 & 4 & 3 \\\\ 3 & -2 & 1 & 6 \\\\ 2 & 1 & -3 & 5 \\end{pmatrix}', color: 'blue' },
        { id: 'g2', symbolLatex: '\\vec{x}', valueLatex: '(1; -2; 3; 7)^T', color: 'emerald' },
        { id: 'g3', symbolLatex: 'P,\\; Q', valueLatex: '\\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix},\\; \\begin{pmatrix} 0 & 0 \\\\ 1 & 0 \\end{pmatrix}', color: 'amber' },
      ],
      step0Plan: {
        prompt:
          'Потрібно обчислити $A_{3\\times 4}\\vec{x}_{4\\times 1}$ і порівняти $PQ$ із $QP$. Який план дій правильний?',
        options: [
          {
            id: 'a',
            text: 'Для $A\\vec{x}$ знайти три скалярні добутки кожного рядка $A$ на стовпець $\\vec{x}$ (отримаємо стовпець $3\\times 1$), а потім окремо обчислити $PQ$ і $QP$ у заданому порядку множників',
          },
          {
            id: 'b',
            text: 'Оскільки $PQ = \\mathbf{0}$, автоматично вважати, що й $QP = \\mathbf{0}$',
          },
          {
            id: 'c',
            text: 'Викреслити четвертий стовпець матриці $A$, щоб вона стала квадратною $3\\times 3$',
          },
        ],
        correctId: 'a',
        hint: 'Рівність $PQ = \\mathbf{0}$ не означає, що $QP = \\mathbf{0}$ — множення матриць некомутативне.',
        explanation:
          'Добуток матриці $3\\times 4$ на стовпець $4\\times 1$ завжди дає стовпець $3\\times 1$, а $PQ$ і $QP$ потрібно перераховувати окремо.',
      },
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Обчислюємо координати стовпця A·x',
          prompt: 'Знайдіть усі три компоненти стовпця $y = A\\vec{x}$:',
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: 'y_1 =' },
              { id: 'b1', kind: 'blank', blankId: 'y1', placeholder: 'y₁', expected: ['25'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\; y_2 =' },
              { id: 'b2', kind: 'blank', blankId: 'y2', placeholder: 'y₂', expected: ['52'], color: 'emerald', width: 'sm' },
              { id: 'm3', kind: 'math', latex: ',\\; y_3 =' },
              { id: 'b3', kind: 'blank', blankId: 'y3', placeholder: 'y₃', expected: ['26'], color: 'amber', width: 'sm' },
            ],
          },
          hint: '$y_1 = 2 - 10 + 12 + 21$; $y_2 = 3 + 4 + 3 + 42$; $y_3 = 2 - 2 - 9 + 35$.',
          why: 'Кожна компонента добутку — це скалярний добуток відповідного рядка $A$ на вектор $\\vec{x}$.',
          resultFormula: 'A\\vec{x} = \\begin{pmatrix} 25 \\\\ 52 \\\\ 26 \\end{pmatrix}',
          visualStep: 0,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Обчислюємо PQ і QP (Приклад 5)',
          prompt: 'Знайдіть $(PQ)_{11}$ і $(QP)_{21}$:',
          predictVisual: {
            prompt:
              'Перед тим як показати дію матриці $QP = \\begin{pmatrix} 0 & 0 \\\\ 1 & 0 \\end{pmatrix}$ на вектор $\\vec{v} = (3; 2)$, передбачте, куди потрапить образ $(QP)\\vec{v}$:',
            options: [
              { id: 'a', text: 'На додатну піввісь $Oy$, у точку $(0; 3)$' },
              { id: 'b', text: 'У початок координат $(0; 0)$' },
              { id: 'c', text: 'На вісь $Ox$, у точку $(2; 0)$' },
              { id: 'd', text: 'На пряму $y = x$, у точку $(3; 3)$' },
            ],
            correctId: 'a',
            explanation:
              '$\\begin{pmatrix} 0 & 0 \\\\ 1 & 0 \\end{pmatrix}\\begin{pmatrix} 3 \\\\ 2 \\end{pmatrix} = \\begin{pmatrix} 0 \\\\ 3 \\end{pmatrix}$: перша координата обнуляється, а друга дорівнює колишній абсцисі $3$.',
          },
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: '(PQ)_{11} =' },
              { id: 'b1', kind: 'blank', blankId: 'pq11', placeholder: 'pq₁₁', expected: ['0'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\qquad (QP)_{21} =' },
              { id: 'b2', kind: 'blank', blankId: 'qp21', placeholder: 'qp₂₁', expected: ['1'], color: 'rose', width: 'sm' },
            ],
          },
          hint: '$(PQ)_{11} = 1\\cdot 0 + 0\\cdot 1 = 0$; $(QP)_{21} = 1\\cdot 1 + 0\\cdot 0 = 1$.',
          why: 'Отримуємо $PQ = \\mathbf{0}$, але $QP = \\begin{pmatrix} 0 & 0 \\\\ 1 & 0 \\end{pmatrix} \\ne \\mathbf{0}$ — наочний приклад некомутативності та дільників нуля.',
          resultFormula: 'PQ = \\begin{pmatrix} 0 & 0 \\\\ 0 & 0 \\end{pmatrix} \\ne \\begin{pmatrix} 0 & 0 \\\\ 1 & 0 \\end{pmatrix} = QP',
          visualStep: 1,
        },
      ],
      finalAnswer: '$A\\vec{x} = (25;\\; 52;\\; 26)^T$, $PQ = \\mathbf{0}$, $QP = \\begin{pmatrix} 0 & 0 \\\\ 1 & 0 \\end{pmatrix} \\ne PQ$.',
      visual: {
        dimension: '2d',
        caption: 'Дія ненульової матриці QP на вектор (3; 2) переводить його у вектор (0; 3) на осі Oy.',
        scene: {
          kind: '2d-linear-transform',
          matrix: [
            [0, 0],
            [1, 0],
          ],
          testVec: [3, 2],
          showUnitCircleImage: false,
        },
      },
    },
    {
      id: 'ex-11-3-basic',
      subtopicId: '1.3',
      subtopicTitle: 'Перевірка оберненої матриці',
      level: 'basic',
      title: 'Перевірка оберненої матриці порядку 2',
      statement:
        'Перевірте за означенням, чи є матриця $B = \\begin{pmatrix} 3 & -2 \\\\ -4 & 3 \\end{pmatrix}$ оберненою до матриці $A = \\begin{pmatrix} 3 & 2 \\\\ 4 & 3 \\end{pmatrix}$.',
      givens: [
        { id: 'g1', symbolLatex: 'A', valueLatex: '\\begin{pmatrix} 3 & 2 \\\\ 4 & 3 \\end{pmatrix}', color: 'blue' },
        { id: 'g2', symbolLatex: 'B', valueLatex: '\\begin{pmatrix} 3 & -2 \\\\ -4 & 3 \\end{pmatrix}', color: 'emerald' },
      ],
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Обчислюємо діагональні елементи добутку AB',
          prompt: 'Знайдіть $(AB)_{11}$ і $(AB)_{22}$:',
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: '(AB)_{11} =' },
              { id: 'b1', kind: 'blank', blankId: 'd11', placeholder: 'c₁₁', expected: ['1'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\qquad (AB)_{22} =' },
              { id: 'b2', kind: 'blank', blankId: 'd22', placeholder: 'c₂₂', expected: ['1'], color: 'emerald', width: 'sm' },
            ],
          },
          hint: '$(AB)_{11} = 3\\cdot 3 + 2\\cdot(-4) = 9 - 8$; $(AB)_{22} = 4\\cdot(-2) + 3\\cdot 3 = -8 + 9$.',
          why: 'Обидва елементи головної діагоналі мають дорівнювати $1$, щоб утворилася одинична матриця $E$.',
          resultFormula: '(AB)_{11} = 1,\\quad (AB)_{22} = 1',
          visualStep: 0,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Обчислюємо позадіагональні елементи та перевіряємо BA',
          prompt: 'Заповніть $(AB)_{12}$ і $(AB)_{21}$:',
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: '(AB)_{12} =' },
              { id: 'b1', kind: 'blank', blankId: 'd12', placeholder: 'c₁₂', expected: ['0'], color: 'amber', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\qquad (AB)_{21} =' },
              { id: 'b2', kind: 'blank', blankId: 'd21', placeholder: 'c₂₁', expected: ['0'], color: 'rose', width: 'sm' },
            ],
          },
          hint: '$(AB)_{12} = 3(-2) + 2\\cdot 3 = 0$; $(AB)_{21} = 4\\cdot 3 + 3(-4) = 0$.',
          why: 'Маємо $AB = E$, і аналогічно $BA = \\begin{pmatrix} 9-8 & 6-6 \\\\ -12+12 & -8+9 \\end{pmatrix} = E$, отже $B = A^{-1}$.',
          resultFormula: 'AB = BA = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix} = E',
          visualStep: 1,
        },
      ],
      finalAnswer: 'Так, $AB = BA = E$, отже $B = A^{-1}$.',
      visual: {
        dimension: '2d',
        caption: 'Композиція AB = E залишає одиничне коло та вектор (2; 1) незмінними.',
        scene: {
          kind: '2d-linear-transform',
          matrix: [
            [1, 0],
            [0, 1],
          ],
          testVec: [2, 1],
          showUnitCircleImage: true,
        },
      },
    },
    {
      id: 'ex-11-3-practical',
      subtopicId: '1.3',
      subtopicTitle: 'Перевірка оберненої матриці',
      level: 'practical',
      title: 'Перевірка оберненої матриці порядку 3 (Приклад 7 лекції)',
      statement:
        'Покажіть, що матриця $B = \\begin{pmatrix} 1/3 & 1/3 & 0 \\\\ -1/9 & -4/9 & 1 \\\\ -1/3 & -1/3 & 1 \\end{pmatrix}$ є оберненою до $A = \\begin{pmatrix} 1 & 3 & -3 \\\\ 2 & -3 & 3 \\\\ 1 & 0 & 1 \\end{pmatrix}$.',
      givens: [
        { id: 'g1', symbolLatex: 'A', valueLatex: '\\begin{pmatrix} 1 & 3 & -3 \\\\ 2 & -3 & 3 \\\\ 1 & 0 & 1 \\end{pmatrix}', color: 'blue' },
        { id: 'g2', symbolLatex: 'B', valueLatex: '\\begin{pmatrix} 1/3 & 1/3 & 0 \\\\ -1/9 & -4/9 & 1 \\\\ -1/3 & -1/3 & 1 \\end{pmatrix}', color: 'emerald' },
      ],
      step0Plan: {
        prompt:
          'Потрібно перевірити, що матриця $B$ із дробами є оберненою до $A$ порядку $3$. Який спосіб перевірки найраціональніший?',
        options: [
          {
            id: 'a',
            text: 'Помножити $A \\cdot B$ за правилом «рядок на стовпець» і переконатися, що всі 3 діагональні елементи дорівнюють $1$, а всі 6 позадіагональних — $0$ (та аналогічно для $B \\cdot A$)',
          },
          {
            id: 'b',
            text: 'Перевірити, чи сума елементів кожної матриці дорівнює $1$',
          },
          {
            id: 'c',
            text: 'Порівняти поелементно, чи $a_{ij} \\cdot b_{ij} = 1$ для діагональних позицій',
          },
        ],
        correctId: 'a',
        hint: 'Означення 15 прямо вимагає $A \\cdot B = B \\cdot A = E$.',
        explanation:
          'Множення «рядок на стовпець» дає зручні скорочення зі знаменниками $3$ і $9$ та одразу перевіряє всі 9 елементів одиничної матриці $E$.',
      },
      steps: [
        {
          id: 's1',
          microGoal: 'Крок 1: Обчислюємо перший рядок добутку AB',
          prompt: 'Обчисліть елементи $(AB)_{11}$, $(AB)_{12}$ і $(AB)_{13}$:',
          predictVisual: {
            prompt:
              'Коли $B = A^{-1}$ і ми обчислюємо $(AB)\\vec{x}$ для вектора $\\vec{x} = (2; -1)$, передбачте образ одиничного кола під дією $AB$:',
            options: [
              { id: 'a', text: 'Одиничне коло і вектор $(2; -1)$ повністю залишаються на місці' },
              { id: 'b', text: 'Коло розтягується у $3$ рази по всіх напрямах' },
              { id: 'c', text: 'Коло сплющується у відрізок на осі $Ox$' },
              { id: 'd', text: 'Вектор $(2; -1)$ переходить у початок координат' },
            ],
            correctId: 'a',
            explanation:
              'Оскільки $AB = E$, композиція взаємно обернених перетворень є тотожним відображенням.',
          },
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: 'c_{11} =' },
              { id: 'b1', kind: 'blank', blankId: 'c11', placeholder: 'c₁₁', expected: ['1'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\; c_{12} =' },
              { id: 'b2', kind: 'blank', blankId: 'c12', placeholder: 'c₁₂', expected: ['0'], color: 'emerald', width: 'sm' },
              { id: 'm3', kind: 'math', latex: ',\\; c_{13} =' },
              { id: 'b3', kind: 'blank', blankId: 'c13', placeholder: 'c₁₃', expected: ['0'], color: 'amber', width: 'sm' },
            ],
          },
          hint: '$c_{11} = \\frac{1}{3} - \\frac{1}{3} + 1$; $c_{12} = \\frac{1}{3} - \\frac{4}{3} + 1$; $c_{13} = 0 + 3 - 3$.',
          why: 'Отримуємо перший рядок $(1,\\; 0,\\; 0)$ одиничної матриці $E$.',
          resultFormula: 'c_{11} = 1,\\quad c_{12} = 0,\\quad c_{13} = 0',
          visualStep: 0,
        },
        {
          id: 's2',
          microGoal: 'Крок 2: Обчислюємо другий рядок добутку AB',
          prompt: 'Обчисліть елементи $(AB)_{21}$, $(AB)_{22}$ і $(AB)_{23}$:',
          interaction: {
            type: 'fill',
            segments: [
              { id: 'm1', kind: 'math', latex: 'c_{21} =' },
              { id: 'b1', kind: 'blank', blankId: 'c21', placeholder: 'c₂₁', expected: ['0'], color: 'blue', width: 'sm' },
              { id: 'm2', kind: 'math', latex: ',\\; c_{22} =' },
              { id: 'b2', kind: 'blank', blankId: 'c22', placeholder: 'c₂₂', expected: ['1'], color: 'emerald', width: 'sm' },
              { id: 'm3', kind: 'math', latex: ',\\; c_{23} =' },
              { id: 'b3', kind: 'blank', blankId: 'c23', placeholder: 'c₂₃', expected: ['0'], color: 'amber', width: 'sm' },
            ],
          },
          hint: '$c_{21} = \\frac{2}{3} + \\frac{1}{3} - 1$; $c_{22} = \\frac{2}{3} + \\frac{4}{3} - 1$; $c_{23} = 0 - 3 + 3$.',
          why: 'Другий рядок дорівнює $(0,\\; 1,\\; 0)$.',
          resultFormula: 'c_{21} = 0,\\quad c_{22} = 1,\\quad c_{23} = 0',
          visualStep: 1,
        },
        {
          id: 's3',
          microGoal: 'Крок 3: Обчислюємо елемент (AB)₃₃ і завершуємо перевірку',
          prompt: 'У третьому рядку $c_{31} = \\frac{1}{3} + 0 - \\frac{1}{3} = 0$ і $c_{32} = \\frac{1}{3} + 0 - \\frac{1}{3} = 0$. Знайдіть $(AB)_{33}$:',
          interaction: {
            type: 'numeric',
            label: '$(AB)_{33} =$',
            expected: 1,
            placeholder: 'Число',
          },
          hint: '$(AB)_{33} = 1\\cdot 0 + 0\\cdot 1 + 1\\cdot 1 = 1$.',
          why: 'Усі 9 елементів збігаються з $E$ (і аналогічно $BA = E$), тож $B = A^{-1}$.',
          resultFormula: 'AB = BA = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix} = E',
          visualStep: 1,
        },
      ],
      finalAnswer: '$A \\cdot B = B \\cdot A = E$, отже $B = A^{-1}$ (Приклад 7 лекції підтверджено).',
      visual: {
        dimension: '2d',
        caption: 'Двовимірна ілюстрація тотожності AB = E: одиничне коло та тестовий вектор (2; −1) не змінюються.',
        scene: {
          kind: '2d-linear-transform',
          matrix: [
            [1, 0],
            [0, 1],
          ],
          testVec: [2, -1],
          showUnitCircleImage: true,
        },
      },
    },
  ],
  quiz: [
    {
      id: 'q-m11-1',
      moduleId: 'mod11',
      type: 'choice',
      prompt: 'Дано матрицю $A = \\begin{pmatrix} 2 & -1 & 4 \\\\ 0 & 5 & -3 \\end{pmatrix}$. Вкажіть її розмір та значення елемента $a_{23}$.',
      options: [
        { id: 'a', text: 'Розмір $2 \\times 3$, елемент $a_{23} = -3$' },
        { id: 'b', text: 'Розмір $3 \\times 2$, елемент $a_{23} = -3$' },
        { id: 'c', text: 'Розмір $2 \\times 3$, елемент $a_{23} = 4$' },
        { id: 'd', text: 'Розмір $2 \\times 3$, елемент $a_{23} = 5$' },
      ],
      correctId: 'a',
      explanation: 'Матриця має $2$ рядки і $3$ стовпці, тому її розмір $2 \\times 3$. Елемент $a_{23}$ стоїть у 2-му рядку і 3-му стовпці, отже $a_{23} = -3$.',
      theoryModuleId: 'mod11',
      theoryAnchorId: 'm11-definitions',
      theoryLinkLabel: 'Означення та позначення матриць',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Дано матрицю $B = \\begin{pmatrix} 1 & 3 & -2 \\\\ 4 & 0 & 5 \\\\ -1 & 0 & 2 \\\\ 6 & 7 & -3 \\end{pmatrix}$. Вкажіть її розмір та значення елемента $b_{32}$.',
          options: [
            { id: 'a', text: 'Розмір $3 \\times 4$, елемент $b_{32} = 0$' },
            { id: 'b', text: 'Розмір $4 \\times 3$, елемент $b_{32} = 0$' },
            { id: 'c', text: 'Розмір $4 \\times 3$, елемент $b_{32} = 5$' },
            { id: 'd', text: 'Розмір $4 \\times 3$, елемент $b_{32} = 2$' },
          ],
          correctId: 'b',
          explanation: 'Матриця має $4$ рядки та $3$ стовпці (розмір $4 \\times 3$). У 3-му рядку і 2-му стовпці стоїть $b_{32} = 0$.',
        },
        {
          variantId: 'v2',
          prompt: 'Які числа утворюють **побічну діагональ (антидіагональ)** матриці $C = \\begin{pmatrix} 2 & 5 & -4 \\\\ 1 & 7 & 3 \\\\ -6 & 0 & 8 \\end{pmatrix}$?',
          options: [
            { id: 'a', text: '$2,\\; 7,\\; 8$' },
            { id: 'b', text: '$-4,\\; 7,\\; -6$' },
            { id: 'c', text: '$5,\\; 7,\\; 0$' },
            { id: 'd', text: '$-4,\\; 3,\\; 8$' },
          ],
          correctId: 'b',
          explanation: 'Побічна діагональ складається з елементів із $i + j = n + 1 = 4$: $c_{13} = -4$, $c_{22} = 7$, $c_{31} = -6$.',
        },
      ],
    },
    {
      id: 'q-m11-2',
      moduleId: 'mod11',
      type: 'numeric',
      prompt: 'Дано матрицю $A = \\begin{pmatrix} 1 & -2 & 5 \\\\ 3 & 7 & 0 \\end{pmatrix}$. Знайдіть значення виразу $(A^T)_{31} + (A^T)_{22}$.',
      inputLabel: 'Результат =',
      expected: 12,
      placeholder: 'Число',
      explanation: 'За правилом транспонування $(A^T)_{31} = a_{13} = 5$ і $(A^T)_{22} = a_{22} = 7$, отже $5 + 7 = 12$.',
      theoryModuleId: 'mod11',
      theoryAnchorId: 'm11-transpose',
      theoryLinkLabel: 'Транспонування матриці',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Дано матрицю $A = \\begin{pmatrix} -3 & 4 & 8 \\\\ 2 & 5 & -1 \\end{pmatrix}$. Знайдіть значення виразу $(A^T)_{31} + (A^T)_{22}$.',
          inputLabel: 'Результат =',
          expected: 13,
          placeholder: 'Число',
          explanation: '$(A^T)_{31} = a_{13} = 8$, $(A^T)_{22} = a_{22} = 5$, тому $8 + 5 = 13$.',
        },
        {
          variantId: 'v2',
          prompt: 'Дано матрицю $A = \\begin{pmatrix} 6 & 1 & -5 \\\\ 0 & -4 & 9 \\end{pmatrix}$. Знайдіть значення виразу $(A^T)_{31} - (A^T)_{22}$.',
          inputLabel: 'Результат =',
          expected: -1,
          placeholder: 'Число',
          explanation: '$(A^T)_{31} = a_{13} = -5$, $(A^T)_{22} = a_{22} = -4$, тому $-5 - (-4) = -5 + 4 = -1$.',
        },
      ],
    },
    {
      id: 'q-m11-3',
      moduleId: 'mod11',
      type: 'numeric',
      prompt: 'Дано $A = \\begin{pmatrix} 1 & 2 \\\\ 0 & 4 \\end{pmatrix}$, $B = \\begin{pmatrix} 3 & -1 \\\\ 2 & -3 \\end{pmatrix}$. Знайдіть елемент $c_{22}$ матриці $C = 3A - 2B$.',
      inputLabel: '$c_{22} =$',
      expected: 18,
      placeholder: 'Число',
      checkpoint: {
        label: 'Проміжний крок: значення $(3A)_{22}$',
        placeholder: 'Число',
        expected: ['12'],
        numericExpected: 12,
        methodErrorHint: 'Спочатку помножте елемент $a_{22}$ на скаляр $3$, і лише потім віднімайте $2b_{22}$.',
      },
      explanation: '$(3A)_{22} = 3 \\cdot 4 = 12$, $(2B)_{22} = 2 \\cdot (-3) = -6$, отже $c_{22} = 12 - (-6) = 18$.',
      theoryModuleId: 'mod11',
      theoryAnchorId: 'm11-linear-ops',
      theoryLinkLabel: 'Лінійні операції з матрицями',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Дано $A = \\begin{pmatrix} 2 & 1 \\\\ -1 & 5 \\end{pmatrix}$, $B = \\begin{pmatrix} 0 & 4 \\\\ 3 & -2 \\end{pmatrix}$. Знайдіть елемент $c_{22}$ матриці $C = 2A - 3B$.',
          inputLabel: '$c_{22} =$',
          expected: 16,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: значення $(2A)_{22}$',
            placeholder: 'Число',
            expected: ['10'],
            numericExpected: 10,
            methodErrorHint: 'Спочатку знайдіть $(2A)_{22} = 2 \\cdot 5 = 10$, далі відніміть $3 \\cdot (-2)$.',
          },
          explanation: '$(2A)_{22} = 10$, $(3B)_{22} = -6$, отже $c_{22} = 10 - (-6) = 16$.',
        },
        {
          variantId: 'v2',
          prompt: 'Дано $A = \\begin{pmatrix} -1 & 3 \\\\ 4 & 2 \\end{pmatrix}$, $B = \\begin{pmatrix} 2 & 0 \\\\ -1 & 3 \\end{pmatrix}$. Знайдіть елемент $c_{22}$ матриці $C = 4A - 5B$.',
          inputLabel: '$c_{22} =$',
          expected: -7,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: значення $(4A)_{22}$',
            placeholder: 'Число',
            expected: ['8'],
            numericExpected: 8,
            methodErrorHint: 'Спочатку обчисліть $(4A)_{22} = 4 \\cdot 2 = 8$, а потім відніміть $5 \\cdot 3$.',
          },
          explanation: '$(4A)_{22} = 8$, $(5B)_{22} = 15$, отже $c_{22} = 8 - 15 = -7$.',
        },
      ],
    },
    {
      id: 'q-m11-4',
      moduleId: 'mod11',
      type: 'choice',
      prompt: 'Матриця $A$ має розмір $3 \\times 5$, а матриця $B$ — розмір $5 \\times 2$. Яке твердження правильне?',
      options: [
        { id: 'a', text: 'Добуток $AB$ визначений і має розмір $3 \\times 2$, а добуток $BA$ не визначений' },
        { id: 'b', text: 'Добуток $AB$ має розмір $5 \\times 5$, а $BA$ має розмір $2 \\times 3$' },
        { id: 'c', text: 'Добуток $BA$ визначений і має розмір $2 \\times 3$, а $AB$ не визначений' },
        { id: 'd', text: 'Обидві матриці можна додати ($A + B$)' },
      ],
      correctId: 'a',
      explanation: 'Для $AB$: $(3 \\times 5)(5 \\times 2) \\to 3 \\times 2$ (внутрішні розміри збігаються). Для $BA$: $(5 \\times 2)(3 \\times 5)$ не визначений, бо $2 \\ne 3$.',
      theoryModuleId: 'mod11',
      theoryAnchorId: 'm11-multiplication',
      theoryLinkLabel: 'Умови існування добутку матриць',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Матриця $A$ має розмір $4 \\times 2$. Які розміри мають добутки $A^T A$ та $A A^T$ (Зауваження 3)?',
          options: [
            { id: 'a', text: '$A^T A$ має розмір $2 \\times 2$, а $A A^T$ — розмір $4 \\times 4$' },
            { id: 'b', text: '$A^T A$ має розмір $4 \\times 4$, а $A A^T$ — розмір $2 \\times 2$' },
            { id: 'c', text: 'Обидва добутки мають розмір $4 \\times 2$' },
            { id: 'd', text: 'Жоден із добутків не визначений' },
          ],
          correctId: 'a',
          explanation: '$A^T$ має розмір $2 \\times 4$, тому $A^T A$: $(2 \\times 4)(4 \\times 2) \\to 2 \\times 2$, а $A A^T$: $(4 \\times 2)(2 \\times 4) \\to 4 \\times 4$.',
        },
        {
          variantId: 'v2',
          prompt: 'Матриця $P$ має розмір $2 \\times 3$, $Q$ — розмір $3 \\times 4$, $R$ — розмір $4 \\times 2$. Який розмір має добуток $PQR$?',
          options: [
            { id: 'a', text: '$2 \\times 2$' },
            { id: 'b', text: '$3 \\times 4$' },
            { id: 'c', text: '$4 \\times 2$' },
            { id: 'd', text: 'Добуток $PQR$ не визначений' },
          ],
          correctId: 'a',
          explanation: '$PQ$ має розмір $(2\\times 3)(3\\times 4) \\to 2 \\times 4$, а $(PQ)R$ має розмір $(2\\times 4)(4\\times 2) \\to 2 \\times 2$.',
        },
      ],
    },
    {
      id: 'q-m11-5',
      moduleId: 'mod11',
      type: 'numeric',
      prompt: 'Дано $A = \\begin{pmatrix} 2 & -1 & 3 \\\\ 0 & 4 & 1 \\end{pmatrix}$ та $B = \\begin{pmatrix} 1 & 5 \\\\ 3 & 2 \\\\ -2 & -1 \\end{pmatrix}$. Знайдіть елемент $c_{12} = (AB)_{12}$.',
      inputLabel: '$c_{12} =$',
      expected: 5,
      placeholder: 'Число',
      checkpoint: {
        label: 'Проміжний крок: перший доданок $a_{11}b_{12}$',
        placeholder: 'Число',
        expected: ['10'],
        numericExpected: 10,
        methodErrorHint: 'Для $c_{12}$ множте 1-й рядок $A$ на 2-й стовпець $B$: починайте з $a_{11} \\cdot b_{12}$.',
      },
      explanation: '$c_{12} = 2\\cdot 5 + (-1)\\cdot 2 + 3\\cdot(-1) = 10 - 2 - 3 = 5$.',
      theoryModuleId: 'mod11',
      theoryAnchorId: 'm11-multiplication',
      theoryLinkLabel: 'Добуток матриць',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Дано $A = \\begin{pmatrix} 3 & 0 & -2 \\\\ 1 & 4 & -2 \\end{pmatrix}$ та $B = \\begin{pmatrix} 2 & -1 \\\\ 0 & -3 \\\\ 1 & -4 \\end{pmatrix}$. Знайдіть елемент $c_{22} = (AB)_{22}$.',
          inputLabel: '$c_{22} =$',
          expected: -5,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: середній доданок $a_{22}b_{22}$',
            placeholder: 'Число',
            expected: ['-12'],
            numericExpected: -12,
            methodErrorHint: 'Для $c_{22}$ множте 2-й рядок $A$ на 2-й стовпець $B$: $a_{22}b_{22} = 4\\cdot(-3) = -12$.',
          },
          explanation: '$c_{22} = 1\\cdot(-1) + 4\\cdot(-3) + (-2)\\cdot(-4) = -1 - 12 + 8 = -5$.',
        },
        {
          variantId: 'v2',
          prompt: 'Дано $A = \\begin{pmatrix} 3 & 1 & 2 \\\\ -1 & 0 & 4 \\end{pmatrix}$ та $B = \\begin{pmatrix} 1 & 0 \\\\ 2 & -3 \\\\ 4 & 5 \\end{pmatrix}$. Знайдіть елемент $c_{11} = (AB)_{11}$.',
          inputLabel: '$c_{11} =$',
          expected: 13,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: третій доданок $a_{13}b_{31}$',
            placeholder: 'Число',
            expected: ['8'],
            numericExpected: 8,
            methodErrorHint: 'Множте 1-й рядок $A$ на 1-й стовпець $B$: $a_{13}b_{31} = 2\\cdot 4 = 8$.',
          },
          explanation: '$c_{11} = 3\\cdot 1 + 1\\cdot 2 + 2\\cdot 4 = 3 + 2 + 8 = 13$.',
        },
      ],
    },
    {
      id: 'q-m11-6',
      moduleId: 'mod11',
      type: 'numeric',
      prompt: 'Дано $A = \\begin{pmatrix} 2 & 3 \\\\ 1 & 0 \\end{pmatrix}$ і $B = \\begin{pmatrix} 2 & -2 \\\\ 2 & 1 \\end{pmatrix}$. Знайдіть елемент $(AB - BA)_{11}$.',
      inputLabel: '$(AB - BA)_{11} =$',
      expected: 8,
      placeholder: 'Число',
      checkpoint: {
        label: 'Проміжний крок: значення $(AB)_{11}$',
        placeholder: 'Число',
        expected: ['10'],
        numericExpected: 10,
        methodErrorHint: 'Обчисліть окремо $(AB)_{11}$ (1-й рядок $A$ на 1-й стовпець $B$) та $(BA)_{11}$ (1-й рядок $B$ на 1-й стовпець $A$).',
      },
      explanation: '$(AB)_{11} = 2\\cdot 2 + 3\\cdot 2 = 10$, $(BA)_{11} = 2\\cdot 2 + (-2)\\cdot 1 = 2$. Отже, $(AB - BA)_{11} = 10 - 2 = 8$.',
      theoryModuleId: 'mod11',
      theoryAnchorId: 'm11-multiplication',
      theoryLinkLabel: 'Некомутативність множення матриць',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Дано $A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 0 \\end{pmatrix}$ і $B = \\begin{pmatrix} 1 & 4 \\\\ 2 & 2 \\end{pmatrix}$. Знайдіть елемент $(AB - BA)_{12}$.',
          inputLabel: '$(AB - BA)_{12} =$',
          expected: 9,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: значення $(AB)_{12}$',
            placeholder: 'Число',
            expected: ['10'],
            numericExpected: 10,
            methodErrorHint: 'Спочатку знайдіть $(AB)_{12} = 2\\cdot 4 + 1\\cdot 2 = 10$, потім відніміть $(BA)_{12}$.',
          },
          explanation: '$(AB)_{12} = 2\\cdot 4 + 1\\cdot 2 = 10$, $(BA)_{12} = 1\\cdot 1 + 4\\cdot 0 = 1$. Отже, $(AB - BA)_{12} = 10 - 1 = 9$.',
        },
        {
          variantId: 'v2',
          prompt: 'Дано $A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 0 \\end{pmatrix}$ і $B = \\begin{pmatrix} 1 & 0 \\\\ 3 & 3 \\end{pmatrix}$. Знайдіть елемент $(AB - BA)_{21}$.',
          inputLabel: '$(AB - BA)_{21} =$',
          expected: -8,
          placeholder: 'Число',
          checkpoint: {
            label: 'Проміжний крок: значення $(BA)_{21}$',
            placeholder: 'Число',
            expected: ['9'],
            numericExpected: 9,
            methodErrorHint: 'Спочатку обчисліть $(BA)_{21}$ (2-й рядок $B$ на 1-й стовпець $A$): $3\\cdot 2 + 3\\cdot 1 = 9$.',
          },
          explanation: '$(AB)_{21} = 1\\cdot 1 + 0\\cdot 3 = 1$, $(BA)_{21} = 3\\cdot 2 + 3\\cdot 1 = 9$. Отже, $(AB - BA)_{21} = 1 - 9 = -8$.',
        },
      ],
    },
    {
      id: 'q-m11-7',
      moduleId: 'mod11',
      type: 'choice',
      prompt: 'На графіку показано дію діагональної матриці $A$ на одиничне коло та вектор $\\vec{x} = (1; 1)$. Визначте матрицю $A$ без обчислень:',
      visual: {
        dimension: '2d',
        caption: 'Образ одиничного кола — еліпс із півосями 3 та 2; вектор x(1; 1) перейшов у Ax(3; 2).',
        scene: {
          kind: '2d-linear-transform',
          matrix: [
            [3, 0],
            [0, 2],
          ],
          testVec: [1, 1],
          showUnitCircleImage: true,
        },
      },
      options: [
        { id: 'a', text: '$A = \\operatorname{diag}(3, 2) = \\begin{pmatrix} 3 & 0 \\\\ 0 & 2 \\end{pmatrix}$' },
        { id: 'b', text: '$A = \\operatorname{diag}(2, 3) = \\begin{pmatrix} 2 & 0 \\\\ 0 & 3 \\end{pmatrix}$' },
        { id: 'c', text: '$A = \\begin{pmatrix} 0 & 3 \\\\ 2 & 0 \\end{pmatrix}$' },
        { id: 'd', text: '$A = \\operatorname{diag}(3, -2) = \\begin{pmatrix} 3 & 0 \\\\ 0 & -2 \\end{pmatrix}$' },
      ],
      correctId: 'a',
      explanation: 'Абсциса вектора $(1; 1)$ розтягнулася в $3$ рази ($1 \\to 3$), а ордината — у $2$ рази ($1 \\to 2$). Отже, $A = \\operatorname{diag}(3, 2)$.',
      theoryModuleId: 'mod11',
      theoryAnchorId: 'm11-definitions',
      theoryLinkLabel: 'Діагональна та одинична матриці',
      variants: [
        {
          variantId: 'v1',
          prompt: 'На графіку показано дію діагональної матриці $A$ на вектор $\\vec{x} = (1; 1)$. Визначте $A$ за рисунком:',
          visual: {
            dimension: '2d',
            caption: 'Вектор x(1; 1) перейшов у Ax(2; −3): розтяг уздовж Ox у 2 рази й відбиття з розтягом уздовж Oy у 3 рази.',
            scene: {
              kind: '2d-linear-transform',
              matrix: [
                [2, 0],
                [0, -3],
              ],
              testVec: [1, 1],
              showUnitCircleImage: true,
            },
          },
          options: [
            { id: 'a', text: '$A = \\operatorname{diag}(2, 3)$' },
            { id: 'b', text: '$A = \\operatorname{diag}(2, -3)$' },
            { id: 'c', text: '$A = \\operatorname{diag}(-2, 3)$' },
            { id: 'd', text: '$A = \\operatorname{diag}(-3, 2)$' },
          ],
          correctId: 'b',
          explanation: 'Координата $x$ помножилась на $+2$, а $y$ — на $-3$, тому $A = \\operatorname{diag}(2, -3)$.',
        },
        {
          variantId: 'v2',
          prompt: 'На графіку одиничне коло та вектор $\\vec{x} = (2; 1)$ повністю збіглися зі своїми образами. Яка це матриця?',
          visual: {
            dimension: '2d',
            caption: 'Образ Ax(2; 1) точно збігається з вектором x(2; 1), одиничне коло не змінилося.',
            scene: {
              kind: '2d-linear-transform',
              matrix: [
                [1, 0],
                [0, 1],
              ],
              testVec: [2, 1],
              showUnitCircleImage: true,
            },
          },
          options: [
            { id: 'a', text: 'Нульова матриця $\\mathbf{0}$' },
            { id: 'b', text: 'Одинична матриця $E = \\operatorname{diag}(1, 1)$' },
            { id: 'c', text: 'Матриця $\\operatorname{diag}(2, 1)$' },
            { id: 'd', text: 'Матриця $\\operatorname{diag}(-1, -1)$' },
          ],
          correctId: 'b',
          explanation: 'Тотожне перетворення $A\\vec{x} = \\vec{x}$ для всіх векторів задає саме одинична матриця $E = \\operatorname{diag}(1, 1)$.',
        },
      ],
    },
    {
      id: 'q-m11-8',
      moduleId: 'mod11',
      type: 'choice',
      prompt: 'На рисунку показано, як матриця $A$ проєктує вектор $\\vec{x} = (2; 3)$ на вісь $Ox$ у точку $(2; 0)$. Оберіть матрицю $A$:',
      visual: {
        dimension: '2d',
        caption: 'Ортогональна проєкція на вісь Ox: вектор x(2; 3) перейшов у Ax(2; 0).',
        scene: {
          kind: '2d-linear-transform',
          matrix: [
            [1, 0],
            [0, 0],
          ],
          testVec: [2, 3],
          showUnitCircleImage: false,
        },
      },
      options: [
        { id: 'a', text: '$A = \\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}$' },
        { id: 'b', text: '$A = \\begin{pmatrix} 0 & 0 \\\\ 0 & 1 \\end{pmatrix}$' },
        { id: 'c', text: '$A = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$' },
        { id: 'd', text: '$A = \\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$' },
      ],
      correctId: 'a',
      explanation: 'Перша координата зберігається ($1\\cdot x + 0\\cdot y = x$), друга обнуляється ($0\\cdot x + 0\\cdot y = 0$), отже $A = \\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}$.',
      theoryModuleId: 'mod11',
      theoryAnchorId: 'm11-multiplication',
      theoryLinkLabel: 'Добуток матриць та приклади',
      variants: [
        {
          variantId: 'v1',
          prompt: 'На рисунку матриця $A$ проєктує вектор $\\vec{x} = (2; 3)$ на вісь $Oy$ у точку $(0; 3)$. Оберіть матрицю $A$:',
          visual: {
            dimension: '2d',
            caption: 'Ортогональна проєкція на вісь Oy: вектор x(2; 3) перейшов у Ax(0; 3).',
            scene: {
              kind: '2d-linear-transform',
              matrix: [
                [0, 0],
                [0, 1],
              ],
              testVec: [2, 3],
              showUnitCircleImage: false,
            },
          },
          options: [
            { id: 'a', text: '$A = \\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}$' },
            { id: 'b', text: '$A = \\begin{pmatrix} 0 & 0 \\\\ 0 & 1 \\end{pmatrix}$' },
            { id: 'c', text: '$A = \\begin{pmatrix} 0 & 0 \\\\ 1 & 0 \\end{pmatrix}$' },
            { id: 'd', text: '$A = \\begin{pmatrix} -1 & 0 \\\\ 0 & 1 \\end{pmatrix}$' },
          ],
          correctId: 'b',
          explanation: 'Абсциса обнуляється, а ордината зберігається: $\\begin{pmatrix} 0 & 0 \\\\ 0 & 1 \\end{pmatrix}\\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix} = \\begin{pmatrix} 0 \\\\ 3 \\end{pmatrix}$.',
        },
        {
          variantId: 'v2',
          prompt: 'На рисунку матриця $A$ симетрично відбиває вектор $\\vec{x} = (3; 1)$ відносно прямої $y = x$ у вектор $(1; 3)$. Оберіть матрицю $A$:',
          visual: {
            dimension: '2d',
            caption: 'Симетрія відносно бісектриси y = x: вектор x(3; 1) перейшов у Ax(1; 3).',
            scene: {
              kind: '2d-linear-transform',
              matrix: [
                [0, 1],
                [1, 0],
              ],
              testVec: [3, 1],
              showUnitCircleImage: false,
            },
          },
          options: [
            { id: 'a', text: '$A = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$' },
            { id: 'b', text: '$A = \\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$' },
            { id: 'c', text: '$A = \\begin{pmatrix} -1 & 0 \\\\ 0 & 1 \\end{pmatrix}$' },
            { id: 'd', text: '$A = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$' },
          ],
          correctId: 'a',
          explanation: 'Матриця $\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$ міняє координати місцями: $(3; 1) \\mapsto (1; 3)$.',
        },
      ],
    },
    {
      id: 'q-m11-9',
      moduleId: 'mod11',
      type: 'matching',
      prompt: 'Встановіть відповідність між матричною рівністю та її назвою:',
      leftItems: [
        { id: 'l1', text: '$(A^T)^T = A$' },
        { id: 'l2', text: '$A \\cdot E = E \\cdot A = A$' },
        { id: 'l3', text: '$A \\cdot A^{-1} = A^{-1} \\cdot A = E$' },
        { id: 'l4', text: '$(A + B)C = AC + BC$' },
      ],
      rightItems: [
        { id: 'r1', text: 'Означення оберненої матриці' },
        { id: 'r2', text: 'Подвійне транспонування (Зауваження 1)' },
        { id: 'r3', text: 'Розподільний закон (дистрибутивність)' },
        { id: 'r4', text: 'Нейтральність одиничної матриці' },
      ],
      correctPairs: { l1: 'r2', l2: 'r4', l3: 'r1', l4: 'r3' },
      explanation: 'Кожна формула відповідає базовому означенню або властивості операцій над матрицями з Лекції 1.',
      theoryModuleId: 'mod11',
      theoryAnchorId: 'm11-inverse',
      theoryLinkLabel: 'Властивості та обернена матриця',
      variants: [
        {
          variantId: 'v1',
          prompt: 'Встановіть відповідність між типом матриці (Означення 5–8) та її записом:',
          leftItems: [
            { id: 'l1', text: 'Нульова матриця' },
            { id: 'l2', text: 'Діагональна матриця' },
            { id: 'l3', text: 'Одинична матриця' },
            { id: 'l4', text: 'Матриця-стовпець' },
          ],
          rightItems: [
            { id: 'r1', text: '$E = \\operatorname{diag}(1, \\ldots, 1)$' },
            { id: 'r2', text: '$A$ розміру $m \\times 1$' },
            { id: 'r3', text: '$\\mathbf{0} = (0)_{i,j}$' },
            { id: 'r4', text: '$A = \\operatorname{diag}(a_{11}, \\ldots, a_{nn})$' },
          ],
          correctPairs: { l1: 'r3', l2: 'r4', l3: 'r1', l4: 'r2' },
          explanation: 'Точна відповідність за Означеннями 5–8 (слайди 2–3 лекції).',
        },
        {
          variantId: 'v2',
          prompt: 'Встановіть відповідність між законом чи зауваженням та його записом:',
          leftItems: [
            { id: 'l1', text: 'Комутативність додавання' },
            { id: 'l2', text: 'Асоціативність множення' },
            { id: 'l3', text: 'Дистрибутивність відносно скалярів' },
            { id: 'l4', text: 'Некомутативність множення' },
          ],
          rightItems: [
            { id: 'r1', text: '$AB \\ne BA$ (зазвичай)' },
            { id: 'r2', text: '$(\\lambda + \\mu)A = \\lambda A + \\mu A$' },
            { id: 'r3', text: '$A + B = B + A$' },
            { id: 'r4', text: '$(AB)C = A(BC)$' },
          ],
          correctPairs: { l1: 'r3', l2: 'r4', l3: 'r2', l4: 'r1' },
          explanation: 'Додавання комутативне, множення матриць асоціативне, але зазвичай некомутативне.',
        },
      ],
    },
    {
      id: 'q-m11-10',
      moduleId: 'mod11',
      type: 'find-error',
      prompt: 'Студент перевіряв, чи є матриця $B = \\begin{pmatrix} 1 & -1 \\\\ -1 & 2 \\end{pmatrix}$ оберненою до $A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 1 \\end{pmatrix}$. Знайдіть крок із помилкою:',
      problemText: 'Перевірка рівності $AB = E$:',
      solutionSteps: [
        { id: 'st1', stepNum: '1', text: 'Обидві матриці квадратні порядку $2$, отже добуток $AB$ визначений.' },
        { id: 'st2', stepNum: '2', text: 'Множимо матриці поелементно: $AB = \\begin{pmatrix} 2\\cdot 1 & 1\\cdot(-1) \\\\ 1\\cdot(-1) & 1\\cdot 2 \\end{pmatrix} = \\begin{pmatrix} 2 & -1 \\\\ -1 & 2 \\end{pmatrix}$.' },
        { id: 'st3', stepNum: '3', text: 'Робимо висновок: $AB \\ne E$, тому $B$ не є оберненою до $A$.' },
      ],
      errorStepId: 'st2',
      correction: 'Матриці множать за правилом «рядок на стовпець»: $AB = \\begin{pmatrix} 2\\cdot 1 + 1\\cdot(-1) & 2\\cdot(-1) + 1\\cdot 2 \\\\ 1\\cdot 1 + 1\\cdot(-1) & 1\\cdot(-1) + 1\\cdot 2 \\end{pmatrix} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix} = E$.',
      explanation: 'У кроці 2 студент замість добутку «рядок на стовпець» (Означення 14) перемножив відповідні елементи.',
      theoryModuleId: 'mod11',
      theoryAnchorId: 'm11-inverse',
      theoryLinkLabel: 'Перевірка оберненої матриці',
      variants: [
        {
          variantId: 'v1',
          prompt: 'У розв’язанні Прикладу 2 лекції для $A = \\begin{pmatrix} 1 & 0 & 2 \\\\ 0 & 3 & 1 \\end{pmatrix}$, $B = \\begin{pmatrix} 9 & 3 & 0 \\\\ -2 & 0 & 6 \\end{pmatrix}$ шукали $C = 2A - B$. Знайдіть крок із помилкою:',
          problemText: 'Обчислення $2A - B$:',
          solutionSteps: [
            { id: 'st1', stepNum: '1', text: 'Обчислюємо $2A = \\begin{pmatrix} 2 & 0 & 4 \\\\ 0 & 6 & 2 \\end{pmatrix}$.' },
            { id: 'st2', stepNum: '2', text: 'Перший рядок різниці: $(2 - 9,\\; 0 - 3,\\; 4 - 0) = (-7,\\; -3,\\; 4)$.' },
            { id: 'st3', stepNum: '3', text: 'Другий рядок різниці: $(0 - (-2),\\; 6 - 0,\\; 2 - 6) = (-2,\\; 6,\\; -4)$.' },
          ],
          errorStepId: 'st3',
          correction: 'Подвійний мінус дає плюс: $0 - (-2) = 0 + 2 = 2$, тому правильний другий рядок дорівнює $(2,\\; 6,\\; -4)$.',
          explanation: 'Помилка зі знаком при відніманні від’ємного числа $b_{21} = -2$.',
        },
        {
          variantId: 'v2',
          prompt: 'Дано $A$ розміру $3 \\times 2$ та $B$ розміру $2 \\times 2$ (Приклад 3 лекції). Знайдіть помилковий крок у міркуванні про добуток $BA$:',
          problemText: 'Дослідження існування $BA$:',
          solutionSteps: [
            { id: 'st1', stepNum: '1', text: 'Оскільки $A$ має розмір $3 \\times 2$, а $B$ — $2 \\times 2$, добуток $AB$ визначений і має розмір $3 \\times 2$.' },
            { id: 'st2', stepNum: '2', text: 'За переставним законом множення $BA = AB$, отже $BA$ також визначений і має розмір $3 \\times 2$.' },
            { id: 'st3', stepNum: '3', text: 'Таким чином, результат $BA$ повністю збігається з обчисленим добутком $AB$.' },
          ],
          errorStepId: 'st2',
          correction: 'Для матриць переставний закон НЕ діє: у $BA$ кількість стовпців $B$ (2) не дорівнює кількості рядків $A$ (3), тому $BA$ взагалі не визначений.',
          explanation: 'У кроці 2 помилково застосовано неіснуючий для матриць комутативний закон множення (Зауваження 2 і 4).',
        },
      ],
    },
  ],
};
