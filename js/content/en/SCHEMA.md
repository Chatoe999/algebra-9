# English content overlay — schema

Each English translation lives in `js/content/en/<course>.js` and exports one object.
The app merges it onto the Russian base course, so **answers, graph configs, ids,
tags and option order must not be repeated or changed** — only text is translated.

```js
export const inequalitiesEn = {
  title: "Quadratic inequalities",
  subtitle: "Intervals, signs and the parabola method",
  description: "One or two sentences for the course card.",
  grade: "Grade 9",
  modules: {
    in1: {
      title: "Module title",
      short: "Short subtitle",
      goal: "One sentence: what the student will learn.",
      facts: [
        "Takeaway 1.",
        "Takeaway 2.",
      ],
      blocks: [
        // one entry per base block, same order
        { html: `<p>Translated theory. Keep <i>x</i> and <span class="formula">x² − 1</span> intact.</p>` },
        { caption: "Graph caption." },
        { q: "Quick check question?", options: ["Option A", "Option B"], explain: "Why the answer is right." },
        {
          title: "Worked example title",
          steps: [
            "String step.",
            { html: "Step with an input.", ask: { label: "Check the intermediate result", placeholder: "Your answer" } },
          ],
          final: "Closing takeaway.",
        },
      ],
      tasks: {
        "in1-t1": { prompt: "Task text.", hint: "Hint.", explain: "Solution." },
        "in1-t2": {
          prompt: "Choice task text.",
          options: ["Option A", "Option B", "Option C"],
          hint: "Hint.",
          explain: "Solution.",
        },
      },
    },
  },
};
```

## Rules

1. Cover **every** module, task, fact and block from the base file. No omissions.
2. Keep the same ids, array lengths and order. Never translate ids.
3. Preserve HTML exactly: tags, classes, attributes, entities, `<i>x</i>`,
   `<span class="formula">…</span>`, `<b>`, `<br>`, etc. Translate only the words
   around/inside them when they are prose.
4. Keep all math notation, numbers, variables, signs and units unchanged.
   Example: `<span class="formula">x² − 5x + 6 &lt; 0</span>` stays as is.
5. For `steps`: string → string; object → `{ html, ask: { label, placeholder } }`.
   Do **not** include `answer` or `kind` in `ask` — they come from the base.
6. For a theory block with `check`, provide `q`, `options`, `explain`.
   For a graph block provide `caption`. For an example provide `title`, `steps`, `final`.
7. For choice tasks provide `options` in the same order. For other tasks only
   `prompt`, `hint`, `explain`.
8. Use natural, friendly English for a 14–15-year-old. Prefer short sentences.
   Use "OGE" for ОГЭ, "Grade 9" for 9 класс, "topic" for тема, "module" for модуль.
9. Do not add new explanations, hints or tasks. Translate faithfully.
10. The file must be valid ES module syntax and end with a semicolon.
