/**
 * Topic "Solving problems with systems of equations", Grade 9.
 * English overlay: text only, answers and ids come from the base course.
 */

export const appliedEn = {
  title: "Solving problems with systems of equations",
  subtitle: "Text → equations → answer",
  description:
    "How to name the unknowns, turn a word problem into a system and solve it — from sums and products to areas, motion and OGE problems.",
  grade: "Grade 9",
  modules: {
    ap1: {
      title: "From text to a system",
      short: "Two unknowns — two equations",
      goal:
        "Learn to name the unknowns and turn two conditions of a problem into two equations.",
      blocks: [
        {
          html: `
            <p>A word problem almost always has two unknowns and two conditions.
            Let us call the unknowns <i>x</i> and <i>y</i> — each condition gives one equation.</p>
            <p class="mt-8">For example: “The sum of two numbers is 20, and their difference is 4”.
            The first condition is the sum: <span class="formula">x + y = 20</span>.
            The second is the difference: <span class="formula">x − y = 4</span>.</p>
            <p class="mt-8">Add the equations: <span class="formula">2x = 24</span>, so
            <i>x</i> = 12 and <i>y</i> = 8. Check: 12 + 8 = 20, 12 − 8 = 4.</p>
          `,
          check: {
            q: "How many equations do you need if a problem has two unknowns?",
            options: ["one", "two", "three"],
            explain:
              "Each independent condition gives one equation. Two unknowns — two equations.",
          },
        },
        {
          title: "Sum 18, difference 4",
          steps: [
            `Let the numbers be <i>x</i> and <i>y</i>. We get the system:
            <span class="formula">x + y = 18</span>, <span class="formula">x − y = 4</span>.`,
            {
              html: `Add the equations: <span class="formula">2x = 22</span>. Find <i>x</i>.`,
              ask: {
                label: "The larger number",
                placeholder: "For example: 11",
              },
            },
            {
              html: "The second number is 7. Write both numbers.",
              ask: {
                label: "Both numbers",
                placeholder: "For example: 7 and 11",
              },
            },
          ],
          final: "Check: 11 + 7 = 18, 11 − 7 = 4. Everything fits.",
        },
      ],
      tasks: {
        "ap1-t1": {
          prompt: "The sum of two numbers is 25, and their difference is 7. Find the numbers.",
          hint: "Write the system x + y = 25, x − y = 7 and add the equations.",
          explain: "2x = 32, x = 16; y = 9. The numbers are 9 and 16.",
        },
        "ap1-t2": {
          prompt:
            "The sum of two numbers is 34, and one is 8 more than the other. Find the smaller number.",
          hint: "Let the smaller number be x; then the larger one is x + 8.",
          explain: "x + (x + 8) = 34, 2x = 26, x = 13. The smaller number is 13.",
        },
        "ap1-t3": {
          prompt:
            "Which system describes the problem: “The sum of two numbers is 12, and the first is 3 more than the second”?",
          options: [
            "x + y = 12, x − y = 3",
            "x + y = 3, x − y = 12",
            "xy = 12, x − y = 3",
          ],
          hint: "The sum is x + y, and “3 more” means x − y = 3.",
          explain: "The conditions directly give the system x + y = 12, x − y = 3.",
        },
        "ap1-t4": {
          prompt: "The sum of two numbers is 40, and their difference is 10. Find the larger number.",
          hint: "Add the equations x + y = 40 and x − y = 10.",
          explain: "2x = 50, x = 25; the smaller number is 15.",
        },
      },
      facts: [
        "Two unknowns need two independent conditions.",
        "Sums and differences are easy to solve by addition.",
        "After solving, check the numbers against the problem text.",
      ],
    },
    ap2: {
      title: "Sum and product",
      short: "A symmetric system and a quadratic equation",
      goal:
        "Solve systems of the form x + y = S, xy = P with a quadratic equation and find both pairs.",
      blocks: [
        {
          html: `
            <p>If the sum <span class="formula">x + y = S</span> and the product
            <span class="formula">xy = P</span> are known, the numbers are the roots of
            <span class="formula">t² − St + P = 0</span>.</p>
            <p class="mt-8">For example, <span class="formula">x + y = 9</span>,
            <span class="formula">xy = 20</span>. The equation is
            <span class="formula">t² − 9t + 20 = 0</span>, with roots 4 and 5.
            The solution pairs are <span class="formula">(4; 5)</span> and <span class="formula">(5; 4)</span>.</p>
            <p class="mt-8">If only the set of numbers matters, the order can be ignored.</p>
          `,
          check: {
            q: "How many solution pairs does the system x + y = 9, xy = 20 have?",
            options: ["one", "two", "none"],
            explain: "The roots 4 and 5 give two pairs: (4; 5) and (5; 4).",
          },
        },
        {
          title: "Solve the system x + y = 11, xy = 30",
          steps: [
            `Write the quadratic equation:
            <span class="formula">t² − 11t + 30 = 0</span>.`,
            {
              html: "Find the smaller root of the equation.",
              ask: {
                label: "The smaller root",
                placeholder: "For example: 5",
              },
            },
            {
              html: "The second root is 6. Write both numbers.",
              ask: {
                label: "Two numbers",
                placeholder: "For example: 5 and 6",
              },
            },
          ],
          final: "The sum is 11 and the product is 30 — 5 and 6 fit.",
        },
      ],
      tasks: {
        "ap2-t1": {
          prompt: "The sum of two numbers is 8, and their product is 15. Find the numbers.",
          hint: "Solve the equation t² − 8t + 15 = 0.",
          explain: "The roots are 3 and 5. The pairs are (3; 5) and (5; 3).",
        },
        "ap2-t2": {
          prompt:
            "The sum of two numbers is 13, and their product is 36. Find the smaller number.",
          hint: "The numbers are the roots of t² − 13t + 36 = 0.",
          explain: "The roots are 4 and 9, so the smaller number is 4.",
        },
        "ap2-t3": {
          prompt:
            "The difference of two numbers is 2, and their product is 15. Find the positive pair (the larger number first).",
          hint: "Let the smaller number be y; then x = y + 2.",
          explain:
            "y(y + 2) = 15, y² + 2y − 15 = 0, y = 3. The positive pair is (5; 3).",
        },
        "ap2-t4": {
          prompt:
            "The sum of two numbers is 7, and the sum of their squares is 25. Find the smaller number.",
          hint: "Use x² + y² = (x + y)² − 2xy.",
          explain: "25 = 49 − 2xy, so xy = 12. The numbers are 3 and 4; the smaller one is 3.",
        },
        "ap2-t5": {
          prompt: "Which equation helps solve the system x + y = 7, xy = 10?",
          options: ["t² − 7t + 10 = 0", "t² + 7t + 10 = 0", "t² − 10t + 7 = 0"],
          hint: "The sum gives the coefficient of t, and the product gives the constant term.",
          explain: "The numbers are the roots of t² − 7t + 10 = 0.",
        },
      },
      facts: [
        "Sum and product are Vieta's theorem.",
        "t² − St + P = 0 gives both numbers.",
        "A symmetric system usually has two swapped pairs.",
      ],
    },
    ap3: {
      title: "Area and geometry",
      short: "The sides of a rectangle from its perimeter and area",
      goal:
        "Build a system from the perimeter and area of a rectangle and find its sides.",
      blocks: [
        {
          html: `
            <p>For a rectangle with sides <i>x</i> and <i>y</i>, the perimeter is
            <span class="formula">2(x + y)</span> and the area is <span class="formula">xy</span>.</p>
            <p class="mt-8">Let the perimeter be 26 and the area 40. Then
            <span class="formula">x + y = 13</span> and <span class="formula">xy = 40</span>.
            Solve <span class="formula">t² − 13t + 40 = 0</span>: the roots are 5 and 8.</p>
            <p class="mt-8">The sides of the rectangle are 5 and 8. The order of the sides does not matter.</p>
          `,
          check: {
            q: "The perimeter of a rectangle is 26. What is the sum of two adjacent sides?",
            options: ["13", "26", "40"],
            explain: "The perimeter is 2(x + y) = 26, so x + y = 13.",
          },
        },
        {
          title: "Perimeter 26, area 40",
          steps: [
            `Write the system: <span class="formula">x + y = 13</span>,
            <span class="formula">xy = 40</span>.`,
            {
              html: `Solve the equation <span class="formula">t² − 13t + 40 = 0</span>.
              Find the smaller side.`,
              ask: {
                label: "The smaller side",
                placeholder: "For example: 5",
              },
            },
            {
              html: "The second side is 8. Write both sides.",
              ask: {
                label: "The sides",
                placeholder: "For example: 5 and 8",
              },
            },
          ],
          final: "Check: 2 · (5 + 8) = 26, 5 · 8 = 40.",
        },
      ],
      tasks: {
        "ap3-t1": {
          prompt: "The perimeter of a rectangle is 24, and its area is 35. Find its sides.",
          hint: "The sum of the sides is 12 and the product is 35. Solve t² − 12t + 35 = 0.",
          explain: "The roots are 5 and 7. The sides are 5 and 7.",
        },
        "ap3-t2": {
          prompt: "The perimeter of a rectangle is 30, and its area is 56. Find the smaller side.",
          hint: "The sum of the sides is 15 and the product is 56.",
          explain: "t² − 15t + 56 = 0, the roots are 7 and 8. The smaller side is 7.",
        },
        "ap3-t3": {
          prompt:
            "Which system describes a rectangle with a perimeter of 20 and an area of 24?",
          options: [
            "x + y = 10, xy = 24",
            "x + y = 20, xy = 24",
            "2x + 2y = 10, xy = 24",
          ],
          hint: "The perimeter is 2(x + y) = 20, so x + y = 10.",
          explain: "We get x + y = 10 and xy = 24.",
        },
        "ap3-t4": {
          prompt:
            "A rectangular plot has a perimeter of 34 m and an area of 60 m². Find its sides.",
          hint: "The sum of the sides is 17 and the product is 60.",
          explain: "t² − 17t + 60 = 0, the roots are 5 and 12. The sides are 5 m and 12 m.",
        },
      },
      facts: [
        "The perimeter gives the sum of the sides; the area gives the product.",
        "The sides of the rectangle are the roots of a quadratic equation.",
        "Do not forget the units in the answer.",
      ],
    },
    ap4: {
      title: "Motion",
      short: "Speeds, time and distance",
      goal:
        "Build a system from a motion problem and find the speeds of the participants.",
      blocks: [
        {
          html: `
            <p>When two objects move towards each other, their speeds add up:
            <span class="formula">v₁ + v₂ = S / t</span>.</p>
            <p class="mt-8">Two cyclists left two towns 36 km apart and met after 2 hours.
            One was riding 2 km/h faster. Then <span class="formula">v₁ + v₂ = 18</span> and
            <span class="formula">v₁ − v₂ = 2</span>.</p>
            <p class="mt-8">Adding gives <span class="formula">2v₁ = 20</span>,
            that is 10 km/h and 8 km/h.</p>
          `,
          check: {
            q: "Two objects approach each other at 7 km/h and 5 km/h. At what speed are they getting closer?",
            options: ["2 km/h", "12 km/h", "35 km/h"],
            explain: "When moving towards each other, the speeds add up: 7 + 5 = 12 km/h.",
          },
        },
        {
          title: "36 km, meeting after 2 hours",
          steps: [
            `Write the system: <span class="formula">v₁ + v₂ = 18</span>,
            <span class="formula">v₁ − v₂ = 2</span>.`,
            {
              html: "Add the equations and find the larger speed.",
              ask: {
                label: "The larger speed, km/h",
                placeholder: "For example: 10",
              },
            },
            {
              html: "The second speed is 8 km/h. Write both speeds.",
              ask: {
                label: "Both speeds",
                placeholder: "For example: 8 and 10",
              },
            },
          ],
          final: "Check: 10 + 8 = 18 km/h, and in 2 hours together they covered 36 km.",
        },
      ],
      tasks: {
        "ap4-t1": {
          prompt:
            "Two cyclists rode towards each other from towns 30 km apart and met after 1.5 hours. One speed is 4 km/h greater. Find both speeds.",
          hint: "The sum of the speeds is 30 : 1.5 = 20, and the difference is 4.",
          explain: "v₁ + v₂ = 20, v₁ − v₂ = 4. The speeds are 12 km/h and 8 km/h.",
        },
        "ap4-t2": {
          prompt:
            "Two pedestrians walked towards each other and met after 3 hours. The distance between them was 27 km, and one speed is 1 km/h greater. Find the larger speed.",
          hint: "The sum of the speeds is 27 : 3 = 9, and the difference is 1.",
          explain: "2v₁ = 10, v₁ = 5 km/h; the second speed is 4 km/h.",
        },
        "ap4-t3": {
          prompt:
            "Two objects approach each other: the distance is 18 km, they meet after 2 hours, and the first speed is 1 km/h greater. Which system fits?",
          options: [
            "v₁ + v₂ = 9, v₁ − v₂ = 1",
            "v₁ + v₂ = 18, v₁ − v₂ = 1",
            "v₁ − v₂ = 9, v₁ + v₂ = 1",
          ],
          hint: "The sum of the speeds equals the distance divided by the time.",
          explain: "18 : 2 = 9, so v₁ + v₂ = 9 and v₁ − v₂ = 1.",
        },
        "ap4-t4": {
          prompt:
            "A boat travelled 48 km downstream in 3 hours and 48 km upstream in 4 hours. Find the boat's own speed and the speed of the current. Put the boat's speed first and the current second.",
          hint: "Downstream the speed is 48 : 3 = 16, upstream it is 48 : 4 = 12.",
          explain:
            "v + c = 16, v − c = 12. The boat's own speed is 14 km/h and the current is 2 km/h.",
        },
      },
      facts: [
        "When moving towards each other, speeds add up.",
        "Downstream the speed is the boat's speed plus the current.",
        "Check the answer against the time and distance.",
      ],
    },
    ap5: {
      title: "OGE practice",
      short: "Mixed problems in exam format",
      goal:
        "Apply systems of equations to OGE problems: numbers, areas, motion and quadratic systems.",
      blocks: [
        {
          html: `
            <p>How to work through a word problem:</p>
            <p class="mt-8">1. Name the unknowns and write down what they mean.</p>
            <p>2. Turn each condition into an equation.</p>
            <p>3. Solve the system in the most convenient way.</p>
            <p>4. Check the answer against the meaning of the problem and write it with units.</p>
          `,
        },
        {
          title: "Sum 15, product 54",
          steps: [
            `Write the system: <span class="formula">x + y = 15</span>,
            <span class="formula">xy = 54</span>.`,
            {
              html: `Solve the equation <span class="formula">t² − 15t + 54 = 0</span>.
              Find the smaller root.`,
              ask: {
                label: "The smaller number",
                placeholder: "For example: 6",
              },
            },
            {
              html: "The second number is 9. Write both numbers.",
              ask: {
                label: "Two numbers",
                placeholder: "For example: 6 and 9",
              },
            },
          ],
          final: "Check: 6 + 9 = 15, 6 · 9 = 54.",
        },
      ],
      tasks: {
        "ap5-t1": {
          prompt: "The sum of two numbers is 17, and their product is 72. Find the numbers.",
          hint: "Solve t² − 17t + 72 = 0.",
          explain: "The roots are 8 and 9. The pairs are (8; 9) and (9; 8).",
        },
        "ap5-t2": {
          prompt: "The perimeter of a rectangle is 46, and its area is 120. Find the smaller side.",
          hint: "The sum of the sides is 23 and the product is 120.",
          explain: "t² − 23t + 120 = 0, the roots are 8 and 15. The smaller side is 8.",
        },
        "ap5-t3": {
          prompt:
            "The difference of two numbers is 3, and their product is 40. Find the positive pair (the larger number first).",
          hint: "Let the smaller number be y; then x = y + 3.",
          explain: "y(y + 3) = 40, y² + 3y − 40 = 0, y = 5. The pair is (8; 5).",
        },
        "ap5-t4": {
          prompt:
            "The sum of two numbers is 9, and the sum of their squares is 41. Find the smaller number.",
          hint: "x² + y² = (x + y)² − 2xy.",
          explain: "41 = 81 − 2xy, xy = 20. The numbers are 4 and 5; the smaller one is 4.",
        },
        "ap5-t5": {
          prompt:
            "Which system matches the problem: “The sum of two numbers is 14, and the sum of their squares is 100”?",
          options: [
            "x + y = 14, x² + y² = 100",
            "x + y = 100, x² + y² = 14",
            "xy = 14, x² + y² = 100",
          ],
          hint: "The sum is x + y, and the sum of squares is x² + y².",
          explain: "The conditions directly give x + y = 14 and x² + y² = 100.",
        },
      },
      facts: [
        "Name the unknowns first, then build the equations.",
        "Sum and product lead to a quadratic equation.",
        "The answer must make sense: lengths and speeds are positive.",
      ],
    },
  },
};
