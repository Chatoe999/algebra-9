/**
 * Topic "Quadratic equations", Grade 9.
 * English overlay: text only, answers and ids come from the base course.
 */

export const equationsEn = {
  title: "Quadratic equations",
  subtitle: "The discriminant, Vieta's theorem and equations that reduce to quadratics",
  description:
    "How to solve quadratic equations: incomplete ones, with the discriminant, with Vieta's theorem, and fractional equations.",
  grade: "Grade 9",
  modules: {
    eq1: {
      title: "What a quadratic equation is",
      short: "Standard form and coefficients",
      goal:
        "Recognise a quadratic equation, bring it to standard form and name the coefficients a, b and c.",
      blocks: [
        {
          html: `
            <p>A <b>quadratic equation</b> is an equation of the form
            <span class="formula">ax² + bx + c = 0</span>, where <span class="formula">a ≠ 0</span>.
            The numbers <i>a</i>, <i>b</i> and <i>c</i> are its coefficients.</p>
            <p class="mt-8">For example, in <span class="formula">2x² − 5x + 3 = 0</span>:
            <span class="formula">a = 2</span>, <span class="formula">b = −5</span>,
            <span class="formula">c = 3</span>.</p>
            <p class="mt-8">The coefficients <i>b</i> or <i>c</i> may be zero — then the equation
            is called <b>incomplete</b>. But <i>a</i> is never zero: otherwise the equation would become linear.</p>
          `,
          check: {
            q: "Which of these equations is quadratic?",
            options: ["2x + 3 = 0", "x² − 5x + 6 = 0", "1/x = 4"],
            explain:
              "Only x² − 5x + 6 = 0 has the form ax² + bx + c = 0 with a ≠ 0.",
          },
        },
        {
          title: "Name the coefficients of 3x² − 7x + 2 = 0",
          steps: [
            `Compare it with the standard form <span class="formula">ax² + bx + c = 0</span>.
            The coefficient of <span class="formula">x²</span> is <i>a</i>.`,
            {
              html: "What is the coefficient <i>a</i>?",
              ask: {
                label: "Coefficient a",
                placeholder: "For example: 3",
              },
            },
            {
              html: "What is the coefficient <i>b</i>? Do not lose the minus sign.",
              ask: {
                label: "Coefficient b",
                placeholder: "For example: -7",
              },
            },
            {
              html: "What is the constant term <i>c</i>?",
              ask: {
                label: "Coefficient c",
                placeholder: "For example: 2",
              },
            },
          ],
          final: "a = 3, b = −7, c = 2. The minus sign is part of the coefficient.",
        },
      ],
      tasks: {
        "eq1-t1": {
          prompt: "What is the coefficient <i>a</i> in the equation <span class=\"formula\">4x² − x + 7 = 0</span>?",
          hint: "The coefficient a stands next to x².",
          explain: "The number before x² is 4, so a = 4.",
        },
        "eq1-t2": {
          prompt: "What is the coefficient <i>b</i> in the equation <span class=\"formula\">x² − 6x = 0</span>?",
          hint: "b is the coefficient of x, together with its sign.",
          explain: "The number before x is −6, so b = −6.",
        },
        "eq1-t3": {
          prompt: "Which of the equations is not quadratic?",
          options: ["x² − 3x = 0", "2x − 5 = 0", "3x² = 12"],
          hint: "A quadratic equation contains x².",
          explain: "The equation 2x − 5 = 0 has no x² — it is linear.",
        },
        "eq1-t4": {
          prompt:
            "For which value of <i>a</i> is the equation <span class=\"formula\">(a − 2)x² + 3x − 1 = 0</span> not quadratic?",
          hint: "A quadratic equation needs a non-zero coefficient of x².",
          explain:
            "The coefficient of x² is a − 2. It becomes zero at a = 2 — then the equation becomes linear.",
        },
      },
      facts: [
        "Quadratic equation: ax² + bx + c = 0, a ≠ 0.",
        "b and c may be zero, a never is.",
        "The minus sign is part of the coefficient.",
      ],
    },
    eq2: {
      title: "Incomplete quadratic equations",
      short: "When b or c is zero",
      goal:
        "Solve the equations ax² = 0, ax² + bx = 0 and ax² + c = 0 by factoring.",
      blocks: [
        {
          html: `
            <p>If <span class="formula">b = 0</span>, we get <span class="formula">ax² + c = 0</span>.
            Then <span class="formula">x² = −c/a</span>. If the right side is negative,
            there are no real roots.</p>
            <p class="mt-8">If <span class="formula">c = 0</span>, we get
            <span class="formula">ax² + bx = 0</span>. Factor out <i>x</i>:
            <span class="formula">x(ax + b) = 0</span>. Hence <span class="formula">x = 0</span>
            or <span class="formula">x = −b/a</span>.</p>
            <p class="mt-8">If <span class="formula">b = c = 0</span>, then
            <span class="formula">ax² = 0</span> and the only root is <span class="formula">x = 0</span>.</p>
          `,
          check: {
            q: "How many real roots does the equation x² + 4 = 0 have?",
            options: ["one", "two", "no roots"],
            explain: "x² = −4, and a square cannot be negative — there are no roots.",
          },
        },
        {
          title: "Solve 2x² − 8x = 0",
          steps: [
            `Factor out <i>x</i>:
            <span class="formula">x(2x − 8) = 0</span>.`,
            {
              html: "A product is zero when at least one factor is zero. Find the smaller root.",
              ask: {
                label: "Smaller root",
                placeholder: "For example: 0",
              },
            },
            {
              html: "The second factor gives <span class=\"formula\">2x − 8 = 0</span>. Find the second root.",
              ask: {
                label: "Larger root",
                placeholder: "For example: 4",
              },
            },
          ],
          final: "The roots are 0 and 4. Check: 2 · 0² − 8 · 0 = 0 and 2 · 4² − 8 · 4 = 0.",
        },
      ],
      tasks: {
        "eq2-t1": {
          prompt: "Solve the equation <span class=\"formula\">x² − 5x = 0</span>. Write both roots.",
          hint: "Factor out x: x(x − 5) = 0.",
          explain: "x = 0 or x − 5 = 0, so the roots are 0 and 5.",
        },
        "eq2-t2": {
          prompt: "Solve the equation <span class=\"formula\">2x² + 6x = 0</span>.",
          hint: "Factor out 2x: 2x(x + 3) = 0.",
          explain: "2x = 0 or x + 3 = 0, so the roots are 0 and −3.",
        },
        "eq2-t3": {
          prompt: "How many real roots does the equation <span class=\"formula\">x² + 9 = 0</span> have?",
          hint: "x² = −9.",
          explain: "A square cannot be negative, so there are no roots.",
        },
        "eq2-t4": {
          prompt: "Solve the equation <span class=\"formula\">4x² − 16 = 0</span>.",
          hint: "Divide by 4: x² = 4.",
          explain: "x² = 4, so x = −2 or x = 2.",
        },
      },
      facts: [
        "ax² + bx = 0 → x(ax + b) = 0.",
        "ax² + c = 0 → x² = −c/a.",
        "If x² equals a negative number, there are no roots.",
      ],
    },
    eq3: {
      title: "The discriminant",
      short: "How many roots and how to find them",
      goal:
        "Compute the discriminant, determine the number of roots and apply the root formula.",
      blocks: [
        {
          html: `
            <p>The <b>discriminant</b> of the quadratic equation
            <span class="formula">ax² + bx + c = 0</span> is computed by the formula
            <span class="formula">D = b² − 4ac</span>.</p>
            <p class="mt-8">The sign of <i>D</i> tells you the number of roots:</p>
            <p>• <span class="formula">D &gt; 0</span> — two distinct roots;</p>
            <p>• <span class="formula">D = 0</span> — one root;</p>
            <p>• <span class="formula">D &lt; 0</span> — no real roots.</p>
            <p class="mt-8">The roots are found by the formula
            <span class="formula">x = (−b ± √D) / (2a)</span>.</p>
          `,
          check: {
            q: "How many roots does the equation have if D < 0?",
            options: ["two", "one", "no roots"],
            explain: "With a negative discriminant there are no real roots.",
          },
        },
        {
          title: "Solve x² − 5x + 6 = 0",
          steps: [
            `Write down the coefficients: <span class="formula">a = 1</span>,
            <span class="formula">b = −5</span>, <span class="formula">c = 6</span>.`,
            {
              html: "Compute the discriminant <span class=\"formula\">D = b² − 4ac</span>.",
              ask: {
                label: "Discriminant",
                placeholder: "For example: 1",
              },
            },
            {
              html: "Find the smaller root by the formula <span class=\"formula\">x = (−b ± √D) / (2a)</span>.",
              ask: {
                label: "Smaller root",
                placeholder: "For example: 2",
              },
            },
            {
              html: "Find the second root.",
              ask: {
                label: "Larger root",
                placeholder: "For example: 3",
              },
            },
          ],
          final: "D = 25 − 24 = 1, the roots are (5 ± 1)/2, that is 2 and 3.",
        },
      ],
      tasks: {
        "eq3-t1": {
          prompt: "Compute the discriminant of the equation <span class=\"formula\">x² − 4x + 3 = 0</span>.",
          hint: "D = b² − 4ac = (−4)² − 4 · 1 · 3.",
          explain: "D = 16 − 12 = 4.",
        },
        "eq3-t2": {
          prompt: "How many roots does the equation <span class=\"formula\">x² + 2x + 5 = 0</span> have?",
          hint: "Compute D = 2² − 4 · 1 · 5.",
          explain: "D = 4 − 20 = −16 < 0, so there are no roots.",
        },
        "eq3-t3": {
          prompt: "Solve the equation <span class=\"formula\">x² − 7x + 12 = 0</span>.",
          hint: "D = 49 − 48 = 1.",
          explain: "The roots are (7 ± 1)/2, that is 3 and 4.",
        },
        "eq3-t4": {
          prompt: "Solve the equation <span class=\"formula\">2x² − 7x + 3 = 0</span>.",
          hint: "D = (−7)² − 4 · 2 · 3 = 25.",
          explain: "The roots are (7 ± 5)/4, that is 3 and 0.5.",
        },
      },
      facts: [
        "D = b² − 4ac.",
        "D > 0 — two roots, D = 0 — one, D < 0 — none.",
        "x = (−b ± √D) / (2a).",
      ],
    },
    eq4: {
      title: "Vieta's theorem",
      short: "Sum and product of the roots",
      goal:
        "Find the sum and product of the roots without solving the equation, and guess the roots.",
      blocks: [
        {
          html: `
            <p>If <span class="formula">x₁</span> and <span class="formula">x₂</span> are the roots of
            <span class="formula">ax² + bx + c = 0</span>, then</p>
            <p class="mt-8"><span class="formula">x₁ + x₂ = −b/a</span>,
            <span class="formula">x₁ · x₂ = c/a</span>.</p>
            <p class="mt-8">For the reduced equation <span class="formula">x² + px + q = 0</span>
            the sum of the roots is <span class="formula">−p</span>, and the product is <span class="formula">q</span>.</p>
            <p class="mt-8">For example, the equation <span class="formula">x² − 8x + 15 = 0</span>
            has roots 3 and 5: the sum is 8, the product is 15.</p>
          `,
          check: {
            q: "What is the sum of the roots of x² − 9x + 20 = 0?",
            options: ["9", "−9", "20"],
            explain: "The sum of the roots is −b/a = 9.",
          },
        },
        {
          title: "Guess the roots of x² − 8x + 15 = 0",
          steps: [
            `The sum of the roots is <span class="formula">8</span>, the product is
            <span class="formula">15</span>. We look for two numbers.`,
            {
              html: "Name the smaller one.",
              ask: {
                label: "Smaller root",
                placeholder: "For example: 3",
              },
            },
            {
              html: "Name the larger root.",
              ask: {
                label: "Larger root",
                placeholder: "For example: 5",
              },
            },
          ],
          final: "3 and 5: the sum is 8, the product is 15. Vieta's theorem works.",
        },
      ],
      tasks: {
        "eq4-t1": {
          prompt: "Find the sum of the roots of the equation <span class=\"formula\">x² − 11x + 30 = 0</span>.",
          hint: "For a reduced equation the sum of the roots is −p.",
          explain: "x₁ + x₂ = 11.",
        },
        "eq4-t2": {
          prompt: "Find the product of the roots of the equation <span class=\"formula\">x² + 6x + 8 = 0</span>.",
          hint: "For a reduced equation the product of the roots is q.",
          explain: "x₁ · x₂ = 8.",
        },
        "eq4-t3": {
          prompt: "Find the roots of the equation <span class=\"formula\">x² − 10x + 21 = 0</span>.",
          hint: "Look for two numbers with sum 10 and product 21.",
          explain: "They are 3 and 7: 3 + 7 = 10, 3 · 7 = 21.",
        },
        "eq4-t4": {
          prompt: "Which equation has the roots 2 and 5?",
          options: [
            "x² − 7x + 10 = 0",
            "x² + 7x + 10 = 0",
            "x² − 10x + 7 = 0",
          ],
          hint: "The sum of the roots is 7, the product is 10.",
          explain: "x² − (2 + 5)x + 2 · 5 = 0, that is x² − 7x + 10 = 0.",
        },
      },
      facts: [
        "x₁ + x₂ = −b/a.",
        "x₁ · x₂ = c/a.",
        "For x² + px + q = 0 the sum is −p and the product is q.",
      ],
    },
    eq5: {
      title: "Fractional equations",
      short: "Domain restrictions and equations that reduce to quadratics",
      goal:
        "Solve equations with fractions, check the allowed values and reduce them to quadratic equations.",
      blocks: [
        {
          html: `
            <p>In an equation with fractions, first write down the <b>domain</b> — the values
            for which the denominators are not zero.</p>
            <p class="mt-8">The proportion <span class="formula">a/b = c/d</span> is solved by cross-multiplication:
            <span class="formula">ad = bc</span> when <span class="formula">b ≠ 0</span> and
            <span class="formula">d ≠ 0</span>.</p>
            <p class="mt-8">For example, <span class="formula">x + 6/x = 5</span> when <span class="formula">x ≠ 0</span>.
            Multiply by <i>x</i>: <span class="formula">x² + 6 = 5x</span>, that is
            <span class="formula">x² − 5x + 6 = 0</span>. Both roots 2 and 3 fit.</p>
          `,
          check: {
            q: "Which value of x is not allowed in the equation 5/(x − 2) = 3?",
            options: ["0", "2", "5"],
            explain: "The denominator x − 2 becomes zero at x = 2.",
          },
        },
        {
          title: "Solve x + 6/x = 5",
          steps: [
            `Domain: <span class="formula">x ≠ 0</span>. Multiply both sides by <i>x</i>:
            <span class="formula">x² + 6 = 5x</span>.`,
            {
              html: "Move everything to the left and write the equation in standard form. What is the coefficient of x?",
              ask: {
                label: "Coefficient of x",
                placeholder: "For example: -5",
              },
            },
            {
              html: "Find the roots of <span class=\"formula\">x² − 5x + 6 = 0</span>.",
              ask: {
                label: "Both roots",
                placeholder: "For example: 2 and 3",
              },
            },
          ],
          final: "The roots are 2 and 3, neither is zero — both fit.",
        },
      ],
      tasks: {
        "eq5-t1": {
          prompt: "Solve the equation <span class=\"formula\">8/(x − 3) = 4</span>.",
          hint: "Multiply both sides by x − 3, keeping in mind that x ≠ 3.",
          explain: "8 = 4(x − 3), 8 = 4x − 12, x = 5.",
        },
        "eq5-t2": {
          prompt: "Solve the equation <span class=\"formula\">x + 6/x = 5</span>.",
          hint: "Multiply by x and solve x² − 5x + 6 = 0.",
          explain: "x² − 5x + 6 = 0, the roots are 2 and 3; neither is zero.",
        },
        "eq5-t3": {
          prompt: "Which value is not allowed in the equation <span class=\"formula\">7/(x + 4) = x</span>?",
          options: ["−4", "0", "4"],
          hint: "The denominator must not be zero.",
          explain: "x + 4 ≠ 0, so x ≠ −4.",
        },
        "eq5-t4": {
          prompt: "Solve the equation <span class=\"formula\">(x² − 4)/(x − 2) = 0</span>.",
          hint: "A fraction is zero when the numerator is zero and the denominator is not.",
          explain: "x² − 4 = 0 gives x = ±2, but x ≠ 2, so x = −2.",
        },
      },
      facts: [
        "First write the domain: the denominator is not zero.",
        "The proportion a/b = c/d is solved as ad = bc.",
        "After solving, check the roots against the domain.",
      ],
    },
  },
};
