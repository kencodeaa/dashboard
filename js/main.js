/**
 * LongLe Dev V3 — Shared Shell, Icons, Navigation & Page Renderers
 * Reads product data exclusively from window.products (js/products.js).
 */
(function () {
  "use strict";

  const ICONS = {
    overview:
      '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    projects:
      '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L3 7l9 5 9-5-9-5z"/><path d="M3 12l9 5 9-5"/><path d="M3 17l9 5 9-5"/></svg>',
    about:
      '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c1.8-3.6 5-5 8-5s6.2 1.4 8 5"/></svg>',
    contact:
      '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"/><path d="m22 8-10 6L2 8"/></svg>',
    swords:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 17.5 3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/><path d="M19 21l2-2"/><path d="M14.5 6.5 18 3h3v3l-3.5 3.5"/><path d="M5 14l4 4"/><path d="M7 17l-3 3"/><path d="M3 19l2 2"/></svg>',
    chess:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 16h8l1 5H7l1-5z"/><path d="M9 16c0-3 1-5 3-7 2 2 3 4 3 7"/><circle cx="12" cy="6" r="2.5"/><path d="M5 21h14"/></svg>',
    message:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
    grid:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="3" width="6" height="6" rx="1"/><rect x="9" y="9" width="6" height="6" rx="1"/><rect x="3" y="15" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/></svg>',
    external:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
    clock:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 15"/></svg>',
    search:
      '<svg class="topbar-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    menu:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>',
    close:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    code:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    cpu:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>',
    gamepad:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="4"/><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><circle cx="15.5" cy="11" r="1"/><circle cx="17.5" cy="13" r="1"/></svg>',
    sparkles:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 4.8L18.5 9.5l-4.7 1.7L12 16l-1.8-4.8-4.7-1.7 4.7-1.7L12 3z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z"/></svg>',
    portrait:
      '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="12" cy="10" r="3"/><path d="M6.5 19c1.2-2.6 3.2-3.8 5.5-3.8s4.3 1.2 5.5 3.8"/></svg>',
    facebook:
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>',
    tiktok:
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>',
    telegram:
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>',
    email:
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><polyline points="3 7 12 13 21 7"/></svg>'
  };

  /* ========================================================================
     Single Source of Truth Data Selectors (reading from window.products)
     ======================================================================== */
  function getValidProducts() {
    if (!Array.isArray(window.products)) return [];
    const seen = new Set();
    return window.products.filter((p) => {
      if (!p || typeof p !== "object") return false;
      const id = String(p.id || "").trim();
      const name = String(p.name || "").trim();
      if (!id || !name || seen.has(id)) return false;
      seen.add(id);
      return true;
    });
  }

  function isValidProductUrl(url) {
    if (typeof url !== "string") return false;
    const trimmed = url.trim();
    if (!trimmed) return false;
    try {
      const parsed = new URL(trimmed);
      return parsed.protocol === "http:" || parsed.protocol === "https:";
    } catch (_) {
      return false;
    }
  }

  function isProductAvailable(product) {
    return isValidProductUrl(product && product.url);
  }

  function isProductInDevelopment(product) {
    if (!product) return false;
    return product.status === "development" || !isValidProductUrl(product.url);
  }

  function getStatusMeta(product) {
    const hasValidUrl = isValidProductUrl(product.url);
    if (hasValidUrl && product.status === "available") {
      return {
        key: "available",
        labelEn: "Available",
        labelVi: "Đang hoạt động",
        pillClass: "status-pill--available"
      };
    }
    return {
      key: "development",
      labelEn: "In Development",
      labelVi: "Đang phát triển",
      pillClass: "status-pill--development"
    };
  }

  function calculateProductStats() {
    const list = getValidProducts();
    const total = list.length;
    const available = list.filter(isProductAvailable).length;
    const inDevelopment = list.filter((p) => p.status === "development").length;
    return { total, available, inDevelopment };
  }

  function getFeaturedProducts() {
    return getValidProducts().filter((p) => p.featured === true);
  }

  function getSidebarProducts() {
    return getValidProducts().filter((p) => p.showInSidebar === true);
  }

  function getProductCategories() {
    const cats = new Set();
    getValidProducts().forEach((p) => {
      const c = String(p.category || "").trim();
      if (c) cats.add(c);
    });
    return ["All", ...Array.from(cats)];
  }

  function filterProducts(statusFilter, categoryFilter, query) {
    const q = String(query || "").trim().toLowerCase();
    return getValidProducts().filter((p) => {
      const statusMeta = getStatusMeta(p);
      const matchStatus = statusFilter === "all" || statusMeta.key === statusFilter;
      const matchCategory = categoryFilter === "All" || p.category === categoryFilter;
      const techList = Array.isArray(p.technologies) ? p.technologies : [];
      const haystack = [p.name, p.description, p.descriptionVi, p.category, ...techList]
        .join(" ")
        .toLowerCase();
      const matchQuery = !q || haystack.includes(q);
      return matchStatus && matchCategory && matchQuery;
    });
  }

  // Expose pure data helpers for automated testing & inspection
  window.LongLeData = {
    getValidProducts,
    isValidProductUrl,
    calculateProductStats,
    getFeaturedProducts,
    getSidebarProducts,
    getProductCategories,
    filterProducts
  };

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  let toastTimer = null;
  function showToast(message) {
    let toast = document.getElementById("ld-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "ld-toast";
      toast.className = "toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2800);
  }

  function renderSidebar(activePage) {
    const mount = document.getElementById("sidebar-mount");
    if (!mount) return;
    const config = window.LONGLE_CONFIG;
    const stats = calculateProductStats();
    const sidebarProjects = getSidebarProducts();

    const projectItemsHtml = sidebarProjects
      .map((p) => {
        if (isValidProductUrl(p.url)) {
          return `
            <li>
              <a class="nav-item" href="${escapeHtml(p.url.trim())}" target="_blank" rel="noopener noreferrer">
                <span class="nav-item-main">
                  <span class="nav-icon">${ICONS[p.icon] || ICONS.projects}</span>
                  <span class="nav-item-label">${escapeHtml(p.name)}</span>
                </span>
                <span class="nav-badge nav-badge--live">Live ↗</span>
              </a>
            </li>`;
        }
        return `
          <li>
            <button type="button" class="nav-item" data-coming-soon="${escapeHtml(p.name)}">
              <span class="nav-item-main">
                <span class="nav-icon">${ICONS[p.icon] || ICONS.projects}</span>
                <span class="nav-item-label">${escapeHtml(p.name)}</span>
              </span>
              <span class="nav-badge">Coming Soon</span>
            </button>
          </li>`;
      })
      .join("");

    mount.innerHTML = `
      <div class="sidebar-backdrop" id="sidebar-backdrop"></div>
      <aside class="sidebar" id="sidebar" aria-label="Primary navigation">
        <div class="sidebar-brand">
          <a href="index.html" class="brand-link" data-page-link>
            <span class="brand-mark" aria-hidden="true">${escapeHtml(config.brand.initials)}</span>
            <div class="brand-meta">
              <div class="brand-name">${escapeHtml(config.brand.name)}</div>
              <div class="brand-tagline">${escapeHtml(config.brand.tagline)}</div>
            </div>
          </a>
          <button type="button" class="sidebar-close" id="sidebar-close" aria-label="Close navigation">
            ${ICONS.close}
          </button>
        </div>

        <nav class="sidebar-nav">
          <div>
            <div class="nav-group-label">WORKSPACE</div>
            <ul class="nav-list">
              <li>
                <a class="nav-item ${activePage === "overview" ? "is-active" : ""}" href="index.html" data-page-link aria-current="${activePage === "overview" ? "page" : "false"}">
                  <span class="nav-item-main">
                    ${ICONS.overview}
                    <span class="nav-item-label">Overview</span>
                  </span>
                </a>
              </li>
              <li>
                <a class="nav-item ${activePage === "products" ? "is-active" : ""}" href="products.html" data-page-link aria-current="${activePage === "products" ? "page" : "false"}">
                  <span class="nav-item-main">
                    ${ICONS.projects}
                    <span class="nav-item-label">My Projects</span>
                  </span>
                  <span class="nav-badge">${stats.total}</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div class="nav-group-label">PERSONAL</div>
            <ul class="nav-list">
              <li>
                <a class="nav-item ${activePage === "about" ? "is-active" : ""}" href="about.html" data-page-link aria-current="${activePage === "about" ? "page" : "false"}">
                  <span class="nav-item-main">
                    ${ICONS.about}
                    <span class="nav-item-label">About Me</span>
                  </span>
                </a>
              </li>
              <li>
                <a class="nav-item ${activePage === "contact" ? "is-active" : ""}" href="contact.html" data-page-link aria-current="${activePage === "contact" ? "page" : "false"}">
                  <span class="nav-item-main">
                    ${ICONS.contact}
                    <span class="nav-item-label">Contact</span>
                  </span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div class="nav-group-label">PROJECTS</div>
            <ul class="nav-list">
              ${projectItemsHtml}
            </ul>
          </div>
        </nav>

        <div class="sidebar-footer">
          <div class="sidebar-status">
            <span class="status-dot" aria-hidden="true"></span>
            <span>${stats.available} Live · ${stats.inDevelopment} In Development</span>
          </div>
        </div>
      </aside>
    `;
  }

  function renderTopbar(pageTitle, activePage) {
    const mount = document.getElementById("topbar-mount");
    if (!mount) return;
    const config = window.LONGLE_CONFIG;

    mount.innerHTML = `
      <header class="topbar">
        <div class="topbar-left">
          <button type="button" class="menu-toggle" id="menu-toggle" aria-label="Open navigation" aria-expanded="false" aria-controls="sidebar">
            ${ICONS.menu}
          </button>
          <div class="breadcrumb" aria-label="Breadcrumb">
            <span class="breadcrumb-root">${escapeHtml(config.brand.name)}</span>
            <span class="breadcrumb-sep" aria-hidden="true">/</span>
            <span class="breadcrumb-current">${escapeHtml(pageTitle)}</span>
          </div>
        </div>

        <div class="topbar-right">
          <form class="topbar-search" id="topbar-search-form" role="search">
            ${ICONS.search}
            <input
              type="search"
              class="topbar-search-input"
              id="topbar-search-input"
              placeholder="Search projects..."
              aria-label="Search projects"
            />
          </form>
          <a href="about.html" class="avatar-chip" data-page-link aria-label="About Long Le">
            <span class="avatar-circle" aria-hidden="true">${escapeHtml(config.brand.initials)}</span>
            <span class="avatar-name">${escapeHtml(config.profile.fullName)}</span>
          </a>
        </div>
      </header>
    `;

    const form = document.getElementById("topbar-search-form");
    const input = document.getElementById("topbar-search-input");
    if (form && input) {
      if (activePage === "products") {
        const params = new URLSearchParams(window.location.search);
        const q = params.get("q") || "";
        if (q) input.value = q;
        input.addEventListener("input", () => {
          const pageSearch = document.getElementById("project-search-input");
          if (pageSearch) {
            pageSearch.value = input.value;
            pageSearch.dispatchEvent(new Event("input"));
          }
        });
      }
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const query = input.value.trim();
        if (activePage === "products") {
          const pageSearch = document.getElementById("project-search-input");
          if (pageSearch) {
            pageSearch.value = query;
            pageSearch.dispatchEvent(new Event("input"));
          }
        } else {
          const target = query ? `products.html?q=${encodeURIComponent(query)}` : "products.html";
          window.location.href = target;
        }
      });
    }
  }

  function renderFooter() {
    const mount = document.getElementById("footer-mount");
    if (!mount) return;
    const config = window.LONGLE_CONFIG;
    mount.innerHTML = `
      <footer class="site-footer">
        <span>${escapeHtml(config.brand.footerNote)}</span>
        <span>Built with HTML5, CSS3 &amp; Vanilla JS</span>
      </footer>
    `;
  }

  function createProjectCardHtml(project) {
    const statusMeta = getStatusMeta(project);
    const hasValidUrl = isValidProductUrl(project.url);
    const techList = Array.isArray(project.technologies) ? project.technologies : [];
    const tagsHtml = techList
      .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
      .join("");

    const visualHtml = project.image && String(project.image).trim()
      ? `<div class="project-icon-box" style="overflow:hidden;padding:0;">
           <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.name)}" style="width:100%;height:100%;object-fit:cover;" />
         </div>`
      : `<div class="project-icon-box" aria-hidden="true">
           ${ICONS[project.icon] || ICONS.projects}
         </div>`;

    const actionHtml = hasValidUrl
      ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(project.url.trim())}" target="_blank" rel="noopener noreferrer">
           <span>View Project</span>
           ${ICONS.external}
         </a>`
      : `<button type="button" class="btn btn-muted btn-sm" data-coming-soon="${escapeHtml(project.name)}">
           ${ICONS.clock}
           <span>Coming Soon</span>
         </button>`;

    return `
      <article class="glass-card project-card reveal" data-product-id="${escapeHtml(project.id)}">
        <div class="project-card-top">
          ${visualHtml}
          <span class="status-pill ${statusMeta.pillClass}">
            ${escapeHtml(statusMeta.labelEn)}
          </span>
        </div>

        <div>
          <h3 class="project-name">${escapeHtml(project.name)}</h3>
          <p class="project-desc">${escapeHtml(project.description)}</p>
          <p class="project-desc-vi">${escapeHtml(project.descriptionVi)}</p>
        </div>

        <div class="project-tags">${tagsHtml}</div>

        <div class="project-footer">
          <span class="project-category">${escapeHtml(project.category)} · ${escapeHtml(statusMeta.labelVi)}</span>
          ${actionHtml}
        </div>
      </article>
    `;
  }

  function initOverviewPage() {
    const stats = calculateProductStats();
    const totalEl = document.getElementById("stat-total");
    const availEl = document.getElementById("stat-available");
    const devEl = document.getElementById("stat-development");
    if (totalEl) totalEl.textContent = String(stats.total);
    if (availEl) availEl.textContent = String(stats.available);
    if (devEl) devEl.textContent = String(stats.inDevelopment);

    const featuredGrid = document.getElementById("featured-projects-grid");
    if (featuredGrid) {
      const featured = getFeaturedProducts();
      featuredGrid.innerHTML = featured.length
        ? featured.map(createProjectCardHtml).join("")
        : `<div class="empty-state"><p>No featured projects selected yet.</p></div>`;
    }

    const buildingList = document.getElementById("currently-building-list");
    if (buildingList) {
      const inDev = getValidProducts().filter(isProductInDevelopment);
      buildingList.innerHTML = inDev
        .map((p) => {
          const statusMeta = getStatusMeta(p);
          return `
          <div class="building-item">
            <div class="building-item-left">
              <div class="building-icon" aria-hidden="true">${ICONS[p.icon] || ICONS.projects}</div>
              <div>
                <div class="building-title">${escapeHtml(p.name)}</div>
                <div class="building-desc">${escapeHtml(p.description)}</div>
              </div>
            </div>
            <span class="status-pill status-pill--development">${escapeHtml(statusMeta.labelEn)}</span>
          </div>`;
        })
        .join("");
    }

    const updatesBox = document.getElementById("recent-updates-list");
    if (updatesBox) {
      const updates = (window.LONGLE_CONFIG && window.LONGLE_CONFIG.recentUpdates) || [];
      if (updates.length === 0) {
        updatesBox.innerHTML = `
          <div class="updates-empty">
            <div class="updates-empty-title">No updates logged yet — Chưa có cập nhật mới</div>
            <p class="updates-empty-text">
              This space is reserved for real project milestones and release notes. Add future entries in <code>js/config.js</code> under <code>recentUpdates</code>.
            </p>
          </div>
        `;
      } else {
        updatesBox.innerHTML = updates
          .map(
            (u) => `
            <div class="building-item">
              <div>
                <div class="building-title">${escapeHtml(u.project)} · ${escapeHtml(u.date)}</div>
                <div class="building-desc">${escapeHtml(u.textEn)}</div>
              </div>
            </div>`
          )
          .join("");
      }
    }
  }

  function initProductsPage() {
    const grid = document.getElementById("products-grid");
    const statusFilters = document.getElementById("status-filters");
    const categoryFilters = document.getElementById("category-filters");
    const searchInput = document.getElementById("project-search-input");
    const countLabel = document.getElementById("products-count");
    if (!grid) return;

    const allProjects = getValidProducts();
    const categories = getProductCategories();

    let activeStatus = "all";
    let activeCategory = "All";
    let searchQuery = new URLSearchParams(window.location.search).get("q") || "";
    if (searchInput && searchQuery) {
      searchInput.value = searchQuery;
    }

    if (categoryFilters) {
      categoryFilters.innerHTML = categories
        .map(
          (cat) =>
            `<button type="button" class="filter-chip ${cat === "All" ? "is-active" : ""}" data-category="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
        )
        .join("");
    }

    function renderGrid() {
      const filtered = filterProducts(activeStatus, activeCategory, searchQuery);

      if (countLabel) {
        countLabel.textContent = `Showing ${filtered.length} of ${allProjects.length} projects`;
      }

      if (filtered.length === 0) {
        grid.innerHTML = `
          <div class="empty-state">
            <p><strong>No matching projects found.</strong></p>
            <p class="vi-note" style="margin-top:6px;">Không tìm thấy dự án phù hợp. Hãy thử từ khóa hoặc bộ lọc khác.</p>
          </div>
        `;
      } else {
        grid.innerHTML = filtered.map(createProjectCardHtml).join("");
        initRevealObserver();
      }
    }

    if (statusFilters) {
      statusFilters.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-status]");
        if (!btn) return;
        activeStatus = btn.getAttribute("data-status");
        statusFilters.querySelectorAll(".filter-chip").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        renderGrid();
      });
    }

    if (categoryFilters) {
      categoryFilters.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-category]");
        if (!btn) return;
        activeCategory = btn.getAttribute("data-category");
        categoryFilters.querySelectorAll(".filter-chip").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        renderGrid();
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        searchQuery = searchInput.value;
        const topSearch = document.getElementById("topbar-search-input");
        if (topSearch && topSearch.value !== searchQuery) {
          topSearch.value = searchQuery;
        }
        renderGrid();
      });
    }

    renderGrid();
  }

  function initAboutPage() {
    const profile = window.LONGLE_CONFIG && window.LONGLE_CONFIG.profile;
    if (!profile) return;

    const portraitBox = document.getElementById("portrait-frame");
    if (portraitBox) {
      if (profile.portraitSrc) {
        portraitBox.innerHTML = `<img src="${escapeHtml(profile.portraitSrc)}" alt="${escapeHtml(profile.portraitAlt)}" />`;
      } else {
        portraitBox.innerHTML = `
          <div class="portrait-icon-ring" aria-hidden="true">${ICONS.portrait}</div>
          <div class="portrait-placeholder-title">Personal Portrait Placeholder</div>
          <p class="portrait-placeholder-note">
            Khung ảnh chân dung cá nhân. Thêm ảnh vào <code>assets/images/portrait.jpg</code> và cập nhật <code>portraitSrc</code> trong <code>js/config.js</code>.
          </p>
        `;
      }
    }

    const fieldMap = [
      ["info-fullname", profile.fullName, "Long Le"],
      ["info-nickname", profile.nickname, "[Empty Placeholder — Chưa cập nhật]"],
      ["info-location", profile.location, "[Empty Placeholder — Chưa cập nhật]"],
      ["info-education", profile.education, "[Empty Placeholder — Chưa cập nhật]"],
      ["info-interests", profile.mainInterests, "[Empty Placeholder — Chưa cập nhật]"]
    ];

    fieldMap.forEach(([id, val, fallback]) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (val && val.trim()) {
        el.textContent = val;
        el.classList.remove("info-value--empty");
      } else {
        el.textContent = fallback;
        el.classList.add("info-value--empty");
      }
    });

    const storyEn = document.getElementById("about-story-en");
    const storyVi = document.getElementById("about-story-vi");
    if (storyEn) storyEn.textContent = profile.storyEn;
    if (storyVi) storyVi.textContent = profile.storyVi;

    const skillsWrap = document.getElementById("about-skills-list");
    if (skillsWrap) {
      skillsWrap.innerHTML = (profile.skills || [])
        .map(
          (s) =>
            `<span class="tag ${s.isPlaceholder ? "tag--placeholder" : ""}">${escapeHtml(s.label)}</span>`
        )
        .join("");
    }

    const interestsWrap = document.getElementById("about-interests-grid");
    if (interestsWrap) {
      interestsWrap.innerHTML = (profile.interests || [])
        .map(
          (item) => `
          <div class="interest-pill">
            <div class="interest-icon" aria-hidden="true">${ICONS[item.icon] || ICONS.sparkles}</div>
            <div>
              <div class="interest-name">${escapeHtml(item.name)}</div>
              <div class="interest-vi">${escapeHtml(item.vi)}</div>
            </div>
          </div>`
        )
        .join("");
    }

    const journeyWrap = document.getElementById("about-journey-timeline");
    if (journeyWrap) {
      const items = profile.journey || [];
      if (items.length === 0) {
        journeyWrap.innerHTML = `
          <div class="timeline-item">
            <div class="timeline-period">[Timeframe Placeholder]</div>
            <div class="timeline-title">Milestone Ready to Fill — Cột mốc cá nhân</div>
            <p class="timeline-desc">Add real learning milestones, projects, or experiences in <code>js/config.js</code> under <code>profile.journey</code>.</p>
          </div>
          <div class="timeline-item">
            <div class="timeline-period">[Next Milestone]</div>
            <div class="timeline-title">Future Chapter — Hành trình tiếp theo</div>
            <p class="timeline-desc">Expand your timeline anytime without modifying the page layout.</p>
          </div>
        `;
      } else {
        journeyWrap.innerHTML = items
          .map(
            (m) => `
            <div class="timeline-item">
              <div class="timeline-period">${escapeHtml(m.period)}</div>
              <div class="timeline-title">${escapeHtml(m.title)}</div>
              <p class="timeline-desc">${escapeHtml(m.description)}</p>
            </div>`
          )
          .join("");
      }
    }
  }

  function initContactPage() {
    const grid = document.getElementById("contact-hub-grid");
    if (!grid) return;
    const contacts = (window.LONGLE_CONFIG && window.LONGLE_CONFIG.contacts) || [];

    grid.innerHTML = contacts
      .map((c) => {
        const hasUrl = Boolean(c.url && c.url.trim());
        const actionHtml = hasUrl
          ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(c.url)}" target="_blank" rel="noopener noreferrer">
               <span>Open ${escapeHtml(c.platform)}</span>
               ${ICONS.external}
             </a>`
          : `<button type="button" class="btn btn-muted btn-sm" data-link-soon="${escapeHtml(c.platform)}">
               ${ICONS.clock}
               <span>Link coming soon</span>
             </button>`;

        return `
          <article class="glass-card contact-card reveal">
            <div class="contact-card-head">
              <div class="contact-icon-wrap" aria-hidden="true">${ICONS[c.icon] || ICONS.contact}</div>
              <span class="status-pill ${hasUrl ? "status-pill--available" : "status-pill--development"}">
                ${hasUrl ? "Connected" : "Link coming soon"}
              </span>
            </div>

            <div>
              <h2 class="contact-platform">${escapeHtml(c.platform)}</h2>
              <p class="contact-desc-en" style="margin-top:8px;">${escapeHtml(c.descriptionEn)}</p>
              <p class="contact-desc-vi" style="margin-top:6px;">${escapeHtml(c.descriptionVi)}</p>
            </div>

            <div class="contact-card-foot">
              <span class="contact-link-status">${hasUrl ? "Ready to connect" : "Chưa gắn liên kết · Configure in js/config.js"}</span>
              ${actionHtml}
            </div>
          </article>
        `;
      })
      .join("");
  }

  function initMobileDrawer() {
    const sidebar = document.getElementById("sidebar");
    const backdrop = document.getElementById("sidebar-backdrop");
    const toggle = document.getElementById("menu-toggle");
    const closeBtn = document.getElementById("sidebar-close");
    if (!sidebar || !backdrop || !toggle) return;

    function setOpen(open) {
      sidebar.classList.toggle("is-open", open);
      backdrop.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    }

    toggle.addEventListener("click", () => setOpen(!sidebar.classList.contains("is-open")));
    backdrop.addEventListener("click", () => setOpen(false));
    if (closeBtn) closeBtn.addEventListener("click", () => setOpen(false));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && sidebar.classList.contains("is-open")) {
        setOpen(false);
      }
    });
  }

  function initGlobalDelegation() {
    document.addEventListener("click", (e) => {
      const soonBtn = e.target.closest("[data-coming-soon]");
      if (soonBtn) {
        const name = soonBtn.getAttribute("data-coming-soon");
        showToast(`${name} is currently in development — Dự án đang được phát triển.`);
        return;
      }

      const contactSoonBtn = e.target.closest("[data-link-soon]");
      if (contactSoonBtn) {
        const platform = contactSoonBtn.getAttribute("data-link-soon");
        showToast(`${platform}: Link coming soon — Liên kết sẽ được cập nhật sau.`);
        return;
      }

      const pageLink = e.target.closest("a[data-page-link]");
      if (pageLink && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
        const href = pageLink.getAttribute("href");
        if (href && !href.startsWith("http") && !href.startsWith("#")) {
          e.preventDefault();
          document.body.classList.add("is-transitioning");
          setTimeout(() => {
            window.location.href = href;
          }, 150);
        }
      }
    });
  }

  function initRevealObserver() {
    const els = document.querySelectorAll(".reveal:not(.is-visible)");
    if (!els.length) return;

    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
    );

    els.forEach((el) => observer.observe(el));
  }

  document.addEventListener("DOMContentLoaded", () => {
    const page = document.body.getAttribute("data-page") || "overview";
    const title = document.body.getAttribute("data-page-title") || "Overview";

    renderSidebar(page);
    renderTopbar(title, page);
    renderFooter();
    initMobileDrawer();
    initGlobalDelegation();

    if (page === "overview") initOverviewPage();
    if (page === "products") initProductsPage();
    if (page === "about") initAboutPage();
    if (page === "contact") initContactPage();

    initRevealObserver();
  });
})();
