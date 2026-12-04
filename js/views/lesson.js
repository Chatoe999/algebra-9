import { createGraph } from "../graph.js";
import { checkAnswer, feedbackText } from "../math/check.js";
import {
  getState,
  answerTask,
  recordMistake,
  isModuleDone,
  moduleCorrect,
} from "../state.js";
import { icon, fmt, toast } from "../ui.js";
import { t, plural, tagLabel, letters, joinPair } from "../i18n.js";

function answerText(task) {
  if (task.kind === "choice") return task.options[task.answer] ?? "";
  if (task.kind === "number") return fmt(task.answer);
  if (task.kind === "pair") {
    if (Array.isArray(task.answer)) return joinPair(task.answer.map((n) => fmt(n)));
    return `x = ${fmt(task.answer.x)}, y = ${fmt(task.answer.y)}`;
  }
  return String(task.answer);
}

// Подсказываем только формат ответа. Значение из ask.placeholder не берём:
// в старых материалах там бывает записан сам ответ.
function answerPlaceholder(kind) {
  if (kind === "number") return t("lesson.placeholderNumber");
  if (kind === "interval") return t("lesson.placeholderInterval");
  if (kind === "pair") return t("lesson.placeholderPair");
  return t("lesson.placeholderExpression");
}

function stepperHtml(course, current) {
  return course.modules
    .map((m, i) => {
      const done = isModuleDone(m.id);
      const cls = [i === current ? "is-current" : "", done ? "is-done" : ""]
        .filter(Boolean)
        .join(" ");
      return `<a class="step ${cls}" href="#/lesson/${course.id}/${i}" title="${m.title}">
        ${done ? icon("check") : i + 1}
      </a>`;
    })
    .join("");
}

