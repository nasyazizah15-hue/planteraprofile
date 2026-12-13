/* ============================================================
   PLANTERA HOUSE — Main Application, Router & Page Renderers
============================================================ */

let SITE_CONFIG = null;
let GREENHOUSE = null;
let INNOVATIONS = null;
let PLANTS = null;

let currentRoute = '/';
let currentSlug = null;
let activeInnovationCategory = 'All';

/* ============================================================
   CONTENT LOADING & PERSISTENCE
============================================================ */
async function loadContent() {
  const lsSite = localStorage.getItem(STORAGE_KEYS.site);
  const lsGh = localStorage.getItem(STORAGE_KEYS.greenhouse);
  const lsInn = localStorage.getItem(STORAGE_KEYS.innovations);
  const lsPlt = localStorage.getItem(STORAGE_KEYS.plants);

  let fetched = { site: null, gh: null, inn: null, plt: null };
  try {
    const [cfg, gh, inn, plt] = await Promise.all([
      fetch('/content/site-config.json').then(r => r.ok ? r.json() : null).catch(() => null),
      fetch('/content/greenhouse.json').then(r => r.ok ? r.json() : null).catch(() => null),
      fetch('/content/innovations.json').then(r => r.ok ? r.json() : null).catch(() => null),
      fetch('/content/plants.json').then(r => r.ok ? r.json() : null).catch(() => null)
    ]);
    fetched = { site: cfg, gh, inn, plt };
  } catch (e) {
    // Fallback to defaults when opened directly via file://
  }

  SITE_CONFIG = lsSite ? JSON.parse(lsSite) : (fetched.site || getDefaultSiteConfig());
  GREENHOUSE = lsGh ? JSON.parse(lsGh) : (fetched.gh || getDefaultGreenhouse());
  INNOVATIONS = lsInn ? JSON.parse(lsInn) : (fetched.inn || getDefaultInnovations());
  PLANTS = lsPlt ? JSON.parse(lsPlt) : (fetched.plt || getDefaultPlants());

  initSite();
}

function saveStore(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function refreshAllViews() {
  renderFooter();
  renderHome();
  renderAboutUs();
  renderGreenhouse();
  renderInnovations();
  renderPlants();
  renderContactPage();
  if (currentRoute === '/our-innovation' && currentSlug) renderInnovationDetail(currentSlug);
  if (currentRoute === '/our-plants' && currentSlug) renderPlantDetail(currentSlug);
}

/* ============================================================
   ROUTER
============================================================ */
const ROUTES = {
  '/': 'page-home',
  '/about-us': 'page-about-us',
  '/our-greenhouse': 'page-our-greenhouse',
  '/our-innovation': 'page-our-innovation',
  '/our-plants': 'page-our-plants',
  '/contact-us': 'page-contact-us',
  '/admin': 'page-admin'
};

function navigate(path, slug) {
  currentRoute = path;
  currentSlug = slug || null;
  const fullUrl = path + (slug ? '/' + encodeURIComponent(slug) : '');
  try {
    if (window.location.protocol !== 'file:') {
      history.pushState({ path, slug }, '', fullUrl);
    } else {
      window.location.hash = '#' + fullUrl;
    }
  } catch (e) {}
  renderPage(path, slug);
  window.scrollTo({ top: 0, behavior: 'smooth' });
  closeMobileNav();
}

function openCmsTab(tabName) {
  navigate('/admin');
  if (typeof switchCmsTab === 'function') {
    switchCmsTab(tabName);
  }
}

window.addEventListener('popstate', (e) => {
  if (e.state && e.state.path) {
    currentRoute = e.state.path;
    currentSlug = e.state.slug || null;
    renderPage(currentRoute, currentSlug);
  } else {
    parseInitialRoute();
  }
});

function parseInitialRoute() {
  let p = window.location.pathname || '/';
  if (window.location.protocol === 'file:' && window.location.hash) {
    p = window.location.hash.replace(/^#/, '') || '/';
  }
  if (p.startsWith('/our-innovation/') && p.length > '/our-innovation/'.length) {
    currentRoute = '/our-innovation';
    currentSlug = decodeURIComponent(p.replace('/our-innovation/', ''));
    renderPage('/our-innovation', currentSlug);
  } else if (p.startsWith('/our-plants/') && p.length > '/our-plants/'.length) {
    currentRoute = '/our-plants';
    currentSlug = decodeURIComponent(p.replace('/our-plants/', ''));
    renderPage('/our-plants', currentSlug);
  } else {
    currentRoute = ROUTES[p] ? p : '/';
    currentSlug = null;
    renderPage(currentRoute, null);
  }
}

function renderPage(path, slug) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-link[data-route]').forEach(l => {
    l.classList.toggle('active', l.dataset.route === path);
  });

  let pageId = ROUTES[path] || 'page-home';
  if (path === '/our-innovation' && slug) {
    pageId = 'page-innovation-detail';
    renderInnovationDetail(slug);
  } else if (path === '/our-plants' && slug) {
    pageId = 'page-plant-detail';
    renderPlantDetail(slug);
  } else if (path === '/admin' && typeof renderCmsWorkspace === 'function') {
    renderCmsWorkspace();
  }

  const el = document.getElementById(pageId);
  if (el) el.classList.add('active');

  const titles = {
    '/': 'Plantera House — Modern Greenhouse & Innovation',
    '/about-us': 'About Us — Plantera House',
    '/our-greenhouse': 'Our Greenhouse — Plantera House',
    '/our-innovation': 'Our Innovation — Plantera House',
    '/our-plants': 'Our Plants — Plantera House',
    '/contact-us': 'Contact Us — Plantera House',
    '/admin': 'Kelola Konten (CMS) — Plantera House'
  };
  if (!slug) document.title = titles[path] || 'Plantera House';

  setTimeout(initReveal, 60);
}

/* ============================================================
   INITIALIZATION & MOBILE MENU
============================================================ */
function initSite() {
  refreshAllViews();
  parseInitialRoute();
}

window.addEventListener('scroll', () => {
  const h = document.getElementById('siteHeader');
  if (h) h.classList.toggle('scrolled', window.scrollY > 10);
});

function toggleMobileNav() {
  const nav = document.getElementById('mobileNav');
  const btn = document.getElementById('hamburger');
  const isOpen = nav.classList.toggle('open');
  btn.classList.toggle('open', isOpen);
  btn.setAttribute('aria-expanded', String(isOpen));
}
function closeMobileNav() {
  const nav = document.getElementById('mobileNav');
  const btn = document.getElementById('hamburger');
  if (nav) nav.classList.remove('open');
  if (btn) {
    btn.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  }
}

