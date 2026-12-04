/**
 * Двуязычность: русский и английский.
 * Язык хранится в localStorage и применяется без перезагрузки страницы.
 */

const LANG_KEY = "algebra9.lang.v1";
const SUPPORTED = ["ru", "en"];

function detectLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (SUPPORTED.includes(saved)) return saved;
  } catch {
    /* приватный режим */
  }
  const nav = (navigator.language || "ru").toLowerCase();
  return nav.startsWith("ru") ? "ru" : "en";
}

let lang = detectLang();

export function getLang() {
  return lang;
}

export function setLang(next) {
  if (!SUPPORTED.includes(next) || next === lang) return lang;
  lang = next;
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    /* живём без сохранения */
  }
  if (typeof document !== "undefined") {
    document.documentElement.lang = lang;
  }
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("algebra:lang", { detail: lang }));
  }
  return lang;
}

export function toggleLang() {
  return setLang(lang === "ru" ? "en" : "ru");
}

const RU = {
  "app.name": "Алгебра 9",
  "app.tagline": "тренажёр понимания",
  "app.homeAria": "Алгебра 9 — на главную",
  "app.description": "Интерактивный тренажёр по алгебре для 9 класса: теория, разобранные примеры и практика.",

  "title.catalog": "Алгебра 9 — тренажёр понимания",
  "title.lesson": "{name} — Алгебра 9",
  "title.course": "{name} — Алгебра 9",
  "title.lessons": "Все уроки — Алгебра 9",
  "title.oge": "Тренажёр ОГЭ — Алгебра 9",
  "title.errors": "Дневник ошибок — Алгебра 9",
  "title.profile": "Профиль — Алгебра 9",
  "title.done": "Итог темы — Алгебра 9",

  "nav.sections": "Разделы",
  "nav.topics": "Темы",
  "nav.lessons": "Уроки",
  "nav.oge": "ОГЭ",
  "nav.errors": "Ошибки",
  "nav.profile": "Профиль",
  "nav.skip": "К содержанию",
  "nav.lang": "Сменить язык",
  "nav.langShort": "EN",

  "common.xp": "XP",
  "common.min": "мин",
  "common.of": "из",
  "common.backToCourse": "К теме",
  "common.allTopics": "Все темы",
  "common.back": "Назад",
  "common.next": "Дальше",
  "common.finish": "Завершить",
  "common.check": "Проверить",
  "common.answer": "Ответить",
  "common.start": "Начать",
  "common.continue": "Продолжить",
  "common.repeat": "Повторить",
  "common.practice": "Тренироваться",
  "common.errorsDiary": "Дневник ошибок",
  "common.grade": "9 класс",
  "common.eyebrow": "Алгебра · 9 класс",

  "catalog.lead": "Темы собраны как короткие уроки: объяснение, разобранный пример и практика. Плюс отдельный тренажёр формата ОГЭ.",
  "catalog.ogeTrainer": "Тренажёр ОГЭ",
  "catalog.level": "Уровень {n}",
  "catalog.passed": "Пройдено",
  "catalog.solved": "Решено задач",
  "catalog.topicsTitle": "Темы курса",
  "catalog.progressLine": "{done} из {total} модулей пройдено",
  "catalog.statusDone": "пройдено",
  "catalog.statusContinue": "продолжить",
  "catalog.statusStart": "начать",
  "catalog.solvedCount": "{n} / {total} решено",
  "catalog.examMode": "Экзаменационный режим",
  "catalog.ogeBannerTitle": "Вариант из 10 задач на время",
  "catalog.ogeBannerText": "Задания из всех тем, 15 минут, разбор каждого ответа. Лучший результат: {best}.",
  "catalog.bestNone": "пока нет",
  "catalog.try": "Попробовать",
  "catalog.howTitle": "Как это работает",
  "catalog.howTheory": "Объяснение",
  "catalog.howTheoryText": "Короткая теория с интерактивным графиком — без стены текста.",
  "catalog.howExample": "Пример по шагам",
  "catalog.howExampleText": "Каждый шаг можно проверить: введи промежуточный результат.",
  "catalog.howPractice": "Практика",
  "catalog.howPracticeText": "Ответ проверяется по смыслу, а ошибка объясняется и попадает в дневник.",
  "catalog.note": "Занимайся по 10–15 минут в день. Короткие подходы работают лучше, чем один длинный раз в неделю.",
  "catalog.installTitle": "Приложение на телефоне",
  "catalog.installText": "Работает офлайн, открывается с домашнего экрана. Без рекламы, регистрации и сбора данных.",
  "catalog.installBtn": "Установить",
  "catalog.shareBtn": "Поделиться",
  "footer.privacy": "Политика конфиденциальности",
  "footer.source": "Исходный код",

  "lessons.title": "Все уроки",
  "lessons.lead": "Полный список тем и модулей. Любой урок можно открыть сразу — прогресс ничего не блокирует.",
  "lessons.doneLine": "{done} из {total} пройдено",
  "lessons.courseLine": "{done} из {total} пройдено",
  "lessons.tip": "Можно заходить в уроки в любом порядке: возвращайся к теме, когда удобно, даже если предыдущие модули ещё не пройдены.",

  "map.lead": "{description} {n} {modules} — от «зачем это нужно» до задач формата ОГЭ.",
  "map.repeatTopic": "Повторить тему",
  "map.startTopic": "Начать тему",
  "map.minutes": "~{n} минут",
  "map.progress": "Прогресс темы",
  "map.modulesStat": "Модулей",
  "map.solvedStat": "Задач решено",
  "map.dueTitle": "Пора повторить",
  "map.dueText": "Тема ждёт возвращения — это займёт пару минут.",
  "map.modulesTitle": "Модули темы",
  "map.doneLine": "{done} из {total} пройдено",
  "map.statusDone": "пройдено",
  "map.statusNow": "сейчас",
  "map.ogeTitle": "Проверить себя на формате экзамена",
  "map.ogeText": "В этой теме {n} {tasks} с пометкой ОГЭ. Собери вариант из всех тем на время.",
  "map.toTrainer": "К тренажёру",
  "map.tip": "Совет: после модуля не спеши закрывать тему. Вернись к одной задаче через день — так решение закрепляется.",

  "lesson.module": "Модуль {n} из {total}",
  "lesson.goal": "Цель урока",
  "lesson.theory": "Теория",
  "lesson.interactive": "Интерактив",
  "lesson.practice": "Практика",
  "lesson.tasksLine": "{n} {tasks} · от простого к сложному",
  "lesson.remember": "Запомни",
  "lesson.task": "Задача {n}",
  "lesson.progressLabel": "Задачи модуля",
  "lesson.statusCorrect": "верно",
  "lesson.statusWrong": "попробуй ещё",
  "lesson.statusRevealed": "разобрано",
  "lesson.statusIdle": "не решено",
  "lesson.hint": "Подсказка",
  "lesson.showSolution": "Показать решение",
  "lesson.explain": "Разбор",
  "lesson.alreadySolved": "Уже решено ранее — можно перечитать разбор.",
  "lesson.correctXp": "Верно! +{n} XP",
  "lesson.correct": "Верно!",
  "lesson.hintUsed": "Подсказкой пользоваться можно, но бонус за самостоятельность не начислен.",
  "lesson.moduleDoneToast": "Модуль пройден! +25 XP",
  "lesson.placeholderNumber": "Введи число",
  "lesson.placeholderInterval": "Например: (…; …)",
  "lesson.placeholderPair": "Например: x = …, y = …",
  "lesson.placeholderExpression": "Например: (x+3)^2-1",
  "lesson.answerAria": "Твой ответ",
  "lesson.expressionTip": "Степень записывай через ^, умножение — звёздочкой или подряд: <span class=\"nowrap\">(x+1)^2</span>, <span class=\"nowrap\">2x</span>.",
  "lesson.intervalTip": "Промежуток записывай скобками: <span class=\"nowrap\">(…; …)</span> или <span class=\"nowrap\">[…; …]</span>. Неравенство тоже подойдёт: <span class=\"nowrap\">x &lt; …</span> или <span class=\"nowrap\">x &gt; …</span>.",
  "lesson.pairTip": "Запиши оба числа: <span class=\"nowrap\">x = …, y = …</span> или <span class=\"nowrap\">(…; …)</span>.",
  "lesson.step": "Шаг {n}",
  "lesson.stepLabel": "Проверь промежуточный результат",
  "lesson.stepPlaceholder": "Твой ответ",
  "lesson.stepAria": "Ответ на шаг {n}",
  "lesson.stepDone": "Шаг проверен",
  "lesson.stepNext": "Показать шаг {n} из {total}",
  "lesson.stepFirst": "Сначала проверь результат текущего шага.",
  "lesson.stepLast": "Проверь последний шаг, чтобы увидеть вывод.",
  "lesson.example": "Разбор примера",
  "lesson.quickWrong": "Ещё не то. Попробуй другой вариант.",
  "lesson.reviewNote": "Модуль пройден. Задача на повторение уже в очереди — вернись к ней завтра.",

  "done.titleAll": "Тема пройдена",
  "done.titleAlmost": "Почти получилось",
  "done.textAll": "{course} разобрана: теория, примеры и практика. Теперь важно вернуться к ней через день — так знания закрепляются.",
  "done.textAlmost": "Не все модули отмечены как пройденные. Можно вернуться и добрать оставшиеся задачи.",
  "done.modules": "модулей",
  "done.xpTotal": "XP всего",
  "done.toTopics": "К темам",
  "done.trainErrors": "Тренировать ошибки",
  "done.mistakesNote": "В дневнике ошибок {n} {entries} — стоит разобрать их, пока свежо.",

  "oge.eyebrow": "Экзаменационный режим",
  "oge.title": "ОГЭ по алгебре",
  "oge.lead": "Вариант из {n} задач, собранных из всех тем. 15 минут, одна попытка на задачу и разбор после каждого ответа.",
  "oge.start": "Начать вариант",
  "oge.best": "лучший результат",
  "oge.bank": "{n} {tasks} в банке",
  "oge.how": "Как проходит вариант",
  "oge.rule1Title": "10 заданий",
  "oge.rule1Text": "Случайная выборка из банка задач с пометкой ОГЭ.",
  "oge.rule2Title": "15 минут",
  "oge.rule2Text": "Таймер идёт всё время варианта. Когда он кончится, ответы отправятся автоматически.",
  "oge.rule3Title": "Одна попытка",
  "oge.rule3Text": "После ответа показывается разбор. Вернуться и исправить нельзя — как на экзамене.",
  "oge.rule4Title": "XP и оценка",
  "oge.rule4Text": "+10 XP за верное задание и бонус за результат от 80%.",
  "oge.history": "Последние попытки",
  "oge.exit": "Выйти из варианта",
  "oge.taskOf": "Задание {n} из {total}",
  "oge.correctCount": "{n} верно",
  "oge.skip": "Пропустить",
  "oge.nextTask": "Следующее",
  "oge.correctFeedback": "Верно! +10 XP к результату",
  "oge.wrong": "Неверно.",
  "oge.rightAnswer": "Правильный ответ: {answer}",
  "oge.placeholderInterval": "Например: (…; …), x < … или x > …",
  "oge.placeholderPair": "Например: x = …, y = …",
  "oge.placeholderExpression": "Например: (x+1)^2",
  "oge.placeholderNumber": "Введи ответ",
  "oge.timeUp": "Время вышло",
  "oge.great": "Отличный результат",
  "oge.finished": "Вариант завершён",
  "oge.timeUpText": "Ответы отправлены автоматически.",
  "oge.finishedText": "Разбор был после каждого задания — ошибки уже можно понять.",
  "oge.of": "из {total}",
  "oge.result": "результат",
  "oge.grade": "оценка",
  "oge.bestShort": "лучший",
  "oge.mistakesNote": "Есть {n} {errors}. Дневник ошибок поможет вернуться к похожим задачам.",
  "oge.noMistakes": "Ни одной ошибки — можно попробовать вариант ещё раз, задания будут другие.",
  "oge.again": "Ещё вариант",
  "oge.share": "Поделиться результатом",

  "errors.eyebrow": "Дневник ошибок",
  "errors.emptyTitle": "Ошибок пока нет",
  "errors.emptyLead": "Сюда автоматически попадают задачи, где ответ оказался неверным. Это не наказание, а карта того, что стоит подтянуть.",
  "errors.cleanTitle": "Чисто",
  "errors.cleanText": "Реши задачи в уроке — и если что-то пойдёт не так, разбор появится здесь.",
  "errors.titleTodo": "Что стоит разобрать",
  "errors.titleDone": "Всё разобрано",
  "errors.lead": "Всего {n} {entries}{unresolvedPart}. Каждая — конкретная задача с твоим ответом и правильным.",
  "errors.unresolvedPart": ", из них {n} {unresolved}",
  "errors.statusResolved": "разобрано",
  "errors.statusError": "ошибка",
  "errors.topic": "Тема",
  "errors.yourAnswer": "Твой ответ",
  "errors.rightAnswer": "Верно",
  "errors.remove": "Убрать из дневника",
  "errors.tipTodo": "Разбирай по одной ошибке за раз: прочитай свой ответ, найди место, где он разошёлся с верным, и реши похожую задачу.",
  "errors.tipDone": "Ошибки разобраны — это хороший момент, чтобы вернуться к ним через пару дней и проверить, что решение осталось в памяти.",

  "profile.eyebrow": "Профиль",
  "profile.title": "Твой прогресс",
  "profile.lead": "Здесь видно, что уже получается, а что стоит подтянуть. Данные хранятся только в этом браузере.",
  "profile.level": "Уровень {n}",
  "profile.toNext": "До следующего уровня — {n} XP",
  "profile.totalXp": "всего XP",
  "profile.tasksSolved": "задач решено",
  "profile.streak": "серия, дней",
  "profile.bestStreak": "лучшая серия",
  "profile.topics": "Темы",
  "profile.notStarted": "не начато",
  "profile.ogeLine": "ОГЭ: лучший результат — {best} · {n} {attempts}",
  "profile.review": "Повторение",
  "profile.intervalReturns": "интервальные возвраты",
  "profile.due": "пора повторить",
  "profile.scheduled": "запланировано на {date}",
  "profile.data": "Данные",
  "profile.localTitle": "Прогресс хранится локально",
  "profile.localText": "Можно сохранить копию в файл или начать заново. Пройдено модулей: {done} из {total}.",
  "profile.download": "Скачать копию",
  "profile.reset": "Сбросить",
  "profile.copySaved": "Копия прогресса сохранена",
  "profile.resetConfirm": "Сбросить весь прогресс? Это действие нельзя отменить.",
  "profile.resetDone": "Прогресс сброшен",

  "install.already": "Приложение уже установлено",
  "install.accepted": "Готово! Ищи «Алгебра 9» на домашнем экране.",
  "install.helpTitle": "Как установить приложение",
  "install.iosLead": "Открой эту страницу в Safari — так установка работает на iPhone и iPad.",
  "install.iosStep1": "Нажми кнопку «Поделиться» внизу экрана.",
  "install.iosStep2": "Выбери «На экран „Домой“».",
  "install.iosStep3": "Нажми «Добавить» — иконка появится на домашнем экране.",
  "install.otherLead": "В меню браузера есть установка приложения или добавление на главный экран.",
  "install.otherStep1": "Открой меню браузера: три точки или значок установки в адресной строке.",
  "install.otherStep2": "Выбери «Установить приложение» или «Добавить на главный экран».",
  "install.close": "Понятно",

  "share.appText": "Бесплатный тренажёр по алгебре для 9 класса: 12 тем, 276 задач и режим ОГЭ. Работает офлайн.",
  "share.copied": "Ссылка скопирована",
  "share.failed": "Не удалось поделиться. Скопируй ссылку из адресной строки.",
  "share.resultTitle": "Мой результат в тренажёре ОГЭ",
  "share.resultText": "Я решил {score} из {total} задач пробного варианта ОГЭ — это {percent}%. Попробуй и ты:",
  "share.cardEyebrow": "Пробный вариант ОГЭ",
  "share.cardCorrect": "верных ответов",

  "graph.aria": "Интерактивный график квадратичной функции",
  "graph.drag": "Тяни вершину по графику",
  "graph.warn": "При a = 0 график — прямая, а не парабола",

  "check.empty": "Сначала запиши ответ.",
  "check.syntax": "Не получилось прочитать запись. Проверь скобки и знаки.",
  "check.undefined": "Проверь область допустимых значений.",
  "check.internal": "Не удалось проверить ответ. Попробуй записать его иначе.",
  "check.default": "Пока неверно. Проверь вычисления и попробуй ещё раз.",
  "check.exprMismatch": "Выражения не совпадают. Проверь знаки, степень и свободный член.",
  "check.exprUndefined": "Не удалось проверить выражение на допустимых значениях.",
  "check.minus": "Похоже, потерян знак минус.",
  "check.close": "Ответ близко — проверь округление или арифметику.",
  "check.zero": "Проверь, не потерян ли ноль.",
  "check.pairSwap": "Проверь, какое число соответствует x, а какое y.",
  "check.pairWrong": "Пара чисел не подходит. Проверь оба уравнения.",
  "check.pairSyntax": "Запиши пару двумя числами: x = …, y = …",
  "check.intervalSyntax": "Запиши промежуток: (2; 3), [−2; 2], x < 1 или x > 4.",
  "check.intervalBounds": "Проверь границы, круглые и квадратные скобки и направление знака.",

  "tag.base": "база",
  "tag.oge": "ОГЭ",
  "tag.challenge": "со звёздочкой",

  "error.pageTitle": "Что-то пошло не так",
  "error.pageText": "Попробуй обновить страницу. Если ошибка повторяется — прогресс сохранён, он не потеряется.",
  "error.reload": "Обновить",
};