export function renderLesson(root, course, index) {
  const state = getState();
  const module = course.modules[index];
  const total = module.tasks.length;
  const correctBefore = moduleCorrect(module.id);
  const pct = total ? Math.round((correctBefore / total) * 100) : 0;
  const LETTERS = letters();

  root.innerHTML = `
    <div class="lesson-head">
      <a class="backlink" href="#/course/${course.id}">${icon("arrowLeft")} ${t("common.backToCourse")}</a>
      <div class="lesson-title-row">
        <div>
          <div class="eyebrow">${course.grade} · ${t("lesson.module", { n: index + 1, total: course.modules.length })}</div>
          <h1>${module.title}</h1>
          <div class="mini">${module.short} · ~${module.minutes} ${t("common.min")}</div>
        </div>
        <span class="chip">${icon("target")}<b id="lesson-progress-num">${correctBefore}</b>&nbsp;/ ${total}</span>
      </div>
      <div class="progress" aria-hidden="true"><i id="lesson-progress-fill" style="width:${pct}%"></i></div>
      <div class="stepper" id="stepper">${stepperHtml(course, index)}</div>
    </div>
    <div class="lesson-flow" id="lesson-flow"></div>
    <div class="lesson-footer">
      <div>
        ${index > 0
          ? `<a class="btn btn-ghost btn-sm" href="#/lesson/${course.id}/${index - 1}">${icon("arrowLeft")} ${t("common.back")}</a>`
          : `<a class="btn btn-ghost btn-sm" href="#/course/${course.id}">${t("common.backToCourse")}</a>`}
      </div>
      <div class="progress-wrap">
        <span>${t("lesson.progressLabel")}</span>
        <div class="progress"><i id="lesson-progress-fill-2" style="width:${pct}%"></i></div>
      </div>
      <a class="btn btn-primary btn-sm" id="next-btn" href="#/lesson/${course.id}/${index + 1}">
        ${index + 1 < course.modules.length ? t("common.next") : t("common.finish")} ${icon("arrowRight")}
      </a>
    </div>
  `;

  const flow = root.querySelector("#lesson-flow");
  const taskStates = new Map();

  // ── цель урока ───────────────────────────────────────────────
  addBlock(
    flow,
    t("lesson.goal"),
    "target",
    `<p>${module.goal}</p>`,
    "block-goal"
  );

  // ── блоки контента ───────────────────────────────────────────
  for (const block of module.blocks) {
    if (block.type === "theory") {
      const wrap = addBlock(flow, t("lesson.theory"), "book", block.html);
      if (block.check) wrap.appendChild(renderQuickCheck(block.check));
    } else if (block.type === "graph") {
      const wrap = addBlock(flow, t("lesson.interactive"), "target", "");
      wrap.appendChild(createGraph({ ...block.config, caption: block.caption }));
    } else if (block.type === "example") {
      flow.appendChild(renderExample(block));
    }
  }

  // ── практика ─────────────────────────────────────────────────
  const practiceWrap = document.createElement("section");
  practiceWrap.className = "block";
  practiceWrap.innerHTML = `
    <div class="practice-head">
      <h3>${t("lesson.practice")}</h3>
      <span>${t("lesson.tasksLine", { n: total, tasks: plural(total, "task") })}</span>
    </div>
    <div class="tasks" id="tasks"></div>
  `;
  flow.appendChild(practiceWrap);
  const tasksHost = practiceWrap.querySelector("#tasks");

  module.tasks.forEach((task, i) => {
    const wasCorrect = (state.modules[module.id]?.correct || []).includes(task.id);
    const st = {
      status: wasCorrect ? "correct" : "idle",
      hint: false,
      revealed: false,
      attempts: 0,
    };
    taskStates.set(task.id, st);
    tasksHost.appendChild(renderTask(task, i, st, module, total));
  });

  // ── итог ─────────────────────────────────────────────────────
  const summary = document.createElement("section");
  summary.className = "block";
  summary.id = "summary-block";
  summary.innerHTML = `
    <div class="block-label">${icon("flag")} ${t("lesson.remember")}</div>
    <div class="summary-list">
      ${module.facts
        .map(
          (f) => `<div class="summary-item"><span class="tick">${icon("check")}</span><span>${f}</span></div>`
        )
        .join("")}
    </div>
    <div id="review-note"></div>
  `;
  flow.appendChild(summary);
  paintReviewNote(module.id);

  // ── обновление прогресса ─────────────────────────────────────
  function refreshProgress() {
    const current = moduleCorrect(module.id);
    const percent = total ? Math.round((current / total) * 100) : 0;
    root.querySelector("#lesson-progress-num").textContent = current;
    const f1 = root.querySelector("#lesson-progress-fill");
    const f2 = root.querySelector("#lesson-progress-fill-2");
    if (f1) f1.style.width = percent + "%";
    if (f2) f2.style.width = percent + "%";
    const stepper = root.querySelector("#stepper");
    if (stepper) stepper.innerHTML = stepperHtml(course, index);
    paintReviewNote(module.id);
  }

  function paintReviewNote(moduleId) {
    const note = root.querySelector("#review-note");
    if (!note) return;
    if (isModuleDone(moduleId)) {
      note.innerHTML = `
        <div class="note mt-16">
          ${icon("refresh")}
          <span>${t("lesson.reviewNote")}</span>
        </div>`;
    }
  }

  // ── отрисовка задачи ─────────────────────────────────────────
  function renderTask(task, idx, st, mod, totalTasks) {
    const card = document.createElement("article");
    card.className = "task";
    card.dataset.taskId = task.id;

    card.innerHTML = `
      <div class="task-head">
        <span class="task-num">${t("lesson.task", { n: idx + 1 })}${task.tag ? ` · ${tagLabel(task.tag)}` : ""}</span>
        <span class="task-status"></span>
      </div>
      <div class="task-prompt">${task.prompt}</div>
      <div class="task-body"></div>
      <div class="task-tools"></div>
      <div class="feedback-slot"></div>
      <div class="hint-slot"></div>
      <div class="explain-slot"></div>
    `;

    const body = card.querySelector(".task-body");
    const tools = card.querySelector(".task-tools");
    const statusEl = card.querySelector(".task-status");
    const feedback = card.querySelector(".feedback-slot");
    const hintSlot = card.querySelector(".hint-slot");
    const explainSlot = card.querySelector(".explain-slot");

    const hintBtn = document.createElement("button");
    hintBtn.type = "button";
    hintBtn.className = "link-btn";
    hintBtn.innerHTML = `${icon("bulb")} ${t("lesson.hint")}`;

    const solveBtn = document.createElement("button");
    solveBtn.type = "button";
    solveBtn.className = "link-btn hidden";
    solveBtn.innerHTML = `${icon("book")} ${t("lesson.showSolution")}`;

    let input = null;
    let submit = null;

    function paintStatus() {
      card.classList.toggle("is-correct", st.status === "correct");
      card.classList.toggle("is-wrong", st.status === "wrong");
      if (st.status === "correct") {
        statusEl.innerHTML = `${icon("check")} ${t("lesson.statusCorrect")}`;
      } else if (st.status === "wrong") {
        statusEl.textContent = t("lesson.statusWrong");
      } else if (st.status === "revealed") {
        statusEl.textContent = t("lesson.statusRevealed");
      } else {
        statusEl.textContent = t("lesson.statusIdle");
      }
    }

    function showHint() {
      if (st.hint) return;
      st.hint = true;
      hintSlot.innerHTML = `<div class="hint-box"><b>${t("lesson.hint")}</b>${task.hint}</div>`;
      hintBtn.classList.add("hidden");
    }

    function showExplain() {
      explainSlot.innerHTML = `<div class="explain-box"><b>${t("lesson.explain")}</b>${task.explain}</div>`;
      solveBtn.classList.add("hidden");
    }

    function lockTask() {
      if (input) {
        input.disabled = true;
        if (submit) submit.disabled = true;
      }
      card.querySelectorAll(".choice").forEach((btn) => {
        btn.disabled = true;
      });
    }

    function applyResult(result, given) {
      if (result.ok) {
        st.status = "correct";
        st.attempts += 1;
        paintStatus();
        lockTask();
        showHintOff();
        const xp = st.revealed ? 0 : 10;
        const bonus = st.revealed || st.hint ? 0 : 5;
        const res = answerTask({
          moduleId: mod.id,
          taskId: task.id,
          total: totalTasks,
          correct: true,
          xp,
          bonus,
        });
        const gained = res.awarded;
        feedback.innerHTML = `<div class="feedback ok">
          ${gained > 0 ? t("lesson.correctXp", { n: gained }) : t("lesson.correct")}
          ${st.hint ? ` ${t("lesson.hintUsed")}` : ""}
        </div>`;
        showExplain();
        if (res.justDone) {
          toast(t("lesson.moduleDoneToast"));
          refreshProgress();
        }
        refreshProgress();
      } else {
        st.status = "wrong";
        st.attempts += 1;
        paintStatus();
        recordMistake({
          taskId: task.id,
          moduleId: mod.id,
          prompt: task.prompt,
          given,
          answer: answerText(task),
        });
        const reason = feedbackText(result);
        feedback.innerHTML = `<div class="feedback err">${reason}</div>`;
        if (st.attempts >= 2) solveBtn.classList.remove("hidden");
      }
    }

    function showHintOff() {
      hintBtn.classList.add("hidden");
      hintSlot.innerHTML = "";
    }

    if (task.kind === "choice") {
      const choices = document.createElement("div");
      choices.className = "choices";
      task.options.forEach((opt, i) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice";
        btn.innerHTML = `<span class="key">${LETTERS[i] || i + 1}</span><span>${opt}</span>`;
        btn.addEventListener("click", () => {
          if (st.status === "correct") return;
          btn.classList.add(i === task.answer ? "is-correct" : "is-wrong");
          applyResult(
            checkAnswer(task, i),
            `${LETTERS[i] || i + 1}. ${opt.replace(/<[^>]+>/g, "")}`
          );
          if (st.status === "correct") {
            choices.querySelectorAll(".choice").forEach((b, k) => {
              if (k === task.answer) b.classList.add("is-correct");
            });
          }
        });
        choices.appendChild(btn);
      });
      body.appendChild(choices);
    } else {
      const row = document.createElement("div");
      row.className = "answer-row";
      input = document.createElement("input");
      input.className = "answer-input";
      input.type = "text";
      input.inputMode = "text";
      input.placeholder = answerPlaceholder(task.kind);
      input.autocomplete = "off";
      input.spellcheck = false;
      input.setAttribute("aria-label", t("lesson.answerAria"));

      submit = document.createElement("button");
      submit.type = "button";
      submit.className = "btn btn-primary";
      submit.textContent = t("common.check");

      const trySubmit = () => {
        if (st.status === "correct") return;
        const value = input.value.trim();
        if (!value) {
          input.focus();
          return;
        }
        applyResult(checkAnswer(task, value), value);
      };

      submit.addEventListener("click", trySubmit);
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          trySubmit();
        }
      });

      row.appendChild(input);
      row.appendChild(submit);
      body.appendChild(row);

      if (task.kind === "expression") {
        const tip = document.createElement("div");
        tip.className = "small muted mt-8";
        tip.innerHTML = t("lesson.expressionTip");
        body.appendChild(tip);
      } else if (task.kind === "interval") {
        const tip = document.createElement("div");
        tip.className = "small muted mt-8";
        tip.innerHTML = t("lesson.intervalTip");
        body.appendChild(tip);
      } else if (task.kind === "pair") {
        const tip = document.createElement("div");
        tip.className = "small muted mt-8";
        tip.innerHTML = t("lesson.pairTip");
        body.appendChild(tip);
      }
    }

    hintBtn.addEventListener("click", showHint);
    solveBtn.addEventListener("click", () => {
      st.revealed = true;
      st.status = st.status === "correct" ? "correct" : "revealed";
      paintStatus();
      showExplain();
      feedback.innerHTML = "";
      if (input) {
        input.disabled = false;
      }
    });

    tools.appendChild(hintBtn);
    tools.appendChild(solveBtn);

    if (st.status === "correct") {
      paintStatus();
      lockTask();
      showExplain();
      hintBtn.classList.add("hidden");
      feedback.innerHTML = `<div class="feedback ok">${icon("check")} ${t("lesson.alreadySolved")}</div>`;
    } else {
      paintStatus();
    }

    return card;
  }

  // ── кнопка «Дальше» ─────────────────────────────────────────
  const nextBtn = root.querySelector("#next-btn");
  if (index + 1 >= course.modules.length) {
    nextBtn.setAttribute("href", `#/lesson/${course.id}/done`);
  }
}

