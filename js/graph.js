import { fmt, icon } from "./ui.js";
import { t } from "./i18n.js";

let instanceCounter = 0;

const W = 680;
const H = 440;
const PAD = { l: 48, r: 20, t: 20, b: 38 };
const PLOT_W = W - PAD.l - PAD.r;
const PLOT_H = H - PAD.t - PAD.b;

function clamp(v, min, max) {
  return Math.min(max, Math.max(min, v));
}

function niceStep(range, target = 12) {
  if (!Number.isFinite(range) || range <= 0) return 1;
  const raw = range / target;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / mag;
  let m;
  if (norm <= 1) m = 1;
  else if (norm <= 2) m = 2;
  else if (norm <= 5) m = 5;
  else m = 10;
  return m * mag;
}

function makeBadge(text, x, y, opts = {}) {
  const width = Math.max(34, text.length * 6.9 + 14);
  const height = 22;
  let bx = x + 12;
  if (bx + width > W - PAD.r) bx = x - 12 - width;
  bx = clamp(bx, PAD.l + 2, W - PAD.r - width - 2);
  let by = y - height - 10;
  if (by < PAD.t + 2) by = y + 12;
  by = clamp(by, PAD.t + 2, H - PAD.b - height - 2);
  return `
    <g pointer-events="none">
      <rect x="${bx}" y="${by}" width="${width}" height="${height}" rx="7" class="g-badge-bg"/>
      <text x="${bx + width / 2}" y="${by + height / 2 + 4}" text-anchor="middle" class="g-badge-text">${text}</text>
    </g>
  `;
}