const EN = {
  "app.name": "Algebra 9",
  "app.tagline": "understanding trainer",
  "app.homeAria": "Algebra 9 — home",
  "app.description": "An interactive algebra trainer for grade 9: theory, worked examples and practice.",

  "title.catalog": "Algebra 9 — understanding trainer",
  "title.lesson": "{name} — Algebra 9",
  "title.course": "{name} — Algebra 9",
  "title.lessons": "All lessons — Algebra 9",
  "title.oge": "OGE trainer — Algebra 9",
  "title.errors": "Mistake log — Algebra 9",
  "title.profile": "Profile — Algebra 9",
  "title.done": "Topic summary — Algebra 9",

  "nav.sections": "Sections",
  "nav.topics": "Topics",
  "nav.lessons": "Lessons",
  "nav.oge": "OGE",
  "nav.errors": "Mistakes",
  "nav.profile": "Profile",
  "nav.skip": "Skip to content",
  "nav.lang": "Switch language",
  "nav.langShort": "RU",

  "common.xp": "XP",
  "common.min": "min",
  "common.of": "of",
  "common.backToCourse": "Back to topic",
  "common.allTopics": "All topics",
  "common.back": "Back",
  "common.next": "Next",
  "common.finish": "Finish",
  "common.check": "Check",
  "common.answer": "Answer",
  "common.start": "Start",
  "common.continue": "Continue",
  "common.repeat": "Review",
  "common.practice": "Practice",
  "common.errorsDiary": "Mistake log",
  "common.grade": "Grade 9",
  "common.eyebrow": "Algebra · Grade 9",

  "catalog.lead": "Topics are built as short lessons: explanation, a worked example and practice. Plus a separate OGE-style trainer.",
  "catalog.ogeTrainer": "OGE trainer",
  "catalog.level": "Level {n}",
  "catalog.passed": "Completed",
  "catalog.solved": "Tasks solved",
  "catalog.topicsTitle": "Course topics",
  "catalog.progressLine": "{done} of {total} modules completed",
  "catalog.statusDone": "completed",
  "catalog.statusContinue": "continue",
  "catalog.statusStart": "start",
  "catalog.solvedCount": "{n} / {total} solved",
  "catalog.examMode": "Exam mode",
  "catalog.ogeBannerTitle": "A timed set of 10 tasks",
  "catalog.ogeBannerText": "Tasks from every topic, 15 minutes, an explanation after each answer. Best result: {best}.",
  "catalog.bestNone": "none yet",
  "catalog.try": "Try it",
  "catalog.howTitle": "How it works",
  "catalog.howTheory": "Explanation",
  "catalog.howTheoryText": "Short theory with an interactive graph — no wall of text.",
  "catalog.howExample": "Step-by-step example",
  "catalog.howExampleText": "You can check every step: enter the intermediate result.",
  "catalog.howPractice": "Practice",
  "catalog.howPracticeText": "Answers are checked by meaning; mistakes are explained and saved to your log.",
  "catalog.note": "Study 10–15 minutes a day. Short sessions work better than one long one per week.",
  "catalog.installTitle": "Take it on your phone",
  "catalog.installText": "Works offline and opens from your home screen. No ads, sign-up or data collection.",
  "catalog.installBtn": "Install",
  "catalog.shareBtn": "Share",
  "footer.privacy": "Privacy policy",
  "footer.source": "Source code",

  "lessons.title": "All lessons",
  "lessons.lead": "The full list of topics and modules. Open any lesson right away — progress never locks anything.",
  "lessons.doneLine": "{done} of {total} done",
  "lessons.courseLine": "{done} of {total} done",
  "lessons.tip": "You can visit lessons in any order: come back to a topic whenever you like, even if earlier modules are not finished yet.",

  "map.lead": "{description} {n} {modules} — from “why do I need this” to OGE-style tasks.",
  "map.repeatTopic": "Review topic",
  "map.startTopic": "Start topic",
  "map.minutes": "~{n} minutes",
  "map.progress": "Topic progress",
  "map.modulesStat": "Modules",
  "map.solvedStat": "Tasks solved",
  "map.dueTitle": "Time to review",
  "map.dueText": "This topic is due for a quick review — it only takes a couple of minutes.",
  "map.modulesTitle": "Topic modules",
  "map.doneLine": "{done} of {total} completed",
  "map.statusDone": "completed",
  "map.statusNow": "now",
  "map.ogeTitle": "Test yourself in exam format",
  "map.ogeText": "This topic has {n} {tasks} marked OGE. Build a timed set from all topics.",
  "map.toTrainer": "Go to trainer",
  "map.tip": "Tip: don't rush to close the topic after a module. Return to one task a day later — that is how solutions stick.",

  "lesson.module": "Module {n} of {total}",
  "lesson.goal": "Lesson goal",
  "lesson.theory": "Theory",
  "lesson.interactive": "Interactive",
  "lesson.practice": "Practice",
  "lesson.tasksLine": "{n} {tasks} · from simple to hard",
  "lesson.remember": "Remember",
  "lesson.task": "Task {n}",
  "lesson.progressLabel": "Module tasks",
  "lesson.statusCorrect": "correct",
  "lesson.statusWrong": "try again",
  "lesson.statusRevealed": "reviewed",
  "lesson.statusIdle": "not solved",
  "lesson.hint": "Hint",
  "lesson.showSolution": "Show solution",
  "lesson.explain": "Explanation",
  "lesson.alreadySolved": "Already solved — you can reread the explanation.",
  "lesson.correctXp": "Correct! +{n} XP",
  "lesson.correct": "Correct!",
  "lesson.hintUsed": "Hints are allowed, but the independent-solve bonus was not awarded.",
  "lesson.moduleDoneToast": "Module complete! +25 XP",
  "lesson.placeholderNumber": "Enter a number",
  "lesson.placeholderInterval": "e.g. (…; …)",
  "lesson.placeholderPair": "e.g. x = …, y = …",
  "lesson.placeholderExpression": "e.g. (x+3)^2-1",
  "lesson.answerAria": "Your answer",
  "lesson.expressionTip": "Write powers with ^ and multiplication with * or next to each other: <span class=\"nowrap\">(x+1)^2</span>, <span class=\"nowrap\">2x</span>.",
  "lesson.intervalTip": "Write intervals with brackets: <span class=\"nowrap\">(…; …)</span> or <span class=\"nowrap\">[…; …]</span>. An inequality works too: <span class=\"nowrap\">x &lt; …</span> or <span class=\"nowrap\">x &gt; …</span>.",
  "lesson.pairTip": "Write both numbers: <span class=\"nowrap\">x = …, y = …</span> or <span class=\"nowrap\">(…; …)</span>.",
  "lesson.step": "Step {n}",
  "lesson.stepLabel": "Check the intermediate result",
  "lesson.stepPlaceholder": "Your answer",
  "lesson.stepAria": "Answer for step {n}",
  "lesson.stepDone": "Step verified",
  "lesson.stepNext": "Show step {n} of {total}",
  "lesson.stepFirst": "First verify the current step.",
  "lesson.stepLast": "Verify the last step to see the conclusion.",
  "lesson.example": "Worked example",
  "lesson.quickWrong": "Not quite. Try another option.",
  "lesson.reviewNote": "Module complete. A review task is already queued — come back tomorrow.",

  "done.titleAll": "Topic complete",
  "done.titleAlmost": "Almost there",
  "done.textAll": "{course} is done: theory, examples and practice. Now it is important to return to it a day later — that is how knowledge sticks.",
  "done.textAlmost": "Not every module is marked as complete yet. You can go back and finish the remaining tasks.",
  "done.modules": "modules",
  "done.xpTotal": "XP total",
  "done.toTopics": "All topics",
  "done.trainErrors": "Practice mistakes",
  "done.mistakesNote": "Your mistake log has {n} {entries} — worth reviewing while it is fresh.",

  "oge.eyebrow": "Exam mode",
  "oge.title": "Algebra OGE",
  "oge.lead": "A set of {n} tasks drawn from every topic. 15 minutes, one attempt per task and an explanation after each answer.",
  "oge.start": "Start the set",
  "oge.best": "best result",
  "oge.bank": "{n} {tasks} in the bank",
  "oge.how": "How the set works",
  "oge.rule1Title": "10 tasks",
  "oge.rule1Text": "A random sample from the bank of tasks marked OGE.",
  "oge.rule2Title": "15 minutes",
  "oge.rule2Text": "The timer runs for the whole set. When it ends, answers are submitted automatically.",
  "oge.rule3Title": "One attempt",
  "oge.rule3Text": "After answering you see the explanation. You cannot go back and fix it — just like a real exam.",
  "oge.rule4Title": "XP and grade",
  "oge.rule4Text": "+10 XP per correct task and a bonus for a result of 80% or more.",
  "oge.history": "Recent attempts",
  "oge.exit": "Exit the set",
  "oge.taskOf": "Task {n} of {total}",
  "oge.correctCount": "{n} correct",
  "oge.skip": "Skip",
  "oge.nextTask": "Next",
  "oge.correctFeedback": "Correct! +10 XP toward your score",
  "oge.wrong": "Incorrect.",
  "oge.rightAnswer": "Correct answer: {answer}",
  "oge.placeholderInterval": "e.g. (…; …), x < … or x > …",
  "oge.placeholderPair": "e.g. x = …, y = …",
  "oge.placeholderExpression": "e.g. (x+1)^2",
  "oge.placeholderNumber": "Enter your answer",
  "oge.timeUp": "Time's up",
  "oge.great": "Great result",
  "oge.finished": "Set complete",
  "oge.timeUpText": "Your answers were submitted automatically.",
  "oge.finishedText": "Each task had an explanation, so you can already learn from your mistakes.",
  "oge.of": "out of {total}",
  "oge.result": "score",
  "oge.grade": "grade",
  "oge.bestShort": "best",
  "oge.mistakesNote": "There {countWord} {n} {errors}. The mistake log will help you return to similar tasks.",
  "oge.noMistakes": "No mistakes at all — try another set; the tasks will be different.",
  "oge.again": "Another set",
  "oge.share": "Share result",

  "errors.eyebrow": "Mistake log",
  "errors.emptyTitle": "No mistakes yet",
  "errors.emptyLead": "Tasks with a wrong answer are saved here automatically. This is not a punishment — it is a map of what to improve.",
  "errors.cleanTitle": "All clear",
  "errors.cleanText": "Solve tasks in a lesson — if something goes wrong, the explanation will appear here.",
  "errors.titleTodo": "What to review",
  "errors.titleDone": "Everything reviewed",
  "errors.lead": "{n} {entries} in total{unresolvedPart}. Each one is a specific task with your answer and the correct one.",
  "errors.unresolvedPart": ", {n} of them {unresolved}",
  "errors.statusResolved": "reviewed",
  "errors.statusError": "mistake",
  "errors.topic": "Topic",
  "errors.yourAnswer": "Your answer",
  "errors.rightAnswer": "Correct",
  "errors.remove": "Remove from log",
  "errors.tipTodo": "Review one mistake at a time: read your answer, find where it diverged from the correct one, and solve a similar task.",
  "errors.tipDone": "Mistakes reviewed — a good moment to return to them in a couple of days and check that the solution stayed in memory.",

  "profile.eyebrow": "Profile",
  "profile.title": "Your progress",
  "profile.lead": "See what is already working and what needs attention. All data is stored only in this browser.",
  "profile.level": "Level {n}",
  "profile.toNext": "{n} XP to the next level",
  "profile.totalXp": "total XP",
  "profile.tasksSolved": "tasks solved",
  "profile.streak": "day streak",
  "profile.bestStreak": "best streak",
  "profile.topics": "Topics",
  "profile.notStarted": "not started",
  "profile.ogeLine": "OGE: best result — {best} · {n} {attempts}",
  "profile.review": "Review",
  "profile.intervalReturns": "spaced repetition",
  "profile.due": "due now",
  "profile.scheduled": "scheduled for {date}",
  "profile.data": "Data",
  "profile.localTitle": "Progress is stored locally",
  "profile.localText": "You can save a copy to a file or start over. Modules completed: {done} of {total}.",
  "profile.download": "Download a copy",
  "profile.reset": "Reset",
  "profile.copySaved": "Progress copy saved",
  "profile.resetConfirm": "Reset all progress? This cannot be undone.",
  "profile.resetDone": "Progress reset",

  "install.already": "The app is already installed",
  "install.accepted": "Done! Look for “Algebra 9” on your home screen.",
  "install.helpTitle": "How to install the app",
  "install.iosLead": "Open this page in Safari — that is how installation works on iPhone and iPad.",
  "install.iosStep1": "Tap the Share button at the bottom of the screen.",
  "install.iosStep2": "Choose “Add to Home Screen”.",
  "install.iosStep3": "Tap “Add” — the icon will appear on your home screen.",
  "install.otherLead": "Your browser menu has an install option or an add-to-home-screen option.",
  "install.otherStep1": "Open the browser menu: three dots or the install icon in the address bar.",
  "install.otherStep2": "Choose “Install app” or “Add to Home screen”.",
  "install.close": "Got it",

  "share.appText": "A free algebra trainer for grade 9: 12 topics, 276 tasks and an OGE exam mode. Works offline.",
  "share.copied": "Link copied",
  "share.failed": "Could not share. Copy the link from the address bar.",
  "share.resultTitle": "My OGE trainer result",
  "share.resultText": "I scored {score} out of {total} on an OGE practice test — that is {percent}%. Try it:",
  "share.cardEyebrow": "OGE practice test",
  "share.cardCorrect": "correct answers",

  "graph.aria": "Interactive quadratic function graph",
  "graph.drag": "Drag the vertex along the graph",
  "graph.warn": "When a = 0 the graph is a line, not a parabola",

  "check.empty": "Write an answer first.",
  "check.syntax": "Could not read that. Check the brackets and signs.",
  "check.undefined": "Check the domain of valid values.",
  "check.internal": "Could not check the answer. Try writing it differently.",
  "check.default": "Not correct yet. Check your work and try again.",
  "check.exprMismatch": "The expressions do not match. Check the signs, the power and the constant term.",
  "check.exprUndefined": "Could not verify the expression on valid values.",
  "check.minus": "It looks like a minus sign was lost.",
  "check.close": "The answer is close — check rounding or arithmetic.",
  "check.zero": "Check whether a zero was lost.",
  "check.pairSwap": "Check which number is x and which is y.",
  "check.pairWrong": "This pair does not fit. Check both equations.",
  "check.pairSyntax": "Write the pair as two numbers: x = …, y = …",
  "check.intervalSyntax": "Write the interval: (2; 3), [−2; 2], x < 1 or x > 4.",
  "check.intervalBounds": "Check the endpoints, round vs square brackets and the direction of the sign.",

  "tag.base": "core",
  "tag.oge": "OGE",
  "tag.challenge": "challenge",

  "error.pageTitle": "Something went wrong",
  "error.pageText": "Try reloading the page. If the error repeats, your progress is saved and will not be lost.",
  "error.reload": "Reload",
};

