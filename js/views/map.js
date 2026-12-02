import { getState, isModuleDone, moduleCorrect, dueReviews } from "../state.js";
import { icon } from "../ui.js";
import { t, plural } from "../i18n.js";

export function renderMap(root, course) {
  const modules = course.modules;
  const totalModules = modules.length;
  const doneCount = modules.filter((m) => isModuleDone(m.id)).length;
  const pct = Math.round((doneCount / totalModules) * 100);
  const nextIndex = modules.findIndex((m) => !isModuleDone(m.id));
  const current = nextIndex === -1 ? 0 : nextIndex;
  const totalTasks = modules.reduce((sum, m) => sum + m.tasks.length, 0);
  const solved = modules.reduce((sum, m) => sum + moduleCorrect(m.id), 0);
  const due = dueReviews();
  const allDone = doneCount === totalModules;
  const ogeTasks = modules.reduce(
    (n, m) => n + m.tasks.filter((t2) => (t2.tag || "").includes("ОГЭ")).length,
    0
  );

  root.innerHTML = `
    <a class="backlink" href="#/">${icon("arrowLeft")} ${t("common.allTopics")}</a>

    <section class="hero">
      <div class="hero-main">
        <span class="eyebrow">${t("common.eyebrow")}</span>
        <h1>${course.title}</h1>
        <p>${t("map.lead", {
          description: course.description,
          n: totalModules,
          modules: plural(totalModules, "module"),
        })}</p>
        <div class="btn-row mt-8">
          <a class="btn btn-primary" href="#/lesson/${course.id}/${allDone ? 0 : current}">
            ${allDone ? t("map.repeatTopic") : doneCount ? t("common.continue") : t("map.startTopic")}
            ${icon("arrowRight")}
          </a>
          <a class="btn btn-ghost" href="#/errors">${t("common.errorsDiary")}</a>
        </div>
        <div class="hero-meta">
          <span>${icon("clock")} ${t("map.minutes", { n: course.minutes })}</span>
          <span>${icon("book")} ${totalModules} ${plural(totalModules, "module")}</span>
          <span>${icon("target")} ${totalTasks} ${plural(totalTasks, "task")}</span>
        </div>
      </div>
      <aside class="hero-side">
        <div class="hero-stat-row">
          <span>${t("map.progress")}</span>
          <span><b>${pct}%</b></span>
        </div>
        <div class="progress"><i style="width:${pct}%"></i></div>
        <div class="hero-stat-row">
          <span>${t("map.modulesStat")}<b>${doneCount} / ${totalModules}</b></span>
          <span>${t("map.solvedStat")}<b>${solved} / ${totalTasks}</b></span>
        </div>
      </aside>
    </section>

    ${
      due.length
        ? `<div class="banner mt-16">
            <span class="banner-ico">${icon("refresh")}</span>
            <div class="banner-text">
              <b>${t("map.dueTitle")}</b>
              <span>${t("map.dueText")}</span>
            </div>
            <a class="btn btn-ghost btn-sm" href="#/lesson/${course.id}/${
              modules.findIndex((m) => m.id === due[0].moduleId)
            }">${t("common.repeat")}</a>
          </div>`
        : ""
    }

    <section class="section">
      <div class="section-title">
        <h2>${t("map.modulesTitle")}</h2>
        <span class="small">${t("map.doneLine", { done: doneCount, total: totalModules })}</span>
      </div>
      <div class="modules">
        ${modules
          .map((m, i) => {
            const done = isModuleDone(m.id);
            const isCurrent = !done && i === nextIndex;
            const solvedHere = moduleCorrect(m.id);
            const oge = m.tasks.filter((t2) => (t2.tag || "").includes("ОГЭ")).length;
            return `<a class="module-row ${done ? "is-done" : ""} ${isCurrent ? "is-current" : ""}"
                       href="#/lesson/${course.id}/${i}">
              <span class="module-num">${done ? icon("check") : i + 1}</span>
              <span class="module-info">
                <b>${m.title}</b>
                <small>${m.short}${oge ? ` · ${oge} ${plural(oge, "task")} ${t("tag.oge")}` : ""}</small>
              </span>
              <span class="module-side">
                <span class="task-count">${solvedHere}/${m.tasks.length}</span>
                ${
                  done
                    ? `<span class="status-pill" style="background:var(--good-soft);color:var(--good)">${t("map.statusDone")}</span>`
                    : isCurrent
                      ? `<span class="status-pill">${t("map.statusNow")}</span>`
                      : `<span class="minutes">${icon("clock")} ${m.minutes} ${t("common.min")}</span>`
                }
                ${icon("arrowRight")}
              </span>
            </a>`;
          })
          .join("")}
      </div>
    </section>

    ${
      ogeTasks
        ? `<section class="section">
            <a class="oge-banner compact" href="#/oge">
              <span class="oge-badge">${t("tag.oge")}</span>
              <div class="oge-banner-text">
                <b>${t("map.ogeTitle")}</b>
                <span>${t("map.ogeText", { n: ogeTasks, tasks: plural(ogeTasks, "exercise") })}</span>
              </div>
              <span class="btn btn-primary btn-sm">${t("map.toTrainer")} ${icon("arrowRight")}</span>
            </a>
          </section>`
        : ""
    }

    <div class="note mt-24">
      ${icon("bulb")}
      <span>${t("map.tip")}</span>
    </div>
  `;
}
