/* ============================================================
   THIAPATHIOLY — Main JS
   ============================================================ */

// ── Navbar scroll effect ─────────────────────────────────────
(function () {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  const update = () => {
    if (window.scrollY > 30) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  };
  update();
  window.addEventListener('scroll', update, { passive: true });
})();

// ── Mobile menu toggle ───────────────────────────────────────
(function () {
  const toggle = document.getElementById('menuToggle');
  const menu = document.getElementById('mobileMenu');
  const iconMenu = document.getElementById('iconMenu');
  const iconClose = document.getElementById('iconClose');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    iconMenu.style.display = open ? 'none' : '';
    iconClose.style.display = open ? '' : 'none';
  });
})();

// ── Intersection Observer (fade-in-view) ────────────────────
(function () {
  const els = document.querySelectorAll('.fade-in-view');
  if (!els.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach((el) => obs.observe(el));
})();

// ── Footer year ──────────────────────────────────────────────
(function () {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
})();

// ── DOM helper for fade-in elements ──────────────────────────
function observeFadeIn(elements, threshold = 0.1) {
  if (!elements || !elements.length) return;
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold });
  elements.forEach((el) => observer.observe(el));
}

// ── Specialties grid (index page) ───────────────────────────
(function () {
  const grid = document.getElementById('specialtiesGrid');
  if (!grid || typeof specialties === 'undefined') return;

  specialties.forEach((s, i) => {
    const article = document.createElement('article');
    article.className = 'specialty-card hover-lift fade-in-view';
    article.style.transitionDelay = `${i * 0.06}s`;

    const imgWrap = document.createElement('div');
    imgWrap.className = 'specialty-img-wrap';
    const img = document.createElement('img');
    img.src = s.img;
    img.alt = s.name;
    img.loading = 'lazy';
    img.className = 'specialty-img';
    imgWrap.appendChild(img);

    const overlay = document.createElement('div');
    overlay.className = 'specialty-overlay';

    const info = document.createElement('div');
    info.className = 'specialty-info';
    const title = document.createElement('h3');
    title.textContent = s.name;
    const description = document.createElement('p');
    description.textContent = s.desc;
    const link = document.createElement('a');
    link.href = 'menu.html';
    link.className = 'specialty-link';
    link.textContent = 'Découvrir';
    link.insertAdjacentHTML('beforeend', `
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
    `);

    info.appendChild(title);
    info.appendChild(description);
    info.appendChild(link);

    article.appendChild(imgWrap);
    article.appendChild(overlay);
    article.appendChild(info);
    grid.appendChild(article);
  });

  observeFadeIn(grid.querySelectorAll('.fade-in-view'));
})();

// ── Gallery (index page) ─────────────────────────────────────
(function () {
  const container = document.getElementById('gallery');
  if (!container || typeof galleryImages === 'undefined') return;

  galleryImages.slice(0, 12).forEach((entry) => {
    const item = document.createElement('div');
    item.className = 'gallery-item fade-in-view';
    const image = document.createElement('img');
    image.src = entry.src;
    image.alt = entry.name;
    image.loading = 'lazy';

    const caption = document.createElement('div');
    caption.className = 'gallery-caption';
    const captionText = document.createElement('span');
    captionText.textContent = entry.name;
    caption.appendChild(captionText);

    item.appendChild(image);
    item.appendChild(caption);
    container.appendChild(item);
  });

  observeFadeIn(container.querySelectorAll('.fade-in-view'), 0.05);
})();

// ── Weekly menu grid (menu page) ─────────────────────────────
(function () {
  const grid = document.getElementById('weeklyGrid');
  if (!grid || typeof weeklyMenu === 'undefined') return;

  weeklyMenu.forEach((day, i) => {
    const card = document.createElement('div');
    card.className = 'day-card fade-in-view';
    card.style.transitionDelay = `${i * 0.05}s`;

    const header = document.createElement('div');
    header.className = 'day-card-header';
    const headerLeft = document.createElement('div');
    const eyebrow = document.createElement('div');
    eyebrow.className = 'eyebrow';
    eyebrow.textContent = 'Service midi';
    const dayName = document.createElement('div');
    dayName.className = 'day-name';
    dayName.textContent = day.day;
    headerLeft.appendChild(eyebrow);
    headerLeft.appendChild(dayName);

    const price = document.createElement('span');
    price.className = 'day-price';
    price.textContent = day.price;

    header.appendChild(headerLeft);
    header.appendChild(price);

    const list = document.createElement('ul');
    list.className = 'day-items';
    day.items.forEach((itemText) => {
      const item = document.createElement('li');
      item.className = 'day-item';
      item.textContent = itemText;
      const bullet = document.createElement('span');
      bullet.className = 'day-item-bullet';
      bullet.textContent = '✦';
      item.prepend(bullet);
      list.appendChild(item);
    });

    const bottom = document.createElement('div');
    bottom.className = 'day-card-bottom-line';

    card.appendChild(header);
    card.appendChild(list);
    card.appendChild(bottom);
    grid.appendChild(card);
  });

  observeFadeIn(grid.querySelectorAll('.fade-in-view'));
})();