const DICT = { ru: RU, en: EN };

const PLURALS = {
  ru: {
    topic: ["тема", "темы", "тем"],
    module: ["модуль", "модуля", "модулей"],
    task: ["задача", "задачи", "задач"],
    exercise: ["задание", "задания", "заданий"],
    entry: ["запись", "записи", "записей"],
    attempt: ["попытка", "попытки", "попыток"],
    error: ["ошибка", "ошибки", "ошибок"],
    day: ["день", "дня", "дней"],
    streak: ["день подряд", "дня подряд", "дней подряд"],
    minute: ["минута", "минуты", "минут"],
    unresolved: ["не разобрана", "не разобраны", "не разобрано"],
  },
  en: {
    topic: ["topic", "topics", "topics"],
    module: ["module", "modules", "modules"],
    task: ["task", "tasks", "tasks"],
    exercise: ["task", "tasks", "tasks"],
    entry: ["entry", "entries", "entries"],
    attempt: ["attempt", "attempts", "attempts"],
    error: ["mistake", "mistakes", "mistakes"],
    day: ["day", "days", "days"],
    streak: ["day streak", "day streak", "day streak"],
    minute: ["minute", "minutes", "minutes"],
    unresolved: ["unresolved", "unresolved", "unresolved"],
  },
};

