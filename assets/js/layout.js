/* Shared layout & component helpers */

const Icons = {
  dashboard:
    '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>',
  users:
    '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>',
  customers:
    '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>',
  projects:
    '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"/></svg>',
  tasks:
    '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>',
  analytics:
    '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>',
  reports:
    '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>',
  messages:
    '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>',
  notifications:
    '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>',
  settings:
    '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>',
  dedup:
    '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>',
  codes:
    '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>',
  security:
    '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>',
  lab: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/></svg>',
  export:
    '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/></svg>',
  model:
    '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"/></svg>',
};

const NAV_ITEMS = [
  { section: "Registry Modules" },
  { href: "modules/person-dedup.html", label: "Person Dedup", icon: "dedup" },
  { href: "modules/case-dedup.html", label: "Case Dedup", icon: "dedup" },
  { href: "modules/codes.html", label: "Edit Codes", icon: "codes" },
  { href: "modules/security.html", label: "Security", icon: "security" },
  { href: "modules/laboratory.html", label: "Laboratory", icon: "lab" },
  { href: "modules/data-model.html", label: "Data Model", icon: "model" },
];

function getBasePath() {
  return window.location.pathname.includes("/modules/") ? "../" : "";
}

function renderSidebar() {
  const base = getBasePath();
  const nav = NAV_ITEMS.map((item) => {
    if (item.section) {
      return `<p class="sidebar-section px-3 pt-4 pb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500">${item.section}</p>`;
    }
    const badge = item.badge
      ? `<span class="ml-auto bg-blue-600 text-white text-[10px] font-semibold px-1.5 py-0.5 rounded-full">${item.badge}</span>`
      : "";
    return `<a href="${base}${item.href}" class="sidebar-link flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition-base">
      ${Icons[item.icon]}<span class="sidebar-label">${item.label}</span>${badge}
    </a>`;
  }).join("");

  return `
  <aside id="sidebar" class="fixed top-0 left-0 z-40 h-full w-64 bg-[#0F172A] border-r border-slate-800 flex flex-col transition-all duration-300 -translate-x-full lg:translate-x-0">
    <div class="flex items-center gap-3 px-5 h-16 border-b border-slate-800">
      <div class="w-8 h-8 rounded-lg bg-teal-700 flex items-center justify-center">
        <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
      </div>
      <div class="sidebar-label">
        <p class="text-white font-semibold text-sm leading-tight">Winter Count</p>
        <p class="text-slate-500 text-[10px]">Dashboard</p>
      </div>
    </div>
    <nav class="flex-1 overflow-y-auto px-3 py-2 space-y-0.5">${nav}</nav>
    <div class="p-3 border-t border-slate-800">
      <button data-sidebar-toggle class="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:text-white hover:bg-slate-800 transition-base">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" d="M11 19l-7-7 7-7m8 14l-7-7 7-7"/></svg>
        <span class="sidebar-label">Collapse</span>
      </button>
    </div>
  </aside>
  <div id="sidebar-overlay" class="sidebar-overlay lg:hidden"></div>`;
}

