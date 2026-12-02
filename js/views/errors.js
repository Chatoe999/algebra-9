import { getState, removeMistake } from "../state.js";
import { icon, escapeHtml, fmt } from "../ui.js";
import { t, plural, formatDate, joinPair } from "../i18n.js";

function answerText(task) {
  if (!task) return "";
  if (task.kind === "choice") return task.options[task.answer] ?? "";
  if (task.kind === "number") return fmt(task.answer);
  if (task.kind === "pair") {
    if (Array.isArray(task.answer)) return joinPair(task.answer.map((n) => fmt(n)));
    return `x = ${fmt(task.answer.x)}, y = ${fmt(task.answer.y)}`;
  }
  return String(task.answer);
}

export function renderErrors(root, courses) {
  const state = getState();
  const allModules = courses.flatMap((course) =>
    course.modules.map((mod, index) => ({ mod, course, index }))
  );
  const findModule = (moduleId) => allModules.find((m) => m.mod.id === moduleId);
  const findTask = (taskId) => {
    for (const course of courses) {
      for (const mod of course.modules) {
        const task = mod.tasks.find((t2) => t2.id === taskId);
        if (task) return task;
      }
    }
    return null;
  };
  const unresolved = state.mistakes.filter((m) => !m.resolved).length;

  if (!state.mistakes.length) {
    root.innerHTML = `
      <div class="page-head">
        <div class="eyebrow">${t("errors.eyebrow")}</div>
        <h1>${t("errors.emptyTitle")}</h1>
        <p class="lead">${t("errors.emptyLead")}</p>
      </div>
      <div class="empty">
        <div class="empty-ico">${icon("check")}</div>
        <h3>${t("errors.cleanTitle")}</h3>
        <p>${t("errors.cleanText")}</p>
        <a class="btn btn-primary mt-16" href="#/">${t("done.toTopics")} ${icon("arrowRight")}</a>
      </div>
    `;
    return;
  }

  const entries = [...state.mistakes].sort(
    (a, b) => Number(Boolean(a.resolved)) - Number(Boolean(b.resolved)) || b.at - a.at
  );

  const unresolvedPart = unresolved
    ? t("errors.unresolvedPart", {
        n: unresolved,
        unresolved: plural(unresolved, "unresolved"),
      })
    : "";

  root.innerHTML = `
    <div class="page-head">
      <div class="eyebrow">${t("errors.eyebrow")}</div>
      <h1>${unresolved ? t("errors.titleTodo") : t("errors.titleDone")}</h1>
      <p class="lead">${t("errors.lead", {
        n: state.mistakes.length,
        entries: plural(state.mistakes.length, "entry"),
        unresolvedPart,
      })}</p>
    </div>
    <div class="error-list">
      ${entries
        .map((m) => {
          const found = findModule(m.moduleId);
          const mod = found?.mod;
          const task = findTask(m.taskId);
          const prompt = task?.prompt || m.prompt;
          const right = task ? answerText(task) : m.answer;
          const when = formatDate(m.at);
          return `<article class="error-card ${m.resolved ? "is-resolved" : ""}" data-task="${m.taskId}">
            <div class="error-meta">
              <span class="error-pill ${m.resolved ? "resolved" : ""}">${
                m.resolved ? t("errors.statusResolved") : t("errors.statusError")
              }</span>
              <span>${mod ? mod.title : t("errors.topic")}</span>
              ${found ? `<span>·</span><span>${found.course.title}</span>` : ""}
              <span>·</span>
              <span>${when}</span>
              ${m.count > 1 ? `<span>·</span><span>${m.count} ${plural(m.count, "attempt")}</span>` : ""}
            </div>
            <div class="error-prompt">${prompt}</div>
            <div class="error-answers">
              <span class="was">${t("errors.yourAnswer")}: <b>${escapeHtml(m.given)}</b></span>
              <span class="right">${t("errors.rightAnswer")}: <b>${escapeHtml(right)}</b></span>
            </div>
            <div class="btn-row">
              ${
                found
                  ? `<a class="btn btn-ghost btn-sm" href="#/lesson/${found.course.id}/${found.index}">
                      ${icon("target")} ${m.resolved ? t("common.repeat") : t("common.practice")}
                    </a>`
                  : ""
              }
              <button type="button" class="link-btn" data-forget="${m.taskId}">
                ${icon("trash")} ${t("errors.remove")}
              </button>
            </div>
          </article>`;
        })
        .join("")}
    </div>
    <div class="note mt-24">
      ${icon("bulb")}
      <span>${unresolved ? t("errors.tipTodo") : t("errors.tipDone")}</span>
    </div>
  `;

  root.querySelectorAll("[data-forget]").forEach((btn) => {
    btn.addEventListener("click", () => {
      removeMistake(btn.dataset.forget);
      renderErrors(root, courses);
    });
  });
}
