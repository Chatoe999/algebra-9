/**
 * Тема «Системы уравнений», 9 класс.
 * Ответы-пары проверяются через checkPair.
 */

export const systems = {
  id: "systems",
  title: "Системы уравнений",
  subtitle: "Подстановка, сложение и графический смысл",
  description:
    "Как находить пару чисел, которая одновременно удовлетворяет двум уравнениям.",
  grade: "9 класс",
  icon: "target",
  minutes: 90,
  modules: [
    {
      id: "sy1",
      title: "Что значит решить систему",
      short: "Пара чисел и точка пересечения",
      minutes: 12,
      goal:
        "Понять, что решение системы — пара (x; y), общая для обоих уравнений.",
      blocks: [
        {
          type: "theory",
          html: `
            <p>Система
            <span class="formula">x + y = 5</span>,
            <span class="formula">x − y = 1</span>
            требует, чтобы оба равенства выполнялись одновременно.</p>
            <p class="mt-8">Сложим уравнения: <span class="formula">2x = 6</span>, значит
            <span class="formula">x = 3</span>. Тогда <span class="formula">y = 2</span>.
            Решение — пара <span class="formula">(3; 2)</span>.</p>
            <p class="mt-8">На графике каждое уравнение — прямая. Решение системы — точка их
            пересечения.</p>
          `,
          check: {
            q: "Что является решением системы двух уравнений с двумя переменными?",
            options: ["одно число", "пара чисел (x; y)", "сумма уравнений"],
            answer: 1,
            explain: "Решением служит пара значений, при которых верны оба уравнения.",
          },
        },
        {
          type: "example",
          title: "Решим систему y = x + 1, y = 3x − 3",
          steps: [
            `Если оба выражения равны <i>y</i>, приравняем их:
            <span class="formula">x + 1 = 3x − 3</span>.`,
            {
              html: `Перенесём: <span class="formula">4 = 2x</span>. Найди <i>x</i>.`,
              ask: {
                label: "Чему равен x?",
                kind: "number",
                answer: 2,
                placeholder: "Например: 2",
              },
            },
            {
              html: `Подставим <span class="formula">x = 2</span> в первое уравнение:
                <span class="formula">y = 2 + 1 = 3</span>. Запиши пару.`,
              ask: {
                label: "Запиши решение системы",
                kind: "pair",
                answer: { x: 2, y: 3 },
                placeholder: "Например: x = 2, y = 3",
              },
            },
          ],
          final: "Проверка: (2; 3) подходит и во второе уравнение: 3 = 3 · 2 − 3.",
        },
      ],
      tasks: [
        {
          id: "sy1-t1",
          kind: "pair",
          tag: "база",
          prompt: `Реши систему: <span class="formula">x + y = 7</span>, <span class="formula">x − y = 1</span>.`,
          answer: { x: 4, y: 3 },
          hint: "Сложи уравнения: 2x = 8.",
          explain: "2x = 8, x = 4; тогда y = 3. Ответ: (4; 3).",
        },
        {
          id: "sy1-t2",
          kind: "number",
          tag: "база",
          prompt: `В системе <span class="formula">y = 2x</span>, <span class="formula">x + y = 9</span>
            найди <i>x</i>.`,
          answer: 3,
          hint: "Подставь y = 2x во второе уравнение.",
          explain: "x + 2x = 9, значит 3x = 9 и x = 3.",
        },
        {
          id: "sy1-t3",
          kind: "choice",
          tag: "база",
          prompt: "Что означает решение системы на графике?",
          options: [
            "точку пересечения графиков",
            "начало координат",
            "точку на оси x",
          ],
          answer: 0,
          hint: "Оба уравнения должны выполняться в одной точке.",
          explain: "Общая точка графиков и есть решение системы.",
        },
        {
          id: "sy1-t4",
          kind: "pair",
          tag: "ОГЭ",
          prompt: `Реши систему: <span class="formula">x + y = 10</span>, <span class="formula">x − y = 4</span>.`,
          answer: { x: 7, y: 3 },
          hint: "Сложи уравнения, чтобы найти x.",
          explain: "2x = 14, x = 7; y = 3. Ответ: (7; 3).",
        },
      ],
      facts: [
        "Решение системы — общая пара (x; y).",
        "На графике это точка пересечения.",
        "Пару всегда можно проверить подстановкой.",
      ],
    },
    {
      id: "sy2",
      title: "Метод подстановки",
      short: "Выразить и подставить",
      minutes: 14,
      goal:
        "Освоить подстановку: выразить одну переменную и заменить её во втором уравнении.",
      blocks: [
        {
          type: "theory",
          html: `
            <p>Если одна переменная уже выражена, например <span class="formula">y = 2x</span>,
            подставляем это выражение во второе уравнение вместо <i>y</i>.</p>
            <p class="mt-8">В системе <span class="formula">y = 2x</span>,
            <span class="formula">x + y = 9</span> получаем
            <span class="formula">x + 2x = 9</span>, то есть <span class="formula">x = 3</span>.
            Затем <span class="formula">y = 6</span>.</p>
          `,
        },
        {
          type: "example",
          title: "Решим систему y = x − 2, 3x + y = 10",
          steps: [
            `Подставим <span class="formula">y = x − 2</span> во второе уравнение:
            <span class="formula">3x + (x − 2) = 10</span>.`,
            {
              html: `Упростим: <span class="formula">4x − 2 = 10</span>. Найди <i>x</i>.`,
              ask: {
                label: "Чему равен x?",
                kind: "number",
                answer: 3,
                placeholder: "Например: 3",
              },
            },
            {
              html: `Теперь <span class="formula">y = x − 2 = 1</span>. Запиши пару.`,
              ask: {
                label: "Запиши решение",
                kind: "pair",
                answer: { x: 3, y: 1 },
                placeholder: "Например: x = 3, y = 1",
              },
            },
          ],
          final: "Проверка: 3 · 3 + 1 = 10 — верно.",
        },
      ],
      tasks: [
        {
          id: "sy2-t1",
          kind: "pair",
          tag: "база",
          prompt: `Реши систему: <span class="formula">y = 2x</span>, <span class="formula">x + y = 9</span>.`,
          answer: { x: 3, y: 6 },
          hint: "Подставь y = 2x: x + 2x = 9.",
          explain: "3x = 9, x = 3; y = 6. Ответ: (3; 6).",
        },
        {
          id: "sy2-t2",
          kind: "number",
          tag: "база",
          prompt: `В системе <span class="formula">y = x + 3</span>, <span class="formula">2x + y = 12</span>
            найди <i>x</i>.`,
          answer: 3,
          hint: "Подставь y = x + 3: 2x + x + 3 = 12.",
          explain: "3x + 3 = 12, x = 3.",
        },
        {
          id: "sy2-t3",
          kind: "pair",
          tag: "база",
          prompt: `Реши систему: <span class="formula">y = x − 2</span>, <span class="formula">3x + y = 10</span>.`,
          answer: { x: 3, y: 1 },
          hint: "После подстановки: 4x − 2 = 10.",
          explain: "x = 3, y = 1. Ответ: (3; 1).",
        },
        {
          id: "sy2-t4",
          kind: "pair",
          tag: "ОГЭ",
          prompt: `Реши систему: <span class="formula">x = y + 4</span>, <span class="formula">2x + y = 20</span>.`,
          answer: { x: 8, y: 4 },
          hint: "Подставь x = y + 4: 2(y + 4) + y = 20.",
          explain: "3y + 8 = 20, y = 4; x = 8. Ответ: (8; 4).",
        },
      ],
      facts: [
        "Подстановка убирает одну переменную.",
        "После нахождения первой переменной вторую находят из выражения.",
        "Ответ всегда проверяют в обоих уравнениях.",
      ],
    },
    {
      id: "sy3",
      title: "Метод сложения",
      short: "Складываем, чтобы убрать переменную",
      minutes: 12,
      goal:
        "Научиться складывать или вычитать уравнения так, чтобы одна переменная исчезла.",
      blocks: [
        {
          type: "theory",
          html: `
            <p>В системе <span class="formula">x + y = 7</span>,
            <span class="formula">x − y = 1</span> коэффициенты при <i>y</i> противоположны.
            Сложим уравнения: <span class="formula">2x = 8</span>, значит <span class="formula">x = 4</span>,
            а <span class="formula">y = 3</span>.</p>
            <p class="mt-8">Если коэффициенты одинаковы, уравнения вычитают. Цель — убрать одну
            переменную.</p>
          `,
        },
        {
          type: "example",
          title: "Решим систему 2x + y = 11, x − y = 1",
          steps: [
            `Коэффициенты при <i>y</i>: +1 и −1. Сложим уравнения:
            <span class="formula">3x = 12</span>.`,
            {
              html: "Найди x.",
              ask: {
                label: "Чему равен x?",
                kind: "number",
                answer: 4,
                placeholder: "Например: 4",
              },
            },
            {
              html: `Из второго уравнения <span class="formula">y = x − 1 = 3</span>. Запиши пару.`,
              ask: {
                label: "Решение системы",
                kind: "pair",
                answer: { x: 4, y: 3 },
                placeholder: "Например: x = 4, y = 3",
              },
            },
          ],
          final: "Проверка: 2 · 4 + 3 = 11 и 4 − 3 = 1.",
        },
      ],
      tasks: [
        {
          id: "sy3-t1",
          kind: "pair",
          tag: "база",
          prompt: `Реши систему: <span class="formula">x + y = 7</span>, <span class="formula">x − y = 1</span>.`,
          answer: { x: 4, y: 3 },
          hint: "Сложи уравнения: 2x = 8.",
          explain: "x = 4, y = 3. Ответ: (4; 3).",
        },
        {
          id: "sy3-t2",
          kind: "pair",
          tag: "база",
          prompt: `Реши систему: <span class="formula">2x + y = 11</span>, <span class="formula">x − y = 1</span>.`,
          answer: { x: 4, y: 3 },
          hint: "Сложи уравнения: 3x = 12.",
          explain: "x = 4, y = 3. Ответ: (4; 3).",
        },
        {
          id: "sy3-t3",
          kind: "number",
          tag: "база",
          prompt: `В системе <span class="formula">3x + y = 14</span>, <span class="formula">x − y = 2</span>
            найди <i>x</i>.`,
          answer: 4,
          hint: "Сложи уравнения: 4x = 16.",
          explain: "4x = 16, значит x = 4.",
        },
        {
          id: "sy3-t4",
          kind: "pair",
          tag: "ОГЭ",
          prompt: `Реши систему: <span class="formula">5x + y = 18</span>, <span class="formula">x − y = 6</span>.`,
          answer: { x: 4, y: -2 },
          hint: "Сложи уравнения: 6x = 24.",
          explain: "x = 4; из второго уравнения y = 4 − 6 = −2. Ответ: (4; −2).",
        },
      ],
      facts: [
        "Сложение убирает переменную с противоположными коэффициентами.",
        "Вычитание убирает переменную с одинаковыми коэффициентами.",
        "После сложения решают уравнение с одной переменной.",
      ],
    },
    {
      id: "sy4",
      title: "Системы с квадратным уравнением",
      short: "Сумма и произведение",
      minutes: 15,
      goal:
        "Решать системы, где после подстановки получается квадратное уравнение.",
      blocks: [
        {
          type: "theory",
          html: `
            <p>Система <span class="formula">x + y = 5</span>,
            <span class="formula">xy = 6</span> сводится к квадратному уравнению.
            Из первого <span class="formula">y = 5 − x</span>, подставляем:
            <span class="formula">x(5 − x) = 6</span>.</p>
            <p class="mt-8">Получаем <span class="formula">x² − 5x + 6 = 0</span>, корни 2 и 3.
            Пары решений: <span class="formula">(2; 3)</span> и <span class="formula">(3; 2)</span>.</p>
            <p class="mt-8">Если в задаче важен только набор чисел, порядок можно не различать.</p>
          `,
          check: {
            q: "Сколько решений у системы x + y = 5, xy = 6?",
            options: ["одно", "два", "ни одного"],
            answer: 1,
            explain: "Получаются две пары: (2; 3) и (3; 2).",
          },
        },
        {
          type: "example",
          title: "Решим систему x + y = 7, xy = 12",
          steps: [
            `Выразим <span class="formula">y = 7 − x</span> и подставим:
            <span class="formula">x(7 − x) = 12</span>.`,
            {
              html: `Получаем <span class="formula">x² − 7x + 12 = 0</span>. Найди меньший корень.`,
              ask: {
                label: "Меньший корень",
                kind: "number",
                answer: 3,
                placeholder: "Например: 3",
              },
            },
            {
              html: `Второй корень 4. Пары: (3; 4) и (4; 3). Запиши оба числа через запятую.`,
              ask: {
                label: "Два числа",
                kind: "pair",
                answer: [3, 4],
                placeholder: "Например: 3 и 4",
              },
            },
          ],
          final: "Сумма чисел 7, произведение 12 — подходят 3 и 4.",
        },
      ],
      tasks: [
        {
          id: "sy4-t1",
          kind: "pair",
          tag: "база",
          prompt: `Реши систему: <span class="formula">x + y = 5</span>, <span class="formula">xy = 6</span>.
            В ответе укажи два числа.`,
          answer: [2, 3],
          hint: "Подставь y = 5 − x и реши x² − 5x + 6 = 0.",
          explain: "Корни 2 и 3. Пары (2; 3) и (3; 2), числа — 2 и 3.",
        },
        {
          id: "sy4-t2",
          kind: "number",
          tag: "база",
          prompt:
            "Сумма двух чисел равна 7, произведение 12. Найди меньшее число.",
          answer: 3,
          hint: "Числа — корни уравнения t² − 7t + 12 = 0.",
          explain: "Корни 3 и 4, меньшее число 3.",
        },
        {
          id: "sy4-t3",
          kind: "pair",
          tag: "база",
          prompt: `Реши систему: <span class="formula">x + y = 9</span>, <span class="formula">xy = 20</span>.
            В ответе укажи два числа.`,
          answer: [4, 5],
          hint: "Числа — корни t² − 9t + 20 = 0.",
          explain: "Корни 4 и 5. Подходят пары (4; 5) и (5; 4).",
        },
        {
          id: "sy4-t4",
          kind: "pair",
          tag: "ОГЭ",
          prompt: `Реши систему: <span class="formula">x − y = 1</span>, <span class="formula">xy = 12</span>.
            В ответе укажи пару, в которой оба числа положительны.`,
          answer: { x: 4, y: 3 },
          hint: "Вырази x = y + 1: (y + 1)y = 12.",
          explain: "y² + y − 12 = 0, y = 3 или y = −4. Положительная пара — (4; 3).",
        },
      ],
      facts: [
        "Подстановка превращает систему в уравнение с одной переменной.",
        "Симметричные системы часто дают две пары-перестановки.",
        "Проверяй, не потерялось ли второе решение.",
      ],
    },
    {
      id: "sy5",
      title: "Текстовые задачи",
      short: "Переводим условие в систему",
      minutes: 12,
      goal: "Составлять систему по тексту задачи и проверять ответ по смыслу.",
      blocks: [
        {
          type: "theory",
          html: `
            <p>В задачах почти всегда два неизвестных и два условия. Например: «Сумма двух чисел
            равна 20, а разность — 4». Обозначим числа <i>x</i> и <i>y</i>:</p>
            <p class="mt-8"><span class="formula">x + y = 20</span>,
            <span class="formula">x − y = 4</span>. Сложением получаем
            <span class="formula">2x = 24</span>, значит числа 12 и 8.</p>
          `,
        },
        {
          type: "example",
          title: "Сумма 20, разность 4",
          steps: [
            `Составим систему: <span class="formula">x + y = 20</span>,
            <span class="formula">x − y = 4</span>.`,
            {
              html: "Сложи уравнения и найди большее число.",
              ask: {
                label: "Большее число",
                kind: "number",
                answer: 12,
                placeholder: "Например: 12",
              },
            },
            {
              html: "Меньшее число равно 8. Запиши пару.",
              ask: {
                label: "Оба числа",
                kind: "pair",
                answer: [8, 12],
                placeholder: "Например: 8 и 12",
              },
            },
          ],
          final: "Проверка: 12 + 8 = 20, 12 − 8 = 4.",
        },
      ],
      tasks: [
        {
          id: "sy5-t1",
          kind: "pair",
          tag: "база",
          prompt: "Сумма двух чисел 20, разность 4. Найди эти числа.",
          answer: [8, 12],
          hint: "x + y = 20, x − y = 4.",
          explain: "2x = 24, x = 12; y = 8. Числа 8 и 12.",
        },
        {
          id: "sy5-t2",
          kind: "number",
          tag: "база",
          prompt:
            "Сумма двух чисел 30, одно больше другого на 6. Найди меньшее число.",
          answer: 12,
          hint: "x + (x + 6) = 30.",
          explain: "2x + 6 = 30, x = 12. Меньшее число 12.",
        },
        {
          id: "sy5-t3",
          kind: "choice",
          tag: "база",
          prompt:
            "Какая система описывает задачу: «Сумма чисел 15, разность 3»?",
          options: [
            "x + y = 15, x − y = 3",
            "x + y = 3, x − y = 15",
            "xy = 15, x − y = 3",
          ],
          answer: 0,
          hint: "Сумма — это x + y, разность — x − y.",
          explain: "Условия напрямую дают систему x + y = 15, x − y = 3.",
        },
        {
          id: "sy5-t4",
          kind: "pair",
          tag: "ОГЭ",
          prompt:
            "Два числа в сумме дают 17, а их разность равна 5. Найди числа.",
          answer: [6, 11],
          hint: "Сложи уравнения системы.",
          explain: "2x = 22, x = 11; y = 6. Числа 6 и 11.",
        },
      ],
      facts: [
        "Два неизвестных — почти всегда два уравнения.",
        "Сумма и разность — классическая пара условий.",
        "После решения проверяй текст задачи, а не только уравнения.",
      ],
    },
    {
      id: "sy6",
      title: "Практика ОГЭ",
      short: "Системы в экзаменационном формате",
      minutes: 15,
      goal: "Закрепить все методы решения систем на смешанных задачах.",
      blocks: [
        {
          type: "theory",
          html: `
            <p>Выбор метода зависит от вида системы:</p>
            <p class="mt-8">• переменная уже выражена — <b>подстановка</b>;</p>
            <p>• коэффициенты противоположны — <b>сложение</b>;</p>
            <p>• сумма и произведение — <b>квадратное уравнение</b>.</p>
            <p class="mt-8">Ответ записывай парой и проверяй в обоих уравнениях.</p>
          `,
        },
        {
          type: "example",
          title: "Решим систему 3x − y = 5, x + 2y = 4",
          steps: [
            `Выразим <span class="formula">y = 3x − 5</span> и подставим:
            <span class="formula">x + 2(3x − 5) = 4</span>.`,
            {
              html: `Упростим: <span class="formula">7x − 10 = 4</span>. Найди x.`,
              ask: {
                label: "Чему равен x?",
                kind: "number",
                answer: 2,
                placeholder: "Например: 2",
              },
            },
            {
              html: `Тогда <span class="formula">y = 3 · 2 − 5 = 1</span>. Запиши пару.`,
              ask: {
                label: "Решение системы",
                kind: "pair",
                answer: { x: 2, y: 1 },
                placeholder: "Например: x = 2, y = 1",
              },
            },
          ],
          final: "Проверка: 3 · 2 − 1 = 5 и 2 + 2 · 1 = 4.",
        },
      ],
      tasks: [
        {
          id: "sy6-t1",
          kind: "pair",
          tag: "ОГЭ",
          prompt: `Реши систему: <span class="formula">3x − y = 5</span>, <span class="formula">x + 2y = 4</span>.`,
          answer: { x: 2, y: 1 },
          hint: "Вырази y = 3x − 5 и подставь во второе уравнение.",
          explain: "7x = 14, x = 2; y = 1. Ответ: (2; 1).",
        },
        {
          id: "sy6-t2",
          kind: "pair",
          tag: "ОГЭ",
          prompt: `Реши систему: <span class="formula">x + y = 12</span>, <span class="formula">x − y = 2</span>.`,
          answer: { x: 7, y: 5 },
          hint: "Сложи уравнения.",
          explain: "2x = 14, x = 7; y = 5. Ответ: (7; 5).",
        },
        {
          id: "sy6-t3",
          kind: "number",
          tag: "ОГЭ",
          prompt: `В системе <span class="formula">2x + y = 13</span>, <span class="formula">x − y = 2</span>
            найди <i>x</i>.`,
          answer: 5,
          hint: "Сложи уравнения: 3x = 15.",
          explain: "3x = 15, x = 5.",
        },
        {
          id: "sy6-t4",
          kind: "choice",
          tag: "ОГЭ",
          prompt: "Какая пара является решением системы x + y = 8, x − y = 2?",
          options: ["(3; 5)", "(5; 3)", "(8; 2)", "(4; 4)"],
          answer: 1,
          hint: "Сложи уравнения и проверь пару.",
          explain: "x = 5, y = 3. Проверка: 5 + 3 = 8, 5 − 3 = 2.",
        },
        {
          id: "sy6-t5",
          kind: "pair",
          tag: "ОГЭ",
          prompt:
            "Сумма двух чисел 25, а их произведение 144. Найди эти числа.",
          answer: [9, 16],
          hint: "Числа — корни t² − 25t + 144 = 0.",
          explain: "Корни 9 и 16. Проверка: 9 + 16 = 25, 9 · 16 = 144.",
        },
      ],
      facts: [
        "Метод выбирают по виду системы.",
        "Пара-ответ проверяется подстановкой.",
        "В текстовой задаче важен смысл чисел.",
      ],
    },
  ],
};
