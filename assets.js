// DURDOM AI STUDIO — единый конфиг медиа.
// Впиши сюда свои ссылки (Cloudinary) и пути. Пустые слоты скрываются, для работ есть заглушка.
window.DURDOM_ASSETS = {
  heroVideo:    "https://res.cloudinary.com/dxrureyha/video/upload/v1784269945/IMG_8949_oefkrw.mp4", // презентационное видео для hero (loop, muted) — Cloudinary URL
  heroVideoMobile: "https://res.cloudinary.com/dxrureyha/video/upload/c_limit,w_960,h_960,q_auto:eco/v1784269945/IMG_8949_oefkrw.mp4", // Тот же ролик для телефонов. При замене heroVideo обнови ссылку или оставь "".
  heroPoster:   "https://res.cloudinary.com/dxrureyha/video/upload/so_3,w_1440,q_auto/v1784269945/IMG_8949_oefkrw.jpg", // Кадр из heroVideo, 3-я секунда. При смене видео обновить и постер.
  heroPosterMobile: "https://res.cloudinary.com/dxrureyha/video/upload/so_3,w_768,q_auto:eco/v1784269945/IMG_8949_oefkrw.jpg", // Мобильный постер того же кадра. При замене обновить вместе с heroPoster или оставить "".
  presentation: "",                         // полный шоурил СО ЗВУКОМ (для полноэкранного оверлея)

  showreelLoop: "",    // Cloudinary MP4/WebM, немой луп 10–15 с для портфолио
  showreelPoster: "",  // Постер лупа 16:9. Если пусто, используется heroPoster.

  // Шлем из heroVideo, 1-я секунда. Можно заменить на отдельный постер или оставить "".
  anatomyPoster: "https://res.cloudinary.com/dxrureyha/video/upload/so_1,c_fill,g_center,w_960,h_540,q_auto/v1784269945/IMG_8949_oefkrw.jpg",
  // Для каждой версии вставить префикс URL до номера кадра, число кадров и расширение.
  // Пример: base заканчивается на frame_, count: 120, ext: ".webp" → frame_0001.webp … frame_0120.webp.
  // Другая нумерация: добавить start (первый номер) и pad (сколько цифр, 0 — без нулей).
  // Без кадров показываем постер и список. Без обоих материалов секция скрывается.
  anatomy: {
    desktop: { base: "", count: 0, ext: ".webp" },
    mobile:  { base: "", count: 0, ext: ".webp" }
  },

  // Только подтверждённые показатели студии. Формат записи:
  // { value: число, suffix: "единица измерения", label: "подпись" }
  studioStats: [], // Пустой список полностью скрывает блок под первым экраном.

  // Featured-кейс OG Buda (вертикаль, звук по клику)
  ogBuda: { video: "", poster: "", vertical: true, sound: true, title: "OG Buda — Dark Fantasy" },

  // Портфолио AI Studio (главная + works.html).
  // Формат: { title: "Название", category: "Авто|Продукт|Фэшн|Игры|Фасады|Кино", poster: "путь к постеру", video: "Cloudinary URL видео" }
  works: [
    // { title: "Oakley Concept", category: "Продукт", poster: "", video: "" },
  ],

  // Сравнение в портфолио и в услуге «360° обход». Только SFW, один ракурс и одинаковые пропорции.
  // before — путь или URL кадра из Blender, after — готового AI-кадра.
  // category — название фильтра портфолио, например «Авто» или «Продукт».
  // Без полных пар шторка скрыта, в окне услуги остаётся обычная обложка.
  beforeAfter: [
    // { title: "Название проекта", before: "", after: "", category: "Авто" },
  ],

  // Отзывы клиентов для главной (index.html). Если массив пуст — секция полностью скрыта.
  // Формат: { name: "Имя", role: "Роль / компания", text: "Текст отзыва", avatar: "путь или URL (необязательно)", source: "Telegram (необязательно)" }
  reviews: [
    // { name: "Реналь", role: "KOLDI", text: "Отзыв...", avatar: "", source: "Telegram" },
  ],

  // Подтверждённые показатели Арсенала: { value: число, suffix: "единица", label: "подпись" }.
  arsenalStats: [],
  workflowPoster: "workflow-mobile.webp", // Статичная версия графики Арсенала для телефона. Без файла используется canvas.

  // Арсенал. Ключи совпадают с id карточек в script.js.
  // available: false — «Скоро» и ссылка на Telegram вместо покупки.
  // cover — обложка карточки и окна. loop — URL записи экрана (MP4/WebM, 6–10 с).
  // demo — URL видео по шагам: загрузка фото, работа воркфлоу, результат.
  // Оставляй "" на месте пропущенного видео, чтобы не сдвигать подписи.
  products: {
    // Для новых позиций без обложки показывается графика каталога.
    mini_higgsfield:     { available: false, cover: "", loop: "" },
    prompt_pack_cinema:  { available: false, cover: "", loop: "" },
    prompt_pack_product: { available: false, cover: "", loop: "" },
    mini_blender_ai:     { available: false, cover: "", loop: "" },
    bundle_pro:          { available: true,  cover: "", loop: "" },
    mentorship:          { available: true,  cover: "", loop: "" },
    higgsfield:   { available: true, cover: "cover-higgsfield.webp",   loop: "" },
    animator1:    { available: true, cover: "", loop: "" }, // Обложка V1. На cover-animator.png указана V2.1.
    animator21:   { available: true, cover: "cover-animator.png",     loop: "", demo: ["", "", ""] },
    xmode:        { available: true, cover: "cover-xmode.png",        loop: "", demo: ["", "", ""] },
    community:    { available: true, cover: "cover-community.png",    loop: "" },
    fansly:       { available: true, cover: "cover-fansly.png",       loop: "" },
    verification: { available: true, cover: "cover-verification.png", loop: "" },
    consultation: { available: true, cover: "cover-consultation.png", loop: "" }
  },

  // Исходные фото X-MODE и ролики Animator для закрытой галереи 18+.
  arsenalGallery: {
    photos: ["xmode-1.jpg","xmode-2.jpg","xmode-3.jpg","xmode-4.jpg","xmode-5.jpg","xmode-6.jpg"],
    videos: [
      "https://res.cloudinary.com/dxrureyha/video/upload/v1779774787/animator-1.mp4.mp4",
      "https://res.cloudinary.com/dxrureyha/video/upload/v1779774459/animator-2.mp4.mp4",
      "https://res.cloudinary.com/dxrureyha/video/upload/v1779774364/animator-3.mp4.mp4",
      "https://res.cloudinary.com/dxrureyha/video/upload/v1779774217/animator-4.mp4.mp4",
      "https://res.cloudinary.com/dxrureyha/video/upload/v1779774210/animator-5.mp4.mp4",
      "https://res.cloudinary.com/dxrureyha/video/upload/v1779774110/animator-6.mp4.mp4"
    ]
  },

  // Арсенал / OFM медиа (arsenal.html). nsfw:true покажет плашку 18+
  arsenalMedia: [
    // { type: "image", src: "/img/arsenal-01.jpg", title: "", nsfw: false },
  ],

  // Превью услуг для карточек и окон. В preview укажи путь к обложке или URL.
  // id соответствует ключу услуги в script.js. Пустое поле оставляет оформление без фото.
  services: [
    { id: "avatars",      preview: "cover-service-avatars.png" },
    { id: "video",        preview: "cover-service-video.png" },
    { id: "banners",      preview: "cover-service-banners.png" },
    { id: "show",         preview: "cover-service-show.png" },
    { id: "lipsync",      preview: "cover-service-lipsync.png" },
    { id: "orbit",        preview: "" }, // 360° обход авто и продукта
    { id: "facades",      preview: "" }, // Медиафасады и билборды
    { id: "trailers",     preview: "" }, // Игровые трейлеры и промо
    { id: "trial",        preview: "" }, // Пробный шот
    { id: "subscription", preview: "" }  // Контент-подписка для брендов
  ],

  // Превью-изображения для карточек Google Drive в блоке портфолио (Task 4)
  portfolioLinks: {
    photo: { preview: "cover-drive-photo.webp" }, // Ссылка: ФОТО — смотреть архив
    video: { preview: "cover-drive-video.webp" }  // Ссылка: ВИДЕО — смотреть архив
  }
};

// On the Arsenal page, start the mobile hero before the shared script runs.
if (typeof document !== 'undefined' && document.getElementById('workflow-art') &&
    window.DURDOM_ASSETS.workflowPoster && window.matchMedia('(max-width: 768px)').matches) {
  const poster = document.createElement('link');
  poster.rel = 'preload';
  poster.as = 'image';
  poster.fetchPriority = 'high';
  poster.href = window.DURDOM_ASSETS.workflowPoster;
  document.head.append(poster);
}
