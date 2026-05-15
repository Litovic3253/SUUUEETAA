// Данные новостей с полным текстом и встроенными фото
const newsData = [
  {
    id: 1,
    title: "Грандиозный 2 этап WRDC 2026",
    event: "RDC",
    shortDesc:
      "В Ростове завершился 2 этап WRDC. Зрители не помещались на трибунах, напряжённая борьба и рекорды трассы. <br>1 место - Николай Туров, Nissan 350z. <br>2 место - Артур Денищич, ВАЗ 2107. <br>3 место - Валерий Фастовец, BMW E46 Compact.",
    mainImage: "./img/WRDC1.JPG",
    fullText: [
      {
        type: "text",
        content:
          "Второй этап чемпионата WRDC (Winter Rostov Drift Championship) собрал весь спектр эмоций на лицах зрителей. Трасса в Ростове-на-Дону стала ареной невероятного противостояния лучших пилотов Юга России. Уже с утра на трибунах не было свободных мест — фанаты автоспорта ждали главного события сезона.",
      },
      {
        type: "image",
        src: "./img/WRDC5.JPG",
        caption: "Подиум",
      },
      {
        type: "text",
        content:
          "Финал выдался драматичным: лидер сезона Николай Туров в решающем заезде встретился с Артуром Денищич. Зрители увидели идеальные заносы, дым из-под колёс и настоящую гонку характеров. Судьи единогласно отдали победу Николю Турову, который показал лучшую траекторию и скорость на выходе из поворотов.",
      },
      {
        type: "image",
        src: "./img/WRDC6.JPG",
        caption: "Победитель 2 этапа WRDC — Алексей Соколов",
      },
      {
        type: "text",
        content:
          "После финиша организаторы отметили, что уровень пилотов WRDC значительно вырос за последний год.",
      },
      {
        type: "text",
        content:
          "Финал сезон стартует уже в апреле 2026 года. Ожидается расширение географии участников и новые форматы соревнований. Следите за обновлениями на нашем сайте!",
      },
    ],
  },
  {
    id: 2,
    title: "Трек день на Evoracepark 8.03 и 15.03",
    event: "Трек день",
    shortDesc:
      "Зрелищные заезды трек дня собрали лучших пилотов со всей Ростовской области. Дым, скорость и мастерство — атмосфера невероятная!",
    mainImage: "./img/trekday1.JPG",
    fullText: [
      {
        type: "text",
        content:
          "Evoracepark принял первые весенние трек-дни. 8 и 15 марта трасса собрала жаждующих участников скорости. Атмосфера дружеского соперничества, новые личные рекорды и яркие фото на финишной прямой",
      },
      {
        type: "image",
        src: "./img/trekday2.JPG",
        caption: "Дым и скорость на Трек дне ",
      },
      {
        type: "text",
        content:
          "Проверка подвески и настройки машин! Это не просто день где просто покататься по траектории, но еще и понять совю машину как инструмент",
      },
      {
        type: "image",
        src: "./img/trekday3.JPG",
        caption: "Чуство трассы",
      },
      {
        type: "text",
        content:
          "Первые весенние выходные задали тон всему сезону открытых трек-дней в Evoracepark. 8 и 15 марта трасса работала в режиме полного доступа для всех желающих проверить свои навыки и подготовку автомобилей. Несмотря на переменчивую погоду, оба дня собрали плотный состав участников — от подготовленных спортпрототипов до свежих стоковых седанов, которые только начали свой путь в кольцевых гонках.",
      },
      {
        type: "image",
        src: "./img/trekday4.JPG",
        caption: "Момент заезда ",
      },
      {
        type: "text",
        content:
          "8 марта запомнилась плотной борьбой в группе «Time Attack». Пилоты использовали каждую сессию, чтобы «притереть» покрышки и найти идеальный апекс.",
      },
      {
        type: "image",
        src: "./img/trekday6.JPG",
        caption: "Лучшее сцепление",
      },
      {
        type: "text",
        content:
          "15 марта, трасса встретила пилотов прогретой резиной и стабильным покрытием. Условия позволили сразу нескольким участникам обновить свои личные рекорды.",
      },
    ],
  },
];

