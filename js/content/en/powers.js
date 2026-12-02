/**
 * English overlay for the topic "Powers and roots", Grade 9.
 */

export const powersEn = {
  title: "Powers and roots",
  subtitle: "Properties of powers and simplifying roots",
  description:
    "Integer exponents, properties of powers, square and n-th roots without a calculator.",
  grade: "Grade 9",
  modules: {
    po1: {
      title: "Powers with an integer exponent",
      short: "Negative powers and zero",
      goal: "Understand what a negative exponent means and why a⁰ = 1.",
      blocks: [
        {
          html: `
            <p>A positive power is a product:
            <span class="formula">a³ = a · a · a</span>.</p>
            <p class="mt-8">A negative power is the reciprocal:
            <span class="formula">a⁻ⁿ = 1 / aⁿ</span>. For example,
            <span class="formula">2⁻³ = 1 / 2³ = 1/8</span>.</p>
            <p class="mt-8">Any number to the power zero equals 1:
            <span class="formula">a⁰ = 1</span> (for a ≠ 0).</p>
          `,
          q: "What is 2⁻³?",
          options: ["−8", "1/8", "−1/8"],
          explain: "2⁻³ = 1 / 2³ = 1/8.",
        },
        {
          title: "Let's calculate 3⁻² + 5⁰",
          steps: [
            `One at a time: <span class="formula">3⁻² = 1/9</span>, <span class="formula">5⁰ = 1</span>.`,
            {
              html: `Add them: <span class="formula">1/9 + 1</span>. Write the answer as a common fraction.`,
              ask: {
                label: "Value of the expression",
                placeholder: "For example: 10/9",
              },
            },
          ],
          final: "10/9 — you can also write it as 1 1/9.",
        },
      ],
      tasks: {
        "po1-t1": {
          prompt: "Calculate 2⁻³.",
          hint: "2⁻³ = 1/2³.",
          explain: "1/8 = 0.125.",
        },
        "po1-t2": {
          prompt: "Calculate 7⁰.",
          hint: "Any non-zero number to the power zero.",
          explain: "7⁰ = 1.",
        },
        "po1-t3": {
          prompt: "What does a⁻ⁿ mean?",
          options: ["−aⁿ", "1/aⁿ", "aⁿ / n"],
          hint: "A negative power is the reciprocal.",
          explain: "a⁻ⁿ = 1/aⁿ.",
        },
        "po1-t4": {
          prompt: "Calculate 4⁻² · 16.",
          hint: "4⁻² = 1/16.",
          explain: "(1/16) · 16 = 1.",
        },
      },
      facts: [
        "a⁻ⁿ = 1/aⁿ.",
        "a⁰ = 1 for a ≠ 0.",
        "A negative power does not make the number negative.",
      ],
    },
    po2: {
      title: "Properties of powers",
      short: "Multiplying, dividing, power of a power",
      goal: "Use the three main properties of powers with the same base.",
      blocks: [
        {
          html: `
            <p>With the same base:</p>
            <p class="mt-8"><span class="formula">aᵐ · aⁿ = aᵐ⁺ⁿ</span> — the exponents add;</p>
            <p><span class="formula">aᵐ / aⁿ = aᵐ⁻ⁿ</span> — the exponents subtract;</p>
            <p><span class="formula">(aᵐ)ⁿ = aᵐ·ⁿ</span> — the exponents multiply.</p>
            <p class="mt-8">For example: <span class="formula">2³ · 2⁴ = 2⁷ = 128</span>,
            and <span class="formula">(3²)³ = 3⁶ = 729</span>.</p>
          `,
        },
        {
          title: "Let's simplify (x³)² · x⁻¹",
          steps: [
            `First the power of a power: <span class="formula">(x³)² = x⁶</span>.`,
            {
              html: `Now the multiplication: <span class="formula">x⁶ · x⁻¹</span>. Add the exponents.`,
              ask: {
                label: "Write the result as a power",
                placeholder: "For example: x^5",
              },
            },
          ],
          final: "x⁶ · x⁻¹ = x⁵.",
        },
      ],
      tasks: {
        "po2-t1": {
          prompt: "Calculate 2³ · 2⁴.",
          hint: "Add the exponents: 2⁷.",
          explain: "2⁷ = 128.",
        },
        "po2-t2": {
          prompt: "Simplify (x²)³.",
          hint: "The exponents multiply.",
          explain: "(x²)³ = x⁶.",
        },
        "po2-t3": {
          prompt: "Simplify x⁷ / x³.",
          hint: "The exponents subtract.",
          explain: "x⁷ / x³ = x⁴.",
        },
        "po2-t4": {
          prompt: "Which expression equals a⁵ · a⁻²?",
          options: ["a³", "a⁻¹⁰", "a⁷"],
          hint: "5 + (−2) = 3.",
          explain: "a⁵ · a⁻² = a³.",
        },
      },
      facts: [
        "aᵐ · aⁿ = aᵐ⁺ⁿ.",
        "aᵐ / aⁿ = aᵐ⁻ⁿ.",
        "(aᵐ)ⁿ = aᵐ·ⁿ.",
      ],
    },
    po3: {
      title: "Square root",
      short: "The root of a number and of a square",
      goal: "Calculate square roots and don't confuse √(a²) with a.",
      blocks: [
        {
          html: `
            <p><span class="formula">√a</span> is the non-negative number whose square equals a.
            For example, <span class="formula">√49 = 7</span>, because 7² = 49.</p>
            <p class="mt-8">Important: <span class="formula">√(a²) = |a|</span>, not just a.
            For example, <span class="formula">√((−5)²) = √25 = 5 = |−5|</span>.</p>
            <p class="mt-8">Root of a product: <span class="formula">√(ab) = √a · √b</span>
            for non-negative a and b.</p>
          `,
          q: "What is √((−5)²)?",
          options: ["−5", "5", "25"],
          explain: "√(a²) = |a| = 5.",
        },
        {
          title: "Let's simplify √50",
          steps: [
            `Find a perfect square: <span class="formula">50 = 25 · 2</span>.`,
            {
              html: `So <span class="formula">√50 = √25 · √2 = 5√2</span>.
                Write the answer as an expression.`,
              ask: {
                label: "Simplified root",
                placeholder: "For example: 5sqrt(2)",
              },
            },
          ],
          final: "5√2 ≈ 7.07. Check: (5√2)² = 25 · 2 = 50.",
        },
      ],
      tasks: {
        "po3-t1": {
          prompt: "Calculate √81.",
          hint: "Which non-negative number squared gives 81?",
          explain: "9² = 81, so √81 = 9.",
        },
        "po3-t2": {
          prompt: "Calculate √((−7)²).",
          hint: "√(a²) = |a|.",
          explain: "|−7| = 7.",
        },
        "po3-t3": {
          prompt: "Simplify √18.",
          hint: "18 = 9 · 2.",
          explain: "√18 = √9 · √2 = 3√2.",
        },
        "po3-t4": {
          prompt: "Calculate √50 · √2.",
          hint: "√50 · √2 = √100.",
          explain: "√100 = 10.",
        },
      },
      facts: [
        "√a is a non-negative number.",
        "√(a²) = |a|.",
        "√(ab) = √a · √b for a, b ≥ 0.",
      ],
    },
    po4: {
      title: "The n-th root",
      short: "Cube roots and other roots",
      goal: "Understand third and fourth roots and their signs.",
      blocks: [
        {
          html: `
            <p>The n-th root of a is the number whose n-th power equals a.</p>
            <p class="mt-8">Cube root: <span class="formula">∛27 = 3</span>, because
            3³ = 27. A cube root also exists for negative numbers:
            <span class="formula">∛(−8) = −2</span>.</p>
            <p class="mt-8">An even root of a negative number does not exist in the
            real numbers. For example, √(−4) is undefined.</p>
          `,
          q: "What is ∛(−8)?",
          options: ["−2", "2", "does not exist"],
          explain: "(−2)³ = −8, so the cube root is −2.",
        },
        {
          title: "Let's calculate ∛64 + ∜16",
          steps: [
            `Cube root: <span class="formula">∛64 = 4</span>, because 4³ = 64.`,
            {
              html: `Fourth root: <span class="formula">∜16 = 2</span>, because 2⁴ = 16.
                Find the sum.`,
              ask: {
                label: "Value of the sum",
                placeholder: "For example: 6",
              },
            },
          ],
          final: "4 + 2 = 6.",
        },
      ],
      tasks: {
        "po4-t1": {
          prompt: "Calculate ∛27.",
          hint: "3³ = 27.",
          explain: "∛27 = 3.",
        },
        "po4-t2": {
          prompt: "Calculate ∛(−125).",
          hint: "(−5)³ = −125.",
          explain: "∛(−125) = −5.",
        },
        "po4-t3": {
          prompt: "Which root does not exist in the real numbers?",
          options: ["∛(−8)", "√(−4)", "∜16"],
          hint: "An even root of a negative number.",
          explain: "√(−4) does not exist among the real numbers.",
        },
        "po4-t4": {
          prompt: "Calculate ∜16 + ∛8.",
          hint: "∜16 = 2, ∛8 = 2.",
          explain: "2 + 2 = 4.",
        },
      },
      facts: [
        "∛(a³) = a for any a.",
        "An even root of a negative number does not exist.",
        "An odd root of a negative number is negative.",
      ],
    },
    po5: {
      title: "Transformations and the OGE",
      short: "Roots in expressions",
      goal: "Simplify expressions with roots and powers in OGE problems.",
      blocks: [
        {
          html: `
            <p>Useful techniques:</p>
            <p class="mt-8">• take a factor out of the root: <span class="formula">√72 = 6√2</span>;</p>
            <p>• put a factor inside the root: <span class="formula">2√3 = √12</span>;</p>
            <p>• multiply roots: <span class="formula">√a · √b = √(ab)</span>;</p>
            <p>• simplify: <span class="formula">√12 / √3 = √4 = 2</span>.</p>
          `,
        },
        {
          title: "Let's simplify (√5 + √2)(√5 − √2)",
          steps: [
            `This is the difference of squares: <span class="formula">(√5)² − (√2)²</span>.`,
            {
              html: `The square of a root gives back the number under the root: <span class="formula">5 − 2</span>.
                Find the value.`,
              ask: {
                label: "Value of the expression",
                placeholder: "For example: 3",
              },
            },
          ],
          final: "(√5 + √2)(√5 − √2) = 5 − 2 = 3.",
        },
      ],
      tasks: {
        "po5-t1": {
          prompt: "Calculate √12 / √3.",
          hint: "Combine under one root: √(12/3).",
          explain: "√4 = 2.",
        },
        "po5-t2": {
          prompt: "Simplify √72.",
          hint: "72 = 36 · 2.",
          explain: "√72 = 6√2.",
        },
        "po5-t3": {
          prompt: "Calculate (√7)² − √9.",
          hint: "(√7)² = 7, √9 = 3.",
          explain: "7 − 3 = 4.",
        },
        "po5-t4": {
          prompt: "Which expression equals √50?",
          options: ["5√2", "2√5", "25√2"],
          hint: "50 = 25 · 2.",
          explain: "√50 = √25 · √2 = 5√2.",
        },
        "po5-t5": {
          prompt: "Calculate (√3 + 1)(√3 − 1).",
          hint: "Difference of squares: 3 − 1.",
          explain: "3 − 1 = 2.",
        },
      },
      facts: [
        "You can take a factor out of a root and put it back in.",
        "√a · √b = √(ab).",
        "The difference of squares works with roots too.",
      ],
    },
  },
};
