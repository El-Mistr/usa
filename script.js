console.log("Js На місці");

const menuLinks = document.querySelectorAll('.header__list-link');
const heroButton = document.querySelector('.hero__button');

menuLinks.forEach((link) => {
  link.addEventListener('click', () => {
    menuLinks.forEach((item) => item.classList.remove('active'));
    link.classList.add('active');
  });
});

// Модалка етапів
const modal = document.querySelector('#steps-modal');
const closeModalBtn = modal?.querySelector('.modal__close');

if (heroButton && modal) {
  heroButton.addEventListener('click', () => {
    modal.classList.add('is-open');
  });

  closeModalBtn?.addEventListener('click', () => {
    modal.classList.remove('is-open');
  });

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      modal.classList.remove('is-open');
    }
  });
}

// Дані галереї та дат
const photos = [
  { src: 'img/a41.jpg', caption: 'Audi A4 — фото 1' },
  { src: 'img/a42.jpg', caption: 'Audi A4 — фото 2' },
  { src: 'img/a43.jpg', caption: 'Audi A4 — фото 3' },
  { src: 'img/a44.jpg', caption: 'Audi A4 — фото 4' },
  { src: 'img/q51.jpg', caption: 'Q5 — фото' },
  { src: 'img/b51.jpg', caption: 'BMW / авто — фото' },
];

const photoDates = [
  '2026-10-04',
  '2026-10-12',
  '2026-10-25',
  '2026-11-08',
  '2026-11-29',
  '2026-12-14',
];

const nowInit = new Date();
let currentPhotoIndex = 0;
let calendarDate = new Date(nowInit.getFullYear(), nowInit.getMonth(), 1);
let selectedDateStr = photoDates[0] || '';

// Елементи календаря (на основній сторінці, поза модалками)
const calendarMonthEl = document.querySelector('.calendar__month');
const calendarGridEl = document.querySelector('.calendar__grid');
const prevMonthBtn = document.querySelector('.calendar__prev');
const nextMonthBtn = document.querySelector('.calendar__next');

