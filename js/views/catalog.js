import { getState, isModuleDone, moduleCorrect, levelInfo, ogeStats } from "../state.js";
import { icon } from "../ui.js";
import { t, plural } from "../i18n.js";

export function renderCatalog(root, courses) {
  const state = getState();
  const level = levelInfo();
  const totalModules = courses.reduce((sum, c) => sum + c.modules.length, 0);
  const totalTasks = courses.reduce(
    (sum, c) => sum + c.modules.reduce((n, m) => n + m.tasks.length, 0),
    0
  );
  const doneModules = courses.reduce(
    (sum, c) => sum + c.modules.filter((m) => isModuleDone(m.id)).length,
    0
  );
  const solved = courses.reduce(
    (sum, c) => sum + c.modules.reduce((n, m) => n + moduleCorrect(m.id), 0),
    0
  );
  const oge = ogeStats();
  const nextCourse =
    courses.find((c) => c.modules.some((m) => !isModuleDone(m.id))) || courses[0];

  root.innerHTML = `
    <section class="hero">
      <div class="hero-main">
        <span class="eyebrow">${t("common.eyebrow")}</span>
        <h1>${t("app.name")}</h1>
        <p>${t("catalog.lead")}</p>
        <div class="btn-row mt-8">
          <a class="btn btn-primary" href="#/course/${nextCourse.id}">
            ${doneModules ? t("common.continue") : t("common.start")} ${icon("arrowRight")}
          </a>
          <a class="btn btn-ghost" href="#/oge">${t("catalog.ogeTrainer")}</a>
        </div>
        <div class="hero-meta">
          <span>${icon("book")} ${courses.length} ${plural(courses.length, "topic")}</span>
          <span>${icon("target")} ${totalModules} ${plural(totalModules, "module")}</span>
          <span>${icon("clock")} ${totalTasks} ${plural(totalTasks, "task")}</span>
        </div>
      </div>
      <aside class="hero-side">
        <div class="hero-stat-row">
          <span>${t("catalog.level", { n: level.level })}</span>
          <span><b>${state.xp}</b> ${t("common.xp")}</span>
        </div>
        <div class="progress"><i style="width:${level.pct}%"></i></div>
        <div class="hero-stat-row">
          <span>${t("catalog.passed")}<b>${doneModules} / ${totalModules}</b></span>
          <span>${t("catalog.solved")}<b>${solved} / ${totalTasks}</b></span>
        </div>
      </aside>
    </section>

    <section class="section">
      <div class="section-title">
        <h2>${t("catalog.topicsTitle")}</h2>
        <span class="small">${t("catalog.progressLine", { done: doneModules, total: totalModules })}</span>
      </div>
      <div class="catalog-grid">
        ${courses
          .map((course) => {
            const modules = course.modules;
            const done = modules.filter((m) => isModuleDone(m.id)).length;
            const pct = modules.length ? Math.round((done / modules.length) * 100) : 0;
            const tasks = modules.reduce((n, m) => n + m.tasks.length, 0);
            const solvedHere = modules.reduce((n, m) => n + moduleCorrect(m.id), 0);
            const allDone = done === modules.length;
            const started = done > 0 || solvedHere > 0;
            return `<a class="course-card ${allDone ? "is-done" : ""}" href="#/course/${course.id}">
              <div class="course-card-top">
                <span class="course-ico">${icon(course.icon || "book")}</span>
                <span class="course-status">${
                  allDone
                    ? `${icon("check")} ${t("catalog.statusDone")}`
                    : started
                      ? t("catalog.statusContinue")
                      : t("catalog.statusStart")
                }</span>
              </div>
              <h3>${course.title}</h3>
              <p>${course.description}</p>
              <div class="course-meta">
                <span>${modules.length} ${plural(modules.length, "module")}</span>
                <span>${tasks} ${plural(tasks, "task")}</span>
                <span>~${course.minutes} ${t("common.min")}</span>
              </div>
              <div class="progress"><i style="width:${pct}%"></i></div>
              <div class="course-foot">
                <span>${pct}%</span>
                <span>${t("catalog.solvedCount", { n: solvedHere, total: tasks })}</span>
              </div>
            </a>`;
          })
          .join("")}
      </div>
    </section>

    <section class="section">
      <div class="section-title">
        <h2>${t("catalog.examMode")}</h2>
      </div>
      <a class="oge-banner" href="#/oge">
        <span class="oge-badge">${t("tag.oge")}</span>
        <div class="oge-banner-text">
          <b>${t("catalog.ogeBannerTitle")}</b>
          <span>${t("catalog.ogeBannerText", {
            best: oge.best ? `${oge.best}%` : t("catalog.bestNone"),
          })}</span>
        </div>
        <span class="btn btn-primary btn-sm">${oge.best ? t("common.practice") : t("catalog.try")} ${icon("arrowRight")}</span>
      </a>
    </section>

    <section class="section">
      <div class="section-title">
        <h2>${t("catalog.howTitle")}</h2>
      </div>
      <div class="how-grid">
        <div class="how-card">
          <span class="how-ico">${icon("book")}</span>
          <b>${t("catalog.howTheory")}</b>
          <p>${t("catalog.howTheoryText")}</p>
        </div>
        <div class="how-card">
          <span class="how-ico">${icon("bulb")}</span>
          <b>${t("catalog.howExample")}</b>
          <p>${t("catalog.howExampleText")}</p>
        </div>
        <div class="how-card">
          <span class="how-ico">${icon("target")}</span>
          <b>${t("catalog.howPractice")}</b>
          <p>${t("catalog.howPracticeText")}</p>
        </div>
      </div>
    </section>

    <div class="note mt-24">
      ${icon("bulb")}
      <span>${t("catalog.note")}</span>
    </div>

    <section class="section">
      <div class="app-cta-card">
        <span class="app-cta-ico">${icon("phone")}</span>
        <div class="app-cta-text">
          <b>${t("catalog.installTitle")}</b>
          <p>${t("catalog.installText")}</p>
        </div>
        <div class="app-cta-actions">
          <button class="btn btn-primary btn-sm" type="button" data-app-action="install">
            ${icon("download")} ${t("catalog.installBtn")}
          </button>
          <button class="btn btn-ghost btn-sm" type="button" data-app-action="share">
            ${icon("share")} ${t("catalog.shareBtn")}
          </button>
        </div>
      </div>
      <div class="app-foot-links">
        <a href="privacy.html">${t("footer.privacy")}</a>
        <span aria-hidden="true">·</span>
        <a href="https://github.com/Chatoe999/algebra-9" target="_blank" rel="noopener">${t("footer.source")}</a>
      </div>
    </section>
  `;
}
