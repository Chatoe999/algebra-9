# Algebra 9 — understanding trainer

[Русская версия](README.ru.md) · **English**

An interactive algebra app for grade 9. It is not a textbook with quizzes: each
topic follows a cycle of short theory → a worked example step by step → practice
with answer checking → mistake review → spaced return to the topic.

**Status:** 8 topics, 45 modules and 196 tasks. Built in: interactive graphs,
step checking inside worked examples, meaning-based answer checking, an OGE-style
exam mode, XP, a daily streak and a mistake log. The interface and all lesson
content are available in **Russian and English** — switch languages with the
`EN` / `RU` button in the header. The **Lessons** tab lists every topic and
module, so you can open any lesson in any order — nothing is locked.

## Open on your phone

**Live app:** <https://chatoe999.github.io/algebra-9/>

<img src="qr.png" width="220" alt="QR code to the live app" />

1. Open the link in Chrome (Android) or Safari (iOS).
2. Install it as an app:
   - Android/Chrome: menu → **Install app** / **Add to Home screen**.
   - iPhone/Safari: Share → **Add to Home Screen**.
3. After the first load the app works offline (PWA service worker).

**Download the source as a ZIP:**
<https://github.com/Chatoe999/algebra-9/releases/latest/download/algebra-9.zip>

## Run locally

No build step, Node.js or internet connection is required: these are static
files with ES modules.

```bash
cd Algebra9
python3 -m http.server 8765
```

Open `http://127.0.0.1:8765/`.

Or:

```bash
./serve.sh
```

For offline mode (PWA) you need `http://localhost` or `https://`. On `localhost`
the service worker is disabled by default so edits are picked up immediately.
Force it with `http://127.0.0.1:8765/?sw=1`.

## Tests

Open `http://127.0.0.1:8765/tests.html`.

The 59 browser tests cover:

- the expression parser and operator precedence, `sqrt`/`cbrt`/`abs`,
  Unicode minus, `√` and `∛`, Cyrillic `х`;
- formula equivalence (`(x+1)^2` ≡ `x^2+2x+1`);
- numeric answers, commas, fractions, `x = ...`;
- intervals and unions: `(2; 3)`, `[−2; 2]`, `x < 1 or x > 4`;
- number pairs: `x = 2, y = 3`, `(2; 3)`, `3 and 4`;
- content consistency: unique ids, valid choice indexes, every answer and every
  example step accepted by its own answer, wrong answers rejected, every topic
  has OGE tasks;
- full English coverage: every module, task, fact, block and option is
  translated, and answers/option order are unchanged.

## What is inside

```
index.html            shell, header, bottom navigation
manifest.webmanifest  PWA manifest
sw.js                 offline cache
tests.html            browser tests for the engine and content
css/
  tokens.css          colors, shadows, typography (light and dark themes)
  base.css            reset, header, navigation
  components.css      cards, graph, tasks, profile
js/
  app.js              router and bootstrap
  i18n.js             RU/EN interface strings, plurals, dates
  state.js            localStorage progress, XP, streak, mistakes, OGE
  ui.js               icons, toasts, number formatting
  graph.js            custom SVG graph with sliders and vertex dragging
  math/parser.js      expression parser (AST)
  math/check.js       checking numbers, formulas, intervals and pairs
  content/            lessons as data (8 topics)
  content/en/         English overlays for every topic
  content/localize.js merges an overlay onto the Russian base course
  views/catalog.js    topic catalog and progress
  views/              course map, lesson, OGE, mistakes, profile
```

## How to add a topic

A topic is data, not code. Copy the structure of `js/content/quadratic.js` and
register it in `js/content/index.js`.

Module:

```js
{
  id: "q1",
  title: "Why we need parabolas",
  short: "Caption for the course map",
  minutes: 8,
  goal: "What the student will understand in this module.",
  blocks: [
    { type: "theory", html: "...", check: { q, options, answer, explain } },
    { type: "graph", caption: "...", config: { ... } },
    { type: "example", title: "...", steps: ["..."], final: "..." },
  ],
  tasks: [
    {
      id: "q1-t1",
      kind: "number",        // number | expression | choice | interval | pair
      tag: "base",           // base | OGE | challenge (base files use Russian tags)
      prompt: "Text with <i>x</i> and formulas",
      answer: 64,            // choice: index; interval: string; pair: {x, y} or [a, b]
      hint: "Hint shown on demand",
      explain: "Explanation after the answer",
    },
  ],
  facts: ["What to remember"],
}
```

A worked-example step can be checkable:

```js
{
  html: "Find the root of the equation.",
  ask: {
    label: "What is x?",
    kind: "number",       // same types as tasks
    answer: 2,
    placeholder: "e.g. 2",
  },
}
```

### Adding an English translation

Create `js/content/en/<topic>.js` following `js/content/en/SCHEMA.md`, export an
object with the same module and task ids, and add it to the `overlays` map in
`js/content/index.js`. Answers, graph configs and option order are always taken
from the base course, so a translation cannot break checking. The test page
verifies that the overlay is complete.

## Answer checking

- `number` — a number, fraction, decimal comma, `x = 3`, units;
- `expression` — equivalence instead of string matching: `2(x−1)²` is accepted
  as `2x^2-4x+2`, and `3sqrt(2)` as `3√2`;
- `choice` — index of the correct option;
- `interval` — `(2; 3)`, `[−2; 2]`, `x < 1 or x > 4`, `2 < x <= 5`;
- `pair` — `x = 2, y = 3`, `(2; 3)` or two numbers joined by “and”.

## Progress

Stored in `localStorage` under `algebra9.progress.v1`. The interface language is
stored under `algebra9.lang.v1`. XP is awarded only for the first correct solve,
so repeated playthroughs cannot farm it.

You can reset progress or download a copy in the **Profile** section.

## Limitations

- topics are for grade 9 only; grade 8 and other sections are next;
- mistakes are marked as “reviewed”, but there is no full SM-2 algorithm — the
  next review is scheduled for the following day;
- no accounts and no cross-device sync;
- the graph is custom and formulas are HTML + Unicode rather than KaTeX.
