export const inequalitiesEn = {
  title: "Quadratic inequalities",
  subtitle: "The parabola, signs and the interval method",
  description:
    "How to read the sign of a quadratic function from its graph and write the answer as intervals.",
  grade: "Grade 9",
  modules: {
    in1: {
      title: "The sign of a parabola",
      short: "Where the graph is above and below the axis",
      goal:
        "Understand that solving an inequality means finding the parts of the x-axis where the parabola is above or below the axis.",
      facts: [
        "The roots split the axis into intervals of constant sign.",
        "When a > 0, the parabola is below the axis between the roots.",
        "A strict sign means round brackets, a non-strict sign means square brackets.",
      ],
      blocks: [
        {
          html: `
            <p>Solving the inequality <span class="formula">x² − 5x + 6 &lt; 0</span> means finding all <i>x</i>
            for which the value of the function is negative, that is, the graph is below the <i>x</i>-axis.</p>
            <p class="mt-8">Let's factor it: <span class="formula">x² − 5x + 6 = (x − 2)(x − 3)</span>.
            The roots are 2 and 3. The branches of the parabola point up, so between the roots the graph runs
            <b>below</b> the axis, and outside them it runs above.</p>
            <p class="mt-8">Answer: <span class="formula">x ∈ (2; 3)</span>.</p>
          `,
          q: "Where is the parabola y = x² − 5x + 6 below the x-axis?",
          options: ["x < 2", "2 < x < 3", "x > 3"],
          explain: "The branches point up and the roots are 2 and 3, so the graph is below the axis between the roots.",
        },
        {
          caption: "The parabola y = x² − 5x + 6. It is below the x-axis between the roots 2 and 3.",
        },
        {
          title: "Let's solve x² − x − 6 < 0",
          steps: [
            {
              html: `We find the roots of the equation <span class="formula">x² − x − 6 = 0</span>.
                They are −2 and 3. Enter the smaller root.`,
              ask: {
                label: "What is the smaller root?",
                placeholder: "For example: -2",
              },
            },
            {
              html: `The branches of the parabola point up, and the sign is "less than", so we take the part
                <b>between</b> the roots. Write the interval.`,
              ask: {
                label: "Write the answer as an interval",
                placeholder: "For example: (-2; 3)",
              },
            },
            `Answer: <span class="formula">x ∈ (−2; 3)</span>. Inside the interval the function is negative.`,
          ],
          final:
            "The pattern: when a > 0 and the sign is “<”, the answer is between the roots; with “>” it is outside them.",
        },
      ],
      tasks: {
        "in1-t1": {
          prompt: `Find the smaller root of the equation <span class="formula">x² − 5x + 6 = 0</span>.`,
          hint: "Factor it: (x − 2)(x − 3) = 0.",
          explain: "A product is zero when x = 2 or x = 3. The smaller root is 2.",
        },
        "in1-t2": {
          prompt: `Solve the inequality <span class="formula">x² − 5x + 6 &lt; 0</span>.`,
          hint: "The roots are 2 and 3, the branches point up, and the sign is “less than”, so take between the roots.",
          explain: "The parabola is below the axis between the roots, so x ∈ (2; 3).",
        },
        "in1-t3": {
          prompt: "Where is the graph of the function y = x² − 5x + 6 below the x-axis?",
          options: ["x < 2", "2 < x < 3", "x > 3", "everywhere"],
          hint: "Look at the graph: between the roots the parabola is under the axis.",
          explain: "The branches point up and the roots are 2 and 3, so it is below the axis on the interval (2; 3).",
        },
        "in1-t4": {
          prompt: `What is the product of the roots of the equation <span class="formula">x² − 5x + 6 = 0</span>?`,
          hint: "By Vieta's theorem, the product of the roots equals the constant term.",
          explain: "The roots are 2 and 3, and their product is 6. That is also the constant term c = 6.",
        },
        "in1-t5": {
          prompt: `Solve the inequality <span class="formula">x² − 5x + 6 ≤ 0</span>.`,
          hint: "The sign is non-strict, so the roots are included — use square brackets.",
          explain: "The roots 2 and 3 are included in the answer, so x ∈ [2; 3].",
        },
      },
    },
    in2: {
      title: "The interval method",
      short: "Placing signs on the number line",
      goal:
        "Learn to solve inequalities by factoring and alternating signs.",
      facts: [
        "The zeros of the factors are marked on the number line.",
        "With simple roots the signs alternate.",
        "A union of intervals is written with ∪.",
      ],
      blocks: [
        {
          html: `
            <p>If the expression is already factored, for example
            <span class="formula">(x − 1)(x − 4) &gt; 0</span>, it is convenient to work on the number line.</p>
            <p class="mt-8">We mark the zeros of the factors: 1 and 4. They split the line into three intervals.
            We take a test point in each one and check the sign of the product. With simple roots the signs
            <b>alternate</b>: +, −, +.</p>
            <p class="mt-8">We need the “+” sign, so the answer is:
            <span class="formula">(−∞; 1) ∪ (4; +∞)</span>.</p>
          `,
        },
        {
          title: "Let's solve (x + 3)(x − 2) ≥ 0",
          steps: [
            `The zeros of the factors: <span class="formula">x = −3</span> and <span class="formula">x = 2</span>.`,
            {
              html: `The leading coefficient of the product is positive, so the far right interval
                has the “+” sign. The signs alternate: +, −, +.`,
            },
            {
              html: `We need the sign “≥ 0”, that is “+” and the zeros themselves. Write the union of the intervals.`,
              ask: {
                label: "Write the answer",
                placeholder: "For example: x <= -3 or x >= 2",
              },
            },
          ],
          final: "A non-strict sign includes the zeros: the brackets at −3 and 2 are square.",
        },
      ],
      tasks: {
        "in2-t1": {
          prompt: `Solve the inequality <span class="formula">(x − 1)(x − 4) &gt; 0</span>.`,
          hint: "Mark 1 and 4, place the signs +, −, + and choose the pluses.",
          explain: "The product is positive outside the roots: x < 1 or x > 4.",
        },
        "in2-t2": {
          prompt: "What are the signs of the expression (x − 1)(x − 4) on the intervals from left to right?",
          options: ["+, −, +", "−, +, −", "+, +, −", "−, −, +"],
          hint: "Take test points: 0, 2, 5.",
          explain: "At x = 0 the product is positive, at x = 2 it is negative, and at x = 5 it is positive again.",
        },
        "in2-t3": {
          prompt: `Solve the inequality <span class="formula">(x − 1)(x − 4) &lt; 0</span>.`,
          hint: "We need a minus, so the middle interval.",
          explain: "The product is negative between the roots: x ∈ (1; 4).",
        },
        "in2-t4": {
          prompt: `Solve the inequality <span class="formula">(x + 2)(x − 5) ≤ 0</span>.`,
          hint: "The roots are −2 and 5, the sign is “≤”, so between the roots, including the ends.",
          explain: "The product is non-positive between the roots: x ∈ [−2; 5].",
        },
        "in2-t5": {
          prompt:
            "How many integer solutions does the inequality (x − 1)(x − 4) < 0 have?",
          hint: "These are the integers strictly between 1 and 4.",
          explain: "Only x = 2 and x = 3 fit — two integer solutions.",
        },
      },
    },
    in3: {
      title: "Strict and non-strict",
      short: "When the bracket is square",
      goal: "Tell strict and non-strict inequalities apart and choose the brackets correctly.",
      facts: [
        "A strict sign means round brackets.",
        "A non-strict sign means square brackets at the boundaries.",
        "Infinity always gets a round bracket.",
      ],
      blocks: [
        {
          html: `
            <p>The signs <span class="formula">&lt;</span> and <span class="formula">&gt;</span> are strict:
            the boundary is not included in the answer, so the brackets are round.</p>
            <p class="mt-8">The signs <span class="formula">≤</span> and <span class="formula">≥</span> are
            non-strict: the boundary is included, so the brackets are square. For example,
            <span class="formula">x² − 4 ≤ 0</span> gives <span class="formula">[−2; 2]</span>,
            and <span class="formula">x² − 4 &lt; 0</span> gives <span class="formula">(−2; 2)</span>.</p>
          `,
        },
        {
          title: "Let's solve x² − 9 ≥ 0",
          steps: [
            `The roots of the equation <span class="formula">x² = 9</span> are −3 and 3.`,
            `The branches point up and the sign is “≥”, so we take outside the roots and the roots themselves.`,
            {
              html: "Write the answer with the correct brackets.",
              ask: {
                label: "Write the intervals",
                placeholder: "For example: x <= -3 or x >= 3",
              },
            },
          ],
          final: "A non-strict inequality includes the boundaries, so the brackets at −3 and 3 are square.",
        },
      ],
      tasks: {
        "in3-t1": {
          prompt: `Solve the inequality <span class="formula">x² − 4 ≤ 0</span>.`,
          hint: "The roots are −2 and 2, the branches point up, and the sign is “≤”, so between the roots.",
          explain: "The parabola is not above the axis on the segment [−2; 2].",
        },
        "in3-t2": {
          prompt: `Solve the inequality <span class="formula">x² − 4 &lt; 0</span>.`,
          hint: "The sign is strict, so the roots are not included.",
          explain: "Strictly below the axis: x ∈ (−2; 2).",
        },
        "in3-t3": {
          prompt: "Which brackets will appear in the answer to the inequality x² − 16 ≥ 0?",
          options: ["only round", "only square", "round and square"],
          hint: "A non-strict sign includes the boundaries.",
          explain: "The boundaries −4 and 4 are included, so the brackets are square: (−∞; −4] ∪ [4; +∞).",
        },
        "in3-t4": {
          prompt: "How many integers are in the solution of the inequality x² − 4 ≤ 0?",
          hint: "These are the integers from −2 to 2 inclusive.",
          explain: "−2, −1, 0, 1, 2 fit — five integers in total.",
        },
      },
    },
    in4: {
      title: "If a < 0",
      short: "Branches down and a sign flip",
      goal:
        "Stay confident when the leading coefficient is negative and don't forget to flip the sign.",
      facts: [
        "Multiplying by −1 flips the inequality sign.",
        "When a < 0, the branches of the parabola point down.",
        "You can skip multiplying and just read the sign from the graph.",
      ],
      blocks: [
        {
          html: `
            <p>In the inequality <span class="formula">−x² + 4x &gt; 0</span> the leading coefficient is negative.
            We can multiply both sides by −1, but then the inequality sign <b>flips</b>:
            <span class="formula">x² − 4x &lt; 0</span>.</p>
            <p class="mt-8">The roots are 0 and 4, the branches point up, and the sign is “less than”, so between the roots. Answer:
            <span class="formula">(0; 4)</span>.</p>
            <p class="mt-8">A second way: the original parabola has branches pointing down, and it is above the axis between the roots —
            the result is the same.</p>
          `,
          q: "What happens to the inequality sign when you multiply by −1?",
          options: ["it stays the same", "it flips", "it disappears"],
          explain: "Multiplying by a negative number changes the inequality sign to the opposite one.",
        },
        {
          title: "Let's solve −x² + 2x + 3 ≥ 0",
          steps: [
            {
              html: `Multiply by −1 and flip the sign: <span class="formula">x² − 2x − 3 ≤ 0</span>.
                Find the roots of the equation x² − 2x − 3 = 0.`,
              ask: {
                label: "Enter the larger root",
                placeholder: "For example: 3",
              },
            },
            {
              html: `The roots are −1 and 3, the branches point up, and the sign is “≤”, so between the roots, including the ends.`,
              ask: {
                label: "Write the answer",
                placeholder: "For example: [-1; 3]",
              },
            },
          ],
          final:
            "Check: at x = 0 the original expression equals 3 ≥ 0 — zero really is included in the answer.",
        },
      ],
      tasks: {
        "in4-t1": {
          prompt: `Solve the inequality <span class="formula">−x² + 4x &gt; 0</span>.`,
          hint: "Multiply by −1: x² − 4x < 0, the roots are 0 and 4.",
          explain: "After multiplying by −1 we get x ∈ (0; 4).",
        },
        "in4-t2": {
          prompt: "Which way do the branches of the parabola y = −x² + 4x point?",
          options: ["up", "down", "to the right"],
          hint: "Look at the sign of the coefficient of x².",
          explain: "The coefficient of x² is −1, so the branches point down.",
        },
        "in4-t3": {
          prompt: `Solve the inequality <span class="formula">−x² + 2x + 3 ≥ 0</span>.`,
          hint: "After multiplying by −1: x² − 2x − 3 ≤ 0, the roots are −1 and 3.",
          explain: "The answer is x ∈ [−1; 3]: a parabola with branches down is not below the axis between the roots.",
        },
        "in4-t4": {
          prompt:
            "How many integer solutions does the inequality −x² + 2x + 3 ≥ 0 have?",
          hint: "The integers from −1 to 3 inclusive.",
          explain: "−1, 0, 1, 2, 3 fit — five integers.",
        },
      },
    },
    in5: {
      title: "Systems of inequalities",
      short: "Intersecting the solutions",
      goal: "Solve systems of inequalities by intersecting intervals.",
      facts: [
        "A system means the intersection of the solutions.",
        "A collection means the union of the solutions.",
        "An empty intersection means “no solutions”.",
      ],
      blocks: [
        {
          html: `
            <p>A system means “both at once”: we need to take the <b>intersection</b> of the solutions.
            For example, <span class="formula">x &gt; 1</span> and <span class="formula">x ≤ 4</span>
            give <span class="formula">(1; 4]</span>.</p>
            <p class="mt-8">If the intervals do not overlap, the system has no solutions. If one
            interval lies entirely inside another, the answer is the smaller one.</p>
          `,
        },
        {
          title: "Let's solve the system x ≥ −2 and x < 3",
          steps: [
            `The first condition gives <span class="formula">[−2; +∞)</span>, the second gives <span class="formula">(−∞; 3)</span>.`,
            {
              html: `Find their intersection: on the left the boundary −2 is included, on the right 3 is not included.`,
              ask: {
                label: "Write the intersection",
                placeholder: "For example: [-2; 3)",
              },
            },
          ],
          final: "In a system it is always the intersection, not the union.",
        },
      ],
      tasks: {
        "in5-t1": {
          prompt: `Solve the system: <span class="formula">x &gt; 1</span> and <span class="formula">x ≤ 4</span>.`,
          hint: "Take the common part of the two intervals.",
          explain: "The intersection of (1; +∞) and (−∞; 4] is (1; 4].",
        },
        "in5-t2": {
          prompt: `Solve the system: <span class="formula">x ≥ −2</span> and <span class="formula">x &lt; 3</span>.`,
          hint: "−2 is included, 3 is not included.",
          explain: "The intersection gives [−2; 3).",
        },
        "in5-t3": {
          prompt: "What should you do with the solutions of the inequalities in a system?",
          options: ["unite them", "intersect them", "add them"],
          hint: "A system means the conditions hold at the same time.",
          explain: "In a system you take the intersection of the solution sets.",
        },
        "in5-t4": {
          prompt: `Solve the system: <span class="formula">x &gt; −1</span> and <span class="formula">x &lt; 5</span>.`,
          hint: "Both signs are strict, so the boundaries are not included.",
          explain: "The intersection of (−1; +∞) and (−∞; 5) is (−1; 5).",
        },
      },
    },
    in6: {
      title: "OGE practice",
      short: "Mixed interval tasks",
      goal: "Bring together all the ways of solving quadratic inequalities in OGE-style problems.",
      facts: [
        "First bring the inequality to a form with zero on the right.",
        "The roots and the direction of the branches completely determine the answer.",
        "Checking one point helps catch a sign mistake.",
      ],
      blocks: [
        {
          html: `
            <p>The order of steps is almost always the same:</p>
            <p class="mt-8">1) move everything to the left side; 2) find the roots; 3) draw the parabola
            or place the signs; 4) choose the needed intervals; 5) check the brackets.</p>
            <p class="mt-8">If the inequality is given in the form <span class="formula">(x − a)(x − b) &lt; 0</span>,
            the roots are already visible — all that's left is to choose the sign.</p>
          `,
        },
        {
          title: "Let's solve x² − 4x < 0",
          steps: [
            `Factor out <i>x</i>: <span class="formula">x(x − 4) &lt; 0</span>. The roots are 0 and 4.`,
            `The branches point up and the sign is “less than”, so between the roots.`,
            {
              html: "Write the answer.",
              ask: {
                label: "Interval",
                placeholder: "For example: (0; 4)",
              },
            },
          ],
          final: "Check: at x = 2 the value is 4 − 8 = −4 < 0 — it fits.",
        },
      ],
      tasks: {
        "in6-t1": {
          prompt: `Solve the inequality <span class="formula">x² − 4x &lt; 0</span>.`,
          hint: "Factor out x: x(x − 4) < 0.",
          explain: "The roots are 0 and 4, and the parabola is below the axis between them: x ∈ (0; 4).",
        },
        "in6-t2": {
          prompt: `Solve the inequality <span class="formula">x² − 7x + 10 &gt; 0</span>.`,
          hint: "The roots are 2 and 5, the sign is “greater than”, so outside the roots.",
          explain: "The product (x − 2)(x − 5) is positive when x < 2 or x > 5.",
        },
        "in6-t3": {
          prompt: `Which inequality has the solution <span class="formula">x ∈ [−3; 3]</span>?`,
          options: ["x² − 9 < 0", "x² − 9 ≤ 0", "x² − 9 > 0", "x² + 9 ≤ 0"],
          hint: "The roots −3 and 3 must be included in the answer.",
          explain: "The non-strict inequality x² − 9 ≤ 0 gives the segment [−3; 3].",
        },
        "in6-t4": {
          prompt:
            "How many integer solutions does the inequality x² − 7x + 10 ≤ 0 have?",
          hint: "The solutions are from 2 to 5 inclusive.",
          explain: "The integer solutions are 2, 3, 4, 5 — four numbers.",
        },
        "in6-t5": {
          prompt: `Solve the inequality <span class="formula">−x² + 9 &gt; 0</span>.`,
          hint: "Multiply by −1: x² − 9 < 0.",
          explain: "After multiplying by −1: x² < 9, so x ∈ (−3; 3).",
        },
      },
    },
  },
};
