/* ============================================================
   ANGELINA SAMOYLOVA — PORTFOLIO
   Single script. No build step.

   1. Decorative starfield & sparkles
   2. Parallax
   3. Reveal on scroll
   4. RU / EN dictionary (translations)
   5. Language switching
   6. Screenshot lightbox
   7. Section navigation (scroll spy)

   Lists (project "what I did", experience bullets) are arrays in
   translations and are rendered into <ul data-i18n-list="key">.
   ============================================================ */

(function () {
  "use strict";

  /* ---------- 1. DECORATIVE STARFIELD ---------- */

  const starLayer = document.querySelector(".starfield-front");
  const sparkleLayer = document.querySelector(".sparkle-layer");
  const sparkleSources = [
    { src: "images/green_sparkle.png", tone: "green" },
    { src: "images/purple_sparkle.png", tone: "purple" }
  ];

  if (starLayer) {
    let sparkleCount = 0;
    for (let i = 0; i < 34; i++) {
      const left = `${(i * 37 + 11) % 100}%`;
      const top = `${(i * 61 + 7) % 100}%`;
      const delay = `${(i % 7) * 0.4}s`;

      if (sparkleLayer && Math.random() < 0.4) {
        // Guarantee both colors appear, then pick randomly.
        const sparkle = sparkleCount < sparkleSources.length
          ? sparkleSources[sparkleCount]
          : sparkleSources[Math.floor(Math.random() * sparkleSources.length)];
        sparkleCount += 1;

        const image = document.createElement("img");
        image.className = `sparkle-star ${sparkle.tone}`;
        image.src = sparkle.src;
        image.alt = "";
        image.style.left = left;
        image.style.top = top;
        image.style.width = `${7 + Math.random() * 25}px`;
        image.style.animationDelay = delay;
        sparkleLayer.appendChild(image);
        continue;
      }

      const star = document.createElement("span");
      star.className = "twinkle-star";
      star.style.left = left;
      star.style.top = top;
      star.style.animationDelay = delay;
      starLayer.appendChild(star);
    }
  }

  /* ---------- 2. PARALLAX ---------- */

  const parallaxLayers = document.querySelectorAll(".parallax");
  let parallaxTicking = false;

  function updateParallax() {
    const scrollY = window.scrollY || 0;
    parallaxLayers.forEach((layer) => {
      const speed = Number(layer.dataset.speed || 0);
      layer.style.transform = `translate3d(0, ${scrollY * speed}px, 0)`;
    });
    parallaxTicking = false;
  }

  window.addEventListener("scroll", () => {
    if (!parallaxTicking) {
      window.requestAnimationFrame(updateParallax);
      parallaxTicking = true;
    }
  }, { passive: true });
  updateParallax();

  /* ---------- 3. REVEAL ON SCROLL ---------- */

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  /* ---------- 4. RU / EN DICTIONARY ---------- */

  const translations = {
    ru: {
      pageTitle: "Ангелина Самойлова — Разработчик",
      metaDescription: "Ангелина Самойлова — Python и ML разработчик",
      switchLanguage: "Переключить язык",

      name: "Ангелина<br>Самойлова",
      role: 'AI / ML-инженер,<br>Python Developer <span class="sparkle">✦</span>',
      contactsLabel: "Контакты",
      location: "Санкт-Петербург · удалённо",
      intro: "AI/ML-инженер с <strong>3 годами</strong> опыта. Начинала с компьютерного зрения и embedded-систем: биометрия, распознавание объектов и маркировок в промышленной среде. Затем перешла к <strong>собственным продуктам с полным циклом реализации</strong>: разработка, интеграция LLM, дообучение моделей, тестирование, деплой и монетизация. Образование — ядерная физика (СПбПУ): сильная математическая база и опыт решения сложных инженерных задач.",
      hire: "Написать мне",
      scroll: "ЛИСТАЙТЕ ДАЛЬШЕ",
      scrollLabel: "Перейти к опыту",
      portalLabel: "Портрет в зелёном портале",

      projects: "Мои проекты",

      p1Title: "PodarokAI — умный поиск подарков",
      p1Sub: "Веб-сервис",
      p1Desc: "Подбирает по описанию человека индивидуальный подарок. LLM генерирует 6 персональных идей и сразу даёт ссылки на поиск в маркетплейсах; интерфейс RU/EN с региональными валютами.",
      p1About: "SPA на React 19 и TypeScript: анкета → запрос к LLM → строгий JSON с идеями. Главная инженерная задача — промпты под язык, регион, бюджет и интересы, а также парсинг и валидация ответа, таймаут и fallback-идеи при сбое API.",
      p1Done: [
        "Полный цикл: идея, интерфейс, запуск на домене podarokai.ru.",
        "Интегрировала LLM через Pollinations.ai, итеративно отлаживала промпты под язык/регион/бюджет/интересы, добавила извлечение и валидацию JSON, таймаут и fallback-идеи.",
        "Развернула SPA на Vite, настроила домен и SSL, SEO (meta, JSON-LD, sitemap), GA4 и адаптивную вёрстку.",
      ],

      p2Title: "Lunar Mystic — автоматическая интерпретация таро раскладов",
      p2Sub: "Веб-сервис + Telegram бот",
      p2Desc: "Расклады таро с трактовками от LLM — на сайте и в Telegram-боте. Три платёжные системы, автоматический пайплайн создания вертикальных видео для роста, админ-панель и ежедневные фоновые задачи.",
      p2About: "Платформа для предсказаний таро: пользователь выбирает расклад, а LLM даёт связную трактовку выпавших карт. Самый полный по инфраструктуре из моих продуктов — от монетизации и маркетинга до юридического соответствия.",
      p2Done: [
        "Сделала веб-сайт (FastAPI + React 19) и Telegram-бота (aiogram 3) с FSM-диалогами и i18n RU/EN; подключила LLM для генерации трактовок раскладов.",
        "Собрала базу данных (SQLAlchemy + SQLite для сайта, sqlite3 с WAL/upsert для бота) и составила цепочки LangChain (PromptTemplate, LCEL) с fallback между LLM-провайдерами.",
        "Подключила приём платежей: YooKassa и Robokassa (иностранные платежи) на сайте, YooKassa и Telegram Stars в боте; внутренняя валюта «кристаллы», история платежей, чеки через «Мой Налог».",
        "Собрала админ-панель со статистикой (пользователи, расклады, финансы, ошибки), просмотром логов и отзывов, ручным начислением баланса; в боте — админ-команды и статистика по раскладам и языкам.",
        "Настроила инфраструктуру: Sentry/GlitchTip, раздельные логи с ежедневной ротацией, JWT-авторизацию, верификацию email через Resend, CORS, ретраи через tenacity, ежедневные cron-задачи и деплой через systemd.",
        "Настроила сбор статистики через Google Analytics",
        "Собрала автоматический контент-пайплайн для TikTok с генерацией полноценного видео. Озвучка XTTS v2 (модель дообучена на собственном голосе). Рост продукта без ручного производства видео.",
      ],

      p3Title: "SpeakWise AI",
      p3Sub: "Fullstack веб-сервис",
      p3Desc: "Тренажёр разговорного английского с AI-собеседником: голосовые диалоги, обратная связь по произношению и грамматике, персональный словарь.",
      p3About: "Fullstack-веб-приложение для русскоязычных пользователей: диалоги с LLM, распознавание и синтез речи через Web Speech API, email-авторизация и токен-кредитная монетизация.",
      p3Done: [
        "Разработала fullstack-часть: React 19 + Vite на фронтенде, FastAPI + SQLAlchemy + SQLite на бэкенде, JWT-аутентификация по email.",
        "Подключила LLM Pollinations AI через OpenAI-совместимый API: JSON-mode, структурированные промпты, разбор грамматики/произношения и fallback-обработка ответов.",
        "Реализовала платежи YooKassa с webhook, транзакционные письма Resend, проверку одноразовых email и token-credit систему; мобильная версия — отдельно.",
      ],

      p4Title: "Telegram AI-переводчик",
      p4Sub: "Telegram-бот",
      p4Desc: "Telegram-бот переводит тексты с учётом контекста и тона через LLM. Есть резервный AI-провайдер, антиспам и статистика.",
      p4About: "Перевод выполняет LLM: учитывает контекст, идиомы и тон текста. Бот работает на aiogram 3 и asyncio, состояния FSM и лимиты хранит в Redis, пользователей и статистику — в SQLite. При сбое основного провайдера переключается на резервный.",
      p4Done: [
        "Написала бота на Python (asyncio, aiogram 3) и интегрировала LLM API с fallback между провайдерами.",
        "Реализовала FSM-диалоги, rate limiting с автобанами, retry-логику и хранение данных в Redis и SQLite.",
        "Настроила конфигурацию и логирование с ротацией; развернула бота на сервере и поддерживаю его работу.",
      ],

      p5Title: "Платформа для управления проектами и командами",
      p5Sub: "Full-stack веб-сервис",
      p5Desc: "SPA для менеджмента проектов и стартапов: Kanban-доска с drag & drop, тайм-трекинг, Markdown-документы, календарь, аналитика, геймификация, учёт финансов и AI-ассистент. Изначально создавался для собственного пользования.",
      p5About: "Веб-сервис для управления проектами, который я спроектировала и разработала, опираясь на реальный опыт: когда одновременно отвечаешь за разработку, маркетинг и операционные задачи, нужен инструмент, который держит всё это в порядке. Сайт объединяет задачи, время, документы и аналитику в одном интерфейсе.",
      p5Done: [
        "Спроектировала full-stack архитектуру: SPA на React 19 + TypeScript + Vite и REST API на Express 5 + SQLite (14 таблиц, 40+ эндпоинтов, миграции и seed-данные).",
        "Реализовала Kanban с drag & drop, тайм-трекинг, Markdown-документы, аналитику на Recharts, геймификацию, учёт финансов и интеграцию LLM для AI-чата, генерации отчётов и идей.",
      ],

      more: "Подробнее",
      detAbout: "О проекте",
      detDone: "Что сделано",
      detShots: "Скриншоты",
      lightboxLabel: "Просмотр скриншота",
      lightboxClose: "Закрыть",
      shotsWeb: "Веб-версия",
      shotsBot: "Telegram-бот",
      shotsMobile: "Мобильная версия",
      tryNow: "Попробовать",
      tryBot: "Telegram-бот",
      soon: "Скоро",
      paperTitle: "Научная работа",
      paperDesc: "Читать в электронной библиотеке СПбПУ",
      moreProjects: "Также: библиотеки автоматизации (в том числе автоотправка налоговых чеков в ФНС) и LLM-ассистент для мониторинга почты на Groq: Python, SQLite, планировщик задач.",

      experience: "Опыт работы",
      ownProducts: "Свои продукты",
      jobTitle: "AI Product Founder / Full-Stack разработчик",
      dateLine: "04.2025 — настоящее время",
      exp: [
        "Запустила несколько LLM-продуктов: сайт с AI-поиском подарков, сайт AI-таро + Telegram-бот, приложение для разговорной практики, AI-переводчик в Telegram. Разрабатываю сайт для управления стартапами.",
        "Дообучила TTS-модель XTTS v2 на собственном голосе: подготовила датасет (faster-whisper, сегментация по словным таймстампам) и использую модель для озвучки контента.",
        "Подключила платёжные системы (YooKassa, RoboKassa, Telegram Stars) для монетизации.",
        "Построила автоматизированный контент-пайплайн для TikTok для роста и маркетинга продуктов.",
        "Написала библиотеки автоматизации, включая библиотеку автоотправки налоговых чеков в ФНС.",
        "Отвечаю за разработку продукта, маркетинг и юридическое/регуляторное соответствие.",
        "Проектирую AI-агентов на LLM: модель сама вызывает инструменты и решает многошаговые задачи.",
      ],
      tasurtPill: "Tasurt",
      job2Title: "Инженер Computer Vision / Embedded",
      date2Line: "04.2023 — 04.2025",
      expB: [
        "Разработала систему входа по лицу (биометрическая верификация по эмбеддингам лица) для приложения персонала на объекте атомной электростанции.",
        "Построила пайплайн распознавания инструментов и OCR регистрационных номеров с автоматической записью в базу данных.",
        "Разработала систему распознавания цветовой маркировки (по аналогии с цветовым кодом резисторов).",
        "Реализовала распознавание жестов по видео.",
        "Создала сайт на Django для мониторинга состояния оборудования и системы: уровень сигнала Wi-Fi, статус периферии (NFC, RFID, моторы). Добавила возможность удаленного управления оборудованием.",
        "Писала и деплоила решения на одноплатных Linux-компьютерах с оптимизацией под ограниченные ресурсы.",
      ],

      skills: "Навыки",
      languages: "Языки программирования",
      aiml: "AI / ML",
      backend: "Backend",
      infra: "Инфраструктура и embedded",
      sbc: "Одноплатные компьютеры (Raspberry pi, Orange pi), Arduino, esp32",
      payments: "Платежи",
      tools: "Инструменты",
      additional: "Дополнительно",
      addTag1: "отказоустойчивость",
      addTag2: "health-check мониторинг",
      addTag3: "оптимизация CV для слабых устройств",
      addTag4: "основы электроники",
      addTag5: "UX / product sense",
      addTag6: "разработка с ИИ-ассистентами (Claude Code)",
      addTag7: "маркетинг и контент-автоматизация",
      addTag8: "быстрый разбор кода на любом языке",
      mathTag: "математика и численные методы",
      parseTag: "парсинг и автоматизация",

      langSection: "Языки",
      langRuName: "Русский",
      langRuLevel: "Родной",
      langEnName: "Английский",
      langEnLevel: "B2 — Upper-Intermediate",

      education: "Образование",
      educationTitle: "Санкт-Петербургский политехнический университет (СПбПУ)",
      educationDetails: "Бакалавр · Ядерная физика · 2018–2022",
      educationNote: "В программе были: Fortran, MATLAB, C, C++, Python, ML, Linux. Исследование: расчёт и анализ спектральных пиков диагностики плазмы токамака.",

      about: "О себе",
      aboutP1: "Я заинтересовалась технической профессией еще в школе: собирала полноценные проекты на ардуино и esp, изучала разные языки программирования и увлекалась физикой. Поступила в университет на факультет теоретической физики, где получила сильную математическую базу и инженерное мышление. Во время учебы поняла, что мне близки программирование и нейросети, и что мне нравится решать сложные задачи и доводить их до результата.",
      aboutP2: "После университета я работала на АЭС, создавая разнообразное ПО для оборудования и системы контроля ремонта на объекте. После чего мне захотелось создать свой собственный стартап. Все задачи по программированию я решала самостоятельно и ответственно подходила к вопросу отказоустойчивости приложений, чтобы пользователи не сталкивались с ошибками.",
      aboutP3: "Мне нравится разбираться в сложных вещах и находить лучшее решение из возможных. Буду рада интересным проектам и сотрудничеству ✨",
      fact1: "года опыта",
      fact2: "продуктов в портфолио",

      backToPortal: "Назад к порталу ↑",
      sectionNavLabel: "Разделы страницы",
      navHome: "Главная",
      navProjects: "Проекты",
      navExperience: "Опыт",
      navSkills: "Навыки",
      navLanguages: "Языки",
      navEducation: "Образование",
      navAbout: "О себе",
      frontend: "Frontend",
      spaTag: "SPA и адаптивная вёрстка",
      i18nTag: "локализация RU/EN",
      devops: "Деплой и мониторинг",
      deployTag: "деплой, домены и SSL",
      logTag: "логирование с ротацией",
      rateTag: "rate limiting и антиспам",
      receiptTag: "чеки через «Мой Налог»",
      addTag9: "запуск продукта от идеи до продакшена",
      addTag10: "проектирование full-stack архитектуры",

      shotGifts1: "PodarokAI — форма подбора подарка",
      shotGifts2: "PodarokAI — результаты подбора подарков",
      shotTarotWeb1: "Lunar Mystic — расклад и интерпретация на сайте",
      shotTarotWeb2: "Lunar Mystic — пополнение кристаллов на сайте",
      shotTarotBot1: "Lunar Mystic — расклад в Telegram-боте",
      shotTarotBot2: "Lunar Mystic — выбор из двух путей в Telegram-боте",
      shotSpeak1: "SpeakWise AI — диалог с AI-собеседником и разбор ошибок",
      shotSpeak2: "SpeakWise AI — настройка нового диалога",
      shotTranslator: "AI-переводчик — диалог с ботом в Telegram",
      shotMgmt1: "Платформа для управления проектами — создание квеста",
      shotMgmt2: "Платформа для управления проектами — канбан-доска",
      portalAlt: "Ангелина Самойлова"
    },

    en: {
      pageTitle: "Angelina Samoilova — Developer",
      metaDescription: "Angelina Samoilova — Python and ML developer",
      switchLanguage: "Switch language",

      name: "Angelina<br>Samoilova",
      role: 'AI / ML Engineer,<br>Python Developer <span class="sparkle">✦</span>',
      contactsLabel: "Contacts",
      location: "Saint Petersburg · remote",
      intro: "AI/ML engineer with <strong>3 years</strong> of experience. Started with computer vision and embedded systems: biometrics, object and marking recognition in an industrial environment. Then moved on to <strong>my own products with a full delivery cycle</strong>: development, LLM integration, model fine-tuning, testing, deployment and monetization. Education — nuclear physics (SPbPU): a strong math foundation and experience solving complex engineering problems.",
      hire: "Contact me",
      scroll: "KEEP SCROLLING",
      scrollLabel: "Go to experience",
      portalLabel: "Portrait in a green portal",

      projects: "My projects",

      p1Title: "PodarokAI — smart gift search",
      p1Sub: "Web service",
      p1Desc: "Picks a personalized gift from a description of the person. The LLM generates 6 personal ideas and immediately provides marketplace search links; RU/EN interface with regional currencies.",
      p1About: "A React 19 + TypeScript SPA: questionnaire → LLM request → strict JSON with ideas. The main engineering challenge is prompts tuned to language, region, budget and interests, plus parsing and validating the response, a timeout and fallback ideas when the API fails.",
      p1Done: [
        "Full cycle: idea, interface, launch on the podarokai.ru domain.",
        "Integrated an LLM via Pollinations.ai, iteratively tuned prompts for language/region/budget/interests, added JSON extraction and validation, a timeout and fallback ideas.",
        "Deployed the SPA on Vite, set up the domain and SSL, SEO (meta, JSON-LD, sitemap), GA4 and responsive layout.",
      ],

      p2Title: "Lunar Mystic — automatic tarot spread interpretation",
      p2Sub: "Web service + Telegram bot",
      p2Desc: "Tarot spreads with LLM interpretations — on the website and in a Telegram bot. Three payment systems, an automatic vertical-video pipeline for growth, an admin panel and daily background jobs.",
      p2About: "A tarot prediction platform: the user picks a spread and the LLM gives a coherent interpretation of the cards drawn. The most infrastructure-complete of my products — from monetization and marketing to legal compliance.",
      p2Done: [
        "Built the website (FastAPI + React 19) and a Telegram bot (aiogram 3) with FSM dialogs and RU/EN i18n; connected an LLM to generate spread interpretations.",
        "Designed the database (SQLAlchemy + SQLite for the site, sqlite3 with WAL/upsert for the bot) and composed LangChain chains (PromptTemplate, LCEL) with fallback between LLM providers.",
        "Set up payments: YooKassa and Robokassa (foreign payments) on the site, YooKassa and Telegram Stars in the bot; an internal “crystals” currency, payment history, receipts via “Moy Nalog”.",
        "Built an admin panel with statistics (users, spreads, finances, errors), log and feedback viewing, manual balance top-ups; in the bot — admin commands and statistics by spreads and languages.",
        "Set up the infrastructure: Sentry/GlitchTip, separate logs with daily rotation, JWT authentication, email verification via Resend, CORS, retries via tenacity, daily cron jobs and deployment via systemd.",
        "Set up analytics collection via Google Analytics.",
        "Built an automatic TikTok content pipeline that generates full videos. XTTS v2 voice-over (the model is fine-tuned on my own voice). Product growth without manual video production.",
      ],

      p3Title: "SpeakWise AI",
      p3Sub: "Fullstack web service",
      p3Desc: "A conversational English trainer with an AI partner: voice dialogs, feedback on pronunciation and grammar, a personal vocabulary.",
      p3About: "A fullstack web app for Russian-speaking users: dialogs with an LLM, speech recognition and synthesis via the Web Speech API, email authentication and token-credit monetization.",
      p3Done: [
        "Developed the fullstack part: React 19 + Vite on the frontend, FastAPI + SQLAlchemy + SQLite on the backend, email-based JWT authentication.",
        "Connected the Pollinations AI LLM via an OpenAI-compatible API: JSON mode, structured prompts, grammar/pronunciation analysis and fallback response handling.",
        "Implemented YooKassa payments with webhooks, Resend transactional emails, disposable-email checks and a token-credit system; the mobile version is a separate build.",
      ],

      p4Title: "Telegram AI translator",
      p4Sub: "Telegram bot",
      p4Desc: "A Telegram bot that translates texts with context and tone awareness via an LLM. Includes a backup AI provider, anti-spam and statistics.",
      p4About: "Translation is done by an LLM that accounts for context, idioms and tone. The bot runs on aiogram 3 and asyncio, keeps FSM states and limits in Redis, and users and statistics in SQLite. If the primary provider fails, it switches to the backup.",
      p4Done: [
        "Wrote the bot in Python (asyncio, aiogram 3) and integrated an LLM API with fallback between providers.",
        "Implemented FSM dialogs, rate limiting with auto-bans, retry logic and data storage in Redis and SQLite.",
        "Set up configuration and logging with rotation; deployed the bot to a server and keep it running.",
      ],

      p5Title: "Project and team management platform",
      p5Sub: "Full-stack web service",
      p5Desc: "An SPA for managing projects and startups: a drag & drop Kanban board, time tracking, Markdown documents, a calendar, analytics, gamification, finance tracking and an AI assistant. Originally built for my own use.",
      p5About: "A project management web service that I designed and built from real experience: when you are responsible for development, marketing and operations at once, you need a tool that keeps it all in order. The site combines tasks, time, documents and analytics in one interface.",
      p5Done: [
        "Designed the full-stack architecture: a React 19 + TypeScript + Vite SPA and a REST API on Express 5 + SQLite (14 tables, 40+ endpoints, migrations and seed data).",
        "Implemented a drag & drop Kanban, time tracking, Markdown documents, Recharts analytics, gamification, finance tracking and LLM integration for AI chat, report and idea generation.",
      ],

      more: "Details",
      detAbout: "About the project",
      detDone: "What I did",
      detShots: "Screenshots",
      lightboxLabel: "Screenshot preview",
      lightboxClose: "Close",
      shotsWeb: "Web version",
      shotsBot: "Telegram bot",
      shotsMobile: "Mobile version",
      tryNow: "Try it",
      tryBot: "Telegram bot",
      soon: "Soon",
      paperTitle: "Research paper",
      paperDesc: "Read in the SPbPU electronic library",
      moreProjects: "Also: automation libraries (including auto-submission of tax receipts to the Russian Federal Tax Service) and an LLM assistant for email monitoring on Groq: Python, SQLite, task scheduler.",

      experience: "Work experience",
      ownProducts: "My own products",
      jobTitle: "AI Product Founder / Full-Stack Developer",
      dateLine: "04.2025 — present",
      exp: [
        "Launched several LLM products: a website with AI gift search, an AI tarot website + Telegram bot, a conversational practice app, an AI translator in Telegram. Currently building a startup-management website.",
        "Fine-tuned the XTTS v2 TTS model on my own voice: prepared the dataset (faster-whisper, segmentation by word timestamps) and use the model to voice content.",
        "Integrated payment systems (YooKassa, RoboKassa, Telegram Stars) for monetization.",
        "Built an automated TikTok content pipeline for product growth and marketing.",
        "Wrote automation libraries, including a library for auto-submitting tax receipts to the Federal Tax Service.",
        "Responsible for product development, marketing and legal/regulatory compliance.",
        "Design LLM-based AI agents: the model calls tools on its own and solves multi-step tasks.",
      ],
      tasurtPill: "Tasurt",
      job2Title: "Computer Vision / Embedded Engineer",
      date2Line: "04.2023 — 04.2025",
      expB: [
        "Developed a face login system (biometric verification via face embeddings) for the staff app at a nuclear power plant site.",
        "Built a pipeline for tool recognition and OCR of registration numbers with automatic database logging.",
        "Developed a color-marking recognition system (similar to the resistor color code).",
        "Implemented gesture recognition from video.",
        "Created a Django website for monitoring equipment and system status: Wi-Fi signal level, peripheral status (NFC, RFID, motors). Added remote equipment control.",
        "Wrote and deployed solutions on single-board Linux computers, optimized for limited resources.",
      ],

      skills: "Skills",
      languages: "Programming languages",
      aiml: "AI / ML",
      backend: "Backend",
      infra: "Infrastructure & embedded",
      sbc: "Single-board computers (Raspberry Pi, Orange Pi), Arduino, ESP32",
      payments: "Payments",
      tools: "Tools",
      additional: "Additional",
      addTag1: "fault tolerance",
      addTag2: "health-check monitoring",
      addTag3: "CV optimization for low-power devices",
      addTag4: "electronics basics",
      addTag5: "UX / product sense",
      addTag6: "AI-assisted development (Claude Code)",
      addTag7: "marketing & content automation",
      addTag8: "quick code reading in any language",
      mathTag: "math & numerical methods",
      parseTag: "parsing & automation",

      langSection: "Languages",
      langRuName: "Russian",
      langRuLevel: "Native",
      langEnName: "English",
      langEnLevel: "B2 — Upper-Intermediate",

      education: "Education",
      educationTitle: "Saint Petersburg Polytechnic University (SPbPU)",
      educationDetails: "Bachelor's · Nuclear Physics · 2018–2022",
      educationNote: "Coursework included: Fortran, MATLAB, C, C++, Python, ML, Linux. Research: calculation and analysis of spectral peaks in tokamak plasma diagnostics.",

      about: "About me",
      aboutP1: "I became interested in a technical profession back in school: I built full projects on Arduino and ESP, explored different programming languages and was passionate about physics. I enrolled in the theoretical physics department at university, where I gained a strong math foundation and engineering mindset. During my studies I realized that I enjoy programming and neural networks, and that I like solving complex problems and seeing them through to a result.",
      aboutP2: "After university I worked at a nuclear power plant, building various software for equipment and a repair-control system on site. After that I wanted to create my own startup. I handled all programming tasks myself and took fault tolerance seriously, so that users would not run into errors.",
      aboutP3: "I like figuring out complex things and finding the best possible solution. Right now I'm most interested in machine learning: I'm studying the mathematical foundations of algorithms and models and want to grow in this direction.",
      fact1: "years of experience",
      fact2: "products in portfolio",
      fact3: "Embedded & AI",
      fact4: "Remote / relocation",

      footerEnd: "END OF TRANSMISSION",
      backToPortal: "Back to portal ↑",
      sectionNavLabel: "Page sections",
      navHome: "Home",
      navProjects: "Projects",
      navExperience: "Experience",
      navSkills: "Skills",
      navLanguages: "Languages",
      navEducation: "Education",
      navAbout: "About",
      frontend: "Frontend",
      spaTag: "SPA & responsive layout",
      i18nTag: "RU/EN localization",
      devops: "Deploy & monitoring",
      deployTag: "deployment, domains & SSL",
      logTag: "logging with rotation",
      rateTag: "rate limiting & anti-spam",
      receiptTag: "receipts via “Moy Nalog”",
      addTag9: "taking a product from idea to production",
      addTag10: "full-stack architecture design",

      shotGifts1: "PodarokAI — gift search form",
      shotGifts2: "PodarokAI — gift search results",
      shotTarotWeb1: "Lunar Mystic — spread and interpretation on the website",
      shotTarotWeb2: "Lunar Mystic — crystal top-up on the website",
      shotTarotBot1: "Lunar Mystic — spread in the Telegram bot",
      shotTarotBot2: "Lunar Mystic — choosing between two paths in the Telegram bot",
      shotSpeak1: "SpeakWise AI — dialog with the AI partner and mistake review",
      shotSpeak2: "SpeakWise AI — setting up a new dialog",
      shotTranslator: "AI translator — chat with the Telegram bot",
      shotMgmt1: "Project management platform — creating a quest",
      shotMgmt2: "Project management platform — Kanban board",
      portalAlt: "Angelina Samoilova"
    }
  };

  /* ---------- 5. LANGUAGE SWITCHING ---------- */

  const languageToggle = document.getElementById("languageToggle");
  const metaDescription = document.querySelector('meta[name="description"]');

  // Pixelify Sans рисует строчную «ы» на всю высоту (как заглавную),
  // поэтому уменьшаем только этот символ до высоты строчных букв.
  function fixLowercaseY() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];

    while (walker.nextNode()) {
      const node = walker.currentNode;
      const parent = node.parentElement;
      if (!parent || !parent.closest(".pixel-font")) continue;
      if (parent.closest(".y-fix")) continue;
      if (node.nodeValue.includes("ы")) nodes.push(node);
    }

    nodes.forEach((node) => {
      const parts = node.nodeValue.split("ы");
      const fragment = document.createDocumentFragment();

      parts.forEach((part, index) => {
        if (part) fragment.appendChild(document.createTextNode(part));
        if (index < parts.length - 1) {
          const span = document.createElement("span");
          span.className = "y-fix";
          span.textContent = "ы";
          fragment.appendChild(span);
        }
      });

      node.parentNode.replaceChild(fragment, node);
    });
  }

  function applyTranslations(lang) {
    const dictionary = translations[lang] || translations.ru;
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      if (dictionary[key] !== undefined) element.textContent = dictionary[key];
    });

    document.querySelectorAll("[data-i18n-html]").forEach((element) => {
      const key = element.dataset.i18nHtml;
      if (dictionary[key] !== undefined) element.innerHTML = dictionary[key];
    });

    // Списки: <ul data-i18n-list="key"> заполняется из массива translations[lang][key].
    // Количество пунктов не важно — добавляйте/удаляйте строки только в translations.
    document.querySelectorAll("[data-i18n-list]").forEach((list) => {
      const items = dictionary[list.dataset.i18nList];
      if (!Array.isArray(items)) return;
      list.replaceChildren(...items.map((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        return li;
      }));
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((img) => {
      const text = dictionary[img.dataset.i18nAlt];
      if (typeof text === "string") img.alt = text;
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
      const key = element.dataset.i18nAriaLabel;
      if (dictionary[key] !== undefined) element.setAttribute("aria-label", dictionary[key]);
    });

    document.querySelectorAll("img[data-shot-ru]").forEach((image) => {
      const src = lang === "en" ? image.dataset.shotEn : image.dataset.shotRu;
      if (!src) return;
      image.src = src;
      const link = image.closest(".shot-link");
      if (link) link.href = src;
    });

    document.title = dictionary.pageTitle;
    if (metaDescription) metaDescription.setAttribute("content", dictionary.metaDescription);

    if (languageToggle) {
      languageToggle.classList.toggle("is-en", lang === "en");
      languageToggle.setAttribute("aria-pressed", String(lang === "en"));
    }

    fixLowercaseY();
  }

  function getSavedLanguage() {
    try {
      return localStorage.getItem("language") === "en" ? "en" : "ru";
    } catch (error) {
      return "ru";
    }
  }

  function setLanguage(lang) {
    const nextLanguage = lang === "en" ? "en" : "ru";
    applyTranslations(nextLanguage);
    try {
      localStorage.setItem("language", nextLanguage);
    } catch (error) {
      // Storage can be unavailable in private mode; the toggle still works.
    }
  }

  // Kept on window so the language can also be switched from the console.
  window.setLanguage = setLanguage;

  if (languageToggle) {
    languageToggle.addEventListener("click", () => {
      setLanguage(document.documentElement.lang === "en" ? "ru" : "en");
    });
  }

  setLanguage(getSavedLanguage());

  /* ---------- 6. SCREENSHOT LIGHTBOX ---------- */

  const screenshotLightbox = document.getElementById("screenshotLightbox");
  const screenshotLightboxImage = screenshotLightbox ? screenshotLightbox.querySelector(".screenshot-lightbox-image") : null;
  const screenshotLightboxCaption = screenshotLightbox ? screenshotLightbox.querySelector(".screenshot-lightbox-caption") : null;
  const screenshotLightboxClose = screenshotLightbox ? screenshotLightbox.querySelector(".screenshot-lightbox-close") : null;
  let screenshotLightboxTrigger = null;

  document.querySelectorAll(".shot-link").forEach((link) => {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", (event) => {
      const image = link.querySelector("img");
      if (!screenshotLightbox || !screenshotLightboxImage || !image) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();

      screenshotLightboxTrigger = link;
      screenshotLightboxImage.src = image.currentSrc || image.getAttribute("src");
      screenshotLightboxImage.alt = image.alt || "";
      if (screenshotLightboxCaption) screenshotLightboxCaption.textContent = image.alt || "";

      if (!screenshotLightbox.open) screenshotLightbox.showModal();
      document.body.classList.add("lightbox-open");
      if (screenshotLightboxClose) screenshotLightboxClose.focus();
    });
  });

  if (screenshotLightbox) {
    if (screenshotLightboxClose) {
      screenshotLightboxClose.addEventListener("click", () => screenshotLightbox.close());
    }

    screenshotLightbox.addEventListener("click", (event) => {
      if (event.target === screenshotLightbox) screenshotLightbox.close();
    });

    screenshotLightbox.addEventListener("close", () => {
      document.body.classList.remove("lightbox-open");
      if (screenshotLightboxImage) {
        screenshotLightboxImage.removeAttribute("src");
        screenshotLightboxImage.alt = "";
      }
      if (screenshotLightboxCaption) screenshotLightboxCaption.textContent = "";
      if (screenshotLightboxTrigger) {
        screenshotLightboxTrigger.focus();
        screenshotLightboxTrigger = null;
      }
    });
  }

  /* ---------- 7. SECTION NAVIGATION ---------- */

  const sectionNavItems = document.querySelectorAll(".section-nav-item");
  const sectionNavSections = [...sectionNavItems]
    .map((item) => document.querySelector(item.getAttribute("href")))
    .filter(Boolean);

  function setActiveSection(id) {
    sectionNavItems.forEach((item) => {
      const isActive = item.dataset.section === id;
      item.classList.toggle("is-active", isActive);
      if (isActive) {
        item.setAttribute("aria-current", "location");
      } else {
        item.removeAttribute("aria-current");
      }
    });
  }

  function updateActiveSection() {
    if (!sectionNavSections.length) return;

    const probe = window.innerHeight * 0.5;
    let activeId = sectionNavSections[0].id;

    sectionNavSections.forEach((section) => {
      if (section.getBoundingClientRect().top <= probe) activeId = section.id;
    });

    setActiveSection(activeId);
  }

  if (sectionNavItems.length) {
    let navTicking = false;
    const onNavScroll = () => {
      if (navTicking) return;
      navTicking = true;

      const run = () => {
        if (!navTicking) return;
        updateActiveSection();
        navTicking = false;
      };

      window.requestAnimationFrame(run);
      // Fallback for tabs where requestAnimationFrame is paused.
      window.setTimeout(run, 150);
    };

    window.addEventListener("scroll", onNavScroll, { passive: true });
    window.addEventListener("resize", onNavScroll);
    updateActiveSection();
  }
})();
