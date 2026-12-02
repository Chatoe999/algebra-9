/**
 * Topic "Arithmetic progression", Grade 9.
 */

export const arithmeticEn = {
  title: "Arithmetic progression",
  subtitle: "The common difference, the n-th term and the sum",
  description:
    "Sequences in which each next number is larger than the previous one by the same amount.",
  grade: "Grade 9",
  modules: [
    {
      id: "ar1",
      title: "What is a progression",
      short: "The common difference and the next terms",
      goal: "Learn to find the common difference and continue a sequence.",
      blocks: [
        {
          html: `
            <p>An arithmetic progression is a sequence in which each next number
            is obtained by adding the same number <i>d</i> — the <b>common difference</b>.</p>
            <p class="mt-8">For example: <span class="formula">3, 7, 11, 15, …</span>. Here
            <span class="formula">d = 7 − 3 = 4</span>. Each next term is 4 more.</p>
            <p class="mt-8">The difference can be negative:
            <span class="formula">10, 7, 4, 1, …</span> — here <span class="formula">d = −3</span>.</p>
          `,
          q: "What is the common difference of the progression 3, 7, 11, …?",
          options: ["3", "4", "7"],
          explain: "d = 7 − 3 = 4.",
        },
        {
          title: "Let's continue 5, 8, 11, …",
          steps: [
            `The difference: <span class="formula">d = 8 − 5 = 3</span>.`,
            {
              html: "Find the next, fourth term.",
              ask: {
                label: "Fourth term",
                placeholder: "For example: 14",
              },
            },
            {
              html: `Let's check with the formula: <span class="formula">a₄ = 5 + 3 · 3 = 14</span>.`,
            },
          ],
          final: "To continue a progression, always find d first.",
        },
      ],
      tasks: {
        "ar1-t1": {
          prompt: "Find the common difference of the arithmetic progression 4, 9, 14, …",
          hint: "Subtract the first term from the second.",
          explain: "d = 9 − 4 = 5.",
        },
        "ar1-t2": {
          prompt: "Continue the progression 2, 6, 10, … What will the fifth term be?",
          hint: "d = 4, add 4 each time.",
          explain: "a₅ = 2 + 4 · 4 = 18.",
        },
        "ar1-t3": {
          prompt: "Which sequence is an arithmetic progression?",
          options: ["1, 2, 4, 8", "5, 8, 11, 14", "1, 4, 9, 16"],
          hint: "Check whether the difference between neighbouring terms is the same.",
          explain: "In the sequence 5, 8, 11, 14 the difference is constant and equals 3.",
        },
        "ar1-t4": {
          prompt:
            "In an arithmetic progression a₁ = 12, d = −3. Find a₄.",
          hint: "a₄ = a₁ + 3d.",
          explain: "a₄ = 12 + 3 · (−3) = 3.",
        },
      },
      facts: [
        "d = aₙ₊₁ − aₙ.",
        "d can be negative.",
        "An arithmetic progression changes by a constant amount.",
      ],
    },
    {
      id: "ar2",
      title: "The n-th term formula",
      short: "aₙ = a₁ + (n − 1)d",
      goal: "Calculate any term of a progression without listing all the previous ones.",
      blocks: [
        {
          html: `
            <p>To get from the first term to the n-th, you need to take <span class="formula">n − 1</span>
            steps of <i>d</i>. That gives the formula:</p>
            <p class="mt-8"><span class="formula">aₙ = a₁ + (n − 1)d</span>.</p>
            <p class="mt-8">For example, if <span class="formula">a₁ = 5</span> and
            <span class="formula">d = 3</span>, then
            <span class="formula">a₁₀ = 5 + 9 · 3 = 32</span>.</p>
          `,
        },
        {
          title: "Let's find a₁₂ when a₁ = 7, d = 2",
          steps: [
            `Substitute into the formula: <span class="formula">a₁₂ = 7 + (12 − 1) · 2</span>.`,
            {
              html: `Now calculate: <span class="formula">7 + 11 · 2</span>. Find the value.`,
              ask: {
                label: "What is a₁₂?",
                placeholder: "For example: 29",
              },
            },
          ],
          final: "Check: from a₁ to a₁₂ there are exactly 11 steps of 2.",
        },
      ],
      tasks: {
        "ar2-t1": {
          prompt: "a₁ = 2, d = 5. Find a₁₀.",
          hint: "a₁₀ = 2 + 9 · 5.",
          explain: "a₁₀ = 2 + 45 = 47.",
        },
        "ar2-t2": {
          prompt: "a₁ = 10, d = −2. Find a₆.",
          hint: "a₆ = 10 + 5 · (−2).",
          explain: "a₆ = 10 − 10 = 0.",
        },
        "ar2-t3": {
          prompt: "Which formula gives the n-th term of an arithmetic progression?",
          options: ["aₙ = a₁ + nd", "aₙ = a₁ + (n − 1)d", "aₙ = a₁ · dⁿ"],
          hint: "From the first term to the n-th there are n − 1 steps.",
          explain: "The correct formula is: aₙ = a₁ + (n − 1)d.",
        },
        "ar2-t4": {
          prompt:
            "In an arithmetic progression a₁ = 3, a₅ = 15. Find the common difference d.",
          hint: "a₅ = a₁ + 4d.",
          explain: "15 = 3 + 4d, so 4d = 12 and d = 3.",
        },
      },
      facts: [
        "aₙ = a₁ + (n − 1)d.",
        "There are exactly n − 1 steps from the first term to the n-th.",
        "If you know two terms, you can find d.",
      ],
    },
    {
      id: "ar3",
      title: "Sum of the first n terms",
      short: "The sum formula",
      goal: "Calculate the sum of a progression without adding every term by hand.",
      blocks: [
        {
          html: `
            <p>The sum of the first <i>n</i> terms is found with the formula</p>
            <p class="mt-8"><span class="formula">Sₙ = (a₁ + aₙ) · n / 2</span>.</p>
            <p class="mt-8">This is handy: you only need the first and last terms. For example,
            the sum of the numbers from 1 to 100: <span class="formula">(1 + 100) · 100 / 2 = 5050</span>.</p>
          `,
        },
        {
          title: "Sum of the first 10 terms: a₁ = 3, d = 2",
          steps: [
            `First find <span class="formula">a₁₀ = 3 + 9 · 2 = 21</span>.`,
            {
              html: `Now <span class="formula">S₁₀ = (3 + 21) · 10 / 2</span>. Find the sum.`,
              ask: {
                label: "What is the sum?",
                placeholder: "For example: 120",
              },
            },
          ],
          final: "Check: the average of the outer terms is 12, times 10 gives 120.",
        },
      ],
      tasks: {
        "ar3-t1": {
          prompt: "Find the sum of the first 20 terms of the progression 1, 2, 3, …",
          hint: "a₂₀ = 20, S = (1 + 20) · 20 / 2.",
          explain: "S₂₀ = 21 · 10 = 210.",
        },
        "ar3-t2": {
          prompt: "a₁ = 3, d = 2. Find the sum of the first 10 terms.",
          hint: "First a₁₀ = 21, then S = (3 + 21) · 10 / 2.",
          explain: "S₁₀ = 24 · 5 = 120.",
        },
        "ar3-t3": {
          prompt: "Which formula is used to find the sum of the first n terms?",
          options: [
            "Sₙ = (a₁ + aₙ) · n / 2",
            "Sₙ = a₁ + (n − 1)d",
            "Sₙ = a₁ · qⁿ",
          ],
          hint: "The sum is the average of the outer terms multiplied by how many there are.",
          explain: "Sₙ = (a₁ + aₙ) · n / 2.",
        },
        "ar3-t4": {
          prompt:
            "Find the sum of all natural numbers from 1 to 50.",
          hint: "S = (1 + 50) · 50 / 2.",
          explain: "S = 51 · 25 = 1275.",
        },
      },
      facts: [
        "Sₙ = (a₁ + aₙ) · n / 2.",
        "The sum of the odd numbers 1 + 3 + … + (2n − 1) = n².",
        "The average of the outer terms equals the average of the progression.",
      ],
    },
    {
      id: "ar4",
      title: "Properties of a progression",
      short: "The average of neighbours",
      goal: "Use the middle-term property and solve reverse problems.",
      blocks: [
        {
          html: `
            <p>Every term of an arithmetic progression is the average of its neighbours:</p>
            <p class="mt-8"><span class="formula">aₙ = (aₙ₋₁ + aₙ₊₁) / 2</span>.</p>
            <p class="mt-8">For example, in the progression <span class="formula">4, 7, 10, 13, …</span>
            the term 7 is the average of 4 and 10. This property helps you find a missing term quickly.</p>
          `,
        },
        {
          title: "Let's find the missing term: 5, 9, ?, 17",
          steps: [
            `Check the difference: <span class="formula">d = 9 − 5 = 4</span>.`,
            {
              html: "Add 4 to 9.",
              ask: {
                label: "Missing term",
                placeholder: "For example: 13",
              },
            },
            `Check: 13 + 4 = 17 — the sequence works out.`,
          ],
          final: "If you know the neighbours, the missing term is their average.",
        },
      ],
      tasks: {
        "ar4-t1": {
          prompt:
            "In an arithmetic progression a₄ = 10, a₆ = 16. Find a₅.",
          hint: "a₅ is the average of a₄ and a₆.",
          explain: "a₅ = (10 + 16) / 2 = 13.",
        },
        "ar4-t2": {
          prompt:
            "In the progression 3, 8, 13, … find the term between 13 and 23.",
          hint: "d = 5.",
          explain: "13 + 5 = 18, and 18 + 5 = 23.",
        },
        "ar4-t3": {
          prompt: "What is the middle term a₅ if a₄ = 7 and a₆ = 13?",
          options: ["9", "10", "20"],
          hint: "The average of the neighbours.",
          explain: "(7 + 13) / 2 = 10.",
        },
        "ar4-t4": {
          prompt:
            "a₃ = 4, a₅ = 10. Find the common difference d.",
          hint: "There are two steps between a₃ and a₅: a₅ − a₃ = 2d.",
          explain: "10 − 4 = 6 = 2d, so d = 3.",
        },
      },
      facts: [
        "aₙ = (aₙ₋₁ + aₙ₊₁) / 2.",
        "Neighbouring terms differ by d.",
        "The property is handy for missing terms.",
      ],
    },
    {
      id: "ar5",
      title: "OGE practice",
      short: "Progressions in problems",
      goal: "Apply progression formulas to word problems and exam-style questions.",
      blocks: [
        {
          html: `
            <p>In problems you usually need to:</p>
            <p class="mt-8">• find d from two terms;</p>
            <p>• calculate aₙ with the formula;</p>
            <p>• find the sum over several days or steps.</p>
            <p class="mt-8">Look carefully at what counts as the first term and how many steps
            there are between the terms you need.</p>
          `,
        },
        {
          title: "A tourist walked 12 km on the first day, and 2 km more each following day",
          steps: [
            `This is an arithmetic progression: <span class="formula">a₁ = 12</span>,
            <span class="formula">d = 2</span>.`,
            {
              html: "How many kilometres will he walk on the fifth day?",
              ask: {
                label: "Fifth day, km",
                placeholder: "For example: 20",
              },
            },
            {
              html: `Sum for 5 days: <span class="formula">S₅ = (12 + 20) · 5 / 2</span>.`,
              ask: {
                label: "Total for 5 days, km",
                placeholder: "For example: 80",
              },
            },
          ],
          final: "On the fifth day 20 km, over five days 80 km.",
        },
      ],
      tasks: {
        "ar5-t1": {
          prompt:
            "On the first day a tourist walked 12 km, and 2 km more each following day. How many km will he walk on the fifth day?",
          hint: "a₅ = 12 + 4 · 2.",
          explain: "a₅ = 12 + 8 = 20 km.",
        },
        "ar5-t2": {
          prompt:
            "In a progression a₁ = 4, d = 3. Find the sum of the first 8 terms.",
          hint: "a₈ = 4 + 7 · 3 = 25, S = (4 + 25) · 8 / 2.",
          explain: "S₈ = 29 · 4 = 116.",
        },
        "ar5-t3": {
          prompt:
            "Which number is a term of the progression 5, 9, 13, …?",
          options: ["30", "33", "34"],
          hint: "Every term has the form 5 + 4k.",
          explain: "33 = 5 + 4 · 7, so 33 is the seventh term.",
        },
        "ar5-t4": {
          prompt:
            "The sum of the first 10 terms of a progression is 100, and the first term is 1. Find the tenth term.",
          hint: "S = (a₁ + a₁₀) · 10 / 2.",
          explain: "100 = (1 + a₁₀) · 5, so a₁₀ = 19.",
        },
      },
      facts: [
        "In a word problem, first identify a₁ and d.",
        "The day number is the term number.",
        "The sum is calculated from the outer terms.",
      ],
    },
  ],
};
