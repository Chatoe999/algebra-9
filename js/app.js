import { getCourses, getCourse } from "./content/index.js";
import { getState, subscribe, touchStreak } from "./state.js";
import { t, toggleLang, applyStaticText, getLang } from "./i18n.js";
import { renderCatalog } from "./views/catalog.js";
import { renderLessons } from "./views/lessons.js";
import { renderMap } from "./views/map.js";
import { renderLesson, renderDone } from "./views/lesson.js";
import { renderOge } from "./views/oge.js";
import { renderErrors } from "./views/errors.js";
import { renderProfile } from "./views/profile.js";
import { initPwa } from "./pwa.js";

const main = document.getElementById("main");

initPwa();
touchStreak();

function parseHash() {
  const raw = (location.hash || "#/").replace(/^#/, "");
  const parts = raw.split("/").filter(Boolean);

  if (parts[0] === "course" && parts[1]) {
    return { name: "course", courseId: parts[1] };
  }
  if (parts[0] === "lesson" && parts[1]) {
    if (parts[2] === "done") return { name: "done", courseId: parts[1] };
    const n = Number.parseInt(parts[2] ?? "0", 10);
    return {
      name: "lesson",
      courseId: parts[1],
      moduleIndex: Number.isFinite(n) ? n : 0,
    };
  }
  if (parts[0] === "lessons") return { name: "lessons" };
  if (parts[0] === "oge") return { name: "oge" };
  if (parts[0] === "errors") return { name: "errors" };
  if (parts[0] === "profile") return { name: "profile" };
  return { name: "catalog" };
}

function renderChrome() {
  const s = getState();
  const streak = document.getElementById("streak-value");
  const xp = document.getElementById("xp-value");
  if (streak) streak.textContent = s.streak.current;
  if (xp) xp.textContent = s.xp;

  const langBtn = document.getElementById("lang-toggle");
  if (langBtn) {
    langBtn.textContent = t("nav.langShort");
    langBtn.setAttribute("aria-label", t("nav.lang"));
    langBtn.setAttribute("title", t("nav.lang"));
  }

  const badge = document.getElementById("tab-errors-badge");
  if (badge) {
    const unresolved = s.mistakes.filter((m) => !m.resolved).length;
    badge.hidden = unresolved === 0;
    badge.textContent = unresolved > 9 ? "9+" : String(unresolved);
  }
}

function markTab(name) {
  const map = {
    catalog: "map",
    lessons: "lessons",
    course: "map",
    lesson: "map",
    done: "map",
    oge: "oge",
    errors: "errors",
    profile: "profile",
  };
  document.querySelectorAll(".tabbar a").forEach((a) => {
    if (a.dataset.tab === map[name]) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
}

function setTitle(name, payload) {
  if (name === "lesson") document.title = t("title.lesson", { name: payload });
  else if (name === "course") document.title = t("title.course", { name: payload });
  else if (name === "lessons") document.title = t("title.lessons");
  else if (name === "oge") document.title = t("title.oge");
  else if (name === "errors") document.title = t("title.errors");
  else if (name === "profile") document.title = t("title.profile");
  else if (name === "done") document.title = t("title.done");
  else document.title = t("title.catalog");
}

function render() {
  const route = parseHash();
  const courses = getCourses();

  if (window.__algebraCleanup) {
    window.__algebraCleanup();
    window.__algebraCleanup = null;
  }

  try {
    if (route.name === "lesson" || route.name === "done") {
      const course = getCourse(route.courseId);
      const moduleIndex = Math.min(
        Math.max(route.moduleIndex || 0, 0),
        course.modules.length - 1
      );
      if (route.name === "lesson") {
        renderLesson(main, course, moduleIndex);
        setTitle("lesson", course.modules[moduleIndex].title);
      } else {
        renderDone(main, course);
        setTitle("done");
      }
    } else if (route.name === "course") {
      const course = getCourse(route.courseId);
      renderMap(main, course);
      setTitle("course", course.title);
    } else if (route.name === "lessons") {
      renderLessons(main, courses);
      setTitle("lessons");
    } else if (route.name === "oge") {
      renderOge(main, courses);
      setTitle("oge");
    } else if (route.name === "errors") {
      renderErrors(main, courses);
      setTitle("errors");
    } else if (route.name === "profile") {
      renderProfile(main, courses);
      setTitle("profile");
    } else {
      renderCatalog(main, courses);
      setTitle("catalog");
    }
  } catch (err) {
    console.error(err);
    main.innerHTML = `
      <div class="empty">
        <div class="empty-ico">!</div>
        <h3>${t("error.pageTitle")}</h3>
        <p>${t("error.pageText")}</p>
        <button class="btn btn-primary mt-16" onclick="location.reload()">${t("error.reload")}</button>
      </div>`;
  }

  markTab(route.name);
  window.scrollTo(0, 0);
  renderChrome();
}

document.documentElement.lang = getLang();
applyStaticText();

const langBtn = document.getElementById("lang-toggle");
if (langBtn) {
  langBtn.addEventListener("click", () => toggleLang());
}

window.addEventListener("algebra:lang", () => {
  applyStaticText();
  render();
});
window.addEventListener("hashchange", render);
subscribe(renderChrome);
render();

const isLocal =
  location.hostname === "localhost" || location.hostname === "127.0.0.1";
const forceSW = new URLSearchParams(location.search).has("sw");

if (
  "serviceWorker" in navigator &&
  location.protocol.startsWith("http") &&
  (!isLocal || forceSW)
) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {
      /* офлайн-режим просто не включится */
    });
  });
}
