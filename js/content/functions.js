/**
 * Тема «Функции и графики», 9 класс.
 * Чтение графиков, обратная пропорциональность, корень, модуль и преобразования.
 */

export const functions = {
  id: "functions",
  title: "Функции и графики",
  subtitle: "y = k/x, y = √x, y = |x| и преобразования графиков",
  description:
    "Как читать график функции, как выглядят обратная пропорциональность, корень и модуль и как сдвигать графики.",
  grade: "9 класс",
  icon: "spark",
  minutes: 95,
  modules: [
    // ────────────────────────────────────────────────────────────────
    {
      id: "fn1",
      title: "Функция и её график",
      short: "Как читать график и находить значения",
      minutes: 14,
      goal:
        "Понимать, что такое функция, находить значение по графику и определять, где функция возрастает.",
      blocks: [
        {
          type: "theory",
          html: `
            <p><b>Функция</b> — правило, которое каждому значению <i>x</i> ставит в соответствие
            ровно одно значение <i>y</i>. Пишут <span class="formula">y = f(x)</span>.</p>
            <p class="mt-8">Все значения <i>x</i>, для которых функция определена, — это
            <b>область определения</b>. Все значения <i>y</i> — <b>область значений</b>.</p>
            <p class="mt-8">По графику значение функции находят так: от <i>x</i> на оси абсцисс
            поднимаются к графику, а затем смотрят на ось ординат. Если график идёт вверх —
            функция <b>возрастает</b>, если вниз — <b>убывает</b>.</p>
          `,
          check: {
            q: "Сколько значений y соответствует одному значению x у функции?",
            options: ["одно", "два", "сколько угодно"],
            answer: 0,
            explain: "По определению функции каждому x соответствует ровно одно значение y.",
          },
        },
        {
          type: "graph",
          caption: "Двигай точку по графику: видно, как значению x соответствует значение y.",
          config: {
            mode: "point",
            a: 0.5,
            m: 0,
            n: 1,
            t: 3,
            xMin: -6,
            xMax: 6,
            yMin: -2,
            yMax: 8,
            editable: ["t"],
          },
        },
        {
          type: "example",
          title: "Найдём значение функции по формуле",
          steps: [
            `Дана функция <span class="formula">y = x² − 3x</span>. Найдём значение при
            <span class="formula">x = 4</span>.`,
            {
              html: "Подставь x = 4 в формулу. Чему равно y?",
              ask: {
                label: "Значение y",
                kind: "number",
                answer: 4,
                placeholder: "Например: 4",
              },
            },
          ],
          final: "y = 4² − 3 · 4 = 16 − 12 = 4.",
        },
      ],
      tasks: [
        {
          id: "fn1-t1",
          kind: "number",
          tag: "база",
          prompt: "Найди значение функции <span class=\"formula\">y = 2x + 5</span> при <span class=\"formula\">x = 3</span>.",
          answer: 11,
          hint: "Подставь x = 3 в формулу.",
          explain: "y = 2 · 3 + 5 = 11.",
        },
        {
          id: "fn1-t2",
          kind: "number",
          tag: "база",
          prompt: "Найди значение функции <span class=\"formula\">y = x² − 1</span> при <span class=\"formula\">x = −4</span>.",
          answer: 15,
          hint: "Квадрат отрицательного числа положителен.",
          explain: "y = (−4)² − 1 = 16 − 1 = 15.",
        },
        {
          id: "fn1-t3",
          kind: "choice",
          tag: "база",
          prompt: "Что означает область определения функции?",
          options: [
            "все значения x, при которых функция существует",
            "все значения y",
            "только положительные значения x",
          ],
          answer: 0,
          hint: "Область определения — это про допустимые x.",
          explain: "Область определения — множество всех допустимых значений аргумента x.",
        },
        {
          id: "fn1-t4",
          kind: "number",
          tag: "ОГЭ",
          prompt:
            "Функция задана формулой <span class=\"formula\">y = 6 − 2x</span>. При каком x значение функции равно 0?",
          answer: 3,
          hint: "Реши уравнение 6 − 2x = 0.",
          explain: "6 − 2x = 0, значит 2x = 6 и x = 3.",
        },
      ],
      facts: [
        "Функция ставит каждому x ровно одно значение y.",
        "Область определения — допустимые x, область значений — получаемые y.",
        "График идёт вверх — функция возрастает, вниз — убывает.",
      ],
    },
    // ────────────────────────────────────────────────────────────────
    {
      id: "fn2",
      title: "Обратная пропорциональность",
      short: "Функция y = k/x и её гипербола",
      minutes: 16,
      goal:
        "Строить и читать график y = k/x, понимать роль k и область определения.",
      blocks: [
        {
          type: "theory",
          html: `
            <p>Функция <span class="formula">y = k/x</span> называется <b>обратной пропорциональностью</b>.
            Её график — <b>гипербола</b>, две ветви.</p>
            <p class="mt-8">Область определения: <span class="formula">x ≠ 0</span>, потому что
            на ноль делить нельзя. Область значений тоже <span class="formula">y ≠ 0</span>.</p>
            <p class="mt-8">Если <span class="formula">k &gt; 0</span>, ветви лежат в первой и третьей
            четвертях. Если <span class="formula">k &lt; 0</span> — во второй и четвёртой.
            Чем больше <span class="formula">|k|</span>, тем дальше ветви от осей.</p>
          `,
          check: {
            q: "Какое значение x не входит в область определения функции y = 5/x?",
            options: ["5", "0", "−5"],
            answer: 1,
            explain: "На ноль делить нельзя, поэтому x = 0 недопустим.",
          },
        },
        {
          type: "example",
          title: "Найдём k по точке графика",
          steps: [
            `График <span class="formula">y = k/x</span> проходит через точку
            <span class="formula">(2; 6)</span>. Значит, при <span class="formula">x = 2</span>
            получается <span class="formula">y = 6</span>.`,
            {
              html: "Подставь значения в формулу <span class=\"formula\">y = k/x</span> и найди k.",
              ask: {
                label: "Коэффициент k",
                kind: "number",
                answer: 12,
                placeholder: "Например: 12",
              },
            },
          ],
          final: "6 = k/2, значит k = 12. Функция имеет вид y = 12/x.",
        },
      ],
      tasks: [
        {
          id: "fn2-t1",
          kind: "number",
          tag: "база",
          prompt: "Найди значение функции <span class=\"formula\">y = 12/x</span> при <span class=\"formula\">x = 3</span>.",
          answer: 4,
          hint: "Раздели 12 на 3.",
          explain: "y = 12/3 = 4.",
        },
        {
          id: "fn2-t2",
          kind: "number",
          tag: "база",
          prompt:
            "График функции <span class=\"formula\">y = k/x</span> проходит через точку <span class=\"formula\">(4; 3)</span>. Найди k.",
          answer: 12,
          hint: "k = x · y.",
          explain: "k = 4 · 3 = 12.",
        },
        {
          id: "fn2-t3",
          kind: "choice",
          tag: "база",
          prompt: "В каких четвертях лежат ветви гиперболы <span class=\"formula\">y = −8/x</span>?",
          options: ["I и III", "II и IV", "I и II"],
          answer: 1,
          hint: "При k < 0 ветви во второй и четвёртой четвертях.",
          explain: "k = −8 < 0, поэтому ветви лежат во II и IV четвертях.",
        },
        {
          id: "fn2-t4",
          kind: "number",
          tag: "ОГЭ",
          prompt:
            "При каком значении x функция <span class=\"formula\">y = 18/x</span> принимает значение 6?",
          answer: 3,
          hint: "Реши уравнение 18/x = 6.",
          explain: "18/x = 6, значит x = 18/6 = 3.",
        },
      ],
      facts: [
        "y = k/x — обратная пропорциональность, график — гипербола.",
        "Область определения: x ≠ 0.",
        "k > 0 — I и III четверти, k < 0 — II и IV.",
      ],
    },
    // ────────────────────────────────────────────────────────────────
    {
      id: "fn3",
      title: "Корень и его график",
      short: "Функция y = √x",
      minutes: 15,
      goal:
        "Понимать область определения y = √x, вычислять значения и сравнивать корни.",
      blocks: [
        {
          type: "theory",
          html: `
            <p>Функция <span class="formula">y = √x</span> определена только при
            <span class="formula">x ≥ 0</span>: под корнем не может быть отрицательного числа.</p>
            <p class="mt-8">Значения функции тоже неотрицательны: <span class="formula">y ≥ 0</span>.
            График начинается в точке <span class="formula">(0; 0)</span> и медленно растёт вправо.</p>
            <p class="mt-8">Например, <span class="formula">√9 = 3</span>,
            <span class="formula">√0,25 = 0,5</span>, а <span class="formula">√2 ≈ 1,41</span>.</p>
          `,
          check: {
            q: "При каком x выражение √x не имеет смысла?",
            options: ["при x = 0", "при x = 4", "при x = −1"],
            answer: 2,
            explain: "Под квадратным корнем не может быть отрицательного числа.",
          },
        },
        {
          type: "example",
          title: "Сравним √50 и 7",
          steps: [
            `Возведём оба числа в квадрат: <span class="formula">(√50)² = 50</span>,
            <span class="formula">7² = 49</span>.`,
            {
              html: "Какое число больше? В ответе напиши 50 или 49.",
              ask: {
                label: "Больший квадрат",
                kind: "number",
                answer: 50,
                placeholder: "Например: 50",
              },
            },
          ],
          final: "50 > 49, поэтому √50 > 7.",
        },
      ],
      tasks: [
        {
          id: "fn3-t1",
          kind: "number",
          tag: "база",
          prompt: "Вычисли <span class=\"formula\">√81</span>.",
          answer: 9,
          hint: "Какое число в квадрате даёт 81?",
          explain: "9² = 81, поэтому √81 = 9.",
        },
        {
          id: "fn3-t2",
          kind: "number",
          tag: "база",
          prompt: "Вычисли <span class=\"formula\">√0,36</span>.",
          answer: 0.6,
          hint: "0,6² = 0,36.",
          explain: "√0,36 = 0,6.",
        },
        {
          id: "fn3-t3",
          kind: "choice",
          tag: "база",
          prompt: "Какая область определения у функции <span class=\"formula\">y = √(x − 2)</span>?",
          options: ["x ≥ 2", "x ≤ 2", "любые x"],
          answer: 0,
          hint: "Подкоренное выражение должно быть неотрицательным.",
          explain: "x − 2 ≥ 0, значит x ≥ 2.",
        },
        {
          id: "fn3-t4",
          kind: "number",
          tag: "ОГЭ",
          prompt:
            "Найди значение функции <span class=\"formula\">y = √x</span> при <span class=\"formula\">x = 0,49</span>.",
          answer: 0.7,
          hint: "0,7² = 0,49.",
          explain: "√0,49 = 0,7.",
        },
      ],
      facts: [
        "y = √x определена при x ≥ 0.",
        "Значения корня неотрицательны.",
        "√(x − a) определена при x ≥ a.",
      ],
    },
    // ────────────────────────────────────────────────────────────────
    {
      id: "fn4",
      title: "Модуль как функция",
      short: "График y = |x| и его сдвиги",
      minutes: 16,
      goal:
        "Строить график y = |x|, понимать его форму и находить значения модуля.",
      blocks: [
        {
          type: "theory",
          html: `
            <p><b>Модуль</b> числа — это расстояние от числа до нуля:
            <span class="formula">|x| = x</span> при <span class="formula">x ≥ 0</span> и
            <span class="formula">|x| = −x</span> при <span class="formula">x &lt; 0</span>.</p>
            <p class="mt-8">График <span class="formula">y = |x|</span> — «галочка» из двух лучей
            с вершиной в точке <span class="formula">(0; 0)</span>. Он симметричен относительно оси <i>y</i>.</p>
            <p class="mt-8">Например, <span class="formula">|5| = 5</span>,
            <span class="formula">|−5| = 5</span>, <span class="formula">|0| = 0</span>.
            Модуль никогда не бывает отрицательным.</p>
          `,
          check: {
            q: "Чему равен |−7|?",
            options: ["−7", "7", "0"],
            answer: 1,
            explain: "Модуль — расстояние до нуля, оно всегда неотрицательно: |−7| = 7.",
          },
        },
        {
          type: "example",
          title: "Найдём значения функции y = |x − 3|",
          steps: [
            `При <span class="formula">x = 1</span> выражение под модулем равно
            <span class="formula">1 − 3 = −2</span>.`,
            {
              html: "Чему равно <span class=\"formula\">|−2|</span>?",
              ask: {
                label: "Значение y",
                kind: "number",
                answer: 2,
                placeholder: "Например: 2",
              },
            },
            {
              html: "А чему равно y при <span class=\"formula\">x = 5</span>?",
              ask: {
                label: "Значение y",
                kind: "number",
                answer: 2,
                placeholder: "Например: 2",
              },
            },
          ],
          final: "y(1) = |−2| = 2 и y(5) = |2| = 2. График симметричен относительно x = 3.",
        },
      ],
      tasks: [
        {
          id: "fn4-t1",
          kind: "number",
          tag: "база",
          prompt: "Вычисли <span class=\"formula\">|−12|</span>.",
          answer: 12,
          hint: "Модуль убирает знак минус.",
          explain: "|−12| = 12.",
        },
        {
          id: "fn4-t2",
          kind: "number",
          tag: "база",
          prompt: "Найди значение функции <span class=\"formula\">y = |x|</span> при <span class=\"formula\">x = −9</span>.",
          answer: 9,
          hint: "Модуль отрицательного числа положителен.",
          explain: "y = |−9| = 9.",
        },
        {
          id: "fn4-t3",
          kind: "choice",
          tag: "база",
          prompt: "Как выглядит график функции <span class=\"formula\">y = |x|</span>?",
          options: ["парабола", "два луча из одной точки", "прямая"],
          answer: 1,
          hint: "При x < 0 график идёт вверх как y = −x, при x > 0 — как y = x.",
          explain: "График модуля — два луча с общей вершиной в начале координат.",
        },
        {
          id: "fn4-t4",
          kind: "number",
          tag: "ОГЭ",
          prompt:
            "Найди значение функции <span class=\"formula\">y = |x − 4|</span> при <span class=\"formula\">x = 1</span>.",
          answer: 3,
          hint: "Сначала вычисли x − 4, затем возьми модуль.",
          explain: "1 − 4 = −3, а |−3| = 3.",
        },
      ],
      facts: [
        "|x| — расстояние от x до нуля, оно неотрицательно.",
        "График y = |x| — два луча с вершиной в нуле.",
        "|x − a| — расстояние от x до a.",
      ],
    },
    // ────────────────────────────────────────────────────────────────
    {
      id: "fn5",
      title: "Преобразования графиков",
      short: "Сдвиги, растяжение и отражение",
      minutes: 16,
      goal:
        "Понимать, как меняется график при сдвиге, растяжении и отражении, и применять это в ОГЭ.",
      blocks: [
        {
          type: "theory",
          html: `
            <p>График <span class="formula">y = f(x) + n</span> получается сдвигом графика
            <span class="formula">y = f(x)</span> на <i>n</i> единиц вверх при <span class="formula">n &gt; 0</span>
            и вниз при <span class="formula">n &lt; 0</span>.</p>
            <p class="mt-8">График <span class="formula">y = f(x − m)</span> сдвигается на <i>m</i>
            единиц вправо при <span class="formula">m &gt; 0</span> и влево при <span class="formula">m &lt; 0</span>.</p>
            <p class="mt-8">Множитель <span class="formula">a</span> в формуле
            <span class="formula">y = a·f(x)</span> растягивает график по вертикали, а минус перед
            функцией отражает его относительно оси <i>x</i>.</p>
          `,
          check: {
            q: "Куда сдвинется график y = x², если записать y = x² + 3?",
            options: ["вверх на 3", "вниз на 3", "вправо на 3"],
            answer: 0,
            explain: "Прибавление числа к функции поднимает график вверх.",
          },
        },
        {
          type: "graph",
          caption: "Тяни вершину: график y = (x − m)² + n сдвигается вправо-влево и вверх-вниз.",
          config: {
            mode: "parabola",
            a: 1,
            m: 0,
            n: 0,
            xMin: -6,
            xMax: 6,
            yMin: -6,
            yMax: 10,
            editable: ["vertex"],
          },
        },
        {
          type: "example",
          title: "Опишем преобразование",
          steps: [
            `Сравним <span class="formula">y = (x − 2)² + 1</span> с графиком
            <span class="formula">y = x²</span>.`,
            {
              html: "На сколько единиц график сдвинут вправо?",
              ask: {
                label: "Сдвиг вправо",
                kind: "number",
                answer: 2,
                placeholder: "Например: 2",
              },
            },
            {
              html: "На сколько единиц график сдвинут вверх?",
              ask: {
                label: "Сдвиг вверх",
                kind: "number",
                answer: 1,
                placeholder: "Например: 1",
              },
            },
          ],
          final: "Вправо на 2 и вверх на 1. Вершина параболы — в точке (2; 1).",
        },
      ],
      tasks: [
        {
          id: "fn5-t1",
          kind: "choice",
          tag: "база",
          prompt: "Как получить график <span class=\"formula\">y = x² − 4</span> из графика <span class=\"formula\">y = x²</span>?",
          options: ["сдвинуть вниз на 4", "сдвинуть вверх на 4", "сдвинуть вправо на 4"],
          answer: 0,
          hint: "Минус число снаружи функции опускает график.",
          explain: "y = x² − 4 — сдвиг графика y = x² на 4 единицы вниз.",
        },
        {
          id: "fn5-t2",
          kind: "choice",
          tag: "база",
          prompt: "Куда сдвинут график <span class=\"formula\">y = (x + 5)²</span> относительно <span class=\"formula\">y = x²</span>?",
          options: ["влево на 5", "вправо на 5", "вверх на 5"],
          answer: 0,
          hint: "x + 5 = x − (−5).",
          explain: "Запись (x + 5)² означает сдвиг влево на 5.",
        },
        {
          id: "fn5-t3",
          kind: "number",
          tag: "база",
          prompt:
            "На сколько единиц вверх сдвинут график <span class=\"formula\">y = x² + 7</span> относительно <span class=\"formula\">y = x²</span>?",
          answer: 7,
          hint: "Смотри на число, прибавленное к функции.",
          explain: "График сдвинут вверх на 7 единиц.",
        },
        {
          id: "fn5-t4",
          kind: "pair",
          tag: "ОГЭ",
          prompt:
            "График <span class=\"formula\">y = (x − 3)² − 2</span> имеет вершину в точке (m; n). Найди m и n.",
          answer: [3, -2],
          hint: "Вершина параболы y = (x − m)² + n находится в точке (m; n).",
          explain: "m = 3, n = −2, вершина — в точке (3; −2).",
        },
      ],
      facts: [
        "y = f(x) + n — сдвиг по вертикали.",
        "y = f(x − m) — сдвиг по горизонтали.",
        "Минус перед функцией отражает график относительно оси x.",
      ],
    },
  ],
};