// ── Grill menu grid (menu page) ──────────────────────────────
(function () {
  const grid = document.getElementById('grillGrid');
  if (!grid || typeof grillMenu === 'undefined') return;

  grillMenu.forEach((item, i) => {
    const card = document.createElement('div');
    card.className = 'glass grill-card hover-lift fade-in-view';
    card.style.transitionDelay = `${i * 0.05}s`;

    const icon = document.createElement('div');
    icon.insertAdjacentHTML('beforeend', `
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-orange"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>
    `);

    const name = document.createElement('div');
    name.className = 'grill-card-name';
    name.textContent = item.name;

    const price = document.createElement('div');
    price.className = 'grill-card-price';
    price.textContent = item.price;

    card.appendChild(icon);
    card.appendChild(name);
    card.appendChild(price);
    grid.appendChild(card);
  });

  observeFadeIn(grid.querySelectorAll('.fade-in-view'));
})();

// ── Sides tags (menu page) ───────────────────────────────────
(function () {
  const wrap = document.getElementById('sidesWrap');
  if (!wrap || typeof sides === 'undefined') return;
  sides.forEach((s) => {
    const span = document.createElement('span');
    span.className = 'side-tag';
    span.textContent = s;
    wrap.appendChild(span);
  });
})();

// ── Contact form ─────────────────────────────────────────────
(function () {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const sanitize = (value) => String(value || '').trim();

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = sanitize(form.querySelector('[name="name"]').value);
    const email = sanitize(form.querySelector('[name="email"]').value);
    const date = sanitize(form.querySelector('[name="date"]').value);
    const people = sanitize(form.querySelector('[name="people"]').value);
    const message = sanitize(form.querySelector('[name="message"]').value);

    if (!name || !email || !date || !people) {
      form.reportValidity();
      return;
    }

    const subject = encodeURIComponent(`Réservation — ${name}`);
    const body = encodeURIComponent(
      `Nom: ${name}\nEmail: ${email}\nDate souhaitée: ${date}\nNombre de personnes: ${people}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:Diasseabdoulaye7@gmail.com?subject=${subject}&body=${body}`;

    const success = document.getElementById('formSuccess');
    if (success) {
      success.style.display = 'block';
      success.setAttribute('role', 'status');
    }
  });
})();

// ── Set active nav link ──────────────────────────────────────
(function () {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach((link) => {
    const href = link.getAttribute('href');
    link.classList.toggle('active', href === page || (page === '' && href === 'index.html'));
  });
})();

// ── Ambient Audio  ── logique identique à AmbientAudio.tsx ───
// Icônes Lucide Volume2 (son ON) et VolumeX (son OFF/muted)
(function () {
  // SVG Volume2 — identique à <Volume2 className="h-4 w-4" /> Lucide
  const SVG_VOLUME2 = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;

  // SVG VolumeX — identique à <VolumeX className="h-4 w-4" /> Lucide
  const SVG_VOLUMEX = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`;

  // Audio setup — volume 0.35, muted=true pour contourner l'autoplay
  const audio = new Audio('assets/ambient.mp3');
  audio.loop = true;
  audio.preload = 'auto';
  audio.volume = 0.35;
  audio.muted = true;

  let muted = true;
  let started = false;

  // ── Bouton rond discret bas-gauche ────────────────────────
  const btn = document.createElement('button');
  btn.className = 'audio-btn';
  btn.setAttribute('aria-label', 'Activer le son');
  btn.setAttribute('title', 'Activer le son');
  btn.innerHTML = SVG_VOLUMEX;
  document.body.appendChild(btn);

  function updateBtn() {
    btn.innerHTML = (muted || !started) ? SVG_VOLUMEX : SVG_VOLUME2;
    btn.setAttribute('aria-label', (muted || !started) ? 'Activer le son' : 'Couper le son');
    btn.setAttribute('title',      (muted || !started) ? 'Activer le son' : 'Couper le son');
  }

  // ── Autoplay muet (autorisé par les navigateurs) ──────────
  audio.play().then(() => { started = true; updateBtn(); }).catch(() => {});

  // ── Démutage à la première interaction utilisateur ────────
  const unmute = () => {
    if (!audio) return;
    audio.muted = false;
    audio.play().then(() => {
      muted = false;
      started = true;
      updateBtn();
    }).catch(() => {});
    cleanup();
  };

  const cleanup = () => {
    window.removeEventListener('pointerdown', unmute);
    window.removeEventListener('keydown', unmute);
    window.removeEventListener('touchstart', unmute);
    window.removeEventListener('scroll', unmute);
  };

  window.addEventListener('pointerdown', unmute, { once: true });
  window.addEventListener('keydown',     unmute, { once: true });
  window.addEventListener('touchstart',  unmute, { once: true });
  window.addEventListener('scroll',      unmute, { once: true });

  // ── Toggle au clic du bouton ──────────────────────────────
  btn.addEventListener('click', (e) => {
    e.stopPropagation(); // ne pas déclencher unmute en même temps

    if (audio.paused) {
      // Son coupé → relancer + démuter
      audio.muted = false;
      audio.play().then(() => {
        muted = false;
        started = true;
        updateBtn();
      }).catch(() => {});
      return;
    }

    muted = !muted;
    audio.muted = muted;
    if (!muted) audio.play().catch(() => {});
    updateBtn();
  });
})();

// ── Floating Actions (WhatsApp + Appel) ──────────────────────
(function () {
  const wrapper = document.createElement('div');
  wrapper.className = 'floating-actions';
  wrapper.innerHTML = `
    <a
      href="https://wa.me/33782410487"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter via WhatsApp"
      class="fab fab-whatsapp"
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
      </svg>
    </a>
    <a
      href="tel:+33782410487"
      aria-label="Appeler le restaurant"
      class="fab fab-phone"
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.73h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l.81-.81a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
      </svg>
    </a>
  `;
  document.body.appendChild(wrapper);
})();
