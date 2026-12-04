import { checkAnswer, feedbackText } from "../math/check.js";
import {
  finishOge,
  getState,
  ogeStats,
  isModuleDone,
  moduleCorrect,
} from "../state.js";
import { icon, fmt } from "../ui.js";
import { t, plural, tagLabel, letters, joinPair, formatDate } from "../i18n.js";
import { shareResult } from "../pwa.js";

const DURATION_MS = 15 * 60 * 1000;
const VARIANT_SIZE = 10;

let session = null;

function cleanupTimer() {
  if (window.__algebraCleanup) {
    window.__algebraCleanup();
    window.__algebraCleanup = null;
  }
}

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function ogePool(courses) {
  const pool = [];
  for (const course of courses) {
    for (const module of course.modules) {
      for (const task of module.tasks) {
        if (!(task.tag || "").includes("ОГЭ")) continue;
        pool.push({
          ...task,
          courseId: course.id,
          courseTitle: course.title,
          moduleId: module.id,
          moduleTitle: module.title,
        });
      }
    }
  }
  return pool;
}

function answerText(task) {
  if (task.kind === "choice") return task.options[task.answer] ?? "";
  if (task.kind === "number") return fmt(task.answer);
  if (task.kind === "pair") {
    if (Array.isArray(task.answer)) return joinPair(task.answer.map((n) => fmt(n)));
    return `x = ${fmt(task.answer.x)}, y = ${fmt(task.answer.y)}`;
  }
  return String(task.answer);
}