function addBlock(flow, label, iconName, html, extraClass = "") {
  const section = document.createElement("section");
  section.className = "block " + extraClass;
  section.innerHTML = `
    <div class="block-label">${icon(iconName)} ${label}</div>
    ${html}
  `;
  flow.appendChild(section);
  return section;
}

function renderQuickCheck(check) {
  const wrap = document.createElement("div");
  wrap.className = "quickcheck";
  wrap.innerHTML = `<b>${check.q}</b><div class="qc-options"></div><div class="qc-explain"></div>`;

  const options = wrap.querySelector(".qc-options");
  const explain = wrap.querySelector(".qc-explain");
  let solved = false;

  check.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "qc-option";
    btn.textContent = opt;
    btn.addEventListener("click", () => {
      if (solved) return;
      if (i === check.answer) {
        solved = true;
        btn.classList.add("is-correct");
        options.querySelectorAll("button").forEach((b) => (b.disabled = true));
        explain.textContent = check.explain || "";
      } else {
        btn.classList.add("is-wrong");
        btn.disabled = true;
        explain.innerHTML = `<span class="muted">${t("lesson.quickWrong")}</span>`;
      }
    });
    options.appendChild(btn);
  });

  return wrap;
}

function renderExample(block) {
  const section = document.createElement("section");
  section.className = "block";
  section.innerHTML = `
    <div class="block-label">${icon("book")} ${t("lesson.example")}</div>
    <h3>${block.title}</h3>
    <div class="example-steps"></div>
    <div class="example-foot"></div>
  `;

  const steps = block.steps.map((s) => (typeof s === "string" ? { html: s } : s));
  const solved = steps.map((s) => !s.ask);
  const stepsHost = section.querySelector(".example-steps");
  const foot = section.querySelector(".example-foot");
  let shown = 1;

  function stepMarkup(step, i) {
    const ask = step.ask;
    let extra = "";
    if (ask && !solved[i]) {
      extra = `<div class="step-check" data-step="${i}">
        <label>${ask.label || t("lesson.stepLabel")}</label>
        <div class="step-check-row">
          <input class="answer-input step-input" type="text" autocomplete="off" spellcheck="false"
                 placeholder="${answerPlaceholder(ask.kind)}" aria-label="${t("lesson.stepAria", { n: i + 1 })}" />
          <button class="btn btn-primary btn-sm" type="button">${t("common.check")}</button>
        </div>
        <div class="step-feedback"></div>
      </div>`;
    } else if (ask && solved[i]) {
      extra = `<div class="step-done">${icon("check")} ${t("lesson.stepDone")}</div>`;
    }
    return `<div class="example-step">
      <b>${t("lesson.step", { n: i + 1 })}</b>
      <p>${step.html}</p>
      ${extra}
    </div>`;
  }

  function wireChecks() {
    stepsHost.querySelectorAll(".step-check").forEach((box) => {
      const i = Number(box.dataset.step);
      const ask = steps[i].ask;
      const input = box.querySelector("input");
      const btn = box.querySelector("button");
      const fb = box.querySelector(".step-feedback");

      const check = () => {
        const value = input.value.trim();
        if (!value) return input.focus();
        const result = checkAnswer(ask, value);
        if (result.ok) {
          solved[i] = true;
          paint();
        } else {
          fb.className = "step-feedback err";
          fb.textContent = feedbackText(result);
          input.select();
        }
      };

      btn.addEventListener("click", check);
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          check();
        }
      });
    });
  }

  function paint() {
    stepsHost.innerHTML = steps
      .slice(0, shown)
      .map((step, i) => stepMarkup(step, i))
      .join("");
    wireChecks();

    const visibleSolved = steps.slice(0, shown).every((_, i) => solved[i]);

    if (shown < steps.length) {
      foot.innerHTML = `<button type="button" class="btn btn-ghost btn-sm mt-16"
        ${visibleSolved ? "" : "disabled"}>
        ${t("lesson.stepNext", { n: shown + 1, total: steps.length })} ${icon("arrowRight")}
      </button>
      ${visibleSolved ? "" : `<div class="small muted mt-8">${t("lesson.stepFirst")}</div>`}`;
      const next = foot.querySelector("button");
      if (next && visibleSolved) {
        next.addEventListener("click", () => {
          shown++;
          paint();
        });
      }
    } else if (solved.every(Boolean)) {
      foot.innerHTML = block.final
        ? `<div class="note mt-16">${icon("bulb")}<span>${block.final}</span></div>`
        : "";
    } else {
      foot.innerHTML = `<div class="small muted mt-16">${t("lesson.stepLast")}</div>`;
    }
  }

  paint();
  return section;
}