function formatDateKey(year, month, day) {
  const m = String(month + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${year}-${m}-${d}`;
}

function renderCalendar() {
  if (!calendarGridEl || !calendarMonthEl) return;

  const year = calendarDate.getFullYear();
  const month = calendarDate.getMonth();
  const now = new Date();
  const todayKey = formatDateKey(now.getFullYear(), now.getMonth(), now.getDate());

  calendarMonthEl.textContent = calendarDate.toLocaleDateString('uk-UA', {
    month: 'long',
    year: 'numeric',
  });

  calendarGridEl.innerHTML = '';

  const firstDay = new Date(year, month, 1);
  const startOffset = (firstDay.getDay() + 6) % 7; // Пн -> 0, Нд -> 6
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  for (let i = 0; i < startOffset; i++) {
    const empty = document.createElement('span');
    empty.className = 'calendar__day calendar__day--muted';
    calendarGridEl.appendChild(empty);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const key = formatDateKey(year, month, day);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'calendar__day';
    btn.textContent = String(day);

    if (key === todayKey) {
      btn.classList.add('calendar__day--today');
    }

    calendarGridEl.appendChild(btn);
  }
}

// Модалка фоторолу
const photoModal = document.querySelector('#photo-modal');
const photoImg = photoModal?.querySelector('.gallery__img');
const photoCaption = photoModal?.querySelector('.gallery__caption');
const photoCounter = photoModal?.querySelector('.gallery__counter');
const prevPhotoBtn = photoModal?.querySelector('.gallery__btn--prev');
const nextPhotoBtn = photoModal?.querySelector('.gallery__btn--next');
const closePhotoBtn = photoModal?.querySelector('.modal__close');

const menuLinksList = Array.from(menuLinks);
const photoLink =
  document.querySelector('[href="#photo"], [data-open-modal="photo-modal"]') ||
  menuLinksList.find((link) => {
    const text = link.textContent.trim().toLowerCase();
    const href = (link.getAttribute('href') || '').toLowerCase();
    return text.includes('фото') || href.includes('photo');
  });

function renderPhoto(index) {
  if (!photoImg || !photos.length) return;

  currentPhotoIndex = (index + photos.length) % photos.length;
  const item = photos[currentPhotoIndex];

  photoImg.src = item.src;
  photoImg.alt = item.caption || 'Сорі, сервер не грузить';
  if (photoCaption) photoCaption.textContent = item.caption;
  if (photoCounter) photoCounter.textContent = `${currentPhotoIndex + 1} / ${photos.length}`;
}

if (photoLink && photoModal) {
  photoLink.addEventListener('click', (event) => {
    event.preventDefault();
    renderPhoto(0);
    photoModal.classList.add('is-open');
  });

  prevPhotoBtn?.addEventListener('click', () => renderPhoto(currentPhotoIndex - 1));
  nextPhotoBtn?.addEventListener('click', () => renderPhoto(currentPhotoIndex + 1));

  closePhotoBtn?.addEventListener('click', () => {
    photoModal.classList.remove('is-open');
  });

  photoModal.addEventListener('click', (event) => {
    if (event.target === photoModal) {
      photoModal.classList.remove('is-open');
    }
  });
}

prevMonthBtn?.addEventListener('click', () => {
  calendarDate = new Date(calendarDate.getFullYear(), calendarDate.getMonth() - 1, 1);
  renderCalendar();
});

nextMonthBtn?.addEventListener('click', () => {
  calendarDate = new Date(calendarDate.getFullYear(), calendarDate.getMonth() + 1, 1);
  renderCalendar();
});

// Первинний рендер календаря на сторінці
renderCalendar();

const clockTimeEl = document.querySelector('[data-clock-time]');
const clockDateEl = document.querySelector('[data-clock-date]');

function renderClock() {
  const now = new Date();

  if (clockTimeEl) {
    clockTimeEl.textContent = now.toLocaleTimeString('uk-UA', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  }

  if (clockDateEl) {
    clockDateEl.textContent = now.toLocaleDateString('uk-UA', {
      weekday: 'short',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }
}

renderClock();
setInterval(renderClock, 1000);

const usZoneEls = document.querySelectorAll('[data-tz]');

function renderUsZones() {
  if (!usZoneEls.length) return;
  const now = new Date();

  usZoneEls.forEach((el) => {
    const timeZone = el.getAttribute('data-tz');
    if (!timeZone) return;

    el.textContent = new Intl.DateTimeFormat('uk-UA', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
    }).format(now);
  });
}

renderUsZones();
setInterval(renderUsZones, 1000);

// Конвертер миль <-> км
const KM_PER_MILE = 1.609344;
const milesInput = document.querySelector('[data-miles-input]');
const kmInput = document.querySelector('[data-km-input]');

function formatMileage(value) {
  if (!Number.isFinite(value) || value < 0) return '';
  return String(Math.round(value * 10) / 10);
}

milesInput?.addEventListener('input', () => {
  if (!kmInput) return;
  const raw = milesInput.value.trim();
  if (raw === '') {
    kmInput.value = '';
    return;
  }
  const miles = Number(raw);
  kmInput.value = Number.isFinite(miles) && miles >= 0 ? formatMileage(miles * KM_PER_MILE) : '';
});

kmInput?.addEventListener('input', () => {
  if (!milesInput) return;
  const raw = kmInput.value.trim();
  if (raw === '') {
    milesInput.value = '';
    return;
  }
  const km = Number(raw);
  milesInput.value = Number.isFinite(km) && km >= 0 ? formatMileage(km / KM_PER_MILE) : '';
});

const LITERS_PER_US_GALLON = 3.785411784;
const gallonsInput = document.querySelector('[data-gallons-input]');
const litersInput = document.querySelector('[data-liters-input]');

function formatFuel(value) {
  if (!Number.isFinite(value) || value < 0) return '';
  return String(Math.round(value * 100) / 100);
}

gallonsInput?.addEventListener('input', () => {
  if (!litersInput) return;
  const raw = gallonsInput.value.trim();
  if (raw === '') {
    litersInput.value = '';
    return;
  }
  const gallons = Number(raw);
  litersInput.value =
    Number.isFinite(gallons) && gallons >= 0 ? formatFuel(gallons * LITERS_PER_US_GALLON) : '';
});

litersInput?.addEventListener('input', () => {
  if (!gallonsInput) return;
  const raw = litersInput.value.trim();
  if (raw === '') {
    gallonsInput.value = '';
    return;
  }
  const liters = Number(raw);
  gallonsInput.value =
    Number.isFinite(liters) && liters >= 0 ? formatFuel(liters / LITERS_PER_US_GALLON) : '';
});

// Спойлер карти США та Канади
const mapToggleBtn = document.querySelector('[data-map-toggle]');
const mapBodyEl = document.querySelector('[data-map-body]');
const mapImgEl = document.querySelector('[data-map-img]');
const mapZoomBtn = document.querySelector('[data-map-zoom]');

if (mapToggleBtn && mapBodyEl) {
  mapToggleBtn.addEventListener('click', () => {
    const isExpanded = mapToggleBtn.getAttribute('aria-expanded') === 'true';
    mapToggleBtn.setAttribute('aria-expanded', String(!isExpanded));
    mapBodyEl.hidden = isExpanded;
  });
}

function openMapInModal() {
  if (!photoModal || !photoImg || !mapImgEl) return;
  photoImg.src = mapImgEl.getAttribute('src') || '';
  photoImg.alt = mapImgEl.alt || 'Карта США та Канади';
  if (photoCaption) photoCaption.textContent = 'Карта штатів США та провінцій Канади';
  if (photoCounter) photoCounter.textContent = 'Карта';
  photoModal.classList.add('is-open');
}

mapZoomBtn?.addEventListener('click', openMapInModal);
mapImgEl?.addEventListener('click', openMapInModal);

const statusModal = document.querySelector('#status-modal');
const openStatusModalBtn = document.querySelector('[data-open-status-modal]');
const closeStatusModalBtn = statusModal?.querySelector('.modal__close');

if (statusModal && openStatusModalBtn) {
  openStatusModalBtn.addEventListener('click', () => {
    statusModal.classList.add('is-open');
  });

  closeStatusModalBtn?.addEventListener('click', () => {
    statusModal.classList.remove('is-open');
  });

  statusModal.addEventListener('click', (event) => {
    if (event.target === statusModal) {
      statusModal.classList.remove('is-open');
    }
  });
}

// Закриття модалок по клавіші Esc
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    modal?.classList.remove('is-open');
    photoModal?.classList.remove('is-open');
    statusModal?.classList.remove('is-open');
  }
});

const floatingWidget = document.querySelector('.calendar-widget.calendar--floating');
const footerEl = document.querySelector('#footer');

function syncWidgetWithFooter() {
  if (!floatingWidget || !footerEl) return;

  // На мобильных / статичном режиме ничего не двигаем
  if (window.innerWidth <= 1180) {
    floatingWidget.style.transform = '';
    floatingWidget.style.opacity = '';
    return;
  }

  const footerTop = footerEl.getBoundingClientRect().top;
  const widgetRect = floatingWidget.getBoundingClientRect();
  const widgetHeight = widgetRect.height;
  const gap = 16;

  // Базовый центр по вертикали
  const centeredTop = (window.innerHeight - widgetHeight) / 2;
  const maxAllowedBottom = footerTop - gap;

  if (centeredTop + widgetHeight > maxAllowedBottom) {
    const shiftUp = Math.min(
      centeredTop + widgetHeight - maxAllowedBottom,
      widgetHeight + gap
    );
    floatingWidget.style.transform = `translateY(calc(-50% - ${shiftUp}px))`;

    // Если футер совсем накрыл экран — мягко прячем, чтобы не наезжало на текст
    floatingWidget.style.opacity = footerTop < 120 ? '0' : '1';
  } else {
    floatingWidget.style.transform = 'translateY(-50%)';
    floatingWidget.style.opacity = '1';
  }
}

window.addEventListener('scroll', syncWidgetWithFooter, { passive: true });
window.addEventListener('resize', syncWidgetWithFooter);
syncWidgetWithFooter();