/**
 * Topic "Practical OGE tasks", Grade 9.
 * English overlay: text only, answers and ids come from the base course.
 */

export const practicalEn = {
  title: "Practical OGE tasks",
  subtitle: "Tyres, a stove, a plot of land, phone plans and paper sizes",
  description:
    "How to solve OGE tasks about tyres, a stove, a country plot, phone plans and paper formats.",
  grade: "Grade 9",
  modules: {
    pr1: {
      title: "Tyres",
      short: "Marking, profile and wheel diameter",
      goal:
        "Read a tyre marking and find the profile height, diameter and radius of a wheel.",
      blocks: [
        {
          html: `
            <p>The marking <span class="formula">205/55 R16</span> is read like this:</p>
            <p>• <b>205</b> — tyre width in millimetres;</p>
            <p>• <b>55</b> — profile height as a percentage of the width;</p>
            <p>• <b>R16</b> — rim diameter in inches, <span class="formula">1 inch = 25.4 mm</span>.</p>
            <p class="mt-8">Profile height: <span class="formula">205 · 0.55 = 112.75</span> mm.
            Wheel diameter: <span class="formula">16 · 25.4 + 2 · 112.75 = 631.9</span> mm.
            The radius is half the diameter.</p>
          `,
          check: {
            q: "What does the number 55 mean in the marking 205/55 R16?",
            options: [
              "the profile height as a percentage of the width",
              "the tyre width in millimetres",
              "the rim diameter in inches",
            ],
            explain: "The second number is the profile height as a percentage of the tyre width.",
          },
        },
        {
          title: "Find the profile height of a 215/60 tyre",
          steps: [
            `The width is 215 mm and the profile is 60 % of the width.`,
            {
              html: "Compute the profile height in millimetres.",
              ask: {
                label: "Profile height, mm",
                placeholder: "For example: 129",
              },
            },
          ],
          final: "215 · 0.6 = 129 mm.",
        },
      ],
      tasks: {
        "pr1-t1": {
          prompt: "Find the profile height of a <span class=\"formula\">215/60</span> tyre in millimetres.",
          hint: "Multiply the width by 0.6.",
          explain: "215 · 0.6 = 129 mm.",
        },
        "pr1-t2": {
          prompt:
            "Find the radius of a <span class=\"formula\">205/55 R16</span> wheel in millimetres. Round to whole millimetres.",
          hint: "The diameter is 631.9 mm, the radius is half of it.",
          explain: "631.9 : 2 = 315.95 ≈ 316 mm.",
        },
        "pr1-t3": {
          prompt: "What does <span class=\"formula\">R16</span> mean in a tyre marking?",
          options: [
            "the rim diameter in inches",
            "the radius in centimetres",
            "the width in millimetres",
          ],
          hint: "R is not the radius here; it marks the rim.",
          explain: "R16 is a 16-inch rim diameter.",
        },
        "pr1-t4": {
          prompt:
            "By how many millimetres is the radius of a <span class=\"formula\">205/55 R16</span> wheel larger than the radius of a <span class=\"formula\">185/65 R15</span> wheel?",
          hint: "Find both radii and subtract: 315.95 − 310.75.",
          explain:
            "The first radius is 315.95 mm, the second is 310.75 mm. The difference is 5.2 mm.",
        },
      },
      facts: [
        "205/55 R16: width 205 mm, profile 55 % of the width, rim 16 inches.",
        "1 inch = 25.4 mm.",
        "Wheel diameter = rim diameter + 2 profile heights.",
      ],
    },
    pr2: {
      title: "A stove",
      short: "Volume, area and material use",
      goal:
        "Compute the volume and area of a stove, convert centimetres to metres and estimate material use.",
      blocks: [
        {
          html: `
            <p>In stove problems it is important to convert the sizes to metres:
            <span class="formula">1 m = 100 cm</span>, so
            <span class="formula">1 cm = 0.01 m</span>.</p>
            <p class="mt-8">The volume of a rectangular box:
            <span class="formula">V = a · b · c</span>. The base area:
            <span class="formula">S = a · b</span>.</p>
            <p class="mt-8">For example, a stove <span class="formula">90 × 90 × 180</span> cm has volume
            <span class="formula">0.9 · 0.9 · 1.8 = 1.458</span> m³.</p>
          `,
          check: {
            q: "How many square metres are in 90 × 90 cm?",
            options: ["0.81 m²", "8.1 m²", "81 m²"],
            explain: "0.9 · 0.9 = 0.81 m².",
          },
        },
        {
          title: "Find the volume of a stove 80 × 80 × 200 cm",
          steps: [
            `Convert the sizes to metres: <span class="formula">0.8 × 0.8 × 2</span>.`,
            {
              html: "Compute the volume in cubic metres.",
              ask: {
                label: "Volume, m³",
                placeholder: "For example: 1.28",
              },
            },
          ],
          final: "0.8 · 0.8 · 2 = 1.28 m³.",
        },
      ],
      tasks: {
        "pr2-t1": {
          prompt: "Find the base area of a stove <span class=\"formula\">90 × 90</span> cm in m².",
          hint: "Convert centimetres to metres: 0.9 × 0.9.",
          explain: "0.9 · 0.9 = 0.81 m².",
        },
        "pr2-t2": {
          prompt: "Find the volume of a stove <span class=\"formula\">80 × 80 × 200</span> cm in m³.",
          hint: "0.8 · 0.8 · 2.",
          explain: "0.8 · 0.8 · 2 = 1.28 m³.",
        },
        "pr2-t3": {
          prompt:
            "A brick measures <span class=\"formula\">25 × 12 × 6.5</span> cm. Find its volume in cm³.",
          hint: "Multiply the three dimensions.",
          explain: "25 · 12 · 6.5 = 1950 cm³.",
        },
        "pr2-t4": {
          prompt:
            "How many bricks of volume 1950 cm³ are needed for a stove of volume 0.78 m³, ignoring mortar?",
          hint: "Convert 0.78 m³ to cm³: 1 m³ = 1 000 000 cm³.",
          explain: "780 000 : 1950 = 400 bricks.",
        },
      },
      facts: [
        "1 m = 100 cm, 1 m³ = 1 000 000 cm³.",
        "V = a · b · c, S = a · b.",
        "Convert all sizes to one unit first.",
      ],
    },
    pr3: {
      title: "A country plot",
      short: "Area, perimeter and tiles",
      goal:
        "Find the area and perimeter of a plot, count tiles and find the free area.",
      blocks: [
        {
          html: `
            <p>Area of a rectangle: <span class="formula">S = a · b</span>,
            perimeter: <span class="formula">P = 2(a + b)</span>.</p>
            <p class="mt-8">If a house stands on the plot, the free area is the plot area
            minus the house area.</p>
            <p class="mt-8">Tiles are counted by area: the number of tiles equals the covered area
            divided by the area of one tile. For example, a tile
            <span class="formula">20 × 20</span> cm has area
            <span class="formula">0.04</span> m².</p>
          `,
          check: {
            q: "What is the area of a tile 20 × 20 cm?",
            options: ["0.04 m²", "0.4 m²", "4 m²"],
            explain: "0.2 · 0.2 = 0.04 m².",
          },
        },
        {
          title: "Find the free area of a plot",
          steps: [
            `The plot is <span class="formula">40 × 25</span> m and the house is
            <span class="formula">10 × 8</span> m. Plot area:
            <span class="formula">40 · 25 = 1000</span> m².`,
            {
              html: "Find the area of the house.",
              ask: {
                label: "House area, m²",
                placeholder: "For example: 80",
              },
            },
            {
              html: "How many square metres remain free?",
              ask: {
                label: "Free area, m²",
                placeholder: "For example: 920",
              },
            },
          ],
          final: "1000 − 80 = 920 m².",
        },
      ],
      tasks: {
        "pr3-t1": {
          prompt: "Find the area of a plot <span class=\"formula\">30 × 20</span> m.",
          hint: "S = a · b.",
          explain: "30 · 20 = 600 m².",
        },
        "pr3-t2": {
          prompt: "Find the perimeter of a plot <span class=\"formula\">30 × 20</span> m.",
          hint: "P = 2(a + b).",
          explain: "2 · (30 + 20) = 100 m.",
        },
        "pr3-t3": {
          prompt:
            "How many <span class=\"formula\">20 × 20</span> cm tiles are needed for an area of 12 m²?",
          hint: "The area of one tile is 0.04 m².",
          explain: "12 : 0.04 = 300 tiles.",
        },
        "pr3-t4": {
          prompt:
            "A plot is <span class=\"formula\">40 × 25</span> m and a house takes <span class=\"formula\">10 × 8</span> m. Find the free area in m².",
          hint: "Subtract the house area from the plot area.",
          explain: "40 · 25 − 10 · 8 = 1000 − 80 = 920 m².",
        },
      },
      facts: [
        "S = a · b, P = 2(a + b).",
        "Free area = plot area − built area.",
        "Number of tiles = area : area of one tile.",
      ],
    },
    pr4: {
      title: "Phone plans",
      short: "Monthly fee and payment above the package",
      goal:
        "Compute the cost of a plan with a monthly fee and payment for going over the package.",
      blocks: [
        {
          html: `
            <p>A plan usually has a <b>monthly fee</b> and an included package of minutes or gigabytes.
            Anything above the package is paid separately.</p>
            <p class="mt-8">Cost = monthly fee + (usage − package) · price per unit,
            if the usage is greater than the package.</p>
            <p class="mt-8">For example, a plan costs 350 ₽, includes 300 minutes, and each extra minute
            costs 2 ₽. For 350 minutes you pay <span class="formula">350 + 50 · 2 = 450</span> ₽.</p>
          `,
          check: {
            q: "What happens if you use more minutes than the package includes?",
            options: [
              "each extra minute is paid separately",
              "the plan is switched off",
              "nothing changes",
            ],
            explain: "Minutes above the package are paid at a separate price.",
          },
        },
        {
          title: "Compute the cost for 350 minutes",
          steps: [
            `The package is 300 minutes and 350 are used. Extra minutes:
            <span class="formula">350 − 300 = 50</span>.`,
            {
              html: "How much do the extra minutes cost at 2 ₽ per minute?",
              ask: {
                label: "Extra charge, ₽",
                placeholder: "For example: 100",
              },
            },
            {
              html: "Add the monthly fee of 350 ₽. What is the total?",
              ask: {
                label: "Total, ₽",
                placeholder: "For example: 450",
              },
            },
          ],
          final: "350 + 100 = 450 ₽.",
        },
      ],
      tasks: {
        "pr4-t1": {
          prompt:
            "A plan costs 350 ₽ per month, includes 300 minutes, and each extra minute costs 2 ₽. How much does a subscriber pay for 350 minutes?",
          hint: "50 extra minutes at 2 ₽.",
          explain: "350 + 50 · 2 = 450 ₽.",
        },
        "pr4-t2": {
          prompt:
            "A plan costs 500 ₽, includes 500 MB, and each extra megabyte costs 1.5 ₽. How much does 800 MB cost?",
          hint: "300 MB above the package.",
          explain: "500 + 300 · 1.5 = 500 + 450 = 950 ₽.",
        },
        "pr4-t3": {
          prompt:
            "A subscriber uses 400 minutes. Plan A: 400 ₽ with no extra charges. Plan B: 300 ₽ + 1.5 ₽ per minute above 300. Which is cheaper?",
          options: ["plan A", "plan B", "they cost the same"],
          hint: "Compute B: 300 + 100 · 1.5.",
          explain: "Plan B costs 450 ₽, so A is cheaper.",
        },
        "pr4-t4": {
          prompt: "A plan costs 450 ₽ per month. How many roubles does it cost for a year?",
          hint: "There are 12 months in a year.",
          explain: "450 · 12 = 5400 ₽.",
        },
      },
      facts: [
        "Cost = monthly fee + extra charge above the package.",
        "Extra units = usage − included package.",
        "Yearly cost = monthly cost · 12.",
      ],
    },
    pr5: {
      title: "Paper sizes",
      short: "A0–A4 formats and the side ratio",
      goal:
        "Understand how A0–A4 formats relate and compute areas and numbers of sheets.",
      blocks: [
        {
          html: `
            <p>The area of an <span class="formula">A0</span> sheet is <span class="formula">1</span> m².
            Each next format is made by cutting the previous one in half, so its area
            is two times smaller.</p>
            <p class="mt-8">So <span class="formula">A1</span> is <span class="formula">0.5</span> m²,
            <span class="formula">A2</span> is <span class="formula">0.25</span> m²,
            <span class="formula">A3</span> is <span class="formula">0.125</span> m²,
            <span class="formula">A4</span> is <span class="formula">0.0625</span> m².</p>
            <p class="mt-8">The ratio of the longer side of a sheet to the shorter one is about
            <span class="formula">√2 ≈ 1.41</span>. That is why one A4 sheet gives two A5 sheets, and so on.</p>
          `,
          check: {
            q: "How many times larger is the area of A3 than the area of A4?",
            options: ["2 times", "4 times", "8 times"],
            explain: "Each next format is half the area of the previous one.",
          },
        },
        {
          title: "How many A4 sheets are in one A2 sheet?",
          steps: [
            `A2 → A3 → A4: each step halves the area.`,
            {
              html: "How many A4 sheets come from one A2 sheet?",
              ask: {
                label: "Number of sheets",
                placeholder: "For example: 4",
              },
            },
          ],
          final: "A2 gives 2 A3 sheets, and each of them gives 2 A4 sheets — 4 in total.",
        },
      ],
      tasks: {
        "pr5-t1": {
          prompt: "How many times larger is the area of A3 than the area of A4?",
          hint: "A4 is half of A3.",
          explain: "The area of A3 is twice the area of A4.",
        },
        "pr5-t2": {
          prompt: "How many A4 sheets come from one A2 sheet?",
          hint: "A2 → A3 → A4.",
          explain: "A2 gives 2 A3 sheets, and each A3 gives 2 A4 sheets. 4 in total.",
        },
        "pr5-t3": {
          prompt: "What is the ratio of the longer side of an A4 sheet to the shorter one, approximately?",
          options: ["√2", "2", "1.5"],
          hint: "This is a property of all A-series formats.",
          explain: "The side ratio of an A4 sheet is about √2 ≈ 1.41.",
        },
        "pr5-t4": {
          prompt: "The area of A0 is 1 m². What is the area of A2 in m²?",
          hint: "A0 → A1 → A2: the area is halved twice.",
          explain: "1 : 2 : 2 = 0.25 m².",
        },
      },
      facts: [
        "The area of A0 is 1 m².",
        "Each next format is half the area.",
        "The side ratio of an A-series sheet is about √2.",
      ],
    },
  },
};
