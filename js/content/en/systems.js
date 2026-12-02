/**
 * English overlay for the topic "Systems of equations", Grade 9.
 */

export const systemsEn = {
  title: "Systems of equations",
  subtitle: "Substitution, elimination and what the graph means",
  description:
    "How to find a pair of numbers that satisfies two equations at the same time.",
  grade: "Grade 9",
  modules: {
    sy1: {
      title: "What it means to solve a system",
      short: "A pair of numbers and the intersection point",
      goal:
        "Understand that the solution of a system is a pair (x; y) that both equations share.",
      facts: [
        "The solution of a system is a shared pair (x; y).",
        "On a graph it is the point where the lines cross.",
        "You can always check a pair by substituting it.",
      ],
      blocks: [
        {
          html: `
            <p>A system
            <span class="formula">x + y = 5</span>,
            <span class="formula">x − y = 1</span>
            requires both equalities to hold at the same time.</p>
            <p class="mt-8">Add the equations: <span class="formula">2x = 6</span>, so
            <span class="formula">x = 3</span>. Then <span class="formula">y = 2</span>.
            The solution is the pair <span class="formula">(3; 2)</span>.</p>
            <p class="mt-8">On a graph each equation is a line. The solution of the system is the
            point where they cross.</p>
          `,
          q: "What is the solution of a system of two equations with two variables?",
          options: ["one number", "a pair of numbers (x; y)", "the sum of the equations"],
          explain: "The solution is a pair of values that makes both equations true.",
        },
        {
          title: "Let's solve the system y = x + 1, y = 3x − 3",
          steps: [
            `Since both expressions equal <i>y</i>, set them equal:
            <span class="formula">x + 1 = 3x − 3</span>.`,
            {
              html: `Rearrange: <span class="formula">4 = 2x</span>. Find <i>x</i>.`,
              ask: {
                label: "What is x?",
                placeholder: "For example: 2",
              },
            },
            {
              html: `Substitute <span class="formula">x = 2</span> into the first equation:
                <span class="formula">y = 2 + 1 = 3</span>. Write the pair.`,
              ask: {
                label: "Write the solution of the system",
                placeholder: "For example: x = 2, y = 3",
              },
            },
          ],
          final: "Check: (2; 3) also fits the second equation: 3 = 3 · 2 − 3.",
        },
      ],
      tasks: {
        "sy1-t1": {
          prompt: `Solve the system: <span class="formula">x + y = 7</span>, <span class="formula">x − y = 1</span>.`,
          hint: "Add the equations: 2x = 8.",
          explain: "2x = 8, x = 4; then y = 3. Answer: (4; 3).",
        },
        "sy1-t2": {
          prompt: `In the system <span class="formula">y = 2x</span>, <span class="formula">x + y = 9</span>
            find <i>x</i>.`,
          hint: "Substitute y = 2x into the second equation.",
          explain: "x + 2x = 9, so 3x = 9 and x = 3.",
        },
        "sy1-t3": {
          prompt: "What does the solution of a system mean on a graph?",
          options: [
            "the point where the graphs cross",
            "the origin",
            "a point on the x-axis",
          ],
          hint: "Both equations must hold at the same point.",
          explain: "The shared point of the graphs is the solution of the system.",
        },
        "sy1-t4": {
          prompt: `Solve the system: <span class="formula">x + y = 10</span>, <span class="formula">x − y = 4</span>.`,
          hint: "Add the equations to find x.",
          explain: "2x = 14, x = 7; y = 3. Answer: (7; 3).",
        },
      },
    },
    sy2: {
      title: "The substitution method",
      short: "Express and substitute",
      goal:
        "Get comfortable with substitution: express one variable and replace it in the second equation.",
      facts: [
        "Substitution removes one variable.",
        "Once you have found the first variable, get the second from the expression.",
        "Always check the answer in both equations.",
      ],
      blocks: [
        {
          html: `
            <p>If one variable is already expressed, for example <span class="formula">y = 2x</span>,
            we put that expression into the second equation in place of <i>y</i>.</p>
            <p class="mt-8">In the system <span class="formula">y = 2x</span>,
            <span class="formula">x + y = 9</span> we get
            <span class="formula">x + 2x = 9</span>, so <span class="formula">x = 3</span>.
            Then <span class="formula">y = 6</span>.</p>
          `,
        },
        {
          title: "Let's solve the system y = x − 2, 3x + y = 10",
          steps: [
            `Substitute <span class="formula">y = x − 2</span> into the second equation:
            <span class="formula">3x + (x − 2) = 10</span>.`,
            {
              html: `Simplify: <span class="formula">4x − 2 = 10</span>. Find <i>x</i>.`,
              ask: {
                label: "What is x?",
                placeholder: "For example: 3",
              },
            },
            {
              html: `Now <span class="formula">y = x − 2 = 1</span>. Write the pair.`,
              ask: {
                label: "Write the solution",
                placeholder: "For example: x = 3, y = 1",
              },
            },
          ],
          final: "Check: 3 · 3 + 1 = 10 — correct.",
        },
      ],
      tasks: {
        "sy2-t1": {
          prompt: `Solve the system: <span class="formula">y = 2x</span>, <span class="formula">x + y = 9</span>.`,
          hint: "Substitute y = 2x: x + 2x = 9.",
          explain: "3x = 9, x = 3; y = 6. Answer: (3; 6).",
        },
        "sy2-t2": {
          prompt: `In the system <span class="formula">y = x + 3</span>, <span class="formula">2x + y = 12</span>
            find <i>x</i>.`,
          hint: "Substitute y = x + 3: 2x + x + 3 = 12.",
          explain: "3x + 3 = 12, x = 3.",
        },
        "sy2-t3": {
          prompt: `Solve the system: <span class="formula">y = x − 2</span>, <span class="formula">3x + y = 10</span>.`,
          hint: "After substituting: 4x − 2 = 10.",
          explain: "x = 3, y = 1. Answer: (3; 1).",
        },
        "sy2-t4": {
          prompt: `Solve the system: <span class="formula">x = y + 4</span>, <span class="formula">2x + y = 20</span>.`,
          hint: "Substitute x = y + 4: 2(y + 4) + y = 20.",
          explain: "3y + 8 = 20, y = 4; x = 8. Answer: (8; 4).",
        },
      },
    },
    sy3: {
      title: "The elimination method",
      short: "Add to remove a variable",
      goal:
        "Learn to add or subtract equations so that one variable disappears.",
      facts: [
        "Adding removes a variable whose coefficients are opposite.",
        "Subtracting removes a variable whose coefficients are the same.",
        "After adding, solve the equation with one variable.",
      ],
      blocks: [
        {
          html: `
            <p>In the system <span class="formula">x + y = 7</span>,
            <span class="formula">x − y = 1</span> the coefficients of <i>y</i> are opposite.
            Add the equations: <span class="formula">2x = 8</span>, so <span class="formula">x = 4</span>,
            and <span class="formula">y = 3</span>.</p>
            <p class="mt-8">If the coefficients are the same, subtract the equations. The goal is to remove one
            variable.</p>
          `,
        },
        {
          title: "Let's solve the system 2x + y = 11, x − y = 1",
          steps: [
            `The coefficients of <i>y</i> are +1 and −1. Add the equations:
            <span class="formula">3x = 12</span>.`,
            {
              html: "Find x.",
              ask: {
                label: "What is x?",
                placeholder: "For example: 4",
              },
            },
            {
              html: `From the second equation <span class="formula">y = x − 1 = 3</span>. Write the pair.`,
              ask: {
                label: "Solution of the system",
                placeholder: "For example: x = 4, y = 3",
              },
            },
          ],
          final: "Check: 2 · 4 + 3 = 11 and 4 − 3 = 1.",
        },
      ],
      tasks: {
        "sy3-t1": {
          prompt: `Solve the system: <span class="formula">x + y = 7</span>, <span class="formula">x − y = 1</span>.`,
          hint: "Add the equations: 2x = 8.",
          explain: "x = 4, y = 3. Answer: (4; 3).",
        },
        "sy3-t2": {
          prompt: `Solve the system: <span class="formula">2x + y = 11</span>, <span class="formula">x − y = 1</span>.`,
          hint: "Add the equations: 3x = 12.",
          explain: "x = 4, y = 3. Answer: (4; 3).",
        },
        "sy3-t3": {
          prompt: `In the system <span class="formula">3x + y = 14</span>, <span class="formula">x − y = 2</span>
            find <i>x</i>.`,
          hint: "Add the equations: 4x = 16.",
          explain: "4x = 16, so x = 4.",
        },
        "sy3-t4": {
          prompt: `Solve the system: <span class="formula">5x + y = 18</span>, <span class="formula">x − y = 6</span>.`,
          hint: "Add the equations: 6x = 24.",
          explain: "x = 4; from the second equation y = 4 − 6 = −2. Answer: (4; −2).",
        },
      },
    },
    sy4: {
      title: "Systems with a quadratic equation",
      short: "Sum and product",
      goal:
        "Solve systems that turn into a quadratic equation after substitution.",
      facts: [
        "Substitution turns the system into an equation with one variable.",
        "Symmetric systems often give two swapped pairs.",
        "Check that you have not lost the second solution.",
      ],
      blocks: [
        {
          html: `
            <p>The system <span class="formula">x + y = 5</span>,
            <span class="formula">xy = 6</span> reduces to a quadratic equation.
            From the first, <span class="formula">y = 5 − x</span>; substitute:
            <span class="formula">x(5 − x) = 6</span>.</p>
            <p class="mt-8">We get <span class="formula">x² − 5x + 6 = 0</span>, with roots 2 and 3.
            The solution pairs are <span class="formula">(2; 3)</span> and <span class="formula">(3; 2)</span>.</p>
            <p class="mt-8">If the problem only cares about the set of numbers, the order does not matter.</p>
          `,
          q: "How many solutions does the system x + y = 5, xy = 6 have?",
          options: ["one", "two", "none"],
          explain: "You get two pairs: (2; 3) and (3; 2).",
        },
        {
          title: "Let's solve the system x + y = 7, xy = 12",
          steps: [
            `Express <span class="formula">y = 7 − x</span> and substitute:
            <span class="formula">x(7 − x) = 12</span>.`,
            {
              html: `We get <span class="formula">x² − 7x + 12 = 0</span>. Find the smaller root.`,
              ask: {
                label: "Smaller root",
                placeholder: "For example: 3",
              },
            },
            {
              html: `The other root is 4. Pairs: (3; 4) and (4; 3). Write both numbers separated by a comma.`,
              ask: {
                label: "Two numbers",
                placeholder: "For example: 3 and 4",
              },
            },
          ],
          final: "The numbers add up to 7 and multiply to 12 — 3 and 4 fit.",
        },
      ],
      tasks: {
        "sy4-t1": {
          prompt: `Solve the system: <span class="formula">x + y = 5</span>, <span class="formula">xy = 6</span>.
            In your answer give the two numbers.`,
          hint: "Substitute y = 5 − x and solve x² − 5x + 6 = 0.",
          explain: "The roots are 2 and 3. Pairs (2; 3) and (3; 2), the numbers are 2 and 3.",
        },
        "sy4-t2": {
          prompt:
            "The sum of two numbers is 7 and their product is 12. Find the smaller number.",
          hint: "The numbers are the roots of t² − 7t + 12 = 0.",
          explain: "The roots are 3 and 4, so the smaller number is 3.",
        },
        "sy4-t3": {
          prompt: `Solve the system: <span class="formula">x + y = 9</span>, <span class="formula">xy = 20</span>.
            In your answer give the two numbers.`,
          hint: "The numbers are the roots of t² − 9t + 20 = 0.",
          explain: "The roots are 4 and 5. The pairs (4; 5) and (5; 4) fit.",
        },
        "sy4-t4": {
          prompt: `Solve the system: <span class="formula">x − y = 1</span>, <span class="formula">xy = 12</span>.
            In your answer give the pair where both numbers are positive.`,
          hint: "Express x = y + 1: (y + 1)y = 12.",
          explain: "y² + y − 12 = 0, y = 3 or y = −4. The positive pair is (4; 3).",
        },
      },
    },
    sy5: {
      title: "Word problems",
      short: "Turning the words into a system",
      goal: "Build a system from a word problem and check that the answer makes sense.",
      facts: [
        "Two unknowns almost always mean two equations.",
        "Sum and difference are a classic pair of conditions.",
        "After solving, check the story, not just the equations.",
      ],
      blocks: [
        {
          html: `
            <p>Word problems almost always have two unknowns and two conditions. For example: "The sum of two numbers
            is 20 and their difference is 4." Let's call the numbers <i>x</i> and <i>y</i>:</p>
            <p class="mt-8"><span class="formula">x + y = 20</span>,
            <span class="formula">x − y = 4</span>. Adding gives
            <span class="formula">2x = 24</span>, so the numbers are 12 and 8.</p>
          `,
        },
        {
          title: "Sum 20, difference 4",
          steps: [
            `Let's build the system: <span class="formula">x + y = 20</span>,
            <span class="formula">x − y = 4</span>.`,
            {
              html: "Add the equations and find the larger number.",
              ask: {
                label: "Larger number",
                placeholder: "For example: 12",
              },
            },
            {
              html: "The smaller number is 8. Write the pair.",
              ask: {
                label: "Both numbers",
                placeholder: "For example: 8 and 12",
              },
            },
          ],
          final: "Check: 12 + 8 = 20, 12 − 8 = 4.",
        },
      ],
      tasks: {
        "sy5-t1": {
          prompt: "The sum of two numbers is 20 and their difference is 4. Find the numbers.",
          hint: "x + y = 20, x − y = 4.",
          explain: "2x = 24, x = 12; y = 8. The numbers are 8 and 12.",
        },
        "sy5-t2": {
          prompt:
            "The sum of two numbers is 30, and one is 6 more than the other. Find the smaller number.",
          hint: "x + (x + 6) = 30.",
          explain: "2x + 6 = 30, x = 12. The smaller number is 12.",
        },
        "sy5-t3": {
          prompt:
            `Which system describes the problem: "The sum of the numbers is 15 and their difference is 3"?`,
          options: [
            "x + y = 15, x − y = 3",
            "x + y = 3, x − y = 15",
            "xy = 15, x − y = 3",
          ],
          hint: "The sum is x + y, the difference is x − y.",
          explain: "The conditions directly give the system x + y = 15, x − y = 3.",
        },
        "sy5-t4": {
          prompt:
            "Two numbers add up to 17 and their difference is 5. Find the numbers.",
          hint: "Add the equations of the system.",
          explain: "2x = 22, x = 11; y = 6. The numbers are 6 and 11.",
        },
      },
    },
    sy6: {
      title: "OGE practice",
      short: "Systems in exam format",
      goal: "Practise all the solving methods on mixed problems.",
      facts: [
        "The method is chosen by the look of the system.",
        "Check the answer pair by substituting it.",
        "In a word problem the meaning of the numbers matters.",
      ],
      blocks: [
        {
          html: `
            <p>The choice of method depends on the type of system:</p>
            <p class="mt-8">• a variable is already expressed — <b>substitution</b>;</p>
            <p>• the coefficients are opposite — <b>elimination</b>;</p>
            <p>• sum and product — <b>quadratic equation</b>.</p>
            <p class="mt-8">Write the answer as a pair and check it in both equations.</p>
          `,
        },
        {
          title: "Let's solve the system 3x − y = 5, x + 2y = 4",
          steps: [
            `Express <span class="formula">y = 3x − 5</span> and substitute:
            <span class="formula">x + 2(3x − 5) = 4</span>.`,
            {
              html: `Simplify: <span class="formula">7x − 10 = 4</span>. Find x.`,
              ask: {
                label: "What is x?",
                placeholder: "For example: 2",
              },
            },
            {
              html: `Then <span class="formula">y = 3 · 2 − 5 = 1</span>. Write the pair.`,
              ask: {
                label: "Solution of the system",
                placeholder: "For example: x = 2, y = 1",
              },
            },
          ],
          final: "Check: 3 · 2 − 1 = 5 and 2 + 2 · 1 = 4.",
        },
      ],
      tasks: {
        "sy6-t1": {
          prompt: `Solve the system: <span class="formula">3x − y = 5</span>, <span class="formula">x + 2y = 4</span>.`,
          hint: "Express y = 3x − 5 and substitute it into the second equation.",
          explain: "7x = 14, x = 2; y = 1. Answer: (2; 1).",
        },
        "sy6-t2": {
          prompt: `Solve the system: <span class="formula">x + y = 12</span>, <span class="formula">x − y = 2</span>.`,
          hint: "Add the equations.",
          explain: "2x = 14, x = 7; y = 5. Answer: (7; 5).",
        },
        "sy6-t3": {
          prompt: `In the system <span class="formula">2x + y = 13</span>, <span class="formula">x − y = 2</span>
            find <i>x</i>.`,
          hint: "Add the equations: 3x = 15.",
          explain: "3x = 15, x = 5.",
        },
        "sy6-t4": {
          prompt: "Which pair is the solution of the system x + y = 8, x − y = 2?",
          options: ["(3; 5)", "(5; 3)", "(8; 2)", "(4; 4)"],
          hint: "Add the equations and check the pair.",
          explain: "x = 5, y = 3. Check: 5 + 3 = 8, 5 − 3 = 2.",
        },
        "sy6-t5": {
          prompt:
            "The sum of two numbers is 25 and their product is 144. Find the numbers.",
          hint: "The numbers are the roots of t² − 25t + 144 = 0.",
          explain: "The roots are 9 and 16. Check: 9 + 16 = 25, 9 · 16 = 144.",
        },
      },
    },
  },
};