function fmtTime(ms) {
  const total = Math.max(0, Math.round(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function startSession(courses) {
  const pool = ogePool(courses);
  const tasks = shuffle(pool).slice(0, Math.min(VARIANT_SIZE, pool.length));
  session = {
    tasks,
    index: 0,
    correct: 0,
    answers: [],
    result: null,
    given: "",
    startedAt: Date.now(),
    endsAt: Date.now() + DURATION_MS,
    finished: false,
    recorded: null,
  };
}

function startTimer(root) {
  cleanupTimer();
  const tick = () => {
    const left = session ? session.endsAt - Date.now() : 0;
    const el = root.querySelector("#oge-timer");
    if (el) el.textContent = fmtTime(left);
    const bar = root.querySelector("#oge-time-fill");
    if (bar) bar.style.width = `${Math.max(0, (left / DURATION_MS) * 100)}%`;
    if (left <= 0 && session && !session.finished) {
      finishSession(root, true);
    }
  };
  tick();
  const id = setInterval(tick, 1000);
  window.__algebraCleanup = () => clearInterval(id);
}

function finishSession(root, byTimeout = false) {
  if (!session || session.finished) return;
  session.finished = true;
  session.byTimeout = byTimeout;
  const total = session.tasks.length;
  const res = finishOge({ score: session.correct, total });
  session.recorded = res;
  cleanupTimer();
  const courses = session.courses || [];
  renderOge(root, courses);
}

function renderIntro(root, courses) {
  const stats = ogeStats();
  const pool = ogePool(courses);
  const last = stats.last;

  root.innerHTML = `
    <a class="backlink" href="#/">${icon("arrowLeft")} ${t("common.allTopics")}</a>
    <section class="oge-hero">
      <div>
        <span class="eyebrow">${t("oge.eyebrow")}</span>
        <h1>${t("oge.title")}</h1>
        <p>${t("oge.lead", { n: Math.min(VARIANT_SIZE, pool.length) })}</p>
        <div class="btn-row mt-8">
          <button class="btn btn-primary" id="oge-start" type="button">
            ${icon("flag")} ${t("oge.start")}
          </button>
          <a class="btn btn-ghost" href="#/errors">${t("common.errorsDiary")}</a>
        </div>
      </div>
      <aside class="oge-hero-side">
        <div class="stat-box"><b>${stats.best ? `${stats.best}%` : "—"}</b><span>${t("oge.best")}</span></div>
        <div class="stat-box"><b>${stats.attempts}</b><span>${plural(stats.attempts, "attempt")}</span></div>
        <div class="stat-box"><b>${pool.length}</b><span>${t("oge.bank", { n: pool.length, tasks: plural(pool.length, "exercise") })}</span></div>
      </aside>
    </section>

    <section class="section">
      <div class="section-title"><h2>${t("oge.how")}</h2></div>
      <div class="oge-rules">
        <div class="oge-rule"><span>1</span><b>${t("oge.rule1Title")}</b><p>${t("oge.rule1Text")}</p></div>
        <div class="oge-rule"><span>2</span><b>${t("oge.rule2Title")}</b><p>${t("oge.rule2Text")}</p></div>
        <div class="oge-rule"><span>3</span><b>${t("oge.rule3Title")}</b><p>${t("oge.rule3Text")}</p></div>
        <div class="oge-rule"><span>4</span><b>${t("oge.rule4Title")}</b><p>${t("oge.rule4Text")}</p></div>
      </div>
    </section>

    ${
      last
        ? `<section class="section">
            <div class="section-title"><h2>${t("oge.history")}</h2></div>
            <div class="oge-history">
              ${stats.sessions
                .slice(0, 5)
                .map(
                  (s) => `<div class="oge-history-row">
                    <span>${formatDate(s.at)}</span>
                    <b>${s.score} / ${s.total}</b>
                    <span class="status-pill">${s.percent}%</span>
                  </div>`
                )
                .join("")}
            </div>
          </section>`
        : ""
    }
  `;

  root.querySelector("#oge-start").addEventListener("click", () => {
    startSession(courses);
    session.courses = courses;
    renderOge(root, courses);
  });
}

function renderRunner(root, courses) {
  const task = session.tasks[session.index];
  const total = session.tasks.length;
  const LETTERS = letters();

  root.innerHTML = `
    <a class="backlink" href="#/">${icon("arrowLeft")} ${t("oge.exit")}</a>
    <section class="oge-runner">
      <div class="oge-runner-top">
        <div class="oge-progress-text">
          <span>${t("oge.taskOf", { n: session.index + 1, total })}</span>
          <span class="oge-score">${icon("check")} ${t("oge.correctCount", { n: session.correct })}</span>
        </div>
        <div class="oge-timer ${session.endsAt - Date.now() < 120000 ? "is-low" : ""}">
          ${icon("clock")} <b id="oge-timer">${fmtTime(session.endsAt - Date.now())}</b>
        </div>
      </div>
      <div class="progress oge-time"><i id="oge-time-fill" style="width:${Math.max(
        0,
        ((session.endsAt - Date.now()) / DURATION_MS) * 100
      )}%"></i></div>

      <article class="oge-card">
        <div class="oge-card-meta">
          <span class="oge-badge sm">${t("tag.oge")}</span>
          <span>${task.courseTitle} · ${task.moduleTitle}</span>
          ${task.tag ? `<span class="status-pill">${tagLabel(task.tag)}</span>` : ""}
        </div>
        <div class="oge-prompt">${task.prompt}</div>
        <div id="oge-answer"></div>
        <div id="oge-feedback"></div>
      </article>

      <div class="oge-runner-foot">
        <button class="btn btn-ghost" id="oge-skip" type="button">${t("oge.skip")}</button>
        <button class="btn btn-primary" id="oge-next" type="button" disabled>
          ${session.index + 1 === total ? t("common.finish") : t("oge.nextTask")} ${icon("arrowRight")}
        </button>
      </div>
    </section>
  `;

  const answerHost = root.querySelector("#oge-answer");
  const feedback = root.querySelector("#oge-feedback");
  const nextBtn = root.querySelector("#oge-next");
  const skipBtn = root.querySelector("#oge-skip");

  function lock() {
    answerHost.querySelectorAll("input, button").forEach((el) => (el.disabled = true));
  }

  function submit(given) {
    if (session.answerState) return;
    const result = checkAnswer(task, given);
    session.answerState = { given, result };
    if (result.ok) session.correct++;
    session.answers.push({ taskId: task.id, given, ok: result.ok });
    const scoreEl = root.querySelector(".oge-score");
    if (scoreEl) {
      scoreEl.innerHTML = `${icon("check")} ${t("oge.correctCount", {
        n: session.correct,
      })}`;
    }
    lock();
    if (result.ok) {
      feedback.innerHTML = `<div class="feedback ok">${icon("check")} ${t("oge.correctFeedback")}</div>`;
    } else {
      feedback.innerHTML = `<div class="feedback err">
        <b>${t("oge.wrong")}</b> ${feedbackText(result)}
        <span class="feedback-answer">${t("oge.rightAnswer", { answer: answerText(task) })}</span>
      </div>`;
    }
    feedback.innerHTML += `<div class="explain-box"><b>${t("lesson.explain")}</b>${task.explain}</div>`;
    nextBtn.disabled = false;
  }

  if (task.kind === "choice") {
    const list = document.createElement("div");
    list.className = "choices";
    task.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice";
      btn.innerHTML = `<span class="key">${LETTERS[i] || i + 1}</span><span>${opt}</span>`;
      btn.addEventListener("click", () => {
        if (session.answerState) return;
        if (i === task.answer) btn.classList.add("is-correct");
        else btn.classList.add("is-wrong");
        submit(i);
        list.querySelectorAll(".choice").forEach((b, k) => {
          if (k === task.answer) b.classList.add("is-correct");
        });
      });
      list.appendChild(btn);
    });
    answerHost.appendChild(list);
  } else {
    const row = document.createElement("div");
    row.className = "answer-row";
    const input = document.createElement("input");
    input.className = "answer-input";
    input.type = "text";
    input.autocomplete = "off";
    input.spellcheck = false;
    input.placeholder =
      task.kind === "interval"
        ? t("oge.placeholderInterval")
        : task.kind === "pair"
          ? t("oge.placeholderPair")
          : task.kind === "expression"
            ? t("oge.placeholderExpression")
            : t("oge.placeholderNumber");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-primary";
    btn.textContent = t("common.answer");

    const go = () => {
      const value = input.value.trim();
      if (!value) return input.focus();
      submit(value);
    };
    btn.addEventListener("click", go);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        go();
      }
    });
    row.appendChild(input);
    row.appendChild(btn);
    answerHost.appendChild(row);
  }

  nextBtn.addEventListener("click", () => {
    session.index++;
    session.answerState = null;
    if (session.index >= session.tasks.length) {
      finishSession(root);
    } else {
      renderOge(root, courses);
    }
  });

  skipBtn.addEventListener("click", () => {
    if (!session.answerState) {
      session.answers.push({ taskId: task.id, given: "", ok: false });
      session.answerState = { given: "", result: { ok: false, reason: "empty" } };
    }
    session.index++;
    session.answerState = null;
    if (session.index >= session.tasks.length) {
      finishSession(root);
    } else {
      renderOge(root, courses);
    }
  });

  startTimer(root);
}

