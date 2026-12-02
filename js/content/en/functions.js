/**
 * Topic "Functions and graphs", Grade 9.
 * English overlay: text only, answers and ids come from the base course.
 */

export const functionsEn = {
  title: "Functions and graphs",
  subtitle: "y = k/x, y = √x, y = |x| and graph transformations",
  description:
    "How to read a graph, what inverse proportion, the square root and the modulus look like, and how to shift graphs.",
  grade: "Grade 9",
  modules: {
    fn1: {
      title: "A function and its graph",
      short: "How to read a graph and find values",
      goal:
        "Understand what a function is, find a value from a graph and see where the function increases.",
      blocks: [
        {
          html: `
            <p>A <b>function</b> is a rule that assigns exactly one value of <i>y</i> to each value of <i>x</i>.
            We write <span class="formula">y = f(x)</span>.</p>
            <p class="mt-8">All values of <i>x</i> for which the function is defined form its
            <b>domain</b>. All values of <i>y</i> form its <b>range</b>.</p>
            <p class="mt-8">To read a value from a graph, start at <i>x</i> on the horizontal axis,
            go up to the graph, then look across to the vertical axis. If the graph goes up, the
            function <b>increases</b>; if it goes down, the function <b>decreases</b>.</p>
          `,
          check: {
            q: "How many values of y correspond to one value of x in a function?",
            options: ["one", "two", "any number"],
            explain: "By definition, each x has exactly one value of y.",
          },
        },
        {
          caption: "Drag the point along the graph: you can see how a value of x matches a value of y.",
        },
        {
          title: "Find a value of a function from its formula",
          steps: [
            `Given the function <span class="formula">y = x² − 3x</span>. Find its value at
            <span class="formula">x = 4</span>.`,
            {
              html: "Substitute x = 4 into the formula. What is y?",
              ask: {
                label: "Value of y",
                placeholder: "For example: 4",
              },
            },
          ],
          final: "y = 4² − 3 · 4 = 16 − 12 = 4.",
        },
      ],
      tasks: {
        "fn1-t1": {
          prompt: "Find the value of the function <span class=\"formula\">y = 2x + 5</span> at <span class=\"formula\">x = 3</span>.",
          hint: "Substitute x = 3 into the formula.",
          explain: "y = 2 · 3 + 5 = 11.",
        },
        "fn1-t2": {
          prompt: "Find the value of the function <span class=\"formula\">y = x² − 1</span> at <span class=\"formula\">x = −4</span>.",
          hint: "The square of a negative number is positive.",
          explain: "y = (−4)² − 1 = 16 − 1 = 15.",
        },
        "fn1-t3": {
          prompt: "What does the domain of a function mean?",
          options: [
            "all values of x for which the function exists",
            "all values of y",
            "only positive values of x",
          ],
          hint: "The domain is about allowed values of x.",
          explain: "The domain is the set of all allowed values of the argument x.",
        },
        "fn1-t4": {
          prompt:
            "A function is given by <span class=\"formula\">y = 6 − 2x</span>. For which x is the value of the function zero?",
          hint: "Solve the equation 6 − 2x = 0.",
          explain: "6 − 2x = 0, so 2x = 6 and x = 3.",
        },
      },
      facts: [
        "A function gives exactly one value of y for each x.",
        "The domain is the allowed x, the range is the resulting y.",
        "Graph going up — the function increases, going down — it decreases.",
      ],
    },
    fn2: {
      title: "Inverse proportion",
      short: "The function y = k/x and its hyperbola",
      goal:
        "Draw and read the graph of y = k/x, understand the role of k and the domain.",
      blocks: [
        {
          html: `
            <p>The function <span class="formula">y = k/x</span> is called <b>inverse proportion</b>.
            Its graph is a <b>hyperbola</b> with two branches.</p>
            <p class="mt-8">Domain: <span class="formula">x ≠ 0</span>, because you cannot divide by zero.
            The range is also <span class="formula">y ≠ 0</span>.</p>
            <p class="mt-8">If <span class="formula">k &gt; 0</span>, the branches lie in the first and third
            quadrants. If <span class="formula">k &lt; 0</span>, they lie in the second and fourth.
            The larger <span class="formula">|k|</span> is, the farther the branches are from the axes.</p>
          `,
          check: {
            q: "Which value of x is not in the domain of the function y = 5/x?",
            options: ["5", "0", "−5"],
            explain: "You cannot divide by zero, so x = 0 is not allowed.",
          },
        },
        {
          title: "Find k from a point on the graph",
          steps: [
            `The graph of <span class="formula">y = k/x</span> passes through the point
            <span class="formula">(2; 6)</span>. So at <span class="formula">x = 2</span>
            we get <span class="formula">y = 6</span>.`,
            {
              html: "Substitute the values into <span class=\"formula\">y = k/x</span> and find k.",
              ask: {
                label: "Coefficient k",
                placeholder: "For example: 12",
              },
            },
          ],
          final: "6 = k/2, so k = 12. The function is y = 12/x.",
        },
      ],
      tasks: {
        "fn2-t1": {
          prompt: "Find the value of the function <span class=\"formula\">y = 12/x</span> at <span class=\"formula\">x = 3</span>.",
          hint: "Divide 12 by 3.",
          explain: "y = 12/3 = 4.",
        },
        "fn2-t2": {
          prompt:
            "The graph of <span class=\"formula\">y = k/x</span> passes through the point <span class=\"formula\">(4; 3)</span>. Find k.",
          hint: "k = x · y.",
          explain: "k = 4 · 3 = 12.",
        },
        "fn2-t3": {
          prompt: "In which quadrants do the branches of the hyperbola <span class=\"formula\">y = −8/x</span> lie?",
          options: ["I and III", "II and IV", "I and II"],
          hint: "For k < 0 the branches are in the second and fourth quadrants.",
          explain: "k = −8 < 0, so the branches lie in quadrants II and IV.",
        },
        "fn2-t4": {
          prompt:
            "For which value of x does the function <span class=\"formula\">y = 18/x</span> take the value 6?",
          hint: "Solve the equation 18/x = 6.",
          explain: "18/x = 6, so x = 18/6 = 3.",
        },
      },
      facts: [
        "y = k/x is inverse proportion; its graph is a hyperbola.",
        "Domain: x ≠ 0.",
        "k > 0 — quadrants I and III, k < 0 — quadrants II and IV.",
      ],
    },
    fn3: {
      title: "The square root and its graph",
      short: "The function y = √x",
      goal:
        "Understand the domain of y = √x, compute values and compare square roots.",
      blocks: [
        {
          html: `
            <p>The function <span class="formula">y = √x</span> is defined only for
            <span class="formula">x ≥ 0</span>: a square root cannot contain a negative number.</p>
            <p class="mt-8">Its values are also non-negative: <span class="formula">y ≥ 0</span>.
            The graph starts at <span class="formula">(0; 0)</span> and grows slowly to the right.</p>
            <p class="mt-8">For example, <span class="formula">√9 = 3</span>,
            <span class="formula">√0.25 = 0.5</span>, and <span class="formula">√2 ≈ 1.41</span>.</p>
          `,
          check: {
            q: "For which x does the expression √x have no meaning?",
            options: ["at x = 0", "at x = 4", "at x = −1"],
            explain: "A square root cannot contain a negative number.",
          },
        },
        {
          title: "Compare √50 and 7",
          steps: [
            `Square both numbers: <span class="formula">(√50)² = 50</span>,
            <span class="formula">7² = 49</span>.`,
            {
              html: "Which number is larger? Write 50 or 49.",
              ask: {
                label: "Larger square",
                placeholder: "For example: 50",
              },
            },
          ],
          final: "50 > 49, so √50 > 7.",
        },
      ],
      tasks: {
        "fn3-t1": {
          prompt: "Compute <span class=\"formula\">√81</span>.",
          hint: "Which number squared gives 81?",
          explain: "9² = 81, so √81 = 9.",
        },
        "fn3-t2": {
          prompt: "Compute <span class=\"formula\">√0.36</span>.",
          hint: "0.6² = 0.36.",
          explain: "√0.36 = 0.6.",
        },
        "fn3-t3": {
          prompt: "What is the domain of the function <span class=\"formula\">y = √(x − 2)</span>?",
          options: ["x ≥ 2", "x ≤ 2", "any x"],
          hint: "The expression under the root must be non-negative.",
          explain: "x − 2 ≥ 0, so x ≥ 2.",
        },
        "fn3-t4": {
          prompt:
            "Find the value of the function <span class=\"formula\">y = √x</span> at <span class=\"formula\">x = 0.49</span>.",
          hint: "0.7² = 0.49.",
          explain: "√0.49 = 0.7.",
        },
      },
      facts: [
        "y = √x is defined for x ≥ 0.",
        "Square root values are non-negative.",
        "√(x − a) is defined for x ≥ a.",
      ],
    },
    fn4: {
      title: "The modulus as a function",
      short: "The graph of y = |x| and its shifts",
      goal:
        "Draw the graph of y = |x|, understand its shape and find modulus values.",
      blocks: [
        {
          html: `
            <p>The <b>modulus</b> of a number is its distance from zero:
            <span class="formula">|x| = x</span> for <span class="formula">x ≥ 0</span> and
            <span class="formula">|x| = −x</span> for <span class="formula">x &lt; 0</span>.</p>
            <p class="mt-8">The graph of <span class="formula">y = |x|</span> is a “V” made of two rays
            with its vertex at <span class="formula">(0; 0)</span>. It is symmetric about the <i>y</i>-axis.</p>
            <p class="mt-8">For example, <span class="formula">|5| = 5</span>,
            <span class="formula">|−5| = 5</span>, <span class="formula">|0| = 0</span>.
            A modulus is never negative.</p>
          `,
          check: {
            q: "What is |−7|?",
            options: ["−7", "7", "0"],
            explain: "The modulus is the distance to zero, which is never negative: |−7| = 7.",
          },
        },
        {
          title: "Find values of the function y = |x − 3|",
          steps: [
            `At <span class="formula">x = 1</span> the expression inside the modulus is
            <span class="formula">1 − 3 = −2</span>.`,
            {
              html: "What is <span class=\"formula\">|−2|</span>?",
              ask: {
                label: "Value of y",
                placeholder: "For example: 2",
              },
            },
            {
              html: "And what is y at <span class=\"formula\">x = 5</span>?",
              ask: {
                label: "Value of y",
                placeholder: "For example: 2",
              },
            },
          ],
          final: "y(1) = |−2| = 2 and y(5) = |2| = 2. The graph is symmetric about x = 3.",
        },
      ],
      tasks: {
        "fn4-t1": {
          prompt: "Compute <span class=\"formula\">|−12|</span>.",
          hint: "The modulus removes the minus sign.",
          explain: "|−12| = 12.",
        },
        "fn4-t2": {
          prompt: "Find the value of the function <span class=\"formula\">y = |x|</span> at <span class=\"formula\">x = −9</span>.",
          hint: "The modulus of a negative number is positive.",
          explain: "y = |−9| = 9.",
        },
        "fn4-t3": {
          prompt: "What does the graph of <span class=\"formula\">y = |x|</span> look like?",
          options: ["a parabola", "two rays from one point", "a straight line"],
          hint: "For x < 0 the graph goes up like y = −x, for x > 0 like y = x.",
          explain: "The modulus graph is two rays with a common vertex at the origin.",
        },
        "fn4-t4": {
          prompt:
            "Find the value of the function <span class=\"formula\">y = |x − 4|</span> at <span class=\"formula\">x = 1</span>.",
          hint: "First compute x − 4, then take the modulus.",
          explain: "1 − 4 = −3, and |−3| = 3.",
        },
      },
      facts: [
        "|x| is the distance from x to zero and is never negative.",
        "The graph of y = |x| is two rays with the vertex at zero.",
        "|x − a| is the distance from x to a.",
      ],
    },
    fn5: {
      title: "Graph transformations",
      short: "Shifts, stretching and reflection",
      goal:
        "Understand how a graph changes under shifts, stretching and reflection, and use this in OGE tasks.",
      blocks: [
        {
          html: `
            <p>The graph of <span class="formula">y = f(x) + n</span> is the graph of
            <span class="formula">y = f(x)</span> shifted <i>n</i> units up when <span class="formula">n &gt; 0</span>
            and down when <span class="formula">n &lt; 0</span>.</p>
            <p class="mt-8">The graph of <span class="formula">y = f(x − m)</span> is shifted <i>m</i>
            units right when <span class="formula">m &gt; 0</span> and left when <span class="formula">m &lt; 0</span>.</p>
            <p class="mt-8">The factor <span class="formula">a</span> in
            <span class="formula">y = a·f(x)</span> stretches the graph vertically, and a minus in front of
            the function reflects it about the <i>x</i>-axis.</p>
          `,
          check: {
            q: "Where does the graph of y = x² move if it is written as y = x² + 3?",
            options: ["up by 3", "down by 3", "right by 3"],
            explain: "Adding a number to the function moves the graph up.",
          },
        },
        {
          caption: "Drag the vertex: the graph of y = (x − m)² + n moves left and right, up and down.",
        },
        {
          title: "Describe the transformation",
          steps: [
            `Compare <span class="formula">y = (x − 2)² + 1</span> with the graph
            <span class="formula">y = x²</span>.`,
            {
              html: "By how many units is the graph shifted to the right?",
              ask: {
                label: "Shift right",
                placeholder: "For example: 2",
              },
            },
            {
              html: "By how many units is the graph shifted up?",
              ask: {
                label: "Shift up",
                placeholder: "For example: 1",
              },
            },
          ],
          final: "Right by 2 and up by 1. The vertex of the parabola is at (2; 1).",
        },
      ],
      tasks: {
        "fn5-t1": {
          prompt: "How do you get the graph of <span class=\"formula\">y = x² − 4</span> from the graph of <span class=\"formula\">y = x²</span>?",
          options: ["shift down by 4", "shift up by 4", "shift right by 4"],
          hint: "A minus outside the function moves the graph down.",
          explain: "y = x² − 4 is the graph of y = x² shifted 4 units down.",
        },
        "fn5-t2": {
          prompt: "Where is the graph of <span class=\"formula\">y = (x + 5)²</span> shifted compared with <span class=\"formula\">y = x²</span>?",
          options: ["left by 5", "right by 5", "up by 5"],
          hint: "x + 5 = x − (−5).",
          explain: "Writing (x + 5)² means a shift 5 units left.",
        },
        "fn5-t3": {
          prompt:
            "By how many units up is the graph of <span class=\"formula\">y = x² + 7</span> shifted compared with <span class=\"formula\">y = x²</span>?",
          hint: "Look at the number added to the function.",
          explain: "The graph is shifted 7 units up.",
        },
        "fn5-t4": {
          prompt:
            "The graph of <span class=\"formula\">y = (x − 3)² − 2</span> has its vertex at (m; n). Find m and n.",
          hint: "The vertex of y = (x − m)² + n is at (m; n).",
          explain: "m = 3, n = −2, so the vertex is at (3; −2).",
        },
      },
      facts: [
        "y = f(x) + n is a vertical shift.",
        "y = f(x − m) is a horizontal shift.",
        "A minus in front of the function reflects the graph about the x-axis.",
      ],
    },
  },
};
