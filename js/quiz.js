const TELEGRAM = "https://t.me/Yulia_Sannikova_career_stories";
const BOOKING_URL =
  "https://t.me/Yulia_Sannikova_career_stories?text=" +
  encodeURIComponent("Здравствуйте! Хочу записаться на карьерную консультацию.");

const QUESTIONS = [
  {
    situation: "Вопрос 1 из 8",
    prompt: "«Расскажите о себе»",
    context:
      "Собеседование только началось. HR смотрит в резюме и ждёт вашего ответа.",
    answers: [
      {
        text: "Кратко: кто я по роли, 2–3 ключевых достижения с цифрами и чем могу быть полезны этой компании.",
        score: 2,
        feedback:
          "Структура «роль → факты → польза для них» укладывается в 1–2 минуты и сразу ведёт к сути.",
      },
      {
        text: "Рассказываю биографию с детства: учёба, все места работы по порядку, хобби.",
        score: 0,
        feedback:
          "Длинная автобиография утомляет. HR хочет понять вашу ценность для этой вакансии, а не всю жизнь.",
      },
      {
        text: "Перечисляю обязанности с последнего места: что входило в должностную инструкцию.",
        score: 1,
        feedback:
          "Обязанности важны, но без результатов и связи с вакансией ответ звучит шаблонно.",
      },
      {
        text: "«Ну, я ответственный, коммуникабельный, стрессоустойчивый…»",
        score: 0,
        feedback:
          "Общие прилагательные без примеров не отличают вас от других кандидатов.",
      },
    ],
  },
  {
    situation: "Вопрос 2 из 8",
    prompt: "«Почему вы уходите с текущего места?»",
    context: "Вы работаете, но ищете новую позицию.",
    answers: [
      {
        text: "Говорю о росте: хочу новые задачи, масштаб, технологии — и почему они есть у вас.",
        score: 2,
        feedback:
          "Фокус на развитии и совпадении с вакансией выглядит зрело и без негатива к прошлому работодателю.",
      },
      {
        text: "Честно ругаю бывшего начальника и коллег: токсичная атмосфера, никто не ценит.",
        score: 0,
        feedback:
          "Резкая критика прошлого места заставляет HR думать: через полгода вы так же расскажете о них.",
      },
      {
        text: "«Просто хочу сменить обстановку, устал» — без конкретики.",
        score: 1,
        feedback:
          "Понятная мотивация, но без связи с новой ролью звучит размыто.",
      },
      {
        text: "«Мне мало платят» — и называю сумму, которую хотел бы здесь.",
        score: 0,
        feedback:
          "Деньги — нормальная причина, но только про зарплату на старте интервью звучит односторонне.",
      },
    ],
  },
  {
    situation: "Вопрос 3 из 8",
    prompt: "«Назовите вашу слабую сторону»",
    context: "Классический вопрос на саморефлексию.",
    answers: [
      {
        text: "Называю реальную зону роста и что уже делаю, чтобы с ней справляться (с примером).",
        score: 2,
        feedback:
          "Честность + действия показывают зрелость. Главное — не «перфекционизм» как замаскированный комплимент.",
      },
      {
        text: "«У меня нет слабых сторон, я всегда стараюсь на 100%.»",
        score: 0,
        feedback: "Отрицание слабостей воспринимается как неискренность или отсутствие рефлексии.",
      },
      {
        text: "«Я слишком много работаю» / «слишком ответственный».",
        score: 0,
        feedback: "Затасканный «комплимент-слабость» HR слышит десятки раз в день.",
      },
      {
        text: "Говорю о серьёзном провале без выводов: «часто опаздываю», «плохо работаю в команде».",
        score: 1,
        feedback:
          "Честность хороша, но без истории улучшения такой ответ может закрыть вакансию.",
      },
    ],
  },
  {
    situation: "Вопрос 4 из 8",
    prompt: "«Почему мы должны выбрать вас?»",
    context: "Финальный этап с руководителем направления.",
    answers: [
      {
        text: "Связываю их задачи из вакансии с моим опытом: 2–3 факта и чем отличаюсь от типичного кандидата.",
        score: 2,
        feedback:
          "Ответ «под них» показывает, что вы готовились и понимаете, что им нужно.",
      },
      {
        text: "«Я очень хочу эту работу, буду стараться изо всех сил.»",
        score: 1,
        feedback: "Мотивация важна, но без доказательств компетенций это только эмоция.",
      },
      {
        text: "«Я лучше всех, у меня огромный опыт, я точно справлюсь.»",
        score: 0,
        feedback: "Хвастовство без фактов вызывает сомнение, а не доверие.",
      },
      {
        text: "«Не знаю, вы же сами должны решить.»",
        score: 0,
        feedback: "Уход от ответа — упущенный шанс продать свою ценность.",
      },
    ],
  },
  {
    situation: "Вопрос 5 из 8",
    prompt: "«Какая зарплата вас устроит?»",
    context: "HR спрашивает ожидания по доходу.",
    answers: [
      {
        text: "Называю вилку, основанную на исследовании рынка, и готов обсудить пакет целиком.",
        score: 2,
        feedback:
          "Вилка + гибкость по бонусам и условиям — профессиональный формат переговоров.",
      },
      {
        text: "«Какая у вас вилка по этой позиции?» — и слушаю, прежде чем называть цифру.",
        score: 2,
        feedback:
          "Вернуть вопрос работодателю — нормальная тактика, если вы готовы потом назвать свои ожидания.",
      },
      {
        text: "Называю одну цифру «с потолка», без подготовки.",
        score: 0,
        feedback:
          "Слишком низкая цифра — недоплата; слишком высокая без аргументов — отказ.",
      },
      {
        text: "«Мне главное работа, деньги не важны.»",
        score: 0,
        feedback:
          "Звучит неискренне и не помогает договориться о справедливых условиях.",
      },
    ],
  },
  {
    situation: "Вопрос 6 из 8",
    prompt: "«Расскажите о конфликте в команде»",
    context: "Проверяют soft skills и поведение под давлением.",
    answers: [
      {
        text: "STAR: ситуация, моя роль, как договорились, измеримый результат без «войны» с коллегой.",
        score: 2,
        feedback:
          "Структура STAR + фокус на решении, а не на вине — то, что ждут от сильного ответа.",
      },
      {
        text: "«Конфликтов не было, у нас все дружили.»",
        score: 0,
        feedback:
          "Идеальная картинка вызывает недоверие: конфликты бывают у всех, важно как вы их ведёте.",
      },
      {
        text: "Подробно описываю, как коллега был неправ и как я ему доказал.",
        score: 0,
        feedback: "Акцент на «победе» над человеком — красный флаг для командной роли.",
      },
      {
        text: "Рассказываю о споре, но без итога: «поспорили и разошлись».",
        score: 1,
        feedback: "Контекст есть, не хватает финала: чем закончилось и что вы вынесли.",
      },
    ],
  },
  {
    situation: "Вопрос 7 из 8",
    prompt: "«Почему у вас перерыв в резюме?»",
    context: "6 месяцев без работы в анкете.",
    answers: [
      {
        text: "Спокойно объясняю причину (учёба, семья, здоровье) и что делал для возвращения в профессию.",
        score: 2,
        feedback:
          "Честность + активность в паузе (курсы, проекты, нетворк) снимают лишние вопросы.",
      },
      {
        text: "Уходлю от темы: «это личное, не хочу обсуждать».",
        score: 1,
        feedback:
          "Границы уместны, но полный отказ без одной фразы контекста настораживает.",
      },
      {
        text: "Виню рынок, государство, всех подряд — без своих шагов.",
        score: 0,
        feedback: "Позиция жертвы без плана действий редко вдохновляет работодателя.",
      },
      {
        text: "Придумываю несуществующую работу.",
        score: 0,
        feedback: "Ложь в резюме легко проверяется и стоит репутации.",
      },
    ],
  },
  {
    situation: "Вопрос 8 из 8",
    prompt: "«Есть ли у вас вопросы к нам?»",
    context: "Собеседование подходит к концу.",
    answers: [
      {
        text: "2–3 вопроса про команду, цели роли, критерии успеха в первые 3 месяца.",
        score: 2,
        feedback:
          "Такие вопросы показывают серьёзность и помогают вам принять решение о оффере.",
      },
      {
        text: "«Нет, вы всё рассказали, спасибо.»",
        score: 0,
        feedback:
          "Отказ от вопросов — упущенный шанс показать интерес и собрать важную информацию.",
      },
      {
        text: "Сразу только про отпуск, ДМС и можно ли уйти раньше по пятницам.",
        score: 1,
        feedback:
          "Условия важны, но если это единственная тема — создаётся впечатление, что содержание роли не интересует.",
      },
      {
        text: "Спрашиваю, когда дадут ответ, и ухожу.",
        score: 1,
        feedback: "Логистика уместна, но лучше после содержательных вопросов о работе.",
      },
    ],
  },
];

