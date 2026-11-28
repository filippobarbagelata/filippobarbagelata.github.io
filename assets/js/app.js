/* ==========================================================================
   Filippo Barbagelata — Portfolio Interactive Engine (Vanilla JS · Zero Deps)
   Handles: IT/EN live switching, dual project filters, certification filters,
   mobile drawer, dynamic case-study rendering, lightbox zoom, and web-safe CV.
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  // --- Theme Management (Light Default / Optional Dark) ---
  function getInitialTheme() {
    try {
      const saved = localStorage.getItem("fb_portfolio_theme_v2");
      if (saved === "light" || saved === "dark") return saved;
    } catch (_) {}
    return "light";
  }

  let currentTheme = document.documentElement.dataset.theme || getInitialTheme();

  function applyTheme(theme) {
    if (theme !== "light" && theme !== "dark") return;
    currentTheme = theme;
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("fb_portfolio_theme_v2", theme);
    } catch (_) {}
    updateThemeButtons();
  }

  function updateThemeButtons() {
    const ui = DATA.ui[currentLang];
    const isDark = currentTheme === "dark";
    const label = isDark ? ui.cta.themeToLight : ui.cta.themeToDark;
    const sunSvg =
      '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
    const moonSvg =
      '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

    document.querySelectorAll("[data-toggle-theme]").forEach((btn) => {
      btn.innerHTML = isDark ? sunSvg : moonSvg;
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
      btn.setAttribute("aria-pressed", String(isDark));
    });
  }

  // --- Language Management ---
  function getInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang");
    if (urlLang === "it" || urlLang === "en") return urlLang;
    try {
      const saved = localStorage.getItem("fb_portfolio_lang");
      if (saved === "it" || saved === "en") return saved;
    } catch (_) {}
    return "it";
  }

  let currentLang = getInitialLang();
  let activeCategory = "all";
  let activeOrigin = "all";
  let activeCertFilter = "all";

  function t(obj) {
    if (obj == null) return "";
    if (typeof obj === "string") return obj;
    return obj[currentLang] ?? obj.it ?? obj.en ?? "";
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function plainInline(str) {
    return String(str ?? "")
      .replace(/`([^`]+)`/g, "$1")
      .replace(/\*\*(.+?)\*\*/g, "$1")
      .replace(/\*([^*\n]+)\*/g, "$1")
      .replace(/_\{([^}]+)\}/g, "$1")
      .replace(/\^\{([^}]+)\}/g, "$1");
  }

  function formatInline(str) {
    return esc(str)
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*([^*\n]+)\*/g, "<em>$1</em>")
      .replace(/_\{([^}]+)\}/g, "<sub>$1</sub>")
      .replace(/\^\{([^}]+)\}/g, "<sup>$1</sup>");
  }

  // --- Software Logo Mapping for Tags & Descriptions ---
  const TOOL_LOGOS = {
    "SolidWorks": "assets/img/logos/solidworks.png",
    "SolidWorks 2022": "assets/img/logos/solidworks.png",
    "SolidWorks Simulation": "assets/img/logos/solidworks.png",
    "SolidWorks Motion": "assets/img/logos/solidworks.png",
    "SolidWorks Design Study": "assets/img/logos/solidworks.png",
    "ANSYS Workbench": "assets/img/logos/ansys.png",
    "ANSYS Mechanical": "assets/img/logos/ansys.png",
    "ANSYS APDL": "assets/img/logos/ansys.png",
    "APDL": "assets/img/logos/ansys.png",
    "ANSYS CFX": "assets/img/logos/ansys.png",
    "ANSYS CFX / APDL": "assets/img/logos/ansys.png",
    "Fusion 360": "assets/img/logos/fusion360.png",
    "nTopology": "assets/img/logos/ntopology.png",
    "MATLAB": "assets/img/logos/matlab.png",
    "MATLAB & Simulink": "assets/img/logos/matlab.png",
    "Python": "assets/img/logos/python.png",
    "NumPy / Tkinter": "assets/img/logos/python.png",
    "Trimesh / NumPy": "assets/img/logos/python.png",
    "modeFRONTIER": "assets/img/logos/modefrontier.png",
    "CFturbo": "assets/img/logos/cfturbo.png",
    "Simerics MP+": "assets/img/logos/simerics.png",
    "COMSOL Multiphysics": "assets/img/logos/comsol.png",
    "RecurDyn": "assets/img/logos/recurdyn.png",
    "Arduino UNO Q": "assets/img/logos/arduino.png",
    "PrusaSlicer": "assets/img/logos/prusaslicer.png",
    "IELTS Band 8 (C1)": "assets/img/logos/ielts.png"
  };

  const DOC_ICON_SVG =
    '<svg class="inline-ico" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>';
  const ZOOM_ICON_SVG =
    '<svg class="inline-ico" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>';

  function renderChip(tag, cls = "chip") {
    const logo = TOOL_LOGOS[tag];
    if (logo) {
      return `<span class="${cls} has-logo"><img class="chip-logo" src="${esc(logo)}" alt="" loading="lazy" /><span>${esc(tag)}</span></span>`;
    }
    return `<span class="${cls}">${esc(tag)}</span>`;
  }

  function withLang(url) {
    const [base, hash] = url.split("#");
    const sep = base.includes("?") ? "&" : "?";
    return `${base}${sep}lang=${currentLang}${hash ? "#" + hash : ""}`;
  }

  function setLang(lang) {
    if (lang !== "it" && lang !== "en") return;
    currentLang = lang;
    try {
      localStorage.setItem("fb_portfolio_lang", lang);
    } catch (_) {}

    const url = new URL(window.location.href);
    url.searchParams.set("lang", lang);
    window.history.replaceState({}, "", url.toString());

    document.documentElement.lang = lang;
    renderAll();
  }

  function bindLangButtons() {
    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.classList.toggle("on", btn.dataset.setLang === currentLang);
      btn.setAttribute("aria-pressed", String(btn.dataset.setLang === currentLang));
    });
  }

  // --- Shared Chrome (Nav & Footer) ---
  function renderChrome() {
    const ui = DATA.ui[currentLang];
    const page = document.body.dataset.page || "home";

    // Nav links
    document.querySelectorAll("[data-nav-key]").forEach((el) => {
      const key = el.dataset.navKey;
      if (ui.nav[key]) el.textContent = ui.nav[key];
      if (el.dataset.hrefBase) {
        el.setAttribute("href", withLang(el.dataset.hrefBase));
      }
    });

    // Brand link
    document.querySelectorAll("[data-brand-home]").forEach((el) => {
      el.setAttribute("href", withLang("index.html"));
    });

    // Footer
    const footerEl = document.getElementById("footer-text");
    if (footerEl) footerEl.textContent = ui.footer;

    bindLangButtons();
    updateThemeButtons();

    if (page === "home") {
      document.title = ui.pageTitle;
    } else if (page === "cv") {
      document.title = ui.cvPageTitle;
    }
  }

  // --- Homepage Rendering ---
  function renderHome() {
    const ui = DATA.ui[currentLang];
    const p = DATA.profile;

    // Hero
    const setTxt = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setTxt("hero-name", `${p.firstName} ${p.lastName}`);
    setTxt("hero-role", t(p.role));
    setTxt("hero-badge", t(p.degreeBadge));
    setTxt("hero-pitch", t(p.pitch));
    setTxt("cta-projects", ui.cta.viewProjects);
    setTxt("cta-cv", ui.cta.downloadCv);
    setTxt("cta-linkedin", ui.cta.linkedin);

    const cvBtn = document.getElementById("cta-cv");
    if (cvBtn) cvBtn.setAttribute("href", t(p.cvPdf));

    const liBtn = document.getElementById("cta-linkedin");
    if (liBtn) liBtn.setAttribute("href", p.linkedin);

    const heroTags = document.getElementById("hero-tags");
    if (heroTags) {
      heroTags.innerHTML = p.heroTags
        .map((tag) => renderChip(tag, "hero-tag"))
        .join("");
    }

    // Section headers
    setTxt("featured-eyebrow", ui.sections.featuredEyebrow);
    setTxt("exp-eyebrow", ui.sections.expEyebrow);
    setTxt("exp-title", ui.sections.expTitle);
    setTxt("exp-sub", ui.sections.expSub);
    setTxt("proj-eyebrow", ui.sections.projEyebrow);
    setTxt("proj-title", ui.sections.projTitle);
    setTxt("proj-sub", ui.sections.projSub);
    setTxt("cert-eyebrow", ui.sections.certEyebrow);
    setTxt("cert-title", ui.sections.certTitle);
    setTxt("cert-sub", ui.sections.certSub);
    setTxt("bg-eyebrow", ui.sections.bgEyebrow);
    setTxt("bg-title", ui.sections.bgTitle);
    setTxt("bg-sub", ui.sections.bgSub);
    setTxt("timeline-title", ui.sections.timelineTitle);
    setTxt("skills-title", ui.sections.skillsTitle);
    setTxt("soft-title", ui.sections.softTitle);

    // Featured Project Card
    const feat = DATA.projects.find((pr) => pr.featured) || DATA.projects[0];
    const featEl = document.getElementById("featured-slot");
    if (featEl && feat) {
      const topKpis = feat.kpis.slice(0, 3);
      featEl.innerHTML = `
        <a class="featured-card" href="${esc(withLang("project.html?id=" + feat.id))}">
          <div class="featured-media">
            <img src="${esc(feat.thumb)}" alt="${esc(t(feat.title))}" loading="eager" />
          </div>
          <div class="featured-body">
            <h3>${esc(t(feat.title))}</h3>
            <p>${esc(t(feat.short))}</p>
            <div class="featured-kpis">
              ${topKpis
                .map(
                  (k) => `
                <div class="kpi-mini">
                  <span class="val">${esc(t(k.val))}</span>
                  <span class="lbl">${esc(t(k.lbl))}</span>
                </div>`
                )
                .join("")}
            </div>
            <div class="chips">
              ${feat.tags.map((tg) => renderChip(tg)).join("")}
            </div>
            <span class="featured-link">${esc(ui.cta.readCaseStudy)}</span>
          </div>
        </a>
      `;
    }

    // Experiences
    const expGrid = document.getElementById("exp-grid");
    if (expGrid) {
      expGrid.innerHTML = DATA.experiences
        .map((ex) => {
          const iconInner = ex.logoImg
            ? `<img src="${esc(ex.logoImg)}" alt="${esc(t(ex.org))}" loading="lazy" />`
            : esc(ex.icon);
          return `
        <article class="exp-card">
          <div class="exp-top">
            <div class="exp-icon ${ex.logoImg ? "has-img" : ""}">${iconInner}</div>
            <div class="exp-meta">
              <div class="exp-period">${esc(t(ex.period))}</div>
              <h3>${esc(t(ex.role))}</h3>
              <div class="exp-org">${esc(t(ex.org))}</div>
            </div>
          </div>
          <p>${esc(t(ex.desc))}</p>
          <div class="chips">
            ${ex.tools.map((tl) => renderChip(tl)).join("")}
          </div>
        </article>`;
        })
        .join("");
    }

    // Project Filters
    renderProjectFilters();
    renderProjectsGrid();

    // Certifications
    renderCertFilters();
    renderCertificationsGrid();

    // Timeline
    const tl = document.getElementById("timeline-list");
    if (tl) {
      tl.innerHTML = DATA.timeline
        .map(
          (item) => `
        <div class="tl-item">
          <div class="tl-date">${esc(t(item.date))}</div>
          <h4>${esc(t(item.title))}</h4>
          <div class="tl-sub">${esc(t(item.sub))}</div>
          <p>${esc(t(item.desc))}</p>
        </div>`
        )
        .join("");
    }

    // Skills
    const sk = document.getElementById("skills-list");
    if (sk) {
      sk.innerHTML = DATA.skills
        .map(
          (s) => `
        <div class="skill-row">
          <div class="skill-top">
            <span class="skill-name-wrap">
              ${s.logo ? `<span class="skill-logo-box"><img src="${esc(s.logo)}" alt="" loading="lazy" /></span>` : ""}
              <span class="skill-name">${esc(s.name)}</span>
            </span>
            <span class="skill-level">${esc(t(s.label))}</span>
          </div>
          <div class="skill-track" role="progressbar" aria-valuenow="${s.pct}" aria-valuemin="0" aria-valuemax="100">
            <div class="skill-fill" style="width:${s.pct}%"></div>
          </div>
        </div>`
        )
        .join("");
    }

    const soft = document.getElementById("soft-pills");
    if (soft) {
      soft.innerHTML = (DATA.softSkills[currentLang] || [])
        .map((s) => `<span class="soft-pill">${esc(s)}</span>`)
        .join("");
    }

    // Contact CTA Band (Opzione A)
    setTxt("contact-title", ui.sections.contactTitle);
    setTxt("contact-lead", ui.sections.contactLead);
    setTxt("contact-avail-text", ui.sections.contactAvailability);
    const availBox = document.querySelector(".contact-availability");
    if (availBox) {
      availBox.style.display = ui.sections.contactAvailability ? "" : "none";
    }
    setTxt("contact-privacy", ui.sections.contactPrivacyNote);
    setTxt("contact-email-btn", ui.cta.emailMe);
    setTxt("contact-li-btn", ui.cta.linkedin);
    setTxt("contact-cv-btn", ui.cta.downloadCv);

    const emailBtn = document.getElementById("contact-email-btn");
    if (emailBtn) emailBtn.setAttribute("href", `mailto:${p.email}`);
    const liBtn2 = document.getElementById("contact-li-btn");
    if (liBtn2) liBtn2.setAttribute("href", p.linkedin);
    const cvBtn2 = document.getElementById("contact-cv-btn");
    if (cvBtn2) cvBtn2.setAttribute("href", t(p.cvPdf));

    const emailLink = document.getElementById("contact-email-inline");
    if (emailLink) {
      emailLink.textContent = p.email;
      emailLink.setAttribute("href", `mailto:${p.email}`);
    }
  }

  function renderProjectFilters() {
    const ui = DATA.ui[currentLang].filters;
    const catWrap = document.getElementById("cat-filters");
    const orgWrap = document.getElementById("origin-filters");

    if (catWrap) {
      const cats = ["all", "fem-opt", "thermo-cfd", "cad-mbd", "maker-am"];
      catWrap.innerHTML = cats
        .map(
          (c) => `
        <button type="button" class="filter-btn ${activeCategory === c ? "on" : ""}" data-cat="${c}">
          ${esc(ui[c])}
        </button>`
        )
        .join("");
    }

    if (orgWrap) {
      const orgs = [
        { k: "all", label: ui.originAll },
        { k: "academic", label: ui.originAcademic },
        { k: "hobby", label: ui.originHobby }
      ];
      orgWrap.innerHTML = orgs
        .map(
          (o) => `
        <button type="button" class="origin-btn ${activeOrigin === o.k ? "on" : ""}" data-origin="${o.k}">
          ${esc(o.label)}
        </button>`
        )
        .join("");
    }
  }

  function renderProjectsGrid() {
    const ui = DATA.ui[currentLang];
    const grid = document.getElementById("project-grid");
    const countEl = document.getElementById("project-count");
    if (!grid) return;

    const filtered = DATA.projects.filter((pr) => {
      const catOk = activeCategory === "all" || pr.category === activeCategory;
      const orgOk = activeOrigin === "all" || pr.origin === activeOrigin;
      return catOk && orgOk;
    });

    if (countEl) {
      countEl.textContent = ui.filters.showingCount(filtered.length, DATA.projects.length);
    }

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="empty-state">${esc(ui.filters.noMatch)}</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((pr) => {
        const badgeText = pr.origin === "hobby" ? ui.filters.badgeHobby : ui.filters.badgeAcademic;
        const badgeClass = pr.origin === "hobby" ? "hobby" : "academic";
        const thesisChip = pr.thesisBadge
          ? `<span class="chip-origin thesis">${esc(t(pr.thesisBadge))}</span>`
          : "";
        const hasReports = pr.reports && pr.reports.length > 0;
        const pdfPill = hasReports ? `<span class="pdf-pill">PDF</span>` : "";
        const thumbInner = pr.thumb
          ? `<img src="${esc(pr.thumb)}" alt="${esc(t(pr.title))}" loading="lazy" />`
          : `<div class="thumb-typo">
               <span class="thumb-typo-kicker">${esc(pr.thumbKicker || "SYSTEM")}</span>
               <span class="thumb-typo-title">${esc(t(pr.thumbTitle || pr.domainLabel))}</span>
             </div>`;
        const thumbCls = pr.thumb ? (pr.thumbContain ? "contain" : "") : "no-img";
        return `
        <a class="project-card" href="${esc(withLang("project.html?id=" + pr.id))}">
          <div class="card-thumb ${thumbCls}">
            ${thumbInner}
            <div class="card-badge-wrap">
              ${thesisChip}
              <span class="chip-origin ${badgeClass}">${esc(badgeText)}</span>
            </div>
          </div>
          <div class="card-body">
            <div class="card-meta">${esc(pr.year)} · ${esc(t(pr.domainLabel))}${pdfPill}</div>
            <h4>${esc(t(pr.title))}</h4>
            <p>${esc(t(pr.short))}</p>
            <div class="card-foot">
              <div class="chips">
                ${pr.tags.slice(0, 3).map((tg) => renderChip(tg)).join("")}
              </div>
              <span class="card-arrow">→</span>
            </div>
          </div>
        </a>`;
      })
      .join("");
  }

  function renderCertFilters() {
    const ui = DATA.ui[currentLang].filters;
    const wrap = document.getElementById("cert-filters");
    if (!wrap) return;
    const items = [
      { k: "all", label: ui.certAll },
      { k: "cad", label: ui.certCad },
      { k: "sim", label: ui.certSim },
      { k: "lang", label: ui.certLang }
    ];
    wrap.innerHTML = items
      .map(
        (it) => `
      <button type="button" class="filter-btn ${activeCertFilter === it.k ? "on" : ""}" data-cert-filter="${it.k}">
        ${esc(it.label)}
      </button>`
      )
      .join("");
  }

  function renderCertificationsGrid() {
    const ui = DATA.ui[currentLang];
    const grid = document.getElementById("cert-grid");
    if (!grid) return;

    const list = DATA.certifications.filter(
      (c) => activeCertFilter === "all" || c.category === activeCertFilter
    );

    grid.innerHTML = list
      .map((c) => {
        const logoInner = c.logoImg
          ? `<img src="${esc(c.logoImg)}" alt="${esc(c.issuer)}" loading="lazy" />`
          : esc(c.logoText);
        return `
      <article class="cert-card">
        <div class="cert-head">
          <div class="cert-logo ${esc(c.logoClass)} ${c.logoImg ? "has-img" : ""}">${logoInner}</div>
          <div>
            <div class="cert-issuer">${esc(c.issuer)}</div>
            <div class="cert-date">${esc(t(c.date))}</div>
          </div>
        </div>
        <h4>${esc(t(c.title))}</h4>
        <p class="cert-desc">${esc(t(c.desc))}</p>
        <div class="cert-actions">
          <span class="cert-tag">${esc(t(c.badge))}</span>
          ${
            c.pdf
              ? `<a class="cert-link" href="${esc(c.pdf)}" target="_blank" rel="noopener">${DOC_ICON_SVG} ${esc(ui.cta.openPdf)}</a>`
              : `<span class="cert-verified">Verified</span>`
          }
        </div>
      </article>`;
      })
      .join("");
  }

  // --- Case Study Page Rendering (project.html) ---
  function renderProjectPage() {
    const ui = DATA.ui[currentLang];
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id") || "tesi-tokamak";
    const pr = DATA.projects.find((item) => item.id === id);

    const heroEl = document.getElementById("case-hero-content");
    const kpiEl = document.getElementById("kpi-strip");
    const artEl = document.getElementById("case-article");
    const asideEl = document.getElementById("case-aside");

    if (!pr) {
      document.title = ui.projectPageTitle;
      if (heroEl) {
        heroEl.innerHTML = `
          <a class="back-link" href="${esc(withLang("index.html#progetti"))}">${esc(ui.cta.allProjects)}</a>
          <h1>${esc(ui.caseLabels.notFoundTitle)}</h1>
          <p class="case-lead">${esc(ui.caseLabels.notFoundText)}</p>
        `;
      }
      if (kpiEl) kpiEl.innerHTML = "";
      if (artEl) artEl.innerHTML = "";
      if (asideEl) asideEl.innerHTML = "";
      return;
    }

    document.title = `${t(pr.title)} — ${DATA.profile.firstName} ${DATA.profile.lastName}`;
    const originText = pr.origin === "hobby" ? ui.filters.badgeHobby : ui.filters.badgeAcademic;

    const reports = pr.reports || [];

    if (heroEl) {
      const reportBtns = reports.length
        ? `<div class="case-report-actions">
            ${reports
              .map(
                (r, idx) =>
                  `<a class="btn ${idx === 0 ? "btn-primary" : "btn-outline"}" href="${esc(r.file)}" target="_blank" rel="noopener">${DOC_ICON_SVG} ${esc(t(r.label))}</a>`
              )
              .join("")}
          </div>`
        : "";
      const toolsRow = pr.tags && pr.tags.length
        ? `<div class="case-tools-row">${pr.tags.map((tg) => renderChip(tg)).join("")}</div>`
        : "";
      heroEl.innerHTML = `
        <a class="back-link" href="${esc(withLang("index.html#progetti"))}">${esc(ui.cta.allProjects)}</a>
        <div class="case-eyebrow">${esc(pr.year)} · ${esc(originText)} · ${esc(t(pr.domainLabel))}</div>
        <h1>${esc(t(pr.title))}</h1>
        <p class="case-lead">${esc(t(pr.short))}</p>
        ${toolsRow}
        ${reportBtns}
      `;
    }

    if (kpiEl) {
      kpiEl.innerHTML = pr.kpis
        .map(
          (k) => `
        <div class="kpi-card">
          <span class="val">${esc(t(k.val))}</span>
          <span class="lbl">${esc(t(k.lbl))}</span>
        </div>`
        )
        .join("");
    }

    if (artEl) {
      const renderFig = (f) => `
        <figure class="case-figure ${f.cover ? "cover-fit" : ""}">
          <button type="button" class="case-figure-btn" data-zoom-src="${esc(f.src)}" data-zoom-cap="${esc(t(f.caption))}" aria-label="${esc(ui.cta.zoomHint)}">
            <img src="${esc(f.src)}" alt="${esc(plainInline(t(f.caption)))}" loading="lazy" />
            <span class="case-figure-hint">${ZOOM_ICON_SVG} ${esc(ui.cta.zoomHint)}</span>
          </button>
          <figcaption>${formatInline(t(f.caption))}</figcaption>
        </figure>`;

      const sectionsHtml = pr.sections
        .map((sec) => {
          const paras = sec.paragraphs
            ? (sec.paragraphs[currentLang] || []).map((p) => `<p>${formatInline(p)}</p>`).join("")
            : "";
          const bullets = sec.bullets
            ? `<ul>${(sec.bullets[currentLang] || []).map((b) => `<li>${formatInline(b)}</li>`).join("")}</ul>`
            : "";
          const figList = sec.figures || [];
          let figsHtml = "";
          if (figList.length > 0) {
            if (sec.figLayout === "grid" || (figList.length >= 2 && sec.figLayout !== "stack")) {
              figsHtml = `<div class="case-fig-grid">${figList.map(renderFig).join("")}</div>`;
            } else {
              figsHtml = figList.map(renderFig).join("");
            }
          }

          return `
            <section class="case-section" id="sec-${esc(sec.id)}">
              <h2>${esc(t(sec.title))}</h2>
              ${paras}
              ${bullets}
              ${figsHtml}
            </section>
          `;
        })
        .join("");

      artEl.innerHTML = `
        ${sectionsHtml}
        <div class="case-bottom-nav">
          <a class="btn btn-outline" href="${esc(withLang("index.html#progetti"))}">${esc(ui.cta.allProjects)}</a>
          <a class="btn btn-primary" href="${esc(withLang("index.html#contatti"))}">${esc(ui.cta.contactMe)}</a>
        </div>
      `;
    }

    if (asideEl) {
      const cl = ui.caseLabels;
      const asideReportsCard = reports.length
        ? `<div class="aside-card">
            <h3>${esc(cl.reportsTitle || (currentLang === "en" ? "Technical Report" : "Relazione PDF"))}</h3>
            <div class="aside-report-list">
              ${reports
                .map(
                  (r) =>
                    `<a class="aside-report-link" href="${esc(r.file)}" target="_blank" rel="noopener"><span>${DOC_ICON_SVG} ${esc(t(r.label))}</span><span>↗</span></a>`
                )
                .join("")}
            </div>
          </div>`
        : "";
      asideEl.innerHTML = `
        ${asideReportsCard}
        <div class="aside-card">
          <h3>${esc(cl.metaTitle)}</h3>
          <dl class="meta-dl">
            <div><dt>${esc(cl.context)}</dt><dd>${esc(t(pr.meta.context))}</dd></div>
            <div><dt>${esc(cl.period)}</dt><dd>${esc(t(pr.meta.period))}</dd></div>
            <div><dt>${esc(cl.partner)}</dt><dd>${esc(t(pr.meta.partner))}</dd></div>
            <div><dt>${esc(cl.role)}</dt><dd>${esc(t(pr.meta.role))}</dd></div>
            <div>
              <dt>${esc(cl.tools)}</dt>
              <dd style="margin-top:6px;">
                <div class="chips">${pr.tags.map((tg) => renderChip(tg)).join("")}</div>
              </dd>
            </div>
          </dl>
        </div>
        <div class="aside-card">
          <h3>${esc(cl.tocTitle)}</h3>
          <ul class="toc-list">
            ${pr.sections
              .map(
                (sec, idx) => `
              <li><a href="#sec-${esc(sec.id)}" class="${idx === 0 ? "active" : ""}">${esc(t(sec.title))}</a></li>`
              )
              .join("")}
          </ul>
        </div>
      `;
    }
  }

  // --- Web-Safe Printable CV Page (cv.html) ---
  function renderCvPage() {
    const ui = DATA.ui[currentLang];
    const p = DATA.profile;

    const noteEl = document.getElementById("cv-privacy-note");
    if (noteEl) noteEl.textContent = ui.cv.note;
    const printBtn = document.getElementById("cv-print-btn");
    if (printBtn) printBtn.textContent = ui.cta.printCv;
    const backBtn = document.getElementById("cv-back-btn");
    if (backBtn) {
      backBtn.textContent = ui.cta.backPortfolio;
      backBtn.setAttribute("href", withLang("index.html"));
    }

    const sheet = document.getElementById("cv-sheet");
    if (!sheet) return;

    const eduItems = DATA.timeline.filter((x) =>
      x.title.it.includes("Laurea")
    );

    sheet.innerHTML = `
      <div class="cv-header">
        <img class="cv-avatar" src="${esc(p.photo)}" alt="${esc(p.firstName)} ${esc(p.lastName)}" />
        <div>
          <h1>${esc(p.firstName)} ${esc(p.lastName)}</h1>
          <p class="role">${esc(t(p.role))}</p>
          <div class="cv-contact-row">
            <span>📍 ${esc(t(p.location))}</span>
            <span>✉ ${esc(p.email)}</span>
            <span>in linkedin.com/in/filippo-barbagelata</span>
          </div>
        </div>
      </div>

      <div class="cv-body">
        <div class="cv-block">
          <h2>${esc(ui.cv.about)}</h2>
          <p style="margin:0;color:var(--ink-soft);font-size:0.94rem;">${esc(t(p.pitch))}</p>
          <p style="margin:8px 0 0;color:var(--accent-strong);font-size:0.86rem;font-weight:600;">${esc(ui.cv.legalNote)}</p>
        </div>

        <div class="cv-block">
          <h2>${esc(ui.cv.education)}</h2>
          ${eduItems
            .map(
              (ed) => `
            <div class="cv-entry">
              <div class="cv-entry-head">
                <span>${esc(t(ed.title))}</span>
                <span style="color:var(--accent);font-size:0.86rem;">${esc(t(ed.date))}</span>
              </div>
              <div class="cv-entry-sub">${esc(t(ed.sub))}</div>
              <p>${esc(t(ed.desc))}</p>
            </div>`
            )
            .join("")}
        </div>

        <div class="cv-block">
          <h2>${esc(ui.cv.experience)}</h2>
          ${DATA.experiences
            .map(
              (ex) => `
            <div class="cv-entry">
              <div class="cv-entry-head">
                <span>${esc(t(ex.role))}</span>
                <span style="color:var(--accent);font-size:0.86rem;">${esc(t(ex.period))}</span>
              </div>
              <div class="cv-entry-sub">${esc(t(ex.org))}</div>
              <p>${esc(t(ex.desc))}</p>
            </div>`
            )
            .join("")}
        </div>

        <div class="cv-block">
          <h2>${esc(ui.cv.projects)}</h2>
          <ul class="cv-projects-list">
            ${DATA.projects
              .map(
                (pr) => `
              <li><strong>${esc(pr.year)} — ${esc(t(pr.title))}:</strong> ${esc(t(pr.short))}</li>`
              )
              .join("")}
          </ul>
        </div>

        <div class="cv-block">
          <h2>${esc(ui.cv.certifications)}</h2>
          <ul class="cv-projects-list">
            ${DATA.certifications
              .map(
                (c) => `<li><strong>${esc(t(c.title))}</strong> — ${esc(c.issuer)} (${esc(t(c.date))})</li>`
              )
              .join("")}
          </ul>
        </div>

        <div class="cv-block">
          <h2>${esc(ui.cv.skills)}</h2>
          <div class="chips" style="margin-bottom:10px;">
            ${DATA.skills
              .map((s) =>
                s.logo
                  ? `<span class="chip has-logo"><img class="chip-logo" src="${esc(s.logo)}" alt="" /><span>${esc(s.name)}</span></span>`
                  : `<span class="chip">${esc(s.name)}</span>`
              )
              .join("")}
          </div>
          <div class="chips">
            ${(DATA.softSkills[currentLang] || []).map((s) => `<span class="soft-pill">${esc(s)}</span>`).join("")}
          </div>
        </div>
      </div>
    `;
  }

  // --- Lightbox ---
  function openLightbox(src, cap) {
    const lb = document.getElementById("lightbox");
    const img = document.getElementById("lightbox-img");
    const caption = document.getElementById("lightbox-caption");
    if (!lb || !img) return;
    img.src = src;
    img.alt = plainInline(cap || "");
    if (caption) caption.innerHTML = formatInline(cap || "");
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    const lb = document.getElementById("lightbox");
    if (!lb) return;
    lb.classList.remove("open");
    document.body.style.overflow = "";
  }

  // --- Global Event Delegation ---
  function bindEvents() {
    document.addEventListener("click", (e) => {
      // Theme toggle (Light / Dark)
      const themeBtn = e.target.closest("[data-toggle-theme]");
      if (themeBtn) {
        applyTheme(currentTheme === "dark" ? "light" : "dark");
        return;
      }

      // Language switch
      const langBtn = e.target.closest("[data-set-lang]");
      if (langBtn) {
        setLang(langBtn.dataset.setLang);
        return;
      }

      // Project category filter
      const catBtn = e.target.closest("[data-cat]");
      if (catBtn) {
        activeCategory = catBtn.dataset.cat;
        renderProjectFilters();
        renderProjectsGrid();
        return;
      }

      // Project origin filter
      const orgBtn = e.target.closest("[data-origin]");
      if (orgBtn) {
        activeOrigin = orgBtn.dataset.origin;
        renderProjectFilters();
        renderProjectsGrid();
        return;
      }

      // Certification filter
      const certBtn = e.target.closest("[data-cert-filter]");
      if (certBtn) {
        activeCertFilter = certBtn.dataset.certFilter;
        renderCertFilters();
        renderCertificationsGrid();
        return;
      }

      // Mobile menu toggle
      const menuBtn = e.target.closest("#menu-toggle");
      if (menuBtn) {
        const drawer = document.getElementById("mobile-drawer");
        if (drawer) {
          const isOpen = drawer.classList.toggle("open");
          menuBtn.setAttribute("aria-expanded", String(isOpen));
        }
        return;
      }

      // Close mobile drawer when clicking a link inside it
      if (e.target.closest("#mobile-drawer a")) {
        const drawer = document.getElementById("mobile-drawer");
        const btn = document.getElementById("menu-toggle");
        if (drawer) drawer.classList.remove("open");
        if (btn) btn.setAttribute("aria-expanded", "false");
        return;
      }

      // Lightbox open
      const zoomBtn = e.target.closest("[data-zoom-src]");
      if (zoomBtn) {
        openLightbox(zoomBtn.dataset.zoomSrc, zoomBtn.dataset.zoomCap);
        return;
      }

      // Lightbox close
      if (e.target.closest("#lightbox-close") || e.target.id === "lightbox") {
        closeLightbox();
        return;
      }

      // CV print
      if (e.target.closest("#cv-print-btn")) {
        window.print();
        return;
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });

    // Scroll spy for Case Study TOC
    window.addEventListener(
      "scroll",
      () => {
        const tocLinks = document.querySelectorAll(".toc-list a");
        if (!tocLinks.length) return;
        let currentId = "";
        document.querySelectorAll(".case-section").forEach((sec) => {
          const top = sec.getBoundingClientRect().top;
          if (top <= 140) currentId = sec.id;
        });
        tocLinks.forEach((a) => {
          a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`);
        });
      },
      { passive: true }
    );
  }

  function renderAll() {
    document.documentElement.lang = currentLang;
    renderChrome();
    const page = document.body.dataset.page || "home";
    if (page === "home") renderHome();
    else if (page === "project") renderProjectPage();
    else if (page === "cv") renderCvPage();
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyTheme(currentTheme);
    bindEvents();
    renderAll();
  });
})();
