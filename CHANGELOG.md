# Changelog

All notable changes to this project are documented here.

## 1.3.0 — 2026-12-03

- Added a launch kit for publishing and promotion:
  - in-app **Install** prompt with iOS and desktop instructions;
  - **Share** buttons for the app and for OGE results, with a generated
    result image when the browser supports file sharing;
  - bilingual **privacy policy** at `privacy.html`;
  - `robots.txt`, `sitemap.xml`, Open Graph, Twitter Card, `hreflang` and
    JSON-LD `SoftwareApplication` metadata;
  - six static SEO pages for key search queries in `topics/`;
  - RuStore listing pack in `docs/rustore/`: icon, five screenshots, listing
    copy, data-safety answers and an APK/AAB build guide;
  - MIT license.
- Fixed service-worker navigation caching so static pages do not overwrite the
  app shell in the offline cache.
- Fixed the OGE score counter so it updates immediately after a correct
  answer, not only after moving to the next task.
- Stopped answer-format hints from giving away the answer: placeholders and
  tips now show the format with dots, not a ready-made value.
- Updated the offline cache to `algebra9-v10`; the privacy page is available
  offline too.

## 1.2.0 — 2026-12-02

- Added four topics, fully translated into English:
  - **Quadratic equations** — standard form, incomplete equations, the
    discriminant, Vieta's theorem and fractional equations (5 modules,
    20 tasks).
  - **Functions and graphs** — reading graphs, `y = k/x`, `y = √x`, `y = |x|`
    and graph transformations (5 modules, 20 tasks).
  - **The modulus** — equations and inequalities with `|x|`, distance meaning
    and OGE practice (5 modules, 20 tasks).
  - **Practical OGE tasks** — tyres, a stove, a plot of land, phone plans and
    paper sizes (5 modules, 20 tasks).
- The course now has **12 topics, 65 lessons, 276 tasks and 98 OGE tasks**.
- Updated the offline cache to `algebra9-v6`.

## 1.1.0 — 2026-12-02

- Added the topic **“Solving problems with systems of equations”**: 5 modules,
  22 tasks, quadratic systems, area, motion and OGE practice. Fully translated
  into English.
- Added the **Lessons** tab with a complete list of all topics and modules.
  Any lesson opens in any order; progress does not lock anything.
- Fixed theory quick-check translations in all English topics.
- Added README banners, screenshots, repository topics and a download release.

## 1.0.0 — 2026-12-02

- First public release.
- 7 topics, 40 modules, 174 tasks and 68 OGE tasks.
- Russian and English interface and lesson content.
- Step checking, meaning-based answer checking, interactive SVG graphs,
  OGE exam mode, XP, daily streak and mistake log.
- Installable PWA with an offline service worker.
- GitHub Pages deployment.
