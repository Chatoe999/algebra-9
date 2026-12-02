import { parse, evaluate, collectVars, normalizeSource } from "./parser.js";
import { t } from "../i18n.js";

const FIXED_POINTS = [-4, -3, -2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2, 3, 4, 5];

function close(a, b) {
  return Math.abs(a - b) <= 1e-7 * Math.max(1, Math.abs(a), Math.abs(b));
}

function randomInt(n) {
  return Math.floor(Math.random() * n);
}

/**
 * Сравнивает два выражения на эквивалентность.
 * Работает через числовые сэмплы: для тождеств это надёжнее строкового сравнения.
 * Возвращает { ok, reason }.
 */
export function checkExpression(input, expected) {
  let left;
  try {
    left = parse(input);
  } catch (e) {
    return { ok: false, reason: "syntax", error: e.message };
  }

  let right;
  try {
    right = parse(expected);
  } catch {
    return { ok: false, reason: "internal" };
  }

  const vars = [...new Set([...collectVars(left), ...collectVars(right)])];

  if (vars.length === 0) {
    const a = evaluate(left, {});
    const b = evaluate(right, {});
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
      return { ok: false, reason: "undefined" };
    }
    return close(a, b) ? { ok: true } : { ok: false, reason: "value" };
  }

  const samples = [];
  if (vars.length === 1) {
    const name = vars[0];
    for (const x of FIXED_POINTS) samples.push({ [name]: x });
    for (let i = 0; i < 16; i++) {
      samples.push({ [name]: -6 + Math.random() * 12 });
    }
  } else {
    // несколько переменных (например, a и b в общем виде)
    for (let i = 0; i < 80; i++) {
      const env = {};
      for (const name of vars) env[name] = -5 + Math.random() * 10;
      if (Math.abs(env[vars[0]]) < 0.2) env[vars[0]] += 1;
      samples.push(env);
    }
  }

  let checked = 0;
  for (const env of samples) {
    const a = evaluate(left, env);
    const b = evaluate(right, env);
    if (!Number.isFinite(a) || !Number.isFinite(b)) continue;
    if (Math.abs(a) > 1e8 || Math.abs(b) > 1e8) continue;
    if (!close(a, b)) {
      return {
        ok: false,
        reason: "value",
        hint: t("check.exprMismatch"),
      };
    }
    checked++;
    if (checked >= 10) break;
  }

  if (checked < 3) {
    return {
      ok: false,
      reason: "undefined",
      hint: t("check.exprUndefined"),
    };
  }
  return { ok: true };
}

/**
 * Проверка числового ответа.
 * Принимает "3", "3,5", "x = 3", "3 см", "6/2", "√25".
 */
export function checkNumber(input, expected, tolerance = 1e-6) {
  const raw = String(input || "").trim().replace(",", ".");
  if (!raw) return { ok: false, reason: "empty" };

  // отрезаем "x =", "y0 =", единицы измерения
  const cleaned = raw
    .replace(/^[a-zA-Zа-яА-Я]\s*[_0-9]*\s*=\s*/, "")
    .replace(/[^\d+\-*\/^().\s√∛]/g, " ")
    .trim();

  let value = NaN;
  try {
    const node = parse(cleaned);
    if (collectVars(node).size === 0) value = evaluate(node, {});
  } catch {
    const m = raw.match(/-?\d+(?:[.,]\d+)?/);
    if (m) value = Number(m[0].replace(",", "."));
  }

  if (!Number.isFinite(value)) return { ok: false, reason: "syntax" };

  const diff = Math.abs(value - expected);
  const allowed = Math.max(tolerance, Math.abs(expected) * 1e-6);
  if (diff <= allowed + 1e-9) return { ok: true, value };

  const hint = [];
  if (close(value, -expected) && Math.abs(expected) > 1e-9) {
    hint.push(t("check.minus"));
  } else if (Math.abs(value) > 1 && Math.abs(diff / value) < 0.05) {
    hint.push(t("check.close"));
  } else if (expected !== 0 && Math.abs(value / expected) === 10) {
    hint.push(t("check.zero"));
  }

  return { ok: false, reason: "value", value, hint: hint.join(" ") };
}

/**
 * Проверка ответа-пары: x и y для системы уравнений.
 * expected: { x, y } или [a, b]. Для массива порядок не важен.
 */
