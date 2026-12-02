/**
 * Накладывает английский перевод на базовый (русский) курс.
 *
 * Формат перевода — отдельный объект с теми же id модулей и задач.
 * Числа, ответы, конфиги графиков и порядок вариантов остаются из базы,
 * поэтому перевод не может сломать проверку ответов.
 */

function mergeCheck(base, tr) {
  if (!base || !tr) return base;
  return {
    ...base,
    q: tr.q ?? base.q,
    options:
      Array.isArray(tr.options) && tr.options.length === base.options.length
        ? tr.options
        : base.options,
    explain: tr.explain ?? base.explain,
  };
}

function mergeStep(base, tr) {
  if (!tr) return base;
  if (typeof base === "string") return typeof tr === "string" ? tr : base;
  if (typeof tr === "string") return { ...base, html: tr };
  return {
    ...base,
    html: tr.html ?? base.html,
    ask: base.ask
      ? {
          ...base.ask,
          label: tr.ask?.label ?? base.ask.label,
          placeholder: tr.ask?.placeholder ?? base.ask.placeholder,
        }
      : base.ask,
  };
}

function mergeBlock(base, tr) {
  if (!tr) return base;
  const out = { ...base };
  if (typeof tr.html === "string") out.html = tr.html;
  if (typeof tr.caption === "string") out.caption = tr.caption;
  if (typeof tr.title === "string") out.title = tr.title;
  if (typeof tr.final === "string") out.final = tr.final;
  if (base.check) out.check = mergeCheck(base.check, tr.check || tr);
  if (Array.isArray(base.steps)) {
    const steps = Array.isArray(tr.steps) ? tr.steps : [];
    out.steps = base.steps.map((step, i) => mergeStep(step, steps[i]));
  }
  return out;
}

function mergeTask(base, tr) {
  if (!tr) return base;
  const out = { ...base };
  if (typeof tr.prompt === "string") out.prompt = tr.prompt;
  if (typeof tr.hint === "string") out.hint = tr.hint;
  if (typeof tr.explain === "string") out.explain = tr.explain;
  if (
    Array.isArray(tr.options) &&
    Array.isArray(base.options) &&
    tr.options.length === base.options.length
  ) {
    out.options = tr.options;
  }
  return out;
}

function mergeModule(base, tr) {
  if (!tr) return base;
  const out = { ...base };
  if (typeof tr.title === "string") out.title = tr.title;
  if (typeof tr.short === "string") out.short = tr.short;
  if (typeof tr.goal === "string") out.goal = tr.goal;
  if (Array.isArray(tr.facts) && tr.facts.length === base.facts.length) {
    out.facts = tr.facts;
  }
  if (Array.isArray(base.blocks)) {
    const blocks = Array.isArray(tr.blocks) ? tr.blocks : [];
    out.blocks = base.blocks.map((block, i) => mergeBlock(block, blocks[i]));
  }
  if (Array.isArray(base.tasks)) {
    out.tasks = base.tasks.map((task) => mergeTask(task, tr.tasks?.[task.id]));
  }
  return out;
}

function moduleMap(overlay) {
  if (Array.isArray(overlay?.modules)) {
    return Object.fromEntries(overlay.modules.filter((m) => m?.id).map((m) => [m.id, m]));
  }
  return overlay?.modules || {};
}

export function localizeCourse(base, overlay) {
  if (!overlay) return base;
  const out = { ...base };
  if (typeof overlay.title === "string") out.title = overlay.title;
  if (typeof overlay.subtitle === "string") out.subtitle = overlay.subtitle;
  if (typeof overlay.description === "string") out.description = overlay.description;
  if (typeof overlay.grade === "string") out.grade = overlay.grade;
  const modules = moduleMap(overlay);
  out.modules = base.modules.map((mod) => mergeModule(mod, modules[mod.id]));
  return out;
}

/**
 * Проверка полноты перевода — используется тестами.
 * Возвращает список пропущенных модулей, задач и блоков.
 */
export function translationGaps(base, overlay) {
  const gaps = [];
  if (!overlay) return [`course:${base.id}`];
  for (const key of ["title", "subtitle", "description", "grade"]) {
    if (typeof overlay[key] !== "string" || !overlay[key].trim()) {
      gaps.push(`${base.id}.${key}`);
    }
  }
  const modules = moduleMap(overlay);
  for (const mod of base.modules) {
    const tr = modules[mod.id];
    if (!tr) {
      gaps.push(`${base.id}.${mod.id}`);
      continue;
    }
    for (const key of ["title", "short", "goal"]) {
      if (typeof tr[key] !== "string" || !tr[key].trim()) {
        gaps.push(`${base.id}.${mod.id}.${key}`);
      }
    }
    if (!Array.isArray(tr.facts) || tr.facts.length !== mod.facts.length) {
      gaps.push(`${base.id}.${mod.id}.facts`);
    }
    if (!Array.isArray(tr.blocks) || tr.blocks.length !== mod.blocks.length) {
      gaps.push(`${base.id}.${mod.id}.blocks`);
    } else {
      for (const [i, block] of mod.blocks.entries()) {
        if (!block.check) continue;
        const blockTr = tr.blocks[i];
        const checkTr = blockTr?.check || blockTr;
        if (!checkTr?.q || !checkTr?.explain) {
          gaps.push(`${base.id}.${mod.id}.blocks[${i}].check`);
        } else if (
          !Array.isArray(checkTr.options) ||
          checkTr.options.length !== block.check.options.length
        ) {
          gaps.push(`${base.id}.${mod.id}.blocks[${i}].check.options`);
        }
      }
    }
    for (const task of mod.tasks) {
      const taskTr = tr.tasks?.[task.id];
      if (!taskTr) {
        gaps.push(`${base.id}.${mod.id}.${task.id}`);
        continue;
      }
      for (const key of ["prompt", "hint", "explain"]) {
        if (typeof taskTr[key] !== "string" || !taskTr[key].trim()) {
          gaps.push(`${base.id}.${mod.id}.${task.id}.${key}`);
        }
      }
      if (task.options && (!Array.isArray(taskTr.options) || taskTr.options.length !== task.options.length)) {
        gaps.push(`${base.id}.${mod.id}.${task.id}.options`);
      }
    }
  }
  return gaps;
}