/* ============================================================
   HOME PAGE (3.1 - 3.7)
============================================================ */
function renderHome() {
  const cfg = SITE_CONFIG;
  const hero = cfg.hero;
  const wel = cfg.welcome;
  const gh = GREENHOUSE.overview;

  // Hero
  const heroBg = document.getElementById('heroImgBg');
  const heroBoxImg = document.getElementById('heroBoxImg');
  if (heroBg) heroBg.src = hero.image || 'images/hero-greenhouse.jpg';
  if (heroBoxImg) {
    heroBoxImg.src = hero.image || 'images/hero-greenhouse.jpg';
    heroBoxImg.alt = 'Greenhouse Plantera House';
  }
  const heroEyebrow = document.getElementById('hero-eyebrow-text');
  if (heroEyebrow) heroEyebrow.textContent = hero.eyebrow;
  const heroHeading = document.getElementById('hero-heading');
  if (heroHeading) {
    heroHeading.innerHTML = `${esc(hero.title)} <span class="highlight">${esc(hero.highlight)}</span> ${esc(hero.titleSuffix || '')}`;
  }
  const heroDesc = document.getElementById('hero-desc');
  if (heroDesc) heroDesc.textContent = hero.description;

  // Welcome
  const welImg = document.getElementById('welcome-img');
  if (welImg) { welImg.src = wel.image || 'images/hydroponic-system.jpg'; welImg.alt = wel.title; }
  const welTitle = document.getElementById('welcome-heading');
  if (welTitle) welTitle.textContent = wel.title;
  const welDesc = document.getElementById('welcome-desc');
  if (welDesc) welDesc.textContent = wel.description;
  const welFeats = document.getElementById('welcome-features');
  if (welFeats && wel.features) {
    welFeats.innerHTML = wel.features.map(f => `
      <div class="feature-item">
        <div class="feature-icon" aria-hidden="true">${esc(f.icon)}</div>
        <div class="feature-text">
          <strong>${esc(f.title)}</strong>
          <span>${esc(f.description)}</span>
        </div>
      </div>
    `).join('');
  }

  // Greenhouse highlight
  const homeGhImg = document.getElementById('home-gh-img');
  if (homeGhImg) { homeGhImg.src = gh.mainPhoto || 'images/hero-greenhouse.jpg'; homeGhImg.alt = 'Greenhouse Plantera House'; }
  const homeGhDesc = document.getElementById('greenhouse-overview-desc');
  if (homeGhDesc) homeGhDesc.textContent = gh.description;
  const homeCharList = document.getElementById('home-char-list');
  if (homeCharList && gh.characteristics) {
    homeCharList.innerHTML = gh.characteristics.map(c => `<div class="char-item">${esc(c)}</div>`).join('');
  }

  // Innovations highlight (only PUBLISHED, sorted by order)
  const innGrid = document.getElementById('home-innovations-grid');
  if (innGrid) {
    const published = INNOVATIONS.innovations
      .filter(i => i.published !== false)
      .sort((a, b) => (a.order || 99) - (b.order || 99))
      .slice(0, 3);
    innGrid.innerHTML = published.length
      ? published.map(inn => innovationCard(inn)).join('')
      : emptyState('Innovation information is coming soon.', 'Kami sedang menyiapkan informasi dan dokumentasi mengenai inovasi yang diterapkan dalam pengembangan greenhouse Plantera House.');
  }

  // Plants highlight (only PUBLISHED, sorted by order)
  const pltGrid = document.getElementById('home-plants-grid');
  if (pltGrid) {
    const published = PLANTS.plants
      .filter(p => p.published !== false)
      .sort((a, b) => (a.order || 99) - (b.order || 99))
      .slice(0, 3);
    pltGrid.innerHTML = published.length
      ? published.map(p => plantCard(p)).join('')
      : emptyState('Data tanaman belum dipublikasikan', 'Informasi tanaman yang dibudidayakan di Plantera House akan muncul setelah ditambahkan oleh administrator.');
  }

  // Why Plantera House
  const hg = document.getElementById('highlights-grid');
  if (hg) {
    hg.innerHTML = cfg.highlights.map(h => `
      <div class="highlight-card">
        <div class="highlight-icon" aria-hidden="true">${esc(h.icon)}</div>
        <div class="highlight-title">${esc(h.title)}</div>
        <div class="highlight-desc">${esc(h.description)}</div>
      </div>
    `).join('');
  }

  // Contact CTA WhatsApp
  const waBtn = document.getElementById('home-whatsapp-btn');
  if (waBtn) {
    const waInfo = resolveWhatsappUrl(cfg.business.whatsappNumber);
    if (waInfo.valid) {
      waBtn.href = waInfo.url;
      waBtn.classList.remove('disabled');
      waBtn.removeAttribute('aria-disabled');
      waBtn.onclick = null;
      waBtn.title = 'Chat via WhatsApp';
    } else {
      waBtn.href = '#';
      waBtn.classList.add('disabled');
      waBtn.setAttribute('aria-disabled', 'true');
      waBtn.title = 'Nomor WhatsApp belum dikonfigurasi';
      waBtn.onclick = (e) => {
        e.preventDefault();
        if (confirm('Nomor WhatsApp resmi belum dikonfigurasi. Buka Pengaturan Kontak (CMS) untuk mengisinya secara manual?')) {
          openCmsTab('contact');
        }
      };
    }
  }
}

/* ============================================================
   ABOUT US PAGE (C1-C6)
============================================================ */
function renderAboutUs() {
  const a = SITE_CONFIG.about;

  // C1 Intro
  const introTitle = document.getElementById('about-intro-title');
  const introText = document.getElementById('about-intro-text');
  if (introTitle) introTitle.textContent = a.introTitle || 'About Plantera House';
  if (introText) introText.textContent = a.introText || '';

  const mainImg = document.getElementById('about-main-photo');
  if (mainImg) {
    mainImg.src = a.mainPhoto || 'images/hero-greenhouse.jpg';
    mainImg.alt = 'Plantera House';
  }

  // C2 Background Story
  const storyTitle = document.getElementById('story-heading');
  if (storyTitle) storyTitle.textContent = a.storyTitle || 'Our Story';

  const storyEl = document.getElementById('about-background-story');
  if (storyEl) {
    const paragraphs = String(a.backgroundStory || '').split(/\n\s*\n/).filter(Boolean);
    storyEl.innerHTML = paragraphs.length
      ? paragraphs.map(p => `<p>${esc(p)}</p>`).join('')
      : '<p class="placeholder">[DATA NEEDED]</p>';
  }

  const metaEl = document.getElementById('about-story-meta');
  if (metaEl && a.storyMeta) {
    const items = [
      { label: 'Tahun Berdiri', val: a.storyMeta.yearEstablished },
      { label: 'Lokasi', val: a.storyMeta.location },
      { label: 'Pengembang / Pendiri', val: a.storyMeta.founders }
    ].filter(x => x.val && x.val.trim());
    metaEl.innerHTML = items.map(x => `
      <div class="meta-pill">
        <div class="meta-pill-lbl">${esc(x.label)}</div>
        <div class="meta-pill-val">${esc(x.val)}</div>
      </div>
    `).join('');
  }

  const storyPhotosEl = document.getElementById('about-story-photos');
  if (storyPhotosEl) {
    const photos = (a.storyPhotos || []).filter(p => p && p.src);
    storyPhotosEl.innerHTML = photos.map((p, i) => `
      <div class="gallery-thumb" onclick='openGalleryLightbox(${JSON.stringify(photos)}, ${i})' role="button" tabindex="0" aria-label="Lihat foto dokumentasi ${i + 1}">
        <img src="${esc(p.src)}" alt="${esc(p.caption || 'Dokumentasi Plantera House')}" loading="lazy" />
        ${p.caption ? `<div class="gallery-thumb-caption">${esc(p.caption)}</div>` : ''}
      </div>
    `).join('');
  }

  // C3 Company Profile
  const profTitle = document.getElementById('profile-heading');
  if (profTitle) profTitle.textContent = a.profileTitle || 'Who We Are';

  const profGrid = document.getElementById('profile-grid');
  if (profGrid) {
    const cards = [
      { title: 'Siapa Plantera House?', val: a.whoWeAre },
      { title: 'Apa yang Dilakukan?', val: a.whatWeDo },
      { title: 'Fokus Utama', val: a.mainFocus },
      { title: 'Pendekatan', val: a.mainApproach },
      { title: 'Cakupan Kegiatan', val: a.scopeOfActivity }
    ].filter(c => c.val && c.val.trim());
    profGrid.innerHTML = cards.map(c => `
      <div class="profile-card">
        <h3>${esc(c.title)}</h3>
        <p>${esc(c.val)}</p>
      </div>
    `).join('');
  }

  const profPara = document.getElementById('about-profile-paragraph');
  if (profPara) {
    profPara.textContent = a.profileParagraph || '';
    profPara.style.display = a.profileParagraph ? '' : 'none';
  }

  // C4 Vision & C5 Mission
  const vTitle = document.getElementById('vision-title');
  if (vTitle) vTitle.textContent = a.visionTitle || 'Our Vision';
  const vText = document.getElementById('about-vision');
  if (vText) vText.textContent = a.vision || '[DATA NEEDED]';

  const mTitle = document.getElementById('mission-title');
  if (mTitle) mTitle.textContent = a.missionTitle || 'Our Mission';
  const mListEl = document.getElementById('about-mission-list');
  if (mListEl) {
    const missions = (a.missionList || []).filter(Boolean);
    mListEl.innerHTML = missions.length
      ? missions.map((m, idx) => `
          <div class="mission-item">
            <span class="mission-num">${idx + 1}</span>
            <span>${esc(m)}</span>
          </div>
        `).join('')
      : `<p class="placeholder">[DATA NEEDED]</p>`;
  }

  // C6 Milestones
  const tl = document.getElementById('milestones-timeline');
  if (tl) {
    tl.innerHTML = SITE_CONFIG.milestones.map((m, i) => `
      <div class="timeline-item reveal">
        <div class="timeline-content">
          <div class="timeline-phase">
            <span>${esc(m.phase)}</span>
            ${m.isPlan ? '<span class="badge badge-plan">RENCANA</span>' : '<span class="badge badge-active">TERCAPAI</span>'}
          </div>
          <div class="timeline-year">${esc(m.year)}</div>
          ${m.title ? `<div class="timeline-title">${esc(m.title)}</div>` : ''}
          <div class="timeline-desc">${esc(m.description)}</div>
          ${m.photo ? `<img src="${esc(m.photo)}" alt="${esc(m.title || m.phase)}" class="timeline-photo" onclick='openGalleryLightbox([${JSON.stringify({ src: m.photo, caption: (m.year + " — " + (m.title || m.phase)) })}], 0)' />` : ''}
        </div>
        <div class="timeline-dot ${m.isPlan ? 'is-plan' : ''}">${i + 1}</div>
        <div style="width:calc(50% - 36px);"></div>
      </div>
    `).join('');
  }
}