// Данные альбомов с фотографиями
const albumsData = [
  {
    id: 1,
    title: "WRDC 2026 - Официальный альбом SUUUEETAA",
    event: "WRDC",
    description: "Полный фотоотчёт с этапа WRDC",
    coverImage: "./img_lib/WRDC1.JPG",
    photos: [
      "./img_lib/WRDC1.JPG",
      "./img_lib/WRDC1.JPG",
      "./img_lib/WRDC1.JPG",
      "./img_lib/WRDC1.JPG",
      "./img_lib/WRDC1.JPG",
      "./img_lib/WRDC1.JPG",
    ],
  },
  {
    id: 2,
    title: "Трек день на Evoracepark 8.03 и 15.03",
    event: "Трек день",
    description: "Полный фотоотчёт с этапа Трек дня",
    coverImage: "./img_lib/trek1.JPG",
    photos: [
      "./img_lib/trek2.JPG",
      "./img_lib/trek3.JPG",
      "./img_lib/trek4.JPG",
      "./img_lib/trek5.JPG",
      "./img_lib/trek6.JPG",
      "./img_lib/trek7.JPG",
      "./img_lib/trek8.JPG",
      "./img_lib/trek9.JPG",
      "./img_lib/trek10.JPG",
      "./img_lib/trek11.JPG",
      "./img_lib/trek12.JPG",
      "./img_lib/trek13.JPG",
      "./img_lib/trek14.JPG",
      "./img_lib/trek15.JPG",
      "./img_lib/trek16.JPG",
      "./img_lib/trek17.JPG",
      "./img_lib/trek18.JPG",
      "./img_lib/trek19.JPG",
      "./img_lib/trek20.JPG",
      "./img_lib/trek21.JPG",
      "./img_lib/trek22.JPG",
      "./img_lib/trek23.JPG",
      "./img_lib/trek24.JPG",
      "./img_lib/trek25.JPG",
      "./img_lib/trek26.JPG",
      "./img_lib/trek27.JPG",
      "./img_lib/trek28.JPG",
      "./img_lib/trek29.JPG",
      "./img_lib/trek30.JPG",
      "./img_lib/trek31.JPG",
      "./img_lib/trek32.JPG",
      "./img_lib/trek33.JPG",
      "./img_lib/trek34.JPG",
      "./img_lib/trek35.JPG",
      "./img_lib/trek36.JPG",
      "./img_lib/trek37.JPG",
      "./img_lib/trek38.JPG",
      "./img_lib/trek39.JPG",
      "./img_lib/trek40.JPG",
      "./img_lib/trek41.JPG",
      "./img_lib/trek42.JPG",
      "./img_lib/trek43.JPG",
      "./img_lib/trek44.JPG",
      "./img_lib/trek45.JPG",
      "./img_lib/trek46.JPG",
      "./img_lib/trek47.JPG",
      "./img_lib/trek48.JPG",
      "./img_lib/trek49.JPG",
      "./img_lib/trek50.JPG",
      "./img_lib/trek51.JPG",
      "./img_lib/trek52.JPG",
      "./img_lib/trek53.JPG",
      "./img_lib/trek54.JPG",
      "./img_lib/trek55.JPG",
      "./img_lib/trek56.JPG",
      "./img_lib/trek57.JPG",
      "./img_lib/trek58.JPG",
      "./img_lib/trek59.JPG",
      "./img_lib/trek60.JPG",
    ],
  },
];

// Функция рендеринга новостей
function renderNews() {
  const newsGrid = document.getElementById("newsGrid");
  if (!newsGrid) return;

  newsGrid.innerHTML = newsData
    .map(
      (news) => `
        <div class="news-card" data-news-id="${news.id}">
            <img class="news-image" src="${news.mainImage}" alt="${news.title}" loading="lazy">
            <div class="news-content">
                <span class="news-event">${news.event}</span>
                <h3 class="news-title">${news.title}</h3>
                <p class="news-description">${news.shortDesc}</p>
            </div>
        </div>
    `,
    )
    .join("");
}

