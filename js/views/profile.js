import {
  getState,
  levelInfo,
  moduleCorrect,
  isModuleDone,
  resetProgress,
  exportProgress,
  ogeStats,
} from "../state.js";
import { icon, fmt, toast } from "../ui.js";
import { t, plural, formatDate } from "../i18n.js";

export function renderProfile(root, courses) {
  const state = getState();
  const level = levelInfo(state.xp);
  const allModules = courses.flatMap((c) =>
    c.modules.map((m) => ({ ...m, courseId: c.id, courseTitle: c.title }))
  );
  const doneCount = allModules.filter((m) => isModuleDone(m.id)).length;
  const totalTasks = allModules.reduce((s, m) => s + m.tasks.length, 0);
  const oge = ogeStats();

  const reviews = state.reviews
    .slice()
    .sort((a, b) => a.due - b.due)
    .map((r) => {
      const mod = allModules.find((m) => m.id === r.moduleId);
      if (!mod) return "";
      const course = courses.find((c) => c.id === mod.courseId);
      if (!course) return "";
      const moduleIndex = course.modules.findIndex((m) => m.id === mod.id);
      const dueDate = formatDate(r.due, { day: "numeric", month: "long" });
      const isDue = r.due <= Date.now();
      return `<div class="module-row">
        <span class="module-num">${isDue ? icon("refresh") : icon("clock")}</span>
        <span class="module-info">
          <b>${mod.title}</b>
          <small>${mod.courseTitle} · ${isDue ? t("profile.due") : t("profile.scheduled", { date: dueDate })}</small>
        </span>
        <span class="module-side">
          <a class="btn btn-ghost btn-sm" href="#/lesson/${course.id}/${moduleIndex}">${t("common.repeat")}</a>
        </span>
      </div>`;
    })
    .join("");

  root.innerHTML = `
    <div class="page-head">
      <div class="eyebrow">${t("profile.eyebrow")}</div>
      <h1>${t("profile.title")}</h1>
      <p class="lead">${t("profile.lead")}</p>
    </div>

    <div class="profile-grid">
      <div>
        <div class="level-band">
          <div class="lvl"><b>${t("profile.level", { n: level.level })}</b><span>${level.into} / ${level.need} ${t("common.xp")}</span></div>
          <div class="progress"><i style="width:${level.pct}%"></i></div>
          <div class="small muted mt-8">${t("profile.toNext", { n: level.need - level.into })}</div>
        </div>

        <div class="stat-grid mt-16">
          <div class="stat-box"><b>${fmt(state.xp)}</b><span>${t("profile.totalXp")}</span></div>
          <div class="stat-box"><b>${state.solvedTasks} / ${totalTasks}</b><span>${t("profile.tasksSolved")}</span></div>
          <div class="stat-box"><b>${state.streak.current}</b><span>${t("profile.streak")}</span></div>
          <div class="stat-box"><b>${state.streak.best}</b><span>${t("profile.bestStreak")}</span></div>
        </div>
      </div>

      <section class="card" style="padding:20px">
        <h3>${t("profile.topics")}</h3>
        <div class="skills mt-16">
          ${courses
            .map((course) => {
              const modules = course.modules;
              const done = modules.filter((m) => isModuleDone(m.id)).length;
              const correct = modules.reduce((n, m) => n + moduleCorrect(m.id), 0);
              const tasks = modules.reduce((n, m) => n + m.tasks.length, 0);
              const pct = tasks ? Math.round((correct / tasks) * 100) : 0;
              const label = done === modules.length
                ? t("catalog.statusDone")
                : correct
                  ? `${pct}%`
                  : t("profile.notStarted");
              return `<a class="skill skill-link" href="#/course/${course.id}">
                <span class="skill-name">${course.title}</span>
                <span class="skill-val">${label}</span>
                <div class="progress ${pct === 100 ? "good" : ""}"><i style="width:${pct}%"></i></div>
              </a>`;
            })
            .join("")}
        </div>
        <div class="small muted mt-16">${t("profile.ogeLine", {
          best: oge.best ? `${oge.best}%` : t("catalog.bestNone"),
          n: oge.attempts,
          attempts: plural(oge.attempts, "attempt"),
        })}</div>
      </section>
    </div>

    ${
      reviews
        ? `<section class="section">
            <div class="section-title"><h2>${t("profile.review")}</h2><span class="small">${t("profile.intervalReturns")}</span></div>
            <div class="modules">${reviews}</div>
          </section>`
        : ""
    }

    <section class="section">
      <div class="section-title"><h2>${t("profile.data")}</h2></div>
      <div class="danger-zone" style="margin-top:0">
        <div>
          <b>${t("profile.localTitle")}</b>
          <p>${t("profile.localText", { done: doneCount, total: allModules.length })}</p>
        </div>
        <div class="btn-row">
          <button type="button" class="btn btn-ghost btn-sm" id="export-btn">${icon("book")} ${t("profile.download")}</button>
          <button type="button" class="btn btn-ghost btn-sm" id="reset-btn">${icon("trash")} ${t("profile.reset")}</button>
        </div>
      </div>
      <div class="app-foot-links">
        <a href="privacy.html">${t("footer.privacy")}</a>
        <span aria-hidden="true">·</span>
        <a href="https://github.com/Chatoe999/algebra-9" target="_blank" rel="noopener">${t("footer.source")}</a>
      </div>
    </section>
  `;

  root.querySelector("#export-btn").addEventListener("click", () => {
    const blob = new Blob([exportProgress()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "algebra9-progress.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast(t("profile.copySaved"));
  });

  root.querySelector("#reset-btn").addEventListener("click", () => {
    const ok = window.confirm(t("profile.resetConfirm"));
    if (!ok) return;
    resetProgress();
    renderProfile(root, courses);
    toast(t("profile.resetDone"), "info");
  });
}