const RESULTS = [
  {
    min: 0,
    max: 8,
    title: "Есть над чем поработать",
    text: "Пока ответы звучат так, как отвечают многие — и HR это слышит каждый день. Хорошая новость: формулировки можно отрепетировать, и это сильно повышает шансы на оффер.",
    tips: [
      "Подготовьте 60-секундный ответ «о себе» под конкретную вакансию.",
      "На каждый вопрос держите структуру: факт → ваш вклад → результат.",
      "Потренируйтесь вслух или с записью на диктофон.",
    ],
  },
  {
    min: 9,
    max: 13,
    title: "Хорошая база",
    text: "Вы в целом понимаете логику собеседования, но в паре ситуаций уходите в шаблон или лишние детали. Небольшая доводка сделает ответы увереннее.",
    tips: [
      "Добавьте цифры и примеры к каждому «сильному» ответу.",
      "Перепишите историю ухода и слабую сторону в позитивном, но честном ключе.",
      "Заготовьте 3 вопроса работодателю под каждую компанию.",
    ],
  },
  {
    min: 14,
    max: 16,
    title: "Уверенный кандидат",
    text: "Вы мыслите так, как отвечают сильные соискатели: структурно, по делу и с уважением к собеседнику. Осталось адаптировать формулировки под вашу сферу и конкретные компании.",
    tips: [
      "Углубите ответы под отрасль: IT, продажи, госсектор — акценты разные.",
      "Отрепетируйте сложные вопросы: провал, конфликт с руководством, gap.",
      "Проработайте переговоры по офферу — не только содержание интервью.",
    ],
  },
];

