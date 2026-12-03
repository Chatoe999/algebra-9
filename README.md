<p align="center">
  <img src="docs/banner-en.png" alt="Algebra 9 — understanding trainer" width="100%">
</p>

<p align="center">
  <a href="https://chatoe999.github.io/algebra-9/"><img alt="Live app" src="https://img.shields.io/badge/live-open%20the%20app-4f46e5?style=for-the-badge"></a>
  <img alt="59 tests passing" src="https://img.shields.io/badge/tests-59%20passing-16a34a?style=for-the-badge">
  <img alt="Offline PWA" src="https://img.shields.io/badge/PWA-offline-6d28d9?style=for-the-badge">
  <img alt="Russian and English" src="https://img.shields.io/badge/RU%20%7C%20EN-bilingual-d97706?style=for-the-badge">
  <img alt="No build step" src="https://img.shields.io/badge/build-none-0f172a?style=for-the-badge">
</p>

<p align="center">
  <b>English</b> · <a href="README.ru.md">Русский</a>
</p>

**Algebra 9** is not a textbook with quizzes. Each topic follows a cycle:
short theory → a worked example step by step → practice with meaning-based
answer checking → mistake review → a spaced return to the topic.

It is a static app: **no build step, no Node.js, no framework, no CDN**. Just
HTML, CSS and ES modules. Install it on your phone and it keeps working offline.

> **12 topics · 65 lessons · 276 tasks · 98 OGE tasks · RU / EN**

## Open on your phone

<table>
<tr>
<td width="250" align="center">
  <img src="qr.png" width="210" alt="QR code to the live app">
</td>
<td>

**Live app:** <https://chatoe999.github.io/algebra-9/>

1. Open the link in Chrome (Android) or Safari (iOS).
2. Install it as an app:
   - **Android / Chrome:** menu → **Install app** / **Add to Home screen**.
   - **iPhone / Safari:** Share → **Add to Home Screen**.
3. After the first load the app works offline.

