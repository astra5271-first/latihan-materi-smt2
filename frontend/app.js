/* Ruang Belajar Kelas X - Multi-View Sidebar Application Shell
   Views: Beranda | Materi & Lab Virtual | Latihan & Ujian | Progres Belajar.
   Cleanly separates SUBJECTS_DATA from UI rendering. All localStorage wrapped in try/catch.
   Zero native alert()/confirm(). Zero decorative Unicode emoji icons (uses consistent inline SVGs). */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    theme: "rbkx_theme_v3",
    readChapters: "rbkx_read_chapters_v1",
    bestScores: "rbkx_best_scores_v1",
    miniBest: "rbkx_mini_best_v1",
    lastChapter: "rbkx_last_chapter_v1"
  };

  function readStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function writeStorage(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {
      /* ignore quota/private mode errors */
    }
  }

  const ICONS = {
    home: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
    book: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
    check: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`,
    chart: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v18h18"/><path d="M7 16v-4"/><path d="M12 16V8"/><path d="M17 16v-6"/></svg>`,
    leaf: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
    flask: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6"/><path d="M10 3v6.5L4.8 18.2A2 2 0 0 0 6.5 21h11a2 2 0 0 0 1.7-2.8L14 9.5V3"/><path d="M7 16h10"/></svg>`,
    atom: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="2"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(35 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-35 12 12)"/></svg>`,
    compass: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19h16"/><path d="M6 15l4-7 4 4 4-6"/><circle cx="6" cy="15" r="1.3"/><circle cx="10" cy="8" r="1.3"/><circle cx="14" cy="12" r="1.3"/><circle cx="18" cy="6" r="1.3"/></svg>`,
    code: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    cpu: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="10" y="10" width="4" height="4"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>`,
    arrow: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
    menu: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>`,
    close: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
    sun: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>`,
    moon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
    cal: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>`,
    bulb: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/></svg>`
  };

  const SUBJECT_STYLES = {
    "biologi-x-2": { wash: "wash-bio", icon: ICONS.leaf },
    "kimia-x": { wash: "wash-kim", icon: ICONS.flask },
    "fisika-x": { wash: "wash-fis", icon: ICONS.atom },
    "matematika-x": { wash: "wash-mat", icon: ICONS.compass },
    "informatika-x": { wash: "wash-inf", icon: ICONS.code },
    "kka-x": { wash: "wash-kka", icon: ICONS.cpu }
  };

  const VIEW_TITLES = {
    beranda: "Beranda",
    materi: "Materi & Lab Virtual",
    latihan: "Latihan & Ujian",
    progres: "Progres Belajar"
  };

  const LETTERS = ["A", "B", "C", "D", "E"];

  const appState = {
    subjectId: "biologi-x-2",
    view: "beranda", // "beranda" | "materi" | "latihan" | "progres"
    chapterId: readStorage(STORAGE_KEYS.lastChapter, "bab7"),
    labTab: "sim",
    miniState: {},
    miniBest: readStorage(STORAGE_KEYS.miniBest, {}),
    theme: readStorage(STORAGE_KEYS.theme, "light"),
    readChapters: readStorage(STORAGE_KEYS.readChapters, {}),
    bestScores: readStorage(STORAGE_KEYS.bestScores, {}),
    exam: null,
    examResult: null,
    timerId: null
  };

  function getActiveSubject() {
    return SUBJECTS_DATA.find((s) => s.id === appState.subjectId) || SUBJECTS_DATA[0];
  }

  function formatTodayId() {
    try {
      return new Date().toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long" });
    } catch (_) {
      return "Offline mode";
    }
  }

  function applyTheme(theme) {
    appState.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", appState.theme);
    writeStorage(STORAGE_KEYS.theme, appState.theme);
    const btn = document.getElementById("theme-toggle-btn");
    if (btn) {
      btn.setAttribute("aria-pressed", appState.theme === "dark" ? "true" : "false");
      btn.querySelector(".theme-icon").innerHTML = appState.theme === "dark" ? ICONS.sun : ICONS.moon;
      btn.querySelector(".theme-label").textContent = appState.theme === "dark" ? "Terang" : "Gelap";
    }
    if (typeof VIRTUAL_LABS !== "undefined") VIRTUAL_LABS.redrawIfActive();
  }

  let toastTimer = null;
  function showStatus(msg) {
    let el = document.getElementById("status-banner");
    if (!el) {
      el = document.createElement("div");
      el.id = "status-banner";
      el.className = "status-banner";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 3200);
  }

  function openConfirmModal({ title, message, confirmLabel, cancelLabel, onConfirm }) {
    const prevFocus = document.activeElement;
    const backdrop = document.createElement("div");
    backdrop.className = "modal-backdrop";
    backdrop.innerHTML = `
      <div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <h3 id="modal-title">${title}</h3>
        <p style="margin-top:8px; color:var(--ink-muted);">${message}</p>
        <div class="modal-actions">
          <button type="button" class="btn btn-secondary" data-modal-cancel>${cancelLabel || "Kembali"}</button>
          <button type="button" class="btn btn-primary" data-modal-confirm>${confirmLabel || "Ya, lanjutkan"}</button>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);
    const confirmBtn = backdrop.querySelector("[data-modal-confirm]");
    const cancelBtn = backdrop.querySelector("[data-modal-cancel]");
    confirmBtn.focus();

    function close() {
      document.removeEventListener("keydown", onKey);
      backdrop.remove();
      if (prevFocus && typeof prevFocus.focus === "function") prevFocus.focus();
    }
    function onKey(e) { if (e.key === "Escape") close(); }
    document.addEventListener("keydown", onKey);
    cancelBtn.addEventListener("click", close);
    backdrop.addEventListener("click", (e) => { if (e.target === backdrop) close(); });
    confirmBtn.addEventListener("click", () => { close(); if (onConfirm) onConfirm(); });
  }

  function stopExamTimer() {
    if (appState.timerId !== null) {
      clearInterval(appState.timerId);
      appState.timerId = null;
    }
  }

  function setDrawerOpen(open) {
    const sb = document.getElementById("app-sidebar");
    const scrim = document.getElementById("sidebar-scrim");
    const trigger = document.getElementById("menu-trigger-btn");
    if (!sb || !scrim || !trigger) return;
    sb.classList.toggle("open", open);
    scrim.classList.toggle("open", open);
    trigger.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) {
      const closeBtn = sb.querySelector("#sidebar-close-btn");
      if (closeBtn) closeBtn.focus();
    }
  }

  function navigateTo(view, opts = {}) {
    const doMove = () => {
      stopExamTimer();
      if (opts.clearExam !== false && view !== "latihan") {
        appState.exam = null;
        appState.examResult = null;
      }
      if (opts.subjectId) {
        appState.subjectId = opts.subjectId;
        const sel = document.getElementById("subject-switcher");
        if (sel) sel.value = appState.subjectId;
      }
      if (opts.chapterId) {
        appState.chapterId = opts.chapterId;
        appState.labTab = "sim";
        writeStorage(STORAGE_KEYS.lastChapter, appState.chapterId);
      }
      appState.view = view;
      setDrawerOpen(false);
      updateShellNav();
      renderMain();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    if (appState.exam && !appState.examResult && view !== appState.view) {
      openConfirmModal({
        title: "Tinggalkan sesi yang sedang berjalan?",
        message: "Jawaban pada sesi ujian atau latihan aktif akan dihentikan jika kamu berpindah halaman sekarang.",
        confirmLabel: "Pindah Halaman",
        cancelLabel: "Lanjutkan Mengerjakan",
        onConfirm: doMove
      });
      return;
    }
    doMove();
  }

  function updateShellNav() {
    document.querySelectorAll("[data-nav-view]").forEach((btn) => {
      const active = btn.getAttribute("data-nav-view") === appState.view;
      if (active) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    });
    const t = document.getElementById("topbar-title");
    if (t) t.textContent = VIEW_TITLES[appState.view] || "Ruang Belajar";
  }

  function initShell() {
    const select = document.getElementById("subject-switcher");
    select.innerHTML = SUBJECTS_DATA.map((s) => `
      <option value="${s.id}" ${s.id === appState.subjectId ? "selected" : ""}>
        ${s.name}${s.status === "active" ? "" : " (Segera)"}
      </option>
    `).join("");

    select.addEventListener("change", () => {
      const nextSubj = SUBJECTS_DATA.find((s) => s.id === select.value) || SUBJECTS_DATA[0];
      const nextView = nextSubj.status === "active" ? (appState.view === "beranda" ? "materi" : appState.view) : "materi";
      navigateTo(nextView, {
        subjectId: nextSubj.id,
        chapterId: nextSubj.chapters.length ? nextSubj.chapters[0].id : undefined
      });
    });

    // Inject authored inline SVG icons into static shell buttons
    document.querySelectorAll("[data-nav-view]").forEach((btn) => {
      const v = btn.getAttribute("data-nav-view");
      const iconMap = { beranda: ICONS.home, materi: ICONS.book, latihan: ICONS.check, progres: ICONS.chart };
      const slot = btn.querySelector(".side-icon");
      if (slot) slot.innerHTML = iconMap[v] || "";
      btn.addEventListener("click", () => navigateTo(v));
    });

    const dateChip = document.getElementById("date-chip");
    if (dateChip) dateChip.innerHTML = `${ICONS.cal}<span>${formatTodayId()}</span>`;
    const tipIcon = document.getElementById("tip-icon");
    if (tipIcon) tipIcon.innerHTML = ICONS.bulb;
    const brandIcon = document.getElementById("brand-icon");
    if (brandIcon) brandIcon.innerHTML = ICONS.book;

    const menuBtn = document.getElementById("menu-trigger-btn");
    const closeBtn = document.getElementById("sidebar-close-btn");
    const scrim = document.getElementById("sidebar-scrim");
    if (menuBtn) {
      menuBtn.querySelector(".menu-icon").innerHTML = ICONS.menu;
      menuBtn.addEventListener("click", () => setDrawerOpen(true));
    }
    if (closeBtn) {
      closeBtn.innerHTML = ICONS.close;
      closeBtn.addEventListener("click", () => setDrawerOpen(false));
    }
    if (scrim) scrim.addEventListener("click", () => setDrawerOpen(false));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setDrawerOpen(false);
    });

    document.getElementById("theme-toggle-btn").addEventListener("click", () => {
      applyTheme(appState.theme === "dark" ? "light" : "dark");
    });

    applyTheme(appState.theme);
    updateShellNav();
  }

  function renderMain() {
    VIRTUAL_LABS.stopLoop();
    const main = document.getElementById("main-content");
    const subj = getActiveSubject();

    // Ensure valid chapterId for active subject
    if (subj.status === "active" && !subj.chapters.some((c) => c.id === appState.chapterId)) {
      appState.chapterId = subj.chapters[0].id;
    }

    if (appState.view === "beranda") {
      renderBerandaView(main);
      return;
    }
    if (appState.view === "progres") {
      renderProgresView(main);
      return;
    }

    if (subj.status !== "active") {
      main.innerHTML = `
        <section class="state-panel view-enter" aria-labelledby="soon-title">
          <h1 id="soon-title">${subj.name}</h1>
          <p style="font-weight:600; color:var(--primary); margin-bottom:6px;">${subj.code} &middot; Segera hadir</p>
          <p>${subj.description}</p>
          <p style="font-size:0.88rem;">Arsitektur <code class="mono">SUBJECTS_DATA</code> sudah siap menerima bab, ilustrasi, lab virtual, dan bank soal mapel ini tanpa mengubah kode antarmuka.</p>
          <button type="button" class="btn btn-primary" id="back-to-bio">Kembali ke Biologi Kelas X Smt 2</button>
        </section>
      `;
      main.querySelector("#back-to-bio").addEventListener("click", () => {
        navigateTo("materi", { subjectId: "biologi-x-2" });
      });
      return;
    }

    if (appState.view === "materi") renderMateriView(subj, main);
    else renderExamView(subj, main);
  }

  /* ===================== VIEW 1: BERANDA (Airy Studio Home) ===================== */
  function renderBerandaView(main) {
    const bio = SUBJECTS_DATA[0];
    const readMap = appState.readChapters[bio.id] || {};
    const readCount = bio.chapters.filter((c) => readMap[c.id]).length;
    const pct = Math.round((readCount / bio.chapters.length) * 100);
    const lastCh = bio.chapters.find((c) => c.id === appState.chapterId) || bio.chapters[0];
    const heroImg = "assets/img/hero.webp";

    main.innerHTML = `
      <div class="view-enter">
        <section class="hero-card" aria-labelledby="hero-heading">
          <div class="hero-copy">
            <h1 id="hero-heading">Belajar sains terasa lebih <span class="serif-accent">ringan.</span></h1>
            <p>Pelajari Biologi Kelas X Semester 2 sesuai urutan Bab 3 sampai Bab 5 lengkap dengan ilustrasi cat air, simulasi interaktif 60fps, dan 440 soal terverifikasi offline.</p>
            <div class="hero-actions">
              <button type="button" class="btn btn-primary" id="hero-start-btn">Mulai dari Bab ${lastCh.number} ${ICONS.arrow}</button>
              <button type="button" class="btn btn-secondary" id="hero-exam-btn">Buka Latihan Soal</button>
            </div>
          </div>
          <div class="hero-art">
            <img src="${heroImg}" width="800" height="450" fetchpriority="high" alt="Ilustrasi meja belajar biologi dengan buku gambar botani terbuka, terarium lumut, kaca pembesar, mikroskop, dan pensil warna">
          </div>
        </section>

        <section aria-labelledby="subj-grid-title">
          <div class="section-head">
            <div>
              <h2 id="subj-grid-title">Mata Pelajaran</h2>
              <p>Pilih mapel yang tersedia atau lihat daftar mapel yang sedang disiapkan.</p>
            </div>
            <span class="count-pill">${SUBJECTS_DATA.length} mata pelajaran</span>
          </div>

          <div class="subjects-grid">
            ${SUBJECTS_DATA.map((s, idx) => {
              const st = SUBJECT_STYLES[s.id] || { wash: "wash-bio", icon: ICONS.book };
              const meta = s.status === "active"
                ? `${s.chapters.length} subbab &middot; ${s.totalQuestions} soal aktif`
                : "Segera hadir";
              return `
                <button type="button" class="subject-card ${st.wash}" style="--i:${idx};" data-pick-subj="${s.id}">
                  <div class="subject-card-inner">
                    <div class="subject-watermark" aria-hidden="true">${st.icon}</div>
                    <div>
                      <div class="subject-card-top">
                        <span class="subject-icon-box" aria-hidden="true">${st.icon}</span>
                        <span class="subject-index">${String(idx + 1).padStart(2, "0")}</span>
                      </div>
                      <h3>${s.name}</h3>
                      <p class="subject-card-desc">${s.description}</p>
                    </div>
                    <div class="subject-card-foot">
                      <span>${meta}</span>
                      <span aria-hidden="true">${ICONS.arrow}</span>
                    </div>
                  </div>
                </button>
              `;
            }).join("")}
          </div>
        </section>

        <section class="resume-strip" aria-label="Lanjutkan progres belajar">
          <div>
            <strong style="display:block; font-size:1rem;">Lanjutkan: Bab ${lastCh.number} ${lastCh.shortTitle}</strong>
            <span style="color:var(--ink-muted); font-size:0.88rem;">${lastCh.group} &middot; ${lastCh.estimatedTime}</span>
          </div>
          <div>
            <div class="progress-row">
              <span>Progres Biologi</span>
              <span class="mono">${readCount}/${bio.chapters.length} (${pct}%)</span>
            </div>
            <div class="progress-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Progres membaca Biologi">
              <div class="progress-fill" style="width:${pct}%"></div>
            </div>
          </div>
          <button type="button" class="btn btn-accent" id="resume-chap-btn">Lanjutkan</button>
        </section>
      </div>
    `;

    main.querySelector("#hero-start-btn").addEventListener("click", () => navigateTo("materi", { subjectId: bio.id, chapterId: lastCh.id }));
    main.querySelector("#hero-exam-btn").addEventListener("click", () => navigateTo("latihan", { subjectId: bio.id }));
    main.querySelector("#resume-chap-btn").addEventListener("click", () => navigateTo("materi", { subjectId: bio.id, chapterId: lastCh.id }));
    main.querySelectorAll("[data-pick-subj]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sid = btn.getAttribute("data-pick-subj");
        const target = SUBJECTS_DATA.find((x) => x.id === sid);
        navigateTo("materi", { subjectId: sid, chapterId: target && target.chapters.length ? target.chapters[0].id : undefined });
      });
    });
  }

  /* ===================== VIEW 2: MATERI & LAB VIRTUAL ===================== */
  function renderMateriView(subj, main) {
    const readMap = appState.readChapters[subj.id] || {};
    const chIdx = Math.max(0, subj.chapters.findIndex((c) => c.id === appState.chapterId));
    const ch = subj.chapters[chIdx];
    const isRead = Boolean(readMap[ch.id]);
    const mediaSrc = ch.illustrationKey ? `assets/img/${ch.illustrationKey}.webp` : "";
    const fallbackSvg = (typeof CHAPTER_ILLUSTRATIONS !== "undefined" && CHAPTER_ILLUSTRATIONS[ch.illustrationKey]) ? CHAPTER_ILLUSTRATIONS[ch.illustrationKey] : "";

    let lastGroup = "";
    const railHtml = subj.chapters.map((c) => {
      const head = c.group && c.group !== lastGroup ? `<li class="rail-group-label">${c.group}</li>` : "";
      lastGroup = c.group || lastGroup;
      return `${head}<li>
        <button type="button" class="chapter-btn" data-chap-id="${c.id}" ${c.id === ch.id ? 'aria-current="true"' : ""}>
          <span class="chapter-num">${c.number}</span>
          <span>
            <span class="chapter-btn-title">${c.shortTitle}</span>
            <span class="chapter-btn-status">${readMap[c.id] ? "Selesai" : c.estimatedTime}</span>
          </span>
        </button>
      </li>`;
    }).join("");

    main.innerHTML = `
      <div class="view-enter">
        <div class="mobile-chapter-picker control-field">
          <label for="mobile-chap-select">Pilih subbab (urutan PDF Bab 3 sampai Bab 5)</label>
          <select id="mobile-chap-select">
            ${subj.chapters.map((c) => `<option value="${c.id}" ${c.id === ch.id ? "selected" : ""}>${c.number} ${c.title}${readMap[c.id] ? " (Selesai)" : ""}</option>`).join("")}
          </select>
        </div>

        <div class="materi-layout">
          <nav class="chapter-rail" aria-label="Daftar bab ${subj.name}">
            <ul class="chapter-list">${railHtml}</ul>
          </nav>

          <article class="reading-sheet">
            <h1>${ch.title}</h1>
            <div class="chapter-meta">
              <span class="chapter-index-mark">${ch.group} &middot; Subbab ${ch.number}</span>
              <span>${ch.estimatedTime}</span>
              <span>${ch.pdfSource}</span>
            </div>
            <p class="chapter-subtitle">${ch.subtitle}</p>

            <figure class="editorial-figure">
              ${mediaSrc
                ? `<img id="chapter-hero-img" src="${mediaSrc}" width="800" height="450" loading="lazy" decoding="async" alt="${ch.illustrationCaption}">`
                : fallbackSvg}
              <figcaption>${ch.illustrationCaption}</figcaption>
            </figure>

            <aside class="analogy-band" aria-label="Paham dalam 30 Detik">
              <h3>${ch.analogy.title}</h3>
              <p>${ch.analogy.body}</p>
            </aside>

            ${ch.concepts.map((sec) => `
              <section class="concept-section">
                <h3>${sec.heading}</h3>
                <p class="concept-summary">${sec.summary}</p>
                ${sec.formula ? `<div class="formula-banner">${sec.formula}</div>` : ""}
                <ul class="concept-list">
                  ${sec.items.map((it) => `<li>${it}</li>`).join("")}
                </ul>
              </section>
            `).join("")}

            ${ch.misconceptionNote ? `
              <div class="misconception-note">
                <strong>${ch.misconceptionNote.title}</strong>
                ${ch.misconceptionNote.text}
              </div>
            ` : ""}

            <div class="table-wrap">
              <table class="data-table">
                <caption>${ch.comparisonTable.caption}</caption>
                <thead><tr>${ch.comparisonTable.headers.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead>
                <tbody>
                  ${ch.comparisonTable.rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("")}
                </tbody>
              </table>
            </div>

            <section class="case-study">
              <h3>${ch.caseStudy.title}</h3>
              <p class="case-study-label">Studi kasus dunia nyata</p>
              <p>${ch.caseStudy.context}</p>
              <div class="formula-banner">${ch.caseStudy.formula}</div>
              <ol class="case-steps">
                ${ch.caseStudy.steps.map((st) => `<li>${st}</li>`).join("")}
              </ol>
              <div class="case-takeaway">Inti: ${ch.caseStudy.takeaway}</div>
            </section>

            <section class="lab-panel" aria-labelledby="lab-title-${ch.id}">
              <div class="lab-header">
                <h2 id="lab-title-${ch.id}">${ch.labMeta.simTitle}</h2>
                <p class="concept-summary" style="margin-bottom:0;">Laboratorium virtual 3-tab: ${ch.labMeta.simDesc}</p>
              </div>
              <div class="lab-tablist" role="tablist" aria-label="Tab laboratorium virtual">
                <button type="button" class="lab-tab" role="tab" id="tab-sim" data-lab-tab="sim" aria-selected="${appState.labTab === "sim"}">1. Simulator Animasi</button>
                <button type="button" class="lab-tab" role="tab" id="tab-calc" data-lab-tab="calc" aria-selected="${appState.labTab === "calc"}">2. Kalkulator Bertahap</button>
                <button type="button" class="lab-tab" role="tab" id="tab-mini" data-lab-tab="mini" aria-selected="${appState.labTab === "mini"}">3. Kuis Mini HOTS (5)</button>
              </div>
              <div class="lab-stage" id="lab-stage" role="tabpanel"></div>
            </section>

            <div class="chapter-footer">
              <button type="button" class="btn btn-secondary" id="prev-chap-btn" ${chIdx === 0 ? "disabled" : ""}>Subbab Sebelumnya</button>
              <button type="button" class="btn ${isRead ? "btn-secondary" : "btn-accent"}" id="mark-read-btn" aria-pressed="${isRead ? "true" : "false"}">
                ${isRead ? "Ditandai Selesai (Batal)" : "Tandai Subbab Selesai"}
              </button>
              <button type="button" class="btn btn-primary" id="next-chap-btn">
                ${chIdx < subj.chapters.length - 1 ? "Subbab Berikutnya" : "Lanjut ke Latihan & Ujian"}
              </button>
            </div>
          </article>
        </div>
      </div>
    `;

    const chImg = main.querySelector("#chapter-hero-img");
    if (chImg && fallbackSvg) {
      chImg.addEventListener("error", () => {
        const fig = chImg.parentElement;
        if (fig) {
          chImg.remove();
          fig.insertAdjacentHTML("afterbegin", fallbackSvg);
        }
      }, { once: true });
    }

    main.querySelectorAll("[data-chap-id]").forEach((btn) => {
      btn.addEventListener("click", () => navigateTo("materi", { chapterId: btn.getAttribute("data-chap-id") }));
    });
    main.querySelector("#mobile-chap-select").addEventListener("change", (e) => navigateTo("materi", { chapterId: e.target.value }));

    main.querySelector("#mark-read-btn").addEventListener("click", () => {
      if (!appState.readChapters[subj.id]) appState.readChapters[subj.id] = {};
      appState.readChapters[subj.id][ch.id] = !appState.readChapters[subj.id][ch.id];
      writeStorage(STORAGE_KEYS.readChapters, appState.readChapters);
      showStatus(appState.readChapters[subj.id][ch.id] ? `Subbab ${ch.number} ditandai selesai.` : `Tanda selesai subbab ${ch.number} dibatalkan.`);
      renderMateriView(subj, main);
    });

    main.querySelector("#prev-chap-btn").addEventListener("click", () => {
      if (chIdx > 0) navigateTo("materi", { chapterId: subj.chapters[chIdx - 1].id });
    });
    main.querySelector("#next-chap-btn").addEventListener("click", () => {
      if (chIdx < subj.chapters.length - 1) navigateTo("materi", { chapterId: subj.chapters[chIdx + 1].id });
      else navigateTo("latihan");
    });

    const stage = main.querySelector("#lab-stage");
    function mountLabTab(tab) {
      appState.labTab = tab;
      main.querySelectorAll("[data-lab-tab]").forEach((t) => t.setAttribute("aria-selected", t.getAttribute("data-lab-tab") === tab ? "true" : "false"));
      stage.setAttribute("aria-labelledby", `tab-${tab}`);
      VIRTUAL_LABS.stopLoop();
      // Restart subtle enter transition cleanly
      stage.classList.remove("lab-stage");
      void stage.offsetWidth;
      stage.classList.add("lab-stage");
      if (tab === "sim") VIRTUAL_LABS.renderSimulator(ch.id, stage);
      else if (tab === "calc") VIRTUAL_LABS.renderCalculator(ch.id, stage);
      else renderMiniQuiz(subj, ch.id, stage);
    }

    main.querySelectorAll("[data-lab-tab]").forEach((btn) => {
      btn.addEventListener("click", () => mountLabTab(btn.getAttribute("data-lab-tab")));
    });
    mountLabTab(appState.labTab);
  }

  /* ===================== TAB 3: MINI HOTS QUIZ ===================== */
  function renderMiniQuiz(subj, babId, stage) {
    const questions = subj.questions[babId].mini;
    if (!appState.miniState[babId]) {
      appState.miniState[babId] = { index: 0, score: 0, answered: false, selected: null };
    }
    const ms = appState.miniState[babId];

    if (ms.index >= questions.length) {
      const prevBest = appState.miniBest[babId] || 0;
      if (ms.score > prevBest) {
        appState.miniBest[babId] = ms.score;
        writeStorage(STORAGE_KEYS.miniBest, appState.miniBest);
      }
      stage.innerHTML = `
        <div style="text-align:center; padding:18px 8px;">
          <h3 style="margin-bottom:8px;">Kuis Mini HOTS Selesai</h3>
          <p class="mono" style="font-size:1.6rem; font-weight:700; color:var(--primary); margin-bottom:10px;">${ms.score} / ${questions.length} Benar</p>
          <p style="color:var(--ink-muted); margin-bottom:16px;">Lanjutkan ke menu Latihan &amp; Ujian untuk mencoba 50 soal lengkap subbab ini.</p>
          <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
            <button type="button" class="btn btn-secondary" id="mini-restart">Ulangi Kuis Mini</button>
            <button type="button" class="btn btn-primary" id="mini-goto-bank">Buka Bank Soal Lengkap</button>
          </div>
        </div>
      `;
      stage.querySelector("#mini-restart").addEventListener("click", () => {
        appState.miniState[babId] = { index: 0, score: 0, answered: false, selected: null };
        renderMiniQuiz(subj, babId, stage);
      });
      stage.querySelector("#mini-goto-bank").addEventListener("click", () => navigateTo("latihan"));
      return;
    }

    const q = questions[ms.index];
    stage.innerHTML = `
      <div class="quiz-progress-head">
        <span>Pertanyaan ${ms.index + 1} dari ${questions.length}</span>
        <span class="mono">Skor: ${ms.score}</span>
      </div>
      <div class="${ms.answered ? "" : "question-stage"}">
      <div class="question-format-tag">Kuis pemanasan HOTS</div>
      <p class="question-stem">${q.stem}</p>
      <div class="options-stack ${ms.answered ? "" : "options-enter"}">
        ${q.options.map((opt, idx) => {
          let cls = "choice-btn";
          if (ms.answered) {
            if (idx === q.answer) cls += " correct";
            else if (idx === ms.selected && idx !== q.answer) cls += " wrong";
          }
          return `
            <button type="button" class="${cls}" style="--opt-i:${idx};" data-mini-opt="${idx}" ${ms.answered ? "disabled" : ""}>
              <span class="choice-letter">${LETTERS[idx]}</span>
              <span>${opt}</span>
            </button>
          `;
        }).join("")}
      </div>
      ${ms.answered ? `
        <div class="explanation-box ${ms.selected === q.answer ? "" : "wrong"}">
          <span class="explanation-title">${ms.selected === q.answer ? "Jawaban tepat." : `Belum tepat. Kunci benar: ${LETTERS[q.answer]}.`}</span>
          ${q.explanation}
        </div>
        <button type="button" class="btn btn-primary" id="mini-next">
          ${ms.index < questions.length - 1 ? "Pertanyaan Selanjutnya" : "Lihat Skor Akhir"}
        </button>
      ` : ""}
      </div>
    `;

    stage.querySelectorAll("[data-mini-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (ms.answered) return;
        const pick = parseInt(btn.getAttribute("data-mini-opt"), 10);
        ms.selected = pick;
        ms.answered = true;
        if (pick === q.answer) ms.score += 1;
        renderMiniQuiz(subj, babId, stage);
      });
    });

    const nextBtn = stage.querySelector("#mini-next");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        ms.index += 1;
        ms.answered = false;
        ms.selected = null;
        renderMiniQuiz(subj, babId, stage);
      });
    }
  }

  /* ===================== VIEW 3: LATIHAN & UJIAN ===================== */
  function isAnswerCorrect(q, ans) {
    if (ans === undefined || ans === null) return false;
    if (q.type === "pg") return ans === q.answer;
    if (q.type === "pgk") {
      if (!Array.isArray(ans) || ans.length !== q.answers.length) return false;
      const a = [...ans].sort((x, y) => x - y), b = [...q.answers].sort((x, y) => x - y);
      return a.every((v, i) => v === b[i]);
    }
    if (q.type === "pgkbs") {
      if (!Array.isArray(ans) || ans.length !== q.statements.length) return false;
      return q.statements.every((st, i) => ans[i] === st.answer);
    }
    return false;
  }

  function isAnswered(q, ans) {
    if (ans === undefined || ans === null) return false;
    if (q.type === "pg") return Number.isInteger(ans);
    if (q.type === "pgk") return Array.isArray(ans) && ans.length > 0;
    if (q.type === "pgkbs") return Array.isArray(ans) && ans.every((v) => typeof v === "boolean");
    return false;
  }

  function shuffleArray(arr) {
    const out = [...arr];
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60), s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function renderExamView(subj, main) {
    if (appState.exam && !appState.examResult) { renderExamRunner(subj, main); return; }
    if (appState.examResult) { renderExamResults(subj, main); return; }

    const subjScores = appState.bestScores[subj.id] || {};
    const scoreKeys = Object.keys(subjScores);

    main.innerHTML = `
      <div class="view-enter">
        <div class="section-head">
          <div>
            <h1>Latihan &amp; Ujian Terpadu</h1>
            <p>${subj.name} &middot; pilih satu, beberapa, atau seluruh subbab dari Bab 3 sampai Bab 5.</p>
          </div>
          <span class="count-pill">${subj.totalQuestions} soal tersedia</span>
        </div>

        <div class="exam-setup-grid">
          <section class="setup-panel">
            <h2>1. Pilih Cakupan Subbab</h2>
            <div style="display:flex; gap:8px; margin-top:10px; flex-wrap:wrap;">
              <button type="button" class="btn btn-ghost" id="chk-all-btn">Pilih Semua</button>
              <button type="button" class="btn btn-ghost" id="chk-none-btn">Kosongkan</button>
            </div>
            <div class="chapter-check-grid" id="chap-check-grid">
              ${subj.chapters.map((c) => `
                <label class="chapter-check-row" for="chk-${c.id}">
                  <input type="checkbox" id="chk-${c.id}" value="${c.id}" checked>
                  <span><strong>${c.number}</strong> ${c.title} <span class="mono" style="color:var(--ink-muted); font-size:0.8rem;">(${subj.questions[c.id].bank.length})</span></span>
                </label>
              `).join("")}
            </div>
            <div id="setup-error" class="inline-alert" hidden role="alert"></div>
          </section>

          <section class="setup-panel">
            <h2>2. Pengaturan Sesi</h2>
            <div style="display:flex; flex-direction:column; gap:14px; margin-top:14px;">
              <div class="control-field">
                <label for="cfg-mode">Mode Pengerjaan</label>
                <select id="cfg-mode">
                  <option value="latihan">Mode Latihan (pembahasan langsung)</option>
                  <option value="ujian">Mode Ujian (timer, peta soal, tandai ragu)</option>
                </select>
              </div>
              <div class="control-field">
                <label for="cfg-format">Filter Format Soal</label>
                <select id="cfg-format">
                  <option value="all">Campuran (PG, PGK, PGKBS)</option>
                  <option value="pg">Pilihan Ganda (PG) saja</option>
                  <option value="pgk">Pilihan Ganda Kompleks (PGK) saja</option>
                  <option value="pgkbs">Benar / Salah (PGKBS) saja</option>
                </select>
              </div>
              <div class="control-field">
                <label for="cfg-count">Jumlah Soal</label>
                <select id="cfg-count">
                  <option value="10">10 soal cepat</option>
                  <option value="20" selected>20 soal standar</option>
                  <option value="30">30 soal mendalam</option>
                  <option value="50">50 soal satu subbab</option>
                  <option value="999">Semua soal terpilih</option>
                </select>
              </div>
              <div class="control-field" id="cfg-timer-wrap" hidden>
                <label for="cfg-minutes">Durasi Timer Ujian (menit)</label>
                <input type="number" id="cfg-minutes" value="30" min="5" max="180" step="5">
              </div>
              <button type="button" class="btn btn-primary" id="start-session-btn" style="margin-top:4px;">Mulai Sesi Sekarang</button>
            </div>

            <div style="margin-top:22px; padding-top:16px; border-top:1px solid var(--border);">
              <h3 style="font-size:1rem; margin-bottom:8px;">Skor Terbaik Tersimpan</h3>
              ${scoreKeys.length === 0
                ? `<p style="font-size:0.88rem; color:var(--ink-muted);">Belum ada rekam skor ujian. Selesaikan satu Mode Ujian untuk menyimpan skor terbaikmu.</p>`
                : `<ul style="margin:0; padding-left:18px; font-size:0.88rem; display:flex; flex-direction:column; gap:4px;">${scoreKeys.map((k) => `<li>${k}: <strong class="mono">${subjScores[k]}%</strong></li>`).join("")}</ul>`}
            </div>
          </section>
        </div>
      </div>
    `;

    const modeSel = main.querySelector("#cfg-mode");
    const timerWrap = main.querySelector("#cfg-timer-wrap");
    const errBox = main.querySelector("#setup-error");
    modeSel.addEventListener("change", () => { timerWrap.hidden = modeSel.value !== "ujian"; });
    main.querySelector("#chk-all-btn").addEventListener("click", () => {
      main.querySelectorAll("#chap-check-grid input[type='checkbox']").forEach((cb) => { cb.checked = true; });
      errBox.hidden = true;
    });
    main.querySelector("#chk-none-btn").addEventListener("click", () => {
      main.querySelectorAll("#chap-check-grid input[type='checkbox']").forEach((cb) => { cb.checked = false; });
    });

    main.querySelector("#start-session-btn").addEventListener("click", () => {
      const chosenIds = Array.from(main.querySelectorAll("#chap-check-grid input:checked")).map((cb) => cb.value);
      if (chosenIds.length === 0) {
        errBox.textContent = "Pilih minimal satu subbab terlebih dahulu sebelum memulai sesi.";
        errBox.hidden = false;
        return;
      }
      const fmtFilter = main.querySelector("#cfg-format").value;
      const maxCount = parseInt(main.querySelector("#cfg-count").value, 10) || 20;
      const mode = modeSel.value;
      const minutes = Math.max(5, Math.min(180, parseInt(main.querySelector("#cfg-minutes").value, 10) || 30));

      let pool = [];
      chosenIds.forEach((cid) => {
        const ch = subj.chapters.find((c) => c.id === cid);
        subj.questions[cid].bank.forEach((q) => {
          if (fmtFilter === "all" || q.type === fmtFilter) {
            pool.push({ ...q, chapterId: cid, chapterTitle: `${ch.number} ${ch.shortTitle}` });
          }
        });
      });

      if (pool.length === 0) {
        errBox.textContent = "Tidak ada soal pada kombinasi filter tersebut. Ubah filter format soal atau tambahkan subbab.";
        errBox.hidden = false;
        return;
      }
      startExamSession(shuffleArray(pool).slice(0, maxCount), mode, minutes, chosenIds);
    });
  }

  function startExamSession(questions, mode, minutes, chapterIds) {
    stopExamTimer();
    appState.examResult = null;
    appState.exam = {
      questions, mode, chapterIds, index: 0,
      answers: new Array(questions.length).fill(null),
      checked: new Array(questions.length).fill(false),
      flagged: new Array(questions.length).fill(false),
      secondsLeft: mode === "ujian" ? minutes * 60 : null,
      startedAt: Date.now()
    };

    if (mode === "ujian") {
      appState.timerId = setInterval(() => {
        if (!appState.exam) { stopExamTimer(); return; }
        appState.exam.secondsLeft -= 1;
        const timerEl = document.getElementById("exam-timer-val");
        if (timerEl) {
          timerEl.textContent = formatTime(Math.max(0, appState.exam.secondsLeft));
          if (appState.exam.secondsLeft <= 60) timerEl.classList.add("urgent");
        }
        if (appState.exam.secondsLeft <= 0) {
          stopExamTimer();
          showStatus("Waktu ujian habis. Jawabanmu sedang dinilai.");
          finishExamSession(getActiveSubject());
        }
      }, 1000);
    }
    renderExamRunner(getActiveSubject(), document.getElementById("main-content"));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderExamRunner(subj, main) {
    const ex = appState.exam;
    const q = ex.questions[ex.index];
    const ans = ex.answers[ex.index];
    const isChecked = ex.mode === "latihan" && ex.checked[ex.index];
    const correct = isChecked ? isAnswerCorrect(q, ans) : false;
    const formatName = q.type === "pg" ? "Pilihan Ganda (PG)" : q.type === "pgk" ? "Pilihan Ganda Kompleks (pilih semua yang benar)" : "Benar / Salah (PGKBS)";

    let answerHtml = "";
    if (q.type === "pg") {
      answerHtml = `<div class="options-stack ${isChecked ? "" : "options-enter"}">${q.options.map((opt, idx) => {
        let cls = "choice-btn";
        if (isChecked) {
          if (idx === q.answer) cls += " correct";
          else if (idx === ans && idx !== q.answer) cls += " wrong";
        } else if (idx === ans) cls += " selected";
        return `<button type="button" class="${cls}" style="--opt-i:${idx};" data-pg-opt="${idx}" ${isChecked ? "disabled" : ""}><span class="choice-letter">${LETTERS[idx]}</span><span>${opt}</span></button>`;
      }).join("")}</div>`;
    } else if (q.type === "pgk") {
      const arr = Array.isArray(ans) ? ans : [];
      answerHtml = `<div class="options-stack ${isChecked ? "" : "options-enter"}">${q.options.map((opt, idx) => {
        const on = arr.includes(idx);
        let cls = "check-option";
        if (isChecked) {
          if (q.answers.includes(idx)) cls += " correct";
          else if (on) cls += " wrong";
        } else if (on) cls += " selected";
        return `<label class="${cls}" style="--opt-i:${idx};" for="pgk-${idx}"><input type="checkbox" id="pgk-${idx}" data-pgk-opt="${idx}" ${on ? "checked" : ""} ${isChecked ? "disabled" : ""} style="width:20px;height:20px;accent-color:var(--primary);margin-top:2px;"><span><strong>${LETTERS[idx]}.</strong> ${opt}</span></label>`;
      }).join("")}</div>`;
    } else {
      const arr = Array.isArray(ans) ? ans : q.statements.map(() => null);
      answerHtml = `<table class="bs-table"><thead><tr><th>Pernyataan</th><th style="width:170px;">Penilaian</th></tr></thead><tbody>${q.statements.map((st, idx) => `
        <tr>
          <td>${st.text}${isChecked ? ` <strong style="color:${arr[idx] === st.answer ? "var(--success)" : "var(--danger)"};">[Kunci: ${st.answer ? "Benar" : "Salah"}]</strong>` : ""}</td>
          <td><div class="bs-toggle-group">
            <button type="button" class="bs-toggle" data-bs-idx="${idx}" data-bs-val="true" aria-pressed="${arr[idx] === true}" ${isChecked ? "disabled" : ""}>Benar</button>
            <button type="button" class="bs-toggle" data-bs-idx="${idx}" data-bs-val="false" aria-pressed="${arr[idx] === false}" ${isChecked ? "disabled" : ""}>Salah</button>
          </div></td>
        </tr>`).join("")}</tbody></table>`;
    }

    const answeredCount = ex.questions.filter((qu, i) => isAnswered(qu, ex.answers[i])).length;

    main.innerHTML = `
      <div class="exam-runner-layout view-enter">
        <section class="runner-card" aria-label="Area soal aktif">
          <div class="runner-topbar">
            <div>
              <strong class="mono">Soal ${ex.index + 1} / ${ex.questions.length}</strong>
              <span style="color:var(--ink-muted); font-size:0.86rem; margin-left:8px;">${q.chapterTitle}</span>
            </div>
            <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
              ${ex.mode === "ujian"
                ? `<div class="timer-readout ${ex.secondsLeft <= 60 ? "urgent" : ""}" id="exam-timer-val" aria-label="Sisa waktu ujian">${formatTime(Math.max(0, ex.secondsLeft))}</div>`
                : `<span class="question-format-tag" style="margin:0;">Mode Latihan</span>`}
              <button type="button" class="btn btn-ghost" id="btn-flag-q" aria-pressed="${ex.flagged[ex.index]}">${ex.flagged[ex.index] ? "Ragu (Batal)" : "Tandai Ragu"}</button>
            </div>
          </div>

          <div class="${isChecked ? "" : "question-stage"}">
          <div class="question-format-tag">${formatName}</div>
          <p class="question-stem">${q.stem}</p>
          ${answerHtml}
          </div>

          ${ex.mode === "latihan" && !isChecked ? `<div style="margin-bottom:14px;"><button type="button" class="btn btn-accent" id="btn-check-answer">Periksa Jawaban</button></div>` : ""}
          ${isChecked ? `<div class="explanation-box ${correct ? "" : "wrong"}"><span class="explanation-title">${correct ? "Jawaban tepat." : "Belum tepat."}</span>${q.explanation}</div>` : ""}

          <div class="chapter-footer" style="margin-top:16px;">
            <button type="button" class="btn btn-secondary" id="btn-prev-q" ${ex.index === 0 ? "disabled" : ""}>Sebelumnya</button>
            <button type="button" class="btn btn-secondary" id="btn-finish-exam">Selesai &amp; Nilai</button>
            <button type="button" class="btn btn-primary" id="btn-next-q" ${ex.index === ex.questions.length - 1 ? "disabled" : ""}>Berikutnya</button>
          </div>
        </section>

        <aside class="map-panel" aria-label="Peta nomor soal">
          <div style="display:flex; justify-content:space-between; align-items:baseline;">
            <h3 style="font-size:1rem;">Peta Soal</h3>
            <span class="mono" style="font-size:0.8rem; color:var(--ink-muted);">${answeredCount}/${ex.questions.length} terisi</span>
          </div>
          <div class="q-map-grid">
            ${ex.questions.map((qu, i) => {
              let cls = "q-map-btn";
              if (i === ex.index) cls += " current";
              else if (ex.flagged[i]) cls += " flagged";
              else if (isAnswered(qu, ex.answers[i])) cls += " answered";
              return `<button type="button" class="${cls}" data-jump-q="${i}" aria-label="Soal ${i + 1}${ex.flagged[i] ? " ragu" : isAnswered(qu, ex.answers[i]) ? " terisi" : ""}">${i + 1}</button>`;
            }).join("")}
          </div>
          <p style="font-size:0.78rem; color:var(--ink-muted); margin-bottom:12px;">Hijau: terisi | Kuning: ragu-ragu</p>
          <button type="button" class="btn btn-ghost" id="btn-abort-exam" style="width:100%;">Keluar ke Pengaturan</button>
        </aside>
      </div>
    `;

    main.querySelectorAll("[data-pg-opt]").forEach((btn) => btn.addEventListener("click", () => {
      ex.answers[ex.index] = parseInt(btn.getAttribute("data-pg-opt"), 10);
      renderExamRunner(subj, main);
    }));
    main.querySelectorAll("[data-pgk-opt]").forEach((cb) => cb.addEventListener("change", () => {
      const idx = parseInt(cb.getAttribute("data-pgk-opt"), 10);
      const cur = Array.isArray(ex.answers[ex.index]) ? [...ex.answers[ex.index]] : [];
      if (cb.checked && !cur.includes(idx)) cur.push(idx);
      if (!cb.checked) { const p = cur.indexOf(idx); if (p !== -1) cur.splice(p, 1); }
      ex.answers[ex.index] = cur;
      renderExamRunner(subj, main);
    }));
    main.querySelectorAll("[data-bs-idx]").forEach((btn) => btn.addEventListener("click", () => {
      const i = parseInt(btn.getAttribute("data-bs-idx"), 10);
      const v = btn.getAttribute("data-bs-val") === "true";
      const cur = Array.isArray(ex.answers[ex.index]) ? [...ex.answers[ex.index]] : q.statements.map(() => null);
      cur[i] = v;
      ex.answers[ex.index] = cur;
      renderExamRunner(subj, main);
    }));

    const checkBtn = main.querySelector("#btn-check-answer");
    if (checkBtn) checkBtn.addEventListener("click", () => {
      if (!isAnswered(q, ex.answers[ex.index])) { showStatus("Pilih atau lengkapi jawaban terlebih dahulu."); return; }
      ex.checked[ex.index] = true;
      renderExamRunner(subj, main);
    });
    main.querySelector("#btn-flag-q").addEventListener("click", () => { ex.flagged[ex.index] = !ex.flagged[ex.index]; renderExamRunner(subj, main); });
    main.querySelector("#btn-prev-q").addEventListener("click", () => { if (ex.index > 0) { ex.index -= 1; renderExamRunner(subj, main); } });
    main.querySelector("#btn-next-q").addEventListener("click", () => { if (ex.index < ex.questions.length - 1) { ex.index += 1; renderExamRunner(subj, main); } });
    main.querySelectorAll("[data-jump-q]").forEach((btn) => btn.addEventListener("click", () => { ex.index = parseInt(btn.getAttribute("data-jump-q"), 10); renderExamRunner(subj, main); }));
    main.querySelector("#btn-finish-exam").addEventListener("click", () => {
      const unanswered = ex.questions.length - answeredCount;
      openConfirmModal({
        title: "Selesaikan dan nilai sekarang?",
        message: unanswered > 0 ? `Masih ada ${unanswered} soal belum terjawab. Soal kosong akan dihitung salah.` : "Seluruh soal sudah terjawab. Lanjutkan melihat laporan penguasaan per subbab?",
        confirmLabel: "Selesai & Lihat Nilai",
        cancelLabel: "Kembali ke Soal",
        onConfirm: () => finishExamSession(subj)
      });
    });
    main.querySelector("#btn-abort-exam").addEventListener("click", () => {
      openConfirmModal({
        title: "Keluar ke halaman pengaturan?",
        message: "Sesi ini akan diakhiri tanpa menyimpan skor.",
        confirmLabel: "Keluar",
        cancelLabel: "Tetap di Sini",
        onConfirm: () => { stopExamTimer(); appState.exam = null; renderExamView(subj, main); }
      });
    });
  }

  function finishExamSession(subj) {
    stopExamTimer();
    const ex = appState.exam;
    let correctCount = 0;
    const perBab = {}, wrongList = [];
    ex.questions.forEach((q, i) => {
      const ok = isAnswerCorrect(q, ex.answers[i]);
      if (!perBab[q.chapterId]) perBab[q.chapterId] = { title: q.chapterTitle, total: 0, ok: 0 };
      perBab[q.chapterId].total += 1;
      if (ok) { correctCount += 1; perBab[q.chapterId].ok += 1; } else wrongList.push(q);
    });
    const pct = Math.round((correctCount / Math.max(1, ex.questions.length)) * 100);
    if (ex.mode === "ujian") {
      const key = ex.chapterIds.length === subj.chapters.length ? "Semua Bab (3-5)" : ex.chapterIds.map((id) => {
        const f = subj.chapters.find((c) => c.id === id);
        return f ? `Bab ${f.number}` : id;
      }).join(", ");
      if (!appState.bestScores[subj.id]) appState.bestScores[subj.id] = {};
      if (!appState.bestScores[subj.id][key] || pct > appState.bestScores[subj.id][key]) {
        appState.bestScores[subj.id][key] = pct;
        writeStorage(STORAGE_KEYS.bestScores, appState.bestScores);
      }
    }
    appState.examResult = {
      mode: ex.mode, total: ex.questions.length, correctCount, pct, perBab, wrongList,
      questions: ex.questions, answers: ex.answers,
      elapsedSec: Math.max(1, Math.round((Date.now() - ex.startedAt) / 1000))
    };
    appState.exam = null;
    renderExamResults(subj, document.getElementById("main-content"));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderExamResults(subj, main) {
    const r = appState.examResult;
    const babRows = Object.values(r.perBab);
    main.innerHTML = `
      <section class="runner-card view-enter">
        <h1>Skor Akhir: ${r.pct}%</h1>
        <p style="color:var(--ink-muted); margin:6px 0 18px;">Laporan hasil ${r.mode === "ujian" ? "ujian" : "latihan"}</p>
        <div class="result-hero">
          <div class="stat-tile"><span class="summary-metric-label">Jawaban Benar</span><span class="summary-metric-val">${r.correctCount}/${r.total}</span></div>
          <div class="stat-tile"><span class="summary-metric-label">Perlu Diulang</span><span class="summary-metric-val">${r.wrongList.length}</span></div>
          <div class="stat-tile"><span class="summary-metric-label">Durasi</span><span class="summary-metric-val">${formatTime(r.elapsedSec)}</span></div>
          <div class="stat-tile"><span class="summary-metric-label">Predikat</span><span class="summary-metric-val" style="font-size:1.15rem;">${r.pct >= 85 ? "Sangat Baik" : r.pct >= 70 ? "Baik" : "Perlu Latihan"}</span></div>
        </div>
        <h2 style="margin-bottom:12px;">Penguasaan per Subbab</h2>
        ${babRows.map((b) => {
          const bp = Math.round((b.ok / b.total) * 100);
          return `<div class="mastery-row"><div class="mastery-label-row"><span>${b.title}</span><span class="mono">${b.ok}/${b.total} (${bp}%)</span></div><div class="progress-track"><div class="progress-fill" style="width:${bp}%; background:${bp >= 70 ? "var(--primary)" : "var(--danger)"};"></div></div></div>`;
        }).join("")}
        <div style="display:flex; gap:10px; flex-wrap:wrap; margin:20px 0 26px;">
          ${r.wrongList.length > 0 ? `<button type="button" class="btn btn-accent" id="btn-retry-wrong">Ulangi Soal Salah Saja (${r.wrongList.length})</button>` : ""}
          <button type="button" class="btn btn-primary" id="btn-new-session">Atur Sesi Baru</button>
          <button type="button" class="btn btn-secondary" id="btn-back-materi">Kembali ke Materi</button>
        </div>
        <h2>Pembahasan Lengkap</h2>
        ${r.questions.map((q, i) => {
          const ok = isAnswerCorrect(q, r.answers[i]);
          return `<div class="review-item">
            <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap; margin-bottom:6px;">
              <strong class="mono">#${i + 1}</strong>
              <span class="question-format-tag" style="margin:0; ${ok ? "" : "background:var(--danger-tint); color:var(--danger); border-color:var(--danger);"}">${ok ? "Benar" : "Salah"}</span>
              <span style="font-size:0.82rem; color:var(--ink-muted);">${q.chapterTitle}</span>
            </div>
            <p style="font-weight:500; white-space:pre-line;">${q.stem}</p>
            <p style="font-size:0.9rem; color:var(--ink-muted);"><strong>Pembahasan:</strong> ${q.explanation}</p>
          </div>`;
        }).join("")}
      </section>
    `;
    const retryBtn = main.querySelector("#btn-retry-wrong");
    if (retryBtn) retryBtn.addEventListener("click", () => startExamSession(shuffleArray(r.wrongList), "latihan", 30, subj.chapters.map((c) => c.id)));
    main.querySelector("#btn-new-session").addEventListener("click", () => { appState.examResult = null; renderExamView(subj, main); });
    main.querySelector("#btn-back-materi").addEventListener("click", () => { appState.examResult = null; navigateTo("materi"); });
  }

  /* ===================== VIEW 4: PROGRES BELAJAR (Real localStorage only!) ===================== */
  function renderProgresView(main) {
    const bio = SUBJECTS_DATA[0];
    const readMap = appState.readChapters[bio.id] || {};
    const readCount = bio.chapters.filter((c) => readMap[c.id]).length;
    const pct = Math.round((readCount / bio.chapters.length) * 100);
    const miniDone = bio.chapters.filter((c) => Number.isInteger(appState.miniBest[c.id])).length;
    const scores = appState.bestScores[bio.id] || {};
    const scoreKeys = Object.keys(scores);

    main.innerHTML = `
      <div class="view-enter">
        <div class="section-head">
          <div>
            <h1>Progres Belajar</h1>
            <p>Seluruh catatan kemajuan di bawah ini berasal langsung dari aktivitasmu di perangkat ini.</p>
          </div>
          <button type="button" class="btn btn-ghost" id="reset-progress-btn">Reset Progres Lokal</button>
        </div>

        <div class="progress-tiles">
          <div class="stat-tile"><span class="summary-metric-label">Subbab selesai dibaca</span><span class="summary-metric-val">${readCount}/${bio.chapters.length}</span></div>
          <div class="stat-tile"><span class="summary-metric-label">Kuis Mini HOTS dicoba</span><span class="summary-metric-val">${miniDone}/${bio.chapters.length}</span></div>
          <div class="stat-tile"><span class="summary-metric-label">Rekor ujian tersimpan</span><span class="summary-metric-val">${scoreKeys.length}</span></div>
          <div class="stat-tile"><span class="summary-metric-label">Persentase tuntas</span><span class="summary-metric-val">${pct}%</span></div>
        </div>

        <section class="setup-panel" style="margin-bottom:20px;">
          <h2 style="margin-bottom:14px;">Daftar Subbab Biologi (Urutan PDF)</h2>
          ${bio.chapters.map((c) => {
            const done = Boolean(readMap[c.id]);
            const mb = Number.isInteger(appState.miniBest[c.id]) ? `${appState.miniBest[c.id]}/5` : "Belum dikerjakan";
            return `
              <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap; padding:12px 0; border-top:1px solid var(--border);">
                <div>
                  <strong>${c.number} ${c.title}</strong>
                  <div style="font-size:0.82rem; color:var(--ink-muted);">${c.group} &middot; Kuis Mini: <span class="mono">${mb}</span></div>
                </div>
                <div style="display:flex; gap:8px; align-items:center;">
                  <span class="question-format-tag" style="margin:0; ${done ? "" : "background:var(--bg-soft); color:var(--ink-muted); border-color:var(--border);"}">${done ? "Selesai" : "Belum"}</span>
                  <button type="button" class="btn btn-secondary" data-open-ch="${c.id}">Buka</button>
                </div>
              </div>
            `;
          }).join("")}
        </section>

        <section class="setup-panel">
          <h2 style="margin-bottom:10px;">Skor Terbaik Mode Ujian</h2>
          ${scoreKeys.length === 0
            ? `<p style="color:var(--ink-muted);">Belum ada hasil ujian tersimpan. Mulai satu sesi Mode Ujian di menu Latihan &amp; Ujian untuk melihat rekormu di sini.</p>`
            : scoreKeys.map((k) => `<div class="mastery-row"><div class="mastery-label-row"><span>${k}</span><span class="mono">${scores[k]}%</span></div><div class="progress-track"><div class="progress-fill" style="width:${scores[k]}%;"></div></div></div>`).join("")}
        </section>
      </div>
    `;

    main.querySelectorAll("[data-open-ch]").forEach((btn) => {
      btn.addEventListener("click", () => navigateTo("materi", { subjectId: bio.id, chapterId: btn.getAttribute("data-open-ch") }));
    });
    main.querySelector("#reset-progress-btn").addEventListener("click", () => {
      openConfirmModal({
        title: "Hapus seluruh progres lokal?",
        message: "Tanda selesai subbab, skor kuis mini, dan rekor ujian di browser ini akan dikosongkan. Materi dan soal tetap utuh.",
        confirmLabel: "Ya, Hapus Progres",
        cancelLabel: "Batal",
        onConfirm: () => {
          appState.readChapters = {};
          appState.bestScores = {};
          appState.miniBest = {};
          writeStorage(STORAGE_KEYS.readChapters, {});
          writeStorage(STORAGE_KEYS.bestScores, {});
          writeStorage(STORAGE_KEYS.miniBest, {});
          showStatus("Progres lokal telah direset.");
          renderProgresView(main);
        }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initShell();
    renderMain();
  });
})();
