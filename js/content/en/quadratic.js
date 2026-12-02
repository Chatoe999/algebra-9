/**
 * English overlay for the topic "Quadratic functions", Grade 9.
 * Only human-readable text is translated; ids, answers, graph configs and
 * option order stay in the Russian base course.
 */

export const quadraticEn = {
  title: "Quadratic functions",
  subtitle: "Parabola, vertex, shifts and reading graphs",
  description:
    "Parabola, coefficient a, shifts, vertex and reading graphs — from a plot's area to the OGE.",
  grade: "Grade 9",
  modules: {
    q1: {
      title: "Why we need parabolas",
      short: "Plot area and your first graph",
      goal: "See where a quadratic function comes from and meet its graph — the parabola.",
      blocks: [
        {
          html: `
            <p>Imagine a rectangular plot that you need to fence with 40 metres of fence.
            If one side is <i>x</i>, the other is <span class="formula">20 − x</span>:
            the first two sides take <span class="formula">2x</span>, and the other two get
            <span class="formula">40 − 2x</span>.</p>
            <p class="mt-8">The area of the plot: <span class="formula">S = x(20 − x) = 20x − x²</span>.
            This is a quadratic function: the highest power of <i>x</i> is two.</p>
          `,
        },
        {
          caption: "Drag the x slider and watch the area change. Where is the area largest?",
        },
        {
          html: `
            <p>The graph of a quadratic function is a <b>parabola</b>. It has a <b>vertex</b>:
            the highest point if the branches point down, or the lowest point if they point up.</p>
            <p class="mt-8">Here the vertex gives the maximum area: 100 m² when <i>x</i> = 10.
            So the best choice is a square plot 10 × 10.</p>
          `,
          q: "For which x is the plot area largest?",
          options: ["at x = 5", "at x = 10", "at x = 15"],
          explain:
            "The vertex of the parabola S = 20x − x² is at x = 10. You can see it on the graph too.",
        },
        {
          title: "Let's work out the area at x = 5",
          steps: [
            "Substitute <i>x</i> = 5 into the formula: <span class=\"formula\">S = 20 · 5 − 5²</span>.",
            "Calculate: <span class=\"formula\">100 − 25 = 75</span>.",
            "So with a side of 5 m the area is 75 m². That is less than the maximum — 100 m².",
          ],
          final:
            "Check yourself: at x = 4 the area is 64 m². Prove it in the first task.",
        },
      ],
      tasks: {
        "q1-t1": {
          prompt:
            "The area of the plot is calculated with the formula <span class=\"formula\">S = 20x − x²</span>. Find S when <i>x</i> = 4.",
          hint: "Substitute 4 for x: 20 · 4 − 4².",
          explain: "20 · 4 = 80, 4² = 16, so S = 80 − 16 = 64 m².",
        },
        "q1-t2": {
          prompt: "And what is the area when <i>x</i> = 6?",
          hint: "Again substitute x = 6 into S = 20x − x².",
          explain: "20 · 6 − 6² = 120 − 36 = 84 m².",
        },
        "q1-t3": {
          prompt: "For which <i>x</i> will the area be largest?",
          options: ["x = 4", "x = 8", "x = 10", "x = 16"],
          hint: "Find the vertex of the parabola S = 20x − x².",
          explain: "The vertex of the parabola is at x = 10. That is the maximum point.",
        },
        "q1-t4": {
          prompt: "What is the largest possible area of the plot?",
          hint: "Substitute x = 10 into the area formula.",
          explain: "S(10) = 20 · 10 − 10² = 200 − 100 = 100 m².",
        },
        "q1-t5": {
          prompt:
            "Which of the rectangular plots with 40 m of fence gives the largest area?",
          options: ["10 × 10", "12 × 8", "15 × 5", "16 × 4"],
          hint: "Check the area of each option: it equals the product of the sides.",
          explain:
            "10 · 10 = 100 m², 12 · 8 = 96, 15 · 5 = 75, 16 · 4 = 64. The square wins.",
        },
      },
      facts: [
        "A quadratic function is <span class=\"formula\">y = ax² + bx + c</span>, where <i>a</i> ≠ 0.",
        "Its graph is called a parabola.",
        "The vertex is the highest or lowest point of the parabola.",
      ],
    },

    q2: {
      title: "y = ax²: what the coefficient does",
      short: "Width and direction of the branches",
      goal: "Understand how the coefficient a controls the shape and direction of a parabola.",
      blocks: [
        {
          html: `
            <p>The simplest quadratic function is <span class="formula">y = ax²</span>.
            Let's start with <span class="formula">y = x²</span>: branches up, vertex at the point (0; 0),
            and the graph is symmetric about the <i>y</i>-axis.</p>
            <p class="mt-8">The coefficient <i>a</i> does two things:</p>
            <ul class="list">
              <li>if <i>a</i> &gt; 0 — branches up, if <i>a</i> &lt; 0 — down;</li>
              <li>the larger |<i>a</i>| is, the <b>narrower</b> the parabola; the smaller it is, the wider.</li>
            </ul>
          `,
          q: "Which way do the branches of the parabola y = −0,5x² point?",
          options: ["up", "down"],
          explain: "a = −0,5 < 0, so the branches point down.",
        },
        {
          caption:
            "Change a with the slider: watch the direction of the branches and the “width” of the parabola.",
        },
        {
          title: "Compare y = 2x² and y = 0,5x²",
          steps: [
            "Both parabolas open upwards because <i>a</i> &gt; 0.",
            "At <i>x</i> = 1: the first gives <span class=\"formula\">y = 2 · 1² = 2</span>, the second gives <span class=\"formula\">y = 0,5 · 1² = 0,5</span>.",
            "The first grows faster, so <span class=\"formula\">y = 2x²</span> is narrower and <span class=\"formula\">y = 0,5x²</span> is wider.",
          ],
        },
      ],
      tasks: {
        "q2-t1": {
          prompt:
            "The graph of <span class=\"formula\">y = ax²</span> passes through the point (1; 3). What is <i>a</i>?",
          hint: "Substitute x = 1 and y = 3 into the equation.",
          explain: "3 = a · 1², so a = 3.",
        },
        "q2-t2": {
          prompt:
            "Which way do the branches of the parabola <span class=\"formula\">y = −2x²</span> point?",
          options: ["up", "down", "depends on x"],
          hint: "Look at the sign of the coefficient of x².",
          explain: "a = −2 < 0, so the branches point down.",
        },
        "q2-t3": {
          prompt: "Which parabola is the narrowest?",
          options: ["y = 0,5x²", "y = x²", "y = 3x²"],
          hint: "Narrow means the coefficient is larger in absolute value.",
          explain:
            "For y = 3x² the coefficient |a| = 3 is the largest, so this parabola is the narrowest.",
        },
        "q2-t4": {
          prompt:
            "Find the value of the function <span class=\"formula\">y = 3x²</span> at <i>x</i> = 2.",
          hint: "First square 2, then multiply by 3.",
          explain: "y = 3 · 2² = 3 · 4 = 12.",
        },
        "q2-t5": {
          prompt: "Where is the vertex of the parabola <span class=\"formula\">y = 5x²</span>?",
          options: ["(0; 0)", "(0; 5)", "(5; 0)", "(5; 5)"],
          hint: "For y = ax² the vertex is always at the origin.",
          explain:
            "The graph of y = ax² comes from y = x² with no shifts, so the vertex is (0; 0).",
        },
      },
      facts: [
        "The sign of <i>a</i> sets the direction of the branches: <i>a</i> &gt; 0 — up, <i>a</i> &lt; 0 — down.",
        "The size |<i>a</i>| sets the “width”: the larger |<i>a</i>|, the narrower the parabola.",
        "The vertex of y = ax² is always at (0; 0).",
      ],
    },

    q3: {
      title: "Shifting the parabola",
      short: "Vertex form y = a(x − m)² + n",
      goal: "Learn to read shifts from a formula and to write a formula from a described shift.",
      blocks: [
        {
          html: `
            <p>The formula <span class="formula">y = a(x − m)² + n</span> is called vertex form.
            The vertex of the parabola is at <b>(<i>m</i>; <i>n</i>)</b>.</p>
            <p class="mt-8">Inside the brackets: <span class="formula">x − m</span> means a shift <b>right</b> by <i>m</i>,
            and <span class="formula">x + m</span> means a shift <b>left</b>. Outside: <span class="formula">+n</span> — up,
            <span class="formula">−n</span> — down.</p>
            <div class="note">
              <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><path d="M12 8v5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="16.5" r="1.1" fill="currentColor"/></svg>
              <span>The sign inside the brackets “flips”: minus — right, plus — left. This is the most common mistake.</span>
            </div>
          `,
        },
        {
          caption:
            "Drag the vertex right on the graph — the formula rebuilds itself. Change a with the slider.",
        },
        {
          title: "Let's break down y = (x − 3)² + 2",
          steps: [
            "Compare with <span class=\"formula\">y = a(x − m)² + n</span>: here <i>m</i> = 3, <i>n</i> = 2.",
            "So the vertex is at <b>(3; 2)</b>.",
            "The graph of <span class=\"formula\">y = x²</span> was shifted 3 right and 2 up.",
          ],
          final: "Check: at x = 3 we get y = 2 — that is the vertex.",
        },
      ],
      tasks: {
        "q3-t1": {
          prompt:
            "Find the vertex of the parabola <span class=\"formula\">y = (x − 3)² + 2</span>.",
          options: ["(−3; 2)", "(3; 2)", "(3; −2)", "(2; 3)"],
          hint: "Compare with y = a(x − m)² + n: the vertex is (m; n).",
          explain: "m = 3, n = 2, so the vertex is (3; 2).",
        },
        "q3-t2": {
          prompt:
            "Find the vertex of the parabola <span class=\"formula\">y = (x + 2)² − 5</span>.",
          options: ["(2; −5)", "(−2; −5)", "(−2; 5)", "(2; 5)"],
          hint: "Write the bracket as x − (−2).",
          explain: "x + 2 = x − (−2), so m = −2; n = −5. The vertex is (−2; −5).",
        },
        "q3-t3": {
          prompt:
            "Write the formula of the parabola obtained from <span class=\"formula\">y = x²</span> by shifting 4 left and 1 down.",
          hint: "A shift left by 4 gives (x + 4)², down by 1 gives minus 1.",
          explain: "Left by 4: (x + 4)². Down by 1: −1. We get y = (x + 4)² − 1.",
        },
        "q3-t4": {
          prompt:
            "By how many units to the right is the graph of <span class=\"formula\">y = (x − 7)²</span> shifted compared with y = x²?",
          hint: "Look at the number m in the formula (x − m)².",
          explain: "m = 7, so the graph is shifted 7 units to the right.",
        },
        "q3-t5": {
          prompt:
            "How do you get the graph of <span class=\"formula\">y = (x − 1)² + 3</span> from the graph of <span class=\"formula\">y = x²</span>?",
          options: [
            "right by 1 and up by 3",
            "left by 1 and up by 3",
            "right by 3 and up by 1",
            "left by 1 and down by 3",
          ],
          hint: "x − 1 means shift right by 1, +3 means up by 3.",
          explain:
            "Inside the brackets x − 1 shifts right by 1, outside +3 shifts up by 3.",
        },
      },
      facts: [
        "Vertex form: <span class=\"formula\">y = a(x − m)² + n</span>, vertex (<i>m</i>; <i>n</i>).",
        "x − m — right, x + m — left.",
        "+n — up, −n — down.",
      ],
    },

    q4: {
      title: "Vertex and axis of symmetry",
      short: "Formulas x₀ = −b/(2a) and y₀",
      goal: "Find the coordinates of a parabola's vertex from the general form.",
      blocks: [
        {
          html: `
            <p>If a quadratic function is written in general form <span class="formula">y = ax² + bx + c</span>,
            the coordinates of the vertex are found with these formulas:</p>
            <div class="formula-line">x₀ = −b / (2a) &nbsp;&nbsp;·&nbsp;&nbsp; y₀ = f(x₀)</div>
            <p>That is, first we calculate <i>x</i>₀, then substitute it into the function itself to get <i>y</i>₀.
            The line <span class="formula">x = x₀</span> is the axis of symmetry of the parabola.</p>
          `,
        },
        {
          title: "Find the vertex of y = x² − 6x + 5",
          steps: [
            "Here <i>a</i> = 1, <i>b</i> = −6, <i>c</i> = 5.",
            "Calculate <span class=\"formula\">x₀ = −(−6) / (2 · 1) = 6 / 2 = 3</span>.",
            "Substitute: <span class=\"formula\">y₀ = 3² − 6 · 3 + 5 = 9 − 18 + 5 = −4</span>.",
            "The vertex is (3; −4), and the axis of symmetry is the line <span class=\"formula\">x = 3</span>.",
          ],
        },
        {
          caption: "The graph of y = x² − 6x + 5. Vertex (3; −4), axis of symmetry x = 3.",
        },
        {
          html: `
            <p>Notice: if <i>a</i> &gt; 0, the vertex is the lowest point, and <i>y</i>₀ is the minimum value of the function.
            If <i>a</i> &lt; 0, the vertex is the highest point, and <i>y</i>₀ is the maximum value.</p>
          `,
          q: "What does the vertex give when a > 0?",
          options: ["the maximum value", "the minimum value", "a zero of the function"],
          explain:
            "When a > 0 the branches point up, so the vertex is the lowest point: the minimum value.",
        },
      ],
      tasks: {
        "q4-t1": {
          prompt:
            "Find <i>x</i>₀ — the x-coordinate of the vertex of the parabola <span class=\"formula\">y = x² − 6x + 5</span>.",
          hint: "x₀ = −b / (2a), here b = −6, a = 1.",
          explain: "x₀ = −(−6)/(2·1) = 3.",
        },
        "q4-t2": {
          prompt:
            "Find <i>y</i>₀ — the y-coordinate of the vertex of the same parabola <span class=\"formula\">y = x² − 6x + 5</span>.",
          hint: "Substitute x₀ = 3 into the formula of the function.",
          explain: "y₀ = 3² − 6·3 + 5 = 9 − 18 + 5 = −4.",
        },
        "q4-t3": {
          prompt:
            "Find <i>x</i>₀ for the parabola <span class=\"formula\">y = 2x² − 8x + 3</span>.",
          hint: "a = 2, b = −8. Substitute into the formula.",
          explain: "x₀ = −(−8)/(2·2) = 8/4 = 2.",
        },
        "q4-t4": {
          prompt:
            "Find <i>y</i>₀ for the parabola <span class=\"formula\">y = 2x² − 8x + 3</span>.",
          hint: "Substitute x₀ = 2: 2·2² − 8·2 + 3.",
          explain: "y₀ = 2·4 − 16 + 3 = 8 − 16 + 3 = −5.",
        },
        "q4-t5": {
          prompt:
            "Write the equation of the axis of symmetry of the parabola <span class=\"formula\">y = x² + 4x + 1</span>.",
          options: ["x = −2", "x = 2", "x = −4", "x = 1"],
          hint: "The axis of symmetry is the vertical line x = x₀.",
          explain: "x₀ = −4/(2·1) = −2, so the axis of symmetry is x = −2.",
        },
      },
      facts: [
        "<span class=\"formula\">x₀ = −b / (2a)</span>, <span class=\"formula\">y₀ = f(x₀)</span>.",
        "The axis of symmetry is the line <span class=\"formula\">x = x₀</span>.",
        "When <i>a</i> &gt; 0, <i>y</i>₀ is the minimum; when <i>a</i> &lt; 0, it is the maximum.",
      ],
    },

    q5: {
      title: "Plotting by points",
      short: "The vertex plus symmetric pairs",
      goal: "Plot a parabola from its vertex and symmetric points without calculating dozens of values.",
      blocks: [
        {
          html: `
            <p>A parabola is symmetric about the vertical line through its vertex.
            So points at the same distance left and right of the vertex have the same <i>y</i>.</p>
            <p class="mt-8">Plotting plan:</p>
            <ul class="list">
              <li>find the vertex (<i>x</i>₀; <i>y</i>₀);</li>
              <li>take one point on the left and one on the right at the same distance — their <i>y</i> values will match;</li>
              <li>repeat once more to get 4 symmetric points;</li>
              <li>join them with a smooth curve.</li>
            </ul>
          `,
        },
        {
          title: "Let's plot y = x² − 2x − 3",
          steps: [
            "Vertex: <span class=\"formula\">x₀ = −(−2)/2 = 1</span>, <span class=\"formula\">y₀ = 1 − 2 − 3 = −4</span>. Point (1; −4).",
            "Take <i>x</i> = 0 and <i>x</i> = 2: <span class=\"formula\">y = 0 − 0 − 3 = −3</span> and <span class=\"formula\">y = 4 − 4 − 3 = −3</span>. Points (0; −3) and (2; −3).",
            "Take <i>x</i> = −1 and <i>x</i> = 3: <span class=\"formula\">y = 1 + 2 − 3 = 0</span> and <span class=\"formula\">y = 9 − 6 − 3 = 0</span>. These are the zeros of the function.",
            "Join the points with a smooth curve — you get a parabola.",
          ],
        },
        {
          caption:
            "The points (0; −3) and (2; −3), (−1; 0) and (3; 0) are symmetric about the line x = 1.",
        },
      ],
      tasks: {
        "q5-t1": {
          prompt:
            "For the function <span class=\"formula\">y = x² − 2x − 3</span> find <i>y</i> when <i>x</i> = 0.",
          hint: "Substitute x = 0: all terms with x become zero.",
          explain: "y(0) = 0² − 2·0 − 3 = −3.",
        },
        "q5-t2": {
          prompt:
            "Find <i>y</i>₀ — the y-coordinate of the vertex of <span class=\"formula\">y = x² − 2x − 3</span>.",
          hint: "First x₀ = 1, then substitute into the function.",
          explain: "x₀ = 1, y₀ = 1 − 2 − 3 = −4.",
        },
        "q5-t3": {
          prompt: "Find the zeros of the function <span class=\"formula\">y = x² − 2x − 3</span>.",
          options: ["−1 and 3", "1 and −3", "−1 and −3", "1 and 3"],
          hint: "Solve the equation x² − 2x − 3 = 0. You can use Vieta's theorem: sum 2, product −3.",
          explain:
            "x² − 2x − 3 = 0 gives the roots −1 and 3. These are the zeros of the function.",
        },
        "q5-t4": {
          prompt:
            "A student looked for the vertex of <span class=\"formula\">y = x² + 2x − 3</span> and got <i>x</i>₀ = −1, <i>y</i>₀ = 0. Where is the mistake?",
          options: [
            "y₀ is calculated wrong: it should be −4",
            "x₀ is wrong: it should be 1",
            "No mistake, the vertex is (−1; 0)",
          ],
          hint: "Substitute x = −1 into the function carefully, with brackets.",
          explain:
            "(−1)² + 2·(−1) − 3 = 1 − 2 − 3 = −4. The vertex is (−1; −4), not (−1; 0).",
        },
        "q5-t5": {
          prompt:
            "For <span class=\"formula\">y = x² − 2x − 3</span> find <i>y</i> when <i>x</i> = 3.",
          hint: "9 − 6 − 3.",
          explain: "y(3) = 9 − 6 − 3 = 0. This is one of the zeros of the function.",
        },
      },
      facts: [
        "To plot the graph you only need the vertex and two pairs of symmetric points.",
        "Points at the same distance from the axis of symmetry have the same <i>y</i>.",
        "The zeros of a function are the points where the parabola crosses the <i>x</i>-axis.",
      ],
    },

    q6: {
      title: "Reading a graph",
      short: "Zeros, sign, increase, minimum",
      goal: "Answer questions about a function by looking only at its graph.",
      blocks: [
        {
          html: `
            <p>From a graph you can read the main properties of a function:</p>
            <ul class="list">
              <li><b>zeros</b> — where the graph crosses the <i>x</i>-axis;</li>
              <li><b>sign</b> — where the graph is above the axis (<i>y</i> &gt; 0) and where it is below (<i>y</i> &lt; 0);</li>
              <li><b>increasing and decreasing</b> — where the curve goes up and where it goes down;</li>
              <li><b>minimum or maximum value</b> — at the vertex.</li>
            </ul>
          `,
        },
        {
          caption: "The graph of y = x² − 4x. Zeros: x = 0 and x = 4. Vertex (2; −4).",
        },
        {
          html: `
            <p>Reading the graph: between the zeros 0 and 4 the parabola is below the axis, so <span class="formula">y &lt; 0</span> when
            <span class="formula">0 &lt; x &lt; 4</span>. To the left of 0 and to the right of 4 it is above the axis: <span class="formula">y &gt; 0</span>.</p>
            <p class="mt-8">The minimum value −4 is reached at the vertex when <i>x</i> = 2.
            To the right of the vertex the function increases, to the left it decreases.</p>
          `,
          q: "For which x is y > 0?",
          options: ["0 < x < 4", "x < 0 or x > 4", "for all x"],
          explain: "The graph is above the axis to the left of 0 and to the right of 4.",
        },
      ],
      tasks: {
        "q6-t1": {
          prompt:
            "Find the zeros of the function from the graph <span class=\"formula\">y = x² − 4x</span>.",
          options: ["0 and 4", "−4 and 0", "2 and −4", "0 and 2"],
          hint: "Zeros are the x values where the graph crosses the x-axis.",
          explain: "The graph crosses the x-axis at 0 and 4.",
        },
        "q6-t2": {
          prompt: "On which interval is <span class=\"formula\">y = x² − 4x &lt; 0</span>?",
          options: ["(0; 4)", "(−∞; 0)", "(4; +∞)", "(−∞; 0) ∪ (4; +∞)"],
          hint: "Look for where the parabola is below the x-axis.",
          explain:
            "Between the zeros 0 and 4 the parabola is below the axis, so y < 0 for x ∈ (0; 4).",
        },
        "q6-t3": {
          prompt:
            "What is the minimum value of the function <span class=\"formula\">y = x² − 4x</span>?",
          hint: "The minimum value is the y-coordinate of the vertex.",
          explain: "The vertex is (2; −4), so the minimum value is −4.",
        },
        "q6-t4": {
          prompt:
            "On which interval does the function <span class=\"formula\">y = x² − 4x</span> increase?",
          options: ["(−∞; 2)", "(2; +∞)", "(−∞; +∞)", "(0; 4)"],
          hint: "To the right of the vertex the graph goes up.",
          explain:
            "After the vertex x = 2 the graph rises, so the function increases on (2; +∞).",
        },
        "q6-t5": {
          prompt: "Find <i>y</i>(3) for the function <span class=\"formula\">y = x² − 4x</span>.",
          hint: "Substitute x = 3: 9 − 12.",
          explain: "y(3) = 9 − 12 = −3. The point (3; −3) lies below the x-axis.",
        },
      },
      facts: [
        "The zeros of a function are the points where the graph crosses the <i>x</i>-axis.",
        "y &lt; 0 where the graph is below the axis; y &gt; 0 where it is above.",
        "The vertex gives the minimum when <i>a</i> &gt; 0 and the maximum when <i>a</i> &lt; 0.",
      ],
    },

    q7: {
      title: "A bridge to inequalities",
      short: "Quadratic inequalities from the graph",
      goal: "Solve quadratic inequalities by relying on the parabola and its zeros.",
      blocks: [
        {
          html: `
            <p>A quadratic inequality is solved using the graph. Consider <span class="formula">x² − x − 6 &gt; 0</span>.</p>
            <ul class="list">
              <li>Find the zeros: <span class="formula">x² − x − 6 = 0</span> gives <i>x</i> = −2 and <i>x</i> = 3.</li>
              <li>The branches of the parabola point up (<i>a</i> = 1 &gt; 0).</li>
              <li>The graph is above the axis to the left of −2 and to the right of 3.</li>
            </ul>
            <div class="formula-line">x ∈ (−∞; −2) ∪ (3; +∞)</div>
            <p>If the sign is strict (&gt; or &lt;), the zeros are not included — round brackets.
            If it is non-strict (≥ or ≤), the zeros are included — square brackets.</p>
          `,
        },
        {
          caption: "y = x² − x − 6: above the axis when x < −2 and when x > 3.",
        },
        {
          title: "Let's solve x² − 5x + 6 < 0",
          steps: [
            "Find the zeros: <span class=\"formula\">x² − 5x + 6 = 0</span>, roots 2 and 3.",
            "Branches up, so the parabola is below the axis <b>between</b> the roots.",
            "Answer: <span class=\"formula\">x ∈ (2; 3)</span>.",
          ],
          final:
            "Remember: when a > 0 and the sign is “<”, the answer is between the roots; when “>”, it is outside.",
        },
      ],
      tasks: {
        "q7-t1": {
          prompt: "Solve the inequality <span class=\"formula\">x² − 4 ≤ 0</span>.",
          options: ["[−2; 2]", "(−2; 2)", "(−∞; −2] ∪ [2; +∞)", "[0; 4]"],
          hint: "The roots are −2 and 2, branches up, sign “≤” — take the interval between the roots, endpoints included.",
          explain:
            "The parabola is below or on the axis between the roots, including them: x ∈ [−2; 2].",
        },
        "q7-t2": {
          prompt: "Solve the inequality <span class=\"formula\">x² − 9 &gt; 0</span>.",
          options: ["(−3; 3)", "(−∞; −3) ∪ (3; +∞)", "[−3; 3]", "(−∞; −3] ∪ [3; +∞)"],
          hint: "Above the axis the parabola is outside the roots −3 and 3.",
          explain:
            "The sign is strict, so the roots are not included: (−∞; −3) ∪ (3; +∞).",
        },
        "q7-t3": {
          prompt: "Solve the inequality <span class=\"formula\">x² − 5x + 6 &lt; 0</span>.",
          options: ["(2; 3)", "(−∞; 2) ∪ (3; +∞)", "[2; 3]", "(−3; −2)"],
          hint: "Roots 2 and 3, branches up, sign “<”.",
          explain: "Below the axis the parabola is between the roots: x ∈ (2; 3).",
        },
        "q7-t4": {
          prompt:
            "How many integers are solutions of the inequality <span class=\"formula\">x² − 4 ≤ 0</span>?",
          hint: "The solutions are the interval [−2; 2]. List the integers.",
          explain: "The integer solutions are −2, −1, 0, 1, 2 — 5 in total.",
        },
        "q7-t5": {
          prompt:
            "For which x is the inequality <span class=\"formula\">x² + 1 &gt; 0</span> true?",
          options: ["for all x", "only for x > 1", "only for x < −1", "for no x"],
          hint: "x² is always at least zero. Add 1.",
          explain: "x² ≥ 0, so x² + 1 ≥ 1 > 0 for any x.",
        },
      },
      facts: [
        "First find the zeros, then look at the direction of the branches.",
        "When <i>a</i> &gt; 0: “<” — between the roots, “>” — outside.",
        "A strict sign means round brackets, a non-strict sign means square brackets.",
      ],
    },

    q8: {
      title: "Final practice",
      short: "Mixed problems from the whole topic",
      goal: "Check yourself: vertex, shifts, graphs and inequalities all mixed together.",
      blocks: [
        {
          html: `
            <p>Let's put everything together. Three formulas cover most of the problems:</p>
            <div class="formula-line">y = a(x − m)² + n &nbsp;·&nbsp; x₀ = −b/(2a) &nbsp;·&nbsp; y₀ = f(x₀)</div>
            <p>Remember the order of steps: direction of branches → vertex → zeros → sign on intervals.</p>
          `,
        },
      ],
      tasks: {
        "q8-t1": {
          prompt:
            "Find the vertex of the parabola <span class=\"formula\">y = −2(x + 1)² + 8</span>.",
          options: ["(−1; 8)", "(1; 8)", "(−1; −8)", "(2; 8)"],
          hint: "x + 1 = x − (−1), so m = −1.",
          explain: "m = −1, n = 8, the vertex is (−1; 8).",
        },
        "q8-t2": {
          prompt:
            "Which way do the branches of the parabola <span class=\"formula\">y = −2(x + 1)² + 8</span> point?",
          options: ["up", "down"],
          hint: "Look at the sign of a.",
          explain: "a = −2 < 0, branches down.",
        },
        "q8-t3": {
          prompt:
            "What is the maximum value of the function <span class=\"formula\">y = −2(x + 1)² + 8</span>?",
          hint: "Branches down means the maximum is at the vertex.",
          explain:
            "The vertex is (−1; 8), branches down, so the maximum value is 8.",
        },
        "q8-t4": {
          prompt:
            "Find the positive root of the equation <span class=\"formula\">x² − 9 = 0</span>.",
          hint: "x² = 9. Which numbers squared give 9?",
          explain: "x = 3 or x = −3. The positive root is 3.",
        },
        "q8-t5": {
          prompt:
            "Solve the equation <span class=\"formula\">x² − 5x + 6 = 0</span>. Write the smaller root in the answer.",
          hint: "The sum of the roots is 5, the product is 6.",
          explain: "The roots are 2 and 3. The smaller one is 2.",
        },
        "q8-t6": {
          prompt:
            "For which x is the inequality <span class=\"formula\">(x − 1)² ≤ 0</span> true?",
          options: ["x = 1", "x ≤ 1", "x ≥ 1", "for all x"],
          hint: "A square cannot be negative. When is it equal to zero?",
          explain:
            "A square is always ≥ 0, so (x − 1)² ≤ 0 only when (x − 1)² = 0, that is x = 1.",
        },
      },
      facts: [
        "The vertex, the shifts and the zeros are the three pillars of the whole topic.",
        "The direction of the branches is set by the sign of <i>a</i>.",
        "An inequality is solved from the graph: outside or between the roots.",
      ],
    },
  },
};
