/**
 * Topic "Combinatorics and Statistics", Grade 9 (English overlay).
 */

export const combinatoricsEn = {
  title: "Combinatorics and Statistics",
  subtitle: "Permutations, combinations, probability and averages",
  description:
    "How to count possibilities, estimate the probability of an event and read statistical data.",
  grade: "Grade 9",
  modules: {
    co1: {
      title: "The product rule",
      short: "Counting options by choosing",
      goal: "Understand why the numbers of options are multiplied.",
      facts: [
        "Independent choices are multiplied.",
        "The product rule works for any number of steps.",
        "Addition is used when the options are mutually exclusive.",
      ],
      blocks: [
        {
          html: `
            <p>If a first action can be done in <i>m</i> ways and a second in <i>n</i> ways,
            then the pair of actions can be done in <span class="formula">m · n</span> ways.</p>
            <p class="mt-8">For example, 3 T-shirts and 4 pairs of trousers give
            <span class="formula">3 · 4 = 12</span> outfits.</p>
            <p class="mt-8">The rule also works for three or more choices: the numbers of options are multiplied.</p>
          `,
          q: "How many outfits can you make from 3 T-shirts and 4 pairs of trousers?",
          options: ["7", "12", "34"],
          explain: "3 · 4 = 12 outfits.",
        },
        {
          title: "A lunch from 2 soups, 3 main courses and 2 drinks",
          steps: [
            `The choices are independent, so we multiply: <span class="formula">2 · 3 · 2</span>.`,
            {
              html: "How many different lunches will there be?",
              ask: {
                label: "Number of options",
                placeholder: "For example: 12",
              },
            },
          ],
          final: "2 · 3 · 2 = 12 lunch options.",
        },
      ],
      tasks: {
        "co1-t1": {
          prompt:
            "How many outfits can you make from 3 T-shirts and 4 pairs of trousers?",
          hint: "Multiply the numbers of options.",
          explain: "3 · 4 = 12.",
        },
        "co1-t2": {
          prompt:
            "A café has 2 soups, 3 main courses and 2 drinks. How many lunch options are there?",
          hint: "2 · 3 · 2.",
          explain: "2 · 3 · 2 = 12.",
        },
        "co1-t3": {
          prompt:
            "How is the number of pairs counted when the choices are independent?",
          options: ["by adding", "by multiplying", "by subtracting"],
          hint: "The product rule.",
          explain: "The numbers of options are multiplied.",
        },
        "co1-t4": {
          prompt:
            "A code consists of one digit and one letter. How many codes can you make from 10 digits and 6 letters?",
          hint: "10 · 6.",
          explain: "10 · 6 = 60 codes.",
        },
      },
    },
    co2: {
      title: "Permutations",
      short: "Ordering all the elements",
      goal: "Count the number of ways to put all the objects in order.",
      facts: [
        "The number of permutations of n elements is n!.",
        "0! = 1 by definition.",
        "Order matters in a permutation.",
      ],
      blocks: [
        {
          html: `
            <p>A permutation is an ordering of all the objects. The number of permutations of <i>n</i>
            elements is <span class="formula">n!</span> — the product of all numbers from 1 to n.</p>
            <p class="mt-8">For example, 4 books can be arranged in
            <span class="formula">4! = 1 · 2 · 3 · 4 = 24</span> ways.</p>
            <p class="mt-8">Order matters here: putting the same books in a different order is a new way.</p>
          `,
        },
        {
          title: "In how many ways can 5 people line up?",
          steps: [
            `We choose the first person in 5 ways, the second in 4, the third in 3, and so on.`,
            {
              html: `We get <span class="formula">5 · 4 · 3 · 2 · 1 = 5!</span>. Find the value.`,
              ask: {
                label: "Number of ways",
                placeholder: "For example: 120",
              },
            },
          ],
          final: "5! = 120 ways.",
        },
      ],
      tasks: {
        "co2-t1": {
          prompt: "In how many ways can 4 books be arranged on a shelf?",
          hint: "4! = 4 · 3 · 2 · 1.",
          explain: "4! = 24.",
        },
        "co2-t2": {
          prompt: "What is 5!?",
          hint: "5 · 4 · 3 · 2 · 1.",
          explain: "5! = 120.",
        },
        "co2-t3": {
          prompt: "What is a permutation?",
          options: [
            "choosing part of the objects",
            "ordering all the objects",
            "repeating one object",
          ],
          hint: "All the elements take part in a permutation.",
          explain: "A permutation is an ordering of all n objects.",
        },
        "co2-t4": {
          prompt:
            "In how many ways can 3 different gifts be given to three friends, one each?",
          hint: "3! = 6.",
          explain: "3! = 6 ways.",
        },
      },
    },
    co3: {
      title: "Combinations",
      short: "Choosing without order",
      goal: "Tell combinations from permutations and count the number of selections.",
      facts: [
        "C(n, k) = n! / (k! · (n − k)!).",
        "C(n, k) = C(n, n − k).",
        "Order does not matter in combinations.",
      ],
      blocks: [
        {
          html: `
            <p>A combination is a choice of <i>k</i> objects from <i>n</i> when order does not matter.
            The number of combinations is:</p>
            <p class="mt-8"><span class="formula">C(n, k) = n! / (k! · (n − k)!)</span>.</p>
            <p class="mt-8">For example, choosing 2 people from 5:
            <span class="formula">C(5, 2) = 5! / (2! · 3!) = 10</span>.</p>
            <p class="mt-8">The pair "Anya and Borya" is the same as "Borya and Anya". That is why there are fewer combinations
            than permutations.</p>
          `,
          q: "How does a combination differ from a permutation?",
          options: ["order does not matter", "order matters", "there is no difference"],
          explain: "In combinations only the composition of the selection matters, not the order.",
        },
        {
          title: "Choose 3 students on duty from 6",
          steps: [
            `Order does not matter, so these are combinations:
            <span class="formula">C(6, 3) = 6! / (3! · 3!)</span>.`,
            {
              html: `Simplify: <span class="formula">(6 · 5 · 4) / (3 · 2 · 1)</span>. Find the value.`,
              ask: {
                label: "Number of ways",
                placeholder: "For example: 20",
              },
            },
          ],
          final: "C(6, 3) = 20 ways to choose three students on duty.",
        },
      ],
      tasks: {
        "co3-t1": {
          prompt: "In how many ways can you choose 2 people from 5?",
          hint: "C(5, 2) = 5! / (2! · 3!).",
          explain: "C(5, 2) = 10.",
        },
        "co3-t2": {
          prompt: "What is C(6, 3)?",
          hint: "6 · 5 · 4 divided by 3 · 2 · 1.",
          explain: "120 / 6 = 20.",
        },
        "co3-t3": {
          prompt: "In which case does the order of choice not matter?",
          options: [
            "choosing a captain and a deputy",
            "choosing two students on duty",
            "making a school timetable",
          ],
          hint: "The students on duty do not have different roles.",
          explain: "Two students on duty are a combination; order does not matter.",
        },
        "co3-t4": {
          prompt: "In how many ways can you choose 3 books from 5 for an exhibition?",
          hint: "C(5, 3) = C(5, 2) = 10.",
          explain: "C(5, 3) = 10.",
        },
      },
    },
    co4: {
      title: "Probability",
      short: "The share of favourable outcomes",
      goal: "Calculate probability using the classical definition.",
      facts: [
        "P = favourable / all outcomes.",
        "Probability is from 0 to 1.",
        "The probabilities of opposite events add up to 1.",
      ],
      blocks: [
        {
          html: `
            <p>The probability of an event is the ratio of the number of favourable outcomes to the total number
            of equally likely outcomes:</p>
            <p class="mt-8"><span class="formula">P = m / n</span>.</p>
            <p class="mt-8">For example, a die has 6 outcomes. The probability of rolling an even number is
            <span class="formula">3 / 6 = 1/2</span>.</p>
            <p class="mt-8">Probability is always from 0 to 1. The probabilities of opposite
            events add up to 1.</p>
          `,
        },
        {
          title: "A box has 3 red and 7 blue balls",
          steps: [
            `Total balls: <span class="formula">3 + 7 = 10</span>.`,
            {
              html: `There are 3 red ones, so the probability is <span class="formula">P = 3 / 10</span>.
                Write the answer as a decimal.`,
              ask: {
                label: "Probability",
                placeholder: "For example: 0.3",
              },
            },
          ],
          final: "The probability of drawing a red ball is 0.3.",
        },
      ],
      tasks: {
        "co4-t1": {
          prompt: "What is the probability of rolling an even number on a die?",
          hint: "There are 3 even numbers out of 6.",
          explain: "P = 3/6 = 1/2 = 0.5.",
        },
        "co4-t2": {
          prompt:
            "A box has 3 red and 7 blue balls. Find the probability of drawing a red ball.",
          hint: "3 favourable out of 10.",
          explain: "P = 3/10 = 0.3.",
        },
        "co4-t3": {
          prompt: "Within what range is probability always found?",
          options: ["from −1 to 1", "from 0 to 1", "from 1 to 10"],
          hint: "Probability is never negative.",
          explain: "Probability takes values from 0 to 1.",
        },
        "co4-t4": {
          prompt:
            "A coin is tossed once. What is the probability of getting heads?",
          hint: "Two equally likely outcomes.",
          explain: "P = 1/2 = 0.5.",
        },
      },
    },
    co5: {
      title: "Statistics",
      short: "Mean, median, mode",
      goal: "Read a data set and find its main characteristics.",
      facts: [
        "Mean = sum / count.",
        "The median is found in an ordered row.",
        "The mode is the most frequent value, the range is max − min.",
      ],
      blocks: [
        {
          html: `
            <p><b>Arithmetic mean</b> — the sum of the numbers divided by their count.</p>
            <p><b>Median</b> — the number in the middle of an ordered row. If the count of numbers is even,
            the median is the average of the two central ones.</p>
            <p><b>Mode</b> — the most frequent value. <b>Range</b> — the difference between the largest and the smallest.</p>
            <p class="mt-8">For the row <span class="formula">2, 4, 4, 6, 9</span>: mean 5, median 4,
            mode 4, range 7.</p>
          `,
          q: "What is the median of a data set?",
          options: [
            "the most frequent number",
            "the number in the middle of an ordered row",
            "the difference between the extreme numbers",
          ],
          explain: "The median is the central value of an ordered row.",
        },
        {
          title: "Find the mean of the row 3, 5, 7, 9",
          steps: [
            `Sum: <span class="formula">3 + 5 + 7 + 9 = 24</span>.`,
            {
              html: "Divide by the count of numbers — 4.",
              ask: {
                label: "Arithmetic mean",
                placeholder: "For example: 6",
              },
            },
          ],
          final: "The mean is 6.",
        },
      ],
      tasks: {
        "co5-t1": {
          prompt: "Find the arithmetic mean of the numbers 4, 6, 8, 10.",
          hint: "The sum is 28, and there are 4 numbers.",
          explain: "28 / 4 = 7.",
        },
        "co5-t2": {
          prompt: "Find the median of the row 2, 4, 4, 6, 9.",
          hint: "The row is already ordered; the middle number is the third one.",
          explain: "4 is in the middle.",
        },
        "co5-t3": {
          prompt: "Which number is the mode of the row 1, 3, 3, 5, 7?",
          options: ["1", "3", "5"],
          hint: "The mode is the most frequent value.",
          explain: "3 appears most often.",
        },
        "co5-t4": {
          prompt: "Find the range of the row 12, 5, 18, 7, 3.",
          hint: "The difference between the largest and the smallest.",
          explain: "18 − 3 = 15.",
        },
      },
    },
  },
};
