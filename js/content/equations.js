/**
 * Тема «Квадратные уравнения», 9 класс.
 * Неполные уравнения, дискриминант, теорема Виета и дробно-рациональные уравнения.
 */

export const equations = {
  id: "equations",
  title: "Квадратные уравнения",
  subtitle: "Дискриминант, Виета и уравнения, сводящиеся к квадратным",
  description:
    "Как решать квадратные уравнения: неполные, через дискриминант, по теореме Виета и дробно-рациональные.",
  grade: "9 класс",
  icon: "target",
  minutes: 90,
  modules: [
    // ────────────────────────────────────────────────────────────────
    {
      id: "eq1",
      title: "Что такое квадратное уравнение",
      short: "Стандартный вид и коэффициенты",
      minutes: 12,
      goal:
        "Узнавать квадратное уравнение, приводить его к стандартному виду и называть коэффициенты a, b и c.",
      blocks: [
        {
          type: "theory",
          html: `
            <p><b>Квадратное уравнение</b> — уравнение вида
            <span class="formula">ax² + bx + c = 0</span>, где <span class="formula">a ≠ 0</span>.
            Числа <i>a</i>, <i>b</i> и <i>c</i> — его коэффициенты.</p>
            <p class="mt-8">Например, в уравнении <span class="formula">2x² − 5x + 3 = 0</span>:
            <span class="formula">a = 2</span>, <span class="formula">b = −5</span>,
            <span class="formula">c = 3</span>.</p>
            <p class="mt-8">Коэффициенты <i>b</i> или <i>c</i> могут быть равны нулю — тогда уравнение
            называют <b>неполным</b>. Но <i>a</i> всегда не равно нулю: иначе уравнение станет линейным.</p>
          `,
          check: {
            q: "Какое из уравнений является квадратным?",
            options: ["2x + 3 = 0", "x² − 5x + 6 = 0", "1/x = 4"],
            answer: 1,
            explain:
              "Только x² − 5x + 6 = 0 имеет вид ax² + bx + c = 0 с a ≠ 0.",
          },
        },
        {
          type: "example",
          title: "Назовём коэффициенты 3x² − 7x + 2 = 0",
          steps: [
            `Сравниваем со стандартным видом <span class="formula">ax² + bx + c = 0</span>.
            Коэффициент при <span class="formula">x²</span> — это <i>a</i>.`,
            {
              html: "Чему равен коэффициент <i>a</i>?",
              ask: {
                label: "Коэффициент a",
                kind: "number",
                answer: 3,
                placeholder: "Например: 3",
              },
            },
            {
              html: "Чему равен коэффициент <i>b</i>? Не потеряй минус.",
              ask: {
                label: "Коэффициент b",
                kind: "number",
                answer: -7,
                placeholder: "Например: -7",
              },
            },
            {
              html: "Чему равен свободный член <i>c</i>?",
              ask: {
                label: "Коэффициент c",
                kind: "number",
                answer: 2,
                placeholder: "Например: 2",
              },
            },
          ],
          final: "a = 3, b = −7, c = 2. Знак минус — часть коэффициента.",
        },
      ],
      tasks: [
        {
          id: "eq1-t1",
          kind: "number",
          tag: "база",
          prompt: "Чему равен коэффициент <i>a</i> в уравнении <span class=\"formula\">4x² − x + 7 = 0</span>?",
          answer: 4,
          hint: "Коэффициент a стоит при x².",
          explain: "Перед x² стоит 4, значит a = 4.",
        },
        {
          id: "eq1-t2",
          kind: "number",
          tag: "база",
          prompt: "Чему равен коэффициент <i>b</i> в уравнении <span class=\"formula\">x² − 6x = 0</span>?",
          answer: -6,
          hint: "b — коэффициент при x, вместе со знаком.",
          explain: "Перед x стоит −6, поэтому b = −6.",
        },
        {
          id: "eq1-t3",
          kind: "choice",
          tag: "база",
          prompt: "Какое из уравнений не является квадратным?",
          options: ["x² − 3x = 0", "2x − 5 = 0", "3x² = 12"],
          answer: 1,
          hint: "В квадратном уравнении есть x².",
          explain: "В уравнении 2x − 5 = 0 нет x² — это линейное уравнение.",
        },
        {
          id: "eq1-t4",
          kind: "number",
          tag: "ОГЭ",
          prompt:
            "При каком значении <i>a</i> уравнение <span class=\"formula\">(a − 2)x² + 3x − 1 = 0</span> не является квадратным?",
          answer: 2,
          hint: "Квадратное уравнение требует, чтобы коэффициент при x² был не равен нулю.",
          explain:
            "Коэффициент при x² равен a − 2. Он обращается в ноль при a = 2 — тогда уравнение становится линейным.",
        },
      ],
      facts: [
        "Квадратное уравнение: ax² + bx + c = 0, a ≠ 0.",
        "b и c могут быть нулевыми, a — нет.",
        "Знак минус входит в коэффициент.",
      ],
    },
    // ────────────────────────────────────────────────────────────────
    {
      id: "eq2",
      title: "Неполные квадратные уравнения",
      short: "Когда b или c равно нулю",
      minutes: 14,
      goal:
        "Решать уравнения ax² = 0, ax² + bx = 0 и ax² + c = 0 разложением на множители.",
      blocks: [
        {
          type: "theory",
          html: `
            <p>Если <span class="formula">b = 0</span>, получаем <span class="formula">ax² + c = 0</span>.
            Тогда <span class="formula">x² = −c/a</span>. Если правая часть отрицательна,
            действительных корней нет.</p>
            <p class="mt-8">Если <span class="formula">c = 0</span>, получаем
            <span class="formula">ax² + bx = 0</span>. Выносим <i>x</i>:
            <span class="formula">x(ax + b) = 0</span>. Отсюда <span class="formula">x = 0</span>
            или <span class="formula">x = −b/a</span>.</p>
            <p class="mt-8">Если <span class="formula">b = c = 0</span>, то
            <span class="formula">ax² = 0</span> и единственный корень — <span class="formula">x = 0</span>.</p>
          `,
          check: {
            q: "Сколько действительных корней у уравнения x² + 4 = 0?",
            options: ["один", "два", "нет корней"],
            answer: 2,
            explain: "x² = −4, а квадрат не может быть отрицательным — корней нет.",
          },
        },
        {
          type: "example",
          title: "Решим 2x² − 8x = 0",
          steps: [
            `Вынесем <i>x</i> за скобки:
            <span class="formula">x(2x − 8) = 0</span>.`,
            {
              html: "Произведение равно нулю, когда хотя бы один множитель равен нулю. Найди меньший корень.",
              ask: {
                label: "Меньший корень",
                kind: "number",
                answer: 0,
                placeholder: "Например: 0",
              },
            },
            {
              html: "Второй множитель даёт <span class=\"formula\">2x − 8 = 0</span>. Найди второй корень.",
              ask: {
                label: "Больший корень",
                kind: "number",
                answer: 4,
                placeholder: "Например: 4",
              },
            },
          ],
          final: "Корни 0 и 4. Проверка: 2 · 0² − 8 · 0 = 0 и 2 · 4² − 8 · 4 = 0.",
        },
      ],
      tasks: [
        {
          id: "eq2-t1",
          kind: "pair",
          tag: "база",
          prompt: "Реши уравнение <span class=\"formula\">x² − 5x = 0</span>. Запиши оба корня.",
          answer: [0, 5],
          hint: "Вынеси x за скобки: x(x − 5) = 0.",
          explain: "x = 0 или x − 5 = 0, значит корни 0 и 5.",
        },
        {
          id: "eq2-t2",
          kind: "pair",
          tag: "база",
          prompt: "Реши уравнение <span class=\"formula\">2x² + 6x = 0</span>.",
          answer: [-3, 0],
          hint: "Вынеси 2x за скобки: 2x(x + 3) = 0.",
          explain: "2x = 0 или x + 3 = 0, значит корни 0 и −3.",
        },
        {
          id: "eq2-t3",
          kind: "number",
          tag: "база",
          prompt: "Сколько действительных корней имеет уравнение <span class=\"formula\">x² + 9 = 0</span>?",
          answer: 0,
          hint: "x² = −9.",
          explain: "Квадрат числа не может быть отрицательным, поэтому корней нет.",
        },
        {
          id: "eq2-t4",
          kind: "pair",
          tag: "ОГЭ",
          prompt: "Реши уравнение <span class=\"formula\">4x² − 16 = 0</span>.",
          answer: [-2, 2],
          hint: "Раздели на 4: x² = 4.",
          explain: "x² = 4, значит x = −2 или x = 2.",
        },
      ],
      facts: [
        "ax² + bx = 0 → x(ax + b) = 0.",
        "ax² + c = 0 → x² = −c/a.",
        "Если x² равен отрицательному числу, корней нет.",
      ],
    },
    // ────────────────────────────────────────────────────────────────
    {
      id: "eq3",
      title: "Дискриминант",
      short: "Сколько корней и как их найти",
      minutes: 16,
      goal:
        "Вычислять дискриминант, определять число корней и применять формулу корней.",
      blocks: [
        {
          type: "theory",
          html: `
            <p><b>Дискриминант</b> квадратного уравнения
            <span class="formula">ax² + bx + c = 0</span> вычисляют по формуле
            <span class="formula">D = b² − 4ac</span>.</p>
            <p class="mt-8">По знаку <i>D</i> судят о числе корней:</p>
            <p>• <span class="formula">D &gt; 0</span> — два различных корня;</p>
            <p>• <span class="formula">D = 0</span> — один корень;</p>
            <p>• <span class="formula">D &lt; 0</span> — действительных корней нет.</p>
            <p class="mt-8">Корни находят по формуле
            <span class="formula">x = (−b ± √D) / (2a)</span>.</p>
          `,
          check: {
            q: "Сколько корней у уравнения, если D < 0?",
            options: ["два", "один", "нет корней"],
            answer: 2,
            explain: "При отрицательном дискриминанте действительных корней нет.",
          },
        },
        {
          type: "example",
          title: "Решим x² − 5x + 6 = 0",
          steps: [
            `Выпишем коэффициенты: <span class="formula">a = 1</span>,
            <span class="formula">b = −5</span>, <span class="formula">c = 6</span>.`,
            {
              html: "Вычисли дискриминант <span class=\"formula\">D = b² − 4ac</span>.",
              ask: {
                label: "Дискриминант",
                kind: "number",
                answer: 1,
                placeholder: "Например: 1",
              },
            },
            {
              html: "Найди меньший корень по формуле <span class=\"formula\">x = (−b ± √D) / (2a)</span>.",
              ask: {
                label: "Меньший корень",
                kind: "number",
                answer: 2,
                placeholder: "Например: 2",
              },
            },
            {
              html: "Найди второй корень.",
              ask: {
                label: "Больший корень",
                kind: "number",
                answer: 3,
                placeholder: "Например: 3",
              },
            },
          ],
          final: "D = 25 − 24 = 1, корни (5 ± 1)/2, то есть 2 и 3.",
        },
      ],
      tasks: [
        {
          id: "eq3-t1",
          kind: "number",
          tag: "база",
          prompt: "Вычисли дискриминант уравнения <span class=\"formula\">x² − 4x + 3 = 0</span>.",
          answer: 4,
          hint: "D = b² − 4ac = (−4)² − 4 · 1 · 3.",
          explain: "D = 16 − 12 = 4.",
        },
        {
          id: "eq3-t2",
          kind: "number",
          tag: "база",
          prompt: "Сколько корней у уравнения <span class=\"formula\">x² + 2x + 5 = 0</span>?",
          answer: 0,
          hint: "Вычисли D = 2² − 4 · 1 · 5.",
          explain: "D = 4 − 20 = −16 < 0, значит корней нет.",
        },
        {
          id: "eq3-t3",
          kind: "pair",
          tag: "база",
          prompt: "Реши уравнение <span class=\"formula\">x² − 7x + 12 = 0</span>.",
          answer: [3, 4],
          hint: "D = 49 − 48 = 1.",
          explain: "Корни (7 ± 1)/2, то есть 3 и 4.",
        },
        {
          id: "eq3-t4",
          kind: "pair",
          tag: "ОГЭ",
          prompt: "Реши уравнение <span class=\"formula\">2x² − 7x + 3 = 0</span>.",
          answer: [0.5, 3],
          hint: "D = (−7)² − 4 · 2 · 3 = 25.",
          explain: "Корни (7 ± 5)/4, то есть 3 и 0,5.",
        },
      ],
      facts: [
        "D = b² − 4ac.",
        "D > 0 — два корня, D = 0 — один, D < 0 — нет.",
        "x = (−b ± √D) / (2a).",
      ],
    },
    // ────────────────────────────────────────────────────────────────
    {
      id: "eq4",
      title: "Теорема Виета",
      short: "Сумма и произведение корней",
      minutes: 14,
      goal:
        "Находить сумму и произведение корней без решения уравнения и подбирать корни.",
      blocks: [
        {
          type: "theory",
          html: `
            <p>Если <span class="formula">x₁</span> и <span class="formula">x₂</span> — корни уравнения
            <span class="formula">ax² + bx + c = 0</span>, то</p>
            <p class="mt-8"><span class="formula">x₁ + x₂ = −b/a</span>,
            <span class="formula">x₁ · x₂ = c/a</span>.</p>
            <p class="mt-8">Для приведённого уравнения <span class="formula">x² + px + q = 0</span>
            сумма корней равна <span class="formula">−p</span>, а произведение — <span class="formula">q</span>.</p>
            <p class="mt-8">Например, у уравнения <span class="formula">x² − 8x + 15 = 0</span>
            корни 3 и 5: сумма 8, произведение 15.</p>
          `,
          check: {
            q: "Чему равна сумма корней уравнения x² − 9x + 20 = 0?",
            options: ["9", "−9", "20"],
            answer: 0,
            explain: "Сумма корней равна −b/a = 9.",
          },
        },
        {
          type: "example",
          title: "Подберём корни x² − 8x + 15 = 0",
          steps: [
            `Сумма корней равна <span class="formula">8</span>, произведение —
            <span class="formula">15</span>. Ищем два числа.`,
            {
              html: "Назови меньшее из них.",
              ask: {
                label: "Меньший корень",
                kind: "number",
                answer: 3,
                placeholder: "Например: 3",
              },
            },
            {
              html: "Назови больший корень.",
              ask: {
                label: "Больший корень",
                kind: "number",
                answer: 5,
                placeholder: "Например: 5",
              },
            },
          ],
          final: "3 и 5: сумма 8, произведение 15. Теорема Виета работает.",
        },
      ],
      tasks: [
        {
          id: "eq4-t1",
          kind: "number",
          tag: "база",
          prompt: "Найди сумму корней уравнения <span class=\"formula\">x² − 11x + 30 = 0</span>.",
          answer: 11,
          hint: "Сумма корней приведённого уравнения равна −p.",
          explain: "x₁ + x₂ = 11.",
        },
        {
          id: "eq4-t2",
          kind: "number",
          tag: "база",
          prompt: "Найди произведение корней уравнения <span class=\"formula\">x² + 6x + 8 = 0</span>.",
          answer: 8,
          hint: "Произведение корней приведённого уравнения равно q.",
          explain: "x₁ · x₂ = 8.",
        },
        {
          id: "eq4-t3",
          kind: "pair",
          tag: "база",
          prompt: "Найди корни уравнения <span class=\"formula\">x² − 10x + 21 = 0</span>.",
          answer: [3, 7],
          hint: "Ищи два числа с суммой 10 и произведением 21.",
          explain: "Это 3 и 7: 3 + 7 = 10, 3 · 7 = 21.",
        },
        {
          id: "eq4-t4",
          kind: "choice",
          tag: "ОГЭ",
          prompt: "Какое уравнение имеет корни 2 и 5?",
          options: [
            "x² − 7x + 10 = 0",
            "x² + 7x + 10 = 0",
            "x² − 10x + 7 = 0",
          ],
          answer: 0,
          hint: "Сумма корней 7, произведение 10.",
          explain: "x² − (2 + 5)x + 2 · 5 = 0, то есть x² − 7x + 10 = 0.",
        },
      ],
      facts: [
        "x₁ + x₂ = −b/a.",
        "x₁ · x₂ = c/a.",
        "Для x² + px + q = 0 сумма равна −p, произведение q.",
      ],
    },
    // ────────────────────────────────────────────────────────────────
    {
      id: "eq5",
      title: "Дробно-рациональные уравнения",
      short: "ОДЗ и уравнения, сводящиеся к квадратным",
      minutes: 16,
      goal:
        "Решать уравнения с дробями, проверять допустимые значения и сводить их к квадратным.",
      blocks: [
        {
          type: "theory",
          html: `
            <p>В уравнении с дробями сначала выписывают <b>ОДЗ</b> — значения, при которых
            знаменатели не равны нулю.</p>
            <p class="mt-8">Пропорцию <span class="formula">a/b = c/d</span> решают умножением крест-накрест:
            <span class="formula">ad = bc</span> при <span class="formula">b ≠ 0</span> и
            <span class="formula">d ≠ 0</span>.</p>
            <p class="mt-8">Например, <span class="formula">x + 6/x = 5</span> при <span class="formula">x ≠ 0</span>.
            Умножаем на <i>x</i>: <span class="formula">x² + 6 = 5x</span>, то есть
            <span class="formula">x² − 5x + 6 = 0</span>. Корни 2 и 3 оба подходят.</p>
          `,
          check: {
            q: "Какое значение x недопустимо в уравнении 5/(x − 2) = 3?",
            options: ["0", "2", "5"],
            answer: 1,
            explain: "Знаменатель x − 2 обращается в ноль при x = 2.",
          },
        },
        {
          type: "example",
          title: "Решим x + 6/x = 5",
          steps: [
            `ОДЗ: <span class="formula">x ≠ 0</span>. Умножим обе части на <i>x</i>:
            <span class="formula">x² + 6 = 5x</span>.`,
            {
              html: "Перенеси всё влево и запиши уравнение в стандартном виде. Чему равен коэффициент при x?",
              ask: {
                label: "Коэффициент при x",
                kind: "number",
                answer: -5,
                placeholder: "Например: -5",
              },
            },
            {
              html: "Найди корни уравнения <span class=\"formula\">x² − 5x + 6 = 0</span>.",
              ask: {
                label: "Оба корня",
                kind: "pair",
                answer: [2, 3],
                placeholder: "Например: 2 и 3",
              },
            },
          ],
          final: "Корни 2 и 3, оба не равны нулю — оба подходят.",
        },
      ],
      tasks: [
        {
          id: "eq5-t1",
          kind: "number",
          tag: "база",
          prompt: "Реши уравнение <span class=\"formula\">8/(x − 3) = 4</span>.",
          answer: 5,
          hint: "Умножь обе части на x − 3, учитывая, что x ≠ 3.",
          explain: "8 = 4(x − 3), 8 = 4x − 12, x = 5.",
        },
        {
          id: "eq5-t2",
          kind: "pair",
          tag: "база",
          prompt: "Реши уравнение <span class=\"formula\">x + 6/x = 5</span>.",
          answer: [2, 3],
          hint: "Умножь на x и реши x² − 5x + 6 = 0.",
          explain: "x² − 5x + 6 = 0, корни 2 и 3; оба не равны нулю.",
        },
        {
          id: "eq5-t3",
          kind: "choice",
          tag: "база",
          prompt: "Какое значение недопустимо в уравнении <span class=\"formula\">7/(x + 4) = x</span>?",
          options: ["−4", "0", "4"],
          answer: 0,
          hint: "Знаменатель не должен быть равен нулю.",
          explain: "x + 4 ≠ 0, значит x ≠ −4.",
        },
        {
          id: "eq5-t4",
          kind: "number",
          tag: "ОГЭ",
          prompt: "Реши уравнение <span class=\"formula\">(x² − 4)/(x − 2) = 0</span>.",
          answer: -2,
          hint: "Дробь равна нулю, когда числитель равен нулю, а знаменатель не равен нулю.",
          explain: "x² − 4 = 0 даёт x = ±2, но x ≠ 2, поэтому x = −2.",
        },
      ],
      facts: [
        "Сначала выпиши ОДЗ: знаменатель не равен нулю.",
        "Пропорция a/b = c/d решается как ad = bc.",
        "После решения проверь корни по ОДЗ.",
      ],
    },
  ],
};