const app = document.getElementById("app");
let activeQuestions = [];
let currentQuestion = 0;
let score = 0;
let selectedIndex = null;
let answered = false;

function shuffleArray(items) {
  const arr = items.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function prepareQuizQuestions() {
  activeQuestions = QUESTIONS.map((q) => ({
    ...q,
    answers: shuffleArray(q.answers),
  }));
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function renderIntro() {
  app.innerHTML = `
    <section class="screen intro">
      <span class="intro__badge">Викторина</span>
      <h1 class="intro__title">Угадайте, что сказать на&nbsp;собеседовании</h1>
      <p class="intro__lead">
        8 типичных ситуаций с реальных интервью. Выберите лучший ответ — и узнайте,
        насколько вы готовы к вопросам HR.
      </p>
      <div class="intro__meta">
        <span>⏱ ~3 мин</span>
        <span>📋 8 вопросов</span>
      </div>
      <div class="intro__author">
        <div class="intro__avatar" aria-hidden="true">ЮС</div>
        <div>
          <p class="intro__author-name">Юлия Санникова</p>
          <p class="intro__author-role">Карьерный консультант</p>
        </div>
      </div>
      <button type="button" class="btn btn--primary" id="btn-start">Начать тест</button>
    </section>
  `;
  document.getElementById("btn-start").addEventListener("click", startQuiz);
}

function startQuiz() {
  prepareQuizQuestions();
  currentQuestion = 0;
  score = 0;
  renderQuestion();
}

function renderQuestion() {
  const q = activeQuestions[currentQuestion];
  const total = activeQuestions.length;
  const num = currentQuestion + 1;
  const pct = Math.round((num / total) * 100);

  selectedIndex = null;
  answered = false;

  app.innerHTML = `
    <section class="screen question">
      <div class="card">
        <div class="progress-wrap">
          <div class="progress-label">
            <span>Вопрос ${num} из ${total}</span>
            <span>${pct}%</span>
          </div>
          <div class="progress-bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
            <div class="progress-bar__fill" style="width: ${pct}%"></div>
          </div>
        </div>
        <p class="question__situation">${escapeHtml(q.situation)}</p>
        <h2 class="question__prompt">${escapeHtml(q.prompt)}</h2>
        <p class="question__context">${escapeHtml(q.context)}</p>
        <ul class="answers" id="answers-list">
          ${q.answers
            .map(
              (a, i) => `
            <li>
              <button type="button" class="answer" data-index="${i}">
                ${escapeHtml(a.text)}
              </button>
            </li>
          `
            )
            .join("")}
        </ul>
        <div id="feedback-slot"></div>
        <div class="actions">
          <button type="button" class="btn btn--primary" id="btn-next" disabled>
            ${num === total ? "Узнать результат" : "Далее"}
          </button>
        </div>
      </div>
    </section>
  `;

  const answersList = document.getElementById("answers-list");
  const btnNext = document.getElementById("btn-next");

  answersList.querySelectorAll(".answer").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (answered) return;
      selectAnswer(parseInt(btn.dataset.index, 10));
    });
  });

  btnNext.addEventListener("click", () => {
    if (currentQuestion < total - 1) {
      currentQuestion++;
      renderQuestion();
    } else {
      renderResult();
    }
  });
}