export function checkPair(input, expected) {
  const raw = String(input || "").trim();
  if (!raw) return { ok: false, reason: "empty" };

  const named = {};
  for (const m of raw.matchAll(/([a-zA-Zа-яА-Я])\s*=\s*(-?\d+(?:[.,]\d+)?)/g)) {
    named[m[1].toLowerCase()] = Number(m[2].replace(",", "."));
  }

  let want;
  let exactKeys = false;
  if (Array.isArray(expected)) {
    want = expected.map(Number);
  } else if (expected && typeof expected === "object") {
    want = Object.keys(expected).map((k) => Number(expected[k]));
    exactKeys = true;
  } else {
    return { ok: false, reason: "internal" };
  }

  const sameSet = (a, b) => {
    if (a.length !== b.length) return false;
    const x = [...a].sort((p, q) => p - q);
    const y = [...b].sort((p, q) => p - q);
    return x.every((v, i) => close(v, y[i]));
  };

  if (exactKeys) {
    const keys = Object.keys(expected);
    if (keys.every((k) => Number.isFinite(named[k.toLowerCase()]))) {
      return keys.every((k) => close(named[k.toLowerCase()], Number(expected[k])))
        ? { ok: true }
        : { ok: false, reason: "value", hint: t("check.pairSwap") };
    }
  } else if (Object.keys(named).length === 2 && want.length === 2) {
    return sameSet([named.x, named.y].map(Number), want)
      ? { ok: true }
      : { ok: false, reason: "value", hint: t("check.pairWrong") };
  }

  const cleaned = raw.replace(/[a-zA-Zа-яА-Я]\s*=/g, " ");
  const nums = [...cleaned.matchAll(/-?\d+(?:[.,]\d+)?/g)].map((m) =>
    Number(m[0].replace(",", "."))
  );

  if (nums.length !== want.length) {
    return {
      ok: false,
      reason: "syntax",
      hint: t("check.pairSyntax"),
    };
  }
  return sameSet(nums, want)
    ? { ok: true }
    : { ok: false, reason: "value", hint: t("check.pairWrong") };
}

// ── интервалы ──────────────────────────────────────────────────

const EPS = 1e-7;

