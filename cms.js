/* ============================================================
   PLANTERA HOUSE — Interactive Manual CMS / Admin Workspace
   Mendukung I1–I5 + Home, upload foto lokal, URL/pilihan foto,
   Add / Edit / Delete / Reorder / Draft-Published / Export JSON.
============================================================ */

let activeCmsTab = 'about';
let editingInnovationId = null;
let editingPlantId = null;
let editingFacilityId = null;

function switchCmsTab(tab) {
  activeCmsTab = tab;
  editingInnovationId = null;
  editingPlantId = null;
  editingFacilityId = null;
  renderCmsWorkspace();
}

function showCmsToast(msg) {
  const t = document.getElementById('cms-toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

/* Compress uploaded image to DataURL so it fits smoothly in localStorage */
function handleImageFileUpload(file, callback) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      const maxW = 1200;
      let w = img.width;
      let h = img.height;
      if (w > maxW) {
        h = Math.round(h * (maxW / w));
        w = maxW;
      }
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, w, h);
      callback(canvas.toDataURL('image/jpeg', 0.82));
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function imageInputBlock(inputId, currentValue, labelText) {
  const safeVal = esc(currentValue || '');
  const opts = AVAILABLE_IMAGES.map(im =>
    `<option value="${esc(im.path)}" ${currentValue === im.path ? 'selected' : ''}>${esc(im.label)}</option>`
  ).join('');
  return `
    <div class="form-group">
      <label>${esc(labelText)}</label>
      <div class="img-picker-row">
        <img id="${inputId}-preview" src="${safeVal || 'images/placeholder-greenhouse.svg'}" alt="Preview" class="img-picker-preview" />
        <div style="flex:1;min-width:220px;display:flex;flex-direction:column;gap:8px;">
          <input type="text" id="${inputId}" class="form-control" value="${safeVal}" placeholder="images/nama-foto.jpg atau URL / upload file" oninput="document.getElementById('${inputId}-preview').src=this.value||'images/placeholder-greenhouse.svg'" />
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <select class="form-control" style="max-width:240px;padding:6px 10px;font-size:.82rem;" onchange="if(this.value){document.getElementById('${inputId}').value=this.value;document.getElementById('${inputId}-preview').src=this.value;}">
              <option value="">-- Pilih Foto Tersedia --</option>
              ${opts}
            </select>
            <label class="btn btn-xs btn-secondary" style="margin:0;">
              📤 Upload Foto
              <input type="file" accept="image/*" style="display:none;" onchange="handleImageFileUpload(this.files[0], (dataUrl)=>{document.getElementById('${inputId}').value=dataUrl;document.getElementById('${inputId}-preview').src=dataUrl;showCmsToast('Foto berhasil dimuat — klik Simpan Perubahan.');})" />
            </label>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderCmsWorkspace() {
  const container = document.getElementById('cms-workspace-body');
  if (!container) return;

  const tabs = [
    { id: 'home', label: '🏠 Home & Highlights' },
    { id: 'about', label: '📖 I1. About Us' },
    { id: 'greenhouse', label: '🏡 I2. Greenhouse & Facilities' },
    { id: 'innovations', label: '💡 I3. Innovation' },
    { id: 'plants', label: '🌱 I4. Plants' },
    { id: 'contact', label: '📞 I5. Contact & Footer' },
    { id: 'data', label: '💾 Export / Import' }
  ];

  const tabBar = document.getElementById('cms-tabs-bar');
  if (tabBar) {
    tabBar.innerHTML = tabs.map(t => `
      <button class="cms-tab ${activeCmsTab === t.id ? 'active' : ''}" onclick="switchCmsTab('${t.id}')">${t.label}</button>
    `).join('');
  }

  if (activeCmsTab === 'home') container.innerHTML = renderCmsHome();
  else if (activeCmsTab === 'about') container.innerHTML = renderCmsAbout();
  else if (activeCmsTab === 'greenhouse') container.innerHTML = renderCmsGreenhouse();
  else if (activeCmsTab === 'innovations') container.innerHTML = renderCmsInnovations();
  else if (activeCmsTab === 'plants') container.innerHTML = renderCmsPlants();
  else if (activeCmsTab === 'contact') container.innerHTML = renderCmsContact();
  else if (activeCmsTab === 'data') container.innerHTML = renderCmsDataTools();
}

/* ============================================================
   TAB: HOME & HIGHLIGHTS
============================================================ */
function renderCmsHome() {
  const h = SITE_CONFIG.hero;
  const w = SITE_CONFIG.welcome;
  const hl = SITE_CONFIG.highlights || [];
  return `
    <div class="cms-section-head">
      <div>
        <h2 style="color:var(--clr-primary-dark);font-size:1.3rem;">Pengaturan Halaman Home</h2>
        <p style="font-size:.86rem;color:var(--clr-text-muted);">Ubah judul hero, teks sambutan, foto utama, dan kartu sorotan Why Plantera House.</p>
      </div>
      <button class="btn btn-primary btn-sm" onclick="saveCmsHome()">💾 Simpan Perubahan Home</button>
    </div>

    <div class="cms-subbox">
      <div class="cms-subbox-title">Hero Section</div>
      <div class="form-row">
        <div class="form-group"><label>Eyebrow Label</label><input id="cms-hero-eyebrow" class="form-control" value="${esc(h.eyebrow)}" /></div>
        <div class="form-group"><label>Judul Utama (Awal)</label><input id="cms-hero-title" class="form-control" value="${esc(h.title)}" /></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Teks Sorotan (Highlight)</label><input id="cms-hero-highlight" class="form-control" value="${esc(h.highlight)}" /></div>
        <div class="form-group"><label>Lanjutan Judul</label><input id="cms-hero-suffix" class="form-control" value="${esc(h.titleSuffix)}" /></div>
      </div>
      <div class="form-group"><label>Deskripsi Hero</label><textarea id="cms-hero-desc" class="form-control">${esc(h.description)}</textarea></div>
      ${imageInputBlock('cms-hero-image', h.image, 'Foto Utama Hero')}
    </div>

    <div class="cms-subbox">
      <div class="cms-subbox-title">Welcome Section</div>
      <div class="form-group"><label>Judul Welcome</label><input id="cms-wel-title" class="form-control" value="${esc(w.title)}" /></div>
      <div class="form-group"><label>Deskripsi Welcome</label><textarea id="cms-wel-desc" class="form-control">${esc(w.description)}</textarea></div>
      ${imageInputBlock('cms-wel-image', w.image, 'Foto Welcome')}
    </div>

    <div class="cms-subbox">
      <div class="cms-subbox-title">
        <span>Why Plantera House (Tema Keunggulan)</span>
        <button class="btn btn-xs btn-primary" onclick="addHighlightRow()">+ Tambah Poin</button>
      </div>
      <div id="cms-highlights-list" class="cms-card-list">
        ${hl.map((item, idx) => `
          <div class="cms-item-row" style="align-items:flex-start;">
            <div style="display:grid;grid-template-columns:70px 1fr 2fr;gap:10px;flex:1;">
              <input class="form-control cms-hl-icon" value="${esc(item.icon)}" placeholder="Ikon" />
              <input class="form-control cms-hl-title" value="${esc(item.title)}" placeholder="Judul" />
              <input class="form-control cms-hl-desc" value="${esc(item.description)}" placeholder="Deskripsi" />
            </div>
            <button class="btn btn-xs btn-danger" onclick="removeHighlightRow(${idx})">Hapus</button>
          </div>
        `).join('')}
      </div>
    </div>
    <button class="btn btn-primary" onclick="saveCmsHome()">💾 Simpan Perubahan Home</button>
  `;
}

function addHighlightRow() {
  SITE_CONFIG.highlights.push({ id: Date.now(), icon: '✨', title: 'Poin Baru', description: 'Deskripsi poin keunggulan...' });
  renderCmsWorkspace();
}
function removeHighlightRow(idx) {
  SITE_CONFIG.highlights.splice(idx, 1);
  renderCmsWorkspace();
}
function saveCmsHome() {
  SITE_CONFIG.hero.eyebrow = val('cms-hero-eyebrow');
  SITE_CONFIG.hero.title = val('cms-hero-title');
  SITE_CONFIG.hero.highlight = val('cms-hero-highlight');
  SITE_CONFIG.hero.titleSuffix = val('cms-hero-suffix');
  SITE_CONFIG.hero.description = val('cms-hero-desc');
  SITE_CONFIG.hero.image = val('cms-hero-image');

  SITE_CONFIG.welcome.title = val('cms-wel-title');
  SITE_CONFIG.welcome.description = val('cms-wel-desc');
  SITE_CONFIG.welcome.image = val('cms-wel-image');

  const icons = document.querySelectorAll('.cms-hl-icon');
  const titles = document.querySelectorAll('.cms-hl-title');
  const descs = document.querySelectorAll('.cms-hl-desc');
  SITE_CONFIG.highlights = Array.from(titles).map((el, i) => ({
    id: i + 1,
    icon: icons[i].value || '🌿',
    title: el.value,
    description: descs[i].value
  }));

  saveStore(STORAGE_KEYS.site, SITE_CONFIG);
  refreshAllViews();
  showCmsToast('Perubahan Halaman Home disimpan!');
}

/* ============================================================
   TAB: I1. ABOUT US
============================================================ */
function renderCmsAbout() {
  const a = SITE_CONFIG.about;
  const ms = SITE_CONFIG.milestones || [];
  return `
    <div class="cms-section-head">
      <div>
        <h2 style="color:var(--clr-primary-dark);font-size:1.3rem;">I1. About Us Record</h2>
        <p style="font-size:.86rem;color:var(--clr-text-muted);">Kelola pengantar, latar belakang cerita, profil perusahaan, visi, misi, dan milestone perjalanan.</p>
      </div>
      <div style="display:flex;gap:8px;align-items:center;">
        <select id="cms-about-status" class="form-control" style="width:150px;">
          <option value="PUBLISHED" ${a.status !== 'DRAFT' ? 'selected' : ''}>PUBLISHED</option>
          <option value="DRAFT" ${a.status === 'DRAFT' ? 'selected' : ''}>DRAFT</option>
        </select>
        <button class="btn btn-primary btn-sm" onclick="saveCmsAbout()">💾 Simpan About Us</button>
      </div>
    </div>

    <div class="cms-subbox">
      <div class="cms-subbox-title">C1. Pengantar & Foto Utama</div>
      <div class="form-group"><label>Judul Konten</label><input id="cms-ab-intro-title" class="form-control" value="${esc(a.introTitle)}" /></div>
      <div class="form-group"><label>Isi Pengantar</label><textarea id="cms-ab-intro-text" class="form-control">${esc(a.introText)}</textarea></div>
      ${imageInputBlock('cms-ab-main-photo', a.mainPhoto, 'Foto Utama About Us')}
    </div>

    <div class="cms-subbox">
      <div class="cms-subbox-title">C2. Background Story (Our Story)</div>
      <div class="form-group"><label>Narasi Background Story (gunakan baris kosong antar paragraf)</label><textarea id="cms-ab-story" class="form-control" rows="6">${esc(a.backgroundStory)}</textarea></div>
      <div class="form-row">
        <div class="form-group"><label>Tahun Berdiri</label><input id="cms-ab-year" class="form-control" value="${esc(a.storyMeta?.yearEstablished || '')}" /></div>
        <div class="form-group"><label>Lokasi</label><input id="cms-ab-loc" class="form-control" value="${esc(a.storyMeta?.location || '')}" /></div>
      </div>
      <div class="form-group"><label>Pendiri / Pengembang</label><input id="cms-ab-founders" class="form-control" value="${esc(a.storyMeta?.founders || '')}" /></div>
    </div>

    <div class="cms-subbox">
      <div class="cms-subbox-title">C3. Company Profile (Who We Are)</div>
      <div class="form-row">
        <div class="form-group"><label>Siapa Plantera House?</label><input id="cms-ab-who" class="form-control" value="${esc(a.whoWeAre)}" /></div>
        <div class="form-group"><label>Apa yang Dilakukan?</label><input id="cms-ab-what" class="form-control" value="${esc(a.whatWeDo)}" /></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Fokus Utama</label><input id="cms-ab-focus" class="form-control" value="${esc(a.mainFocus)}" /></div>
        <div class="form-group"><label>Pendekatan</label><input id="cms-ab-approach" class="form-control" value="${esc(a.mainApproach)}" /></div>
      </div>
      <div class="form-group"><label>Cakupan Kegiatan</label><input id="cms-ab-scope" class="form-control" value="${esc(a.scopeOfActivity || '')}" /></div>
      <div class="form-group"><label>Paragraf Profil Perusahaan</label><textarea id="cms-ab-profpara" class="form-control" rows="3">${esc(a.profileParagraph || '')}</textarea></div>
    </div>

    <div class="cms-subbox">
      <div class="cms-subbox-title">C4 & C5. Vision & Mission</div>
      <div class="form-group"><label>Visi Resmi (Our Vision)</label><textarea id="cms-ab-vision" class="form-control" rows="2">${esc(a.vision)}</textarea></div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <label style="font-weight:600;font-size:.88rem;">Poin Misi (Our Mission)</label>
        <button class="btn btn-xs btn-primary" onclick="addMissionPoint()">+ Tambah Poin Misi</button>
      </div>
      <div class="cms-card-list">
        ${(a.missionList || []).map((m, i) => `
          <div style="display:flex;gap:8px;align-items:center;">
            <span style="font-weight:700;width:24px;">${i + 1}.</span>
            <input class="form-control cms-mission-input" value="${esc(m)}" />
            <button class="btn btn-xs btn-danger" onclick="removeMissionPoint(${i})">Hapus</button>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="cms-subbox">
      <div class="cms-subbox-title">
        <span>C6. Milestones (Our Journey)</span>
        <button class="btn btn-xs btn-primary" onclick="addMilestoneRow()">+ Tambah Milestone</button>
      </div>
      <div class="cms-card-list">
        ${ms.map((m, i) => `
          <div class="cms-subbox" style="margin-bottom:10px;background:#fff;">
            <div class="form-row">
              <div class="form-group"><label>Fase</label><input class="form-control cms-ms-phase" value="${esc(m.phase)}" /></div>
              <div class="form-group"><label>Tahun / Periode</label><input class="form-control cms-ms-year" value="${esc(m.year)}" /></div>
            </div>
            <div class="form-row">
              <div class="form-group"><label>Judul Milestone</label><input class="form-control cms-ms-title" value="${esc(m.title || '')}" /></div>
              <div class="form-group" style="display:flex;align-items:center;gap:10px;padding-top:26px;">
                <input type="checkbox" class="cms-ms-plan" ${m.isPlan ? 'checked' : ''} id="ms-plan-${i}" />
                <label for="ms-plan-${i}" style="margin:0;">Tandai sebagai RENCANA (bukan pencapaian)</label>
              </div>
            </div>
            <div class="form-group"><label>Deskripsi</label><textarea class="form-control cms-ms-desc" rows="2">${esc(m.description)}</textarea></div>
            ${imageInputBlock('cms-ms-photo-' + i, m.photo || '', 'Foto Milestone (Opsional)')}
            <div style="display:flex;gap:8px;">
              ${i > 0 ? `<button class="btn btn-xs btn-ghost" onclick="moveMilestone(${i}, -1)">↑ Naik</button>` : ''}
              ${i < ms.length - 1 ? `<button class="btn btn-xs btn-ghost" onclick="moveMilestone(${i}, 1)">↓ Turun</button>` : ''}
              <button class="btn btn-xs btn-danger" onclick="removeMilestoneRow(${i})">Hapus Milestone</button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <button class="btn btn-primary" onclick="saveCmsAbout()">💾 Simpan Semua About Us</button>
  `;
}

function syncAboutDraftFromDom() {
  const a = SITE_CONFIG.about;
  if (!document.getElementById('cms-ab-intro-title')) return;
  a.status = val('cms-about-status');
  a.introTitle = val('cms-ab-intro-title');
  a.introText = val('cms-ab-intro-text');
  a.mainPhoto = val('cms-ab-main-photo');
  a.backgroundStory = val('cms-ab-story');
  a.storyMeta = { yearEstablished: val('cms-ab-year'), location: val('cms-ab-loc'), founders: val('cms-ab-founders') };
  a.whoWeAre = val('cms-ab-who');
  a.whatWeDo = val('cms-ab-what');
  a.mainFocus = val('cms-ab-focus');
  a.mainApproach = val('cms-ab-approach');
  a.scopeOfActivity = val('cms-ab-scope');
  a.profileParagraph = val('cms-ab-profpara');
  a.vision = val('cms-ab-vision');
  a.missionList = Array.from(document.querySelectorAll('.cms-mission-input')).map(el => el.value).filter(Boolean);

  const phases = document.querySelectorAll('.cms-ms-phase');
  const years = document.querySelectorAll('.cms-ms-year');
  const titles = document.querySelectorAll('.cms-ms-title');
  const plans = document.querySelectorAll('.cms-ms-plan');
  const descs = document.querySelectorAll('.cms-ms-desc');
  SITE_CONFIG.milestones = Array.from(phases).map((el, i) => ({
    id: i + 1,
    phase: el.value,
    year: years[i].value,
    title: titles[i].value,
    isPlan: plans[i].checked,
    description: descs[i].value,
    photo: val('cms-ms-photo-' + i)
  }));
}

function addMissionPoint() { syncAboutDraftFromDom(); SITE_CONFIG.about.missionList.push('Poin misi baru...'); renderCmsWorkspace(); }
function removeMissionPoint(i) { syncAboutDraftFromDom(); SITE_CONFIG.about.missionList.splice(i, 1); renderCmsWorkspace(); }
function addMilestoneRow() { syncAboutDraftFromDom(); SITE_CONFIG.milestones.push({ id: Date.now(), phase: 'New Milestone', year: '[YEAR]', title: 'Judul Tahap', description: 'Deskripsi tahap...', isPlan: false, photo: '' }); renderCmsWorkspace(); }
function removeMilestoneRow(i) { syncAboutDraftFromDom(); SITE_CONFIG.milestones.splice(i, 1); renderCmsWorkspace(); }
function moveMilestone(i, dir) {
  syncAboutDraftFromDom();
  const arr = SITE_CONFIG.milestones;
  const target = i + dir;
  if (target < 0 || target >= arr.length) return;
  [arr[i], arr[target]] = [arr[target], arr[i]];
  renderCmsWorkspace();
}
function saveCmsAbout() {
  syncAboutDraftFromDom();
  saveStore(STORAGE_KEYS.site, SITE_CONFIG);
  refreshAllViews();
  showCmsToast('Data About Us berhasil disimpan!');
}

/* ============================================================
   TAB: I2. GREENHOUSE & FACILITIES
============================================================ */
function renderCmsGreenhouse() {
  if (editingFacilityId !== null) return renderCmsFacilityEditor();

  const ov = GREENHOUSE.overview;
  const hy = GREENHOUSE.hydroponicSystem;
  const facs = GREENHOUSE.facilities || [];
  const conds = GREENHOUSE.conditions || [];

  return `
    <div class="cms-section-head">
      <div>
        <h2 style="color:var(--clr-primary-dark);font-size:1.3rem;">I2. Our Greenhouse & Facilities</h2>
        <p style="font-size:.86rem;color:var(--clr-text-muted);">Kelola gambaran greenhouse, fasilitas (Add/Edit/Delete), sistem hidroponik, dan kondisi lingkungan.</p>
      </div>
      <button class="btn btn-primary btn-sm" onclick="saveCmsGreenhouseOverview()">💾 Simpan Overview & Hidroponik</button>
    </div>

    <div class="cms-subbox">
      <div class="cms-subbox-title">D1. Greenhouse Overview</div>
      <div class="form-row">
        <div class="form-group"><label>Lokasi</label><input id="cms-gh-loc" class="form-control" value="${esc(ov.location || '')}" /></div>
        <div class="form-group"><label>Jenis / Tipe</label><input id="cms-gh-type" class="form-control" value="${esc(ov.type || '')}" /></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Luas / Dimensi</label><input id="cms-gh-dim" class="form-control" value="${esc(ov.dimensions || '')}" /></div>
        <div class="form-group"><label>Tahun Pembangunan / Rekonstruksi</label><input id="cms-gh-year" class="form-control" value="${esc(ov.constructionYear || '')}" /></div>
      </div>
      <div class="form-group"><label>Fungsi Utama</label><input id="cms-gh-purpose" class="form-control" value="${esc(ov.purpose || '')}" /></div>
      <div class="form-group"><label>Deskripsi Greenhouse</label><textarea id="cms-gh-desc" class="form-control" rows="3">${esc(ov.description || '')}</textarea></div>
      <div class="form-group"><label>Karakteristik Utama (1 baris per poin)</label><textarea id="cms-gh-chars" class="form-control" rows="4">${esc((ov.characteristics || []).join('\n'))}</textarea></div>
      ${imageInputBlock('cms-gh-photo', ov.mainPhoto, 'Foto Utama Greenhouse')}
    </div>

    <div class="cms-subbox">
      <div class="cms-subbox-title">
        <span>D2. Greenhouse Facilities (Klik untuk Edit / Hapus)</span>
        <button class="btn btn-xs btn-primary" onclick="newFacilityRecord()">+ Tambah Fasilitas</button>
      </div>
      <div class="cms-card-list">
        ${facs.map(f => `
          <div class="cms-item-row">
            <div class="cms-item-info">
              <img src="${esc(f.photo || 'images/placeholder-facility.svg')}" class="cms-thumb" alt="${esc(f.name)}" />
              <div>
                <div style="font-weight:700;color:var(--clr-primary-dark);">${esc(f.name)}</div>
                <div style="font-size:.8rem;color:var(--clr-text-muted);">${esc(f.category || '')} · Status: <strong>${esc(f.status)}</strong> · Publikasi: <strong>${f.published !== false ? 'PUBLISHED' : 'DRAFT'}</strong></div>
              </div>
            </div>
            <div class="cms-item-actions">
              <button class="btn btn-xs btn-secondary" onclick="editFacility(${f.id})">✏️ Edit</button>
              <button class="btn btn-xs btn-danger" onclick="deleteFacility(${f.id})">🗑️ Hapus</button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="cms-subbox">
      <div class="cms-subbox-title">D3. Hydroponic System</div>
      <div class="form-row">
        <div class="form-group"><label>Jenis Sistem</label><input id="cms-hy-type" class="form-control" value="${esc(hy.systemType || '')}" /></div>
        <div class="form-group"><label>Sumber Air</label><input id="cms-hy-water" class="form-control" value="${esc(hy.waterSource || '')}" /></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Pengelolaan Nutrisi</label><input id="cms-hy-nutrient" class="form-control" value="${esc(hy.nutrientManagement || '')}" /></div>
        <div class="form-group"><label>Komponen Utama</label><input id="cms-hy-comp" class="form-control" value="${esc(hy.mainComponents || '')}" /></div>
      </div>
      <div class="form-group"><label>Tanaman yang Menggunakan Sistem</label><input id="cms-hy-plants" class="form-control" value="${esc(hy.supportedPlants || '')}" /></div>
      <div class="form-group"><label>Naskah Penjelasan Sistem</label><textarea id="cms-hy-ov" class="form-control" rows="3">${esc(hy.overview || '')}</textarea></div>
      <div class="form-group"><label>Alasan Pemilihan & Dukungan Operasional</label><textarea id="cms-hy-sup" class="form-control" rows="3">${esc(hy.howItSupports || '')}</textarea></div>
      <div class="form-group"><label>Manfaat Terverifikasi (1 baris per poin)</label><textarea id="cms-hy-ben" class="form-control" rows="3">${esc((hy.benefits || []).join('\n'))}</textarea></div>
    </div>

    <div class="cms-subbox">
      <div class="cms-subbox-title">
        <span>D4. Growing Environment (Parameter Kondisi)</span>
        <button class="btn btn-xs btn-primary" onclick="addConditionRow()">+ Tambah Parameter</button>
      </div>
      <div class="cms-card-list">
        ${conds.map((c, idx) => `
          <div class="cms-subbox" style="background:#fff;margin-bottom:10px;">
            <div class="form-row">
              <div class="form-group"><label>Parameter</label><input class="form-control cms-c-param" value="${esc(c.parameter)}" /></div>
              <div class="form-group"><label>Nilai / Rentang</label><input class="form-control cms-c-val" value="${esc(c.value)}" /></div>
            </div>
            <div class="form-row">
              <div class="form-group"><label>Waktu Pengukuran</label><input class="form-control cms-c-time" value="${esc(c.measurementTime || '')}" /></div>
              <div class="form-group"><label>Alat / Sumber Data</label><input class="form-control cms-c-tool" value="${esc(c.toolSource || '')}" /></div>
            </div>
            <div class="form-group"><label>Penjelasan Pengelolaan</label><textarea class="form-control cms-c-note" rows="2">${esc(c.managementNote || '')}</textarea></div>
            <button class="btn btn-xs btn-danger" onclick="removeConditionRow(${idx})">Hapus Parameter</button>
          </div>
        `).join('')}
      </div>
    </div>

    <button class="btn btn-primary" onclick="saveCmsGreenhouseOverview()">💾 Simpan Semua Greenhouse</button>
  `;
}

function renderCmsFacilityEditor() {
  const f = GREENHOUSE.facilities.find(x => x.id === editingFacilityId);
  if (!f) { editingFacilityId = null; return renderCmsGreenhouse(); }
  return `
    <div class="cms-section-head">
      <h2 style="color:var(--clr-primary-dark);">Edit Fasilitas: ${esc(f.name)}</h2>
      <button class="btn btn-sm btn-ghost" onclick="editingFacilityId=null;renderCmsWorkspace()">← Kembali</button>
    </div>
    <div class="form-row">
      <div class="form-group"><label>Nama Fasilitas</label><input id="fac-name" class="form-control" value="${esc(f.name)}" /></div>
      <div class="form-group"><label>Kategori (Area Budidaya, Instalasi Air, dll)</label><input id="fac-cat" class="form-control" value="${esc(f.category || '')}" /></div>
    </div>
    <div class="form-row">
      <div class="form-group"><label>Lokasi di Greenhouse</label><input id="fac-loc" class="form-control" value="${esc(f.locationInGreenhouse || '')}" /></div>
      <div class="form-group"><label>Status Fasilitas</label>
        <select id="fac-status" class="form-control">
          <option value="AKTIF" ${f.status === 'AKTIF' ? 'selected' : ''}>AKTIF</option>
          <option value="DALAM PENGEMBANGAN" ${f.status === 'DALAM PENGEMBANGAN' ? 'selected' : ''}>DALAM PENGEMBANGAN</option>
          <option value="TIDAK AKTIF" ${f.status === 'TIDAK AKTIF' ? 'selected' : ''}>TIDAK AKTIF</option>
        </select>
      </div>
    </div>
    <div class="form-group"><label>Status Publikasi</label>
      <select id="fac-pub" class="form-control" style="max-width:220px;">
        <option value="true" ${f.published !== false ? 'selected' : ''}>PUBLISHED</option>
        <option value="false" ${f.published === false ? 'selected' : ''}>DRAFT</option>
      </select>
    </div>
    ${imageInputBlock('fac-photo', f.photo, 'Foto Fasilitas')}
    <div class="form-group"><label>Ringkasan Fungsi Singkat</label><textarea id="fac-short" class="form-control" rows="2">${esc(f.shortDescription)}</textarea></div>
    <div class="form-group"><label>Fungsi</label><textarea id="fac-func" class="form-control" rows="2">${esc(f.functionDetail || '')}</textarea></div>
    <div class="form-group"><label>Cara Penggunaan</label><textarea id="fac-usage" class="form-control" rows="2">${esc(f.usageDetail || '')}</textarea></div>
    <div class="form-group"><label>Deskripsi Detail</label><textarea id="fac-detail" class="form-control" rows="3">${esc(f.detailedDescription)}</textarea></div>
    <div style="display:flex;gap:10px;">
      <button class="btn btn-primary" onclick="saveFacilityRecord()">💾 Simpan Fasilitas</button>
      <button class="btn btn-ghost" onclick="editingFacilityId=null;renderCmsWorkspace()">Batal</button>
    </div>
  `;
}

function newFacilityRecord() {
  const id = Date.now();
  GREENHOUSE.facilities.push({
    id, slug: 'fasilitas-' + id, published: true, status: 'AKTIF', category: 'Area Budidaya',
    name: 'Fasilitas Baru', locationInGreenhouse: '', photo: 'images/hero-greenhouse.jpg',
    shortDescription: 'Ringkasan fasilitas...', functionDetail: '', usageDetail: '', detailedDescription: ''
  });
  editingFacilityId = id;
  renderCmsWorkspace();
}
function editFacility(id) { editingFacilityId = id; renderCmsWorkspace(); }
function deleteFacility(id) {
  if (!confirm('Hapus fasilitas ini?')) return;
  GREENHOUSE.facilities = GREENHOUSE.facilities.filter(f => f.id !== id);
  saveStore(STORAGE_KEYS.greenhouse, GREENHOUSE);
  refreshAllViews();
  renderCmsWorkspace();
  showCmsToast('Fasilitas dihapus.');
}
function saveFacilityRecord() {
  const f = GREENHOUSE.facilities.find(x => x.id === editingFacilityId);
  if (!f) return;
  f.name = val('fac-name');
  f.slug = slugify(f.name) || ('fasilitas-' + f.id);
  f.category = val('fac-cat');
  f.locationInGreenhouse = val('fac-loc');
  f.status = val('fac-status');
  f.published = val('fac-pub') === 'true';
  f.photo = val('fac-photo');
  f.shortDescription = val('fac-short');
  f.functionDetail = val('fac-func');
  f.usageDetail = val('fac-usage');
  f.detailedDescription = val('fac-detail');
  saveStore(STORAGE_KEYS.greenhouse, GREENHOUSE);
  editingFacilityId = null;
  refreshAllViews();
  renderCmsWorkspace();
  showCmsToast('Fasilitas berhasil disimpan!');
}

function addConditionRow() {
  GREENHOUSE.conditions.push({ id: Date.now(), parameter: 'Parameter Baru', value: '', measurementTime: '', toolSource: '', managementNote: '', icon: '📊' });
  renderCmsWorkspace();
}
function removeConditionRow(idx) {
  GREENHOUSE.conditions.splice(idx, 1);
  renderCmsWorkspace();
}
function saveCmsGreenhouseOverview() {
  const ov = GREENHOUSE.overview;
  ov.location = val('cms-gh-loc');
  ov.type = val('cms-gh-type');
  ov.dimensions = val('cms-gh-dim');
  ov.constructionYear = val('cms-gh-year');
  ov.purpose = val('cms-gh-purpose');
  ov.description = val('cms-gh-desc');
  ov.characteristics = val('cms-gh-chars').split('\n').map(s => s.trim()).filter(Boolean);
  ov.mainPhoto = val('cms-gh-photo');

  const hy = GREENHOUSE.hydroponicSystem;
  hy.systemType = val('cms-hy-type');
  hy.waterSource = val('cms-hy-water');
  hy.nutrientManagement = val('cms-hy-nutrient');
  hy.mainComponents = val('cms-hy-comp');
  hy.supportedPlants = val('cms-hy-plants');
  hy.overview = val('cms-hy-ov');
  hy.howItSupports = val('cms-hy-sup');
  hy.benefits = val('cms-hy-ben').split('\n').map(s => s.trim()).filter(Boolean);

  const pEls = document.querySelectorAll('.cms-c-param');
  const vEls = document.querySelectorAll('.cms-c-val');
  const tEls = document.querySelectorAll('.cms-c-time');
  const tlEls = document.querySelectorAll('.cms-c-tool');
  const nEls = document.querySelectorAll('.cms-c-note');
  GREENHOUSE.conditions = Array.from(pEls).map((el, i) => ({
    id: i + 1,
    icon: GREENHOUSE.conditions[i]?.icon || '📊',
    parameter: el.value,
    value: vEls[i].value,
    measurementTime: tEls[i].value,
    toolSource: tlEls[i].value,
    managementNote: nEls[i].value
  }));

  saveStore(STORAGE_KEYS.greenhouse, GREENHOUSE);
  refreshAllViews();
  showCmsToast('Data Greenhouse berhasil disimpan!');
}

/* ============================================================
   TAB: I3. INNOVATIONS (Add, Edit, Delete, Reorder, Rich Text)
============================================================ */
function renderCmsInnovations() {
  if (editingInnovationId !== null) return renderCmsInnovationEditor();

  const items = INNOVATIONS.innovations.sort((a, b) => (a.order || 99) - (b.order || 99));
  const cats = INNOVATIONS.categories || [];
  return `
    <div class="cms-section-head">
      <div>
        <h2 style="color:var(--clr-primary-dark);font-size:1.3rem;">I3. Manajemen Inovasi</h2>
        <p style="font-size:.86rem;color:var(--clr-text-muted);">Tambah, edit, hapus, ubah urutan, atau atur status Draft/Published untuk setiap inovasi.</p>
      </div>
      <button class="btn btn-primary btn-sm" onclick="newInnovationRecord()">+ Tambah Inovasi Baru</button>
    </div>

    <div class="cms-card-list">
      ${items.map((inn, idx) => `
        <div class="cms-item-row">
          <div class="cms-item-info">
            <img src="${esc(inn.mainPhoto || 'images/placeholder-innovation.svg')}" class="cms-thumb" alt="${esc(inn.name)}" />
            <div>
              <div style="font-weight:700;color:var(--clr-primary-dark);">${esc(inn.name)}</div>
              <div style="font-size:.8rem;color:var(--clr-text-muted);">
                <span class="badge">${esc(inn.category)}</span>
                <span class="badge ${inn.published !== false ? 'badge-active' : 'badge-draft'}">${inn.published !== false ? 'PUBLISHED' : 'DRAFT'}</span>
                · /our-innovation/${esc(inn.slug)}
              </div>
            </div>
          </div>
          <div class="cms-item-actions">
            ${idx > 0 ? `<button class="btn btn-xs btn-ghost" onclick="reorderInnovation(${inn.id}, -1)" title="Naikkan urutan">↑</button>` : ''}
            ${idx < items.length - 1 ? `<button class="btn btn-xs btn-ghost" onclick="reorderInnovation(${inn.id}, 1)" title="Turunkan urutan">↓</button>` : ''}
            <button class="btn btn-xs btn-ghost" onclick="toggleInnovationPublish(${inn.id})">${inn.published !== false ? 'Jadikan Draft' : 'Publikasikan'}</button>
            <button class="btn btn-xs btn-secondary" onclick="editInnovation(${inn.id})">✏️ Edit</button>
            <button class="btn btn-xs btn-danger" onclick="deleteInnovation(${inn.id})">🗑️ Hapus</button>
          </div>
        </div>
      `).join('') || '<p>Belum ada data inovasi.</p>'}
    </div>

    <div class="cms-subbox">
      <div class="cms-subbox-title">Kelola Kategori Inovasi</div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
        ${cats.map((c, idx) => `
          <span class="badge" style="padding:6px 12px;">${esc(c)} <button onclick="removeInnCat(${idx})" style="margin-left:6px;color:#c62828;font-weight:700;" title="Hapus kategori">×</button></span>
        `).join('')}
      </div>
      <div style="display:flex;gap:8px;max-width:360px;">
        <input id="cms-new-cat" class="form-control" placeholder="Nama kategori baru" />
        <button class="btn btn-sm btn-secondary" onclick="addInnCat()">+ Tambah</button>
      </div>
    </div>
  `;
}

function renderCmsInnovationEditor() {
  const inn = INNOVATIONS.innovations.find(i => i.id === editingInnovationId);
  if (!inn) { editingInnovationId = null; return renderCmsInnovations(); }

  const cats = INNOVATIONS.categories || [];
  const catOpts = cats.map(c => `<option value="${esc(c)}" ${inn.category === c ? 'selected' : ''}>${esc(c)}</option>`).join('');
  const gal = inn.additionalPhotos || [];
  const techFields = inn.technicalInfo?.fields || [];
  const tlSteps = inn.timeline?.steps || [];

  return `
    <div class="cms-section-head">
      <h2 style="color:var(--clr-primary-dark);">Edit Inovasi: ${esc(inn.name)}</h2>
      <div style="display:flex;gap:8px;">
        <button class="btn btn-primary btn-sm" onclick="saveInnovationRecord()">💾 Simpan Inovasi</button>
        <button class="btn btn-sm btn-ghost" onclick="editingInnovationId=null;renderCmsWorkspace()">← Kembali</button>
      </div>
    </div>

    <div class="cms-subbox">
      <div class="cms-subbox-title">Informasi Dasar</div>
      <div class="form-row">
        <div class="form-group"><label>Nama Inovasi</label><input id="inn-name" class="form-control" value="${esc(inn.name)}" oninput="if(!document.getElementById('inn-slug').dataset.touched)document.getElementById('inn-slug').value=slugify(this.value)" /></div>
        <div class="form-group"><label>Slug URL (/our-innovation/slug)</label><input id="inn-slug" class="form-control" value="${esc(inn.slug)}" oninput="this.dataset.touched='1'" /></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Kategori</label><select id="inn-cat" class="form-control">${catOpts}</select></div>
        <div class="form-group"><label>Status Publikasi</label>
          <select id="inn-pub" class="form-control">
            <option value="true" ${inn.published !== false ? 'selected' : ''}>PUBLISHED (Tampil di Website)</option>
            <option value="false" ${inn.published === false ? 'selected' : ''}>DRAFT (Disembunyikan)</option>
          </select>
        </div>
      </div>
      <div class="form-group"><label>Ringkasan Singkat (Tampil di Kartu)</label><textarea id="inn-short" class="form-control" rows="2">${esc(inn.shortDescription)}</textarea></div>
      ${imageInputBlock('inn-main-photo', inn.mainPhoto, 'Foto Utama Inovasi')}
    </div>

    <div class="cms-subbox">
      <div class="cms-subbox-title">
        <span>Galeri Foto Tambahan (Sebelum, Rekonstruksi, Pemasangan, Hasil Akhir)</span>
        <button class="btn btn-xs btn-primary" onclick="addInnGalleryPhoto()">+ Tambah Foto Galeri</button>
      </div>
      <div id="inn-gal-rows" class="cms-card-list">
        ${gal.map((g, i) => `
          <div class="cms-item-row" style="align-items:flex-end;">
            <div style="flex:1;min-width:220px;">
              ${imageInputBlock('inn-gal-src-' + i, typeof g === 'string' ? g : g.src, 'Foto Galeri #' + (i + 1))}
              <input class="form-control inn-gal-cap" value="${esc(typeof g === 'string' ? '' : (g.caption || ''))}" placeholder="Keterangan foto (mis. kondisi sebelum, proses pemasangan, hasil akhir)" />
            </div>
            <button class="btn btn-xs btn-danger" onclick="removeInnGalleryPhoto(${i})">Hapus</button>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="cms-subbox">
      <div class="cms-subbox-title">Deskripsi Lengkap (Mendukung Subjudul, Tebal, Miring, Daftar, Tautan, Gambar)</div>
      <div class="rich-toolbar">
        <button type="button" onclick="insertHtmlTag('inn-full-desc','<h3>','</h3>')">Subjudul H3</button>
        <button type="button" onclick="insertHtmlTag('inn-full-desc','<p>','</p>')">Paragraf</button>
        <button type="button" onclick="insertHtmlTag('inn-full-desc','<strong>','</strong>')">Bold</button>
        <button type="button" onclick="insertHtmlTag('inn-full-desc','<em>','</em>')">Italic</button>
        <button type="button" onclick="insertHtmlTag('inn-full-desc','<ul>\\n  <li>','</li>\\n</ul>')">Bullet List</button>
        <button type="button" onclick="insertHtmlTag('inn-full-desc','<ol>\\n  <li>','</li>\\n</ol>')">Numbered List</button>
        <button type="button" onclick="insertHtmlTag('inn-full-desc','<a href=\\"https://\\">','</a>')">Link</button>
      </div>
      <textarea id="inn-full-desc" class="form-control" rows="7">${esc(inn.fullDescription)}</textarea>
    </div>

    <div class="cms-subbox">
      <div class="cms-subbox-title">The Challenge (Tantangan Awal)</div>
      <div class="form-row">
        <div class="form-group"><label>Kondisi Sebelumnya</label><textarea id="inn-ch-prev" class="form-control" rows="2">${esc(inn.challenge?.previousCondition || '')}</textarea></div>
        <div class="form-group"><label>Masalah Teridentifikasi</label><textarea id="inn-ch-prob" class="form-control" rows="2">${esc(inn.challenge?.identifiedProblem || '')}</textarea></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Dampak & Keterbatasan</label><textarea id="inn-ch-lim" class="form-control" rows="2">${esc(inn.challenge?.limitations || '')}</textarea></div>
        <div class="form-group"><label>Alasan Perbaikan</label><textarea id="inn-ch-reas" class="form-control" rows="2">${esc(inn.challenge?.reasonForImprovement || '')}</textarea></div>
      </div>
    </div>

    <div class="cms-subbox">
      <div class="cms-subbox-title">Our Innovation / Solution</div>
      <div class="form-row">
        <div class="form-group"><label>Solusi yang Diterapkan</label><textarea id="inn-sol-what" class="form-control" rows="2">${esc(inn.solution?.whatItIs || '')}</textarea></div>
        <div class="form-group"><label>Alasan Pemilihan</label><textarea id="inn-sol-why" class="form-control" rows="2">${esc(inn.solution?.whySelected || '')}</textarea></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Bagian Greenhouse yang Diubah</label><textarea id="inn-sol-area" class="form-control" rows="2">${esc(inn.solution?.affectedArea || '')}</textarea></div>
        <div class="form-group"><label>Tahapan Penerapan</label><textarea id="inn-sol-how" class="form-control" rows="2">${esc(inn.solution?.howImplemented || '')}</textarea></div>
      </div>
      <div class="form-group"><label>Cara Kerja</label><textarea id="inn-sol-work" class="form-control" rows="2">${esc(inn.solution?.howItWorks || '')}</textarea></div>
    </div>

    <div class="cms-subbox">
      <div class="cms-subbox-title">
        <span>Benefits (Manfaat + Bukti)</span>
        <button class="btn btn-xs btn-primary" onclick="addInnBenefit()">+ Tambah Manfaat</button>
      </div>
      <div class="cms-card-list">
        ${(inn.benefits || []).map((b, i) => `
          <div style="display:flex;gap:8px;align-items:center;">
            <input class="form-control inn-ben-icon" style="width:70px;" value="${esc(b.icon || '✅')}" />
            <input class="form-control inn-ben-text" value="${esc(b.text || b)}" placeholder="Manfaat yang dapat dibuktikan..." />
            <button class="btn btn-xs btn-danger" onclick="removeInnBenefit(${i})">Hapus</button>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="cms-subbox">
      <div class="cms-subbox-title">
        <span>Technical Information (Opsional — Otomatis disembunyikan jika nonaktif)</span>
        <div style="display:flex;gap:10px;align-items:center;">
          <label style="font-size:.82rem;font-weight:500;"><input type="checkbox" id="inn-tech-enabled" ${inn.technicalInfo?.enabled ? 'checked' : ''} /> Tampilkan</label>
          <button class="btn btn-xs btn-primary" onclick="addInnTechRow()">+ Tambah Baris</button>
        </div>
      </div>
      <div class="cms-card-list">
        ${techFields.map((tf, i) => `
          <div style="display:flex;gap:8px;align-items:center;">
            <input class="form-control inn-tech-lbl" style="max-width:240px;" value="${esc(tf.label)}" placeholder="Label (mis. Material)" />
            <input class="form-control inn-tech-val" value="${esc(tf.value)}" placeholder="Nilai / Spesifikasi" />
            <button class="btn btn-xs btn-danger" onclick="removeInnTechRow(${i})">Hapus</button>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="cms-subbox">
      <div class="cms-subbox-title">
        <span>Before & After Comparison (Opsional)</span>
        <label style="font-size:.82rem;font-weight:500;"><input type="checkbox" id="inn-ba-enabled" ${inn.beforeAfter?.enabled ? 'checked' : ''} /> Tampilkan Perbandingan</label>
      </div>
      ${imageInputBlock('inn-ba-before', inn.beforeAfter?.beforePhoto || '', 'Foto BEFORE')}
      ${imageInputBlock('inn-ba-after', inn.beforeAfter?.afterPhoto || '', 'Foto AFTER')}
      <div class="form-group"><label>Keterangan Perubahan</label><textarea id="inn-ba-desc" class="form-control" rows="2">${esc(inn.beforeAfter?.description || '')}</textarea></div>
    </div>

    <div class="cms-subbox">
      <div class="cms-subbox-title">
        <span>Innovation Timeline (Opsional)</span>
        <div style="display:flex;gap:10px;align-items:center;">
          <label style="font-size:.82rem;font-weight:500;"><input type="checkbox" id="inn-tl-enabled" ${inn.timeline?.enabled ? 'checked' : ''} /> Tampilkan Timeline</label>
          <button class="btn btn-xs btn-primary" onclick="addInnTimelineStep()">+ Tambah Tahap</button>
        </div>
      </div>
      <div class="cms-card-list">
        ${tlSteps.map((st, i) => `
          <div class="cms-subbox" style="background:#fff;">
            <div class="form-row">
              <div class="form-group"><label>Fase (Problem/Design/Reconstruction/Implementation/Result)</label><input class="form-control inn-tl-phase" value="${esc(st.phase || '')}" /></div>
              <div class="form-group"><label>Tanggal / Periode</label><input class="form-control inn-tl-date" value="${esc(st.date || '')}" /></div>
            </div>
            <div class="form-group"><label>Judul Tahap</label><input class="form-control inn-tl-title" value="${esc(st.title || '')}" /></div>
            <div class="form-group"><label>Deskripsi</label><textarea class="form-control inn-tl-desc" rows="2">${esc(st.description || '')}</textarea></div>
            ${imageInputBlock('inn-tl-photo-' + i, st.photo || '', 'Foto Tahap (Opsional)')}
            <button class="btn btn-xs btn-danger" onclick="removeInnTimelineStep(${i})">Hapus Tahap</button>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="cms-subbox">
      <div class="cms-subbox-title">Informasi Tambahan (Opsional)</div>
      <textarea id="inn-add-info" class="form-control" rows="2">${esc(inn.additionalInfo || '')}</textarea>
    </div>

    <div style="display:flex;gap:10px;">
      <button class="btn btn-primary" onclick="saveInnovationRecord()">💾 Simpan Inovasi</button>
      <button class="btn btn-ghost" onclick="editingInnovationId=null;renderCmsWorkspace()">Batal</button>
    </div>
  `;
}

function insertHtmlTag(textareaId, openTag, closeTag) {
  const ta = document.getElementById(textareaId);
  if (!ta) return;
  const start = ta.selectionStart;
  const end = ta.selectionEnd;
  const selected = ta.value.substring(start, end) || 'Teks di sini';
  ta.value = ta.value.substring(0, start) + openTag + selected + closeTag + ta.value.substring(end);
  ta.focus();
}

function syncInnovationFromDom() {
  const inn = INNOVATIONS.innovations.find(i => i.id === editingInnovationId);
  if (!inn || !document.getElementById('inn-name')) return;
  inn.name = val('inn-name');
  inn.slug = val('inn-slug') || slugify(inn.name);
  inn.category = val('inn-cat');
  inn.published = val('inn-pub') === 'true';
  inn.shortDescription = val('inn-short');
  inn.mainPhoto = val('inn-main-photo');
  inn.fullDescription = val('inn-full-desc');

  const caps = document.querySelectorAll('.inn-gal-cap');
  inn.additionalPhotos = Array.from(caps).map((c, i) => ({
    src: val('inn-gal-src-' + i),
    caption: c.value
  })).filter(x => x.src);

  inn.challenge = {
    previousCondition: val('inn-ch-prev'),
    identifiedProblem: val('inn-ch-prob'),
    limitations: val('inn-ch-lim'),
    reasonForImprovement: val('inn-ch-reas')
  };
  inn.solution = {
    whatItIs: val('inn-sol-what'),
    whySelected: val('inn-sol-why'),
    affectedArea: val('inn-sol-area'),
    howImplemented: val('inn-sol-how'),
    howItWorks: val('inn-sol-work'),
    photos: inn.solution?.photos || []
  };

  const bIcons = document.querySelectorAll('.inn-ben-icon');
  const bTexts = document.querySelectorAll('.inn-ben-text');
  inn.benefits = Array.from(bTexts).map((el, i) => ({ icon: bIcons[i].value || '✅', text: el.value })).filter(b => b.text);

  const tLbls = document.querySelectorAll('.inn-tech-lbl');
  const tVals = document.querySelectorAll('.inn-tech-val');
  inn.technicalInfo = {
    enabled: document.getElementById('inn-tech-enabled').checked,
    fields: Array.from(tLbls).map((el, i) => ({ label: el.value, value: tVals[i].value })).filter(f => f.label || f.value)
  };

  inn.beforeAfter = {
    enabled: document.getElementById('inn-ba-enabled').checked,
    beforePhoto: val('inn-ba-before'),
    afterPhoto: val('inn-ba-after'),
    description: val('inn-ba-desc')
  };

  const tlPhases = document.querySelectorAll('.inn-tl-phase');
  const tlDates = document.querySelectorAll('.inn-tl-date');
  const tlTitles = document.querySelectorAll('.inn-tl-title');
  const tlDescs = document.querySelectorAll('.inn-tl-desc');
  inn.timeline = {
    enabled: document.getElementById('inn-tl-enabled').checked,
    steps: Array.from(tlPhases).map((el, i) => ({
      phase: el.value,
      date: tlDates[i].value,
      title: tlTitles[i].value,
      description: tlDescs[i].value,
      photo: val('inn-tl-photo-' + i)
    }))
  };

  inn.additionalInfo = val('inn-add-info');
}

function newInnovationRecord() {
  const id = Date.now();
  const maxOrder = Math.max(0, ...INNOVATIONS.innovations.map(i => i.order || 0));
  INNOVATIONS.innovations.push({
    id, slug: 'inovasi-baru-' + id, published: true, name: 'Inovasi Baru',
    category: INNOVATIONS.categories[0] || 'Greenhouse Structure',
    shortDescription: 'Ringkasan masalah yang ditangani dan solusi yang diterapkan.',
    fullDescription: '<p>Jelaskan latar belakang, konsep, cara kerja, dan bagian greenhouse yang diubah.</p>',
    mainPhoto: 'images/innovation-after.jpg', additionalPhotos: [],
    challenge: { previousCondition: '', identifiedProblem: '', limitations: '', reasonForImprovement: '' },
    solution: { whatItIs: '', whySelected: '', howImplemented: '', affectedArea: '', howItWorks: '', photos: [] },
    benefits: [], technicalInfo: { enabled: false, fields: [] },
    beforeAfter: { enabled: false, beforePhoto: '', afterPhoto: '', description: '' },
    timeline: { enabled: false, steps: [] }, additionalInfo: '', order: maxOrder + 1
  });
  editingInnovationId = id;
  renderCmsWorkspace();
}
function editInnovation(id) { editingInnovationId = id; renderCmsWorkspace(); }
function deleteInnovation(id) {
  if (!confirm('Hapus inovasi ini secara permanen dari tampilan publik?')) return;
  INNOVATIONS.innovations = INNOVATIONS.innovations.filter(i => i.id !== id);
  saveStore(STORAGE_KEYS.innovations, INNOVATIONS);
  refreshAllViews();
  renderCmsWorkspace();
  showCmsToast('Inovasi dihapus.');
}
function toggleInnovationPublish(id) {
  const inn = INNOVATIONS.innovations.find(i => i.id === id);
  if (!inn) return;
  inn.published = inn.published === false ? true : false;
  saveStore(STORAGE_KEYS.innovations, INNOVATIONS);
  refreshAllViews();
  renderCmsWorkspace();
  showCmsToast(`Status diubah ke ${inn.published ? 'PUBLISHED' : 'DRAFT'}.`);
}
function reorderInnovation(id, dir) {
  const arr = INNOVATIONS.innovations.sort((a, b) => (a.order || 99) - (b.order || 99));
  const idx = arr.findIndex(i => i.id === id);
  const target = idx + dir;
  if (idx < 0 || target < 0 || target >= arr.length) return;
  [arr[idx], arr[target]] = [arr[target], arr[idx]];
  arr.forEach((item, i) => { item.order = i + 1; });
  saveStore(STORAGE_KEYS.innovations, INNOVATIONS);
  refreshAllViews();
  renderCmsWorkspace();
}
function addInnGalleryPhoto() { syncInnovationFromDom(); const inn = INNOVATIONS.innovations.find(i => i.id === editingInnovationId); inn.additionalPhotos.push({ src: 'images/hero-greenhouse.jpg', caption: '' }); renderCmsWorkspace(); }
function removeInnGalleryPhoto(idx) { syncInnovationFromDom(); const inn = INNOVATIONS.innovations.find(i => i.id === editingInnovationId); inn.additionalPhotos.splice(idx, 1); renderCmsWorkspace(); }
function addInnBenefit() { syncInnovationFromDom(); const inn = INNOVATIONS.innovations.find(i => i.id === editingInnovationId); inn.benefits.push({ icon: '✅', text: '' }); renderCmsWorkspace(); }
function removeInnBenefit(idx) { syncInnovationFromDom(); const inn = INNOVATIONS.innovations.find(i => i.id === editingInnovationId); inn.benefits.splice(idx, 1); renderCmsWorkspace(); }
function addInnTechRow() { syncInnovationFromDom(); const inn = INNOVATIONS.innovations.find(i => i.id === editingInnovationId); inn.technicalInfo.enabled = true; inn.technicalInfo.fields.push({ label: '', value: '' }); renderCmsWorkspace(); }
function removeInnTechRow(idx) { syncInnovationFromDom(); const inn = INNOVATIONS.innovations.find(i => i.id === editingInnovationId); inn.technicalInfo.fields.splice(idx, 1); renderCmsWorkspace(); }
function addInnTimelineStep() { syncInnovationFromDom(); const inn = INNOVATIONS.innovations.find(i => i.id === editingInnovationId); inn.timeline.enabled = true; inn.timeline.steps.push({ phase: 'Step', title: '', date: '', description: '', photo: '' }); renderCmsWorkspace(); }
function removeInnTimelineStep(idx) { syncInnovationFromDom(); const inn = INNOVATIONS.innovations.find(i => i.id === editingInnovationId); inn.timeline.steps.splice(idx, 1); renderCmsWorkspace(); }
function saveInnovationRecord() {
  syncInnovationFromDom();
  saveStore(STORAGE_KEYS.innovations, INNOVATIONS);
  editingInnovationId = null;
  refreshAllViews();
  renderCmsWorkspace();
  showCmsToast('Inovasi berhasil disimpan & diperbarui!');
}
function addInnCat() {
  const c = val('cms-new-cat');
  if (!c) return;
  if (!INNOVATIONS.categories.includes(c)) INNOVATIONS.categories.push(c);
  saveStore(STORAGE_KEYS.innovations, INNOVATIONS);
  renderCmsWorkspace();
}
function removeInnCat(idx) {
  INNOVATIONS.categories.splice(idx, 1);
  saveStore(STORAGE_KEYS.innovations, INNOVATIONS);
  renderCmsWorkspace();
}

/* ============================================================
   TAB: I4. PLANTS
============================================================ */
function renderCmsPlants() {
  if (editingPlantId !== null) return renderCmsPlantEditor();
  const items = PLANTS.plants.sort((a, b) => (a.order || 99) - (b.order || 99));
  return `
    <div class="cms-section-head">
      <div>
        <h2 style="color:var(--clr-primary-dark);font-size:1.3rem;">I4. Manajemen Tanaman (Our Plants)</h2>
        <p style="font-size:.86rem;color:var(--clr-text-muted);">Kelola daftar tanaman yang dibudidayakan di Plantera House beserta syarat tumbuhnya.</p>
      </div>
      <button class="btn btn-primary btn-sm" onclick="newPlantRecord()">+ Tambah Tanaman</button>
    </div>

    <div class="cms-card-list">
      ${items.map((p, idx) => `
        <div class="cms-item-row">
          <div class="cms-item-info">
            <img src="${esc(p.mainPhoto || 'images/placeholder-plant.svg')}" class="cms-thumb" alt="${esc(p.name)}" />
            <div>
              <div style="font-weight:700;color:var(--clr-primary-dark);">${esc(p.name)}</div>
              <div style="font-size:.8rem;color:var(--clr-text-muted);">
                ${p.scientificName ? `<em>${esc(p.scientificName)}</em> · ` : ''}
                <span class="badge ${p.published !== false ? 'badge-active' : 'badge-draft'}">${p.published !== false ? 'PUBLISHED' : 'DRAFT'}</span>
              </div>
            </div>
          </div>
          <div class="cms-item-actions">
            ${idx > 0 ? `<button class="btn btn-xs btn-ghost" onclick="reorderPlant(${p.id}, -1)">↑</button>` : ''}
            ${idx < items.length - 1 ? `<button class="btn btn-xs btn-ghost" onclick="reorderPlant(${p.id}, 1)">↓</button>` : ''}
            <button class="btn btn-xs btn-secondary" onclick="editPlant(${p.id})">✏️ Edit</button>
            <button class="btn btn-xs btn-danger" onclick="deletePlant(${p.id})">🗑️ Hapus</button>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderCmsPlantEditor() {
  const p = PLANTS.plants.find(x => x.id === editingPlantId);
  if (!p) { editingPlantId = null; return renderCmsPlants(); }
  const req = p.environmentalRequirements || {};
  const gal = p.additionalPhotos || [];
  return `
    <div class="cms-section-head">
      <h2 style="color:var(--clr-primary-dark);">Edit Tanaman: ${esc(p.name)}</h2>
      <div style="display:flex;gap:8px;">
        <button class="btn btn-primary btn-sm" onclick="savePlantRecord()">💾 Simpan Tanaman</button>
        <button class="btn btn-sm btn-ghost" onclick="editingPlantId=null;renderCmsWorkspace()">← Kembali</button>
      </div>
    </div>

    <div class="cms-subbox">
      <div class="form-row">
        <div class="form-group"><label>Nama Tanaman</label><input id="plt-name" class="form-control" value="${esc(p.name)}" /></div>
        <div class="form-group"><label>Slug URL</label><input id="plt-slug" class="form-control" value="${esc(p.slug)}" /></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Nama Ilmiah (Opsional)</label><input id="plt-sci" class="form-control" value="${esc(p.scientificName || '')}" /></div>
        <div class="form-group"><label>Status Publikasi</label>
          <select id="plt-pub" class="form-control">
            <option value="true" ${p.published !== false ? 'selected' : ''}>PUBLISHED</option>
            <option value="false" ${p.published === false ? 'selected' : ''}>DRAFT</option>
          </select>
        </div>
      </div>
      ${imageInputBlock('plt-main-photo', p.mainPhoto, 'Foto Utama Tanaman')}
      <div class="form-group"><label>Deskripsi Singkat (1–2 Kalimat)</label><textarea id="plt-short" class="form-control" rows="2">${esc(p.shortDescription)}</textarea></div>
      <div class="form-group"><label>Deskripsi Lengkap</label><textarea id="plt-desc" class="form-control" rows="3">${esc(p.description)}</textarea></div>
      <div class="form-group"><label>Growing Information</label><textarea id="plt-grow" class="form-control" rows="4">${esc(p.growingInformation)}</textarea></div>
    </div>

    <div class="cms-subbox">
      <div class="cms-subbox-title">Environmental Requirements</div>
      <div class="form-row">
        <div class="form-group"><label>Suhu</label><input id="plt-temp" class="form-control" value="${esc(req.temperature || '')}" /></div>
        <div class="form-group"><label>Kelembapan</label><input id="plt-hum" class="form-control" value="${esc(req.humidity || '')}" /></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Pencahayaan</label><input id="plt-light" class="form-control" value="${esc(req.lighting || '')}" /></div>
        <div class="form-group"><label>Lingkungan Tumbuh</label><input id="plt-env" class="form-control" value="${esc(req.growingEnvironment || '')}" /></div>
      </div>
      <div class="form-group"><label>Karakteristik Umum</label><input id="plt-char" class="form-control" value="${esc(req.generalCharacteristics || '')}" /></div>
      <div class="form-group"><label>Informasi Tambahan (Opsional)</label><textarea id="plt-add" class="form-control" rows="2">${esc(p.additionalInfo || '')}</textarea></div>
    </div>

    <div class="cms-subbox">
      <div class="cms-subbox-title">
        <span>Foto Tambahan</span>
        <button class="btn btn-xs btn-primary" onclick="addPlantPhoto()">+ Tambah Foto</button>
      </div>
      <div class="cms-card-list">
        ${gal.map((g, i) => `
          <div class="cms-item-row" style="align-items:flex-end;">
            <div style="flex:1;">
              ${imageInputBlock('plt-gal-src-' + i, typeof g === 'string' ? g : g.src, 'Foto #' + (i + 1))}
              <input class="form-control plt-gal-cap" value="${esc(typeof g === 'string' ? '' : (g.caption || ''))}" placeholder="Keterangan foto" />
            </div>
            <button class="btn btn-xs btn-danger" onclick="removePlantPhoto(${i})">Hapus</button>
          </div>
        `).join('')}
      </div>
    </div>

    <button class="btn btn-primary" onclick="savePlantRecord()">💾 Simpan Tanaman</button>
  `;
}

function syncPlantFromDom() {
  const p = PLANTS.plants.find(x => x.id === editingPlantId);
  if (!p || !document.getElementById('plt-name')) return;
  p.name = val('plt-name');
  p.slug = val('plt-slug') || slugify(p.name);
  p.scientificName = val('plt-sci');
  p.published = val('plt-pub') === 'true';
  p.mainPhoto = val('plt-main-photo');
  p.shortDescription = val('plt-short');
  p.description = val('plt-desc');
  p.growingInformation = val('plt-grow');
  p.environmentalRequirements = {
    temperature: val('plt-temp'),
    humidity: val('plt-hum'),
    lighting: val('plt-light'),
    growingEnvironment: val('plt-env'),
    generalCharacteristics: val('plt-char')
  };
  p.additionalInfo = val('plt-add');
  const caps = document.querySelectorAll('.plt-gal-cap');
  p.additionalPhotos = Array.from(caps).map((c, i) => ({
    src: val('plt-gal-src-' + i),
    caption: c.value
  })).filter(x => x.src);
}

function newPlantRecord() {
  const id = Date.now();
  const maxOrder = Math.max(0, ...PLANTS.plants.map(p => p.order || 0));
  PLANTS.plants.push({
    id, slug: 'tanaman-baru-' + id, published: true, name: 'Tanaman Baru', scientificName: '',
    shortDescription: 'Deskripsi singkat tanaman.', mainPhoto: 'images/plant-lettuce.jpg',
    additionalPhotos: [], description: 'Deskripsi lengkap tanaman...', growingInformation: '',
    environmentalRequirements: { temperature: '', humidity: '', lighting: '', growingEnvironment: '', generalCharacteristics: '' },
    additionalInfo: '', order: maxOrder + 1
  });
  editingPlantId = id;
  renderCmsWorkspace();
}
function editPlant(id) { editingPlantId = id; renderCmsWorkspace(); }
function deletePlant(id) {
  if (!confirm('Hapus data tanaman ini?')) return;
  PLANTS.plants = PLANTS.plants.filter(p => p.id !== id);
  saveStore(STORAGE_KEYS.plants, PLANTS);
  refreshAllViews();
  renderCmsWorkspace();
  showCmsToast('Tanaman dihapus.');
}
function reorderPlant(id, dir) {
  const arr = PLANTS.plants.sort((a, b) => (a.order || 99) - (b.order || 99));
  const idx = arr.findIndex(p => p.id === id);
  const target = idx + dir;
  if (idx < 0 || target < 0 || target >= arr.length) return;
  [arr[idx], arr[target]] = [arr[target], arr[idx]];
  arr.forEach((item, i) => { item.order = i + 1; });
  saveStore(STORAGE_KEYS.plants, PLANTS);
  refreshAllViews();
  renderCmsWorkspace();
}
function addPlantPhoto() { syncPlantFromDom(); const p = PLANTS.plants.find(x => x.id === editingPlantId); p.additionalPhotos.push({ src: 'images/plant-lettuce.jpg', caption: '' }); renderCmsWorkspace(); }
function removePlantPhoto(idx) { syncPlantFromDom(); const p = PLANTS.plants.find(x => x.id === editingPlantId); p.additionalPhotos.splice(idx, 1); renderCmsWorkspace(); }
function savePlantRecord() {
  syncPlantFromDom();
  saveStore(STORAGE_KEYS.plants, PLANTS);
  editingPlantId = null;
  refreshAllViews();
  renderCmsWorkspace();
  showCmsToast('Data tanaman berhasil disimpan!');
}

/* ============================================================
   TAB: I5. CONTACT & FOOTER
============================================================ */
function renderCmsContact() {
  const b = SITE_CONFIG.business;
  const f = SITE_CONFIG.footer || {};
  return `
    <div class="cms-section-head">
      <div>
        <h2 style="color:var(--clr-primary-dark);font-size:1.3rem;">I5. Contact Settings & Footer</h2>
        <p style="font-size:.86rem;color:var(--clr-text-muted);">Masukkan kontak resmi agar tautan WhatsApp, Instagram, TikTok, Email, dan Formulir Pesan aktif digunakan pengunjung.</p>
      </div>
      <button class="btn btn-primary btn-sm" onclick="saveCmsContact()">💾 Simpan Kontak</button>
    </div>

    <div class="cms-subbox">
      <div class="cms-subbox-title">Kanal Komunikasi Resmi</div>
      <div class="form-row">
        <div class="form-group"><label>Nomor WhatsApp (mis. +62 812-3456-7890)</label><input id="cms-ct-wa" class="form-control" value="${esc(b.whatsappNumber || '')}" placeholder="6281234567890" /></div>
        <div class="form-group"><label>Alamat Email Resmi</label><input id="cms-ct-email" type="email" class="form-control" value="${esc(b.email || '')}" placeholder="halo@planterahouse.com" /></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Instagram URL</label><input id="cms-ct-ig" class="form-control" value="${esc(b.instagramUrl || '')}" placeholder="https://instagram.com/planterahouse" /></div>
        <div class="form-group"><label>TikTok URL</label><input id="cms-ct-tt" class="form-control" value="${esc(b.tiktokUrl || '')}" placeholder="https://tiktok.com/@planterahouse" /></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Website Resmi (Opsional)</label><input id="cms-ct-web" class="form-control" value="${esc(b.officialWebsite || '')}" placeholder="https://planterahouse.com" /></div>
        <div class="form-group"><label>Alamat Publik (Opsional)</label><input id="cms-ct-addr" class="form-control" value="${esc(b.publicAddress || '')}" placeholder="Alamat fasilitas jika dipublikasikan" /></div>
      </div>
    </div>

    <div class="cms-subbox">
      <div class="cms-subbox-title">Integrasi Form Kontak & Footer</div>
      <div class="form-group">
        <label>Form Recipient / Backend Endpoint URL (mis. Formspree: https://formspree.io/f/xxxxxx)</label>
        <input id="cms-ct-endpoint" class="form-control" value="${esc(b.formEndpoint || '')}" placeholder="https://formspree.io/f/..." />
      </div>
      <div class="form-group" style="display:flex;align-items:center;gap:10px;">
        <input type="checkbox" id="cms-ct-phonereq" ${b.phoneRequired ? 'checked' : ''} />
        <label for="cms-ct-phonereq" style="margin:0;">Jadikan Phone Number wajib diisi pada formulir Contact Us</label>
      </div>
      <div class="form-group">
        <label>Deskripsi Footer</label>
        <textarea id="cms-ct-footer" class="form-control" rows="2">${esc(f.description || b.shortDescription || '')}</textarea>
      </div>
    </div>

    <button class="btn btn-primary" onclick="saveCmsContact()">💾 Simpan Pengaturan Kontak & Footer</button>
  `;
}

function saveCmsContact() {
  const b = SITE_CONFIG.business;
  b.whatsappNumber = val('cms-ct-wa');
  const waRes = resolveWhatsappUrl(b.whatsappNumber);
  b.whatsappLink = waRes.valid ? waRes.url : '';
  b.email = val('cms-ct-email');
  b.instagramUrl = val('cms-ct-ig');
  b.tiktokUrl = val('cms-ct-tt');
  b.officialWebsite = val('cms-ct-web');
  b.publicAddress = val('cms-ct-addr');
  b.formEndpoint = val('cms-ct-endpoint');
  b.phoneRequired = document.getElementById('cms-ct-phonereq').checked;
  if (!SITE_CONFIG.footer) SITE_CONFIG.footer = {};
  SITE_CONFIG.footer.description = val('cms-ct-footer');

  saveStore(STORAGE_KEYS.site, SITE_CONFIG);
  refreshAllViews();
  showCmsToast('Pengaturan Kontak & Footer disimpan!');
}

/* ============================================================
   TAB: EXPORT / IMPORT / RESET
============================================================ */
function renderCmsDataTools() {
  return `
    <div class="cms-section-head">
      <div>
        <h2 style="color:var(--clr-primary-dark);font-size:1.3rem;">Cadangkan, Ekspor & Reset Data CMS</h2>
        <p style="font-size:.86rem;color:var(--clr-text-muted);">Perubahan yang Anda simpan di sini tersimpan di browser (<code>localStorage</code>). Ekspor file JSON di bawah jika Anda ingin memperbarui file di folder <code>content/</code> secara permanen di server.</p>
      </div>
    </div>

    <div class="cms-subbox">
      <div class="cms-subbox-title">Ekspor File JSON</div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button class="btn btn-sm btn-secondary" onclick="downloadJson('site-config.json', SITE_CONFIG)">⬇ site-config.json</button>
        <button class="btn btn-sm btn-secondary" onclick="downloadJson('greenhouse.json', GREENHOUSE)">⬇ greenhouse.json</button>
        <button class="btn btn-sm btn-secondary" onclick="downloadJson('innovations.json', INNOVATIONS)">⬇ innovations.json</button>
        <button class="btn btn-sm btn-secondary" onclick="downloadJson('plants.json', PLANTS)">⬇ plants.json</button>
        <button class="btn btn-sm btn-primary" onclick="downloadJson('plantera-house-backup.json', {SITE_CONFIG, GREENHOUSE, INNOVATIONS, PLANTS})">⬇ Unduh Backup Lengkap (.json)</button>
      </div>
    </div>

    <div class="cms-subbox">
      <div class="cms-subbox-title">Impor Backup Lengkap (.json)</div>
      <input type="file" accept=".json" onchange="importFullBackup(this.files[0])" />
    </div>

    <div class="cms-subbox" style="border-color:#ffcdd2;background:#fff8f8;">
      <div class="cms-subbox-title" style="color:#c62828;">Reset ke Data Awal</div>
      <p style="font-size:.86rem;color:var(--clr-text-muted);margin-bottom:12px;">Menghapus perubahan lokal di browser dan mengembalikan seluruh konten bawaan.</p>
      <button class="btn btn-sm btn-danger" onclick="resetAllCmsData()">🔄 Reset Semua Data ke Awal</button>
    </div>
  `;
}

function downloadJson(filename, obj) {
  const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}

function importFullBackup(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      if (data.SITE_CONFIG) { SITE_CONFIG = data.SITE_CONFIG; saveStore(STORAGE_KEYS.site, SITE_CONFIG); }
      if (data.GREENHOUSE) { GREENHOUSE = data.GREENHOUSE; saveStore(STORAGE_KEYS.greenhouse, GREENHOUSE); }
      if (data.INNOVATIONS) { INNOVATIONS = data.INNOVATIONS; saveStore(STORAGE_KEYS.innovations, INNOVATIONS); }
      if (data.PLANTS) { PLANTS = data.PLANTS; saveStore(STORAGE_KEYS.plants, PLANTS); }
      refreshAllViews();
      renderCmsWorkspace();
      showCmsToast('Backup berhasil diimpor!');
    } catch (err) {
      alert('File JSON tidak valid.');
    }
  };
  reader.readAsText(file);
}

function resetAllCmsData() {
  if (!confirm('Yakin ingin mereset seluruh perubahan lokal kembali ke konten awal?')) return;
  Object.values(STORAGE_KEYS).forEach(k => localStorage.removeItem(k));
  SITE_CONFIG = getDefaultSiteConfig();
  GREENHOUSE = getDefaultGreenhouse();
  INNOVATIONS = getDefaultInnovations();
  PLANTS = getDefaultPlants();
  refreshAllViews();
  renderCmsWorkspace();
  showCmsToast('Data dikembalikan ke pengaturan awal.');
}

function val(id) {
  const el = document.getElementById(id);
  return el ? el.value.trim() : '';
}