function selectAnswer(index) {
  const q = activeQuestions[currentQuestion];
  const answer = q.answers[index];
  const bestScore = Math.max(...q.answers.map((a) => a.score));

  selectedIndex = index;
  answered = true;
  score += answer.score;

  const buttons = document.querySelectorAll(".answer");
  buttons.forEach((btn, i) => {
    btn.disabled = true;
    const a = q.answers[i];
    btn.classList.toggle("is-selected", i === index);
    if (a.score === bestScore && bestScore > 0) {
      btn.classList.add("is-correct");
    } else if (i === index && a.score < bestScore) {
      btn.classList.add("is-wrong");
    }
  });

  let feedbackClass = "feedback--weak";
  if (answer.score === bestScore && bestScore >= 2) feedbackClass = "feedback--good";
  else if (answer.score >= 1) feedbackClass = "feedback--ok";

  document.getElementById("feedback-slot").innerHTML = `
    <div class="feedback ${feedbackClass}">
      ${escapeHtml(answer.feedback)}
    </div>
  `;

  document.getElementById("btn-next").disabled = false;
}

function getResult() {
  return RESULTS.find((r) => score >= r.min && score <= r.max) || RESULTS[0];
}

function renderResult() {
  const maxScore = QUESTIONS.length * 2;
  const result = getResult();
  const shareText = `Я прошёл(а) тест «Что сказать на собеседовании» и набрал(а) ${score} из ${maxScore}. Результат: ${result.title}`;
  const shareUrl =
    "https://t.me/share/url?url=" +
    encodeURIComponent(window.location.href) +
    "&text=" +
    encodeURIComponent(shareText);

  app.innerHTML = `
    <section class="screen result">
      <div class="card">
        <div class="result__score-ring">
          <span class="result__score-num">${score}</span>
          <span class="result__score-max">из ${maxScore}</span>
        </div>
        <h2 class="result__title">${escapeHtml(result.title)}</h2>
        <p class="result__text">${escapeHtml(result.text)}</p>
        <ul class="result__tips">
          ${result.tips.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
        </ul>
        <button type="button" class="btn btn--ghost" id="btn-restart">Пройти ещё раз</button>
      </div>

      <div class="cta-box">
        <h3 class="cta-box__title">Разбор под вашу ситуацию</h3>
        <p class="cta-box__text">
          Тест показывает общие паттерны. На живой консультации мы разберём ваши ответы
          под вашу сферу, компанию и уровень — с обратной связью от карьерного консультанта,
          а не от нейросети.
        </p>
        <a class="btn btn--primary" href="${BOOKING_URL}" target="_blank" rel="noopener noreferrer">
          Записаться в Telegram
        </a>
        <a class="btn btn--secondary" href="${TELEGRAM}" target="_blank" rel="noopener noreferrer">
          Канал @Yulia_Sannikova_career_stories
        </a>
      </div>

      <div class="actions">
        <a class="btn btn--secondary" href="${shareUrl}" target="_blank" rel="noopener noreferrer">
          Поделиться в Telegram
        </a>
      </div>
    </section>
  `;

  document.getElementById("btn-restart").addEventListener("click", () => {
    renderIntro();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

renderIntro();