/* ============================================================
   OUR GREENHOUSE PAGE (D1-D4)
============================================================ */
function renderGreenhouse() {
  const gh = GREENHOUSE;
  const ov = gh.overview;

  const titleEl = document.getElementById('gh-page-title');
  const introEl = document.getElementById('gh-page-intro');
  if (titleEl) titleEl.textContent = ov.title || 'Our Greenhouse';
  if (introEl) introEl.textContent = ov.intro || '';

  const mainImg = document.getElementById('gh-main-img');
  if (mainImg) {
    mainImg.src = ov.mainPhoto || 'images/hero-greenhouse.jpg';
    mainImg.alt = 'Greenhouse Plantera House';
  }
  const ovDesc = document.getElementById('gh-overview-desc');
  if (ovDesc) ovDesc.textContent = ov.description;

  const kvGrid = document.getElementById('gh-kv-grid');
  if (kvGrid) {
    const kvItems = [
      { label: 'Lokasi', val: ov.location },
      { label: 'Jenis / Tipe', val: ov.type },
      { label: 'Luas / Dimensi', val: ov.dimensions },
      { label: 'Tahun Pembangunan / Rekonstruksi', val: ov.constructionYear },
      { label: 'Fungsi Utama', val: ov.purpose }
    ].filter(x => x.val && x.val.trim());
    kvGrid.innerHTML = kvItems.map(x => `
      <div class="info-kv-card">
        <div class="info-kv-lbl">${esc(x.label)}</div>
        <div class="info-kv-val">${esc(x.val)}</div>
      </div>
    `).join('');
  }

  const charList = document.getElementById('gh-char-list');
  if (charList) {
    charList.innerHTML = (ov.characteristics || []).map(c => `<div class="char-item">${esc(c)}</div>`).join('');
  }

  const ovGallery = document.getElementById('gh-overview-gallery');
  if (ovGallery) {
    const photos = (ov.photos || []).filter(p => p && p.src);
    ovGallery.innerHTML = photos.map((p, i) => `
      <div class="gallery-thumb" onclick='openGalleryLightbox(${JSON.stringify(photos)}, ${i})' role="button" tabindex="0" aria-label="Lihat foto greenhouse ${i + 1}">
        <img src="${esc(p.src)}" alt="${esc(p.caption || 'Greenhouse Plantera House')}" loading="lazy" />
        ${p.caption ? `<div class="gallery-thumb-caption">${esc(p.caption)}</div>` : ''}
      </div>
    `).join('');
  }

  // D2 Facilities (show only published)
  const facGrid = document.getElementById('facilities-grid');
  if (facGrid) {
    const pub = (gh.facilities || []).filter(f => f.published !== false);
    if (!pub.length) {
      facGrid.innerHTML = emptyState('Belum ada fasilitas dipublikasikan', 'Fasilitas greenhouse dapat ditambahkan melalui panel Admin CMS.');
    } else {
      facGrid.innerHTML = pub.map(f => {
        const statusCls = f.status === 'AKTIF' ? 'badge-active' : f.status === 'DALAM PENGEMBANGAN' ? 'badge-dev' : 'badge-inactive';
        return `
          <div class="card card-clickable" onclick="openFacilityModalById(${f.id})" role="button" tabindex="0" aria-label="Lihat detail ${esc(f.name)}" onkeypress="if(event.key==='Enter')openFacilityModalById(${f.id})">
            <div class="card-img-wrap">
              <img src="${esc(f.photo || 'images/placeholder-facility.svg')}" alt="${esc(f.name)}" class="card-img" />
            </div>
            <div class="card-body">
              <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
                ${f.category ? `<span class="badge">${esc(f.category)}</span>` : ''}
                ${f.status ? `<span class="badge ${statusCls}">${esc(f.status)}</span>` : ''}
              </div>
              <div class="card-title">${esc(f.name)}</div>
              <div class="card-desc">${esc(f.shortDescription)}</div>
              <span class="card-link">View Details →</span>
            </div>
          </div>
        `;
      }).join('');
    }
  }

  // D3 Hydroponic System
  const hy = gh.hydroponicSystem;
  const hyOv = document.getElementById('hydro-overview');
  const hySup = document.getElementById('hydro-support');
  if (hyOv) hyOv.textContent = hy.overview;
  if (hySup) hySup.textContent = hy.howItSupports;

  const hyKv = document.getElementById('hydro-kv-grid');
  if (hyKv) {
    const items = [
      { label: 'Jenis Sistem', val: hy.systemType },
      { label: 'Sumber Air', val: hy.waterSource },
      { label: 'Pengelolaan Nutrisi', val: hy.nutrientManagement },
      { label: 'Komponen Utama', val: hy.mainComponents },
      { label: 'Tanaman Pengguna Sistem', val: hy.supportedPlants }
    ].filter(x => x.val && x.val.trim());
    hyKv.innerHTML = items.map(x => `
      <div class="info-kv-card">
        <div class="info-kv-lbl">${esc(x.label)}</div>
        <div class="info-kv-val">${esc(x.val)}</div>
      </div>
    `).join('');
  }

  const hb = document.getElementById('hydro-benefits');
  if (hb) {
    hb.innerHTML = (hy.benefits || []).map(b => `<div class="char-item">${esc(b)}</div>`).join('');
  }

  const hg = document.getElementById('hydro-gallery');
  if (hg) {
    const photos = (hy.photos || []).filter(p => p && p.src);
    hg.innerHTML = photos.map((p, i) => `
      <div class="gallery-thumb" onclick='openGalleryLightbox(${JSON.stringify(photos)}, ${i})' role="button" tabindex="0">
        <img src="${esc(p.src)}" alt="${esc(p.caption || 'Sistem Hidroponik')}" loading="lazy" />
        ${p.caption ? `<div class="gallery-thumb-caption">${esc(p.caption)}</div>` : ''}
      </div>
    `).join('');
  }

  // D4 Conditions
  const cg = document.getElementById('conditions-grid');
  if (cg) {
    const conds = Array.isArray(gh.conditions) ? gh.conditions : Object.values(gh.conditions || {});
    cg.innerHTML = conds.map(c => `
      <div class="condition-card">
        <div class="condition-head">
          <span class="condition-icon" aria-hidden="true">${esc(c.icon || '📊')}</span>
          <span class="condition-label">${esc(c.parameter || c.label)}</span>
        </div>
        <div class="condition-value">${esc(c.value || '[DATA NEEDED]')}</div>
        ${c.measurementTime ? `<div class="condition-meta"><strong>Waktu:</strong> ${esc(c.measurementTime)}</div>` : ''}
        ${c.toolSource ? `<div class="condition-meta"><strong>Alat/Sumber:</strong> ${esc(c.toolSource)}</div>` : ''}
        ${c.managementNote ? `<div class="condition-note">${esc(c.managementNote)}</div>` : ''}
      </div>
    `).join('');
  }
}

