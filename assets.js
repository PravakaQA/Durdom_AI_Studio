// DURDOM AI STUDIO — единый конфиг медиа.
// Впиши сюда свои ссылки (Cloudinary) и пути. Пустые слоты скрываются, для работ есть заглушка.
window.DURDOM_ASSETS = {
  heroVideo:    "https://res.cloudinary.com/dxrureyha/video/upload/v1784269945/IMG_8949_oefkrw.mp4", // презентационное видео для hero (loop, muted) — Cloudinary URL
  heroPoster:   "https://res.cloudinary.com/dxrureyha/video/upload/so_3,w_1440,q_auto/v1784269945/IMG_8949_oefkrw.jpg", // Кадр из heroVideo, 3-я секунда. При смене видео обновить и постер.
  presentation: "",                         // полный шоурил СО ЗВУКОМ (для полноэкранного оверлея)

  showreelLoop: "",    // Cloudinary MP4/WebM, немой луп 10–15 с для портфолио
  showreelPoster: "",  // Постер лупа 16:9. Если пусто, используется heroPoster.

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

  // Отзывы клиентов для главной (index.html). Если массив пуст — секция полностью скрыта.
  // Формат: { name: "Имя", role: "Роль / компания", text: "Текст отзыва", avatar: "путь или URL (необязательно)", source: "Telegram (необязательно)" }
  reviews: [
    // { name: "Реналь", role: "KOLDI", text: "Отзыв...", avatar: "", source: "Telegram" },
  ],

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
    photo: { preview: "cover-drive-photo.png" }, // Ссылка: ФОТО — смотреть архив
    video: { preview: "cover-drive-video.png" }  // Ссылка: ВИДЕО — смотреть архив
  }
};
