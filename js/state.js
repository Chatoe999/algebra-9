const KEY = "algebra9.progress.v1";

function emptyState() {
  return {
    version: 1,
    xp: 0,
    solvedTasks: 0,
    streak: { current: 0, best: 0, lastDay: null },
    modules: {},
    mistakes: [],
    reviews: [],
    oge: { sessions: [], best: 0, solved: [] },
    createdAt: Date.now(),
  };
}

function safeClone(obj) {
  try {
    return structuredClone(obj);
  } catch {
    return JSON.parse(JSON.stringify(obj));
  }
}

function normalize(raw) {
  const base = emptyState();
  if (!raw || typeof raw !== "object") return base;
  const s = { ...base, ...raw };
  s.streak = { ...base.streak, ...(raw.streak || {}) };
  s.modules = raw.modules && typeof raw.modules === "object" ? raw.modules : {};
  s.mistakes = Array.isArray(raw.mistakes) ? raw.mistakes : [];
  s.reviews = Array.isArray(raw.reviews) ? raw.reviews : [];
  s.oge = { sessions: [], best: 0, solved: [], ...(raw.oge || {}) };
  if (!Array.isArray(s.oge.sessions)) s.oge.sessions = [];
  if (!Array.isArray(s.oge.solved)) s.oge.solved = [];
  s.oge.best = Number.isFinite(s.oge.best) ? s.oge.best : 0;
  s.xp = Number.isFinite(raw.xp) ? raw.xp : 0;
  s.solvedTasks = Number.isFinite(raw.solvedTasks) ? raw.solvedTasks : 0;
  for (const m of Object.values(s.modules)) {
    if (!Array.isArray(m.correct)) m.correct = [];
    if (!Number.isFinite(m.attempts)) m.attempts = 0;
    m.done = Boolean(m.done);
  }
  return s;
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? normalize(JSON.parse(raw)) : emptyState();
  } catch {
    return emptyState();
  }
}

let state = load();
const listeners = new Set();

export function getState() {
  return state;
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* приватный режим — просто живём без сохранения */
  }
}

export function update(fn) {
  const draft = safeClone(state);
  const result = fn(draft);
  state = normalize(draft);
  persist();
  listeners.forEach((fn2) => fn2(state));
  return result;
}

export function dayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Вызывается при старте: обновляет серию дней. */
export function touchStreak() {
  const today = dayKey();
  return update((s) => {
    if (s.streak.lastDay === today) return { gained: false, current: s.streak.current };
    const yesterday = dayKey(new Date(Date.now() - 86400000));
    s.streak.current = s.streak.lastDay === yesterday ? s.streak.current + 1 : 1;
    s.streak.best = Math.max(s.streak.best || 0, s.streak.current);
    s.streak.lastDay = today;
    return { gained: true, current: s.streak.current };
  });
}

export function levelInfo(xp = state.xp) {
  const step = 100;
  const level = Math.floor(xp / step) + 1;
  const into = xp % step;
  return { level, into, need: step, pct: Math.round((into / step) * 100) };
}

export function addXp(amount) {
  return update((s) => {
    s.xp = Math.max(0, s.xp + amount);
    return s.xp;
  });
}

/**
 * Фиксирует ответ на задачу.
 * XP начисляется только за первое верное решение, чтобы нельзя было нафармить повторно.
 */
export function answerTask({ moduleId, taskId, total, correct, xp = 10, bonus = 5 }) {
  return update((s) => {
    const m = (s.modules[moduleId] ||= { correct: [], attempts: 0, done: false });
    m.attempts++;
    m.touchedAt = Date.now();

    let awarded = 0;
    let justDone = false;

    const alreadyCorrect = m.correct.includes(taskId);

    if (correct && !alreadyCorrect) {
      m.correct.push(taskId);
      s.solvedTasks++;
      awarded += xp + bonus;
      if (total && m.correct.length >= total && !m.done) {
        m.done = true;
        m.doneAt = Date.now();
        awarded += 25;
        justDone = true;
        scheduleReview(s, moduleId);
      }
      s.xp += awarded;
    }

    if (correct) {
      const mistake = s.mistakes.find((x) => x.taskId === taskId);
      if (mistake) {
        mistake.resolved = true;
        mistake.resolvedAt = Date.now();
      }
    }

    return { awarded, justDone, alreadyCorrect };
  });
}

function scheduleReview(s, moduleId) {
  s.reviews = s.reviews.filter((r) => r.moduleId !== moduleId);
  s.reviews.push({ moduleId, due: Date.now() + 86400000, interval: 1 });
}

export function recordMistake({ taskId, moduleId, prompt, given, answer }) {
  return update((s) => {
    const existing = s.mistakes.find((m) => m.taskId === taskId);
    if (existing) {
      existing.given = String(given);
      existing.answer = String(answer);
      existing.count = (existing.count || 1) + 1;
      existing.at = Date.now();
      existing.resolved = false;
      delete existing.resolvedAt;
    } else {
      s.mistakes.unshift({
        taskId,
        moduleId,
        prompt,
        given: String(given),
        answer: String(answer),
        count: 1,
        at: Date.now(),
        resolved: false,
      });
    }
    return s.mistakes.length;
  });
}

export function removeMistake(taskId) {
  return update((s) => {
    s.mistakes = s.mistakes.filter((m) => m.taskId !== taskId);
    return s.mistakes.length;
  });
}

export function dueReviews(now = Date.now()) {
  return state.reviews.filter((r) => r.due <= now);
}

export function isModuleDone(moduleId) {
  return Boolean(state.modules[moduleId]?.done);
}

export function moduleCorrect(moduleId) {
  return state.modules[moduleId]?.correct?.length || 0;
}

export function completedCount(moduleIds) {
  return moduleIds.filter(isModuleDone).length;
}

export function resetProgress() {
  state = emptyState();
  persist();
  listeners.forEach((fn) => fn(state));
}

export function exportProgress() {
  return JSON.stringify(state, null, 2);
}

export function importProgress(text) {
  try {
    const parsed = JSON.parse(text);
    state = normalize(parsed);
    persist();
    listeners.forEach((fn) => fn(state));
    return true;
  } catch {
    return false;
  }
}

/**
 * Завершает вариант ОГЭ: сохраняет результат и начисляет XP.
 * +10 XP за верное задание и +50 XP за результат от 80%.
 */
export function finishOge({ score, total }) {
  return update((s) => {
    const percent = total ? Math.round((score / total) * 100) : 0;
    s.oge.sessions.unshift({ score, total, percent, at: Date.now() });
    s.oge.sessions = s.oge.sessions.slice(0, 30);
    s.oge.best = Math.max(s.oge.best || 0, percent);
    const bonus = percent >= 80 ? 50 : 0;
    const awarded = score * 10 + bonus;
    s.xp += awarded;
    return { awarded, percent, best: s.oge.best, bonus };
  });
}

export function ogeStats() {
  const sessions = state.oge.sessions || [];
  return {
    attempts: sessions.length,
    best: state.oge.best || 0,
    last: sessions[0] || null,
    sessions,
  };
}