// Функция для генерации полного контента новости
function generateFullContent(news) {
  let html = '<div class="full-text">';

  news.fullText.forEach((item) => {
    if (item.type === "text") {
      html += `<p>${item.content}</p>`;
    } else if (item.type === "image") {
      html += `
                <div class="inline-image">
                    <img src="${item.src}" alt="${item.caption || "Фото с мероприятия"}">
                    ${item.caption ? `<div class="image-caption">${item.caption}</div>` : ""}
                </div>
            `;
    }
  });

  html += "</div>";
  html += `<button class="close-news-btn" onclick="event.stopPropagation(); closeNews(${news.id})">✕ Свернуть новость</button>`;

  return html;
}

// Функция раскрытия новости
function expandNews(newsId) {
  const newsCard = document.querySelector(
    `.news-card[data-news-id="${newsId}"]`,
  );
  if (!newsCard) return;

  if (newsCard.classList.contains("expanded")) return;

  // Закрываем все другие раскрытые новости
  document.querySelectorAll(".news-card.expanded").forEach((card) => {
    closeNews(parseInt(card.dataset.newsId));
  });

  const news = newsData.find((n) => n.id === newsId);
  if (!news) return;

  const expandedDiv = document.createElement("div");
  expandedDiv.className = "expanded-content";
  expandedDiv.innerHTML = generateFullContent(news);

  newsCard.appendChild(expandedDiv);
  newsCard.classList.add("expanded");

  // Плавно прокручиваем к раскрытой новости
  setTimeout(() => {
    newsCard.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 100);
}

// Функция закрытия новости с возвратом в начало секции новостей
function closeNews(newsId) {
  const newsCard = document.querySelector(
    `.news-card[data-news-id="${newsId}"]`,
  );
  if (!newsCard) return;

  const expandedContent = newsCard.querySelector(".expanded-content");
  if (expandedContent) {
    expandedContent.remove();
  }
  newsCard.classList.remove("expanded");

  // Возвращаемся в начало секции новостей
  const newsSection = document.getElementById("news");
  if (newsSection) {
    const headerOffset = document.querySelector(".header").offsetHeight + 15;
    const elementPosition = newsSection.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });
  }
}

// Функция рендеринга альбомов
function renderAlbums() {
  const albumsGrid = document.getElementById("albumsGrid");
  if (!albumsGrid) return;

  albumsGrid.innerHTML = albumsData
    .map(
      (album) => `
        <div class="album-card" data-album-id="${album.id}">
            <img class="album-cover" src="${album.coverImage}" alt="${album.title}" loading="lazy">
            <div class="album-info">
                <h3 class="album-title">${album.title}</h3>
                <div class="album-event">${album.event}</div>
                <p class="album-desc">${album.description}</p>
            </div>
        </div>
    `,
    )
    .join("");
}

// Открытие альбома в модальном окне
function openAlbum(albumId) {
  const album = albumsData.find((a) => a.id === albumId);
  if (!album) return;

  const modal = document.getElementById("albumModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalContent = document.getElementById("modalContent");

  modalTitle.textContent = `${album.title} — ${album.event}`;

  // Создаем сетку фотографий
  let photosHtml = '<div class="photo-grid">';
  album.photos.forEach((photo, index) => {
    photosHtml += `
            <div class="photo-item" onclick="event.stopPropagation(); openLightbox('${photo}', ${index})">
                <img src="${photo}" alt="Фото ${index + 1}" loading="lazy">
            </div>
        `;
  });
  photosHtml += "</div>";

  modalContent.innerHTML = photosHtml;
  modal.style.display = "block";
  document.body.style.overflow = "hidden";
}

// Закрытие модального окна
function closeModal() {
  const modal = document.getElementById("albumModal");
  modal.style.display = "none";
  document.body.style.overflow = "";
}

// Открытие увеличенного фото (lightbox)
function openLightbox(imageSrc, index) {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  if (!lightbox) {
    // Создаем lightbox если его нет
    const newLightbox = document.createElement("div");
    newLightbox.id = "lightbox";
    newLightbox.className = "lightbox";
    newLightbox.innerHTML = `
            <button class="lightbox-close">&times;</button>
            <img id="lightboxImg" src="">
        `;
    document.body.appendChild(newLightbox);
    newLightbox.addEventListener("click", (e) => {
      if (
        e.target === newLightbox ||
        e.target.classList.contains("lightbox-close")
      ) {
        newLightbox.style.display = "none";
      }
    });
  }

  const lightboxElement = document.getElementById("lightbox");
  const lightboxImgElement = document.getElementById("lightboxImg");
  lightboxImgElement.src = imageSrc;
  lightboxElement.style.display = "flex";
}

// Плавный скролл к секциям
function smoothScrollToElement(targetId) {
  const targetElement = document.getElementById(targetId);
  if (targetElement) {
    const headerOffset = document.querySelector(".header").offsetHeight + 15;
    const elementPosition = targetElement.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });
    return true;
  }
  return false;
}

