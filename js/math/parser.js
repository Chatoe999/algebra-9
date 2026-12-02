/**
 * Небольшой парсер математических выражений.
 * Поддержка: числа, переменные (одна латинская буква), + - * / ^, скобки,
 * неявное умножение (2x, 3(x+1), (x+1)(x-1)), унарный минус.
 *
 * Пример: parse("2(x-1)^2 + 3") -> AST
 */

const SUPERSCRIPTS = {
  "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4",
  "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9",
};

const CYRILLIC_LOOKALIKE = {
  х: "x", Х: "x",
  у: "y", У: "y",
  а: "a", А: "a",
  в: "b", В: "b",
  с: "c", С: "c",
  е: "e", Е: "e",
  к: "k", К: "k",
  м: "m", М: "m",
  н: "n", Н: "n",
  т: "t", Т: "t",
  р: "p", Р: "p",
};

export function normalizeSource(src) {
  return String(src)
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (c) => "^" + SUPERSCRIPTS[c])
    .replace(/[−–—]/g, "-")
    .replace(/[·×]/g, "*")
    .replace(/÷/g, "/")
    .replace(/√/g, "sqrt")
    .replace(/∛/g, "cbrt")
    .replace(/[хХуУаАвВсСеЕкКмМнНтТрР]/g, (c) => CYRILLIC_LOOKALIKE[c])
    .replace(/\*\*/g, "^")
    .replace(/,/g, ".")
    .replace(/\s+/g, "");
}

const FUNCTIONS = new Set(["sqrt", "cbrt", "abs", "sin", "cos", "tan", "log", "ln"]);

const isDigit = (c) => c >= "0" && c <= "9";
const isLetter = (c) => /[a-zA-Zа-яА-Я]/.test(c);

function tokenize(src) {
  const s = normalizeSource(src);
  const tokens = [];
  let i = 0;

  while (i < s.length) {
    const c = s[i];

    if (isDigit(c) || c === ".") {
      let j = i;
      let dots = 0;
      while (j < s.length && (isDigit(s[j]) || s[j] === ".")) {
        if (s[j] === ".") dots++;
        j++;
      }
      if (dots > 1) throw new SyntaxError("Лишняя точка в числе");
      const raw = s.slice(i, j);
      if (raw === ".") throw new SyntaxError("Одинокая точка");
      tokens.push({ t: "num", v: Number(raw) });
      i = j;
      continue;
    }

    if (isLetter(c)) {
      // известные функции: sqrt, cbrt, abs...
      let j = i;
      while (j < s.length && isLetter(s[j])) j++;
      const word = s.slice(i, j).toLowerCase();
      if (FUNCTIONS.has(word)) {
        tokens.push({ t: "fn", v: word });
        i = j;
        continue;
      }
      // одна буква = одна переменная; "x2" трактуем как x*2
      tokens.push({ t: "id", v: c.toLowerCase() });
      i++;
      continue;
    }

    if ("+-*/^".includes(c)) {
      tokens.push({ t: "op", v: c });
      i++;
      continue;
    }

    if (c === "(") { tokens.push({ t: "lp" }); i++; continue; }
    if (c === ")") { tokens.push({ t: "rp" }); i++; continue; }

    throw new SyntaxError(`Неизвестный символ: ${c}`);
  }

  return tokens;
}

class Parser {
  constructor(tokens) {
    this.tokens = tokens;
    this.pos = 0;
  }

  peek() { return this.tokens[this.pos]; }
  next() { return this.tokens[this.pos++]; }
  atEnd() { return this.pos >= this.tokens.length; }

  parse() {
    if (this.atEnd()) throw new SyntaxError("Пустое выражение");
    const node = this.parseExpr();
    if (!this.atEnd()) throw new SyntaxError("Лишние символы в конце");
    return node;
  }

  parseExpr() {
    let node = this.parseTerm();
    while (!this.atEnd()) {
      const t = this.peek();
      if (t.t === "op" && (t.v === "+" || t.v === "-")) {
        this.next();
        node = { type: "bin", op: t.v, l: node, r: this.parseTerm() };
      } else break;
    }
    return node;
  }