export function createGraph(cfg = {}) {
  const id = `graph-${++instanceCounter}`;
  const state = {
    mode: cfg.mode === "point" ? "point" : "parabola",
    a: Number.isFinite(cfg.a) ? cfg.a : 1,
    m: Number.isFinite(cfg.m) ? cfg.m : 0,
    n: Number.isFinite(cfg.n) ? cfg.n : 0,
    t: Number.isFinite(cfg.t) ? cfg.t : 4,
    xMin: Number.isFinite(cfg.xMin) ? cfg.xMin : -6,
    xMax: Number.isFinite(cfg.xMax) ? cfg.xMax : 6,
    yMin: Number.isFinite(cfg.yMin) ? cfg.yMin : -6,
    yMax: Number.isFinite(cfg.yMax) ? cfg.yMax : 8,
    line: cfg.line || null,
  };
  const editable = new Set(Array.isArray(cfg.editable) ? cfg.editable : []);
  const aMin = Number.isFinite(cfg.aMin) ? cfg.aMin : -3;
  const aMax = Number.isFinite(cfg.aMax) ? cfg.aMax : 3;
  const aStep = Number.isFinite(cfg.aStep) ? cfg.aStep : 0.5;

  const sx = (x) => PAD.l + ((x - state.xMin) / (state.xMax - state.xMin)) * PLOT_W;
  const sy = (y) => PAD.t + ((state.yMax - y) / (state.yMax - state.yMin)) * PLOT_H;
  const fx = (x) => state.a * (x - state.m) ** 2 + state.n;

  const wrap = document.createElement("div");
  wrap.className = "graph-wrap";
  wrap.innerHTML = `
    <svg class="graph-svg" viewBox="0 0 ${W} ${H}" role="img"
         aria-label="${t("graph.aria")}">
      <defs>
        <clipPath id="${id}-clip">
          <rect x="${PAD.l}" y="${PAD.t}" width="${PLOT_W}" height="${PLOT_H}"/>
        </clipPath>
      </defs>
      <g class="scene"></g>
    </svg>
    <div class="graph-controls"></div>
    <div class="graph-caption">${icon("bulb")}<span>${cfg.caption || ""}</span></div>
  `;

  const svg = wrap.querySelector("svg");
  const scene = wrap.querySelector(".scene");
  const controls = wrap.querySelector(".graph-controls");

  // ── контролы ────────────────────────────────────────────────
  const controlParts = [];
  if (editable.has("a")) {
    controlParts.push(`
      <div class="slider-row">
        <label for="${id}-a">a</label>
        <input id="${id}-a" data-param="a" type="range"
               min="${aMin}" max="${aMax}" step="${aStep}" value="${state.a}" />
        <output data-out="a">${fmt(state.a)}</output>
      </div>
    `);
  }
  if (editable.has("vertex")) {
    controlParts.push(`
      <div class="slider-row">
        <label for="${id}-m">m</label>
        <input id="${id}-m" data-param="m" type="range"
               min="${state.xMin}" max="${state.xMax}" step="0.5" value="${state.m}" />
        <output data-out="m">${fmt(state.m)}</output>
      </div>
      <div class="slider-row">
        <label for="${id}-n">n</label>
        <input id="${id}-n" data-param="n" type="range"
               min="${state.yMin}" max="${state.yMax}" step="0.5" value="${state.n}" />
        <output data-out="n">${fmt(state.n)}</output>
      </div>
    `);
  }
  if (editable.has("t")) {
    controlParts.push(`
      <div class="slider-row">
        <label for="${id}-t">x</label>
        <input id="${id}-t" data-param="t" type="range"
               min="${state.xMin}" max="${state.xMax}" step="0.5" value="${state.t}" />
        <output data-out="t">${fmt(state.t)}</output>
      </div>
    `);
  }
  if (editable.has("vertex")) {
    controlParts.push(`<span class="slider-hint">${icon("target")} ${t("graph.drag")}</span>`);
  }
  controlParts.push(`<span class="graph-warn hidden">${t("graph.warn")}</span>`);
  controls.innerHTML = controlParts.join("");

  controls.querySelectorAll('input[type="range"]').forEach((input) => {
    input.addEventListener("input", () => {
      const param = input.dataset.param;
      state[param] = Number(input.value);
      render();
    });
  });

  // ── отрисовка ───────────────────────────────────────────────
  function gridMarkup() {
    const xStep = niceStep(state.xMax - state.xMin, 12);
    const yStep = niceStep(state.yMax - state.yMin, 9);
    let html = `<g class="g-grid-lines">`;

    const xStart = Math.ceil(state.xMin / xStep) * xStep;
    for (let v = xStart, k = 0; v <= state.xMax + 1e-9 && k < 80; v += xStep, k++) {
      if (Math.abs(v) < 1e-9) continue;
      const px = sx(v);
      html += `<line class="g-grid" x1="${px}" y1="${PAD.t}" x2="${px}" y2="${H - PAD.b}"/>`;
    }

    const yStart = Math.ceil(state.yMin / yStep) * yStep;
    for (let v = yStart, k = 0; v <= state.yMax + 1e-9 && k < 80; v += yStep, k++) {
      if (Math.abs(v) < 1e-9) continue;
      const py = sy(v);
      html += `<line class="g-grid" x1="${PAD.l}" y1="${py}" x2="${W - PAD.r}" y2="${py}"/>`;
    }
    html += `</g>`;

    // оси
    const axisY = sy(clamp(0, state.yMin, state.yMax));
    const axisX = sx(clamp(0, state.xMin, state.xMax));
    html += `<g>
      <line class="g-axis" x1="${PAD.l}" y1="${axisY}" x2="${W - PAD.r}" y2="${axisY}"/>
      <path class="g-axis" d="M${W - PAD.r} ${axisY} l-7 -4 v8 z" fill="currentColor"/>
      <line class="g-axis" x1="${axisX}" y1="${PAD.t}" x2="${axisX}" y2="${H - PAD.b}"/>
      <path class="g-axis" d="M${axisX} ${PAD.t} l-4 7 h8 z" fill="currentColor"/>
    </g>`;

    // подписи осей
    let labels = `<g>`;
    const labelY = clamp(axisY + 15, PAD.t + 12, H - 6);
    for (let v = xStart, k = 0; v <= state.xMax + 1e-9 && k < 80; v += xStep, k++) {
      if (Math.abs(v) < 1e-9) continue;
      labels += `<text class="g-label" x="${sx(v)}" y="${labelY}" text-anchor="middle">${fmt(v)}</text>`;
    }
    for (let v = yStart, k = 0; v <= state.yMax + 1e-9 && k < 80; v += yStep, k++) {
      if (Math.abs(v) < 1e-9) continue;
      const lx = clamp(axisX - 7, PAD.l + 10, W - PAD.r);
      labels += `<text class="g-label" x="${lx}" y="${sy(v) + 4}" text-anchor="end">${fmt(v)}</text>`;
    }
    labels += `</g>`;
    return html + labels;
  }

  function curveMarkup() {
    const f = (x) => fx(x);
    const segments = 320;
    let d = "";
    let pen = false;
    for (let i = 0; i <= segments; i++) {
      const x = state.xMin + ((state.xMax - state.xMin) * i) / segments;
      const y = f(x);
      const inside = Number.isFinite(y) && y >= state.yMin - 0.02 && y <= state.yMax + 0.02;
      if (inside) {
        const px = sx(x).toFixed(2);
        const py = sy(y).toFixed(2);
        d += `${pen ? "L" : "M"}${px} ${py}`;
        pen = true;
      } else {
        pen = false;
      }
    }
    return `<path class="g-curve" d="${d}" clip-path="url(#${id}-clip)"/>`;
  }

  function equationText() {
    const { a, m, n } = state;
    let head = "";
    if (a === 1) head = "";
    else if (a === -1) head = "−";
    else head = fmt(a);
    let shift;
    if (m === 0) shift = "<i>x</i>²";
    else if (m > 0) shift = `(<i>x</i> − ${fmt(m)})²`;
    else shift = `(<i>x</i> + ${fmt(-m)})²`;
    let tail = "";
    if (n > 0) tail = ` + ${fmt(n)}`;
    else if (n < 0) tail = ` − ${fmt(-n)}`;
    return `${head}${shift}${tail}`;
  }

  function draw() {
    let html = gridMarkup();
    html += curveMarkup();

    if (cfg.showEquation) {
      html += `<text x="${W - PAD.r - 4}" y="${PAD.t + 18}" text-anchor="end"
        style="font-family:var(--serif);font-style:italic;font-size:15px;fill:var(--ink)">y = ${equationText()}</text>`;
    }

    if (cfg.showAxis) {
      const ax = sx(state.m);
      html += `<line x1="${ax}" y1="${PAD.t}" x2="${ax}" y2="${H - PAD.b}"
        stroke="var(--amber)" stroke-width="1.3" stroke-dasharray="4 5" opacity="0.75"/>`;
      html += `<text x="${ax + 5}" y="${PAD.t + 13}" class="g-label"
        style="fill:var(--amber)">x = ${fmt(state.m)}</text>`;
    }

    if (Array.isArray(cfg.markers)) {
      for (const mk of cfg.markers) {
        const px = sx(mk.x);
        const py = sy(mk.y);
        if (px < PAD.l || px > W - PAD.r) continue;
        html += `<circle cx="${px}" cy="${py}" r="4.5" fill="var(--card)"
          stroke="var(--accent)" stroke-width="2.2"/>`;
        if (mk.label) {
          html += `<text x="${px + 8}" y="${py - 8}" class="g-label"
            style="fill:var(--accent-ink);font-weight:600">${mk.label}</text>`;
        }
      }
    }

    if (state.mode === "point") {
      const y = fx(state.t);
      if (Number.isFinite(y)) {
        const px = sx(state.t);
        const py = sy(y);
        const axisY = sy(clamp(0, state.yMin, state.yMax));
        const axisX = sx(clamp(0, state.xMin, state.xMax));
        html += `<g>
          <line class="g-guide" x1="${px}" y1="${py}" x2="${px}" y2="${axisY}"/>
          <line class="g-guide" x1="${px}" y1="${py}" x2="${axisX}" y2="${py}"/>
        </g>`;
        html += `<circle class="g-point" cx="${px}" cy="${py}" r="6.5"/>`;
        html += makeBadge(`x = ${fmt(state.t)}, S = ${fmt(y)}`, px, py);
      }
    }

    if (cfg.showVertex) {
      const px = sx(state.m);
      const py = sy(state.n);
      html += `<circle class="g-vertex" cx="${px}" cy="${py}" r="6"/>`;
      if (state.mode !== "point") {
        html += makeBadge(`(${fmt(state.m)}; ${fmt(state.n)})`, px, py);
      }
    }

    scene.innerHTML = html;
  }

  function syncControls() {
    controls.querySelectorAll('input[type="range"]').forEach((input) => {
      const param = input.dataset.param;
      if (param === "a" || param === "m" || param === "n" || param === "t") {
        input.value = String(state[param]);
      }
    });
    controls.querySelectorAll("output[data-out]").forEach((out) => {
      out.textContent = fmt(state[out.dataset.out]);
    });
    const warn = controls.querySelector(".graph-warn");
    if (warn) warn.classList.toggle("hidden", state.a !== 0);
  }

  function render() {
    draw();
    syncControls();
  }

  // ── перетаскивание вершины ──────────────────────────────────
  let dragging = false;

  function moveVertex(evt) {
    const rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const vx = ((evt.clientX - rect.left) / rect.width) * W;
    const vy = ((evt.clientY - rect.top) / rect.height) * H;
    if (vx < PAD.l || vx > W - PAD.r || vy < PAD.t || vy > H - PAD.b) return;

    const x = state.xMin + ((vx - PAD.l) / PLOT_W) * (state.xMax - state.xMin);
    const y = state.yMax - ((vy - PAD.t) / PLOT_H) * (state.yMax - state.yMin);
    state.m = clamp(Math.round(x * 2) / 2, state.xMin, state.xMax);
    state.n = clamp(Math.round(y * 2) / 2, state.yMin, state.yMax);
    render();
  }

  if (editable.has("vertex")) {
    svg.style.cursor = "grab";
    svg.addEventListener("pointerdown", (e) => {
      dragging = true;
      svg.style.cursor = "grabbing";
      try {
        svg.setPointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
      moveVertex(e);
      e.preventDefault();
    });
    svg.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      moveVertex(e);
      e.preventDefault();
    });
    const stop = () => {
      dragging = false;
      svg.style.cursor = "grab";
    };
    svg.addEventListener("pointerup", stop);
    svg.addEventListener("pointercancel", stop);
    svg.addEventListener("pointerleave", () => {
      if (dragging) stop();
    });
  }

  render();
  return wrap;
}