// Инициализация навигации
function initNavigation() {
  const navItems = document.querySelectorAll(".nav-item");
  const sections = ["home", "news", "albums", "contacts"];

  navItems.forEach((item) => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      const sectionId = item.getAttribute("data-section");
      if (sectionId && sections.includes(sectionId)) {
        smoothScrollToElement(sectionId);
        const navMenu = document.getElementById("navLinks");
        if (navMenu.classList.contains("open")) {
          navMenu.classList.remove("open");
        }
      }
    });
  });

  window.addEventListener("scroll", () => {
    let current = "";
    const scrollPos = window.scrollY + 150;
    sections.forEach((section) => {
      const element = document.getElementById(section);
      if (element) {
        const offsetTop = element.offsetTop;
        const offsetHeight = element.offsetHeight;
        if (scrollPos >= offsetTop && scrollPos < offsetTop + offsetHeight) {
          current = section;
        }
      }
    });
    navItems.forEach((item) => {
      item.classList.remove("active-nav");
      if (item.getAttribute("data-section") === current) {
        item.classList.add("active-nav");
      }
    });
    if (window.scrollY < 100) {
      navItems.forEach((item) => {
        item.classList.remove("active-nav");
        if (item.getAttribute("data-section") === "home") {
          item.classList.add("active-nav");
        }
      });
    }
  });
}

function initHeaderScroll() {
  const header = document.getElementById("mainHeader");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });
}

function initMobileMenu() {
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navLinks");
  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("open");
    });
  }
  document.addEventListener("click", (e) => {
    if (navMenu && navMenu.classList.contains("open")) {
      if (!menuToggle.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove("open");
      }
    }
  });
}

function initHeroButton() {
  const exploreBtn = document.getElementById("exploreNewsBtn");
  if (exploreBtn) {
    exploreBtn.addEventListener("click", () => {
      smoothScrollToElement("news");
    });
  }
}

function initCardClicks() {
  // Клик по новости для раскрытия
  document.addEventListener("click", (e) => {
    const newsCard = e.target.closest(".news-card");
    if (newsCard && !e.target.closest(".close-news-btn")) {
      const newsId = parseInt(newsCard.dataset.newsId);
      if (!isNaN(newsId)) {
        if (!newsCard.classList.contains("expanded")) {
          e.stopPropagation();
          expandNews(newsId);
        }
      }
    }

    // Клик по альбому для открытия модального окна
    const albumCard = e.target.closest(".album-card");
    if (albumCard) {
      const albumId = parseInt(albumCard.dataset.albumId);
      if (!isNaN(albumId)) {
        openAlbum(albumId);
      }
    }
  });

  // Закрытие модального окна
  const modal = document.getElementById("albumModal");
  const closeBtn = document.querySelector(".modal-close");
  const overlay = document.querySelector(".modal-overlay");

  if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
  }
  if (overlay) {
    overlay.addEventListener("click", closeModal);
  }
}

function initScrollReveal() {
  const cards = document.querySelectorAll(".news-card, .album-card");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -30px 0px" },
  );

  cards.forEach((card) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";
    card.style.transition = "opacity 0.5s ease, transform 0.5s ease";
    observer.observe(card);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderNews();
  renderAlbums();
  initNavigation();
  initHeaderScroll();
  initMobileMenu();
  initHeroButton();
  initCardClicks();
  initScrollReveal();

  setTimeout(() => {
    window.dispatchEvent(new Event("scroll"));
  }, 100);
});

window.closeNews = closeNews;
window.openLightbox = openLightbox;
window.closeModal = closeModal;