export function t(key, vars = {}) {
  const table = DICT[lang] || RU;
  let text = table[key] ?? RU[key] ?? key;
  for (const [name, value] of Object.entries(vars)) {
    text = text.replaceAll(`{${name}}`, String(value));
  }
  return text;
}

export function plural(n, key) {
  const forms = (PLURALS[lang] || PLURALS.ru)[key] || PLURALS.ru.task;
  if (lang === "en") return n === 1 ? forms[0] : forms[1];
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return forms[0];
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return forms[1];
  return forms[2];
}

export function tagLabel(tag) {
  if (!tag) return "";
  if (tag.includes("ОГЭ")) return t("tag.oge");
  if (tag.includes("звезд") || tag.includes("звёзд")) return t("tag.challenge");
  if (tag.includes("база")) return t("tag.base");
  return tag;
}

export function letters() {
  return lang === "ru" ? ["А", "Б", "В", "Г", "Д"] : ["A", "B", "C", "D", "E"];
}

export function formatDate(value, options = { day: "numeric", month: "short" }) {
  const locale = lang === "ru" ? "ru-RU" : "en-US";
  try {
    return new Date(value).toLocaleDateString(locale, options);
  } catch {
    return "";
  }
}

export function joinPair(values) {
  return values.join(lang === "ru" ? " и " : " and ");
}

/** Подставляет перевод в статическую разметку index.html. */
export function applyStaticText(root = document) {
  const map = {
    "[data-i18n]": (el) => el.textContent = t(el.dataset.i18n),
    "[data-i18n-aria]": (el) => el.setAttribute("aria-label", t(el.dataset.i18nAria)),
    "[data-i18n-title]": (el) => el.setAttribute("title", t(el.dataset.i18nTitle)),
  };
  for (const [selector, apply] of Object.entries(map)) {
    root.querySelectorAll(selector).forEach(apply);
  }
  document.title = t("title.catalog");
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute("content", t("app.description"));
}