  parseTerm() {
    let node = this.parseUnary();
    while (!this.atEnd()) {
      const t = this.peek();
      if (t.t === "op" && (t.v === "*" || t.v === "/")) {
        this.next();
        node = { type: "bin", op: t.v, l: node, r: this.parseUnary() };
      } else if (this.startsPrimary(t)) {
        // неявное умножение: 2x, 2(x+1), (x-1)(x+1)
        node = { type: "bin", op: "*", l: node, r: this.parseUnary() };
      } else break;
    }
    return node;
  }

  parseUnary() {
    const t = this.peek();
    if (t && t.t === "op" && (t.v === "-" || t.v === "+")) {
      this.next();
      const v = this.parseUnary();
      return t.v === "-" ? { type: "neg", v } : v;
    }
    return this.parsePower();
  }

  parsePower() {
    const base = this.parsePrimary();
    const t = this.peek();
    if (t && t.t === "op" && t.v === "^") {
      this.next();
      // право-ассоциативно: 2^3^2 = 2^(3^2)
      return { type: "bin", op: "^", l: base, r: this.parseUnary() };
    }
    return base;
  }

  parsePrimary() {
    const t = this.next();
    if (!t) throw new SyntaxError("Неожиданный конец выражения");

    if (t.t === "num") return { type: "num", v: t.v };
    if (t.t === "id") return { type: "var", name: t.v };

    if (t.t === "fn") {
      let arg;
      if (this.peek() && this.peek().t === "lp") {
        this.next();
        arg = this.parseExpr();
        const close = this.next();
        if (!close || close.t !== "rp") {
          throw new SyntaxError("Не хватает закрывающей скобки");
        }
      } else {
        arg = this.parseUnary();
      }
      return { type: "fn", name: t.v, arg };
    }

    if (t.t === "lp") {
      const inner = this.parseExpr();
      const close = this.next();
      if (!close || close.t !== "rp") throw new SyntaxError("Не хватает закрывающей скобки");
      return inner;
    }

    if (t.t === "op" && t.v === "-") {
      return { type: "neg", v: this.parseUnary() };
    }

    throw new SyntaxError("Ожидалось число, переменная или скобка");
  }

  startsPrimary(t) {
    return t && (t.t === "num" || t.t === "id" || t.t === "lp" || t.t === "fn");
  }
}

export function parse(src) {
  return new Parser(tokenize(src)).parse();
}

export function evaluate(node, env = {}) {
  switch (node.type) {
    case "num":
      return node.v;
    case "var": {
      const v = env[node.name];
      return typeof v === "number" ? v : NaN;
    }
    case "neg":
      return -evaluate(node.v, env);
    case "fn": {
      const v = evaluate(node.arg, env);
      switch (node.name) {
        case "sqrt": return Math.sqrt(v);
        case "cbrt": return Math.cbrt(v);
        case "abs": return Math.abs(v);
        case "sin": return Math.sin(v);
        case "cos": return Math.cos(v);
        case "tan": return Math.tan(v);
        case "log": return Math.log10(v);
        case "ln": return Math.log(v);
        default: return NaN;
      }
    }
    case "bin": {
      const a = evaluate(node.l, env);
      const b = evaluate(node.r, env);
      switch (node.op) {
        case "+": return a + b;
        case "-": return a - b;
        case "*": return a * b;
        case "/": return a / b;
        case "^": return Math.pow(a, b);
        default: return NaN;
      }
    }
    default:
      return NaN;
  }
}

export function collectVars(node, out = new Set()) {
  if (!node) return out;
  if (node.type === "var") out.add(node.name);
  if (node.type === "neg") collectVars(node.v, out);
  if (node.type === "fn") collectVars(node.arg, out);
  if (node.type === "bin") {
    collectVars(node.l, out);
    collectVars(node.r, out);
  }
  return out;
}

export function toLatexish(node) {
  if (!node) return "";
  switch (node.type) {
    case "num": return String(node.v);
    case "var": return node.name;
    case "neg": return `-${toLatexish(node.v)}`;
    case "fn": return `${node.name}(${toLatexish(node.arg)})`;
    case "bin": return `(${toLatexish(node.l)} ${node.op} ${toLatexish(node.r)})`;
    default: return "";
  }
}