function renderTopbar(title, breadcrumb) {
  const base = getBasePath();
  const homeHref = base + "modules/person-dedup.html";
  const crumbs = breadcrumb || [
    { label: "Home", href: homeHref },
    { label: title },
  ];
  const bc = crumbs
    .map((c, i) => {
      const sep =
        i > 0
          ? '<svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>'
          : "";
      const href = c.href
        ? c.href.startsWith("http") || c.href.startsWith("../")
          ? c.href
          : base + c.href
        : null;
      const link = href
        ? `<a href="${href}" class="hover:text-teal-700 transition-base">${c.label}</a>`
        : `<span class="text-slate-900 font-medium">${c.label}</span>`;
      return `${sep}${link}`;
    })
    .join("");

  return `
  <header class="sticky top-0 z-30 bg-white/80 backdrop-blur-lg border-b border-slate-200 no-print">
    <div class="flex items-center justify-between h-16 px-4 lg:px-6">
      <div class="flex items-center gap-4">
        <button data-sidebar-toggle class="lg:hidden btn-ghost" aria-label="Toggle menu">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
        </button>
        <nav class="hidden sm:flex items-center gap-2 text-sm text-slate-500">${bc}</nav>
        <h1 class="sm:hidden text-lg font-semibold text-slate-900">${title}</h1>
      </div>
      <div class="flex items-center gap-2">
        <div class="hidden md:flex items-center relative">
          <svg class="w-4 h-4 absolute left-3 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
          <input type="search" placeholder="Search..." class="form-input pl-9 w-64 py-2 text-sm" aria-label="Search">
        </div>
        <div class="dropdown relative">
          <button data-dropdown-trigger class="flex items-center gap-2 p-1.5 rounded-lg hover:bg-slate-100 transition-base" aria-label="User menu">
            <div class="w-8 h-8 rounded-full bg-gradient-to-br from-teal-600 to-teal-800 flex items-center justify-center text-white text-sm font-semibold">JD</div>
            <svg class="w-4 h-4 text-slate-400 hidden sm:block" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
          </button>
          <div class="dropdown-menu py-1">
            <div class="px-4 py-2 border-b border-slate-200">
              <p class="text-sm font-medium">John Doe</p>
              <p class="text-xs text-slate-500">admin@gpthealth.org</p>
            </div>
            <a href="${base}settings.html" class="block px-4 py-2 text-sm hover:bg-slate-50">Settings</a>
            <a href="#" onclick="handleLogout();return false" class="block px-4 py-2 text-sm text-red-600 hover:bg-red-50">Sign out</a>
          </div>
        </div>
      </div>
    </div>
  </header>`;
}

function renderConfirmModal() {
  return `
  <div id="confirm-modal" class="modal-backdrop">
    <div class="modal-content p-6">
      <h3 class="text-lg font-semibold mb-2">Confirm Action</h3>
      <p data-confirm-message class="text-sm text-slate-500 mb-6">Are you sure?</p>
      <div class="flex justify-end gap-3">
        <button data-modal-close class="btn btn-secondary">Cancel</button>
        <button data-confirm-yes class="btn btn-danger">Confirm</button>
      </div>
    </div>
  </div>`;
}

function initLayout(title, breadcrumb) {
  const root = document.getElementById("layout-root");
  if (!root) return;
  root.innerHTML =
    renderSidebar() +
    `
    <div class="lg:ml-64 min-h-screen flex flex-col transition-all duration-300" id="main-wrapper">
      ${renderTopbar(title, breadcrumb)}
      <main class="flex-1 p-4 lg:p-6" id="page-content"></main>
    </div>
    ${renderConfirmModal()}`;
  const content = document.getElementById("page-content-source");
  if (content) {
    document.getElementById("page-content").innerHTML = content.innerHTML;
    content.remove();
  }
  if (typeof App !== "undefined") {
    App.highlightActiveNav();
    App.initTabs();
    App.initTooltips();
    App.initAccordions();
  }
}

function renderDataTable({ title, subtitle, columns, rows, footer, actions }) {
  const ths = columns
    .map(
      (c) =>
        `<th>${c}${c.includes("sort") ? "" : ' <svg class="w-3 h-3 inline opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"/></svg>'}</th>`,
    )
    .join("");
  const trs = rows
    .map((r) => `<tr>${r.map((cell) => `<td>${cell}</td>`).join("")}</tr>`)
    .join("");
  const actionBtns = actions ? `<div class="flex gap-2">${actions}</div>` : "";

  return `
  <div class="data-table-card">
    <div class="data-table-header">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center">
          <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
        </div>
        <div>
          <h2>${title}</h2>
          <p>${subtitle}</p>
        </div>
      </div>
      ${actionBtns}
    </div>
    <div class="overflow-x-auto">
      <table class="data-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table>
    </div>
    ${footer || ""}
  </div>`;
}

function renderPagination(current, total, showing) {
  const pages = [];
  for (let i = 1; i <= Math.min(5, total); i++) pages.push(i);
  const btns = pages
    .map(
      (p) =>
        `<button class="pagination-btn ${p === current ? "active" : ""}">${p}</button>`,
    )
    .join("");
  return `
  <div class="data-table-footer">
    <span>Showing ${showing}</span>
    <div class="flex items-center gap-1">
      <button class="pagination-btn" disabled>Previous</button>
      ${btns}
      ${total > 5 ? '<span class="px-1 text-slate-400">...</span><button class="pagination-btn">' + total + "</button>" : ""}
      <button class="pagination-btn">Next</button>
    </div>
  </div>`;
}
