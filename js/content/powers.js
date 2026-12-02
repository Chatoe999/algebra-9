/**
 * Тема «Степени и корни», 9 класс.
 * Движок выражений поддерживает sqrt/cbrt, поэтому ответы можно вводить как 3sqrt(2).
 */

export const powers = {
  id: "powers",
  title: "Степени и корни",
  subtitle: "Свойства степеней и преобразование корней",
  description:
    "Целые показатели, свойства степеней, квадратные и n-е корни без калькулятора.",
  grade: "9 класс",
  icon: "spark",
  minutes: 85,
  modules: [
    {
      id: "po1",
      title: "Степень с целым показателем",
      short: "Отрицательные степени и ноль",
      minutes: 10,
      goal: "Понять, что означает отрицательный показатель и почему a⁰ = 1.",
      blocks: [
        {
          type: "theory",
          html: `
            <p>Положительная степень — это произведение:
            <span class="formula">a³ = a · a · a</span>.</p>
            <p class="mt-8">Отрицательная степень — обратное число:
            <span class="formula">a⁻ⁿ = 1 / aⁿ</span>. Например,
            <span class="formula">2⁻³ = 1 / 2³ = 1/8</span>.</p>
            <p class="mt-8">Любое число в нулевой степени равно 1:
            <span class="formula">a⁰ = 1</span> (при a ≠ 0).</p>
          `,
          check: {
            q: "Чему равно 2⁻³?",
            options: ["−8", "1/8", "−1/8"],
            answer: 1,
            explain: "2⁻³ = 1 / 2³ = 1/8.",
          },
        },
        {
          type: "example",
          title: "Вычислим 3⁻² + 5⁰",
          steps: [
            `По отдельности: <span class="formula">3⁻² = 1/9</span>, <span class="formula">5⁰ = 1</span>.`,
            {
              html: `Сложим: <span class="formula">1/9 + 1</span>. Запиши ответ обыкновенной дробью.`,
              ask: {
                label: "Значение выражения",
                kind: "number",
                answer: 10 / 9,
                placeholder: "Например: 10/9",
              },
            },
          ],
          final: "10/9 — можно записать и как 1 целая 1/9.",
        },
      ],
      tasks: [
        {
          id: "po1-t1",
          kind: "number",
          tag: "база",
          prompt: "Вычисли 2⁻³.",
          answer: 0.125,
          hint: "2⁻³ = 1/2³.",
          explain: "1/8 = 0,125.",
        },
        {
          id: "po1-t2",
          kind: "number",
          tag: "база",
          prompt: "Вычисли 7⁰.",
          answer: 1,
          hint: "Любое ненулевое число в нулевой степени.",
          explain: "7⁰ = 1.",
        },
        {
          id: "po1-t3",
          kind: "choice",
          tag: "база",
          prompt: "Что означает запись a⁻ⁿ?",
          options: ["−aⁿ", "1/aⁿ", "aⁿ / n"],
          answer: 1,
          hint: "Отрицательная степень — обратная величина.",
          explain: "a⁻ⁿ = 1/aⁿ.",
        },
        {
          id: "po1-t4",
          kind: "number",
          tag: "ОГЭ",
          prompt: "Вычисли 4⁻² · 16.",
          answer: 1,
          hint: "4⁻² = 1/16.",
          explain: "(1/16) · 16 = 1.",
        },
      ],
      facts: [
        "a⁻ⁿ = 1/aⁿ.",
        "a⁰ = 1 при a ≠ 0.",
        "Отрицательная степень не делает число отрицательным.",
      ],
    },
    {
      id: "po2",
      title: "Свойства степеней",
      short: "Умножение, деление, степень степени",
      minutes: 14,
      goal: "Применять три главных свойства степеней с одинаковым основанием.",
      blocks: [
        {
          type: "theory",
          html: `
            <p>При одинаковом основании:</p>
            <p class="mt-8"><span class="formula">aᵐ · aⁿ = aᵐ⁺ⁿ</span> — показатели складываются;</p>
            <p><span class="formula">aᵐ / aⁿ = aᵐ⁻ⁿ</span> — показатели вычитаются;</p>
            <p><span class="formula">(aᵐ)ⁿ = aᵐ·ⁿ</span> — показатели перемножаются.</p>
            <p class="mt-8">Например: <span class="formula">2³ · 2⁴ = 2⁷ = 128</span>,
            а <span class="formula">(3²)³ = 3⁶ = 729</span>.</p>
          `,
        },
        {
          type: "example",
          title: "Упростим (x³)² · x⁻¹",
          steps: [
            `Сначала степень степени: <span class="formula">(x³)² = x⁶</span>.`,
            {
              html: `Теперь умножение: <span class="formula">x⁶ · x⁻¹</span>. Сложи показатели.`,
              ask: {
                label: "Запиши результат степенью",
                kind: "expression",
                answer: "x^5",
                placeholder: "Например: x^5",
              },
            },
          ],
          final: "x⁶ · x⁻¹ = x⁵.",
        },
      ],
      tasks: [
        {
          id: "po2-t1",
          kind: "number",
          tag: "база",
          prompt: "Вычисли 2³ · 2⁴.",
          answer: 128,
          hint: "Сложи показатели: 2⁷.",
          explain: "2⁷ = 128.",
        },
        {
          id: "po2-t2",
          kind: "expression",
          tag: "база",
          prompt: "Упрости (x²)³.",
          answer: "x^6",
          hint: "Показатели перемножаются.",
          explain: "(x²)³ = x⁶.",
        },
        {
          id: "po2-t3",
          kind: "expression",
          tag: "база",
          prompt: "Упрости x⁷ / x³.",
          answer: "x^4",
          hint: "Показатели вычитаются.",
          explain: "x⁷ / x³ = x⁴.",
        },
        {
          id: "po2-t4",
          kind: "choice",
          tag: "ОГЭ",
          prompt: "Какое выражение равно a⁵ · a⁻²?",
          options: ["a³", "a⁻¹⁰", "a⁷"],
          answer: 0,
          hint: "5 + (−2) = 3.",
          explain: "a⁵ · a⁻² = a³.",
        },
      ],
      facts: [
        "aᵐ · aⁿ = aᵐ⁺ⁿ.",
        "aᵐ / aⁿ = aᵐ⁻ⁿ.",
        "(aᵐ)ⁿ = aᵐ·ⁿ.",
      ],
    },
    {
      id: "po3",
      title: "Квадратный корень",
      short: "Корень из числа и из квадрата",
      minutes: 14,
      goal: "Вычислять квадратные корни и не путать √(a²) с a.",
      blocks: [
        {
          type: "theory",
          html: `
            <p><span class="formula">√a</span> — неотрицательное число, квадрат которого равен a.
            Например, <span class="formula">√49 = 7</span>, потому что 7² = 49.</p>
            <p class="mt-8">Важно: <span class="formula">√(a²) = |a|</span>, а не просто a.
            Например, <span class="formula">√((−5)²) = √25 = 5 = |−5|</span>.</p>
            <p class="mt-8">Корень из произведения: <span class="formula">√(ab) = √a · √b</span>
            для неотрицательных a и b.</p>
          `,
          check: {
            q: "Чему равен √((−5)²)?",
            options: ["−5", "5", "25"],
            answer: 1,
            explain: "√(a²) = |a| = 5.",
          },
        },
        {
          type: "example",
          title: "Упростим √50",
          steps: [
            `Выделим полный квадрат: <span class="formula">50 = 25 · 2</span>.`,
            {
              html: `Значит, <span class="formula">√50 = √25 · √2 = 5√2</span>.
                Запиши ответ выражением.`,
              ask: {
                label: "Упрощённый корень",
                kind: "expression",
                answer: "5sqrt(2)",
                placeholder: "Например: 5sqrt(2)",
              },
            },
          ],
          final: "5√2 ≈ 7,07. Проверка: (5√2)² = 25 · 2 = 50.",
        },
      ],
      tasks: [
        {
          id: "po3-t1",
          kind: "number",
          tag: "база",
          prompt: "Вычисли √81.",
          answer: 9,
          hint: "Какое неотрицательное число в квадрате даёт 81?",
          explain: "9² = 81, значит √81 = 9.",
        },
        {
          id: "po3-t2",
          kind: "number",
          tag: "база",
          prompt: "Вычисли √((−7)²).",
          answer: 7,
          hint: "√(a²) = |a|.",
          explain: "|−7| = 7.",
        },
        {
          id: "po3-t3",
          kind: "expression",
          tag: "база",
          prompt: "Упрости √18.",
          answer: "3sqrt(2)",
          hint: "18 = 9 · 2.",
          explain: "√18 = √9 · √2 = 3√2.",
        },
        {
          id: "po3-t4",
          kind: "number",
          tag: "ОГЭ",
          prompt: "Вычисли √50 · √2.",
          answer: 10,
          hint: "√50 · √2 = √100.",
          explain: "√100 = 10.",
        },
      ],
      facts: [
        "√a — неотрицательное число.",
        "√(a²) = |a|.",
        "√(ab) = √a · √b при a, b ≥ 0.",
      ],
    },
    {
      id: "po4",
      title: "Корень n-й степени",
      short: "Кубический и другие корни",
      minutes: 12,
      goal: "Понимать корень третьей и четвёртой степени и их знаки.",
      blocks: [
        {
          type: "theory",
          html: `
            <p>Корень n-й степени из a — число, n-я степень которого равна a.</p>
            <p class="mt-8">Кубический корень: <span class="formula">∛27 = 3</span>, потому что
            3³ = 27. Кубический корень существует и для отрицательных чисел:
            <span class="formula">∛(−8) = −2</span>.</p>
            <p class="mt-8">Корень чётной степени из отрицательного числа не существует в
            действительных числах. Например, √(−4) не определено.</p>
          `,
          check: {
            q: "Чему равен ∛(−8)?",
            options: ["−2", "2", "не существует"],
            answer: 0,
            explain: "(−2)³ = −8, поэтому кубический корень равен −2.",
          },
        },
        {
          type: "example",
          title: "Вычислим ∛64 + ∜16",
          steps: [
            `Кубический корень: <span class="formula">∛64 = 4</span>, потому что 4³ = 64.`,
            {
              html: `Корень четвёртой степени: <span class="formula">∜16 = 2</span>, потому что 2⁴ = 16.
                Найди сумму.`,
              ask: {
                label: "Значение суммы",
                kind: "number",
                answer: 6,
                placeholder: "Например: 6",
              },
            },
          ],
          final: "4 + 2 = 6.",
        },
      ],
      tasks: [
        {
          id: "po4-t1",
          kind: "number",
          tag: "база",
          prompt: "Вычисли ∛27.",
          answer: 3,
          hint: "3³ = 27.",
          explain: "∛27 = 3.",
        },
        {
          id: "po4-t2",
          kind: "number",
          tag: "база",
          prompt: "Вычисли ∛(−125).",
          answer: -5,
          hint: "(−5)³ = −125.",
          explain: "∛(−125) = −5.",
        },
        {
          id: "po4-t3",
          kind: "choice",
          tag: "база",
          prompt: "Какой корень не существует в действительных числах?",
          options: ["∛(−8)", "√(−4)", "∜16"],
          answer: 1,
          hint: "Корень чётной степени из отрицательного числа.",
          explain: "√(−4) не существует среди действительных чисел.",
        },
        {
          id: "po4-t4",
          kind: "number",
          tag: "ОГЭ",
          prompt: "Вычисли ∜16 + ∛8.",
          answer: 4,
          hint: "∜16 = 2, ∛8 = 2.",
          explain: "2 + 2 = 4.",
        },
      ],
      facts: [
        "∛(a³) = a для любого a.",
        "Корень чётной степени из отрицательного числа не существует.",
        "Корень нечётной степени из отрицательного числа отрицателен.",
      ],
    },
    {
      id: "po5",
      title: "Преобразования и ОГЭ",
      short: "Корни в выражениях",
      minutes: 15,
      goal: "Упрощать выражения с корнями и степенями в задачах ОГЭ.",
      blocks: [
        {
          type: "theory",
          html: `
            <p>Полезные приёмы:</p>
            <p class="mt-8">• выносить множитель из-под корня: <span class="formula">√72 = 6√2</span>;</p>
            <p>• вносить множитель под корень: <span class="formula">2√3 = √12</span>;</p>
            <p>• умножать корни: <span class="formula">√a · √b = √(ab)</span>;</p>
            <p>• сокращать: <span class="formula">√12 / √3 = √4 = 2</span>.</p>
          `,
        },
        {
          type: "example",
          title: "Упростим (√5 + √2)(√5 − √2)",
          steps: [
            `Это разность квадратов: <span class="formula">(√5)² − (√2)²</span>.`,
            {
              html: `Квадрат корня возвращает подкоренное число: <span class="formula">5 − 2</span>.
                Найди значение.`,
              ask: {
                label: "Значение выражения",
                kind: "number",
                answer: 3,
                placeholder: "Например: 3",
              },
            },
          ],
          final: "(√5 + √2)(√5 − √2) = 5 − 2 = 3.",
        },
      ],
      tasks: [
        {
          id: "po5-t1",
          kind: "number",
          tag: "ОГЭ",
          prompt: "Вычисли √12 / √3.",
          answer: 2,
          hint: "Объедини под один корень: √(12/3).",
          explain: "√4 = 2.",
        },
        {
          id: "po5-t2",
          kind: "expression",
          tag: "ОГЭ",
          prompt: "Упрости √72.",
          answer: "6sqrt(2)",
          hint: "72 = 36 · 2.",
          explain: "√72 = 6√2.",
        },
        {
          id: "po5-t3",
          kind: "number",
          tag: "ОГЭ",
          prompt: "Вычисли (√7)² − √9.",
          answer: 4,
          hint: "(√7)² = 7, √9 = 3.",
          explain: "7 − 3 = 4.",
        },
        {
          id: "po5-t4",
          kind: "choice",
          tag: "ОГЭ",
          prompt: "Какое выражение равно √50?",
          options: ["5√2", "2√5", "25√2"],
          answer: 0,
          hint: "50 = 25 · 2.",
          explain: "√50 = √25 · √2 = 5√2.",
        },
        {
          id: "po5-t5",
          kind: "number",
          tag: "ОГЭ",
          prompt: "Вычисли (√3 + 1)(√3 − 1).",
          answer: 2,
          hint: "Разность квадратов: 3 − 1.",
          explain: "3 − 1 = 2.",
        },
      ],
      facts: [
        "Множитель можно выносить из-под корня и вносить обратно.",
        "√a · √b = √(ab).",
        "Разность квадратов работает и с корнями.",
      ],
    },
  ],
};