function renderResult(root, courses) {
  const total = session.tasks.length;
  const score = session.correct;
  const percent = total ? Math.round((score / total) * 100) : 0;
  const grade = percent >= 85 ? 5 : percent >= 70 ? 4 : percent >= 50 ? 3 : 2;
  const awarded = session.recorded?.awarded || 0;
  const byTimeout = session.byTimeout;
  const stats = ogeStats();
  const mistakes = session.answers.filter((a) => !a.ok).length;

  root.innerHTML = `
    <a class="backlink" href="#/">${icon("arrowLeft")} ${t("common.allTopics")}</a>
    <section class="oge-result">
      <div class="oge-result-head">
        <span class="oge-badge">${t("tag.oge")}</span>
        <h1>${byTimeout ? t("oge.timeUp") : percent >= 80 ? t("oge.great") : t("oge.finished")}</h1>
        <p>${byTimeout ? t("oge.timeUpText") : t("oge.finishedText")}</p>
      </div>
      <div class="oge-score-big">
        <b>${score}</b><span>${t("oge.of", { total })}</span>
      </div>
      <div class="oge-grade-row">
        <div class="stat-box"><b>${percent}%</b><span>${t("oge.result")}</span></div>
        <div class="stat-box"><b>${grade}</b><span>${t("oge.grade")}</span></div>
        <div class="stat-box"><b>+${awarded}</b><span>${t("common.xp")}</span></div>
        <div class="stat-box"><b>${stats.best}%</b><span>${t("oge.bestShort")}</span></div>
      </div>
      <div class="oge-result-note">
        ${icon("bulb")}
        <span>${
          mistakes
            ? t("oge.mistakesNote", {
                n: mistakes,
                errors: plural(mistakes, "error"),
                countWord: mistakes === 1 ? "is" : "are",
              })
            : t("oge.noMistakes")
        }</span>
      </div>
      <div class="btn-row" style="justify-content:center">
        <button class="btn btn-primary" id="oge-again" type="button">${icon("refresh")} ${t("oge.again")}</button>
        <button class="btn btn-ghost" id="oge-share" type="button">${icon("share")} ${t("oge.share")}</button>
        <a class="btn btn-ghost" href="#/errors">${t("common.errorsDiary")}</a>
        <a class="btn btn-ghost" href="#/">${t("done.toTopics")}</a>
      </div>
    </section>
  `;

  root.querySelector("#oge-again").addEventListener("click", () => {
    session = null;
    renderOge(root, courses);
  });

  root.querySelector("#oge-share").addEventListener("click", () => {
    shareResult({ score, total });
  });
}

export function renderOge(root, courses) {
  cleanupTimer();
  if (!session) {
    renderIntro(root, courses);
    return;
  }
  session.courses = courses;
  if (session.finished) renderResult(root, courses);
  else renderRunner(root, courses);
}
