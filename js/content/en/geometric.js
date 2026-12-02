/**
 * Topic "Geometric progression", Grade 9 (English overlay).
 */

export const geometricEn = {
  title: "Geometric progression",
  subtitle: "The common ratio, powers and the infinite sum",
  description:
    "Sequences in which each next number is obtained by multiplying by the same number.",
  grade: "Grade 9",
  modules: {
    ge1: {
      title: "The common ratio",
      short: "How many times each term grows",
      goal: "Find the common ratio and continue a geometric progression.",
      facts: [
        "q = bₙ₊₁ / bₙ.",
        "q can be a fraction or negative.",
        "A geometric progression changes by a constant factor.",
      ],
      blocks: [
        {
          html: `
            <p>A geometric progression is a sequence in which each next term is obtained
            by multiplying the previous one by the same number <i>q</i> — the <b>common ratio</b>.</p>
            <p class="mt-8">For example: <span class="formula">2, 6, 18, 54, …</span>. Here
            <span class="formula">q = 6 / 2 = 3</span>.</p>
            <p class="mt-8">The common ratio can be a fraction or negative:
            <span class="formula">16, 8, 4, 2, …</span> — <span class="formula">q = 1/2</span>;
            <span class="formula">3, −6, 12, −24, …</span> — <span class="formula">q = −2</span>.</p>
          `,
          q: "What is the common ratio of the progression 2, 6, 18, …?",
          options: ["2", "3", "4"],
          explain: "q = 6 / 2 = 3.",
        },
        {
          title: "Let's continue 3, 12, 48, …",
          steps: [
            `The common ratio: <span class="formula">q = 12 / 3 = 4</span>.`,
            {
              html: "Multiply 48 by 4.",
              ask: {
                label: "Next term",
                placeholder: "For example: 192",
              },
            },
          ],
          final: "Each term is 4 times bigger than the previous one.",
        },
      ],
      tasks: {
        "ge1-t1": {
          prompt: "Find the common ratio of the progression 2, 6, 18, …",
          hint: "Divide the second term by the first.",
          explain: "q = 6 / 2 = 3.",
        },
        "ge1-t2": {
          prompt: "Continue the progression 1, 4, 16, … What will the fourth term be?",
          hint: "q = 4.",
          explain: "16 · 4 = 64.",
        },
        "ge1-t3": {
          prompt: "Which sequence is a geometric progression?",
          options: ["2, 4, 6, 8", "3, 9, 27, 81", "1, 4, 9, 16"],
          hint: "Check whether the ratio of neighbouring terms is the same.",
          explain: "3, 9, 27, 81: each number is multiplied by 3.",
        },
        "ge1-t4": {
          prompt:
            "In a geometric progression b₁ = 5, q = 2. Find b₄.",
          hint: "b₄ = b₁ · q³.",
          explain: "b₄ = 5 · 2³ = 40.",
        },
      },
    },
    ge2: {
      title: "The n-th term formula",
      short: "bₙ = b₁ · qⁿ⁻¹",
      goal: "Find any term of a geometric progression using a power.",
      facts: [
        "bₙ = b₁ · qⁿ⁻¹.",
        "The exponent is one less than the term number.",
        "From two terms you can find q.",
      ],
      blocks: [
        {
          html: `
            <p>To get from the first term to the n-th, you need to multiply by <i>q</i> exactly
            <span class="formula">n − 1</span> times:</p>
            <p class="mt-8"><span class="formula">bₙ = b₁ · qⁿ⁻¹</span>.</p>
            <p class="mt-8">For example, <span class="formula">b₁ = 3</span>,
            <span class="formula">q = 2</span>: <span class="formula">b₅ = 3 · 2⁴ = 48</span>.</p>
          `,
        },
        {
          title: "Let's find b₆ when b₁ = 2, q = 3",
          steps: [
            `Substitute: <span class="formula">b₆ = 2 · 3⁵</span>.`,
            {
              html: `Calculate the power: <span class="formula">3⁵ = 243</span>. Find b₆.`,
              ask: {
                label: "What is b₆?",
                placeholder: "For example: 486",
              },
            },
          ],
          final: "2 · 243 = 486. From the first term to the sixth there are five multiplications.",
        },
      ],
      tasks: {
        "ge2-t1": {
          prompt: "b₁ = 3, q = 2. Find b₅.",
          hint: "b₅ = 3 · 2⁴.",
          explain: "b₅ = 3 · 16 = 48.",
        },
        "ge2-t2": {
          prompt: "b₁ = 81, q = 1/3. Find b₄.",
          hint: "b₄ = 81 · (1/3)³.",
          explain: "b₄ = 81 / 27 = 3.",
        },
        "ge2-t3": {
          prompt: "Which formula gives the n-th term of a geometric progression?",
          options: ["bₙ = b₁ + (n − 1)q", "bₙ = b₁ · qⁿ⁻¹", "bₙ = b₁ · n · q"],
          hint: "Each step is a multiplication by q.",
          explain: "Correct: bₙ = b₁ · qⁿ⁻¹.",
        },
        "ge2-t4": {
          prompt:
            "b₁ = 2, b₄ = 54. Find q if q > 0.",
          hint: "b₄ = b₁ · q³, so q³ = 27.",
          explain: "q³ = 27, q = 3.",
        },
      },
    },
    ge3: {
      title: "Sum of the first n terms",
      short: "The sum formula",
      goal: "Calculate the sum of a geometric progression using the formula.",
      facts: [
        "Sₙ = b₁ · (qⁿ − 1) / (q − 1).",
        "When q = 1 all terms are equal, and the sum is b₁ · n.",
        "You can check the sum by adding a few terms directly.",
      ],
      blocks: [
        {
          html: `
            <p>The sum of the first <i>n</i> terms when <span class="formula">q ≠ 1</span>:</p>
            <p class="mt-8"><span class="formula">Sₙ = b₁ · (qⁿ − 1) / (q − 1)</span>.</p>
            <p class="mt-8">For example, <span class="formula">1 + 2 + 4 + 8 + 16</span>:
            <span class="formula">S₅ = 1 · (2⁵ − 1) / (2 − 1) = 31</span>.</p>
          `,
        },
        {
          title: "Sum of the first 4 terms: b₁ = 3, q = 2",
          steps: [
            `Substitute: <span class="formula">S₄ = 3 · (2⁴ − 1) / (2 − 1)</span>.`,
            {
              html: `Calculate: <span class="formula">3 · 15</span>. Find the sum.`,
              ask: {
                label: "What is the sum?",
                placeholder: "For example: 45",
              },
            },
          ],
          final: "Check: 3 + 6 + 12 + 24 = 45.",
        },
      ],
      tasks: {
        "ge3-t1": {
          prompt: "Find the sum of the first 5 terms of the progression 1, 2, 4, …",
          hint: "S₅ = (2⁵ − 1) / (2 − 1).",
          explain: "S₅ = 32 − 1 = 31.",
        },
        "ge3-t2": {
          prompt: "b₁ = 3, q = 2. Find the sum of the first 4 terms.",
          hint: "S₄ = 3 · (2⁴ − 1) / (2 − 1).",
          explain: "S₄ = 3 · 15 = 45.",
        },
        "ge3-t3": {
          prompt: "Which formula is used to find the sum of a geometric progression when q ≠ 1?",
          options: [
            "Sₙ = b₁ · (qⁿ − 1) / (q − 1)",
            "Sₙ = (b₁ + bₙ) · n / 2",
            "Sₙ = b₁ · qⁿ",
          ],
          hint: "The sum is connected to a power of q.",
          explain: "The correct formula is: Sₙ = b₁ · (qⁿ − 1) / (q − 1).",
        },
        "ge3-t4": {
          prompt:
            "b₁ = 2, q = 3. Find the sum of the first 3 terms.",
          hint: "The terms: 2, 6, 18.",
          explain: "2 + 6 + 18 = 26.",
        },
      },
    },
    ge4: {
      title: "The infinite sum",
      short: "When a progression fades away",
      goal: "Understand when an infinite sum exists and how to calculate it.",
      facts: [
        "An infinite sum exists when |q| < 1.",
        "S = b₁ / (1 − q).",
        "The closer q is to zero, the faster the progression fades.",
      ],
      blocks: [
        {
          html: `
            <p>If <span class="formula">|q| &lt; 1</span>, the terms of the progression get smaller and smaller,
            and the infinite sum converges:</p>
            <p class="mt-8"><span class="formula">S = b₁ / (1 − q)</span>.</p>
            <p class="mt-8">For example, <span class="formula">1 + 1/2 + 1/4 + 1/8 + … = 1 / (1 − 1/2) = 2</span>.</p>
            <p class="mt-8">If <span class="formula">|q| ≥ 1</span>, the sum of an infinite progression
            does not exist — the terms do not fade away.</p>
          `,
          q: "For which q does an infinite sum exist?",
          options: ["|q| > 1", "|q| < 1", "q = 1"],
          explain: "Convergence happens only when |q| < 1.",
        },
        {
          title: "Let's find the sum 8 + 4 + 2 + 1 + …",
          steps: [
            `The common ratio: <span class="formula">q = 4 / 8 = 1/2</span>.`,
            {
              html: `Apply the formula: <span class="formula">S = 8 / (1 − 1/2) = 8 / (1/2)</span>.`,
              ask: {
                label: "What is the sum?",
                placeholder: "For example: 16",
              },
            },
          ],
          final: "8 + 4 + 2 + 1 + 1/2 + … = 16.",
        },
      ],
      tasks: {
        "ge4-t1": {
          prompt: "Find the sum of the infinite progression 1 + 1/2 + 1/4 + …",
          hint: "b₁ = 1, q = 1/2.",
          explain: "S = 1 / (1 − 1/2) = 2.",
        },
        "ge4-t2": {
          prompt: "b₁ = 6, q = 1/3. Find the sum of the infinite progression.",
          hint: "S = 6 / (1 − 1/3).",
          explain: "S = 6 / (2/3) = 9.",
        },
        "ge4-t3": {
          prompt: "For which progression does an infinite sum exist?",
          options: ["2, 4, 8, …", "1, 1/2, 1/4, …", "3, 9, 27, …"],
          hint: "You need |q| < 1.",
          explain: "In the progression 1, 1/2, 1/4, … the common ratio is 1/2, so the sum converges.",
        },
        "ge4-t4": {
          prompt:
            "An infinite geometric progression: b₁ = 4, q = 1/2. Find the sum.",
          hint: "S = 4 / (1 − 1/2).",
          explain: "S = 4 / (1/2) = 8.",
        },
      },
    },
    ge5: {
      title: "OGE practice",
      short: "Progressions in problems",
      goal: "Apply geometric progression formulas to practical problems.",
      facts: [
        "Growth and decline percentages are the common ratio of a progression.",
        "An increase of 10% means a multiplier of 1.1.",
        "A decrease of 20% means a multiplier of 0.8.",
      ],
      blocks: [
        {
          html: `
            <p>In problems, look for repeated multiplication: “twice as many every day”,
            “10% more every month”, “half each time”.</p>
            <p class="mt-8">If a quantity increases by 10%, the multiplier is 1.1;
            if it decreases by 10%, it is 0.9. That is the common ratio of the progression.</p>
          `,
        },
        {
          title: "The number of bacteria doubles every hour",
          steps: [
            `Start: 100 bacteria. After one hour — 200, after two — 400. This is a progression
            with <span class="formula">b₁ = 100</span>, <span class="formula">q = 2</span>.`,
            {
              html: "How many bacteria will there be after 4 hours?",
              ask: {
                label: "Number of bacteria",
                placeholder: "For example: 1600",
              },
            },
          ],
          final: "After 4 hours: 100 · 2⁴ = 1600.",
        },
      ],
      tasks: {
        "ge5-t1": {
          prompt:
            "In the first hour there are 100 bacteria, and every following hour their number doubles. How many will there be after 4 hours?",
          hint: "b₅ = 100 · 2⁴ if you count the first hour as the first term.",
          explain: "100 · 16 = 1600.",
        },
        "ge5-t2": {
          prompt:
            "A product becomes 10% more expensive every year. How much will it cost in 2 years if it costs 1000 roubles now?",
          hint: "The multiplier is 1.1. Over two years — 1000 · 1.1².",
          explain: "1000 · 1.21 = 1210 roubles.",
        },
        "ge5-t3": {
          prompt:
            "Which progression describes a quantity decreasing by 20% at each step?",
          options: ["q = 1.2", "q = 0.8", "q = −20"],
          hint: "80% of the quantity remains.",
          explain: "A decrease of 20% means multiplying by 0.8.",
        },
        "ge5-t4": {
          prompt:
            "b₁ = 5, q = 2. Find the sum of the first 5 terms.",
          hint: "S₅ = 5 · (2⁵ − 1) / (2 − 1).",
          explain: "S₅ = 5 · 31 = 155.",
        },
      },
    },
  },
};
