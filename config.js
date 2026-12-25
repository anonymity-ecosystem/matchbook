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

  ЯЗЫКИ:
  - Все тексты здесь (названия, хэштеги, кнопки, блоки) пишутся ТОЛЬКО на английском.
  - Переводы лежат в languages.js. Его создаёт и дополняет скрипт: tools/translate.bat.
    Добавили или изменили английский текст → запустите translate.bat → загрузите
    на сайт config.js и languages.js.
  - Неудачный перевод можно исправить прямо в languages.js — скрипт его не перезапишет,
    пока не поменяется английский оригинал (или пока не запустите translate_all.bat).
*/
window.APP_CONFIG = {
  settings: {
    minSelections: 7,          // минимум выбранных интересов для «Поделиться» (плюс нужно пройти тест)
    maxPerCategoryPercent: 50, // максимум выбора в одной категории, % от числа её подкатегорий (округление вниз, минимум 1). 0 или 100 — без ограничения. Защищает от «выбрать всё и подсмотреть выбор напарника»
    sort: "alpha",             // порядок подкатегорий и списков: "alpha" — по алфавиту (в каждом языке свой), "config" — как в этом файле
    shuffleCategories: true,   // true — категории в тесте идут в случайном порядке (новый порядок на каждое прохождение); false — как в sort
    nextScrollsFirst: true,    // true — «Далее» сначала прокручивает страницу вниз частями (стрелка ↓), у самого низа листает категорию (→); «Пропустить» докручивает до низа и листает
    nextScrollStep: 0.33,      // шаг прокрутки «Далее» — часть высоты экрана (0.33 — треть); последний шаг всегда до самого низа
    // Языки сайта. Все тексты в этом файле — на английском; переводы на эти языки лежат в languages.js
    // и создаются скриптом tools/translate.bat. Чтобы добавить язык — допишите его код сюда и запустите скрипт.
    // Язык выбирается автоматически по языку системы; если его нет в списке — fallbackLang.
    languages: ["ru", "uk", "en", "be", "kk", "uz", "ky", "tg", "tk", "az", "hy", "ka", "ro", "lt", "lv", "et", "fr", "es", "de", "pl", "sv", "nb", "da", "it", "hu", "bg"],
    fallbackLang: "ru",        // если язык браузера не поддерживается
    baseUrl: "",               // адрес сайта для ссылок. Пусто = адрес, с которого открыт сайт (обычно так и оставить)
    linkVersion: 1,            // версия формата ссылки
    maxSearchResults: 24,
    pulseShare: true,          // мигание кнопки «Поделиться», когда все категории пройдены
    showTags: true,
    showLangSwitch: true,
    shareOwnInvite: true,      // true — когда открыта чужая ссылка, в «Поделиться» есть и ссылка-результат для пригласившего, и своё приглашение для следующего человека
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
        text: "",
        image: ""                        // необязательная картинка (адрес или файл рядом с сайтом)
      },
      bottom: {                          // закреплённый баннер внизу экрана, как в приложениях
        enabled: true,
        height: 60,
        views: ["home", "test", "final"],// на каких экранах показывать
        html: "",
        url: "",
        text: "",
        image: ""
      }
    }
  },

  /*
    Поддержка — блок «Покормить разработчика» на стартовом экране и после теста:
    картинка → заголовок → текст → плашки с адресами (нажатие копирует адрес).

    wallets — адреса в ОДНУ строку через запятую, каждый в виде «ВАЛЮТА СЕТЬ: адрес».
      Первое слово — валюта, остальное — сеть (её можно не писать).
      Пример: "USDT TON: UQAbc…, USDT TRC20: TXyz…, BTC: bc1q…"
      Номер карты тоже можно: "Visa: 4441 1111 2222 3333" — на сайте он будет частично
      скрыт (4441 •••• •••• 3333), а копироваться будет целиком.
      Пустая строка — вместо плашек тестовая подсказка.
    image — картинка над заголовком (файл рядом с index.html); "" — без картинки.
    qr — кнопка «QR-код» у криптоадресов.
    title, text — на английском, переводы делает скрипт перевода. text "" — без текста.
  */
  support: {
    enabled: true,
    views: ["home", "final"],          // где показывать: "home" — старт, "final" — после теста
    wallets: "USDT/TRX TRON: THYFmkdTg1gv29WfKFHDkoXEwmVoA8vJws, ETH/USDT Ethereum/BNB/Base/Polygon: 0xf78619798ef9165a45b17a0b70e23bad304808c4, DOGE Dogecoin: DUPa1MijrH1b1tzFs7NNj1XJQRzRy4Hhn6, SOL/USDC Solana: 5sJQdRNp7oKFd1JEp8s4P4VfpAy4tYe19TUe9AJhCEnN, USDT/TON TON: UQAs4-HXWt5T-uevo15hNoRzcz48IMAXwvTNXUSxfcaceWLm, BTC Bitcoin: bc1qkmdy56ghrmpvaegjrpj2kee3ck2ym93q6catxr, LTC Litecoin: ltc1qfmr8ss3c0rsge9tmx7755nxynp8ktrvpn07pj6",
    image: "support.webp",
    qr: true,
    title: "Feed the developer",
    text: "The app is free and needs no sign-up. If it brought you a smile, the developer will be truly grateful for a couple of cookies 🍪🍪"
  },

  /*
    Строка внизу страницы: «© 2026 Anonymity Ecosystem. All rights reserved.»
    year — год начала; когда наступит следующий год, станет «2026–2027» само.
    holder — имя правообладателя; "" или enabled: false — строку не показывать.
  */
  copyright: {
    enabled: true,
    year: 2026,
    holder: "Anonymity Ecosystem"
  },

  /*
    Обратная связь — блок внизу стартового экрана и экрана после теста.
    links: любое количество ссылок (бот, почта, канал…). icon — иконка Tabler (tabler.io/icons).
    Заголовок и текст — на английском, переводы делает скрипт перевода.
  */
  feedback: {
    enabled: true,
    views: ["home", "final"],
    links: [
      { label: "@AnthropomorphiCat_bot", url: "https://t.me/AnthropomorphiCat_bot", icon: "brand-telegram" }
    ],
    title: "Feedback",
    text: "Found a bug, missing an interest or have an idea? Write to me — I read everything."
  },

  tags: [
    { id: "mainstream", kind: "rarity", name: "mainstream" },
    { id: "popular",    kind: "rarity", name: "popular" },
    { id: "niche",      kind: "rarity", name: "niche" },
    { id: "rare",       kind: "rarity", name: "rare" },
    { id: "active",     name: "active" },
    { id: "cozy",       name: "cozy" },
    { id: "party",      name: "social" },
    { id: "creative",   name: "creative" },
    { id: "smart",      name: "brainy" },
    { id: "geek",       name: "geeky" },
    { id: "mystic",     name: "mystic" },
    { id: "online",     name: "online" },
    { id: "nature",     name: "nature" },
    { id: "nostalgia",  name: "nostalgia" },
    { id: "food",       name: "foodie" },
    { id: "animals",    name: "animals" },
    { id: "travel",     name: "travel" },
    { id: "style",      name: "style" }
  ],

  categories: [
    { id: 1, emoji: "🎵", name: "Music", items: [
      { id: 1,  icon: "microphone-2", name: "Pop", tags: ["mainstream"] },
      { id: 2,  icon: "guitar-pick", name: "Rock", tags: ["mainstream"] },
      { id: 3,  icon: "microphone", name: "Hip-hop/rap", tags: ["mainstream", "party"], aka: "rap, реп, рэп" },
      { id: 4,  icon: "wave-sine", name: "Electronic/EDM", tags: ["popular", "party"], aka: "техно, techno, house, хаус" },
      { id: 5,  icon: "vinyl", name: "Indie", tags: ["popular"] },
      { id: 6,  icon: "music-bolt", name: "Alternative", tags: ["popular"] },
      { id: 7,  icon: "music-heart", name: "R&B", tags: ["popular"], aka: "рнб, ар-н-би, соул, soul" },
      { id: 8,  icon: "flame", name: "Metal", tags: ["popular"], aka: "металл, heavy" },
      { id: 9,  icon: "clef", name: "Classical", tags: ["niche", "smart"], aka: "классика, симфония, орган" },
      { id: 10, icon: "feather", name: "Folk/ethno", tags: ["niche", "nostalgia"], aka: "народная" },
      { id: 11, icon: "star", name: "K-pop/J-pop", tags: ["niche"], aka: "кейпоп, кпоп, bts" },
      { id: 12, icon: "piano", name: "Jazz", tags: ["niche", "cozy"], aka: "блюз, blues" },
      { id: 13, icon: "movie", name: "Soundtracks", tags: ["niche"], aka: "ost, музыка из игр, музыка из фильмов" },
      { id: 147, icon: "headphones", name: "Lo-fi/chill", tags: ["popular", "cozy"], aka: "лофай, лоу-фай, чилл, chill, lofi" },
      { id: 148, icon: "bolt", name: "Punk", tags: ["niche"], aka: "панк, панк-рок, punk rock" }
    ]},

    { id: 2, emoji: "🎮", name: "Games", items: [
      { id: 14, icon: "target", name: "Shooters", tags: ["mainstream"], aka: "cs, counter-strike, fps, стрелялки" },
      { id: 15, icon: "bolt", name: "Action", tags: ["mainstream"] },
      { id: 16, icon: "swords", name: "MOBA", tags: ["popular"], aka: "dota, дота, league of legends, лол" },
      { id: 17, icon: "world", name: "MMO RPG", tags: ["popular", "geek"], aka: "ммо, рпг, wow, варкрафт" },
      { id: 18, icon: "chess-knight", name: "Strategy", tags: ["popular", "smart"], aka: "rts, civilization, цивилизация" },
      { id: 19, icon: "box", name: "Sandbox", tags: ["popular", "creative"], aka: "minecraft, майнкрафт" },
      { id: 20, icon: "steering-wheel", name: "Racing", tags: ["popular"] },
      { id: 21, icon: "ball-football", name: "Sports games", tags: ["popular"], aka: "fifa, фифа" },
      { id: 22, icon: "map-2", name: "Adventure", tags: ["popular"] },
      { id: 23, icon: "plane", name: "Simulators", tags: ["niche"], aka: "sims, симс" },
      { id: 24, icon: "puzzle", name: "Puzzle games", tags: ["niche", "smart"] },
      { id: 25, icon: "device-gamepad-2", name: "Indie games", tags: ["niche"] },
      { id: 26, icon: "ghost", name: "Horror games", tags: ["niche", "mystic"], aka: "ужасы" },
      { id: 27, icon: "book-2", name: "Visual novels", tags: ["rare", "geek"], aka: "vn, новеллы" },
      { id: 149, icon: "plant-2", name: "Cozy games", tags: ["popular", "cozy"], aka: "уютные игры, stardew, animal crossing, фермы" },
      { id: 150, icon: "device-gamepad", name: "Retro games", tags: ["niche", "nostalgia"], aka: "ретро, денди, сега, 8-bit, пиксельные" },
      { id: 151, icon: "skull", name: "Roguelikes", tags: ["niche", "geek"], aka: "рогалики, roguelite, hades, рогалик" }
    ]},

    { id: 3, emoji: "🎬", name: "Movies", items: [
      { id: 28, icon: "mood-happy", name: "Comedy", tags: ["mainstream"] },
      { id: 29, icon: "bomb", name: "Action movies", tags: ["mainstream"] },
      { id: 30, icon: "masks-theater", name: "Drama", tags: ["popular"] },
      { id: 31, icon: "skull", name: "Horror", tags: ["popular", "mystic"], aka: "хоррор" },
      { id: 32, icon: "rocket", name: "Sci-fi", tags: ["popular", "geek"] },
      { id: 33, icon: "compass", name: "Adventure films", tags: ["popular"] },
      { id: 34, icon: "mood-kid", name: "Animated films", tags: ["popular", "cozy"], aka: "мульты, анимация, pixar" },
      { id: 35, icon: "eye", name: "Thriller", tags: ["popular"] },
      { id: 36, icon: "heart", name: "Romance", tags: ["popular", "cozy"], aka: "мелодрама, ромком" },
      { id: 37, icon: "wand", name: "Fantasy", tags: ["niche", "geek"], aka: "фентези" },
      { id: 38, icon: "video", name: "Documentary", tags: ["niche", "smart"], aka: "документалки" },
      { id: 39, icon: "movie", name: "Arthouse", tags: ["rare", "smart"], aka: "артхаус, арт-хаус" },
      { id: 152, icon: "sword", name: "War films", tags: ["popular"], aka: "военные фильмы, про войну, военное кино" },
      { id: 153, icon: "fingerprint", name: "Crime films", tags: ["popular"], aka: "криминал, гангстеры, бандиты, детективы" },
      { id: 154, icon: "mask", name: "Superhero films", tags: ["mainstream"], aka: "супергерои, marvel, марвел, dc, комиксы" }
    ]},

    { id: 4, emoji: "📺", name: "TV series", items: [
      { id: 40, icon: "device-tv", name: "Series in the evening", tags: ["mainstream", "cozy"], aka: "netflix, нетфликс" },
      { id: 41, icon: "mood-smile", name: "Sitcoms", tags: ["popular", "cozy"], aka: "друзья, friends, офис" },
      { id: 42, icon: "search", name: "Crime series", tags: ["popular"] },
      { id: 43, icon: "sword", name: "Fantasy series", tags: ["popular", "geek"], aka: "игра престолов" },
      { id: 44, icon: "device-tv-old", name: "Turkish series", tags: ["popular"] },
      { id: 45, icon: "flower", name: "K-dramas", tags: ["niche"], aka: "корейские сериалы, dorama" },
      { id: 46, icon: "fingerprint", name: "True crime", tags: ["niche", "mystic"] },
      { id: 47, icon: "camera", name: "Reality shows", tags: ["niche", "party"] },
      { id: 48, icon: "repeat", name: "Rewatching favourites", tags: ["niche", "cozy", "nostalgia"] },
      { id: 155, icon: "rocket", name: "Sci-fi series", tags: ["popular", "geek"], aka: "фантастика, научная фантастика, sci-fi" },
      { id: 156, icon: "mood-crazy-happy", name: "Adult animation", tags: ["popular"], aka: "рик и морти, симпсоны, гриффины, взрослые мультики, мультсериалы" },
      { id: 157, icon: "crown", name: "Historical dramas", tags: ["popular", "nostalgia"], aka: "исторические, костюмные, история" },
      { id: 158, icon: "stethoscope", name: "Medical dramas", tags: ["popular"], aka: "медицинские, доктор хаус, анатомия страсти" }
    ]},

    { id: 5, emoji: "📚", name: "Books", items: [
      { id: 49, icon: "hearts", name: "Romance novels", tags: ["popular", "cozy"], aka: "романтика" },
      { id: 50, icon: "planet", name: "Science fiction", tags: ["popular", "geek"], aka: "фантастика, sci-fi" },
      { id: 51, icon: "building-castle", name: "Fantasy books", tags: ["popular", "geek"], aka: "фэнтези, фентезі, толкин" },
      { id: 52, icon: "zoom-question", name: "Detective fiction", tags: ["popular"] },
      { id: 53, icon: "spider", name: "Horror/thriller books", tags: ["popular", "mystic"], aka: "кинг, stephen king" },
      { id: 54, icon: "book", name: "Contemporary fiction", tags: ["popular"] },
      { id: 55, icon: "hourglass", name: "Historical fiction", tags: ["niche", "smart"] },
      { id: 56, icon: "map", name: "Adventure books", tags: ["niche"] },
      { id: 57, icon: "mood-crazy-happy", name: "Humorous books", tags: ["niche"], aka: "юмор" },
      { id: 58, icon: "mood-sad", name: "Dramatic fiction", tags: ["niche"] },
      { id: 59, icon: "bulb", name: "Popular science", tags: ["niche", "smart"], aka: "нон-фикшн, non-fiction, нонфикшн" },
      { id: 60, icon: "notebook", name: "Manga/manhwa", tags: ["niche", "geek"], aka: "манга, манхва, комиксы" },
      { id: 61, icon: "user-circle", name: "Biographies", tags: ["rare", "smart"], aka: "мемуары" },
      { id: 159, icon: "books", name: "Classic literature", tags: ["popular", "smart"], aka: "классика, классическая литература, достоевский, толстой" }
    ]},

    { id: 6, emoji: "🔬", name: "Science", items: [
      { id: 62, icon: "brain", name: "Psychology", tags: ["popular", "smart"] },
      { id: 63, icon: "building-monument", name: "History", tags: ["popular", "smart"] },
      { id: 64, icon: "math", name: "Mathematics", tags: ["niche", "smart"] },
      { id: 65, icon: "atom", name: "Physics", tags: ["niche", "smart"], aka: "космос, астрономия" },
      { id: 66, icon: "flask", name: "Chemistry", tags: ["niche", "smart"] },
      { id: 67, icon: "dna", name: "Biology", tags: ["niche", "smart", "nature"], aka: "генетика" },
      { id: 68, icon: "stethoscope", name: "Medicine", tags: ["niche", "smart"] },
      { id: 69, icon: "code", name: "Computer science", tags: ["niche", "smart", "geek"], aka: "программирование, it, айти, код" },
      { id: 70, icon: "chart-line", name: "Economics", tags: ["niche", "smart"], aka: "финансы, инвестиции" },
      { id: 71, icon: "scale", name: "Political science", tags: ["niche", "smart"], aka: "политика" },
      { id: 72, icon: "users-group", name: "Sociology", tags: ["niche", "smart"] },
      { id: 73, icon: "infinity", name: "Philosophy", tags: ["niche", "smart"] },
      { id: 74, icon: "language", name: "Linguistics", tags: ["rare", "smart"], aka: "языки, языкознание" },
      { id: 75, icon: "shovel", name: "Archaeology", tags: ["rare", "smart"], aka: "раскопки" },
      { id: 160, icon: "planet", name: "Space/astronomy", tags: ["popular", "smart"], aka: "космос, астрономия, звёзды, планеты, nasa" },
      { id: 161, icon: "brain", name: "Neuroscience", tags: ["niche", "smart"], aka: "нейронаука, нейробиология, мозг" },
      { id: 162, icon: "leaf", name: "Ecology", tags: ["niche", "nature"], aka: "экология, климат, природа" },
      { id: 163, icon: "tool", name: "Engineering", tags: ["niche", "smart"], aka: "инженерия, техника, механика, электроника" }
    ]},

    { id: 7, emoji: "💬", name: "Online", items: [
      { id: 76, icon: "mood-tongue-wink", name: "Memes", tags: ["popular", "online"] },
      { id: 77, icon: "headphones", name: "Podcasts", tags: ["popular", "online"] },
      { id: 78, icon: "broadcast", name: "Watching streams", tags: ["popular", "online"], aka: "twitch, твич, youtube, ютуб" },
      { id: 79, icon: "messages", name: "Online chats", tags: ["popular", "online"] },
      { id: 80, icon: "pencil", name: "Blogging", tags: ["niche", "online", "creative"], aka: "блог, тикток, tiktok, инстаграм, instagram, telegram-канал" },
      { id: 81, icon: "antenna", name: "Streaming myself", tags: ["niche", "online"] },
      { id: 82, icon: "message-2", name: "Forums", tags: ["niche", "online", "nostalgia"], aka: "reddit, реддит" },
      { id: 83, icon: "brand-discord", name: "Discord communities", tags: ["niche", "online", "geek"], aka: "дискорд" },
      { id: 84, icon: "sparkles", name: "Fandoms/fanfiction", tags: ["niche", "online", "creative"], aka: "фикбук, ao3" },
      { id: 85, icon: "brand-wikipedia", name: "Wikipedia rabbit holes", tags: ["rare", "online", "smart"] },
      { id: 164, icon: "sparkles", name: "AI tools", tags: ["popular", "online", "geek"], aka: "нейросети, ии, ai, chatgpt, claude, midjourney" },
      { id: 165, icon: "currency-bitcoin", name: "Crypto", tags: ["niche", "online"], aka: "криптовалюта, крипта, биткоин, блокчейн" },
      { id: 166, icon: "code", name: "Coding as a hobby", tags: ["niche", "geek", "online"], aka: "программирование, код, кодинг, разработка, it" }
    ]},

    { id: 8, emoji: "🚶", name: "Out and about", items: [
      { id: 86, icon: "walk", name: "Walks", tags: ["mainstream", "active"] },
      { id: 87, icon: "coffee", name: "Cafés/pubs", tags: ["mainstream", "party", "food"], aka: "бары, кофейни, бар, паб" },
      { id: 88, icon: "plane-departure", name: "Travel", tags: ["mainstream", "active", "travel"], aka: "туризм" },
      { id: 89, icon: "speakerphone", name: "Concerts/festivals", tags: ["popular", "party"] },
      { id: 90, icon: "trees", name: "Time in nature", tags: ["popular", "nature"], aka: "горы, лес, природа, пикник" },
      { id: 91, icon: "confetti", name: "Parties/clubs", tags: ["popular", "party"] },
      { id: 92, icon: "palette", name: "Exhibitions/museums", tags: ["popular", "smart"], aka: "галерея, искусство" },
      { id: 93, icon: "photo", name: "Photography", tags: ["popular", "creative"], aka: "фото" },
      { id: 94, icon: "car", name: "Car rides", tags: ["popular", "travel"], aka: "покататься, автопрогулки, дорога, роадтрип" },
      { id: 95, icon: "ticket", name: "Theatre/stand-up", tags: ["niche", "party"], aka: "спектакль, комедия" },
      { id: 96, icon: "key", name: "Quizzes/escape rooms", tags: ["niche", "smart", "party"], aka: "что где когда, квиз" },
      { id: 97, icon: "fish-hook", name: "Fishing/foraging", tags: ["rare", "nature", "nostalgia"], aka: "грибы, гриби" },
      { id: 167, icon: "tent", name: "Hiking/camping", tags: ["popular", "active", "nature", "travel"], aka: "походы, поход, кемпинг, палатка, хайкинг, туризм" },
      { id: 168, icon: "shopping-bag", name: "Shopping", tags: ["mainstream"], aka: "шопинг, магазины, покупки, торговый центр" },
      { id: 169, icon: "tools-kitchen-2", name: "Restaurants/food tours", tags: ["popular", "food"], aka: "рестораны, гастротуры, гастрономия, фудис, еда" }
    ]},

    { id: 9, emoji: "🏃", name: "Sports", items: [
      { id: 98,  icon: "barbell", name: "Gym", tags: ["mainstream", "active"], aka: "качалка, фитнес, тренажёрка" },
      { id: 99,  icon: "trophy", name: "Watching sports", tags: ["mainstream", "party"], aka: "футбол, болельщик" },
      { id: 100, icon: "run", name: "Running", tags: ["popular", "active"], aka: "марафон" },
      { id: 101, icon: "yoga", name: "Yoga", tags: ["popular", "active", "cozy"], aka: "растяжка, пилатес" },
      { id: 102, icon: "swimming", name: "Swimming", tags: ["popular", "active"], aka: "бассейн" },
      { id: 103, icon: "bike", name: "Cycling", tags: ["popular", "active", "nature"], aka: "вело" },
      { id: 104, icon: "ball-basketball", name: "Team sports", tags: ["popular", "active"], aka: "футбол, баскетбол, волейбол" },
      { id: 105, icon: "shoe", name: "Dancing", tags: ["popular", "active", "party"] },
      { id: 106, icon: "karate", name: "Martial arts", tags: ["popular", "active"], aka: "бокс, карате, мма, борьба" },
      { id: 107, icon: "snowflake", name: "Winter sports", tags: ["niche", "active", "nature"], aka: "лыжи, сноуборд, коньки" },
      { id: 108, icon: "mountain", name: "Climbing", tags: ["niche", "active", "nature"], aka: "боулдеринг, альпинизм" },
      { id: 109, icon: "parachute", name: "Extreme sports", tags: ["niche", "active"], aka: "парашют, мото, сёрфинг" },
      { id: 170, icon: "ball-tennis", name: "Tennis/badminton", tags: ["popular", "active"], aka: "теннис, бадминтон, сквош, падел, настольный теннис" },
      { id: 171, icon: "skateboarding", name: "Skating/rollerblading", tags: ["niche", "active"], aka: "скейт, скейтборд, ролики, роликовые коньки, лонгборд" },
      { id: 172, icon: "stretching", name: "Stretching/pilates", tags: ["popular", "active"], aka: "растяжка, пилатес, стретчинг" },
      { id: 173, icon: "horse", name: "Horse riding", tags: ["rare", "active", "nature", "animals"], aka: "конный спорт, лошади, верховая езда" }
    ]},

    { id: 10, emoji: "🎨", name: "Hobbies", items: [
      { id: 110, icon: "brush", name: "Drawing", tags: ["popular", "creative"], aka: "живопись, арт, рисунок, рисую, рисовать, скетчинг, скетчи, акварель, иллюстрация, малюю, малювати, drawing, painting, sketching" },
      { id: 111, icon: "chef-hat", name: "Cooking", tags: ["popular", "cozy", "creative", "food"], aka: "готовка, выпечка, еда" },
      { id: 112, icon: "dice-5", name: "Board games", tags: ["popular", "party", "geek"], aka: "настолки" },
      { id: 113, icon: "dog", name: "Dogs", tags: ["popular", "cozy", "animals"], aka: "пёс, собака" },
      { id: 114, icon: "cat", name: "Cats", tags: ["popular", "cozy", "animals"], aka: "кот, котики" },
      { id: 115, icon: "plant-2", name: "Plants", tags: ["popular", "cozy", "nature"], aka: "цветы, сад, огород, дача" },
      { id: 116, icon: "needle-thread", name: "Crafts", tags: ["niche", "creative", "cozy"], aka: "вязание, вышивка, шитьё" },
      { id: 117, icon: "clef-staff", name: "Playing an instrument", tags: ["niche", "creative"], aka: "гитара, пианино, барабаны" },
      { id: 118, icon: "feather", name: "Poetry", tags: ["niche", "creative"], aka: "стихи" },
      { id: 119, icon: "writing", name: "Writing", tags: ["niche", "creative"], aka: "пишу, рассказы" },
      { id: 120, icon: "stack-2", name: "Collecting", tags: ["niche", "nostalgia"], aka: "коллекция, марки, монеты" },
      { id: 121, icon: "needle", name: "Piercing/tattoos", tags: ["niche", "style"], aka: "татуировки" },
      { id: 122, icon: "tools", name: "DIY/making things", tags: ["niche", "creative"], aka: "своими руками, столярка, ремонт" },
      { id: 174, icon: "language", name: "Learning languages", tags: ["popular", "smart"], aka: "изучение языков, иностранные языки, английский, duolingo" },
      { id: 175, icon: "shirt", name: "Fashion/style", tags: ["popular", "creative", "style"], aka: "мода, стиль, одежда, шмотки" },
      { id: 176, icon: "brush", name: "Makeup/skincare", tags: ["popular", "creative", "style"], aka: "макияж, косметика, уход, бьюти, skincare" },
      { id: 177, icon: "puzzle", name: "Puzzles/crosswords", tags: ["niche", "cozy", "smart"], aka: "пазлы, кроссворды, судоку, головоломки" },
      { id: 178, icon: "lego", name: "LEGO/models", tags: ["niche", "creative", "geek"], aka: "лего, модели, моделизм, сборные модели" },
      { id: 179, icon: "car", name: "Cars/motorbikes", tags: ["popular"], aka: "машины, авто, тачки, мотоциклы, мото" },
      { id: 180, icon: "feather", name: "Other pets", tags: ["niche", "animals"], aka: "птицы, попугаи, рептилии, хомяки, крысы, рыбки, аквариум" }
    ]},

    { id: 11, emoji: "🧩", name: "Alternative", items: [
      { id: 123, icon: "star", name: "Anime", tags: ["popular", "geek"] },
      { id: 124, icon: "device-tv-old", name: "American cartoons", tags: ["popular", "nostalgia"], aka: "симпсоны, рик и морти" },
      { id: 125, icon: "crystal-ball", name: "Esoterics", tags: ["popular", "mystic"], aka: "таро, астрология, гороскоп" },
      { id: 126, icon: "mask", name: "Cosplay", tags: ["niche", "creative", "geek", "style"] },
      { id: 127, icon: "candle", name: "Alternative religions", tags: ["niche", "mystic"], aka: "язычество, викка" },
      { id: 128, icon: "puzzle-2", name: "Personality types (MBTI)", tags: ["niche", "online"], aka: "мбти, 16 типов" },
      { id: 129, icon: "ghost-2", name: "Mythology/folklore", tags: ["niche", "mystic", "nostalgia"], aka: "мифы, легенды" },
      { id: 130, icon: "moon-stars", name: "Creepypasta/mysteries", tags: ["niche", "mystic", "online"], aka: "крипота, паранормальное" },
      { id: 131, icon: "dice", name: "D&D/role-playing", tags: ["niche", "geek", "creative"], aka: "днд, dnd, ролевки, ttrpg" },
      { id: 132, icon: "flask-2", name: "Alternative science", tags: ["rare", "mystic"] },
      { id: 133, icon: "building-factory", name: "Urbex", tags: ["rare", "active"], aka: "заброшки, сталк" },
      { id: 134, icon: "shield", name: "Historical reenactment", tags: ["rare", "active", "nostalgia"], aka: "реконструкция, исторические реконструкции" },
      { id: 181, icon: "device-tv", name: "VTubers", tags: ["rare", "online", "geek"], aka: "втуберы, vtuber, втубер, hololive" },
      { id: 182, icon: "paw", name: "Furry", tags: ["rare", "creative"], aka: "фурри, фурсьюты, fursona" },
      { id: 183, icon: "moon", name: "Lucid dreaming", tags: ["rare", "mystic"], aka: "осознанные сновидения, оср, сны" },
      { id: 184, icon: "swords", name: "LARP", tags: ["rare", "active", "creative"], aka: "ларп, larp, ролевые игры живого действия, ролёвки" }
    ]},

    { id: 12, emoji: "🌗", name: "Lifestyle", items: [
      { id: 135, icon: "moon", name: "Night owl", tags: ["popular"] },
      { id: 136, icon: "sunrise", name: "Early bird", tags: ["popular"] },
      { id: 137, icon: "home", name: "Homebody", tags: ["popular", "cozy"] },
      { id: 138, icon: "glass-full", name: "Party person", tags: ["popular", "party"] },
      { id: 139, icon: "armchair", name: "Introvert", tags: ["popular", "cozy"] },
      { id: 140, icon: "users", name: "Extrovert", tags: ["popular", "party"] },
      { id: 141, icon: "browser", name: "100 browser tabs", tags: ["popular", "online"] },
      { id: 142, icon: "player-record", name: "Voice notes over texting", tags: ["popular", "online"], aka: "голосовухи, войсы" },
      { id: 143, icon: "glass-off", name: "Don't drink", tags: ["niche"], aka: "трезвость, без алкоголя" },
      { id: 144, icon: "salad", name: "Healthy lifestyle", tags: ["niche", "active"], aka: "правильное питание, пп, зсж" },
      { id: 145, icon: "leaf", name: "Therapy/mindfulness", tags: ["niche", "cozy"], aka: "медитация, терапия" },
      { id: 146, icon: "heart-handshake", name: "Volunteering", tags: ["niche"], aka: "волонтерство, благотворительность, помощь" },
      { id: 185, icon: "carrot", name: "Vegetarian/vegan", tags: ["niche", "food"], aka: "вегетарианство, веганство, веган, без мяса" },
      { id: 186, icon: "recycle", name: "Eco-friendly habits", tags: ["niche", "nature"], aka: "эко, экология, сортировка мусора, zero waste" },
      { id: 187, icon: "world", name: "Digital nomad", tags: ["rare", "online", "travel"], aka: "цифровой кочевник, удалёнка, номад, работа из любой точки" }
    ]}
  ],

  // Тексты интерфейса (английский). {n}, {a}, {b}, {name}, {d}, {t}, {c} — подстановки, их не переводить и не удалять.
  ui: {
    appName: "Do we match?",
    seoTagline: "find and compare shared interests",
    aboutTitle: "About “Do we match?”",
    aboutText: "Do we match? is a free quiz for finding common interests with a friend, partner, date or new acquaintance. Pick your hobbies and interests across 12 categories — music, games, movies, TV series, books, science, sports, going out, lifestyle and more — then send the link to compare interests.\nThe other person takes the same quick test and instantly sees what you have in common. It's an easy way to get to know someone's interests, find friends by shared interests or pick topics to talk about. No sign-up, no servers, no data collection: your picks live only in the link and in your browser. Works in 26 languages.",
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
    supQR: "QR code",
    supWarn: "Send only on the network shown — a transfer on another network may be lost.",
    supTest: "Test block: add addresses to support.wallets in config.js",
    allRights: "All rights reserved",
    copiedAddr: "{cur} address copied · {net} network",
    copiedAddrOnly: "{cur} address copied",
    copiedCard: "{sys} card number copied",
    appCopied: "App link copied",
    appLinkTitle: "Link to the app",
    appLinkText: "Without your interests — just to invite someone to try.",
    needAll: "Go through all categories to share your interests. Done {d} of {t}.",
    needPick: "Pick at least {n} to share.",
    limitReached: "You can pick up to {n} in “{c}”.",
    tagNote: "Ticks here are saved but don't count towards progress.",
    searchPh: "Find an interest — typos are fine",
    share: "Share",
    introTitle: "What are you into?",
    introText: "Go through the categories one by one or search right away. Then send the link and see what you have in common. Everything lives in the link — no servers.",
    invitedTitle: "You've been invited to compare interests",
    invitedText: "Take the same quick test and find out what you have in common. Only the matches will be shown.",
    back: "Back", skip: "Skip", next: "Next", finish: "Done",
    catOf: "Category {d} of {t}",
    picked: "{n} picked",
    tagsTitle: "Hashtags",
    tagsHint: "Tap a hashtag to pick from it across all categories.",
    yourPicks: "Your picks",
    nonePicked: "Nothing picked yet.",
    noResults: "Nothing found",
    inviteTitle: "Your invite",
    inviteText: "Send the link — they'll pick their interests and see what you share.",
    copyInvite: "Copy invite",
    copied: "Copied",
    copyFail: "Couldn't copy — select the link and copy it by hand.",
    copyList: "Copy as text",
    copiedList: "List copied — paste it anywhere",
    matchTitle: "Matches: {n}",
    matchSub: "You picked {b}, the inviter picked {a}.",
    noMatches: "No matches — plenty to talk about, then.",
    resultBlock: "Send the result back",
    resultHint: "They'll only see the matches, not all your picks.",
    nameLabel: "Your name — optional",
    nameHint: "Just for convenience, so your partner knows whose result it is.",
    copyResult: "Copy result link",
    ownInvite: "Invite someone else",
    ownInviteHint: "A separate invite link: the next person takes the test and compares their interests with yours.",
    resTitle: "{name} and you: {n} matches",
    resTitleAnon: "Matches: {n}",
    resForeignTitle: "This link holds someone else's result",
    resForeignText: "It compares two other people, so it isn't shown here. Pick your own interests and invite friends \u2014 you'll see your own matches.",
    resSub: "You had {a}, {name} had {b}.",
    partner: "your partner",
    takeTest: "Pick your own interests",
    broken: "This link is damaged.",
    testLink: "For testing: open a link here",
    open: "Open"
  }
};
