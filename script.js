(function () {
  'use strict';

  /* ============================================================
     DURDOM AI STUDIO — Shared Script v4
     Works across: index.html, works.html, arsenal.html
     Tasks: 1 (products), 3 (services), 8 (hero+helmet+cursor)
     Preserves: crypto-payment, form, FAQ, reviews, lightbox
     ============================================================ */

  const TELEGRAM_URL = 'https://t.me/Pravaka';
  const A = window.DURDOM_ASSETS || {};

  function showToast(message) {
    let t = document.querySelector('.toast');
    if (!t) {
      t = document.createElement('div');
      t.className = 'toast';
      document.body.appendChild(t);
    }
    t.textContent = message;
    t.classList.add('is-show');
    setTimeout(() => {
      t.classList.remove('is-show');
    }, 4000);
  }

  /* ================================================================
     TASK 1 — PRODUCT DATA (Arsenal page)
     Removed: freeguide
     Added: fansly, verification, consultation
     ================================================================ */
  const products = {
    mini_higgsfield: {
      id: 'mini_higgsfield', category: 'Мини-курс', title: 'Мини-курс «Higgsfield за вечер»',
      price: 25, badges: ['НОВОЕ'], telegramOnly: true,
      short: 'Семь коротких уроков: от регистрации до первого готового рилса. Какую модель брать под задачу, как держать одно лицо в фото и видео, как не сливать кредиты. Без воды и теории.',
      note: '$25 засчитываются при переходе на полный курс'
    },
    prompt_pack_cinema: {
      id: 'prompt_pack_cinema', category: 'Промпт-пак', title: 'Промпт-пак «Кинематограф»',
      price: 15, badges: ['НОВОЕ'], telegramOnly: true,
      short: '35 проверенных промптов (25 фото Nano Banana Pro + 10 видео Seedance) с результатом к каждому. Кадры уровня кино: свет, оптика, живая кожа, без пластика.'
    },
    prompt_pack_product: {
      id: 'prompt_pack_product', category: 'Промпт-пак', title: 'Промпт-пак «Продуктовые съёмки»',
      price: 15, badges: ['НОВОЕ'], telegramOnly: true,
      short: '30 промптов для рекламы товаров: часы, обувь, косметика, гаджеты, напитки. Плюс 5 видео-промптов под 360° обход товара.'
    },
    mini_blender_ai: {
      id: 'mini_blender_ai', category: 'Мини-гайд', title: 'Мини-гайд «Blender + AI»',
      price: 25, badges: ['НОВОЕ'], telegramOnly: true,
      short: 'Наш продакшн-пайплайн: простая болванка в Blender задаёт камеру и движение, а нейросеть превращает её в реалистичное видео. PDF + 3 видео + готовая сцена-шаблон.'
    },
    bundle_pro: {
      id: 'bundle_pro', category: 'Бандл', title: 'Бандл «Полный арсенал»',
      price: 290, oldPrice: 390, badges: ['−$100'], telegramOnly: true,
      short: 'Animator V2.1 + X-MODE V2.1 + Private Community. Всё, на чём работаем сами, плюс закрытый чат.'
    },
    mentorship: {
      id: 'mentorship', category: 'Наставничество', title: 'Наставничество 1:1 · месяц',
      price: null, badges: [], telegramOnly: true,
      short: 'Четыре созвона, разбор твоих генераций, настройка воркфлоу под твою задачу и железо.'
    },
    higgsfield: {
      id: 'higgsfield', category: 'COURSE / VIDEO', title: 'Higgsfield Course',
      price: 50, badges: [],
      short: 'Полная система работы в Higgsfield: персонажи, сцены, видео, lipsync, рекламные ролики. Методика промптов, по которой мы делаем коммерческие заказы.',
      coverLabel: 'HIGGSFIELD\nCOURSE',
      tags: ['Higgsfield', 'AI video', 'Motion', 'Prompts', 'Reels', 'TikTok'],
      description: 'Практические видео-уроки по Higgsfield — от основ до продвинутых техник. Научишься управлять сценами, движением камеры, работать с референсами и писать точные промпты. На выходе — рабочий пайплайн под коммерческий AI-контент.',
      features: ['Основы Higgsfield: интерфейс, логика, возможности', 'Генерация видео по референсам и без', 'Управление движением камеры и персонажей', 'Сцены, композиция, переходы', 'Промпты под разные форматы: Reels, TikTok, Shorts', 'Разбор ошибок новичков', 'Полный пайплайн под AI-контент', 'Примеры под коммерческое использование'],
      runs: 'Higgsfield платформа (облако)',
      forWhom: 'AI-креаторы, Reels/TikTok creators, SMM-специалисты, все кто хочет делать AI-видео',
      access: 'Доступ к видео-урокам сразу после оплаты. Постоянный.'
    },
    animator1: {
      id: 'animator1', category: 'WORKFLOW / VIDEO', title: 'Animator V1',
      price: 70, badges: [],
      short: 'Оживляет фото в видео с движением и мимикой. Базовая версия для старта.',
      coverLabel: 'ANIMATOR\nV1',
      tags: ['Video', 'Lipsync', 'I2V', 'Basic motion', 'ComfyUI'],
      description: 'Animator V1 — стабильная базовая версия видео-пайплайна в ComfyUI. Image-to-video, базовый motion, динамичные сцены. Подходит для старта: быстро разворачиваешь, получаешь результат, набиваешь руку.',
      features: ['Image-to-Video генерация', 'Базовый motion и динамика', 'Lipsync и мимика лица', 'Стабильный результат на каждом запуске', 'Простые сцены и движения', 'NSFW без ограничений', 'Работает на доступных GPU (RTX 3090+)', 'Подходит для старта и обучения'],
      runs: 'Vast.ai — RTX 3090 / RTX 4090 / A5000 / 24+ GB VRAM',
      forWhom: 'Новички в AI-видео, креаторы с ограниченным бюджетом, те кто хочет попробовать перед V2.1',
      access: 'Workflow + template-система. Доступ постоянный.'
    },
    animator21: {
      id: 'animator21', category: 'WORKFLOW / VIDEO', title: 'Animator V2.1',
      price: 100, badges: ['ХИТ'],
      short: 'Флагманский воркфлоу оживления: стабильное лицо, естественное движение, lipsync. На нём мы делаем видео для персонажей и рекламы.',
      coverLabel: 'ANIMATOR\nV2.1',
      tags: ['Video animation', 'Lipsync', 'Dance', 'Image-to-Video', 'ComfyUI', 'Vast.ai'],
      description: 'Animator V2.1 — флагманский видео-пайплайн DURDOM. Реалистичные видео до 30 секунд в ComfyUI: lipsync, мимика, танцы, image-to-video, сложные динамические сцены. Template-система — запускаешь без ручной сборки нод.',
      features: ['Видео до 30 секунд с высокой стабильностью', 'Фотореализм: кожа, волосы, одежда, свет, отражения', 'Lipsync и мимика лица', 'Image-to-Video любого референса', 'Танцы, динамика, разговорные сцены', 'Работает без обязательного LoRA', 'NSFW без ограничений', 'Template-система: запуск без ручной сборки'],
      runs: 'Vast.ai — RTX PRO 6000 / RTX 6000 Ada / 48+ GB VRAM',
      forWhom: 'Reels / TikTok / Shorts, AI-персонажи, SMM и бренды, NSFW-креаторы',
      access: 'Доступ через токены. Внутри — template-система. Доступ постоянный.'
    },
    xmode: {
      id: 'xmode', category: 'WORKFLOW / IMAGE', title: 'X-MODE V2.1',
      price: 100, badges: ['ХИТ','18+'],
      short: 'Фото-воркфлоу для реалистичных персонажей с апскейлом и детализацией лица. Только для совершеннолетних, контент маркируется как AI по правилам площадок.',
      coverLabel: 'X-MODE\nV2.1',
      tags: ['Image', 'NSFW', 'Photorealism', 'T2I', 'I2I', 'LoRA', 'Upscaling'],
      description: 'X-MODE V2.1 — система генерации фотореалистичных изображений студийного уровня. Работа через LoRA, точный контроль позы, света, композиции. Кожа, глаза, волосы — всё на уровне, который не отличишь от реального фото.',
      features: ['Фотореализм: кожа, глаза, волосы, текстуры, свет', 'Высокая точность относительно референса', 'Работа через кастомные LoRA', 'Text-to-Image и Image-to-Image', 'Улучшенная детализация глаз и кожи', 'Апскейл и постобработка', 'Полный контроль позы, света и композиции', 'NSFW без ограничений'],
      runs: 'Vast.ai — RTX 5090 / L40S / 48+ GB VRAM',
      forWhom: 'Instagram / TikTok / Telegram, AI-персонажи, Fanvue / Fansly, NSFW-креаторы',
      access: 'Система встроена в template. Доступ постоянный.'
    },
    community: {
      id: 'community', category: 'COMMUNITY / ACCESS', title: 'Private Community', cardTitle: 'PRIVATE COMMUNITY',
      price: 190, oldPrice: 400, badges: ['CORE', 'SALE'],
      short: 'Закрытый доступ к экосистеме DURDOM: все материалы, обновления, поддержка, разборы рабочих связок и кейсов.',
      coverLabel: 'CORE\nACCESS',
      tags: ['Community', 'Workflows', 'Guides', 'Support', 'AI OFM', 'Updates'],
      description: 'Private Community — полный доступ к экосистеме DURDOM. Все workflows, гайды, обновления, закрытый чат, поддержка. Не просто «канал с файлами» — это рабочая система с разборами кейсов и живой помощью.',
      features: ['Доступ к Animator V2.1', 'Доступ к X-MODE V2.1', 'Гайды по LoRA-тренингу', 'Гайды по AI OFM и монетизации', 'Гайды по Fanvue / Fansly / чаттингу', 'Разборы рабочих кейсов', 'Инструкции по VPN и инфраструктуре', 'Регулярные обновления', 'Закрытый чат с участниками', 'Прямая поддержка'],
      runs: 'Приватный Telegram-канал + закрытый чат',
      forWhom: 'Все, кто хочет полный доступ к системе DURDOM целиком',
      access: 'Доступ к системе целиком. Постоянный.'
    },
    fansly: {
      id: 'fansly', category: 'SYSTEM / TRAFFIC', title: 'Fansly-связка',
      price: 100, badges: ['НОВОЕ'],
      short: 'Пошаговая схема запуска AI-персонажа на Fansly по правилам площадки: оформление, верификация, контент-план, первые продажи.',
      coverLabel: 'FANSLY\nСВЯЗКА',
      tags: ['Fansly', 'FYP', 'Traffic', 'AI OFM', 'Monetization', 'System'],
      description: 'Связка по внутренней системе FYP Fansly — прямой трафик клиентов в нише без прогрева инсты и лишней мороки. Быстрый выход на заработок. Внутри: настройка связки + тонкости и обход подводных камней с ограничениями по AI-реализму.',
      features: ['Настройка связки под Fansly FYP', 'Прямой трафик без Instagram', 'Обход ограничений по AI-реализму', 'Быстрый выход на первых клиентов', 'Тонкости и подводные камни', 'Формат: созвон или переписка'],
      runs: null,
      forWhom: 'AI OFM-креаторы, те кто хочет монетизировать AI-аватар без сложных воронок',
      access: 'Формат: спишемся или созвонимся — объясню и помогу внедрить.'
    },
    verification: {
      id: 'verification', category: 'SERVICE / VERIFY', title: 'Верификации: Fanvue / Fansly / Stacked', cardTitle: 'ВЕРИФИКАЦИИ',
      price: null, oldPrice: null, badges: ['NEW'],
      short: 'Помощь с прохождением верификаций аккаунтов на платформах: Fanvue, Fansly, Stacked и других.',
      coverLabel: 'VERIFY\nACCESS',
      tags: ['Verification', 'Fanvue', 'Fansly', 'Stacked', 'AI OFM'],
      description: 'Помощь с прохождением верификаций аккаунтов на платформах. Знаем подводные камни, обходы и рабочие схемы. Каждая платформа — свои нюансы, помогаем пройти без отказов.',
      features: ['Верификация на Fanvue', 'Верификация на Fansly', 'Верификация на Stacked', 'Помощь с другими платформами', 'Знание подводных камней и обходов', 'Индивидуальный подход к каждый кейсу'],
      runs: null,
      forWhom: 'AI OFM-креаторы, все кто застрял на этапе верификации',
      access: 'Цена по запросу. Напиши — обсудим.'
    },
    consultation: {
      id: 'consultation', category: 'SERVICE / PERSONAL', title: 'Консультация', cardTitle: 'КОНСУЛЬТАЦИЯ',
      price: null, oldPrice: null, badges: [],
      short: 'Персональный разбор твоей задачи или системы. Созвон или переписка — разберём конкретно твою ситуацию.',
      coverLabel: 'CONSULT',
      tags: ['Consultation', 'Personal', 'Strategy', 'AI OFM', 'System'],
      description: 'Персональная консультация — разбор конкретно твоей задачи, системы или проблемы. Не шаблонный совет, а анализ твоей ситуации с конкретными рекомендациями и планом действий.',
      features: ['Анализ текущей ситуации', 'Конкретные рекомендации под твой кейс', 'Разбор узких мест и ошибок', 'План действий', 'Формат: созвон 30–60 минут или переписка'],
      runs: null,
      forWhom: 'Те, кому нужен персональный разбор без покупки полного доступа',
      access: 'Цена по запросу. Напиши в Telegram — договоримся.'
    }
  };
  const productOrder = [
    'mini_higgsfield', 'higgsfield', 'prompt_pack_cinema', 'prompt_pack_product', 'mini_blender_ai',
    'animator1', 'animator21', 'xmode', 'fansly', 'bundle_pro', 'mentorship'
  ];

  /* ================================================================
     TASK 3 — SERVICES DATA (index.html)
     ================================================================ */
  const services = {
    avatars: {
      id: 'avatars', icon: '👤', title: 'Создание AI-аватаров', cardTitle: 'AI-АВАТАРЫ',
      short: 'Цифровые персоны под бренд, артиста или проект — от образа до контент-системы.',
      cardPrice: 'от $55',
      description: 'Создаём цифровые AI-персоны с нуля: консистентный образ, фото и видео-контент, полная контент-система. Тренируем LoRA под лицо, настраиваем пайплайн генерации, передаём готовую систему.',
      features: ['Разработка образа: внешность, стиль, сеттинг', 'LoRA-тренинг под конкретное лицо', 'Консистентный фото-контент: одно лицо, разные сцены', 'Видео-контент с аватаром: motion, lipsync', 'Настройка контент-системы под самостоятельную работу', 'Обучение работе с системой'],
      tags: ['AI Avatar', 'LoRA', 'Content System', 'Brand', 'Persona'],
      pricing: [
        { title: 'Согласованный персонаж', price: '$55', desc: 'Создание персонажа без обучения LoRA: собираем базу образа — внешность, лицо, стиль, одежду, визуальную подачу — согласовываем, и от утверждённого образа дальше делаются новые фото и видео. Подходит, если нужен красивый и понятный AI-аватар, быстрый старт и регулярная генерация контента без долгого технического этапа.' },
        { title: 'Персонаж через LoRA', price: '$100', desc: 'Обучаем отдельную модель под лицо и образ персонажа в ComfyUI, дальше работаем через кастомные инструменты студии. Плюсы: выше консистентность, лучше контроль внешности в разных сценах, больше вариаций по ракурсам, одежде, стилю и окружению; база под регулярное и долгосрочное производство контента и более свободные форматы работы.' }
      ],
      pricingNote: 'Просто: вариант 1 — быстрый способ получить постоянного персонажа. Вариант 2 — серьёзная техническая база под долгую работу и масштабирование.'
    },
    video: {
      id: 'video', icon: '🎬', title: 'Монтаж и видеоряд с ИИ + клипы и промо', cardTitle: 'ВИДЕО И КЛИПЫ',
      short: 'Полный видео-продакшн: генерация, композитинг, цветокор, финал под любую площадку.',
      cardPrice: 'от $35 / 15 сек',
      description: 'Полный цикл видео-продакшна на базе AI: от генерации сырого материала до финального файла. Клипы, промо-ролики, атмосферные видеоряды, motion-графика. Финал — под любой формат и площадку.',
      features: ['AI-генерация видеоряда: Kling, Seedance, ComfyUI', 'Монтаж и композитинг', 'Цветокоррекция и грейдинг', 'Музыкальные клипы и промо', 'Motion-графика и атмосферные концепции', 'Финал в любом формате: вертикаль, 4K, LED'],
      tags: ['Video', 'Clips', 'Promo', 'Compositing', 'Color grading'],
      pricing: [
        { title: 'AI-генерация ролика', price: '$35 / 15 сек', desc: 'Полная AI-генерация видеоряда без финального монтажного продакшена: концепт, генерация сцен, сборка черновой последовательности. Подходит, если монтаж делаешь сам или нужен материал под свой проект.' },
        { title: 'Под ключ', price: '$50 / 15 сек', desc: 'Полностью готовый итоговый продукт: генерация + монтаж, композитинг, цветокор, саунд, финал под спеки площадки. Отдаём файл, который сразу публикуется.' }
      ],
      pricingNote: null
    },
    banners: {
      id: 'banners', icon: '🖼️', title: 'Баннеры и визуал для проектов', cardTitle: 'БАННЕРЫ И ВИЗУАЛ',
      short: 'Ключевые визуалы, афиши, обложки, креативы — для шоу, бизнеса и любой коммерции.',
      cardPrice: 'от $100',
      description: 'Создаём ключевые визуалы для любых задач: афиши концертов, обложки альбомов, баннеры для маркетплейсов, креативы для рекламы. От концепта до финальных макетов в нужных форматах.',
      features: ['Афиши и постеры для шоу и концертов', 'Обложки альбомов и синглов', 'Баннеры для маркетплейсов и e-com', 'Рекламные креативы и UGC', 'Визуалы для социальных сетей', 'Финальные макеты в нужных форматах'],
      tags: ['Banners', 'Posters', 'Covers', 'Creatives', 'Visual'],
      pricing: [
        { title: 'Баннеры и визуал', price: 'от $100', desc: 'Ключевые визуалы, афиши, обложки, креативы для шоу, бизнеса и коммерции в любой нише. Финальная цена зависит от количества макетов, сложности и сроков.' }
      ],
      pricingNote: null
    },
    show: {
      id: 'show', icon: '🎭', title: 'Продакшн под шоу', cardTitle: 'ШОУ-ПРОДАКШН',
      short: 'Сценический визуал, контент для концертов и LED-экранов. Полный цикл под спеки площадки.',
      cardPrice: 'от $500 / проект',
      description: 'AI-визуал для сцены: контент под LED-экраны, видеопроекции, концертный визуал. Работаем под конкретные спеки площадки — разрешение, кодек, fps. Полный цикл от концепта до готового файла.',
      features: ['Визуал под LED-экраны любого формата', 'Видеопроекции и атмосферный контент', 'Работа под спеки конкретной площадки', 'Кодек, разрешение, fps — как нужно', '4K и выше, Hap, LED-ready', 'Полный цикл от концепта до файла'],
      tags: ['LED', 'Stage', 'Concert', 'Visual', '4K'],
      pricing: [
        { title: 'Продакшн под шоу', price: 'от $500', desc: 'Сценический визуал и контент для концертов и LED-экранов: концепт, генерация, сборка, финал под спеки площадки. Цена зависит от хронометража, количества сцен и требований площадки.' }
      ],
      pricingNote: null
    },
    lipsync: {
      id: 'lipsync', icon: '🗣️', title: 'Lipsync / оживление', cardTitle: 'LIPSYNC',
      short: 'Оживление персонажей: смена костюма и фона с сохранением лица, мимики и синхрона.',
      cardPrice: '$30 / 15 сек',
      description: 'Lipsync и face-work: оживляем статичные образы, меняем костюм и фон с сохранением лица и синхрона. Артист с чёрного фона → полноценная сцена с реалистичной мимикой.',
      features: ['Lipsync: синхрон губ под аудио', 'Перенос мимики и выражений лица', 'Смена костюма и окружения', 'Сохранение идентичности лица', 'Face-work: ретушь, улучшение, стилизация', 'Оживление статичных AI-образов'],
      tags: ['Lipsync', 'Face-work', 'Motion', 'Animation'],
      pricing: [
        { title: 'Lipsync и оживление', price: '$30 / 15 сек', desc: 'Оживление персонажа/фото, синхрон губ под трек или речь, сохранение лица. Хронометраж считается по финальному ролику.' }
      ],
      pricingNote: null
    },
    orbit: {
      id: 'orbit', title: '360° обход авто и продукта',
      cardPrice: 'от $150 / ролик', telegramOnly: true,
      description: 'Реалистичный обход объекта, как будто снято на телефон или кинокамеру. Строим проезд камеры в 3D и генерируем поверх по фото объекта. Без съёмочной площадки и аренды.'
    },
    facades: {
      id: 'facades', title: 'Медиафасады и билборды',
      cardPrice: 'от $300 / пакет', telegramOnly: true,
      description: 'Ролики под нестандартные экраны: фасады ЖК, LED-вывески, digital-билборды. Пакет мастеров под каждый формат и разрешение.'
    },
    trailers: {
      id: 'trailers', title: 'Игровые трейлеры и промо',
      cardPrice: 'от $300', telegramOnly: true,
      description: 'Трейлеры, промо-ролики и креативы для игр и игровых студий: от тизера до набора рекламных крео.'
    },
    trial: {
      id: 'trial', title: 'Пробный шот',
      cardPrice: '$25', telegramOnly: true,
      description: 'Не уверен, подойдём ли? Сделаем один шот до 5 секунд по твоей задаче. Если идём дальше в проект, сумма засчитывается.'
    },
    subscription: {
      id: 'subscription', title: 'Контент-подписка для брендов',
      cardPrice: 'от $500 / мес', telegramOnly: true,
      description: 'Постоянный поток роликов и фото для соцсетей и рекламы. Фиксированный объём в месяц, единый стиль, без поиска подрядчиков каждый раз.'
    }
  };
  const serviceOrder = Object.keys(services);

  /* ================================================================
     GLOBAL CANVAS (wavy lines — all pages)
     Task 8: enhanced cursor interaction
     ================================================================ */
  // The phone backgrounds are still images. SVG keeps their geometry without
  // allocating two GPU-backed canvases or redrawing on browser toolbar resizes.
  function drawStill(canvas, width, height, markup) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none">${markup}</svg>`;
    canvas.style.backgroundImage = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
    canvas.style.backgroundSize = '100% 100%';
  }

  function initGlobalCanvas() {
    const c = document.getElementById('global-canvas');
    if (!c) return;
    let W, H, mx = -999, my = -999;
    const LINES = 18, SEG = 80, PUSH_RADIUS = 200, PUSH_STRENGTH = 55;
    const still = matchMedia('(pointer: coarse), (max-width: 768px), (prefers-reduced-motion: reduce)').matches;
    const ctx = still ? null : c.getContext('2d');
    const time = { v: 0 };
    const resize = () => {
      W = c.width = window.innerWidth;
      H = c.height = window.innerHeight;
    };
    if (still) {
      W = window.innerWidth;
      H = window.innerHeight;
      loop();
      return;
    }
    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
    window.addEventListener('scroll', () => { mx = -999; my = -999; }, { passive: true });
    loop();
    function loop() {
      if (!still) requestAnimationFrame(loop);
      time.v += 0.003;
      ctx?.clearRect(0, 0, W, H);
      let paths = '';
      for (let i = 0; i < LINES; i++) {
        const baseY = (H / (LINES + 1)) * (i + 1);
        let path = '';
        ctx?.beginPath();
        for (let x = 0; x <= W + SEG; x += SEG) {
          let y = baseY + Math.sin(x * 0.003 + time.v + i * 0.7) * 18;
          const dx = x - mx, dy = y - my, dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < PUSH_RADIUS) {
            const force = PUSH_STRENGTH * (1 - dist / PUSH_RADIUS);
            y += (dy / (dist || 1)) * force;
          }
          if (still) path += (x ? 'L' : 'M') + x + ' ' + y.toFixed(1);
          else if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const alpha = 0.04 + (i % 3 === 0 ? 0.03 : 0);
        const color = i % 4 === 0 ? `rgba(225,29,42,${alpha + 0.02})` : `rgba(242,242,244,${alpha})`;
        if (still) paths += `<path fill="none" stroke="${color}" d="${path}"/>`;
        else {
          ctx.strokeStyle = color;
          ctx.stroke();
        }
      }
      if (still) drawStill(c, W, H, paths);
    }
  }

  /* === HERO PARTICLES (ember field) === */
  function initHeroCanvas() {
    const cv = document.getElementById('hero-canvas');
    if (!cv) return;
    let w, h, parts = [], mx = 0.5, my = 0.5;
    const reduce = window.matchMedia('(max-width: 768px), (prefers-reduced-motion: reduce)').matches;
    const ctx = reduce ? null : cv.getContext('2d');
    function resize() {
      const { clientWidth, clientHeight } = cv.parentElement;
      w = cv.width = clientWidth * devicePixelRatio;
      h = cv.height = clientHeight * devicePixelRatio;
    }
    if (reduce) {
      w = cv.parentElement.clientWidth * devicePixelRatio;
      h = cv.parentElement.clientHeight * devicePixelRatio;
    } else {
      resize();
      window.addEventListener('resize', resize);
    }
    function seed() {
      const n = Math.min(120, Math.floor(innerWidth / 12));
      parts = [];
      for (let i = 0; i < n; i++) {
        parts.push({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .15 * devicePixelRatio, vy: (-Math.random() * .35 - .05) * devicePixelRatio, r: (Math.random() * 1.6 + .4) * devicePixelRatio, a: Math.random() * .5 + .2 });
      }
    }
    seed();
    if (reduce) {
      const dots = parts.map(p => `<circle cx="${p.x}" cy="${p.y}" r="${p.r * 2}" fill="#e11d2a" opacity="${p.a}"/>`);
      drawStill(cv, w, h, dots.join(''));
      return;
    }
    window.addEventListener('mousemove', e => { mx = e.clientX / innerWidth; my = e.clientY / innerHeight; });
    function tick() {
      ctx.clearRect(0, 0, w, h);
      const ox = (mx - .5) * 30 * devicePixelRatio, oy = (my - .5) * 30 * devicePixelRatio;
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        if (p.x < -10) p.x = w + 10; if (p.x > w + 10) p.x = -10;
        for (let j = i + 1; j < parts.length; j++) {
          const q = parts[j], dx = p.x - q.x, dy = p.y - q.y, d = Math.hypot(dx, dy);
          if (d < 110 * devicePixelRatio) {
            ctx.strokeStyle = 'rgba(225,29,42,' + (0.10 * (1 - d / (110 * devicePixelRatio))) + ')';
            ctx.lineWidth = devicePixelRatio * .6;
            ctx.beginPath(); ctx.moveTo(p.x + ox, p.y + oy); ctx.lineTo(q.x + ox, q.y + oy); ctx.stroke();
          }
        }
      }
      for (const p of parts) {
        ctx.beginPath();
        const g = ctx.createRadialGradient(p.x + ox, p.y + oy, 0, p.x + ox, p.y + oy, p.r * 4);
        g.addColorStop(0, 'rgba(225,29,42,' + p.a + ')');
        g.addColorStop(1, 'rgba(225,29,42,0)');
        ctx.fillStyle = g;
        ctx.arc(p.x + ox, p.y + oy, p.r * 4, 0, Math.PI * 2); ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    tick();
  }

  /* === HERO VIDEO BACKGROUND === */
  function initHeroVideo() {
    const wrap = document.getElementById('hero-video-wrap');
    const vid = document.getElementById('hero-bg-video');
    if (!wrap || !vid) return;
    const mobile = window.matchMedia('(max-width: 768px)').matches;
    const poster = (mobile && A.heroPosterMobile?.trim()) || A.heroPoster;
    if (A.heroVideo) {
      if (poster) vid.poster = poster;
      const reduced = matchMedia('(prefers-reduced-motion: reduce)');
      const overlay = document.getElementById('showreel-overlay');
      let inView = false;
      vid.preload = 'none';
      vid.src = (mobile && A.heroVideoMobile?.trim()) || A.heroVideo;

      // Let the browser lay out the hero before starting the decoder. Keep the
      // soundtrack under user control and never start two players together.
      function syncHero() {
        if (document.hidden || overlay?.open || (vid.muted && (!inView || (poster && reduced.matches)))) {
          vid.pause();
        } else {
          vid.play().catch(() => {});
        }
      }
      new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        syncHero();
      }).observe(wrap);
      document.addEventListener('visibilitychange', syncHero);
      reduced.addEventListener('change', syncHero);
      vid.addEventListener('volumechange', syncHero);
      overlay?.addEventListener('close', syncHero);
    } else if (poster) {
      wrap.style.background = `url(${poster}) center/cover no-repeat`;
      vid.style.display = 'none';
    } else {
      wrap.style.display = 'none';
    }
  }

  /* === TASK 8: HERO MUTE TOGGLE === */
  function initHeroMute() {
    const btn = document.getElementById('hero-mute-toggle');
    const vid = document.getElementById('hero-bg-video');
    if (!btn || !vid) return;
    btn.addEventListener('click', () => {
      vid.muted = !vid.muted;
      if (vid.paused && !vid.muted) vid.play().catch(() => {});
      btn.setAttribute('aria-pressed', String(!vid.muted));
      btn.setAttribute('aria-label', vid.muted ? 'Включить звук' : 'Выключить звук');
    });
  }

  /* === SHOWREEL OVERLAY === */
  function initShowreelOverlay() {
    const btn = document.getElementById('showreel-play-btn');
    const overlay = document.getElementById('showreel-overlay');
    const closeBtn = document.getElementById('showreel-close');
    const video = document.getElementById('showreel-video');
    if (!btn || !overlay || !video) return;
    const preview = document.getElementById('reel-preview');
    const loop = preview.querySelector('video');
    const play = preview.querySelector('button');
    const hero = document.getElementById('hero-bg-video');
    const source = A.presentation?.trim();
    const loopSource = A.showreelLoop?.trim();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;

    function syncLoop() {
      if (!visible || overlay.open || reduced.matches || document.hidden) {
        loop.pause();
        return;
      }
      if (!loop.hasAttribute('src')) loop.src = loopSource;
      loop.play().catch(() => {});
    }

    if (loopSource) {
      const poster = A.showreelPoster?.trim() || A.heroPoster;
      if (poster) loop.poster = poster;
      preview.hidden = false;
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        syncLoop();
      }).observe(preview);
      reduced.addEventListener('change', syncLoop);
      document.addEventListener('visibilitychange', syncLoop);
    }

    if (!source) return;
    btn.hidden = false;
    play.hidden = false;

    function open() {
      if (overlay.open) return;
      hero?.pause();
      loop.pause();
      video.src = source;
      video.muted = false;
      overlay.showModal();
      video.play().catch(() => {});
    }

    function close() {
      overlay.close();
    }

    btn.addEventListener('click', open);
    play.addEventListener('click', open);
    closeBtn.addEventListener('click', close);
    overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
    // Native dialog handles Escape, focus confinement and return to the opener.
    overlay.addEventListener('close', () => {
      video.pause();
      video.removeAttribute('src');
      video.load();
      syncLoop();
    });
  }

  function initStudioStats(id = 'studio-stats', items = A.studioStats) {
    const section = document.getElementById(id);
    if (!section || !Array.isArray(items)) return;
    const stats = items.filter(stat => Number.isFinite(stat?.value) && stat.label?.trim());
    if (!stats.length) return;

    const list = section.querySelector('dl');
    const counters = stats.map(({ value, suffix = '', label }) => {
      const row = document.createElement('div');
      const caption = document.createElement('dt');
      const number = document.createElement('dd');
      const decimals = String(value).split('.')[1]?.length || 0;
      const format = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: decimals });
      caption.textContent = label;
      number.textContent = format.format(value) + suffix;
      row.append(caption, number);
      list.appendChild(row);
      return progress => {
        number.textContent = format.format(value * progress) + suffix;
      };
    });
    section.hidden = false;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches) return;
    counters.forEach(update => update(0));
    // The first screen can end exactly on the viewport edge before any scrolling.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.1) return;
      observer.disconnect();
      const start = performance.now();
      function count(time) {
        const t = reduced.matches ? 1 : Math.min(1, Math.max(0, time - start) / 900);
        counters.forEach(update => update(1 - (1 - t) ** 3));
        if (t < 1) requestAnimationFrame(count);
      }
      count(start);
    }, { threshold: 0.1 });
    observer.observe(section);
  }

  function initHomeScroll() {
    const bar = document.getElementById('scroll-progress');
    if (!bar) return;
    const hero = document.getElementById('hero');
    const contactStart = document.querySelector('#calculator:not([hidden]), #inquiry');
    const link = document.getElementById('project-link');
    const nav = document.getElementById('site-nav');
    let pending = false;
    let scrolled = false;
    function update() {
      pending = false;
      // At the top neither the page height nor the form position is needed.
      const y = window.scrollY;
      scrolled = y > 0;
      if (!scrolled) {
        bar.style.transform = 'scaleX(0)';
        link.hidden = true;
        return;
      }
      const range = document.documentElement.scrollHeight - window.innerHeight;
      const progress = range > 0 ? Math.min(1, Math.max(0, y / range)) : 0;
      const afterHero = hero.getBoundingClientRect().bottom <= nav.offsetHeight;
      const beforeForm = contactStart.getBoundingClientRect().top > window.innerHeight;
      bar.style.transform = 'scaleX(' + progress + ')';
      link.hidden = !(afterHero && beforeForm);
    }
    function schedule() {
      if (pending) return;
      pending = true;
      requestAnimationFrame(update);
    }
    window.addEventListener('scroll', schedule, { passive: true });
    // CSS and the hidden attribute already describe the initial top position.
    // Only recompute progress on resize once a scroll has actually occurred.
    const resize = () => { if (scrolled) schedule(); };
    window.addEventListener('resize', resize);
    new ResizeObserver(resize).observe(document.body);
    window.addEventListener('pageshow', event => {
      if (event.persisted) schedule();
    });
  }

  /* === STICKY NAV === */
  function initNav() {
    const nav = document.getElementById('site-nav');
    const burger = document.getElementById('nav-burger');
    const mobileMenu = document.getElementById('mobile-menu');
    if (!nav) return;
    const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    // The initial scroll event covers anchor jumps and scroll restoration.
    // Reading scrollY on every pageshow forces layout while fonts are swapping.
    window.addEventListener('pageshow', event => {
      if (event.persisted) onScroll();
    });
    if (burger && mobileMenu) {
      burger.addEventListener('click', () => {
        const open = mobileMenu.classList.toggle('is-open');
        burger.classList.toggle('is-open', open);
        mobileMenu.setAttribute('aria-hidden', !open);
        burger.setAttribute('aria-expanded', open);
        document.body.style.overflow = open ? 'hidden' : '';
      });
      mobileMenu.querySelectorAll('[data-mobile-nav]').forEach(a => {
        a.addEventListener('click', () => {
          mobileMenu.classList.remove('is-open');
          burger.classList.remove('is-open');
          mobileMenu.setAttribute('aria-hidden', 'true');
          burger.setAttribute('aria-expanded', 'false');
          document.body.style.overflow = '';
        });
      });
    }
  }

  /* ================================================================
     TASK 1 — RENDER PRODUCTS (Arsenal page)
     Handles price:null → «По запросу»
     ================================================================ */
  // Technical line drawings for products without a supplied cover.
  function productArtwork(id) {
    const designs = {
      mini_higgsfield: ['Higgsfield', 4, 1],
      animator1: ['Animator V1', 3, 1],
      prompt_pack_cinema: ['Cinema', 7, 0],
      prompt_pack_product: ['Product', 2, 2],
      mini_blender_ai: ['Blender + AI', 3, 3],
      bundle_pro: ['Full pack', 5, 2],
      mentorship: ['1:1', 6, 1]
    };
    const [label, turn, offset] = designs[id] || [products[id].category, 4, 2];
    const lines = Array.from({ length: 48 }, (_, i) => {
      const angle = i * turn;
      const ink = i < 16 ? '#fa3343' : '#c8c8cf';
      return `<ellipse transform="rotate(${angle} 180 110)" cx="${180 + offset * 9}" cy="110" rx="86" ry="39" stroke="${ink}"/>`;
    }).join('');
    return `<div class="pack-art" aria-hidden="true">
      <svg viewBox="0 0 360 220" stroke-width=".75" fill="none">${lines}</svg>
      <strong>${label}</strong>
    </div>`;
  }

  // One static wireframe. Depth sorting keeps the front loops opaque at crossings.
  function drawWorkflowArt() {
    const canvas = document.getElementById('workflow-art');
    if (!canvas) return;
    if (A.workflowPoster && matchMedia('(max-width: 768px)').matches) {
      const image = new Image();
      image.alt = '';
      image.decoding = 'async';
      image.fetchPriority = 'high';
      image.onerror = () => {
        image.replaceWith(canvas);
        drawWireframe(canvas);
      };
      canvas.replaceWith(image);
      image.src = A.workflowPoster;
      return;
    }
    drawWireframe(canvas);
  }

  function drawWireframe(canvas) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const { sin, cos, PI } = Math;
    const tau = PI * 2;
    const point = t => [
      2 * cos(2*t) + .93 * sin(t),
      2 * sin(2*t) + .93 * cos(t),
      1.18 * sin(3*t)
    ];
    const rows = [];
    const segments = canvas.clientWidth < 400 ? 140 : 280;
    for (let i = 0; i < segments; i++) {
      const t = tau * i / segments;
      const [x,y,z] = point(t);
      const [nx,ny,nz] = point(t + .001);
      const azimuth = Math.atan2(ny-y, nx-x);
      const tilt = Math.atan2(nz-z, Math.hypot(nx-x, ny-y));
      const ring = [];
      for (let j = 0; j < 48; j++) {
        const a = tau * j / 48;
        const u = .71 * cos(a), v = .71 * sin(a);
        ring.push([
          x - u * sin(azimuth) - v * sin(tilt) * cos(azimuth),
          y + u * cos(azimuth) - v * sin(tilt) * sin(azimuth),
          z + v * cos(tilt)
        ]);
      }
      rows.push(ring);
    }
    ctx.translate(550, 505);
    ctx.scale(141, 141);
    ctx.rotate(-.4);
    ctx.lineJoin = 'round';
    const faces = [];
    rows.forEach((ring, i) => {
      const next = rows[(i+1) % rows.length];
      ring.forEach((a,j) => {
        const k = (j+1) % ring.length;
        const b = ring[k], c = next[k], d = next[j];
        faces.push({ a,b,c,d, z: (a[2]+c[2])/2, i,j });
      });
    });
    faces.sort((a,b) => a.z - b.z);
    for (const {a,b,c,d,z,i,j} of faces) {
      const light = Math.max(.08, (z + 2) / 4);
      const highlight = Math.pow((1+cos(j * tau / 12 + i * tau * 2 / segments))/2, 5);
      const red = i / segments < .325 || (i / segments > .64 && i / segments < .696);
      const shine = light * (0.36 + .64 * highlight);
      ctx.beginPath();
      ctx.moveTo(a[0],a[1]);
      ctx.lineTo(b[0],b[1]);
      ctx.lineTo(c[0],c[1]);
      ctx.lineTo(d[0],d[1]);
      ctx.closePath();
      ctx.fillStyle = red ? '#260709' : '#0b0b10';
      ctx.fill();
      ctx.lineWidth = red ? .014 : .009;
      ctx.strokeStyle = red
        ? `rgb(${90+180*light},${60*shine},${82*shine})`
        : `rgb(${245*shine},${246*shine},${255*shine})`;
      ctx.stroke();
    }
  }

  function renderProducts() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;
    const options = document.getElementById('arsenal-options');
    if (options) {
      options.replaceChildren(...productOrder.map(id => {
        const { title } = products[id];
        const soon = A.products?.[id]?.available === false;
        return new Option(soon ? title + ' · Скоро' : title, title);
      }));
    }
    grid.innerHTML = productOrder.map(id => {
      const p = products[id];
      if (!p) return '';
      const { cover, available, loop } = A.products?.[id] || {};
      const badges = p.badges.map(label =>
        `<span class="badge badge--${label === '18+' ? '18' : 'hit'}">${label}</span>`
      ).join('');
      const online = available !== false && !p.telegramOnly && p.price !== null;
      const priceStr = p.price === null ? 'По запросу' : (p.price === 0 ? 'FREE' : `$${p.price}`);
      const oldStr = p.oldPrice && available !== false ? `<s>$${p.oldPrice}</s>` : '';
      return `<article class="product-card" role="button" tabindex="0" aria-haspopup="dialog" data-product-open="${p.id}">
        <div class="product-card__cover">
          ${cover ? `<img class="product-card__cover-img" src="${esc(cover)}" alt="" loading="lazy" />` : ''}
          ${loop?.trim() ? `<video class="product-loop" data-src="${esc(loop.trim())}" muted loop playsinline preload="none" ${cover ? `poster="${esc(cover)}"` : ''} aria-hidden="true"></video>
            <span class="workflow-badge">LIVE WORKFLOW</span>` : ''}
          <div class="product-card__badges">
            ${available === false ? '<span class="badge badge--soon">Скоро</span>' : ''}
            ${badges}
          </div>
        </div>
        <div class="product-card__body">
          <h3>${p.title}</h3>
          <p class="product-card__short">${p.short}</p>
          ${p.note ? `<p class="pack-note">${p.note}</p>` : ''}
          <div class="product-card__price"><strong>${priceStr}</strong>${oldStr}</div>
          ${online ? '<p class="pack-access">Доступ навсегда + обновления · Оплата криптой через Cryptomus</p>' : ''}
          <div class="product-card__cta">Подробнее <span aria-hidden="true">→</span></div>
        </div>
      </article>`;
    }).join('');
    // Each procedural cover contains 48 ellipses. Build only the ones near the viewport.
    const artwork = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        artwork.unobserve(target);
        const cover = target.querySelector('.product-card__cover');
        cover.insertAdjacentHTML('afterbegin', productArtwork(target.dataset.productOpen));
      }
    }, { rootMargin: '400px 0px' });
    for (const card of grid.children) {
      if (!card.querySelector('.product-card__cover-img')) artwork.observe(card);
    }
  }

  function initProductLoops() {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const visible = new Set();
    let covered = false;

    function sync(video) {
      if (covered || document.hidden || reduced.matches || !visible.has(video)) {
        video.pause();
        return;
      }
      if (!video.hasAttribute('src')) video.src = video.dataset.src;
      video.play().catch(() => {}); // The cover stays visible if autoplay is blocked.
    }

    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) visible.add(target);
        else visible.delete(target);
        sync(target);
      }
    });

    document.querySelectorAll('#product-grid video[data-src]').forEach(video => {
      const cover = video.parentElement;
      video.addEventListener('playing', () => cover.classList.add('is-live'));
      video.addEventListener('pause', () => cover.classList.remove('is-live'));
      video.addEventListener('error', () => {
        cover.classList.remove('is-live');
        observer.unobserve(video);
        visible.delete(video);
      });
      observer.observe(video);
    });
    const refresh = () => visible.forEach(sync);
    reduced.addEventListener('change', refresh);
    document.addEventListener('visibilitychange', refresh);
    return open => {
      covered = open;
      refresh();
    };
  }

  function setModalCover(cover, src) {
    cover.querySelector('img')?.remove();
    if (!src) return;
    const image = new Image();
    image.className = 'modal__cover-img';
    image.alt = '';
    image.src = src;
    cover.appendChild(image);
  }

  function initCardKeyboard() {
    document.addEventListener('keydown', e => {
      if (!e.target.matches?.('.product-card, .showreel-card')) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (!e.repeat) e.target.click();
      }
    });
    document.querySelectorAll('.modal, .photo-lightbox').forEach(panel => {
      panel.addEventListener('keydown', e => {
        if (e.key !== 'Tab') return;
        const controls = [...panel.querySelectorAll('button:enabled, a[href], select, input[type=range], video[controls]')]
          .filter(el => el.getClientRects().length);
        const first = controls[0], last = controls[controls.length - 1];
        if (e.target === (e.shiftKey ? first : last)) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
        }
      });
    });
  }

  function hideCardModal(modal, opener) {
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
    opener?.focus({ preventScroll: true });
    modal.setAttribute('aria-hidden', 'true');
  }

  function showCardModal(modal) {
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modal.querySelector('.modal__dialog').scrollTop = 0;
    modal.querySelector('.modal__content').scrollTop = 0;
    modal.querySelector('.modal__close').focus({ preventScroll: true });
  }

  function showWorkflow(id) {
    const section = document.getElementById('modal-workflow');
    section.hidden = id !== 'animator21' && id !== 'xmode';
    if (section.hidden) return;
    const demos = A.products?.[id]?.demo;
    section.querySelectorAll('li').forEach((step, i) => {
      const src = demos?.[i]?.trim();
      if (!src) return;
      const video = document.createElement('video');
      video.controls = true;
      video.defaultMuted = true;
      video.muted = true;
      video.playsInline = true;
      video.preload = 'metadata';
      video.setAttribute('aria-label', step.textContent);
      video.addEventListener('error', () => video.remove());
      video.addEventListener('play', () => {
        section.querySelectorAll('video').forEach(other => {
          if (other !== video) other.pause();
        });
      });
      video.src = src;
      step.append(video);
    });
  }

  /* === PRODUCT MODAL (Arsenal page) === */
  function initModal() {
    const modal = document.getElementById('product-modal');
    if (!modal) return;
    let opener;
    const coverGrid = initProductLoops();
    const close = () => {
      modal.querySelectorAll('#modal-workflow video').forEach(video => {
        video.pause();
        video.remove();
      });
      hideCardModal(modal, opener);
      coverGrid(false);
    };
    function openProduct(id) {
      const p = products[id];
      if (!p) return;
      const { cover, available } = A.products?.[id] || {};
      const comingSoon = available === false;
      document.getElementById('modal-title').textContent = p.title;
      document.getElementById('modal-category').textContent = p.category;
      const priceEl = document.getElementById('modal-price');
      priceEl.textContent = p.price === null ? 'По запросу' : (p.price === 0 ? 'FREE' : `$${p.price}`);
      const oldEl = document.getElementById('modal-old-price');
      oldEl.textContent = p.oldPrice ? `$${p.oldPrice}` : '';
      oldEl.hidden = !p.oldPrice || comingSoon;
      document.getElementById('modal-discount').hidden = oldEl.hidden;
      document.getElementById('modal-description').textContent = p.description || p.short;
      const note = document.getElementById('modal-note');
      note.textContent = p.note || '';
      note.hidden = !p.note;
      const features = document.getElementById('modal-features');
      const tags = document.getElementById('modal-tags');
      features.parentElement.hidden = !p.features?.length;
      tags.parentElement.hidden = !p.tags?.length;
      features.innerHTML = (p.features || []).map(f => `<li>${f}</li>`).join('');
      tags.innerHTML = (p.tags || []).map(t => `<span>${t}</span>`).join('');
      const media = document.getElementById('modal-cover');
      media.querySelector('.pack-art')?.remove();
      setModalCover(media, cover);
      if (!cover) media.insertAdjacentHTML('beforeend', productArtwork(id));
      showWorkflow(id);
      const runsS = document.getElementById('modal-runs-section');
      const runsP = document.getElementById('modal-runs');
      if (p.runs) { runsS.style.display = ''; runsP.textContent = p.runs; } else { runsS.style.display = 'none'; }
      const forS = document.getElementById('modal-for-section');
      const forP = document.getElementById('modal-for');
      if (p.forWhom) { forS.style.display = ''; forP.textContent = p.forWhom; } else { forS.style.display = 'none'; }
      const accS = document.getElementById('modal-access-section');
      const accP = document.getElementById('modal-access');
      if (p.access && !comingSoon) { accS.style.display = ''; accP.textContent = p.access; } else { accS.style.display = 'none'; }
      const notify = document.getElementById('modal-notify');
      notify.href = TELEGRAM_URL;
      notify.firstChild.textContent = comingSoon ? 'Скоро · Узнать первым ' : 'Обсудить в Telegram ';
      notify.hidden = !comingSoon && !p.telegramOnly;
      document.getElementById('modal-order').hidden = !notify.hidden;
      modal.querySelector('.pricing-footnote-sec').hidden = p.price === null;
      const buyBtn = document.getElementById('modal-buy');
      const trustBadge = document.getElementById('modal-trust-badge');
      if (buyBtn) {
        if (p.price === null) {
          buyBtn.innerHTML = 'Написать в Telegram <span>→</span>';
          buyBtn.dataset.action = 'telegram';
          if (trustBadge) trustBadge.style.display = 'none';
        } else {
          buyBtn.innerHTML = 'Оплатить криптой <span>→</span>';
          buyBtn.dataset.action = 'buy';
          if (trustBadge) trustBadge.style.display = 'flex';
        }
      }
      coverGrid(true);
      showCardModal(modal);
    }
    document.addEventListener('click', e => {
      const card = e.target.closest('[data-product-open]');
      if (!card) return;
      opener = card;
      openProduct(card.dataset.productOpen);
    });
    modal.querySelectorAll('[data-modal-close]').forEach(el => el.addEventListener('click', close));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('is-open')) close(); });
    const buyBtn = document.getElementById('modal-buy');
    if (buyBtn) {
      buyBtn.addEventListener('click', async () => {
        // Telegram action
        if (buyBtn.closest('[hidden]')) return;
        if (buyBtn.dataset.action === 'telegram') {
          window.open(TELEGRAM_URL, '_blank');
          return;
        }
        const title = document.getElementById('modal-title').textContent;
        const prod = Object.values(products).find(p => p.title === title);
        if (!prod) return;
        if (prod.price === 0) { close(); document.querySelector('#inquiry')?.scrollIntoView({ behavior: 'smooth' }); return; }
        buyBtn.disabled = true; buyBtn.innerHTML = 'Создаём платёж... <span class="spinner"></span>';
        
        const apiIdMap = {
          'higgsfield': 'higgsfield_course',
          'animator1': 'animator_v1',
          'animator21': 'animator_v21',
          'xmode': 'xmode_v21',
          'community': 'private_community',
          'fansly': 'fansly_bundle'
        };
        const itemId = apiIdMap[prod.id] || prod.id;

        try {
          const res = await fetch('/api/create-payment', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ item_id: itemId })
          });
          const data = await res.json();
          if (data.success && data.url) { window.location.href = data.url; }
          else { showToast('Не получилось создать счёт, напиши в Telegram @Pravaka'); }
        } catch (err) { showToast('Не получилось создать счёт, напиши в Telegram @Pravaka'); }
        finally { buyBtn.disabled = false; buyBtn.innerHTML = 'Оплатить криптой <span>→</span>'; }
      });
    }
  }

  /* ================================================================
     TASK 3 — RENDER SERVICES (index.html)
     ================================================================ */
  function serviceCover(id) {
    const preview = A.services?.find(item => item.id === id)?.preview?.trim();
    if (preview) return `<img class="service-cover-img" src="${esc(preview)}" alt="" loading="lazy" />`;
    if (!document.getElementById('service-' + id)) return '';
    return `<svg class="service-schematic" viewBox="0 0 240 144" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
      <use href="#service-guides"/>
      <use href="#service-${id}"/>
    </svg>`;
  }

  function renderServices() {
    const grid = document.getElementById('services-grid');
    if (!grid) return;
    // Native lazy loading can request several large covers far below the first screen.
    const delayed = new Set((A.services || []).filter(item => item.preview?.trim()).map(item => item.id));
    grid.innerHTML = serviceOrder.map(id => {
      const s = services[id];
      if (!s) return '';
      const tags = (s.tags || []).slice(0, 3).map(t => `<span class="product-card__tag">${t}</span>`).join('');
      return `<article class="product-card${s.telegramOnly ? ' service-contact' : ''}" role="button" tabindex="0" aria-haspopup="dialog" data-service-open="${s.id}">
        <div class="product-card__cover service-cover-bg">
          ${delayed.has(id) ? '' : serviceCover(id)}
          ${s.cardTitle ? `<div class="service-cover-title">${s.cardTitle}</div>` : ''}
        </div>
        <div class="product-card__body">
          <h3 style="font-family:var(--font-display);font-size:16px;text-transform:uppercase;margin-bottom:6px">${s.title}</h3>
          <p class="product-card__short">${s.short || s.description}</p>
          ${tags ? `<div class="product-card__tags">${tags}</div>` : ''}
          <div class="svc-card-price">${s.cardPrice}</div>
          <div class="product-card__cta">Подробнее →</div>
        </div>
      </article>`;
    }).join('');
    const covers = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        covers.unobserve(target);
        const cover = target.querySelector('.service-cover-bg');
        cover.insertAdjacentHTML('afterbegin', serviceCover(target.dataset.serviceOpen));
      }
    }, { rootMargin: '420px 0px' });
    grid.querySelectorAll('[data-service-open]').forEach(card => {
      if (delayed.has(card.dataset.serviceOpen)) covers.observe(card);
    });
  }

  /* === BEFORE / AFTER: portfolio and 360° service === */
  const comparisons = Array.isArray(A.beforeAfter) ? A.beforeAfter.filter(pair =>
    [pair?.before, pair?.after].every(src => typeof src === 'string' && src.trim())
  ) : [];

  function showComparison(host, pairs, onBroken) {
    host.querySelector(':scope > .comparison')?.remove();
    if (!pairs.length) return;

    const figure = document.createElement('figure');
    figure.className = 'comparison';
    figure.innerHTML = `
      <div class="comparison__stage">
        <div class="comparison__before"><span>До · Blender</span></div>
        <div class="comparison__after"><span>После · AI</span></div>
        <input type="range" min="0" max="100" value="50" step="1">
        <div class="comparison__divider" aria-hidden="true">
          <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M18 16l-6 6 6 6m8-12 6 6-6 6"/>
          </svg>
        </div>
      </div>
      <figcaption>
        <div aria-live="polite" aria-atomic="true"><span></span><strong></strong></div>
        <div class="comparison__nav">
          <button type="button" aria-label="Предыдущее сравнение">←</button>
          <button type="button" aria-label="Следующее сравнение">→</button>
        </div>
      </figcaption>`;
    const stage = figure.querySelector('.comparison__stage');
    const range = stage.querySelector('input');
    const nav = figure.querySelector('.comparison__nav');
    let index = 0;

    function split() {
      stage.style.setProperty('--split', range.value + '%');
      range.setAttribute('aria-valuetext', `Blender — ${range.value}%, AI — ${100 - range.value}%`);
    }

    function display() {
      const pair = pairs[index];
      const title = String(pair.title || '').trim() || 'До и после';
      const meta = [pair.category, pairs.length > 1 ? `${index + 1} / ${pairs.length}` : ''].filter(Boolean);
      figure.querySelector('figcaption span').textContent = meta.join(' · ');
      figure.querySelector('strong').textContent = title;
      nav.hidden = pairs.length < 2;
      range.setAttribute('aria-label', `${title}. Сравнить сцену Blender и готовый AI-кадр`);
      range.value = 50;
      split();

      // Separate image elements prevent a late error from changing a newer pair.
      stage.classList.remove('is-ready');
      let loaded = 0;
      for (const side of ['before', 'after']) {
        const layer = stage.querySelector('.comparison__' + side);
        const image = new Image();
        image.alt = title + (side === 'before' ? ' — сцена Blender' : ' — готовый AI-кадр');
        image.loading = 'lazy';
        image.decoding = 'async';
        image.draggable = false;
        image.onload = () => {
          if (image.isConnected && ++loaded === 2) stage.classList.add('is-ready');
        };
        image.onerror = () => {
          if (!image.isConnected) return;
          if (onBroken) return onBroken(pair);
          pairs = pairs.filter(item => item !== pair);
          if (!pairs.length) return figure.remove();
          index %= pairs.length;
          display();
        };
        layer.querySelector('img')?.remove();
        layer.prepend(image);
        image.src = pair[side].trim();
      }
    }

    range.addEventListener('input', split);
    nav.querySelectorAll('button').forEach((button, i) => {
      button.addEventListener('click', () => {
        index = (index + (i ? 1 : -1) + pairs.length) % pairs.length;
        display();
      });
    });
    host.prepend(figure);
    display();
  }

  /* === SERVICE MODAL (index.html) === */
  function initServiceModal() {
    const modal = document.getElementById('service-modal');
    if (!modal) return;
    let opener;
    const close = () => hideCardModal(modal, opener);
    function openService(id) {
      const s = services[id];
      if (!s) return;
      const cover = document.getElementById('svc-modal-cover');
      cover.querySelector('img, svg')?.remove();
      cover.insertAdjacentHTML('beforeend', serviceCover(id));
      showComparison(cover.parentElement, id === 'orbit' ? comparisons : []);
      document.getElementById('svc-modal-title').textContent = s.title;
      document.getElementById('svc-modal-description').textContent = s.description;
      const features = document.getElementById('svc-modal-features');
      const tags = document.getElementById('svc-modal-tags');
      features.parentElement.hidden = !s.features?.length;
      tags.parentElement.hidden = !s.tags?.length;
      features.innerHTML = (s.features || []).map(f => `<li>${f}</li>`).join('');
      tags.innerHTML = (s.tags || []).map(t => `<span>${t}</span>`).join('');

      // Pricing block
      const pricingEl = document.getElementById('svc-modal-pricing');
      const mainBtn = document.getElementById('svc-modal-main-btn');
      if (mainBtn) mainBtn.style.display = 'none';

      if (s.telegramOnly) {
        pricingEl.innerHTML = `
          <div class="service-contact-price">${s.cardPrice}</div>
          <a class="btn btn--primary btn--full" href="${TELEGRAM_URL}" target="_blank" rel="noopener">Обсудить в Telegram <span aria-hidden="true">→</span></a>
        `;
      } else if (pricingEl && s.pricing) {
        let html = '';
        if (s.id === 'avatars') {
          html = `
            <div class="svc-modal-variants">
              <div class="pricing-variant">
                <div class="pricing-variant__head">
                  <span class="pricing-variant__name">Вариант 1 — ${s.pricing[0].title}</span>
                  <span class="pricing-variant__price">${s.pricing[0].price}</span>
                </div>
                <p class="pricing-variant__desc">${s.pricing[0].desc}</p>
                <div class="pricing-variant__action" style="margin-top: 16px;">
                  <button class="btn btn--primary btn--full svc-pay-btn" data-item-id="avatar_basic" data-base-price="55" data-qty="1">Оплатить $55 <span>→</span></button>
                </div>
              </div>
              <div class="pricing-variant">
                <div class="pricing-variant__head">
                  <span class="pricing-variant__name">Вариант 2 — ${s.pricing[1].title}</span>
                  <span class="pricing-variant__price">${s.pricing[1].price}</span>
                </div>
                <p class="pricing-variant__desc">${s.pricing[1].desc}</p>
                <div class="pricing-variant__action" style="margin-top: 16px;">
                  <button class="btn btn--primary btn--full svc-pay-btn" data-item-id="avatar_lora" data-base-price="100" data-qty="1">Оплатить $100 <span>→</span></button>
                </div>
              </div>
            </div>
            <p class="pricing-note">${s.pricingNote}</p>
            <p class="pricing-disclaimer">Точный расчёт — после брифа. Минимальный заказ — $70.</p>
            <div class="pricing-footnote-sec">Оплата cryptocurrency через Cryptomus. Доступ выдаётся вручную в Telegram после оплаты.</div>
          `;
        } else if (s.id === 'video') {
          html = `
            <div class="duration-selector-wrap" style="margin-bottom: 20px; display: flex; align-items: center; gap: 12px;">
              <label for="duration-select-video" style="font-family: var(--font-mono); font-size: 12px; color: var(--muted); text-transform: uppercase;">Длительность ролика:</label>
              <select id="duration-select-video" class="duration-select" style="background: var(--surface); border: 1px solid var(--line); color: var(--ink); padding: 6px 12px; border-radius: 6px; font-family: var(--font-mono);">
                <option value="1">15 сек</option>
                <option value="2">30 сек</option>
                <option value="3">45 сек</option>
                <option value="4">60 сек</option>
                <option value="6">90 сек</option>
                <option value="8">120 сек</option>
              </select>
            </div>
            <div class="svc-modal-variants">
              <div class="pricing-variant">
                <div class="pricing-variant__head">
                  <span class="pricing-variant__name">Вариант 1 — ${s.pricing[0].title}</span>
                  <span class="pricing-variant__price" id="price-val-video-gen">$35</span>
                </div>
                <p class="pricing-variant__desc">${s.pricing[0].desc}</p>
                <div class="pricing-variant__action" style="margin-top: 16px;">
                  <button class="btn btn--primary btn--full svc-pay-btn" id="pay-btn-video-gen" data-item-id="video_gen_15s" data-base-price="35" data-qty="1">Оплатить $35 <span>→</span></button>
                </div>
              </div>
              <div class="pricing-variant">
                <div class="pricing-variant__head">
                  <span class="pricing-variant__name">Вариант 2 — ${s.pricing[1].title}</span>
                  <span class="pricing-variant__price" id="price-val-video-turnkey">$50</span>
                </div>
                <p class="pricing-variant__desc">${s.pricing[1].desc}</p>
                <div class="pricing-variant__action" style="margin-top: 16px;">
                  <button class="btn btn--primary btn--full svc-pay-btn" id="pay-btn-video-turnkey" data-item-id="video_turnkey_15s" data-base-price="50" data-qty="1">Оплатить $50 <span>→</span></button>
                </div>
              </div>
            </div>
            <p class="pricing-disclaimer">Точный расчёт — после брифа. Минимальный заказ — $70.</p>
            <div class="pricing-footnote-sec">Оплата криптовалютой через Cryptomus. Доступ выдаётся вручную в Telegram после оплаты.</div>
          `;
        } else if (s.id === 'lipsync') {
          html = `
            <div class="duration-selector-wrap" style="margin-bottom: 20px; display: flex; align-items: center; gap: 12px;">
              <label for="duration-select-lipsync" style="font-family: var(--font-mono); font-size: 12px; color: var(--muted); text-transform: uppercase;">Длительность ролика:</label>
              <select id="duration-select-lipsync" class="duration-select" style="background: var(--surface); border: 1px solid var(--line); color: var(--ink); padding: 6px 12px; border-radius: 6px; font-family: var(--font-mono);">
                <option value="1">15 сек</option>
                <option value="2">30 сек</option>
                <option value="3">45 сек</option>
                <option value="4">60 сек</option>
                <option value="6">90 сек</option>
                <option value="8">120 сек</option>
              </select>
            </div>
            <div class="svc-modal-variants">
              <div class="pricing-variant">
                <div class="pricing-variant__head">
                  <span class="pricing-variant__name">${s.pricing[0].title}</span>
                  <span class="pricing-variant__price" id="price-val-lipsync">$30</span>
                </div>
                <p class="pricing-variant__desc">${s.pricing[0].desc}</p>
                <div class="pricing-variant__action" style="margin-top: 16px;">
                  <button class="btn btn--primary btn--full svc-pay-btn" id="pay-btn-lipsync" data-item-id="lipsync_15s" data-base-price="30" data-qty="1">Оплатить $30 <span>→</span></button>
                </div>
              </div>
            </div>
            <p class="pricing-disclaimer">Точный расчёт — после брифа. Минимальный заказ — $70.</p>
            <div class="pricing-footnote-sec">Оплата криптовалютой через Cryptomus. Доступ выдаётся вручную в Telegram после оплаты.</div>
          `;
        } else {
          html = `
            <div class="pricing-variant">
              <p class="pricing-variant__desc" style="margin-top:0">${s.pricing[0].desc}</p>
              <div class="pricing-variant__action" style="margin-top: 16px;">
                <a class="btn btn--primary btn--full" href="https://t.me/Pravaka" target="_blank" rel="noopener">Обсудить в Telegram <span>→</span></a>
              </div>
            </div>
            <p class="pricing-disclaimer">Финальная стоимость согласовывается индивидуально.</p>
          `;
        }
        pricingEl.innerHTML = html;

        // Dynamic select updates
        const select = pricingEl.querySelector('.duration-select');
        if (select) {
          select.addEventListener('change', () => {
            const qty = parseInt(select.value, 10) || 1;
            pricingEl.querySelectorAll('.svc-pay-btn').forEach(btn => {
              const basePrice = parseInt(btn.dataset.basePrice, 10);
              const total = basePrice * qty;
              btn.dataset.qty = qty;
              btn.innerHTML = `Оплатить $${total} <span>→</span>`;
              
              if (btn.id === 'pay-btn-video-gen') {
                document.getElementById('price-val-video-gen').textContent = `$${total}`;
              } else if (btn.id === 'pay-btn-video-turnkey') {
                document.getElementById('price-val-video-turnkey').textContent = `$${total}`;
              } else if (btn.id === 'pay-btn-lipsync') {
                document.getElementById('price-val-lipsync').textContent = `$${total}`;
              }
            });
          });
        }
      }

      showCardModal(modal);
      // GSAP entrance
      if (typeof gsap !== 'undefined' && window.location.protocol !== 'file:' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const dialog = modal.querySelector('.modal__dialog');
        gsap.fromTo(dialog, { scale: 0.92, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: 'power3.out' });
        gsap.fromTo(modal.querySelectorAll('.modal__section, .modal__content h2, .modal__content .btn'), { y: 20, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06, duration: 0.4, ease: 'power3.out', delay: 0.15 });
      }
    }
    document.addEventListener('click', e => {
      const card = e.target.closest('[data-service-open]');
      if (!card) return;
      opener = card;
      openService(card.dataset.serviceOpen);
    });
    modal.querySelectorAll('[data-modal-close]').forEach(el => el.addEventListener('click', close));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('is-open')) close(); });

    // Delegate service pay button click
    document.addEventListener('click', async e => {
      const payBtn = e.target.closest('.svc-pay-btn');
      if (payBtn) {
        const itemId = payBtn.dataset.itemId;
        const qty = parseInt(payBtn.dataset.qty || 1, 10);
        
        payBtn.disabled = true;
        const originalHTML = payBtn.innerHTML;
        payBtn.innerHTML = 'Создаём платёж... <span class="spinner"></span>';
        
        try {
          const res = await fetch('/api/create-payment', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ item_id: itemId, qty })
          });
          const data = await res.json();
          if (data.success && data.url) {
            window.location.href = data.url;
          } else {
            showToast('Не получилось создать счёт, напиши в Telegram @Pravaka');
          }
        } catch (err) {
          showToast('Не получилось создать счёт, напиши в Telegram @Pravaka');
        } finally {
          payBtn.disabled = false;
          payBtn.innerHTML = originalHTML;
        }
      }
    });
  }

  /* === PROJECT ESTIMATE — local preview and an unsent Telegram draft === */
  function initCalculator() {
    const panel = document.getElementById('calculator');
    if (!panel) return;

    const service = panel.querySelector('#calc-service');
    const options = panel.querySelector('#calc-options');
    const volume = panel.querySelector('#calc-volume');
    const quantity = panel.querySelector('#calc-qty');
    const rate = panel.querySelector('#calc-rate');
    const error = panel.querySelector('#calc-error');
    const total = panel.querySelector('#calc-total');
    const trial = panel.querySelector('#calc-trial');
    const brief = panel.querySelector('#calc-brief');
    const contact = brief.href;
    const minimum = Number(panel.querySelector('#calc-minimum').textContent);
    const [minus, plus] = volume.querySelectorAll('button');
    const labels = {
      avatars: 'Количество персонажей', banners: 'Количество макетов',
      show: 'Количество проектов', orbit: 'Количество роликов',
      facades: 'Количество пакетов', trailers: 'Количество трейлеров',
      subscription: 'Количество месяцев'
    };

    for (const id of serviceOrder) {
      const item = services[id];
      service.add(new Option(item.title, id));
    }
    service.value = 'video';

    function update() {
      const item = services[service.value];
      const index = Number(options.querySelector(':checked')?.value || 0);
      const variant = options.hidden ? null : item.pricing[index];
      const single = item.id === 'trial';
      const label = volume.querySelector('label').textContent;
      // Read the displayed card rate, or the selected upgrade in the same price list.
      const price = index ? variant.price : item.cardPrice;
      const amount = Number(price.match(/\$(\d+)(?=\s|$)/)?.[1]);
      const step = Number(quantity.step);
      const value = single ? 1 : quantity.valueAsNumber;
      const cost = amount * (value / step);
      const valid = (single || quantity.validity.valid) && Number.isSafeInteger(cost) && cost > 0;

      rate.textContent = price;
      minus.disabled = !Number.isFinite(value) || value <= step;
      quantity.setAttribute('aria-invalid', String(!valid));
      error.textContent = valid ? '' : step > 1
        ? `Укажи длительность с шагом ${step} сек.`
        : 'Укажи целое количество от 1.';
      if (!valid) {
        total.textContent = '—';
        brief.removeAttribute('href');
        brief.setAttribute('aria-disabled', 'true');
        return;
      }

      total.textContent = single ? item.cardPrice : `от $${Math.max(minimum, cost)}`;
      const lines = [
        'Привет! Хочу обсудить проект в DURDOM.',
        item.title,
        variant?.title,
        !single && (step > 1 ? `Длительность — ${value} сек.` : `${label} — ${value}`),
        `Ориентир — ${total.textContent}.`,
        'Задача и сроки — '
      ];
      const url = new URL(contact);
      url.searchParams.set('text', lines.filter(Boolean).join('\n'));
      brief.href = url.href;
      brief.removeAttribute('aria-disabled');
    }

    function selectService() {
      const item = services[service.value];
      service.nextElementSibling.textContent = item.title;
      const seconds = Number(item.cardPrice.match(/\/\s*(\d+)\s*сек/)?.[1]);
      const step = seconds || 1;
      const single = item.id === 'trial';
      const choices = options.querySelector('.calc-options');
      choices.replaceChildren();
      options.hidden = !(item.pricing?.length > 1);
      if (!options.hidden) {
        item.pricing.forEach((variant, i) => {
          const option = document.createElement('label');
          const radio = document.createElement('input');
          radio.type = 'radio';
          radio.name = 'calc-variant';
          radio.value = i;
          radio.checked = i === 0;
          option.append(radio, variant.title);
          choices.append(option);
        });
      }
      volume.hidden = single;
      trial.hidden = !single;
      trial.textContent = single ? item.description : '';
      panel.querySelector('#calc-exception').hidden = !single;
      volume.querySelector('label').textContent = seconds ? 'Длительность, сек' : labels[item.id] || 'Количество';
      quantity.min = quantity.step = step;
      quantity.value = seconds ? step * 2 : 1;
      update();
    }

    service.addEventListener('change', selectService);
    options.addEventListener('change', update);
    quantity.addEventListener('input', update);
    for (const button of [minus, plus]) {
      button.addEventListener('click', () => {
        quantity.stepUp(Number(button.dataset.step));
        update();
      });
    }
    selectService();
    panel.hidden = false;
  }

  /* === LEAD FORM === */
  function initLeadForm() {
    const form = document.getElementById('inquiry-form');
    if (!form) return;
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const status = document.getElementById('form-status');
      const submitText = document.getElementById('submit-text');
      const data = { name: form.name.value, telegram: form.telegram.value, product: form.product.value, message: form.message.value };
      submitText.textContent = 'Отправка...';
      try {
        const res = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
        if (res.ok) { status.textContent = '✓ Заявка отправлена!'; status.className = 'form-status success'; form.reset(); }
        else { status.textContent = 'Ошибка. Попробуйте позже.'; status.className = 'form-status error'; }
      } catch { status.textContent = 'Ошибка сети.'; status.className = 'form-status error'; }
      finally { submitText.textContent = 'Отправить заявку'; }
    });
  }

  function initReveal() {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.05, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
  }

  // Leave the comparison and category controls in normal document flow.
  function pinWorks(grid, cards) {
    if (!canAnimatePointer() || !window.gsap || !window.ScrollTrigger) return;
    const visible = cards.filter(card => !card.hidden);
    if (visible.length < 3) return;

    gsap.registerPlugin(ScrollTrigger);
    const viewport = document.createElement('div');
    const track = document.createElement('div');
    viewport.className = 'works-viewport';
    track.className = 'works-track';
    grid.classList.add('is-horizontal');
    grid.append(viewport);
    viewport.append(track);
    track.append(...cards);

    // Layout offsets ignore the hovered card's tilt and the track's current transform.
    const last = visible[visible.length - 1];
    const distance = () => last.offsetLeft + last.offsetWidth - track.clientWidth;
    const tween = gsap.to(track, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        id: 'works-track',
        // Rebuilt filters must refresh after the anatomy pin and before sections below.
        refreshPriority: .5,
        trigger: viewport,
        pin: true,
        start: 'center 54%',
        end: () => '+=' + distance(),
        scrub: true,
        invalidateOnRefresh: true
      }
    });

    // Tab and Shift+Tab must be able to reach cards outside the clipped viewport.
    track.addEventListener('focusin', event => {
      const card = event.target.closest('.showreel-card:focus-visible');
      if (!card) return;
      const bounds = viewport.getBoundingClientRect();
      const rect = card.getBoundingClientRect();
      if (rect.left >= bounds.left && rect.right <= bounds.right) return;
      const offset = card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2;
      const left = Math.max(0, Math.min(distance(), offset));
      window.scrollTo({ top: tween.scrollTrigger.start + left, behavior: 'instant' });
    });

    return () => {
      tween.scrollTrigger.kill();
      tween.kill();
      viewport.replaceWith(...cards);
      grid.classList.remove('is-horizontal');
    };
  }

  /* === PORTFOLIO TABS === */
  function initShowreelTabs() {
    const tabs = document.querySelectorAll('.showreel-tab');
    if (!tabs.length) return;
    const grid = document.getElementById('showreel-grid') || document.getElementById('works-full-grid');
    if (!grid) return;
    const cards = [...grid.querySelectorAll('.showreel-card')];
    const limit = grid.id === 'showreel-grid' ? 6 : Infinity;
    const placeholder = grid.querySelector('.showreel-placeholder');
    let available = comparisons;
    let unpin;

    function syncLayout() {
      const focusedCard = grid.querySelector('.showreel-card:focus');
      unpin?.();
      unpin = pinWorks(grid, cards);
      window.ScrollTrigger?.refresh();
      if (focusedCard && !focusedCard.hidden) focusedCard.focus({ preventScroll: true });
    }

    if (cards.length >= 3) {
      desktopMotion.addEventListener('change', syncLayout);
      document.addEventListener('motionready', syncLayout, { once: true });
    }

    function updateTabs() {
      tabs[0].parentElement.style.display = cards.length || available.length ? 'flex' : 'none';
      if (placeholder) placeholder.hidden = !!available.length;
      tabs.forEach(tab => {
        const category = tab.dataset.filter;
        tab.disabled = category !== 'all' && !cards.some(card => card.dataset.category === category)
          && !available.some(pair => pair.category === category);
      });
    }

    function applyFilter(selected) {
      const filter = selected.dataset.filter;
      tabs.forEach(tab => {
        tab.classList.toggle('is-active', tab === selected);
        tab.setAttribute('aria-pressed', tab === selected);
      });
      const matches = available.filter(pair => filter === 'all' || pair.category === filter);
      showComparison(grid, matches, broken => {
        available = available.filter(pair => pair !== broken);
        updateTabs();
        applyFilter(selected.disabled ? tabs[0] : selected);
      });
      let shown = 0;
      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.hidden = !match || shown >= limit;
        if (!card.hidden) shown++;
        else card.querySelector('video')?.pause();
      });
      syncLayout();
    }
    tabs.forEach(tab => {
      tab.setAttribute('aria-controls', grid.id);
      tab.addEventListener('click', () => applyFilter(tab));
    });
    updateTabs();
    if (cards.length || available.length) applyFilter(tabs[0]);
  }

  /* === RENDER WORKS FROM ASSETS === */
  const esc = str => String(str || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  function renderWorks() {
    const previewGrid = document.getElementById('showreel-grid');
    const fullGrid = document.getElementById('works-full-grid');
    const featuredCase = document.getElementById('featured-case');
    const works = Array.isArray(A.works)
      ? A.works.filter(w => w && [w.poster, w.video, w.src].some(src => typeof src === 'string' && src.trim()))
      : [];

    // OG Buda featured case
    if (featuredCase && A.ogBuda && A.ogBuda.video) {
      const og = A.ogBuda;
      featuredCase.innerHTML = `<div class="featured-card" id="og-buda-card">
        <div class="featured-card__video">
          <video src="${og.video}" muted loop playsinline preload="metadata" ${og.poster ? `poster="${og.poster}"` : ''}></video>
          <div class="featured-card__play"><span>▶</span></div>
        </div>
        <div class="featured-card__info">
          <div class="section-label">FEATURED</div>
          <h3>${og.title || 'OG Buda'}</h3>
          <p>AI-визуал для артиста. Click to play со звуком.</p>
        </div>
      </div>`;
      const card = document.getElementById('og-buda-card');
      const vid = card?.querySelector('video');
      if (card && vid) {
        card.addEventListener('mouseenter', () => { vid.play().catch(() => {}); });
        card.addEventListener('mouseleave', () => vid.pause());
        card.addEventListener('click', () => {
          const lb = document.getElementById('photo-lightbox');
          if (!lb) return;
          const lbImg = lb.querySelector('img');
          if (lbImg) lbImg.style.display = 'none';
          let lbVid = lb.querySelector('video');
          if (!lbVid) { lbVid = document.createElement('video'); lbVid.className = 'lightbox-video'; lbVid.controls = true; lbVid.playsInline = true; lb.insertBefore(lbVid, lb.querySelector('.photo-lightbox__close')?.nextSibling); }
          lbVid.src = og.video; lbVid.muted = false; lbVid.style.display = 'block';
          lb.classList.add('is-open'); document.body.style.overflow = 'hidden';
          lbVid.play().catch(() => {});
        });
      }
    } else if (featuredCase) { featuredCase.innerHTML = ''; }
    function renderGrid(grid) {
      if (!grid) return;
      if (!works.length) {
        // Keep the portfolio page's existing inquiry link in the empty state.
        if (grid.querySelector('.showreel-placeholder')) return;
        grid.innerHTML = `<div class="showreel-placeholder reveal is-visible"><div class="section-label">СКОРО</div><p>Кейсы обновляются</p></div>`;
        return;
      }
      grid.innerHTML = works.map(w => {
        const cat = esc(w.category || w.tag || 'all');
        const title = esc(w.title);
        const videoSrc = w.video?.trim() || (w.type === 'video' ? w.src?.trim() : '');
        const posterSrc = w.poster?.trim() || (w.type !== 'video' ? w.src?.trim() : '');
        const mediaHtml = posterSrc
          ? `<img src="${esc(posterSrc)}" alt="${title || 'Кейс'}" loading="lazy" />`
          : (videoSrc ? `<video src="${esc(videoSrc)}" muted loop playsinline preload="metadata"></video>` : '');
        return `<div class="showreel-card" role="button" tabindex="0" aria-haspopup="dialog" data-category="${cat}"${videoSrc ? ` data-video="${esc(videoSrc)}"` : ''}>
          ${mediaHtml}
          ${videoSrc ? '<div class="showreel-card__play"><span>▶</span></div>' : ''}
          <div class="showreel-card__overlay"><span>${cat !== 'all' ? cat : ''}</span><p>${title}</p></div>
        </div>`;
      }).join('');
    }
    renderGrid(previewGrid);
    renderGrid(fullGrid);

    // Google Drive previews from assets.js (Task 4)
    document.querySelectorAll('.drive-card').forEach(el => {
      const isPhoto = el.id === 'drive-photo';
      const previewUrl = isPhoto ? A.portfolioLinks?.photo?.preview : A.portfolioLinks?.video?.preview;
      if (previewUrl) {
        const previewEl = el.querySelector('.drive-card__preview');
        if (previewEl && !previewEl.querySelector('img')) {
          const img = document.createElement('img');
          img.src = previewUrl;
          img.alt = isPhoto ? 'Фото архив' : 'Видео архив';
          img.loading = 'lazy';
          previewEl.insertBefore(img, previewEl.firstChild);
        }
      }
    });
  }

  /* === RENDER REVIEWS FROM ASSETS === */
  function renderReviews() {
    const section = document.getElementById('reviews');
    const divider = document.getElementById('reviews-divider');
    const slider = document.getElementById('reviews-slider');
    if (!section || !slider) return;
    const reviews = Array.isArray(A.reviews) ? A.reviews.filter(r => r?.name?.trim() && r.text?.trim()) : [];
    if (!reviews.length) {
      section.style.display = 'none';
      if (divider) divider.style.display = 'none';
      return;
    }
    section.style.display = '';
    if (divider) divider.style.display = '';
    slider.innerHTML = reviews.map(r => {
      const name = String(r.name || '').trim();
      const initials = name.split(/\s+/).map(p => p[0] || '').join('').slice(0, 2).toUpperCase() || '?';
      const avatarHtml = r.avatar?.trim()
        ? `<img class="review-card__avatar" src="${esc(r.avatar)}" alt="${esc(name)}" loading="lazy" />`
        : `<div class="review-card__avatar review-card__avatar--initials" aria-hidden="true">${esc(initials)}</div>`;
      const sourceHtml = r.source ? `<div class="review-card__source">${esc(r.source)}</div>` : '';
      return `<article class="review-card">
        <div class="review-card__header">
          ${avatarHtml}
          <div>
            <div class="review-card__name">${esc(name)}</div>
            ${r.role ? `<div class="review-card__role">${esc(r.role)}</div>` : ''}
          </div>
        </div>
        <div class="review-card__text">${esc(r.text)}</div>
        ${sourceHtml}
      </article>`;
    }).join('');
  }

  /* === RENDER ARSENAL DYNAMIC MEDIA === */
  function renderArsenalGallery() {
    const gallery = A.arsenalGallery;
    if (!gallery) return;
    for (const kind of ['photos', 'videos']) {
      const video = kind === 'videos';
      const grid = document.getElementById(video ? 'arsenal-video-grid' : 'arsenal-media-grid');
      if (!grid) continue;
      const sources = (gallery[kind] || []).filter(src => src?.trim());
      grid.parentElement.hidden = !sources.length;
      grid.innerHTML = sources.map((src, i) => {
        const label = video ? 'Animator' : 'X-MODE';
        const media = video
          ? `<span class="play-icon" aria-hidden="true">▶</span>`
          : `<img src="${esc(src)}" alt="${label}" loading="lazy" />`;
        return `<button type="button" class="nsfw-card nsfw-blur${video ? ' video-card' : ''}" ${video ? `data-video="${esc(src)}"` : ''} aria-label="Показать ${label} ${i+1}, 18+" aria-expanded="false">
          ${media}
          <span class="nsfw-overlay" aria-hidden="true">
            <svg class="nsfw-eye" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12Z"/><circle cx="12" cy="12" r="3"/><path d="M2 2l20 20"/>
            </svg>
            <span>NSFW 18+</span>
          </span><b>${label}</b>
        </button>`;
      }).join('');
    }
  }

  function renderArsenalDynamic() {
    const grid = document.getElementById('arsenal-dynamic-grid');
    if (!grid) return;
    const media = (A.arsenalMedia || []).filter(m => m?.src?.trim());
    if (!media.length) return;
    grid.innerHTML = '<h3 style="grid-column:1/-1;margin-bottom:8px">Дополнительное портфолио</h3>' +
      media.map(m => {
        if (m.nsfw) {
          return `<div class="nsfw-card nsfw-blur"><img src="${m.src}" alt="${m.title || ''}" loading="lazy" /><div class="nsfw-overlay"><svg class="nsfw-eye" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/><line x1="1" y1="1" x2="23" y2="23"/></svg><span>NSFW 18+</span></div><b>${m.title || ''}</b></div>`;
        }
        if (m.type === 'video') {
          return `<div class="nsfw-card video-card"><video src="${m.src}" muted loop playsinline preload="metadata"></video><div class="video-scanline"></div><span class="play-icon">▶</span><b>${m.title || ''}</b></div>`;
        }
        return `<div class="nsfw-card"><img src="${m.src}" alt="${m.title || ''}" loading="lazy" /><b>${m.title || ''}</b></div>`;
      }).join('');
  }

  /* === REVIEWS SLIDER === */
  function initReviewsSlider() {
    const slider = document.getElementById('reviews-slider');
    const prev = document.getElementById('reviews-prev');
    const next = document.getElementById('reviews-next');
    if (!slider) return;
    const scrollAmount = () => { const card = slider.querySelector('.review-card'); return card ? card.offsetWidth + 20 : 300; };
    prev?.addEventListener('click', () => slider.scrollBy({ left: -scrollAmount(), behavior: 'smooth' }));
    next?.addEventListener('click', () => slider.scrollBy({ left: scrollAmount(), behavior: 'smooth' }));
  }

  /* === FAQ ACCORDION === */
  function initFAQ() {
    const questions = document.querySelectorAll('.faq-q');
    function toggleQuestion(btn, open) {
      btn.parentElement.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', open);
      btn.nextElementSibling.inert = !open;
    }
    questions.forEach((btn, i) => {
      const answer = btn.nextElementSibling;
      btn.id = 'faq-question-' + i;
      answer.id = 'faq-answer-' + i;
      btn.setAttribute('aria-controls', answer.id);
      answer.setAttribute('aria-labelledby', btn.id);
      toggleQuestion(btn, false);
      btn.addEventListener('click', () => {
        const expand = btn.getAttribute('aria-expanded') !== 'true';
        questions.forEach(q => toggleQuestion(q, q === btn && expand));
      });
    });
  }

  /* === PORTFOLIO MEDIA (NSFW blur + video lightbox) === */
  function initPortfolioMedia() {
    const lb = document.getElementById('photo-lightbox');
    if (!lb) return;
    const lbClose = lb.querySelector('.photo-lightbox__close');
    let opener;
    function openLightbox(src, isVideo, withSound) {
      if (!src) return;
      let lbImg = lb.querySelector('img');
      if (isVideo) {
        let vid = lb.querySelector('video');
        if (lbImg) lbImg.style.display = 'none';
        if (!vid) { vid = document.createElement('video'); vid.className = 'lightbox-video'; vid.controls = true; vid.autoplay = true; vid.playsInline = true; lb.insertBefore(vid, lbClose?.nextSibling); }
        vid.src = src; vid.muted = !withSound; vid.style.display = 'block'; vid.play().catch(() => {});
      } else {
        let vid = lb.querySelector('video'); if (vid) { vid.pause(); vid.style.display = 'none'; }
        if (!lbImg) { lbImg = document.createElement('img'); lbImg.alt = ''; lb.insertBefore(lbImg, lbClose?.nextSibling); }
        lbImg.src = src; lbImg.style.display = 'block';
      }
      lb.classList.add('is-open'); document.body.style.overflow = 'hidden';
      lbClose?.focus({ preventScroll: true });
    }
    function closeLightbox() {
      if (!lb.classList.contains('is-open')) return;
      lb.classList.remove('is-open');
      document.body.style.overflow = '';
      if (opener?.matches('.nsfw-blur')) {
        opener.classList.remove('revealed');
        opener.setAttribute('aria-expanded', 'false');
      }
      opener?.focus({ preventScroll: true });
      opener = null;
      let vid = lb.querySelector('video'); if (vid) { vid.pause(); vid.style.display = 'none'; }
    }
    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });
    document.querySelectorAll('.nsfw-blur').forEach(card => {
      card.addEventListener('click', () => {
        opener = card;
        if (!card.classList.contains('revealed')) {
          card.classList.add('revealed');
          card.setAttribute('aria-expanded', 'true');
          // Private clips only play in the lightbox. Reuse its single player.
          if (card.dataset.video) openLightbox(card.dataset.video, true, false);
          else if (card.matches('.video-card')) openLightbox(card.querySelector('video').src, true, false);
          return;
        }
        const vid = card.querySelector('video');
        if (vid) { vid.pause(); openLightbox(vid.src, true, false); return; }
        const img = card.querySelector('img');
        if (img) openLightbox(img.src, false, false);
      });
    });
    document.querySelectorAll('.video-card').forEach(card => {
      const video = card.querySelector('video');
      if (!video) return;
      card.addEventListener('mouseenter', () => {
        if (card.matches('.nsfw-blur:not(.revealed)') || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        video.play().catch(() => {});
        card.classList.add('is-playing');
      });
      card.addEventListener('mouseleave', () => { video.pause(); card.classList.remove('is-playing'); });
      if (!card.classList.contains('nsfw-blur')) {
        card.addEventListener('click', () => { opener = card; openLightbox(video.src, true, false); });
      }
    });
    document.querySelectorAll('.showreel-card').forEach(card => {
      card.addEventListener('click', () => {
        opener = card;
        const videoAttr = card.dataset.video;
        const vid = card.querySelector('video');
        const img = card.querySelector('img');
        vid?.pause();
        if (videoAttr) openLightbox(videoAttr, true, true);
        else if (vid) openLightbox(vid.src, true, true);
        else if (img) openLightbox(img.src, false, false);
      });
      const vid = card.querySelector('video');
      if (vid) {
        card.addEventListener('mouseenter', () => vid.play().catch(() => {}));
        card.addEventListener('mouseleave', () => vid.pause());
      }
    });
  }



  /* Desktop interaction effects share the same live motion and input checks. */
  const desktopMotion = matchMedia('(min-width: 1025px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const canAnimatePointer = () => desktopMotion.matches && !navigator.maxTouchPoints;

  function initCursorTrail() {
    if (!canAnimatePointer()) return;
    const dot = document.createElement('div');
    dot.className = 'cursor-dot';
    dot.hidden = true;
    const trail = Array.from({ length: 10 }, () => {
      const ember = document.createElement('div');
      ember.className = 'cursor-trail-particle';
      return ember;
    });
    document.body.append(dot, ...trail);
    let card, pointer, frame, lastX, lastY, next = 0;

    function releaseCard() {
      card?.style.removeProperty('--magnet');
      card = null;
    }

    function draw() {
      frame = 0;
      const { clientX: x, clientY: y, target } = pointer;
      const hovered = target.closest('.product-card, .showreel-card, .drive-card, .studio-card, .audience-card');
      if (hovered !== card) {
        releaseCard();
        card = hovered;
        // Opt into the tilt transition only after interaction, leaving GSAP entrances intact.
        card?.classList.add('is-magnetic');
      }
      if (card) {
        const box = card.getBoundingClientRect();
        const dx = 2 * (x - box.left) / box.width - 1;
        const dy = 2 * (y - box.top) / box.height - 1;
        const radius = Math.min(1, Math.hypot(dx, dy));
        card.style.setProperty('--magnet',
          `perspective(1000px) translate(${dx * 5}px, ${dy * 4}px) rotate3d(${-dy}, ${dx}, 0, ${radius * 4}deg)`);
      }

      // Reuse the sparks. The browser fades them out without a permanent animation loop.
      if (!dot.hidden && Math.hypot(x - lastX, y - lastY) >= 3) {
        const ember = trail[next++ % trail.length];
        const drift = (Math.random() - .5) * 14;
        ember.getAnimations().forEach(a => a.cancel());
        ember.animate([
          { transform: `translate(${lastX}px, ${lastY}px)`, opacity: .85 },
          { transform: `translate(${lastX + drift}px, ${lastY - 12}px) scale(.25)`, opacity: 0 }
        ], { duration: 300, easing: 'ease-out' });
      }
      dot.hidden = false;
      dot.style.transform = `translate(${x}px, ${y}px)`;
      lastX = x;
      lastY = y;
    }

    function hide() {
      cancelAnimationFrame(frame);
      frame = 0;
      dot.hidden = true;
      releaseCard();
    }
    function move(event) {
      if (event.pointerType !== 'mouse' || event.target.closest('input, textarea, select, .modal, .photo-lightbox, #showreel-overlay')) {
        hide();
        return;
      }
      pointer = event;
      if (!frame) frame = requestAnimationFrame(draw);
    }

    const events = new AbortController();
    const options = { signal: events.signal };
    document.addEventListener('pointermove', move, options);
    document.documentElement.addEventListener('pointerleave', hide, options);
    document.addEventListener('pointerdown', hide, options);
    document.addEventListener('keydown', hide, options);
    window.addEventListener('blur', hide, options);
    window.addEventListener('scroll', releaseCard, options);
    desktopMotion.addEventListener('change', () => {
      events.abort();
      hide();
      dot.remove();
      trail.forEach(ember => ember.remove());
    }, { once: true });
  }

  function initMarquee() {
    const strip = document.querySelector('.marquee');
    if (!strip) return;
    const inner = strip.querySelector('.marquee__inner');
    // Changing animation-duration mid-loop would jump to another part of the text.
    function changeSpeed(event) {
      if (event.pointerType !== 'mouse') return;
      const loop = inner.getAnimations().find(a => a.animationName === 'marquee-scroll');
      loop?.updatePlaybackRate(event.type === 'pointerenter' ? .35 : 1);
    }
    strip.addEventListener('pointerenter', changeSpeed);
    strip.addEventListener('pointerleave', changeSpeed);
  }

  // Only desktop entrances and configured frame sequences need the animation libraries.
  function initMotion() {
    const wide = matchMedia('(min-width: 769px)');
    const mobile = matchMedia('(max-width: 767px)');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let loading = false;

    function load() {
      const frames = A.anatomy?.[mobile.matches ? 'mobile' : 'desktop'];
      const sequence = document.getElementById('anatomy') && frames?.base?.trim() && frames.count > 1;
      if (loading || reduce.matches || (!wide.matches && !sequence)) return;
      loading = true;

      function ready() {
        if (!window.gsap || !window.ScrollTrigger) return;
        initSmoothScroll();
        document.dispatchEvent(new Event('motionready'));
        initGSAP();
      }

      if (window.gsap && window.ScrollTrigger) return ready();
      for (const file of ['gsap', 'ScrollTrigger']) {
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/' + file + '.min.js';
        script.async = false;
        if (file === 'ScrollTrigger') script.onload = ready;
        document.head.appendChild(script);
      }
    }
    for (const query of [wide, mobile, reduce]) query.addEventListener('change', load);
    load();
  }

  /* === GSAP ANIMATIONS === */
  // Keep one animation clock and leave touch scrolling and nested dialogs native.
  function initSmoothScroll() {
    if (!window.gsap || !window.ScrollTrigger) return;
    const overlays = document.querySelectorAll('.modal, .mobile-menu, .photo-lightbox, #showreel-overlay');
    let lenis, loading = false;
    const tick = seconds => lenis.raf(seconds * 1000);
    const syncLock = () => {
      if ([...overlays].some(el => el.matches('.is-open, [open]'))) lenis.stop();
      else lenis.start();
    };
    const observer = new MutationObserver(syncLock);

    function syncScroll() {
      if (desktopMotion.matches && !lenis && !loading) {
        if (!window.Lenis) {
          loading = true;
          const script = document.createElement('script');
          script.src = 'https://cdn.jsdelivr.net/npm/lenis@1.3.17/dist/lenis.min.js';
          script.integrity = 'sha384-4EgXbGZLDwcPHcRGrHOxm1OvumWUqhr/ts6eapdZnak6ORZAsSE3fMd0niykaSkw';
          script.crossOrigin = 'anonymous';
          script.onload = () => {
            loading = false;
            if (window.Lenis) syncScroll();
          };
          script.onerror = () => { loading = false; };
          document.head.appendChild(script);
          return;
        }
        gsap.registerPlugin(ScrollTrigger);
        lenis = new Lenis({
          autoRaf: false,
          lerp: 0.12,
          prevent: el => el.matches?.('.modal, .mobile-menu, .photo-lightbox, #showreel-overlay, textarea, select')
        });
        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
        overlays.forEach(el => observer.observe(el, { attributeFilter: ['class', 'open'] }));
        syncLock();
      } else if (!desktopMotion.matches && lenis) {
        observer.disconnect();
        gsap.ticker.remove(tick);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
        lenis = null;
      }
    }

    desktopMotion.addEventListener('change', syncScroll);
    syncScroll();
  }

  function initGSAP() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(max-width: 768px)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray('.section-head h2').forEach(el => {
      if (el.id === 'tools-heading') return;
      gsap.from(el, { y: 40, opacity: 0, duration: 0.6, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    });
    gsap.utils.toArray('.process-step').forEach((el, i) => {
      gsap.from(el, { y: 30, opacity: 0, duration: 0.6, delay: i === 0 ? 0 : i * 0.08, ease: 'power3.out',
        scrollTrigger: { trigger: el.parentElement, start: 'top 88%', once: true } });
    });
    // Service cards v2
    gsap.utils.toArray('.service-card-v2').forEach((el, i) => {
      gsap.from(el, { y: 24, opacity: 0, clearProps: 'transform', duration: 0.6, delay: i === 0 ? 0 : i * 0.06, ease: 'power3.out',
        scrollTrigger: { trigger: el.parentElement, start: 'top 88%', once: true } });
    });
    // Product cards
    gsap.utils.toArray('.product-card').forEach((el, i) => {
      const delay = Math.min(i, 2) * 0.06;
      gsap.from(el, { y: 24, opacity: 0, clearProps: 'transform', duration: 0.6, delay, ease: 'power3.out',
        scrollTrigger: { trigger: el.parentElement, start: 'top 88%', once: true } });
    });
    // Stack rows
    gsap.utils.toArray('.stack-row').forEach((el, i) => {
      gsap.from(el, { x: -24, opacity: 0, duration: 0.6, delay: i === 0 ? 0 : i * 0.06, ease: 'power3.out',
        scrollTrigger: { trigger: el.parentElement, start: 'top 88%', once: true } });
    });
    // OFM blocks
    gsap.utils.toArray('.ofm-card, .problem-col, .system-item, .audience-card').forEach((el, i) => {
      gsap.from(el, { y: 24, opacity: 0, clearProps: 'transform', duration: 0.6, delay: i === 0 ? 0 : i * 0.05, ease: 'power3.out',
        scrollTrigger: { trigger: el.parentElement, start: 'top 88%', once: true } });
    });
    // Drive cards
    gsap.utils.toArray('.drive-card').forEach((el, i) => {
      gsap.from(el, { y: 24, opacity: 0, clearProps: 'transform', duration: 0.6, delay: i === 0 ? 0 : i * 0.08, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    });
  }

  /* === INIT === */
  document.addEventListener('DOMContentLoaded', () => {
    // Canvas sizing needs the viewport and the laid-out hero. Wait for the
    // first layout instead of forcing it once here and again after rendering cards.
    const firstLayout = new ResizeObserver(() => {
      firstLayout.disconnect();
      initGlobalCanvas();
      initHeroCanvas();
    });
    firstLayout.observe(document.body);

    initNav();
    initCardKeyboard();

    // index.html specific
    initHeroVideo();
    initHeroMute();
    initShowreelOverlay();
    initStudioStats();
    initCalculator();
    renderServices();
    initServiceModal();

    // Works rendering (index preview + works.html full)
    renderWorks();
    renderReviews();

    // Arsenal page specific
    drawWorkflowArt();
    initStudioStats('arsenal-stats', A.arsenalStats);
    renderProducts();
    initModal();
    renderArsenalGallery();
    renderArsenalDynamic();

    // Shared interactive
    initLeadForm();
    initShowreelTabs();
    initReviewsSlider();
    initFAQ();
    initPortfolioMedia();

    initMarquee();
    desktopMotion.addEventListener('change', initCursorTrail);
    initCursorTrail();

    // Intersection observer reveal AFTER rendering cards
    initReveal();
    initHomeScroll();

    initMotion();
  });
})();
