import { isModuleDone, moduleCorrect } from "../state.js";
import { icon } from "../ui.js";
import { t, plural } from "../i18n.js";

/**
 * Полный список всех тем и уроков. Доступен из нижней навигации,
 * поэтому открыть любой урок можно независимо от прогресса.
 */
export function renderLessons(root, courses) {
  const totalModules = courses.reduce((n, c) => n + c.modules.length, 0);
  const doneModules = courses.reduce(
    (n, c) => n + c.modules.filter((m) => isModuleDone(m.id)).length,
    0
  );

  root.innerHTML = `
    <a class="backlink" href="#/">${icon("arrowLeft")} ${t("common.allTopics")}</a>

    <section class="hero">
      <div class="hero-main">
        <span class="eyebrow">${t("common.eyebrow")}</span>
        <h1>${t("lessons.title")}</h1>
        <p>${t("lessons.lead")}</p>
        <div class="hero-meta">
          <span>${icon("book")} ${courses.length} ${plural(courses.length, "topic")}</span>
          <span>${icon("target")} ${totalModules} ${plural(totalModules, "module")}</span>
          <span>${icon("check")} ${t("lessons.doneLine", { done: doneModules, total: totalModules })}</span>
        </div>
      </div>
    </section>

    ${courses
      .map((course) => {
        const done = course.modules.filter((m) => isModuleDone(m.id)).length;
        return `<section class="section">
          <div class="section-title">
            <h2><a href="#/course/${course.id}">${course.title}</a></h2>
            <span class="small">${t("lessons.courseLine", {
              done,
              total: course.modules.length,
            })}</span>
          </div>
          <div class="modules">
            ${course.modules
              .map((m, i) => {
                const isDone = isModuleDone(m.id);
                const solved = moduleCorrect(m.id);
                return `<a class="module-row ${isDone ? "is-done" : ""}"
                           href="#/lesson/${course.id}/${i}">
                  <span class="module-num">${isDone ? icon("check") : i + 1}</span>
                  <span class="module-info">
                    <b>${m.title}</b>
                    <small>${m.short}</small>
                  </span>
                  <span class="module-side">
                    <span class="task-count">${solved}/${m.tasks.length}</span>
                    <span class="minutes">${icon("clock")} ${m.minutes} ${t("common.min")}</span>
                    ${icon("arrowRight")}
                  </span>
                </a>`;
              })
              .join("")}
          </div>
        </section>`;
      })
      .join("")}

    <div class="note mt-24">
      ${icon("bulb")}
      <span>${t("lessons.tip")}</span>
    </div>
  `;
}
