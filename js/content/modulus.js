/**
 * Тема «Модуль», 9 класс.
 * Определение, уравнения и неравенства с модулем, геометрический смысл.
 */

export const modulus = {
  id: "modulus",
  title: "Модуль",
  subtitle: "Уравнения и неравенства с |x|",
  description:
    "Что такое модуль, как решать уравнения и неравенства с модулем и как читать |x − a| как расстояние.",
  grade: "9 класс",
  icon: "target",
  minutes: 85,
  modules: [
    // ────────────────────────────────────────────────────────────────
    {
      id: "mod1",
      title: "Что такое модуль",
      short: "Расстояние до нуля",
      minutes: 12,
      goal:
        "Понимать модуль как расстояние и применять его свойства при вычислениях.",
      blocks: [
        {
          type: "theory",
          html: `
            <p><b>Модуль</b> числа — это расстояние от этого числа до нуля на числовой прямой.
            Поэтому модуль никогда не бывает отрицательным.</p>
            <p class="mt-8"><span class="formula">|x| = x</span> при <span class="formula">x ≥ 0</span>,
            а <span class="formula">|x| = −x</span> при <span class="formula">x &lt; 0</span>.</p>
            <p class="mt-8">Например, <span class="formula">|6| = 6</span>,
            <span class="formula">|−6| = 6</span>, <span class="formula">|0| = 0</span>.
            Модули противоположных чисел равны: <span class="formula">|a| = |−a|</span>.</p>
          `,
          check: {
            q: "Чему равен |−15|?",
            options: ["−15", "15", "0"],
            answer: 1,
            explain: "Расстояние от −15 до нуля равно 15.",
          },
        },
        {
          type: "example",
          title: "Вычислим выражение с модулями",
          steps: [
            `Найдём значение <span class="formula">|−3| + |8|</span>.`,
            {
              html: "Сначала вычисли <span class=\"formula\">|−3|</span>.",
              ask: {
                label: "Первый модуль",
                kind: "number",
                answer: 3,
                placeholder: "Например: 3",
              },
            },
            {
              html: "Теперь сложи с <span class=\"formula\">|8|</span>. Чему равно всё выражение?",
              ask: {
                label: "Значение выражения",
                kind: "number",
                answer: 11,
                placeholder: "Например: 11",
              },
            },
          ],
          final: "|−3| + |8| = 3 + 8 = 11.",
        },
      ],
      tasks: [
        {
          id: "mod1-t1",
          kind: "number",
          tag: "база",
          prompt: "Вычисли <span class=\"formula\">|−21|</span>.",
          answer: 21,
          hint: "Модуль убирает знак минус.",
          explain: "|−21| = 21.",
        },
        {
          id: "mod1-t2",
          kind: "number",
          tag: "база",
          prompt: "Вычисли <span class=\"formula\">|7| + |−4|</span>.",
          answer: 11,
          hint: "Сначала найди каждый модуль.",
          explain: "|7| = 7, |−4| = 4, сумма равна 11.",
        },
        {
          id: "mod1-t3",
          kind: "choice",
          tag: "база",
          prompt: "Какое из чисел может быть значением модуля?",
          options: ["−5", "0", "−0,1"],
          answer: 1,
          hint: "Модуль — расстояние, оно неотрицательно.",
          explain: "Значение модуля всегда неотрицательно, поэтому подходит только 0.",
        },
        {
          id: "mod1-t4",
          kind: "number",
          tag: "ОГЭ",
          prompt: "Вычисли <span class=\"formula\">|−9| − |3|</span>.",
          answer: 6,
          hint: "|−9| = 9, |3| = 3.",
          explain: "9 − 3 = 6.",
        },
      ],
      facts: [
        "|x| — расстояние от x до нуля.",
        "|x| ≥ 0 для любого x.",
        "|a| = |−a|.",
      ],
    },
    // ────────────────────────────────────────────────────────────────
    {
      id: "mod2",
      title: "Уравнения |x| = a",
      short: "Два корня, один или ни одного",
      minutes: 15,
      goal:
        "Решать уравнения вида |x| = a и понимать, когда корней нет.",
      blocks: [
        {
          type: "theory",
          html: `
            <p>Уравнение <span class="formula">|x| = a</span> имеет разное число корней
            в зависимости от <i>a</i>:</p>
            <p>• при <span class="formula">a &gt; 0</span> — два корня:
            <span class="formula">x = a</span> и <span class="formula">x = −a</span>;</p>
            <p>• при <span class="formula">a = 0</span> — один корень:
            <span class="formula">x = 0</span>;</p>
            <p>• при <span class="formula">a &lt; 0</span> — корней нет, ведь модуль неотрицателен.</p>
            <p class="mt-8">Например, <span class="formula">|x| = 4</span> даёт
            <span class="formula">x = 4</span> или <span class="formula">x = −4</span>.</p>
          `,
          check: {
            q: "Сколько корней у уравнения |x| = −3?",
            options: ["два", "один", "ни одного"],
            answer: 2,
            explain: "Модуль не может быть отрицательным, поэтому корней нет.",
          },
        },
        {
          type: "example",
          title: "Решим |x| = 7",
          steps: [
            `Модуль числа равен 7, если само число равно 7 или −7.`,
            {
              html: "Назови положительный корень.",
              ask: {
                label: "Положительный корень",
                kind: "number",
                answer: 7,
                placeholder: "Например: 7",
              },
            },
            {
              html: "Назови отрицательный корень.",
              ask: {
                label: "Отрицательный корень",
                kind: "number",
                answer: -7,
                placeholder: "Например: -7",
              },
            },
          ],
          final: "Корни 7 и −7. Проверка: |7| = 7 и |−7| = 7.",
        },
      ],
      tasks: [
        {
          id: "mod2-t1",
          kind: "pair",
          tag: "база",
          prompt: "Реши уравнение <span class=\"formula\">|x| = 6</span>.",
          answer: [-6, 6],
          hint: "Модуль равен 6 у чисел 6 и −6.",
          explain: "x = 6 или x = −6.",
        },
        {
          id: "mod2-t2",
          kind: "number",
          tag: "база",
          prompt: "Сколько корней у уравнения <span class=\"formula\">|x| = 0</span>?",
          answer: 1,
          hint: "Модуль равен нулю только у нуля.",
          explain: "Единственный корень x = 0.",
        },
        {
          id: "mod2-t3",
          kind: "choice",
          tag: "база",
          prompt: "Сколько корней у уравнения <span class=\"formula\">|x| = −2</span>?",
          options: ["два", "один", "ни одного"],
          answer: 2,
          hint: "Модуль не бывает отрицательным.",
          explain: "Правая часть отрицательна, поэтому корней нет.",
        },
        {
          id: "mod2-t4",
          kind: "pair",
          tag: "ОГЭ",
          prompt: "Реши уравнение <span class=\"formula\">|x| = 2,5</span>.",
          answer: [-2.5, 2.5],
          hint: "Корни отличаются только знаком.",
          explain: "x = 2,5 или x = −2,5.",
        },
      ],
      facts: [
        "|x| = a при a > 0 даёт два корня: a и −a.",
        "|x| = 0 даёт один корень x = 0.",
        "|x| = a при a < 0 корней не имеет.",
      ],
    },
    // ────────────────────────────────────────────────────────────────
    {
      id: "mod3",
      title: "Сдвинутый модуль",
      short: "Уравнения |x − a| = b",
      minutes: 16,
      goal:
        "Решать уравнения вида |x − a| = b и понимать их как расстояние между точками.",
      blocks: [
        {
          type: "theory",
          html: `
            <p>Выражение <span class="formula">|x − a|</span> — это расстояние между точками
            <i>x</i> и <i>a</i> на числовой прямой.</p>
            <p class="mt-8">Уравнение <span class="formula">|x − a| = b</span> при
            <span class="formula">b &gt; 0</span> означает: «точка <i>x</i> находится на расстоянии
            <i>b</i> от точки <i>a</i>». Отсюда два корня:
            <span class="formula">x = a + b</span> и <span class="formula">x = a − b</span>.</p>
            <p class="mt-8">Например, <span class="formula">|x − 3| = 5</span> даёт
            <span class="formula">x = 8</span> и <span class="formula">x = −2</span>.</p>
          `,
          check: {
            q: "Что означает |x − 4|?",
            options: [
              "расстояние от x до 4",
              "расстояние от x до −4",
              "модуль числа 4",
            ],
            answer: 0,
            explain: "|x − a| — расстояние между x и a, здесь a = 4.",
          },
        },
        {
          type: "example",
          title: "Решим |x − 2| = 6",
          steps: [
            `Точка <i>x</i> удалена от 2 на 6. Значит, она равна
            <span class="formula">2 + 6</span> или <span class="formula">2 − 6</span>.`,
            {
              html: "Найди больший корень.",
              ask: {
                label: "Больший корень",
                kind: "number",
                answer: 8,
                placeholder: "Например: 8",
              },
            },
            {
              html: "Найди меньший корень.",
              ask: {
                label: "Меньший корень",
                kind: "number",
                answer: -4,
                placeholder: "Например: -4",
              },
            },
          ],
          final: "Корни 8 и −4. Проверка: |8 − 2| = 6 и |−4 − 2| = 6.",
        },
      ],
      tasks: [
        {
          id: "mod3-t1",
          kind: "pair",
          tag: "база",
          prompt: "Реши уравнение <span class=\"formula\">|x − 1| = 4</span>.",
          answer: [-3, 5],
          hint: "Отступи от 1 на 4 в обе стороны.",
          explain: "x = 1 + 4 = 5 или x = 1 − 4 = −3.",
        },
        {
          id: "mod3-t2",
          kind: "pair",
          tag: "база",
          prompt: "Реши уравнение <span class=\"formula\">|x + 3| = 2</span>.",
          answer: [-5, -1],
          hint: "Запиши как |x − (−3)| = 2.",
          explain: "x = −3 + 2 = −1 или x = −3 − 2 = −5.",
        },
        {
          id: "mod3-t3",
          kind: "number",
          tag: "база",
          prompt: "Реши уравнение <span class=\"formula\">|x − 5| = 0</span>.",
          answer: 5,
          hint: "Расстояние равно нулю, только если точки совпадают.",
          explain: "x − 5 = 0, значит x = 5.",
        },
        {
          id: "mod3-t4",
          kind: "pair",
          tag: "ОГЭ",
          prompt: "Реши уравнение <span class=\"formula\">|x + 1| = 3</span>.",
          answer: [-4, 2],
          hint: "Точка x удалена от −1 на 3.",
          explain: "x = −1 + 3 = 2 или x = −1 − 3 = −4.",
        },
      ],
      facts: [
        "|x − a| — расстояние между x и a.",
        "|x − a| = b при b > 0 даёт x = a ± b.",
        "|x − a| = 0 даёт единственный корень x = a.",
      ],
    },
    // ────────────────────────────────────────────────────────────────
    {
      id: "mod4",
      title: "Неравенства с модулем",
      short: "Внутри промежутка или снаружи",
      minutes: 18,
      goal:
        "Решать неравенства |x| < a и |x| > a и записывать ответ промежутками.",
      blocks: [
        {
          type: "theory",
          html: `
            <p>Неравенство <span class="formula">|x| &lt; a</span> при <span class="formula">a &gt; 0</span>
            означает: расстояние до нуля меньше <i>a</i>. Это промежуток
            <span class="formula">(−a; a)</span>.</p>
            <p class="mt-8">Неравенство <span class="formula">|x| &gt; a</span> означает: расстояние
            больше <i>a</i>. Это два луча: <span class="formula">x &lt; −a</span> или
            <span class="formula">x &gt; a</span>.</p>
            <p class="mt-8">Нестрогие знаки <span class="formula">≤</span> и
            <span class="formula">≥</span> включают граничные точки — скобки становятся квадратными.</p>
            <p class="mt-8">Например, <span class="formula">|x| &lt; 3</span> даёт
            <span class="formula">(−3; 3)</span>, а <span class="formula">|x| ≥ 3</span> —
            <span class="formula">x ≤ −3</span> или <span class="formula">x ≥ 3</span>.</p>
          `,
          check: {
            q: "Какой промежуток соответствует неравенству |x| < 5?",
            options: ["(−5; 5)", "(−∞; −5) ∪ (5; +∞)", "[−5; 5]"],
            answer: 0,
            explain: "Расстояние до нуля меньше 5 — это числа между −5 и 5.",
          },
        },
        {
          type: "example",
          title: "Решим |x| ≤ 4",
          steps: [
            `Расстояние до нуля не больше 4. Значит, <i>x</i> лежит между −4 и 4,
            включая границы.`,
            {
              html: "Запиши ответ промежутком.",
              ask: {
                label: "Ответ",
                kind: "interval",
                answer: "[-4;4]",
                placeholder: "Например: [-4; 4]",
              },
            },
          ],
          final: "x ∈ [−4; 4]. Скобки квадратные, потому что знак нестрогий.",
        },
      ],
      tasks: [
        {
          id: "mod4-t1",
          kind: "interval",
          tag: "база",
          prompt: "Реши неравенство <span class=\"formula\">|x| &lt; 6</span>.",
          answer: "(-6;6)",
          hint: "Числа, удалённые от нуля меньше чем на 6.",
          explain: "x ∈ (−6; 6).",
        },
        {
          id: "mod4-t2",
          kind: "interval",
          tag: "база",
          prompt: "Реши неравенство <span class=\"formula\">|x| &gt; 2</span>.",
          answer: "(-∞;-2)∪(2;+∞)",
          hint: "Расстояние больше 2 — два внешних луча.",
          explain: "x < −2 или x > 2, то есть x ∈ (−∞; −2) ∪ (2; +∞).",
        },
        {
          id: "mod4-t3",
          kind: "interval",
          tag: "база",
          prompt: "Реши неравенство <span class=\"formula\">|x| ≤ 3</span>.",
          answer: "[-3;3]",
          hint: "Знак нестрогий — границы включаются.",
          explain: "x ∈ [−3; 3].",
        },
        {
          id: "mod4-t4",
          kind: "interval",
          tag: "ОГЭ",
          prompt: "Реши неравенство <span class=\"formula\">|x| ≥ 7</span>.",
          answer: "(-∞;-7]∪[7;+∞)",
          hint: "Внешние лучи, границы включены.",
          explain: "x ≤ −7 или x ≥ 7, то есть x ∈ (−∞; −7] ∪ [7; +∞).",
        },
      ],
      facts: [
        "|x| < a — промежуток (−a; a).",
        "|x| > a — два луча: x < −a или x > a.",
        "Нестрогий знак включает границы.",
      ],
    },
    // ────────────────────────────────────────────────────────────────
    {
      id: "mod5",
      title: "Модуль в задачах ОГЭ",
      short: "Расстояния, выражения и графики",
      minutes: 16,
      goal:
        "Применять модуль в выражениях и задачах на расстояние, уверенно решать задания ОГЭ.",
      blocks: [
        {
          type: "theory",
          html: `
            <p>Модуль часто встречается в задачах на расстояние и в преобразованиях выражений.
            Полезно помнить:</p>
            <p class="mt-8">• <span class="formula">|a · b| = |a| · |b|</span>;</p>
            <p>• <span class="formula">|a + b| ≤ |a| + |b|</span>;</p>
            <p>• <span class="formula">|x − a|</span> — расстояние между <i>x</i> и <i>a</i>.</p>
            <p class="mt-8">Если в задаче сказано «расстояние от <i>x</i> до 5 равно 3»,
            это сразу уравнение <span class="formula">|x − 5| = 3</span>.</p>
          `,
          check: {
            q: "Каким уравнением записать «расстояние от x до 2 равно 7»?",
            options: ["|x − 2| = 7", "|x + 2| = 7", "x − 2 = 7"],
            answer: 0,
            explain: "Расстояние между x и 2 — это |x − 2|.",
          },
        },
        {
          type: "example",
          title: "Расстояние до точки",
          steps: [
            `Точка <i>x</i> находится на расстоянии 4 от точки 3. Запишем уравнение:
            <span class="formula">|x − 3| = 4</span>.`,
            {
              html: "Найди больший корень.",
              ask: {
                label: "Больший корень",
                kind: "number",
                answer: 7,
                placeholder: "Например: 7",
              },
            },
            {
              html: "Найди меньший корень.",
              ask: {
                label: "Меньший корень",
                kind: "number",
                answer: -1,
                placeholder: "Например: -1",
              },
            },
          ],
          final: "x = 7 или x = −1. Обе точки удалены от 3 на 4.",
        },
      ],
      tasks: [
        {
          id: "mod5-t1",
          kind: "number",
          tag: "база",
          prompt: "Вычисли <span class=\"formula\">|−5| · |4|</span>.",
          answer: 20,
          hint: "Сначала найди модули, затем перемножь.",
          explain: "|−5| · |4| = 5 · 4 = 20.",
        },
        {
          id: "mod5-t2",
          kind: "pair",
          tag: "база",
          prompt:
            "Точка <i>x</i> удалена от точки 6 на расстояние 2. Найди оба возможных значения x.",
          answer: [4, 8],
          hint: "Составь уравнение |x − 6| = 2.",
          explain: "x = 6 + 2 = 8 или x = 6 − 2 = 4.",
        },
        {
          id: "mod5-t3",
          kind: "choice",
          tag: "база",
          prompt: "Какое равенство верно для любых a и b?",
          options: ["|a + b| = |a| + |b|", "|a · b| = |a| · |b|", "|a − b| = |a| − |b|"],
          answer: 1,
          hint: "Модуль произведения равен произведению модулей.",
          explain: "|a · b| = |a| · |b| верно всегда; для суммы это не так.",
        },
        {
          id: "mod5-t4",
          kind: "number",
          tag: "ОГЭ",
          prompt:
            "Найди наименьшее значение выражения <span class=\"formula\">|x − 4| + 2</span>.",
          answer: 2,
          hint: "Модуль не меньше нуля.",
          explain: "|x − 4| ≥ 0, поэтому наименьшее значение равно 0 + 2 = 2 при x = 4.",
        },
      ],
      facts: [
        "|a · b| = |a| · |b|.",
        "|a + b| ≤ |a| + |b|.",
        "«Расстояние от x до a» — это |x − a|.",
      ],
    },
  ],
};
