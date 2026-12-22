/*
  Файл настроек приложения «Совпадём?»
  Меняете этот файл → передеплоиваете сайт. Код (index.html) трогать не нужно.

  ВАЖНО про id:
  - Ссылки кодируют id подкатегорий, а не их порядок. Поэтому порядок, сортировку
    и названия можно менять свободно — старые ссылки не сломаются.
  - id нельзя менять у существующего пункта и нельзя переиспользовать id удалённого.
  - Новый пункт = новый id (больше всех существующих).

  Иконки: имена из Tabler Icons (https://tabler.io/icons), без префикса "ti-".
  Хэштеги: первый — редкость (mainstream | popular | niche | rare), дальше 0–2 тематических.
  aka: синонимы для поиска (на любых языках), через запятую.
*/
window.APP_CONFIG = {
  settings: {
    minSelections: 7,          // минимум выбранных интересов для «Поделиться» (плюс нужно пройти тест)
    maxPerCategoryPercent: 50, // максимум выбора в одной категории, % от числа её подкатегорий (округление вниз, минимум 1). 0 или 100 — без ограничения. Защищает от «выбрать всё и подсмотреть выбор напарника»
    sort: "alpha",             // "alpha" — по алфавиту (в каждом языке свой), "config" — как в этом файле
    // Языки интерфейса. ru/uk/en — в этом файле, остальные — в languages.js.
    // Язык выбирается автоматически по языку системы; если его нет в списке — fallbackLang.
    languages: ["ru", "uk", "en", "be", "kk", "uz", "ky", "tg", "tk", "az", "hy", "ka", "ro", "lt", "lv", "et", "fr", "es", "de", "pl", "sv", "nb", "da", "it", "hu", "bg"],
    fallbackLang: "ru",        // если язык браузера не поддерживается
    baseUrl: "",               // адрес сайта для ссылок. Пусто = адрес, с которого открыт сайт (обычно так и оставить)
    linkVersion: 1,            // версия формата ссылки
    maxSearchResults: 24,
    pulseShare: true,          // мигание кнопки «Поделиться», когда все категории пройдены
    showTags: true,
    showLangSwitch: true,
    shareOwnInvite: false,     // true — в окне результата у приглашённого показывать ещё и его ссылку-приглашение для третьего человека      // выпадающий список языков внизу (стартовый экран и экран после теста)            // показывать хэштеги на карточках
    showTestLink: false        // поле «Для теста: открой ссылку здесь» внизу главной (на сайте — false)
  },

  /*
    Реклама.
    enabled: false — рекламы нет совсем.
    enabled: true  — показываются включённые места. Что в месте:
      html  — код рекламной сети (например, блок AdSense <ins …>). Скрипты внутри выполнятся.
      url   — свой баннер-ссылка (например, на Telegram-бота) с текстом text и картинкой image.
      ничего — тестовый баннер (видно, где и какого размера будет реклама).
    scriptUrl — общий скрипт рекламной сети. Грузится только ПОСЛЕ того, как приложение
    прочитало интересы из ссылки и стёрло их из адресной строки.
  */
  ads: {
    enabled: false,                      // true — включить рекламные места
    scriptUrl: "",                       // напр. "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXX"
    scriptAttrs: { crossorigin: "anonymous" },
    slots: {
      home: {                            // блок на стартовой странице
        enabled: true,
        height: 120,
        html: "",
        url: "",                         // напр. "https://t.me/your_bot"
        text: { ru: "", uk: "", en: "" },
        image: ""                        // необязательная картинка (адрес или файл рядом с сайтом)
      },
      bottom: {                          // закреплённый баннер внизу экрана, как в приложениях
        enabled: true,
        height: 60,
        views: ["home", "test", "final"],// на каких экранах показывать
        html: "",
        url: "",
        text: { ru: "", uk: "", en: "" },
        image: ""
      }
    }
  },

  /*
    Блок «Поддержать проект» — на стартовом экране и на экране после теста.
    enabled: false — блока нет.
    Если не задано ни jar, ни ни одного address — показывается тестовая заглушка.
    crypto: любое количество кошельков. label — как подписать (обязательно с сетью!),
    address — адрес кошелька. Пустой address — строка не показывается.
  */
  support: {
    enabled: false,                    // true — показать блок (сначала впишите jar и/или адреса ниже)
    views: ["home", "final"],          // где показывать: "home" — старт, "final" — после теста
    jar: "",                           // ссылка на банку, напр. "https://send.monobank.ua/jar/XXXX"
    crypto: [
      { label: "USDT · TON", address: "" },
      { label: "USDT · TRON (TRC-20)", address: "" }
    ],
    qr: true,                          // кнопка «QR-код» у каждого адреса
    title: { ru: "Поддержать проект", uk: "Підтримати проєкт", en: "Support the project" },
    text: {
      ru: "Приложение бесплатное и без регистрации. Если оно вам понравилось — можно угостить автора кофе ☕",
      uk: "Застосунок безкоштовний і без реєстрації. Якщо він вам сподобався — можна пригостити автора кавою ☕",
      en: "The app is free and needs no sign-up. If you liked it, you can buy the author a coffee ☕"
    }
  },

  /*
    Обратная связь — блок внизу стартового экрана и экрана после теста.
    links: любое количество ссылок (бот, почта, канал…). icon — иконка Tabler (tabler.io/icons).
    Тексты для ru/uk/en здесь, для остальных языков — в languages.js (feedback).
  */
  feedback: {
    enabled: true,
    views: ["home", "final"],
    links: [
      { label: "@AnthropomorphiCat_bot", url: "https://t.me/AnthropomorphiCat_bot", icon: "brand-telegram" }
    ],
    title: { ru: "Обратная связь", uk: "Зворотний зв'язок", en: "Feedback" },
    text: {
      ru: "Нашли ошибку, не хватает интереса или есть идея? Напишите — всё читаю.",
      uk: "Знайшли помилку, бракує інтересу чи є ідея? Напишіть — усе читаю.",
      en: "Found a bug, missing an interest or have an idea? Write to me — I read everything."
    }
  },

  tags: [
    { id: "mainstream", kind: "rarity", name: { ru: "мейнстрим", uk: "мейнстрим", en: "mainstream" } },
    { id: "popular",    kind: "rarity", name: { ru: "популярное", uk: "популярне", en: "popular" } },
    { id: "niche",      kind: "rarity", name: { ru: "нишевое", uk: "нішеве", en: "niche" } },
    { id: "rare",       kind: "rarity", name: { ru: "редкое", uk: "рідкісне", en: "rare" } },
    { id: "active",     name: { ru: "активное", uk: "активне", en: "active" } },
    { id: "cozy",       name: { ru: "уютное", uk: "затишне", en: "cozy" } },
    { id: "party",      name: { ru: "тусовочное", uk: "тусовочне", en: "social" } },
    { id: "creative",   name: { ru: "творческое", uk: "творче", en: "creative" } },
    { id: "smart",      name: { ru: "умное", uk: "розумне", en: "brainy" } },
    { id: "geek",       name: { ru: "гиковское", uk: "гіківське", en: "geeky" } },
    { id: "mystic",     name: { ru: "мистическое", uk: "містичне", en: "mystic" } },
    { id: "online",     name: { ru: "онлайн", uk: "онлайн", en: "online" } },
    { id: "nature",     name: { ru: "природа", uk: "природа", en: "nature" } },
    { id: "nostalgia",  name: { ru: "ностальгия", uk: "ностальгія", en: "nostalgia" } }
  ],

  categories: [
    { id: 1, emoji: "🎵", name: { ru: "Музыка", uk: "Музика", en: "Music" }, items: [
      { id: 1,  icon: "microphone-2", name: { ru: "Поп", uk: "Поп", en: "Pop" }, tags: ["mainstream"] },
      { id: 2,  icon: "guitar-pick", name: { ru: "Рок", uk: "Рок", en: "Rock" }, tags: ["mainstream"] },
      { id: 3,  icon: "microphone", name: { ru: "Хип-хоп/рэп", uk: "Хіп-хоп/реп", en: "Hip-hop/rap" }, tags: ["mainstream", "party"], aka: "rap, реп, рэп" },
      { id: 4,  icon: "wave-sine", name: { ru: "Электронная/EDM", uk: "Електронна/EDM", en: "Electronic/EDM" }, tags: ["popular", "party"], aka: "техно, techno, house, хаус" },
      { id: 5,  icon: "vinyl", name: { ru: "Инди", uk: "Інді", en: "Indie" }, tags: ["popular"] },
      { id: 6,  icon: "music-bolt", name: { ru: "Альтернативная", uk: "Альтернативна", en: "Alternative" }, tags: ["popular"] },
      { id: 7,  icon: "music-heart", name: { ru: "R&B", uk: "R&B", en: "R&B" }, tags: ["popular"], aka: "рнб, ар-н-би, соул, soul" },
      { id: 8,  icon: "flame", name: { ru: "Метал", uk: "Метал", en: "Metal" }, tags: ["popular"], aka: "металл, heavy" },
      { id: 9,  icon: "clef", name: { ru: "Классическая", uk: "Класична", en: "Classical" }, tags: ["niche", "smart"], aka: "классика, симфония, орган" },
      { id: 10, icon: "feather", name: { ru: "Фолк/этно", uk: "Фолк/етно", en: "Folk/ethno" }, tags: ["niche", "nostalgia"], aka: "народная" },
      { id: 11, icon: "star", name: { ru: "K-pop/J-pop", uk: "K-pop/J-pop", en: "K-pop/J-pop" }, tags: ["niche"], aka: "кейпоп, кпоп, bts" },
      { id: 12, icon: "piano", name: { ru: "Джаз", uk: "Джаз", en: "Jazz" }, tags: ["niche", "cozy"], aka: "блюз, blues" },
      { id: 13, icon: "movie", name: { ru: "Саундтреки", uk: "Саундтреки", en: "Soundtracks" }, tags: ["niche"], aka: "ost, музыка из игр, музыка из фильмов" }
    ]},

    { id: 2, emoji: "🎮", name: { ru: "Игры", uk: "Ігри", en: "Games" }, items: [
      { id: 14, icon: "target", name: { ru: "Шутеры", uk: "Шутери", en: "Shooters" }, tags: ["mainstream"], aka: "cs, counter-strike, fps, стрелялки" },
      { id: 15, icon: "bolt", name: { ru: "Экшн", uk: "Екшн", en: "Action" }, tags: ["mainstream"] },
      { id: 16, icon: "swords", name: { ru: "MOBA", uk: "MOBA", en: "MOBA" }, tags: ["popular"], aka: "dota, дота, league of legends, лол" },
      { id: 17, icon: "world", name: { ru: "MMO RPG", uk: "MMO RPG", en: "MMO RPG" }, tags: ["popular", "geek"], aka: "ммо, рпг, wow, варкрафт" },
      { id: 18, icon: "chess-knight", name: { ru: "Стратегии", uk: "Стратегії", en: "Strategy" }, tags: ["popular", "smart"], aka: "rts, civilization, цивилизация" },
      { id: 19, icon: "box", name: { ru: "Песочницы", uk: "Пісочниці", en: "Sandbox" }, tags: ["popular", "creative"], aka: "minecraft, майнкрафт" },
      { id: 20, icon: "steering-wheel", name: { ru: "Гонки", uk: "Гонки", en: "Racing" }, tags: ["popular"] },
      { id: 21, icon: "ball-football", name: { ru: "Спортивные игры", uk: "Спортивні ігри", en: "Sports games" }, tags: ["popular"], aka: "fifa, фифа" },
      { id: 22, icon: "map-2", name: { ru: "Приключенческие", uk: "Пригодницькі", en: "Adventure" }, tags: ["popular"] },
      { id: 23, icon: "plane", name: { ru: "Симуляторы", uk: "Симулятори", en: "Simulators" }, tags: ["niche"], aka: "sims, симс" },
      { id: 24, icon: "puzzle", name: { ru: "Головоломки", uk: "Головоломки", en: "Puzzle games" }, tags: ["niche", "smart"] },
      { id: 25, icon: "device-gamepad-2", name: { ru: "Инди-игры", uk: "Інді-ігри", en: "Indie games" }, tags: ["niche"] },
      { id: 26, icon: "ghost", name: { ru: "Хорроры", uk: "Горори", en: "Horror games" }, tags: ["niche", "mystic"], aka: "ужасы" },
      { id: 27, icon: "book-2", name: { ru: "Визуальные новеллы", uk: "Візуальні новели", en: "Visual novels" }, tags: ["rare", "geek"], aka: "vn, новеллы" }
    ]},

    { id: 3, emoji: "🎬", name: { ru: "Фильмы", uk: "Фільми", en: "Movies" }, items: [
      { id: 28, icon: "mood-happy", name: { ru: "Комедия", uk: "Комедія", en: "Comedy" }, tags: ["mainstream"] },
      { id: 29, icon: "bomb", name: { ru: "Экшн/боевики", uk: "Екшн/бойовики", en: "Action movies" }, tags: ["mainstream"] },
      { id: 30, icon: "masks-theater", name: { ru: "Драма", uk: "Драма", en: "Drama" }, tags: ["popular"] },
      { id: 31, icon: "skull", name: { ru: "Ужасы", uk: "Жахи", en: "Horror" }, tags: ["popular", "mystic"], aka: "хоррор" },
      { id: 32, icon: "rocket", name: { ru: "Фантастика", uk: "Фантастика", en: "Sci-fi" }, tags: ["popular", "geek"] },
      { id: 33, icon: "compass", name: { ru: "Приключения", uk: "Пригоди", en: "Adventure films" }, tags: ["popular"] },
      { id: 34, icon: "mood-kid", name: { ru: "Мультфильмы", uk: "Мультфільми", en: "Animated films" }, tags: ["popular", "cozy"], aka: "мульты, анимация, pixar" },
      { id: 35, icon: "eye", name: { ru: "Триллер", uk: "Трилер", en: "Thriller" }, tags: ["popular"] },
      { id: 36, icon: "heart", name: { ru: "Романтика", uk: "Романтика", en: "Romance" }, tags: ["popular", "cozy"], aka: "мелодрама, ромком" },
      { id: 37, icon: "wand", name: { ru: "Фэнтези", uk: "Фентезі", en: "Fantasy" }, tags: ["niche", "geek"], aka: "фентези" },
      { id: 38, icon: "video", name: { ru: "Документальное", uk: "Документальне", en: "Documentary" }, tags: ["niche", "smart"], aka: "документалки" },
      { id: 39, icon: "movie", name: { ru: "Авторское кино", uk: "Авторське кіно", en: "Arthouse" }, tags: ["rare", "smart"], aka: "артхаус, арт-хаус" }
    ]},

    { id: 4, emoji: "📺", name: { ru: "Сериалы", uk: "Серіали", en: "TV series" }, items: [
      { id: 40, icon: "device-tv", name: { ru: "Сериалы вечерами", uk: "Серіали вечорами", en: "Series in the evening" }, tags: ["mainstream", "cozy"], aka: "netflix, нетфликс" },
      { id: 41, icon: "mood-smile", name: { ru: "Ситкомы", uk: "Ситкоми", en: "Sitcoms" }, tags: ["popular", "cozy"], aka: "друзья, friends, офис" },
      { id: 42, icon: "search", name: { ru: "Детективные", uk: "Детективні", en: "Crime series" }, tags: ["popular"] },
      { id: 43, icon: "sword", name: { ru: "Фэнтези-сериалы", uk: "Фентезі-серіали", en: "Fantasy series" }, tags: ["popular", "geek"], aka: "игра престолов" },
      { id: 44, icon: "device-tv-old", name: { ru: "Турецкие сериалы", uk: "Турецькі серіали", en: "Turkish series" }, tags: ["popular"] },
      { id: 45, icon: "flower", name: { ru: "Дорамы", uk: "Дорами", en: "K-dramas" }, tags: ["niche"], aka: "корейские сериалы, dorama" },
      { id: 46, icon: "fingerprint", name: { ru: "Тру-крайм", uk: "Тру-крайм", en: "True crime" }, tags: ["niche", "mystic"] },
      { id: 47, icon: "camera", name: { ru: "Реалити-шоу", uk: "Реаліті-шоу", en: "Reality shows" }, tags: ["niche", "party"] },
      { id: 48, icon: "repeat", name: { ru: "Пересматриваю любимое", uk: "Передивляюся улюблене", en: "Rewatching favourites" }, tags: ["niche", "cozy", "nostalgia"] }
    ]},

    { id: 5, emoji: "📚", name: { ru: "Книги", uk: "Книги", en: "Books" }, items: [
      { id: 49, icon: "hearts", name: { ru: "Любовные романы", uk: "Любовні романи", en: "Romance novels" }, tags: ["popular", "cozy"], aka: "романтика" },
      { id: 50, icon: "planet", name: { ru: "Научная фантастика", uk: "Наукова фантастика", en: "Science fiction" }, tags: ["popular", "geek"], aka: "фантастика, sci-fi" },
      { id: 51, icon: "building-castle", name: { ru: "Фэнтези-книги", uk: "Фентезі-книги", en: "Fantasy books" }, tags: ["popular", "geek"], aka: "фэнтези, фентезі, толкин" },
      { id: 52, icon: "zoom-question", name: { ru: "Детективы", uk: "Детективи", en: "Detective fiction" }, tags: ["popular"] },
      { id: 53, icon: "spider", name: { ru: "Хоррор/триллер", uk: "Горор/трилер", en: "Horror/thriller books" }, tags: ["popular", "mystic"], aka: "кинг, stephen king" },
      { id: 54, icon: "book", name: { ru: "Современная проза", uk: "Сучасна проза", en: "Contemporary fiction" }, tags: ["popular"] },
      { id: 55, icon: "hourglass", name: { ru: "Исторические романы", uk: "Історичні романи", en: "Historical fiction" }, tags: ["niche", "smart"] },
      { id: 56, icon: "map", name: { ru: "Приключенческие книги", uk: "Пригодницькі книги", en: "Adventure books" }, tags: ["niche"] },
      { id: 57, icon: "mood-crazy-happy", name: { ru: "Юмористические", uk: "Гумористичні", en: "Humorous books" }, tags: ["niche"], aka: "юмор" },
      { id: 58, icon: "mood-sad", name: { ru: "Драматические", uk: "Драматичні", en: "Dramatic fiction" }, tags: ["niche"] },
      { id: 59, icon: "bulb", name: { ru: "Научпоп", uk: "Науково-популярні", en: "Popular science" }, tags: ["niche", "smart"], aka: "нон-фикшн, non-fiction, нонфикшн" },
      { id: 60, icon: "notebook", name: { ru: "Манга/манхва", uk: "Манґа/манхва", en: "Manga/manhwa" }, tags: ["niche", "geek"], aka: "манга, манхва, комиксы" },
      { id: 61, icon: "user-circle", name: { ru: "Биографии", uk: "Біографії", en: "Biographies" }, tags: ["rare", "smart"], aka: "мемуары" }
    ]},

    { id: 6, emoji: "🔬", name: { ru: "Наука", uk: "Наука", en: "Science" }, items: [
      { id: 62, icon: "brain", name: { ru: "Психология", uk: "Психологія", en: "Psychology" }, tags: ["popular", "smart"] },
      { id: 63, icon: "building-monument", name: { ru: "История", uk: "Історія", en: "History" }, tags: ["popular", "smart"] },
      { id: 64, icon: "math", name: { ru: "Математика", uk: "Математика", en: "Mathematics" }, tags: ["niche", "smart"] },
      { id: 65, icon: "atom", name: { ru: "Физика", uk: "Фізика", en: "Physics" }, tags: ["niche", "smart"], aka: "космос, астрономия" },
      { id: 66, icon: "flask", name: { ru: "Химия", uk: "Хімія", en: "Chemistry" }, tags: ["niche", "smart"] },
      { id: 67, icon: "dna", name: { ru: "Биология", uk: "Біологія", en: "Biology" }, tags: ["niche", "smart", "nature"], aka: "генетика" },
      { id: 68, icon: "stethoscope", name: { ru: "Медицина", uk: "Медицина", en: "Medicine" }, tags: ["niche", "smart"] },
      { id: 69, icon: "code", name: { ru: "Информатика", uk: "Інформатика", en: "Computer science" }, tags: ["niche", "smart", "geek"], aka: "программирование, it, айти, код" },
      { id: 70, icon: "chart-line", name: { ru: "Экономика", uk: "Економіка", en: "Economics" }, tags: ["niche", "smart"], aka: "финансы, инвестиции" },
      { id: 71, icon: "scale", name: { ru: "Политология", uk: "Політологія", en: "Political science" }, tags: ["niche", "smart"], aka: "политика" },
      { id: 72, icon: "users-group", name: { ru: "Социология", uk: "Соціологія", en: "Sociology" }, tags: ["niche", "smart"] },
      { id: 73, icon: "infinity", name: { ru: "Философия", uk: "Філософія", en: "Philosophy" }, tags: ["niche", "smart"] },
      { id: 74, icon: "language", name: { ru: "Лингвистика", uk: "Лінгвістика", en: "Linguistics" }, tags: ["rare", "smart"], aka: "языки, языкознание" },
      { id: 75, icon: "shovel", name: { ru: "Археология", uk: "Археологія", en: "Archaeology" }, tags: ["rare", "smart"], aka: "раскопки" }
    ]},

    { id: 7, emoji: "💬", name: { ru: "Онлайн", uk: "Онлайн", en: "Online" }, items: [
      { id: 76, icon: "mood-tongue-wink", name: { ru: "Мемы", uk: "Меми", en: "Memes" }, tags: ["popular", "online"] },
      { id: 77, icon: "headphones", name: { ru: "Подкасты", uk: "Подкасти", en: "Podcasts" }, tags: ["popular", "online"] },
      { id: 78, icon: "broadcast", name: { ru: "Смотрю стримы", uk: "Дивлюся стріми", en: "Watching streams" }, tags: ["popular", "online"], aka: "twitch, твич, youtube, ютуб" },
      { id: 79, icon: "messages", name: { ru: "Интернет-чаты", uk: "Інтернет-чати", en: "Online chats" }, tags: ["popular", "online"] },
      { id: 80, icon: "pencil", name: { ru: "Блогерство", uk: "Блогерство", en: "Blogging" }, tags: ["niche", "online", "creative"], aka: "блог, тикток, tiktok, инстаграм, instagram, telegram-канал" },
      { id: 81, icon: "antenna", name: { ru: "Стримлю сам", uk: "Стримлю сам", en: "Streaming myself" }, tags: ["niche", "online"] },
      { id: 82, icon: "message-2", name: { ru: "Форумы", uk: "Форуми", en: "Forums" }, tags: ["niche", "online", "nostalgia"], aka: "reddit, реддит" },
      { id: 83, icon: "brand-discord", name: { ru: "Discord-сообщества", uk: "Discord-спільноти", en: "Discord communities" }, tags: ["niche", "online", "geek"], aka: "дискорд" },
      { id: 84, icon: "sparkles", name: { ru: "Фандомы/фанфики", uk: "Фандоми/фанфіки", en: "Fandoms/fanfiction" }, tags: ["niche", "online", "creative"], aka: "фикбук, ao3" },
      { id: 85, icon: "brand-wikipedia", name: { ru: "Залипаю в Википедии", uk: "Залипаю у Вікіпедії", en: "Wikipedia rabbit holes" }, tags: ["rare", "online", "smart"] }
    ]},

    { id: 8, emoji: "🚶", name: { ru: "Вне дома", uk: "Поза домом", en: "Out and about" }, items: [
      { id: 86, icon: "walk", name: { ru: "Прогулки", uk: "Прогулянки", en: "Walks" }, tags: ["mainstream", "active"] },
      { id: 87, icon: "coffee", name: { ru: "Кафе/пабы", uk: "Кафе/паби", en: "Cafés/pubs" }, tags: ["mainstream", "party"], aka: "бары, рестораны, бар" },
      { id: 88, icon: "plane-departure", name: { ru: "Путешествия", uk: "Подорожі", en: "Travel" }, tags: ["mainstream", "active"], aka: "туризм" },
      { id: 89, icon: "speakerphone", name: { ru: "Концерты/фестивали", uk: "Концерти/фестивалі", en: "Concerts/festivals" }, tags: ["popular", "party"] },
      { id: 90, icon: "trees", name: { ru: "Время на природе", uk: "Час на природі", en: "Time in nature" }, tags: ["popular", "nature"], aka: "походы, горы, лес, кемпинг" },
      { id: 91, icon: "confetti", name: { ru: "Вечеринки/клубы", uk: "Вечірки/клуби", en: "Parties/clubs" }, tags: ["popular", "party"] },
      { id: 92, icon: "palette", name: { ru: "Выставки/музеи", uk: "Виставки/музеї", en: "Exhibitions/museums" }, tags: ["popular", "smart"], aka: "галерея, искусство" },
      { id: 93, icon: "photo", name: { ru: "Фотография", uk: "Фотографія", en: "Photography" }, tags: ["popular", "creative"], aka: "фото" },
      { id: 94, icon: "car", name: { ru: "Катание на авто", uk: "Катання на авто", en: "Car rides" }, tags: ["popular"], aka: "машины, автомобили" },
      { id: 95, icon: "ticket", name: { ru: "Театр/стендап", uk: "Театр/стендап", en: "Theatre/stand-up" }, tags: ["niche", "party"], aka: "спектакль, комедия" },
      { id: 96, icon: "key", name: { ru: "Квизы/квесты", uk: "Квізи/квести", en: "Quizzes/escape rooms" }, tags: ["niche", "smart", "party"], aka: "что где когда, квиз" },
      { id: 97, icon: "fish-hook", name: { ru: "Рыбалка/тихая охота", uk: "Риболовля/тихе полювання", en: "Fishing/foraging" }, tags: ["rare", "nature", "nostalgia"], aka: "грибы, гриби" }
    ]},

    { id: 9, emoji: "🏃", name: { ru: "Спорт", uk: "Спорт", en: "Sports" }, items: [
      { id: 98,  icon: "barbell", name: { ru: "Зал", uk: "Зал", en: "Gym" }, tags: ["mainstream", "active"], aka: "качалка, фитнес, тренажёрка" },
      { id: 99,  icon: "trophy", name: { ru: "Смотрю спорт", uk: "Дивлюся спорт", en: "Watching sports" }, tags: ["mainstream", "party"], aka: "футбол, болельщик" },
      { id: 100, icon: "run", name: { ru: "Бег", uk: "Біг", en: "Running" }, tags: ["popular", "active"], aka: "марафон" },
      { id: 101, icon: "yoga", name: { ru: "Йога", uk: "Йога", en: "Yoga" }, tags: ["popular", "active", "cozy"], aka: "растяжка, пилатес" },
      { id: 102, icon: "swimming", name: { ru: "Плавание", uk: "Плавання", en: "Swimming" }, tags: ["popular", "active"], aka: "бассейн" },
      { id: 103, icon: "bike", name: { ru: "Велосипед", uk: "Велосипед", en: "Cycling" }, tags: ["popular", "active", "nature"], aka: "вело" },
      { id: 104, icon: "ball-basketball", name: { ru: "Командные игры", uk: "Командні ігри", en: "Team sports" }, tags: ["popular", "active"], aka: "футбол, баскетбол, волейбол" },
      { id: 105, icon: "shoe", name: { ru: "Танцы", uk: "Танці", en: "Dancing" }, tags: ["popular", "active", "party"] },
      { id: 106, icon: "karate", name: { ru: "Единоборства", uk: "Єдиноборства", en: "Martial arts" }, tags: ["popular", "active"], aka: "бокс, карате, мма, борьба" },
      { id: 107, icon: "snowflake", name: { ru: "Зимние виды", uk: "Зимові види", en: "Winter sports" }, tags: ["niche", "active", "nature"], aka: "лыжи, сноуборд, коньки" },
      { id: 108, icon: "mountain", name: { ru: "Скалолазание", uk: "Скелелазіння", en: "Climbing" }, tags: ["niche", "active", "nature"], aka: "боулдеринг, альпинизм" },
      { id: 109, icon: "parachute", name: { ru: "Экстрим", uk: "Екстрим", en: "Extreme sports" }, tags: ["niche", "active"], aka: "парашют, мото, сёрфинг" }
    ]},

    { id: 10, emoji: "🎨", name: { ru: "Хобби", uk: "Хобі", en: "Hobbies" }, items: [
      { id: 110, icon: "brush", name: { ru: "Рисование", uk: "Малювання", en: "Drawing" }, tags: ["popular", "creative"], aka: "живопись, арт, рисунок, рисую, рисовать, скетчинг, скетчи, акварель, иллюстрация, малюю, малювати, drawing, painting, sketching" },
      { id: 111, icon: "chef-hat", name: { ru: "Кулинария", uk: "Кулінарія", en: "Cooking" }, tags: ["popular", "cozy", "creative"], aka: "готовка, выпечка, еда" },
      { id: 112, icon: "dice-5", name: { ru: "Настольные игры", uk: "Настільні ігри", en: "Board games" }, tags: ["popular", "party", "geek"], aka: "настолки" },
      { id: 113, icon: "dog", name: { ru: "Собаки", uk: "Собаки", en: "Dogs" }, tags: ["popular", "cozy"], aka: "пёс, собака" },
      { id: 114, icon: "cat", name: { ru: "Кошки", uk: "Коти", en: "Cats" }, tags: ["popular", "cozy"], aka: "кот, котики" },
      { id: 115, icon: "plant-2", name: { ru: "Растения", uk: "Рослини", en: "Plants" }, tags: ["popular", "cozy", "nature"], aka: "цветы, сад, огород, дача" },
      { id: 116, icon: "needle-thread", name: { ru: "Рукоделие", uk: "Рукоділля", en: "Crafts" }, tags: ["niche", "creative", "cozy"], aka: "вязание, вышивка, шитьё" },
      { id: 117, icon: "clef-staff", name: { ru: "Играю на инструменте", uk: "Граю на інструменті", en: "Playing an instrument" }, tags: ["niche", "creative"], aka: "гитара, пианино, барабаны" },
      { id: 118, icon: "feather", name: { ru: "Поэзия", uk: "Поезія", en: "Poetry" }, tags: ["niche", "creative"], aka: "стихи" },
      { id: 119, icon: "writing", name: { ru: "Писательство", uk: "Письменництво", en: "Writing" }, tags: ["niche", "creative"], aka: "пишу, рассказы" },
      { id: 120, icon: "stack-2", name: { ru: "Коллекционирование", uk: "Колекціонування", en: "Collecting" }, tags: ["niche", "nostalgia"], aka: "коллекция, марки, монеты" },
      { id: 121, icon: "needle", name: { ru: "Пирсинг/тату", uk: "Пірсинг/тату", en: "Piercing/tattoos" }, tags: ["niche"], aka: "татуировки" },
      { id: 122, icon: "tools", name: { ru: "DIY/мастерю", uk: "DIY/майструю", en: "DIY/making things" }, tags: ["niche", "creative"], aka: "своими руками, столярка, ремонт" }
    ]},

    { id: 11, emoji: "🧩", name: { ru: "Альтернативное", uk: "Альтернативне", en: "Alternative" }, items: [
      { id: 123, icon: "star", name: { ru: "Аниме", uk: "Аніме", en: "Anime" }, tags: ["popular", "geek"] },
      { id: 124, icon: "device-tv-old", name: { ru: "Американские мультфильмы", uk: "Американські мультфільми", en: "American cartoons" }, tags: ["popular", "nostalgia"], aka: "симпсоны, рик и морти" },
      { id: 125, icon: "crystal-ball", name: { ru: "Эзотерика", uk: "Езотерика", en: "Esoterics" }, tags: ["popular", "mystic"], aka: "таро, астрология, гороскоп" },
      { id: 126, icon: "mask", name: { ru: "Косплей", uk: "Косплей", en: "Cosplay" }, tags: ["niche", "creative", "geek"] },
      { id: 127, icon: "candle", name: { ru: "Альтернативные религии", uk: "Альтернативні релігії", en: "Alternative religions" }, tags: ["niche", "mystic"], aka: "язычество, викка" },
      { id: 128, icon: "puzzle-2", name: { ru: "Типологии (MBTI, соционика)", uk: "Типології (MBTI, соціоніка)", en: "Personality types (MBTI)" }, tags: ["niche", "online"], aka: "мбти, 16 типов" },
      { id: 129, icon: "ghost-2", name: { ru: "Мифология/фольклор", uk: "Міфологія/фольклор", en: "Mythology/folklore" }, tags: ["niche", "mystic", "nostalgia"], aka: "мифы, легенды" },
      { id: 130, icon: "moon-stars", name: { ru: "Крипипасты/мистика", uk: "Кріпіпасти/містика", en: "Creepypasta/mysteries" }, tags: ["niche", "mystic", "online"], aka: "крипота, паранормальное" },
      { id: 131, icon: "dice", name: { ru: "D&D/ролевые игры", uk: "D&D/рольові ігри", en: "D&D/role-playing" }, tags: ["niche", "geek", "creative"], aka: "днд, dnd, ролевки, ttrpg" },
      { id: 132, icon: "flask-2", name: { ru: "Альтернативные науки", uk: "Альтернативні науки", en: "Alternative science" }, tags: ["rare", "mystic"] },
      { id: 133, icon: "building-factory", name: { ru: "Урбекс", uk: "Урбекс", en: "Urbex" }, tags: ["rare", "active"], aka: "заброшки, сталк" },
      { id: 134, icon: "shield", name: { ru: "Историческая реконструкция", uk: "Історична реконструкція", en: "Historical reenactment" }, tags: ["rare", "active", "nostalgia"], aka: "реконструкция, ролевики, ларп, larp" }
    ]},

    { id: 12, emoji: "🌗", name: { ru: "Образ жизни", uk: "Спосіб життя", en: "Lifestyle" }, items: [
      { id: 135, icon: "moon", name: { ru: "Сова", uk: "Сова", en: "Night owl" }, tags: ["popular"] },
      { id: 136, icon: "sunrise", name: { ru: "Жаворонок", uk: "Жайворонок", en: "Early bird" }, tags: ["popular"] },
      { id: 137, icon: "home", name: { ru: "Домосед", uk: "Домосід", en: "Homebody" }, tags: ["popular", "cozy"] },
      { id: 138, icon: "glass-full", name: { ru: "Тусовщик", uk: "Тусовщик", en: "Party person" }, tags: ["popular", "party"] },
      { id: 139, icon: "armchair", name: { ru: "Интроверт", uk: "Інтроверт", en: "Introvert" }, tags: ["popular", "cozy"] },
      { id: 140, icon: "users", name: { ru: "Экстраверт", uk: "Екстраверт", en: "Extrovert" }, tags: ["popular", "party"] },
      { id: 141, icon: "browser", name: { ru: "Сто вкладок в браузере", uk: "Сто вкладок у браузері", en: "100 browser tabs" }, tags: ["popular", "online"] },
      { id: 142, icon: "player-record", name: { ru: "Голосовые вместо текста", uk: "Голосові замість тексту", en: "Voice notes over texting" }, tags: ["popular", "online"], aka: "голосовухи, войсы" },
      { id: 143, icon: "glass-off", name: { ru: "Не пью", uk: "Не п'ю", en: "Don't drink" }, tags: ["niche"], aka: "трезвость, без алкоголя" },
      { id: 144, icon: "salad", name: { ru: "ЗОЖ", uk: "Здоровий спосіб життя", en: "Healthy lifestyle" }, tags: ["niche", "active"], aka: "правильное питание, пп, зсж" },
      { id: 145, icon: "leaf", name: { ru: "Психотерапия/осознанность", uk: "Психотерапія/усвідомленість", en: "Therapy/mindfulness" }, tags: ["niche", "cozy"], aka: "медитация, терапия" },
      { id: 146, icon: "heart-handshake", name: { ru: "Волонтёрство", uk: "Волонтерство", en: "Volunteering" }, tags: ["niche"], aka: "волонтерство, благотворительность, помощь" }
    ]}
  ],

  // Тексты интерфейса. {n}, {a}, {b}, {name}, {d}, {t} — подстановки.
  ui: {
    ru: {
      appName: "Совпадём?",
      seoTagline: "найди общие интересы с другом",
      aboutTitle: "О приложении «Совпадём?»",
      aboutText: "«Совпадём?» — бесплатное мини-приложение, чтобы найти общие интересы с другом, партнёром или новым знакомым. Отметь свои хобби и увлечения в 12 категориях — музыка, игры, кино, сериалы, книги, наука, спорт, выход в люди, образ жизни и другие — и отправь ссылку.\nВторой человек проходит тот же короткий тест и сразу видит, что у вас общего. Без регистрации, серверов и сбора данных: выбор хранится только в ссылке и в твоём браузере. Работает на 26 языках, на телефоне и компьютере.",
      start: "Начать выбор интересов",
      startInv: "Узнать общие интересы",
      cont: "Продолжить · {d} из {t}",
      again: "Пройти ещё раз",
      startHint: "Категории будут меняться сами: отмечай интересное и жми «Далее».",
      toHome: "На главную",
      finalTitle: "Готово!",
      finalText: "Ты пролистал все категории. Теперь поделись ссылкой — и узнаешь, что у вас общего.",
      finalInvited: "Ты пролистал все категории. Вот что у вас общего:",
      shareNow: "Поделиться интересами",
      resetBtn: "Стереть выбор",
      resetSure: "Точно стереть? Нажми ещё раз",
      justShare: "Ссылка на сайт",
      copy: "Скопировать",
      adLabel: "Реклама",
      adTest: "Тестовый баннер — здесь будет реклама",
      supJar: "Банка — для украинских карт",
      supQR: "QR-код",
      supWarn: "Отправляйте только в указанной сети — перевод в другой сети может потеряться.",
      supTest: "Тестовый блок: укажите банку или адреса кошельков в config.js → support",
      appCopied: "Ссылка на приложение скопирована",
      appLinkTitle: "Ссылка на приложение",
      appLinkText: "Без твоих интересов — просто позвать попробовать.",
      needAll: "Пролистай все категории — тогда можно поделиться интересами. Пройдено {d} из {t}.",
      needPick: "Выбери хотя бы {n}, чтобы поделиться.",
      limitReached: "В категории «{c}» можно выбрать не больше {n}.",
      tagNote: "Отметки отсюда сохранятся, но в прогресс не идут.",
      searchPh: "Найти интерес — можно с ошибкой",
      share: "Поделиться",
      needMore: "ещё {n}",
      progress: "{d} из {t}",
      introTitle: "Что тебе интересно?",
      introText: "Проходи категории по очереди или ищи сразу. Потом отправь ссылку — и узнаешь, что у вас общего. Всё хранится только в ссылке, без серверов.",
      invitedTitle: "Тебя позвали сравнить интересы",
      invitedText: "Выбери свои — и увидишь совпадения. Выбор того, кто позвал, не показывается.",
      restored: "Подставили твой прошлый выбор.",
      reset: "Начать заново",
      back: "Назад", skip: "Пропустить", next: "Далее", finish: "Готово",
      catOf: "Категория {d} из {t}",
      picked: "выбрано {n}",
      skipped: "пропущено",
      tagsTitle: "Хэштеги",
      tagsHint: "Нажми на хэштег, чтобы выбрать по нему из всех категорий.",
      close: "Закрыть",
      yourPicks: "Твой выбор",
      nonePicked: "Пока ничего не выбрано.",
      noResults: "Ничего не нашлось",
      inviteTitle: "Твоё приглашение",
      inviteText: "Отправь ссылку — человек выберет свои интересы и увидит, что у вас общего.",
      copyInvite: "Скопировать приглашение",
      copied: "Скопировано",
      copyFail: "Не удалось скопировать — выдели ссылку и скопируй вручную.",
      matchTitle: "Совпадений: {n}",
      matchSub: "У тебя {b}, у пригласившего {a}.",
      noMatches: "Совпадений нет — зато будет о чём поговорить.",
      resultBlock: "Отправь результат пригласившему",
      resultHint: "Он увидит только совпадения, не весь твой выбор.",
      nameLabel: "Твоё имя — необязательно",
      nameHint: "Только для удобства: так напарник поймёт, чей это результат.",
      copyResult: "Скопировать ссылку с результатом",
      ownInvite: "Сравниться с кем-то ещё",
      ownInviteHint: "Твоя ссылка-приглашение для следующего человека.",
      resTitle: "{name} и ты: совпадений {n}",
      resTitleAnon: "Совпадений: {n}",
      resSub: "Ты выбрал(а) {a}, {name} — {b}.",
      partner: "напарник",
      takeTest: "Выбрать свои интересы",
      broken: "Ссылка повреждена.",
      testLink: "Для теста: открой ссылку здесь",
      open: "Открыть",
      pickMore: "Выбери ещё {n}, чтобы поделиться."
    },
    uk: {
      appName: "Збігаємося?",
      seoTagline: "знайди спільні інтереси з другом",
      aboutTitle: "Про застосунок «Збігаємося?»",
      aboutText: "«Збігаємося?» — безкоштовний мінізастосунок, щоб знайти спільні інтереси з другом, партнером чи новим знайомим. Познач свої хобі та захоплення у 12 категоріях — музика, ігри, кіно, серіали, книжки, наука, спорт, вихід у люди, спосіб життя та інші — і надішли посилання.\nДруга людина проходить той самий короткий тест і одразу бачить, що у вас спільного. Без реєстрації, серверів і збору даних: вибір зберігається лише в посиланні та у твоєму браузері. Працює 26 мовами, на телефоні й комп’ютері.",
      start: "Почати вибір інтересів",
      startInv: "Дізнатися спільні інтереси",
      cont: "Продовжити · {d} з {t}",
      again: "Пройти ще раз",
      startHint: "Категорії змінюватимуться самі: відмічай цікаве й тисни «Далі».",
      toHome: "На головну",
      finalTitle: "Готово!",
      finalText: "Ти переглянув усі категорії. Тепер поділися посиланням — і дізнаєшся, що у вас спільного.",
      finalInvited: "Ти переглянув усі категорії. Ось що у вас спільного:",
      shareNow: "Поділитися інтересами",
      resetBtn: "Стерти вибір",
      resetSure: "Точно стерти? Натисни ще раз",
      justShare: "Посилання на сайт",
      copy: "Скопіювати",
      adLabel: "Реклама",
      adTest: "Тестовий банер — тут буде реклама",
      supJar: "Банка — для українських карток",
      supQR: "QR-код",
      supWarn: "Надсилайте лише в зазначеній мережі — переказ в іншій мережі може загубитися.",
      supTest: "Тестовий блок: вкажіть банку або адреси гаманців у config.js → support",
      appCopied: "Посилання на застосунок скопійовано",
      appLinkTitle: "Посилання на застосунок",
      appLinkText: "Без твоїх інтересів — просто запросити спробувати.",
      needAll: "Переглянь усі категорії — тоді можна поділитися інтересами. Пройдено {d} з {t}.",
      needPick: "Обери хоча б {n}, щоб поділитися.",
      limitReached: "У категорії «{c}» можна обрати не більше {n}.",
      tagNote: "Позначки звідси збережуться, але в прогрес не йдуть.",
      searchPh: "Знайти інтерес — можна з помилкою",
      share: "Поділитися",
      needMore: "ще {n}",
      progress: "{d} з {t}",
      introTitle: "Що тобі цікаво?",
      introText: "Проходь категорії по черзі або шукай одразу. Потім надішли посилання — і дізнаєшся, що у вас спільного. Усе зберігається лише в посиланні, без серверів.",
      invitedTitle: "Тебе запросили порівняти інтереси",
      invitedText: "Обери свої — і побачиш збіги. Вибір того, хто запросив, не показується.",
      restored: "Підставили твій минулий вибір.",
      reset: "Почати заново",
      back: "Назад", skip: "Пропустити", next: "Далі", finish: "Готово",
      catOf: "Категорія {d} з {t}",
      picked: "обрано {n}",
      skipped: "пропущено",
      tagsTitle: "Хештеги",
      tagsHint: "Натисни на хештег, щоб обрати за ним з усіх категорій.",
      close: "Закрити",
      yourPicks: "Твій вибір",
      nonePicked: "Поки нічого не обрано.",
      noResults: "Нічого не знайшлося",
      inviteTitle: "Твоє запрошення",
      inviteText: "Надішли посилання — людина обере свої інтереси й побачить, що у вас спільного.",
      copyInvite: "Скопіювати запрошення",
      copied: "Скопійовано",
      copyFail: "Не вдалося скопіювати — виділи посилання й скопіюй вручну.",
      matchTitle: "Збігів: {n}",
      matchSub: "У тебе {b}, у того, хто запросив, {a}.",
      noMatches: "Збігів немає — зате буде про що поговорити.",
      resultBlock: "Надішли результат тому, хто запросив",
      resultHint: "Він побачить лише збіги, а не весь твій вибір.",
      nameLabel: "Твоє ім'я — необов'язково",
      nameHint: "Лише для зручності: так напарник зрозуміє, чий це результат.",
      copyResult: "Скопіювати посилання з результатом",
      ownInvite: "Порівнятися з кимось ще",
      ownInviteHint: "Твоє посилання-запрошення для наступної людини.",
      resTitle: "{name} і ти: збігів {n}",
      resTitleAnon: "Збігів: {n}",
      resSub: "Ти обрав(ла) {a}, {name} — {b}.",
      partner: "напарник",
      takeTest: "Обрати свої інтереси",
      broken: "Посилання пошкоджене.",
      testLink: "Для тесту: відкрий посилання тут",
      open: "Відкрити",
      pickMore: "Обери ще {n}, щоб поділитися."
    },
    en: {
      appName: "Do we match?",
      seoTagline: "find shared interests with a friend",
      aboutTitle: "About “Do we match?”",
      aboutText: "Do we match? is a free mini-app for finding shared interests with a friend, partner or new acquaintance. Pick your hobbies and interests across 12 categories — music, games, movies, TV series, books, science, sports, going out, lifestyle and more — then send the link.\nThe other person takes the same quick test and instantly sees what you have in common. No sign-up, no servers, no data collection: your picks live only in the link and in your browser. Works in 26 languages on phones and computers.",
      start: "Start picking interests",
      startInv: "Find our common interests",
      cont: "Continue · {d} of {t}",
      again: "Go through again",
      startHint: "Categories switch by themselves: tick what you like and press Next.",
      toHome: "Home",
      finalTitle: "Done!",
      finalText: "You've gone through every category. Now share the link and find out what you have in common.",
      finalInvited: "You've gone through every category. Here's what you share:",
      shareNow: "Share my interests",
      resetBtn: "Erase my picks",
      resetSure: "Sure? Tap again",
      justShare: "Link to the site",
      copy: "Copy",
      adLabel: "Ad",
      adTest: "Test banner — your ad goes here",
      supJar: "Monobank jar — for Ukrainian cards",
      supQR: "QR code",
      supWarn: "Send only on the network shown — a transfer on another network may be lost.",
      supTest: "Test block: add a jar link or wallet addresses in config.js → support",
      appCopied: "App link copied",
      appLinkTitle: "Link to the app",
      appLinkText: "Without your interests — just to invite someone to try.",
      needAll: "Go through all categories to share your interests. Done {d} of {t}.",
      needPick: "Pick at least {n} to share.",
      limitReached: "You can pick up to {n} in “{c}”.",
      tagNote: "Ticks here are saved but don't count towards progress.",
      searchPh: "Find an interest — typos are fine",
      share: "Share",
      needMore: "{n} more",
      progress: "{d} of {t}",
      introTitle: "What are you into?",
      introText: "Go through the categories one by one or search right away. Then send the link and see what you have in common. Everything lives in the link — no servers.",
      invitedTitle: "You've been invited to compare interests",
      invitedText: "Pick yours and you'll see the matches. The inviter's picks stay hidden.",
      restored: "We filled in your previous picks.",
      reset: "Start over",
      back: "Back", skip: "Skip", next: "Next", finish: "Done",
      catOf: "Category {d} of {t}",
      picked: "{n} picked",
      skipped: "skipped",
      tagsTitle: "Hashtags",
      tagsHint: "Tap a hashtag to pick from it across all categories.",
      close: "Close",
      yourPicks: "Your picks",
      nonePicked: "Nothing picked yet.",
      noResults: "Nothing found",
      inviteTitle: "Your invite",
      inviteText: "Send the link — they'll pick their interests and see what you share.",
      copyInvite: "Copy invite",
      copied: "Copied",
      copyFail: "Couldn't copy — select the link and copy it by hand.",
      matchTitle: "Matches: {n}",
      matchSub: "You picked {b}, the inviter picked {a}.",
      noMatches: "No matches — plenty to talk about, then.",
      resultBlock: "Send the result back",
      resultHint: "They'll only see the matches, not all your picks.",
      nameLabel: "Your name — optional",
      nameHint: "Just for convenience, so your partner knows whose result it is.",
      copyResult: "Copy result link",
      ownInvite: "Compare with someone else",
      ownInviteHint: "Your own invite link for the next person.",
      resTitle: "{name} and you: {n} matches",
      resTitleAnon: "Matches: {n}",
      resSub: "You had {a}, {name} had {b}.",
      partner: "your partner",
      takeTest: "Pick your own interests",
      broken: "This link is damaged.",
      testLink: "For testing: open a link here",
      open: "Open",
      pickMore: "Pick {n} more to share."
    }
  }
};