export function renderDone(root, course) {
  const state = getState();
  const doneCount = course.modules.filter((m) => isModuleDone(m.id)).length;
  const totalModules = course.modules.length;
  const allDone = doneCount === totalModules;
  const nextIndex = course.modules.findIndex((m) => !isModuleDone(m.id));
  const mistakes = state.mistakes.filter((m) => !m.resolved).length;

  root.innerHTML = `
    <div class="lesson-head">
      <a class="backlink" href="#/course/${course.id}">${icon("arrowLeft")} ${t("common.backToCourse")}</a>
    </div>
    <section class="done-card">
      <div class="medal">${icon(allDone ? "spark" : "flag")}</div>
      <h1>${allDone ? t("done.titleAll") : t("done.titleAlmost")}</h1>
      <p>${allDone
        ? t("done.textAll", { course: course.title })
        : t("done.textAlmost")}</p>
      <div class="done-stats">
        <div class="done-stat"><b>${doneCount}/${totalModules}</b><span>${t("done.modules")}</span></div>
        <div class="done-stat"><b>${state.xp}</b><span>${t("done.xpTotal")}</span></div>
        <div class="done-stat"><b>${state.streak.current}</b><span>${plural(
          state.streak.current,
          "streak"
        )}</span></div>
      </div>
      <div class="btn-row" style="justify-content:center">
        ${
          allDone
            ? `<a class="btn btn-primary" href="#/">${t("done.toTopics")}</a>`
            : `<a class="btn btn-primary" href="#/lesson/${course.id}/${nextIndex}">${t("common.continue")}</a>`
        }
        <a class="btn btn-ghost" href="#/errors">${icon("target")} ${t("done.trainErrors")}</a>
      </div>
    </section>
    ${
      mistakes
        ? `<div class="note mt-24">${icon("bulb")}<span>${t("done.mistakesNote", {
            n: mistakes,
            entries: plural(mistakes, "entry"),
          })}</span></div>`
        : ""
    }
  `;
}