function normalizeIntervalSource(input) {
  return String(input)
    .replace(/[−–—]/g, "-")
    .replace(/[хХ]/g, "x")
    .replace(/≤/g, "<=")
    .replace(/≥/g, ">=")
    .replace(/=<|=>/g, (m) => (m === "=<" ? "<=" : ">="))
    .replace(/∈/g, "")
    .replace(/∪|или|ИЛИ|(?:\bor\b)|(?:\bOR\b)/g, "∪")
    .replace(/\s+/g, "")
    .replace(/,/g, ".")
    .replace(/^x=/, "")
    .replace(/^x(?=[([])/, "")
    .replace(/inf(?:inity)?/gi, "∞");
}

function num(v) {
  return Number(String(v).replace(",", "."));
}

function makeInterval(lo, hi, loInc, hiInc) {
  if (lo === -Infinity) loInc = false;
  if (hi === Infinity) hiInc = false;
  if (Number.isFinite(lo) && Number.isFinite(hi) && lo > hi) return null;
  return { lo, hi, loInc, hiInc };
}

function parseInequality(s) {
  const sym = (op) => ({ inc: op.includes("="), dir: op });
  let m;

  // 2 < x < 3, 2 <= x <= 3
  m = s.match(/^(-?\d+(?:\.\d+)?)(<=|<)x(<=|<)(-?\d+(?:\.\d+)?)$/);
  if (m) {
    const left = sym(m[2]);
    const right = sym(m[3]);
    return makeInterval(num(m[1]), num(m[4]), left.inc, right.inc);
  }

  // x < 3, x <= 3
  m = s.match(/^x(<=|<)(-?\d+(?:\.\d+)?)$/);
  if (m) return makeInterval(-Infinity, num(m[2]), false, sym(m[1]).inc);

  // x > 3, x >= 3
  m = s.match(/^x(>=|>)(-?\d+(?:\.\d+)?)$/);
  if (m) return makeInterval(num(m[2]), Infinity, sym(m[1]).inc, false);

  // 3 > x, 3 >= x
  m = s.match(/^(-?\d+(?:\.\d+)?)(>=|>)x$/);
  if (m) return makeInterval(-Infinity, num(m[1]), false, sym(m[2]).inc);

  // 3 < x, 3 <= x
  m = s.match(/^(-?\d+(?:\.\d+)?)(<=|<)x$/);
  if (m) return makeInterval(num(m[1]), Infinity, sym(m[2]).inc, false);

  return null;
}

function parseIntervalSet(input) {
  const s = normalizeIntervalSource(input);
  if (!s) return null;
  const parts = s.split("∪").filter(Boolean);
  const out = [];

  for (const part of parts) {
    const iv = parseInequality(part);
    if (iv) {
      out.push(iv);
      continue;
    }

    const m = part.match(/^([([{])([+-]?∞|-?\d+(?:\.\d+)?);([+-]?∞|-?\d+(?:\.\d+)?)([)\]}])$/);
    if (!m) return null;
    const loRaw = m[2];
    const hiRaw = m[3];
    const lo = /∞/.test(loRaw) ? (loRaw.startsWith("-") ? -Infinity : Infinity) : num(loRaw);
    const hi = /∞/.test(hiRaw) ? (hiRaw.startsWith("-") ? -Infinity : Infinity) : num(hiRaw);
    const iv2 = makeInterval(lo, hi, m[1] === "[", m[4] === "]");
    if (!iv2) return null;
    out.push(iv2);
  }

  return out.length ? out : null;
}

function inSet(intervals, x) {
  return intervals.some((iv) => {
    const above = iv.lo === -Infinity || x > iv.lo + EPS || (iv.loInc && Math.abs(x - iv.lo) <= EPS);
    const below = iv.hi === Infinity || x < iv.hi - EPS || (iv.hiInc && Math.abs(x - iv.hi) <= EPS);
    return above && below;
  });
}

function intervalPoints(a, b) {
  const points = new Set([-1e6, -100, -10, -3, -2, -1, 0, 1, 2, 3, 10, 100, 1e6]);
  const add = (v) => {
    if (Number.isFinite(v)) points.add(v);
  };
  for (const iv of [...a, ...b]) {
    for (const v of [iv.lo, iv.hi]) {
      add(v);
      add(v - 1e-6);
      add(v + 1e-6);
    }
  }
  const finite = [...points].sort((p, q) => p - q);
  for (let i = 0; i < finite.length - 1; i++) {
    add((finite[i] + finite[i + 1]) / 2);
  }
  return [...points];
}

/**
 * Проверка ответа-множества: промежутки, объединения, неравенства.
 * Принимает "(2;3)", "[−2;2]", "x < 1 или x > 4", "2 < x <= 5".
 */
export function checkInterval(input, expected) {
  const a = parseIntervalSet(input);
  if (!a) {
    return {
      ok: false,
      reason: "syntax",
      hint: t("check.intervalSyntax"),
    };
  }
  const b = parseIntervalSet(expected);
  if (!b) return { ok: false, reason: "internal" };

  const points = intervalPoints(a, b);
  for (const x of points) {
    if (inSet(a, x) !== inSet(b, x)) {
      return {
        ok: false,
        reason: "value",
        hint: t("check.intervalBounds"),
      };
    }
  }
  return { ok: true };
}

/** Человеческое объяснение результата проверки. */
export function feedbackText(result) {
  if (result.ok) return "";
  switch (result.reason) {
    case "empty":
      return t("check.empty");
    case "syntax":
      return result.hint || t("check.syntax");
    case "undefined":
      return result.hint || t("check.undefined");
    case "internal":
      return t("check.internal");
    default:
      return result.hint || t("check.default");
  }
}

/**
 * Универсальная проверка ответа задачи.
 * task: { kind: "number"|"expression"|"choice"|"interval"|"pair", answer }
 */
export function checkAnswer(task, input) {
  if (task.kind === "number") {
    return checkNumber(input, task.answer, task.tolerance ?? 1e-6);
  }
  if (task.kind === "expression") {
    return checkExpression(input, task.answer);
  }
  if (task.kind === "choice") {
    return Number(input) === task.answer
      ? { ok: true }
      : { ok: false, reason: "value" };
  }
  if (task.kind === "interval") {
    return checkInterval(input, task.answer);
  }
  if (task.kind === "pair") {
    return checkPair(input, task.answer, task.ordered);
  }
  return { ok: false, reason: "unknown" };
}

export { normalizeSource };
