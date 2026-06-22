/* Nexus Admin Dashboard — Core Application */

const App = {
  init() {
    this.initTheme();
    this.initSidebar();
    this.initDropdowns();
    this.initModals();
    this.initTabs();
    this.initAccordions();
    this.initPasswordToggle();
    this.initTooltips();
    this.highlightActiveNav();
  },

  initTheme() {
    document.documentElement.classList.remove('dark');
    localStorage.setItem('theme', 'light');
  },

  updateThemeIcons() {
    const isDark = document.documentElement.classList.contains('dark');
    document.querySelectorAll('[data-theme-icon="sun"]').forEach(el => {
      el.classList.toggle('hidden', !isDark);
    });
    document.querySelectorAll('[data-theme-icon="moon"]').forEach(el => {
      el.classList.toggle('hidden', isDark);
    });
  },

  initSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    if (!sidebar) return;

    const collapsed = localStorage.getItem('sidebar-collapsed') === 'true';
    if (collapsed && window.innerWidth >= 1024) sidebar.classList.add('sidebar-collapsed');

    document.querySelectorAll('[data-sidebar-toggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (window.innerWidth < 1024) {
          sidebar.classList.toggle('sidebar-open');
          overlay?.classList.toggle('open');
        } else {
          sidebar.classList.toggle('sidebar-collapsed');
          localStorage.setItem('sidebar-collapsed', sidebar.classList.contains('sidebar-collapsed'));
        }
      });
    });

    overlay?.addEventListener('click', () => {
      sidebar.classList.remove('sidebar-open');
      overlay.classList.remove('open');
    });
  },

  initDropdowns() {
    document.querySelectorAll('.dropdown').forEach(dropdown => {
      const trigger = dropdown.querySelector('[data-dropdown-trigger]');
      if (!trigger) return;
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        document.querySelectorAll('.dropdown.open').forEach(d => {
          if (d !== dropdown) d.classList.remove('open');
        });
        dropdown.classList.toggle('open');
      });
    });
    document.addEventListener('click', () => {
      document.querySelectorAll('.dropdown.open').forEach(d => d.classList.remove('open'));
    });
  },

  initModals() {
    document.querySelectorAll('[data-modal-open]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-modal-open');
        document.getElementById(id)?.classList.add('open');
      });
    });
    document.querySelectorAll('[data-modal-close]').forEach(btn => {
      btn.addEventListener('click', () => {
        btn.closest('.modal-backdrop')?.classList.remove('open');
      });
    });
    document.querySelectorAll('.modal-backdrop').forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('open');
      });
    });
  },

  initTabs() {
    document.querySelectorAll('[data-tabs]').forEach(tabGroup => {
      const tabs = tabGroup.querySelectorAll('[data-tab]');
      const panels = tabGroup.querySelectorAll('[data-tab-panel]');
      tabs.forEach(tab => {
        tab.addEventListener('click', () => {
          const target = tab.getAttribute('data-tab');
          tabs.forEach(t => t.classList.remove('active'));
          panels.forEach(p => p.classList.remove('active'));
          tab.classList.add('active');
          tabGroup.querySelector(`[data-tab-panel="${target}"]`)?.classList.add('active');
        });
      });
    });
  },

  initAccordions() {
    document.querySelectorAll('[data-accordion-trigger]').forEach(trigger => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.accordion-item');
        const wasOpen = item.classList.contains('open');
        trigger.closest('[data-accordion]')?.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('open'));
        if (!wasOpen) item.classList.add('open');
      });
    });
  },

  initPasswordToggle() {
    document.querySelectorAll('[data-password-toggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        const input = btn.closest('.relative')?.querySelector('input');
        if (!input) return;
        const isPassword = input.type === 'password';
        input.type = isPassword ? 'text' : 'password';
        btn.querySelector('[data-eye-show]')?.classList.toggle('hidden', isPassword);
        btn.querySelector('[data-eye-hide]')?.classList.toggle('hidden', !isPassword);
      });
    });
  },

  initTooltips() {},

  highlightActiveNav() {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.sidebar-link').forEach(link => {
      const href = link.getAttribute('href')?.split('/').pop();
      if (href === path) link.classList.add('active');
      else link.classList.remove('active');
    });
  },

  toast(message, type = 'success') {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const icons = {
      success: '<svg class="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>',
      error: '<svg class="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>',
      info: '<svg class="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>'
    };
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `${icons[type] || icons.info}<span class="text-sm">${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 300); }, 3500);
  },

  confirm(message, onConfirm) {
    const modal = document.getElementById('confirm-modal');
    if (!modal) { if (confirm(message)) onConfirm(); return; }
    modal.querySelector('[data-confirm-message]').textContent = message;
    modal.classList.add('open');
    const btn = modal.querySelector('[data-confirm-yes]');
    const handler = () => { modal.classList.remove('open'); btn.removeEventListener('click', handler); onConfirm(); };
    btn.addEventListener('click', handler);
  }
};

function handleMicrosoftLogin() {
  localStorage.setItem('isLoggedIn', 'true');
  localStorage.setItem('userEmail', 'user@gpthealth.org');
  localStorage.setItem('authProvider', 'microsoft');
  App.toast('Signing in with Microsoft...');
  setTimeout(() => { window.location.href = 'app/modules/person-dedup.html'; }, 800);
}

function handleLogin(e) {
  e.preventDefault();
  handleMicrosoftLogin();
}

function handleLogout() {
  localStorage.removeItem('isLoggedIn');
  const depth = window.location.pathname.includes('/modules/') ? '../../' : '../';
  window.location.href = depth + 'index.html#login';
}

function checkAuth() {
  if (!localStorage.getItem('isLoggedIn') && (window.location.pathname.includes('/app/') || window.location.pathname.includes('/modules/'))) {
    const depth = window.location.pathname.includes('/modules/') ? '../../' : '../';
    window.location.href = depth + 'index.html#login';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  App.init();
  if (window.location.pathname.includes('/app/')) checkAuth();
});