**Download the source:** [**algebra-9.zip**](https://github.com/Chatoe999/algebra-9/releases/latest/download/algebra-9.zip)

</td>
</tr>
</table>

## Screenshots

<table>
<tr>
<td><img src="docs/screenshots/catalog-en.png" alt="Topic catalog" width="100%"></td>
<td><img src="docs/screenshots/lesson-en-graph.png" alt="Interactive graph" width="100%"></td>
<td><img src="docs/screenshots/oge-ru.png" alt="OGE exam mode" width="100%"></td>
</tr>
<tr>
<td align="center"><sub>Topic catalog</sub></td>
<td align="center"><sub>Interactive graph</sub></td>
<td align="center"><sub>OGE exam mode</sub></td>
</tr>
<tr>
<td><img src="docs/screenshots/catalog-new-en.png" alt="New topics" width="100%"></td>
<td><img src="docs/screenshots/lesson-ru-practical.png" alt="Practical OGE lesson" width="100%"></td>
<td><img src="docs/screenshots/lesson-en-equations.png" alt="Quadratic equations lesson" width="100%"></td>
</tr>
<tr>
<td align="center"><sub>New topics</sub></td>
<td align="center"><sub>Practical OGE tasks</sub></td>
<td align="center"><sub>Quadratic equations</sub></td>
</tr>
</table>

<p align="center">
  <img src="docs/screenshots/mobile-catalog.png" width="250" alt="Catalog on a phone">
  &nbsp;&nbsp;&nbsp;
  <img src="docs/screenshots/mobile-lessons.png" width="250" alt="All lessons on a phone">
</p>

<p align="center"><sub>Mobile layout: catalog and the “All lessons” list</sub></p>

## What is inside

- **12 topics, 65 lessons, 276 tasks** — quadratic functions, quadratic
  inequalities, systems of equations, arithmetic and geometric progressions,
  combinatorics and statistics, powers and roots, solving problems with
  systems of equations, quadratic equations, functions and graphs, the
  modulus, and practical OGE tasks (tyres, a stove, a plot, phone plans and
  paper sizes).
- **Russian and English** — the whole interface *and* all lesson content.
  Switch with the `EN` / `RU` button in the header; the choice is remembered.
- **Any lesson in any order** — the **Lessons** tab lists every topic and
  module. Progress never locks a lesson, so you can jump forward or return to
  an old topic at any time.
- **Step checking** — inside worked examples you enter intermediate results,
  not just the final answer.
- **Meaning-based checking** — `2(x−1)²` is accepted as `2x^2-4x+2`, `3sqrt(2)`
  as `3√2`, and intervals can be written as `(2; 3)`, `[−2; 2]` or
  `x < 1 or x > 4`.
- **Interactive SVG graphs** — drag the vertex and move sliders; the graph is
  built from scratch, with no plotting library.
- **OGE exam mode** — a timed set of 10 mixed tasks with a score and an
  explanation after every answer.
- **Mistake log** — wrong answers are explained and scheduled for review.
- **XP, levels and a daily streak** — XP is awarded only for the first correct
  solve, so replaying cannot farm it.
- **Installable PWA** — manifest, icons, service worker and a full offline
  cache.

## Publishing and SEO

The app is ready to publish as a static site:

- **Install prompt** — the catalog offers an install button with separate iOS
  and desktop instructions, plus a share button.
- **Privacy policy** — `privacy.html`, bilingual, no personal data collected.
- **Search metadata** — canonical URL, Open Graph, Twitter Card, `hreflang`,
  JSON-LD `SoftwareApplication`, `robots.txt` and `sitemap.xml`.
- **Static topic pages** — `topics/` contains six pages for search queries such
  as “квадратные уравнения 9 класс” and “задачи ОГЭ шины”. Each page links to
  the matching course inside the app.
- **License** — MIT, so the project can be listed in open-source catalogs and
  hosted on a `*.js.org` domain later.
- **RuStore package** — ready 512×512 icon, five 1080×1920 screenshots,
  Russian and English listing copy, data-safety answers, an APK/AAB build guide
  and a Digital Asset Links template in `docs/rustore/`.

Free distribution: GitHub Pages (already used), GitHub Releases, RuStore,
Samsung Galaxy Store, Huawei AppGallery, IzzyOnDroid, Microsoft Store via
PWABuilder and Itch.io. Google Play requires a one-time **$25** developer
registration and an Android package (TWA via PWABuilder or Bubblewrap).

## Run locally

No build step, Node.js or internet connection is required: these are static
files with ES modules.

```bash
cd Algebra9
python3 -m http.server 8765
```

Open `http://127.0.0.1:8765/`. Or run `./serve.sh`.

For offline mode (PWA) you need `http://localhost` or `https`. On `localhost`
the service worker is disabled by default so edits are picked up immediately.
Force it with `http://127.0.0.1:8765/?sw=1`.

## Tests

Open `http://127.0.0.1:8765/tests.html`. **All 59 browser tests pass.**

They cover:

- the expression parser and operator precedence, `sqrt`/`cbrt`/`abs`,
  Unicode minus, `√` and `∛`, Cyrillic `х`;
- formula equivalence (`(x+1)^2` ≡ `x^2+2x+1`);
- numeric answers, decimal commas, fractions, `x = ...`;
- intervals and unions: `(2; 3)`, `[−2; 2]`, `x < 1 or x > 4`;
- number pairs: `x = 2, y = 3`, `(2; 3)`, `3 and 4`;
- content consistency: unique ids, valid choice indexes, every answer and
  every example step accepted by its own answer, wrong answers rejected, every
  topic has OGE tasks;
- full English coverage: every module, task, fact, block, theory check and
  option is translated, while answers and option order stay unchanged.

## Project structure

```
index.html            shell, header, bottom navigation
privacy.html          bilingual privacy policy
manifest.webmanifest  PWA manifest
sw.js                 offline cache
tests.html            browser tests for the engine and content
robots.txt            crawler rules
sitemap.xml           sitemap for search engines
LICENSE               MIT license
topics/               static SEO pages for key search queries
css/
  tokens.css          colors, shadows, typography (light and dark themes)
  base.css            reset, header, navigation
  components.css      cards, graph, tasks, profile
js/
  app.js              router and bootstrap
  i18n.js             RU/EN interface strings, plurals, dates
  pwa.js              install prompt, share, result image
  state.js            localStorage progress, XP, streak, mistakes, OGE
  ui.js               icons, toasts, number formatting
  graph.js            custom SVG graph with sliders and vertex dragging
  math/parser.js      expression parser (AST)
  math/check.js       checking numbers, formulas, intervals and pairs
  content/            lessons as data (12 topics)
  content/en/         English overlays for every topic
  content/localize.js merges an overlay onto the Russian base course
  views/catalog.js    topic catalog and progress
  views/lessons.js    the full “All lessons” list
  views/              course map, lesson, OGE, mistakes, profile
docs/
  banner-*.png        README banners
  social-preview.png  repository social preview (upload in Settings)
  screenshots/        app screenshots
  rustore/            RuStore icon, screenshots, listing and build guide
```

## How to add a topic

A topic is data, not code. Copy the structure of `js/content/quadratic.js` and
register it in `js/content/index.js`.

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
stored under `algebra9.lang.v1`. You can reset progress or download a copy in
the **Profile** section.

## Limitations

- topics are for grade 9 only; grade 8 and other sections are next;
- mistakes are marked as “reviewed”, but there is no full SM-2 algorithm — the
  next review is scheduled for the following day;
- no accounts and no cross-device sync;
- the graph is custom and formulas are HTML + Unicode rather than KaTeX.

---

<p align="center">
  <sub>Made with vanilla HTML, CSS and JavaScript · no build step · <a href="https://chatoe999.github.io/algebra-9/">open the app</a></sub>
</p>