function openFacilityModalById(id) {
  const f = (GREENHOUSE.facilities || []).find(x => x.id === id);
  if (!f) return;
  document.getElementById('facility-modal-title').textContent = f.name;
  document.getElementById('facility-modal-img').src = f.photo || 'images/placeholder-facility.svg';
  document.getElementById('facility-modal-img').alt = f.name;

  const statusCls = f.status === 'AKTIF' ? 'badge-active' : f.status === 'DALAM PENGEMBANGAN' ? 'badge-dev' : 'badge-inactive';
  document.getElementById('facility-modal-badges').innerHTML = `
    ${f.category ? `<span class="badge">${esc(f.category)}</span>` : ''}
    ${f.status ? `<span class="badge ${statusCls}">${esc(f.status)}</span>` : ''}
  `;

  let html = '';
  if (f.locationInGreenhouse) html += `<p style="margin-bottom:12px;"><strong>Area Penempatan:</strong> ${esc(f.locationInGreenhouse)}</p>`;
  if (f.shortDescription) html += `<p style="margin-bottom:12px;"><strong>Ringkasan:</strong> ${esc(f.shortDescription)}</p>`;
  if (f.functionDetail) html += `<p style="margin-bottom:12px;"><strong>Fungsi:</strong> ${esc(f.functionDetail)}</p>`;
  if (f.usageDetail) html += `<p style="margin-bottom:12px;"><strong>Cara Penggunaan:</strong> ${esc(f.usageDetail)}</p>`;
  if (f.detailedDescription) html += `<p>${esc(f.detailedDescription)}</p>`;

  document.getElementById('facility-modal-desc').innerHTML = html;
  document.getElementById('facilityModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeFacilityModal() {
  document.getElementById('facilityModal').classList.remove('open');
  document.body.style.overflow = '';
}

/* ============================================================
   OUR INNOVATION PAGE & DETAIL (E1-E4)
============================================================ */
function renderInnovations() {
  const filterBar = document.getElementById('innovation-filter-bar');
  const grid = document.getElementById('innovations-grid');
  if (!grid) return;

  const published = INNOVATIONS.innovations
    .filter(i => i.published !== false)
    .sort((a, b) => (a.order || 99) - (b.order || 99));

  // Filter bar shows only categories used or All
  if (filterBar) {
    const usedCats = ['All', ...new Set(published.map(i => i.category).filter(Boolean))];
    filterBar.innerHTML = usedCats.map(cat => `
      <button class="filter-pill ${activeInnovationCategory === cat ? 'active' : ''}" onclick="setInnovationCategory('${escAttr(cat)}')">
        ${cat === 'All' ? 'Semua Inovasi' : esc(cat)}
      </button>
    `).join('');
  }

  const filtered = activeInnovationCategory === 'All'
    ? published
    : published.filter(i => i.category === activeInnovationCategory);

  if (filtered.length === 0) {
    grid.innerHTML = emptyState(
      'Innovation information is coming soon.',
      'Kami sedang menyiapkan informasi dan dokumentasi mengenai inovasi yang diterapkan dalam pengembangan greenhouse Plantera House. Informasi akan ditampilkan setelah data dan dokumentasi terkait siap dipublikasikan.'
    );
    return;
  }
  grid.innerHTML = filtered.map(inn => innovationCard(inn)).join('');
}

function setInnovationCategory(cat) {
  activeInnovationCategory = cat;
  renderInnovations();
}

function innovationCard(inn) {
  return `
    <div class="card card-clickable" onclick="navigate('/our-innovation','${escAttr(inn.slug)}')" role="button" tabindex="0" aria-label="Pelajari ${esc(inn.name)}" onkeypress="if(event.key==='Enter')navigate('/our-innovation','${escAttr(inn.slug)}')">
      <div class="card-img-wrap">
        <img src="${esc(inn.mainPhoto || 'images/placeholder-innovation.svg')}" alt="${esc(inn.name)}" class="card-img" />
      </div>
      <div class="card-body">
        <div style="margin-bottom:8px;"><span class="badge">${esc(inn.category)}</span></div>
        <div class="card-title">${esc(inn.name)}</div>
        <div class="card-desc">${esc(inn.shortDescription)}</div>
        <span class="card-link">Learn More →</span>
      </div>
    </div>
  `;
}

function renderInnovationDetail(slug) {
  const inn = INNOVATIONS.innovations.find(i => i.slug === slug);
  if (!inn) {
    document.getElementById('inn-detail-title').textContent = 'Inovasi tidak ditemukan.';
    return;
  }

  document.title = `${inn.name} — Our Innovation — Plantera House`;
  document.getElementById('inn-detail-breadcrumb').innerHTML = `
    <a onclick="navigate('/')">Home</a><span class="sep">/</span>
    <a onclick="navigate('/our-innovation')">Our Innovation</a><span class="sep">/</span>
    <span>${esc(inn.name)}</span>
  `;
  document.getElementById('inn-detail-category').textContent = inn.category;
  document.getElementById('inn-detail-title').textContent = inn.name;
  document.getElementById('inn-detail-short').textContent = inn.shortDescription || '';

  const allPhotos = buildPhotoObjects(inn.mainPhoto, inn.additionalPhotos, inn.name);
  const mainImg = document.getElementById('inn-detail-main-img');
  mainImg.src = inn.mainPhoto || 'images/placeholder-innovation.svg';
  mainImg.alt = inn.name;
  mainImg.onclick = () => openGalleryLightbox(allPhotos, 0);

  // Gallery
  const galSec = document.getElementById('inn-gallery-section');
  const galEl = document.getElementById('inn-detail-gallery');
  if (allPhotos.length > 1) {
    galSec.style.display = '';
    galEl.innerHTML = allPhotos.map((p, i) => `
      <div class="gallery-thumb" onclick='openGalleryLightbox(${JSON.stringify(allPhotos)}, ${i})' role="button" tabindex="0" aria-label="Lihat foto ${i + 1}">
        <img src="${esc(p.src)}" alt="${esc(p.caption || inn.name)}" loading="lazy" />
        ${p.caption ? `<div class="gallery-thumb-caption">${esc(p.caption)}</div>` : ''}
      </div>
    `).join('');
  } else {
    galSec.style.display = 'none';
  }

  // Rich description
  document.getElementById('inn-detail-desc').innerHTML = sanitizeRichHtml(inn.fullDescription || '');

  // Challenge
  const ch = inn.challenge || {};
  document.getElementById('inn-detail-challenge').innerHTML = [
    { label: 'Kondisi Sebelumnya', val: ch.previousCondition },
    { label: 'Masalah Teridentifikasi', val: ch.identifiedProblem },
    { label: 'Dampak & Keterbatasan', val: ch.limitations },
    { label: 'Alasan Perbaikan Diperlukan', val: ch.reasonForImprovement }
  ].filter(x => x.val).map(x => `
    <div class="challenge-item">
      <h4>${x.label}</h4>
      <p>${esc(x.val)}</p>
    </div>
  `).join('');

  // Solution
  const sol = inn.solution || {};
  document.getElementById('inn-detail-solution').innerHTML = [
    { label: 'Solusi yang Diterapkan', val: sol.whatItIs },
    { label: 'Alasan Pemilihan', val: sol.whySelected },
    { label: 'Bagian Greenhouse yang Diubah', val: sol.affectedArea },
    { label: 'Tahapan Penerapan', val: sol.howImplemented },
    { label: 'Cara Kerja', val: sol.howItWorks }
  ].filter(x => x.val).map(x => `
    <div class="solution-item">
      <h4>${x.label}</h4>
      <p>${esc(x.val)}</p>
    </div>
  `).join('');

  // Benefits
  const benSec = document.getElementById('inn-benefits-section');
  const benEl = document.getElementById('inn-detail-benefits');
  if (inn.benefits && inn.benefits.length > 0) {
    benSec.style.display = '';
    benEl.innerHTML = inn.benefits.map(b => `
      <div class="benefit-card">
        <div class="icon">${esc(b.icon || '✅')}</div>
        <p>${esc(b.text || b)}</p>
      </div>
    `).join('');
  } else {
    benSec.style.display = 'none';
  }

  // Technical Info (hide if disabled or empty)
  const techSec = document.getElementById('inn-tech-section');
  const techEl = document.getElementById('inn-detail-tech');
  if (inn.technicalInfo && inn.technicalInfo.enabled && inn.technicalInfo.fields && inn.technicalInfo.fields.length > 0) {
    techSec.style.display = '';
    techEl.innerHTML = inn.technicalInfo.fields.map(f => `
      <tr><td>${esc(f.label)}</td><td>${esc(f.value)}</td></tr>
    `).join('');
  } else {
    techSec.style.display = 'none';
  }

  // Before & After (hide if disabled or missing images)
  const baSec = document.getElementById('inn-ba-section');
  const baEl = document.getElementById('inn-detail-ba');
  const ba = inn.beforeAfter;
  if (ba && ba.enabled && ba.beforePhoto && ba.afterPhoto) {
    baSec.style.display = '';
    const baPhotos = [
      { src: ba.beforePhoto, caption: 'BEFORE — Kondisi Sebelum Rekonstruksi' },
      { src: ba.afterPhoto, caption: 'AFTER — Kondisi Setelah Rekonstruksi' }
    ];
    baEl.innerHTML = `
      <div class="ba-controls">
        <div style="display:flex;gap:8px;">
          <button class="btn btn-sm btn-primary" id="ba-mode-slider" onclick="setBaMode('slider')">Mode Slider</button>
          <button class="btn btn-sm btn-secondary" id="ba-mode-side" onclick="setBaMode('side')">Mode Berdampingan</button>
        </div>
        <div style="display:flex;gap:8px;">
          <button class="btn btn-sm btn-ghost" onclick='openGalleryLightbox(${JSON.stringify(baPhotos)}, 0)'>🔍 Perbesar Before</button>
          <button class="btn btn-sm btn-ghost" onclick='openGalleryLightbox(${JSON.stringify(baPhotos)}, 1)'>🔍 Perbesar After</button>
        </div>
      </div>
      <div id="ba-view-slider">
        <div class="ba-slider-wrap">
          <img src="${esc(ba.beforePhoto)}" alt="Kondisi Sebelum" />
          <div class="ba-after-clip" id="ba-after-clip" style="clip-path: inset(0 0 0 50%);">
            <img src="${esc(ba.afterPhoto)}" alt="Kondisi Sesudah" />
          </div>
          <span class="ba-tag before">BEFORE</span>
          <span class="ba-tag after">AFTER</span>
          <div class="ba-handle" id="ba-handle" style="left:50%;">
            <div class="ba-handle-knob">⇄</div>
          </div>
          <input type="range" min="0" max="100" value="50" class="ba-range" aria-label="Geser perbandingan Before dan After" oninput="updateBaSlider(this.value)" />
        </div>
      </div>
      <div id="ba-view-side" style="display:none;">
        <div class="before-after-grid">
          <div>
            <div class="ba-label before">BEFORE</div>
            <img src="${esc(ba.beforePhoto)}" alt="Kondisi Sebelum" class="ba-img" onclick='openGalleryLightbox(${JSON.stringify(baPhotos)}, 0)' />
          </div>
          <div>
            <div class="ba-label after">AFTER</div>
            <img src="${esc(ba.afterPhoto)}" alt="Kondisi Sesudah" class="ba-img" onclick='openGalleryLightbox(${JSON.stringify(baPhotos)}, 1)' />
          </div>
        </div>
      </div>
      ${ba.description ? `<p style="margin-top:14px;color:var(--clr-text-muted);font-size:.92rem;"><strong>Keterangan Perubahan:</strong> ${esc(ba.description)}</p>` : ''}
    `;
  } else {
    baSec.style.display = 'none';
  }

  // Timeline (hide if disabled or empty)
  const tlSec = document.getElementById('inn-timeline-section');
  const tlEl = document.getElementById('inn-detail-timeline');
  if (inn.timeline && inn.timeline.enabled && inn.timeline.steps && inn.timeline.steps.length > 0) {
    tlSec.style.display = '';
    tlEl.innerHTML = inn.timeline.steps.map((step, i) => `
      <div class="inn-tl-step">
        <div class="inn-tl-dot">${i + 1}</div>
        <div class="inn-tl-body">
          ${step.phase ? `<div style="font-size:.74rem;font-weight:700;text-transform:uppercase;color:var(--clr-text-light);letter-spacing:.08em;">${esc(step.phase)}</div>` : ''}
          <h4>${esc(step.title || step.phase || 'Tahap ' + (i + 1))}</h4>
          ${step.date ? `<div class="tl-date">${esc(step.date)}</div>` : ''}
          <p>${esc(step.description || '')}</p>
          ${step.photo ? `<img src="${esc(step.photo)}" alt="${esc(step.title || step.phase)}" style="max-width:340px;margin-top:10px;border-radius:8px;cursor:pointer;" onclick='openGalleryLightbox([${JSON.stringify({ src: step.photo, caption: step.title || step.phase })}], 0)' />` : ''}
        </div>
      </div>
    `).join('');
  } else {
    tlSec.style.display = 'none';
  }

  // Additional info
  const addSec = document.getElementById('inn-additional-section');
  const addEl = document.getElementById('inn-detail-additional');
  if (inn.additionalInfo && inn.additionalInfo.trim()) {
    addSec.style.display = '';
    addEl.textContent = inn.additionalInfo;
  } else {
    addSec.style.display = 'none';
  }
}

function updateBaSlider(val) {
  const clip = document.getElementById('ba-after-clip');
  const handle = document.getElementById('ba-handle');
  if (clip) clip.style.clipPath = `inset(0 0 0 ${val}%)`;
  if (handle) handle.style.left = `${val}%`;
}

function setBaMode(mode) {
  const s = document.getElementById('ba-view-slider');
  const side = document.getElementById('ba-view-side');
  const bs = document.getElementById('ba-mode-slider');
  const bside = document.getElementById('ba-mode-side');
  if (!s || !side) return;
  if (mode === 'slider') {
    s.style.display = '';
    side.style.display = 'none';
    bs.className = 'btn btn-sm btn-primary';
    bside.className = 'btn btn-sm btn-secondary';
  } else {
    s.style.display = 'none';
    side.style.display = '';
    bs.className = 'btn btn-sm btn-secondary';
    bside.className = 'btn btn-sm btn-primary';
  }
}

/* ============================================================
   OUR PLANTS PAGE & DETAIL (F1-F3)
============================================================ */
function renderPlants() {
  const grid = document.getElementById('plants-grid');
  if (!grid) return;
  const items = PLANTS.plants
    .filter(p => p.published !== false)
    .sort((a, b) => (a.order || 99) - (b.order || 99));
  if (!items.length) {
    grid.innerHTML = emptyState('Belum ada data tanaman dipublikasikan', 'Data tanaman yang dibudidayakan di Plantera House dapat ditambahkan melalui panel Admin CMS.');
    return;
  }
  grid.innerHTML = items.map(p => plantCard(p)).join('');
}

function plantCard(p) {
  return `
    <div class="card card-clickable" onclick="navigate('/our-plants','${escAttr(p.slug)}')" role="button" tabindex="0" aria-label="Lihat detail ${esc(p.name)}" onkeypress="if(event.key==='Enter')navigate('/our-plants','${escAttr(p.slug)}')">
      <div class="card-img-wrap">
        <img src="${esc(p.mainPhoto || 'images/placeholder-plant.svg')}" alt="${esc(p.name)}" class="card-img" />
      </div>
      <div class="card-body">
        <div class="card-title">${esc(p.name)}</div>
        ${p.scientificName ? `<div class="card-subtitle">${esc(p.scientificName)}</div>` : ''}
        <div class="card-desc">${esc(p.shortDescription)}</div>
        <span class="card-link">View Details →</span>
      </div>
    </div>
  `;
}

function renderPlantDetail(slug) {
  const p = PLANTS.plants.find(x => x.slug === slug);
  if (!p) {
    document.getElementById('plant-detail-name').textContent = 'Tanaman tidak ditemukan.';
    return;
  }

  document.title = `${p.name} — Our Plants — Plantera House`;
  document.getElementById('plant-detail-breadcrumb').innerHTML = `
    <a onclick="navigate('/')">Home</a><span class="sep">/</span>
    <a onclick="navigate('/our-plants')">Our Plants</a><span class="sep">/</span>
    <span>${esc(p.name)}</span>
  `;
  document.getElementById('plant-detail-name').textContent = p.name;
  const sciEl = document.getElementById('plant-detail-scientific');
  if (sciEl) {
    sciEl.textContent = p.scientificName || '';
    sciEl.style.display = p.scientificName ? '' : 'none';
  }

  const allPhotos = buildPhotoObjects(p.mainPhoto, p.additionalPhotos, p.name);
  const img = document.getElementById('plant-detail-img');
  img.src = p.mainPhoto || 'images/placeholder-plant.svg';
  img.alt = p.name;
  img.parentElement.onclick = () => openGalleryLightbox(allPhotos, 0);

  document.getElementById('plant-detail-desc').textContent = p.description || '';

  const req = p.environmentalRequirements || {};
  const envItems = [
    { label: 'Suhu (Temperature)', val: req.temperature, icon: '🌡️' },
    { label: 'Kelembapan (Humidity)', val: req.humidity, icon: '💧' },
    { label: 'Pencahayaan (Lighting)', val: req.lighting, icon: '☀️' },
    { label: 'Lingkungan Tumbuh', val: req.growingEnvironment, icon: '🌿' },
    { label: 'Karakteristik Umum', val: req.generalCharacteristics, icon: '📋' }
  ].filter(x => x.val && x.val.trim());

  document.getElementById('plant-env-req-grid').innerHTML = envItems.map(x => `
    <div class="env-req-card">
      <h4>${x.icon} ${x.label}</h4>
      <p>${esc(x.val)}</p>
    </div>
  `).join('');

  const growEl = document.getElementById('plant-growing-info');
  const lines = String(p.growingInformation || '').split('\n').filter(Boolean);
  growEl.innerHTML = lines.map(line => {
    const idx = line.indexOf(':');
    if (idx > 0 && idx < 40) {
      return `<p style="margin-bottom:8px;"><strong style="color:var(--clr-primary-dark);">${esc(line.slice(0, idx))}:</strong> ${esc(line.slice(idx + 1).trim())}</p>`;
    }
    return `<p style="margin-bottom:8px;">${esc(line)}</p>`;
  }).join('');

  const galSec = document.getElementById('plant-gallery-section');
  const galEl = document.getElementById('plant-detail-gallery');
  if (allPhotos.length > 0) {
    galSec.style.display = '';
    galEl.innerHTML = allPhotos.map((ph, i) => `
      <div class="gallery-thumb" onclick='openGalleryLightbox(${JSON.stringify(allPhotos)}, ${i})' role="button" tabindex="0">
        <img src="${esc(ph.src)}" alt="${esc(ph.caption || p.name)}" loading="lazy" />
        ${ph.caption ? `<div class="gallery-thumb-caption">${esc(ph.caption)}</div>` : ''}
      </div>
    `).join('');
  } else {
    galSec.style.display = 'none';
  }

  const addSec = document.getElementById('plant-additional-section');
  const addEl = document.getElementById('plant-detail-additional');
  if (p.additionalInfo && p.additionalInfo.trim()) {
    addSec.style.display = '';
    addEl.textContent = p.additionalInfo;
  } else {
    addSec.style.display = 'none';
  }
}

/* ============================================================
   CONTACT US PAGE (G1-G3) & FOOTER (H)
============================================================ */
function resolveWhatsappUrl(num) {
  if (!num || num.includes('[')) return { valid: false, url: '' };
  const digits = String(num).replace(/[^0-9]/g, '');
  if (digits.length < 7) return { valid: false, url: '' };
  return { valid: true, url: `https://wa.me/${digits}` };
}

function isValidExternalUrl(url) {
  return Boolean(url && !url.includes('[') && /^https?:\/\//i.test(url.trim()));
}

function isValidEmail(email) {
  return Boolean(email && !email.includes('[') && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()));
}

function renderContactPage() {
  const b = SITE_CONFIG.business;
  const wa = resolveWhatsappUrl(b.whatsappNumber);
  const igOk = isValidExternalUrl(b.instagramUrl);
  const ttOk = isValidExternalUrl(b.tiktokUrl);
  const emOk = isValidEmail(b.email);
  const webOk = isValidExternalUrl(b.officialWebsite);

  const channels = [
    {
      icon: '💬', cls: 'whatsapp', label: 'WhatsApp',
      value: wa.valid ? b.whatsappNumber : '[WHATSAPP NUMBER — Belum dikonfigurasi]',
      actionLabel: 'Chat on WhatsApp →',
      href: wa.valid ? wa.url : null,
      external: true
    },
    {
      icon: '📷', cls: 'instagram', label: 'Instagram',
      value: igOk ? b.instagramUrl : '[INSTAGRAM URL — Belum dikonfigurasi]',
      actionLabel: 'Follow on Instagram →',
      href: igOk ? b.instagramUrl : null,
      external: true
    },
    {
      icon: '🎵', cls: 'tiktok', label: 'TikTok',
      value: ttOk ? b.tiktokUrl : '[TIKTOK URL — Belum dikonfigurasi]',
      actionLabel: 'Follow on TikTok →',
      href: ttOk ? b.tiktokUrl : null,
      external: true
    },
    {
      icon: '📧', cls: 'email', label: 'Email',
      value: emOk ? b.email : '[EMAIL ADDRESS — Belum dikonfigurasi]',
      actionLabel: 'Send an Email →',
      href: emOk ? `mailto:${b.email.trim()}` : null,
      external: false
    }
  ];
  if (webOk) {
    channels.push({
      icon: '🌐', cls: 'website', label: 'Official Website',
      value: b.officialWebsite, actionLabel: 'Visit Website →',
      href: b.officialWebsite, external: true
    });
  }
  if (b.publicAddress && b.publicAddress.trim()) {
    channels.push({
      icon: '📍', cls: 'address', label: 'Alamat',
      value: b.publicAddress, actionLabel: '',
      href: null, external: false, isInfoOnly: true
    });
  }

  const list = document.getElementById('contact-methods-list');
  if (list) {
    list.innerHTML = channels.map(m => {
      if (m.href) {
        return `<a href="${esc(m.href)}" class="contact-method" ${m.external ? 'target="_blank" rel="noopener noreferrer"' : ''}>
          <div class="contact-method-icon ${m.cls}">${m.icon}</div>
          <div>
            <div class="contact-method-label">${m.label}</div>
            <div class="contact-method-value">${esc(m.value)}</div>
            <div class="contact-method-action">${m.actionLabel}</div>
          </div>
        </a>`;
      }
      if (m.isInfoOnly) {
        return `<div class="contact-method">
          <div class="contact-method-icon ${m.cls}">${m.icon}</div>
          <div>
            <div class="contact-method-label">${m.label}</div>
            <div class="contact-method-value">${esc(m.value)}</div>
          </div>
        </div>`;
      }
      return `<div class="contact-method disabled" role="group" aria-label="${m.label} belum dikonfigurasi">
        <div class="contact-method-icon ${m.cls}">${m.icon}</div>
        <div style="flex:1;">
          <div class="contact-method-label">${m.label}</div>
          <div class="contact-method-value" style="color:var(--clr-danger);font-size:.86rem;">${esc(m.value)}</div>
          <button type="button" class="btn btn-xs btn-ghost" style="margin-top:6px;" onclick="openCmsTab('contact')">Isi Manual di CMS →</button>
        </div>
      </div>`;
    }).join('');
  }

  // Phone required indicator
  const phoneReqMark = document.getElementById('cf-phone-req');
  const phoneInput = document.getElementById('cf-phone');
  if (phoneReqMark && phoneInput) {
    phoneReqMark.style.display = b.phoneRequired ? 'inline' : 'none';
    phoneInput.required = Boolean(b.phoneRequired);
  }

  // Form integration banner
  const notice = document.getElementById('contact-form-integration-notice');
  if (notice) {
    if (isValidExternalUrl(b.formEndpoint)) {
      notice.style.display = 'none';
    } else {
      notice.style.display = '';
    }
  }
}

function renderFooter() {
  const b = SITE_CONFIG.business;
  const descEl = document.getElementById('footer-desc');
  if (descEl) descEl.textContent = (SITE_CONFIG.footer && SITE_CONFIG.footer.description) || b.shortDescription;

  const wa = resolveWhatsappUrl(b.whatsappNumber);
  const igOk = isValidExternalUrl(b.instagramUrl);
  const ttOk = isValidExternalUrl(b.tiktokUrl);
  const emOk = isValidEmail(b.email);

  const social = document.getElementById('footer-social');
  if (social) {
    const links = [];
    if (igOk) links.push(`<a href="${esc(b.instagramUrl)}" class="footer-social-link" target="_blank" rel="noopener noreferrer" aria-label="Instagram Plantera House">📷</a>`);
    if (ttOk) links.push(`<a href="${esc(b.tiktokUrl)}" class="footer-social-link" target="_blank" rel="noopener noreferrer" aria-label="TikTok Plantera House">🎵</a>`);
    if (wa.valid) links.push(`<a href="${esc(wa.url)}" class="footer-social-link" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Plantera House">💬</a>`);
    if (emOk) links.push(`<a href="mailto:${esc(b.email)}" class="footer-social-link" aria-label="Email Plantera House">📧</a>`);
    social.innerHTML = links.join('') || '<span style="font-size:.8rem;color:rgba(255,255,255,.55);">Kanal sosial belum dikonfigurasi — isi melalui CMS</span>';
  }

  const fc = document.getElementById('footer-contact-items');
  if (fc) {
    const items = [];
    if (wa.valid) items.push(`<a href="${esc(wa.url)}" class="footer-contact-item" target="_blank" rel="noopener noreferrer">💬 ${esc(b.whatsappNumber)}</a>`);
    if (emOk) items.push(`<a href="mailto:${esc(b.email)}" class="footer-contact-item">📧 ${esc(b.email)}</a>`);
    if (igOk) items.push(`<a href="${esc(b.instagramUrl)}" class="footer-contact-item" target="_blank" rel="noopener noreferrer">📷 Instagram</a>`);
    if (ttOk) items.push(`<a href="${esc(b.tiktokUrl)}" class="footer-contact-item" target="_blank" rel="noopener noreferrer">🎵 TikTok</a>`);
    fc.innerHTML = items.join('') || '<button type="button" class="btn btn-xs btn-outline-white" onclick="openCmsTab(\'contact\')">Konfigurasi Kontak →</button>';
  }
}

/* ============================================================
   CONTACT FORM SUBMISSION (G3)
============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validateContactForm()) return;

    const btn = document.getElementById('form-submit-btn');
    const statusEl = document.getElementById('form-status');
    const endpoint = SITE_CONFIG.business.formEndpoint;

    if (!isValidExternalUrl(endpoint)) {
      statusEl.className = 'form-status warning';
      statusEl.innerHTML = 'Layanan pengiriman formulir (backend / Formspree / endpoint email) belum dikonfigurasi oleh administrator. Silakan isi URL endpoint pada <strong>Pengaturan Kontak (CMS)</strong> agar pesan dapat terkirim.';
      return;
    }

    btn.textContent = 'Mengirim…';
    btn.disabled = true;
    statusEl.className = 'form-status';

    try {
      const formData = new FormData(form);
      const res = await fetch(endpoint.trim(), {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
      });
      if (res.ok) {
        statusEl.className = 'form-status success';
        statusEl.textContent = 'Thank you. Your message has been sent to Plantera House.';
        form.reset();
      } else {
        throw new Error('HTTP ' + res.status);
      }
    } catch (err) {
      statusEl.className = 'form-status error-state';
      statusEl.textContent = 'Pesan belum berhasil dikirim. Silakan periksa kembali data Anda atau hubungi Plantera House melalui kanal kontak resmi.';
    } finally {
      btn.textContent = 'Send Message';
      btn.disabled = false;
    }
  });

  ['cf-name', 'cf-email', 'cf-phone', 'cf-subject', 'cf-message'].forEach(id => {
    const inp = document.getElementById(id);
    if (inp) {
      inp.addEventListener('input', () => {
        inp.classList.remove('error');
        const err = document.getElementById('err-' + id.replace('cf-', ''));
        if (err) err.classList.remove('show');
      });
    }
  });
});

function validateContactForm() {
  let valid = true;
  const name = document.getElementById('cf-name');
  const email = document.getElementById('cf-email');
  const phone = document.getElementById('cf-phone');
  const subject = document.getElementById('cf-subject');
  const message = document.getElementById('cf-message');

  const toggleErr = (id, input, bad) => {
    const errEl = document.getElementById(id);
    if (bad) {
      if (errEl) errEl.classList.add('show');
      input.classList.add('error');
      valid = false;
    } else {
      if (errEl) errEl.classList.remove('show');
      input.classList.remove('error');
    }
  };

  toggleErr('err-name', name, !name.value.trim());
  toggleErr('err-email', email, !isValidEmail(email.value));
  if (SITE_CONFIG.business.phoneRequired) {
    toggleErr('err-phone', phone, !phone.value.trim());
  } else {
    toggleErr('err-phone', phone, false);
  }
  toggleErr('err-subject', subject, !subject.value.trim());
  toggleErr('err-message', message, !message.value.trim());
  return valid;
}

/* ============================================================
   GALLERY LIGHTBOX (Prev, Next, Close, Zoom, Keyboard, Touch)
============================================================ */
let lbItems = [];
let lbIndex = 0;
let lbScale = 1;

function buildPhotoObjects(mainSrc, additional, defaultCaption) {
  const list = [];
  if (mainSrc) list.push({ src: mainSrc, caption: defaultCaption || '' });
  (additional || []).forEach(item => {
    if (typeof item === 'string' && item) {
      if (!list.some(x => x.src === item)) list.push({ src: item, caption: defaultCaption || '' });
    } else if (item && item.src) {
      if (!list.some(x => x.src === item.src)) list.push({ src: item.src, caption: item.caption || '' });
    }
  });
  return list;
}

function openGalleryLightbox(photos, startIndex) {
  lbItems = (photos || []).map(p => typeof p === 'string' ? { src: p, caption: '' } : p).filter(p => p && p.src);
  if (!lbItems.length) return;
  lbIndex = Math.max(0, Math.min(startIndex || 0, lbItems.length - 1));
  lbScale = 1;
  updateLightbox();
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
  lbScale = 1;
}

function updateLightbox() {
  const item = lbItems[lbIndex];
  const img = document.getElementById('lightbox-img');
  img.src = item.src;
  img.alt = item.caption || `Foto ${lbIndex + 1}`;
  img.style.transform = `scale(${lbScale})`;
  document.getElementById('lightbox-caption').textContent = item.caption || '';
  document.getElementById('lightbox-counter').textContent = lbItems.length > 1 ? `${lbIndex + 1} / ${lbItems.length}` : '1 / 1';
}

function lightboxPrev() {
  if (lbItems.length > 1) {
    lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length;
    lbScale = 1;
    updateLightbox();
  }
}
function lightboxNext() {
  if (lbItems.length > 1) {
    lbIndex = (lbIndex + 1) % lbItems.length;
    lbScale = 1;
    updateLightbox();
  }
}
function lightboxZoom(factor) {
  lbScale = Math.min(Math.max(lbScale * factor, 0.5), 4);
  document.getElementById('lightbox-img').style.transform = `scale(${lbScale})`;
}
function lightboxReset() {
  lbScale = 1;
  document.getElementById('lightbox-img').style.transform = 'scale(1)';
}

document.addEventListener('keydown', e => {
  const lb = document.getElementById('lightbox');
  if (lb && lb.classList.contains('open')) {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') lightboxPrev();
    if (e.key === 'ArrowRight') lightboxNext();
    if (e.key === '+' || e.key === '=') lightboxZoom(1.2);
    if (e.key === '-') lightboxZoom(1 / 1.2);
  }
  const fm = document.getElementById('facilityModal');
  if (fm && fm.classList.contains('open') && e.key === 'Escape') closeFacilityModal();
});

document.addEventListener('DOMContentLoaded', () => {
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  let touchStartX = 0;
  lb.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 45) dx < 0 ? lightboxNext() : lightboxPrev();
  });
});

