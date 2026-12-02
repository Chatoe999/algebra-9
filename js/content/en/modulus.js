/**
 * Topic "The modulus", Grade 9.
 * English overlay: text only, answers and ids come from the base course.
 */

export const modulusEn = {
  title: "The modulus",
  subtitle: "Equations and inequalities with |x|",
  description:
    "What the modulus is, how to solve equations and inequalities with it, and how to read |x − a| as a distance.",
  grade: "Grade 9",
  modules: {
    mod1: {
      title: "What the modulus is",
      short: "Distance to zero",
      goal:
        "Understand the modulus as a distance and use its properties in calculations.",
      blocks: [
        {
          html: `
            <p>The <b>modulus</b> of a number is its distance from zero on the number line.
            That is why a modulus is never negative.</p>
            <p class="mt-8"><span class="formula">|x| = x</span> for <span class="formula">x ≥ 0</span>,
            and <span class="formula">|x| = −x</span> for <span class="formula">x &lt; 0</span>.</p>
            <p class="mt-8">For example, <span class="formula">|6| = 6</span>,
            <span class="formula">|−6| = 6</span>, <span class="formula">|0| = 0</span>.
            Opposite numbers have equal moduli: <span class="formula">|a| = |−a|</span>.</p>
          `,
          check: {
            q: "What is |−15|?",
            options: ["−15", "15", "0"],
            explain: "The distance from −15 to zero is 15.",
          },
        },
        {
          title: "Compute an expression with moduli",
          steps: [
            `Find the value of <span class="formula">|−3| + |8|</span>.`,
            {
              html: "First compute <span class=\"formula\">|−3|</span>.",
              ask: {
                label: "First modulus",
                placeholder: "For example: 3",
              },
            },
            {
              html: "Now add <span class=\"formula\">|8|</span>. What is the whole expression?",
              ask: {
                label: "Value of the expression",
                placeholder: "For example: 11",
              },
            },
          ],
          final: "|−3| + |8| = 3 + 8 = 11.",
        },
      ],
      tasks: {
        "mod1-t1": {
          prompt: "Compute <span class=\"formula\">|−21|</span>.",
          hint: "The modulus removes the minus sign.",
          explain: "|−21| = 21.",
        },
        "mod1-t2": {
          prompt: "Compute <span class=\"formula\">|7| + |−4|</span>.",
          hint: "Find each modulus first.",
          explain: "|7| = 7, |−4| = 4, the sum is 11.",
        },
        "mod1-t3": {
          prompt: "Which of the numbers can be a value of a modulus?",
          options: ["−5", "0", "−0.1"],
          hint: "A modulus is a distance, so it is non-negative.",
          explain: "A modulus is always non-negative, so only 0 fits.",
        },
        "mod1-t4": {
          prompt: "Compute <span class=\"formula\">|−9| − |3|</span>.",
          hint: "|−9| = 9, |3| = 3.",
          explain: "9 − 3 = 6.",
        },
      },
      facts: [
        "|x| is the distance from x to zero.",
        "|x| ≥ 0 for every x.",
        "|a| = |−a|.",
      ],
    },
    mod2: {
      title: "Equations |x| = a",
      short: "Two roots, one, or none",
      goal:
        "Solve equations of the form |x| = a and understand when there are no roots.",
      blocks: [
        {
          html: `
            <p>The equation <span class="formula">|x| = a</span> has a different number of roots
            depending on <i>a</i>:</p>
            <p>• for <span class="formula">a &gt; 0</span> — two roots:
            <span class="formula">x = a</span> and <span class="formula">x = −a</span>;</p>
            <p>• for <span class="formula">a = 0</span> — one root:
            <span class="formula">x = 0</span>;</p>
            <p>• for <span class="formula">a &lt; 0</span> — no roots, because a modulus is non-negative.</p>
            <p class="mt-8">For example, <span class="formula">|x| = 4</span> gives
            <span class="formula">x = 4</span> or <span class="formula">x = −4</span>.</p>
          `,
          check: {
            q: "How many roots does the equation |x| = −3 have?",
            options: ["two", "one", "none"],
            explain: "A modulus cannot be negative, so there are no roots.",
          },
        },
        {
          title: "Solve |x| = 7",
          steps: [
            `The modulus of a number equals 7 when the number is 7 or −7.`,
            {
              html: "Name the positive root.",
              ask: {
                label: "Positive root",
                placeholder: "For example: 7",
              },
            },
            {
              html: "Name the negative root.",
              ask: {
                label: "Negative root",
                placeholder: "For example: -7",
              },
            },
          ],
          final: "The roots are 7 and −7. Check: |7| = 7 and |−7| = 7.",
        },
      ],
      tasks: {
        "mod2-t1": {
          prompt: "Solve the equation <span class=\"formula\">|x| = 6</span>.",
          hint: "The numbers 6 and −6 have modulus 6.",
          explain: "x = 6 or x = −6.",
        },
        "mod2-t2": {
          prompt: "How many roots does the equation <span class=\"formula\">|x| = 0</span> have?",
          hint: "Only zero has modulus zero.",
          explain: "The only root is x = 0.",
        },
        "mod2-t3": {
          prompt: "How many roots does the equation <span class=\"formula\">|x| = −2</span> have?",
          options: ["two", "one", "none"],
          hint: "A modulus is never negative.",
          explain: "The right side is negative, so there are no roots.",
        },
        "mod2-t4": {
          prompt: "Solve the equation <span class=\"formula\">|x| = 2.5</span>.",
          hint: "The roots differ only in sign.",
          explain: "x = 2.5 or x = −2.5.",
        },
      },
      facts: [
        "|x| = a with a > 0 gives two roots: a and −a.",
        "|x| = 0 gives one root, x = 0.",
        "|x| = a with a < 0 has no roots.",
      ],
    },
    mod3: {
      title: "A shifted modulus",
      short: "Equations |x − a| = b",
      goal:
        "Solve equations of the form |x − a| = b and understand them as distances between points.",
      blocks: [
        {
          html: `
            <p>The expression <span class="formula">|x − a|</span> is the distance between the points
            <i>x</i> and <i>a</i> on the number line.</p>
            <p class="mt-8">The equation <span class="formula">|x − a| = b</span> with
            <span class="formula">b &gt; 0</span> means: “the point <i>x</i> is at distance
            <i>b</i> from the point <i>a</i>”. Hence two roots:
            <span class="formula">x = a + b</span> and <span class="formula">x = a − b</span>.</p>
            <p class="mt-8">For example, <span class="formula">|x − 3| = 5</span> gives
            <span class="formula">x = 8</span> and <span class="formula">x = −2</span>.</p>
          `,
          check: {
            q: "What does |x − 4| mean?",
            options: [
              "the distance from x to 4",
              "the distance from x to −4",
              "the modulus of the number 4",
            ],
            explain: "|x − a| is the distance between x and a, here a = 4.",
          },
        },
        {
          title: "Solve |x − 2| = 6",
          steps: [
            `The point <i>x</i> is 6 away from 2. So it equals
            <span class="formula">2 + 6</span> or <span class="formula">2 − 6</span>.`,
            {
              html: "Find the larger root.",
              ask: {
                label: "Larger root",
                placeholder: "For example: 8",
              },
            },
            {
              html: "Find the smaller root.",
              ask: {
                label: "Smaller root",
                placeholder: "For example: -4",
              },
            },
          ],
          final: "The roots are 8 and −4. Check: |8 − 2| = 6 and |−4 − 2| = 6.",
        },
      ],
      tasks: {
        "mod3-t1": {
          prompt: "Solve the equation <span class=\"formula\">|x − 1| = 4</span>.",
          hint: "Step 4 away from 1 in both directions.",
          explain: "x = 1 + 4 = 5 or x = 1 − 4 = −3.",
        },
        "mod3-t2": {
          prompt: "Solve the equation <span class=\"formula\">|x + 3| = 2</span>.",
          hint: "Write it as |x − (−3)| = 2.",
          explain: "x = −3 + 2 = −1 or x = −3 − 2 = −5.",
        },
        "mod3-t3": {
          prompt: "Solve the equation <span class=\"formula\">|x − 5| = 0</span>.",
          hint: "The distance is zero only when the points coincide.",
          explain: "x − 5 = 0, so x = 5.",
        },
        "mod3-t4": {
          prompt: "Solve the equation <span class=\"formula\">|x + 1| = 3</span>.",
          hint: "The point x is 3 away from −1.",
          explain: "x = −1 + 3 = 2 or x = −1 − 3 = −4.",
        },
      },
      facts: [
        "|x − a| is the distance between x and a.",
        "|x − a| = b with b > 0 gives x = a ± b.",
        "|x − a| = 0 gives the single root x = a.",
      ],
    },
    mod4: {
      title: "Inequalities with a modulus",
      short: "Inside an interval or outside it",
      goal:
        "Solve the inequalities |x| < a and |x| > a and write the answer as intervals.",
      blocks: [
        {
          html: `
            <p>The inequality <span class="formula">|x| &lt; a</span> with <span class="formula">a &gt; 0</span>
            means: the distance to zero is less than <i>a</i>. This is the interval
            <span class="formula">(−a; a)</span>.</p>
            <p class="mt-8">The inequality <span class="formula">|x| &gt; a</span> means: the distance
            is greater than <i>a</i>. These are two rays: <span class="formula">x &lt; −a</span> or
            <span class="formula">x &gt; a</span>.</p>
            <p class="mt-8">The non-strict signs <span class="formula">≤</span> and
            <span class="formula">≥</span> include the boundary points — the brackets become square.</p>
            <p class="mt-8">For example, <span class="formula">|x| &lt; 3</span> gives
            <span class="formula">(−3; 3)</span>, and <span class="formula">|x| ≥ 3</span> gives
            <span class="formula">x ≤ −3</span> or <span class="formula">x ≥ 3</span>.</p>
          `,
          check: {
            q: "Which interval corresponds to the inequality |x| < 5?",
            options: ["(−5; 5)", "(−∞; −5) ∪ (5; +∞)", "[−5; 5]"],
            explain: "The distance to zero is less than 5 — these are the numbers between −5 and 5.",
          },
        },
        {
          title: "Solve |x| ≤ 4",
          steps: [
            `The distance to zero is at most 4. So <i>x</i> lies between −4 and 4,
            including the boundaries.`,
            {
              html: "Write the answer as an interval.",
              ask: {
                label: "Answer",
                placeholder: "For example: [-4; 4]",
              },
            },
          ],
          final: "x ∈ [−4; 4]. The brackets are square because the sign is non-strict.",
        },
      ],
      tasks: {
        "mod4-t1": {
          prompt: "Solve the inequality <span class=\"formula\">|x| &lt; 6</span>.",
          hint: "Numbers whose distance from zero is less than 6.",
          explain: "x ∈ (−6; 6).",
        },
        "mod4-t2": {
          prompt: "Solve the inequality <span class=\"formula\">|x| &gt; 2</span>.",
          hint: "A distance greater than 2 gives two outer rays.",
          explain: "x < −2 or x > 2, that is x ∈ (−∞; −2) ∪ (2; +∞).",
        },
        "mod4-t3": {
          prompt: "Solve the inequality <span class=\"formula\">|x| ≤ 3</span>.",
          hint: "The sign is non-strict, so the boundaries are included.",
          explain: "x ∈ [−3; 3].",
        },
        "mod4-t4": {
          prompt: "Solve the inequality <span class=\"formula\">|x| ≥ 7</span>.",
          hint: "Outer rays with the boundaries included.",
          explain: "x ≤ −7 or x ≥ 7, that is x ∈ (−∞; −7] ∪ [7; +∞).",
        },
      },
      facts: [
        "|x| < a gives the interval (−a; a).",
        "|x| > a gives two rays: x < −a or x > a.",
        "A non-strict sign includes the boundaries.",
      ],
    },
    mod5: {
      title: "The modulus in OGE tasks",
      short: "Distances, expressions and graphs",
      goal:
        "Use the modulus in expressions and distance problems and solve OGE tasks confidently.",
      blocks: [
        {
          html: `
            <p>The modulus often appears in distance problems and in simplifying expressions.
            It helps to remember:</p>
            <p class="mt-8">• <span class="formula">|a · b| = |a| · |b|</span>;</p>
            <p>• <span class="formula">|a + b| ≤ |a| + |b|</span>;</p>
            <p>• <span class="formula">|x − a|</span> is the distance between <i>x</i> and <i>a</i>.</p>
            <p class="mt-8">If a problem says “the distance from <i>x</i> to 5 is 3”,
            that is the equation <span class="formula">|x − 5| = 3</span>.</p>
          `,
          check: {
            q: "Which equation means “the distance from x to 2 is 7”?",
            options: ["|x − 2| = 7", "|x + 2| = 7", "x − 2 = 7"],
            explain: "The distance between x and 2 is |x − 2|.",
          },
        },
        {
          title: "Distance to a point",
          steps: [
            `The point <i>x</i> is at distance 4 from the point 3. Write the equation:
            <span class="formula">|x − 3| = 4</span>.`,
            {
              html: "Find the larger root.",
              ask: {
                label: "Larger root",
                placeholder: "For example: 7",
              },
            },
            {
              html: "Find the smaller root.",
              ask: {
                label: "Smaller root",
                placeholder: "For example: -1",
              },
            },
          ],
          final: "x = 7 or x = −1. Both points are 4 away from 3.",
        },
      ],
      tasks: {
        "mod5-t1": {
          prompt: "Compute <span class=\"formula\">|−5| · |4|</span>.",
          hint: "Find the moduli first, then multiply.",
          explain: "|−5| · |4| = 5 · 4 = 20.",
        },
        "mod5-t2": {
          prompt:
            "The point <i>x</i> is at distance 2 from the point 6. Find both possible values of x.",
          hint: "Write the equation |x − 6| = 2.",
          explain: "x = 6 + 2 = 8 or x = 6 − 2 = 4.",
        },
        "mod5-t3": {
          prompt: "Which equality is true for all a and b?",
          options: ["|a + b| = |a| + |b|", "|a · b| = |a| · |b|", "|a − b| = |a| − |b|"],
          hint: "The modulus of a product equals the product of the moduli.",
          explain: "|a · b| = |a| · |b| is always true; this is not true for a sum.",
        },
        "mod5-t4": {
          prompt:
            "Find the smallest value of the expression <span class=\"formula\">|x − 4| + 2</span>.",
          hint: "A modulus is not less than zero.",
          explain: "|x − 4| ≥ 0, so the smallest value is 0 + 2 = 2 at x = 4.",
        },
      },
      facts: [
        "|a · b| = |a| · |b|.",
        "|a + b| ≤ |a| + |b|.",
        "“The distance from x to a” is |x − a|.",
      ],
    },
  },
};