/* ============================================================
   HELPERS
============================================================ */
function initReveal() {
  const els = document.querySelectorAll('.page.active .reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('visible'));
    return;
  }
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.06 });
  els.forEach(el => {
    obs.observe(el);
    if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('visible');
  });
}

function emptyState(title, desc) {
  return `<div class="empty-state" style="grid-column:1/-1;">
    <div class="empty-state-icon">🌱</div>
    <h3>${esc(title)}</h3>
    <p>${esc(desc)}</p>
  </div>`;
}

function esc(str) {
  if (str === null || str === undefined) return '';
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function escAttr(str) {
  if (str === null || str === undefined) return '';
  return String(str).replace(/'/g, '&#39;').replace(/"/g, '&quot;');
}

function sanitizeRichHtml(html) {
  const tpl = document.createElement('template');
  tpl.innerHTML = html || '';
  const allowedTags = new Set(['H2', 'H3', 'H4', 'P', 'BR', 'STRONG', 'B', 'EM', 'I', 'U', 'UL', 'OL', 'LI', 'A', 'IMG', 'BLOCKQUOTE']);
  const walk = (node) => {
    const children = Array.from(node.childNodes);
    children.forEach(child => {
      if (child.nodeType === 1) {
        if (!allowedTags.has(child.tagName)) {
          child.replaceWith(document.createTextNode(child.textContent));
        } else {
          Array.from(child.attributes).forEach(attr => {
            const name = attr.name.toLowerCase();
            if (child.tagName === 'A' && (name === 'href' || name === 'target' || name === 'rel')) return;
            if (child.tagName === 'IMG' && (name === 'src' || name === 'alt')) return;
            child.removeAttribute(attr.name);
          });
          if (child.tagName === 'A') {
            const href = child.getAttribute('href') || '';
            if (/^javascript:/i.test(href)) child.removeAttribute('href');
            child.setAttribute('target', '_blank');
            child.setAttribute('rel', 'noopener noreferrer');
          }
          walk(child);
        }
      }
    });
  };
  walk(tpl.content);
  return tpl.innerHTML;
}

window.addEventListener('DOMContentLoaded', loadContent);
