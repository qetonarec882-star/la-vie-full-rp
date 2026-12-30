(function () {
  'use strict';

  const VALID_ROUTES = [
    'about',
    'lore',
    'lore/scp-foundation',
    'lore/chaos-insurgency',
    'lore/classification',
    'lore/n01-nisorios',
    'rules',
    'rules/basic-rp'
  ];

  const ROUTE_TITLES = {
    'about': 'La vie Full RP — О нас',
    'lore': 'Лор сервера — La vie Full RP',
    'lore/scp-foundation': 'SCP Foundation — La vie Full RP',
    'lore/chaos-insurgency': 'Повстанцы Хаоса — La vie Full RP',
    'lore/classification': 'Правило коробки и классификация — La vie Full RP',
    'lore/n01-nisorios': 'Учреждение N-01 и проект Nisorios — La vie Full RP',
    'rules': 'Правила сервера — La vie Full RP',
    'rules/basic-rp': 'Основные правила RP — La vie Full RP'
  };

  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebarBackdrop');
  const burgerBtn = document.getElementById('burgerBtn');

  function openMobileMenu() {
    sidebar.classList.add('open');
    backdrop.classList.add('open');
  }

  function closeMobileMenu() {
    sidebar.classList.remove('open');
    backdrop.classList.remove('open');
  }

  if (burgerBtn) {
    burgerBtn.addEventListener('click', () => {
      if (sidebar.classList.contains('open')) closeMobileMenu();
      else openMobileMenu();
    });
  }
  if (backdrop) {
    backdrop.addEventListener('click', closeMobileMenu);
  }

  // Collapsible sidebar groups
  document.querySelectorAll('[data-toggle-group]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const group = document.getElementById(btn.getAttribute('data-toggle-group'));
      if (group) group.classList.toggle('collapsed');
    });
  });

  function getRouteFromHash() {
    const raw = (window.location.hash || '#about').replace(/^#\/?/, '').trim();
    return VALID_ROUTES.includes(raw) ? raw : 'about';
  }

  function renderRoute(route, shouldScroll) {
    document.querySelectorAll('.page-view').forEach(view => {
      view.classList.toggle('active', view.getAttribute('data-view') === route);
    });

    document.querySelectorAll('.nav-tile-wrap[data-tile-route]').forEach(wrap => {
      const target = wrap.getAttribute('data-tile-route');
      const isMatch = route === target || (target !== 'about' && route.startsWith(target + '/'));
      wrap.classList.toggle('is-active', isMatch);
    });

    document.querySelectorAll('.nav-subtile[data-route]').forEach(sub => {
      sub.classList.toggle('active', sub.getAttribute('data-route') === route);
    });

    if (route.startsWith('lore/')) {
      const g = document.getElementById('navGroupLore');
      if (g) g.classList.remove('collapsed');
    } else if (route.startsWith('rules/')) {
      const g = document.getElementById('navGroupRules');
      if (g) g.classList.remove('collapsed');
    }

    document.title = ROUTE_TITLES[route] || 'La vie Full RP';
    closeMobileMenu();

    if (shouldScroll) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  document.querySelectorAll('a[data-route]').forEach(link => {
    link.addEventListener('click', (e) => {
      const route = link.getAttribute('data-route');
      if (!VALID_ROUTES.includes(route)) return;
      e.preventDefault();
      if (window.location.hash !== '#' + route) {
        window.location.hash = '#' + route;
      } else {
        renderRoute(route, true);
      }
    });
  });

  window.addEventListener('hashchange', () => {
    renderRoute(getRouteFromHash(), true);
  });

  // =========================================================================
  // INTERACTIVE DOSSIER SPLIT TABLES & VISUAL ORG-CHART TREES
  // =========================================================================
  document.querySelectorAll('[data-dossier]').forEach(container => {
    const triggers = container.querySelectorAll('[data-target]');
    const panels = container.querySelectorAll('.dossier-panel[data-panel]');
    const detailWrap = container.querySelector('.dossier-detail-wrap');

    function activateTrigger(el) {
      const targetId = el.getAttribute('data-target');
      triggers.forEach(t => {
        const isActive = t === el;
        t.classList.toggle('active', isActive);
        t.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });

      const customAccent = el.getAttribute('data-accent');
      const customRgb = el.getAttribute('data-rgb');
      if (detailWrap && customAccent && customRgb) {
        detailWrap.style.setProperty('--active-accent', customAccent);
        detailWrap.style.setProperty('--panel-accent-rgb', customRgb);
      }

      panels.forEach(p => {
        p.classList.toggle('active', p.getAttribute('data-panel') === targetId);
      });
    }

    triggers.forEach(el => {
      el.addEventListener('click', () => activateTrigger(el));
    });

    const initial = container.querySelector('[data-target].active');
    if (initial) activateTrigger(initial);
  });

  // =========================================================================
  // MODE TABS (e.g. Уровни допуска 0–5 / Классы персонала A–E)
  // =========================================================================
  document.querySelectorAll('[data-tabs]').forEach(group => {
    const buttons = group.querySelectorAll('.mode-tab[data-tab-target]');
    const panes = group.querySelectorAll('.tab-pane[data-tab-pane]');

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-tab-target');
        buttons.forEach(b => b.classList.toggle('active', b === btn));
        panes.forEach(p => p.classList.toggle('active', p.getAttribute('data-tab-pane') === id));
      });
    });
  });

  // =========================================================================
  // PROJECT «NISORIOS» HORIZONTAL ORBITAL CHRONICLE
  // =========================================================================
  document.querySelectorAll('[data-chronicle]').forEach(root => {
    const steps = Array.from(root.querySelectorAll('.chronicle-step[data-step-idx]'));
    const panes = Array.from(root.querySelectorAll('.chronicle-pane[data-pane-idx]'));
    const progressBar = root.querySelector('.chronicle-progress');
    const briefBox = root.querySelector('.chronicle-brief');
    const prevBtn = root.querySelector('[data-chron-prev]');
    const nextBtn = root.querySelector('[data-chron-next]');
    const counter = root.querySelector('.chronicle-counter');
    let current = 0;

    function goTo(idx) {
      if (idx < 0 || idx >= steps.length) return;
      current = idx;

      steps.forEach((step, i) => {
        step.classList.toggle('active', i === current);
        step.classList.toggle('passed', i < current);
        step.setAttribute('aria-selected', i === current ? 'true' : 'false');
      });

      panes.forEach((pane, i) => {
        pane.classList.toggle('active', i === current);
      });

      if (progressBar && steps.length > 1) {
        const pct = (current / (steps.length - 1)) * 80;
        progressBar.style.width = pct + '%';
      }

      const activeStep = steps[current];
      if (briefBox && activeStep) {
        const acc = activeStep.getAttribute('data-accent') || '#6eb8ff';
        const rgb = activeStep.getAttribute('data-rgb') || '110, 184, 255';
        briefBox.style.setProperty('--brief-accent', acc);
        briefBox.style.setProperty('--brief-rgb', rgb);
      }

      if (prevBtn) prevBtn.disabled = current === 0;
      if (nextBtn) nextBtn.disabled = current === steps.length - 1;
      if (counter) counter.textContent = (current + 1) + ' / ' + steps.length;
    }

    steps.forEach((step, i) => {
      step.addEventListener('click', () => goTo(i));
    });
    if (prevBtn) prevBtn.addEventListener('click', () => goTo(current - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goTo(current + 1));

    goTo(0);
  });

  // =========================================================================
  // INTERACTIVE ACS HORIZONTAL SCALE
  // =========================================================================
  document.querySelectorAll('[data-acs]').forEach(acs => {
    const steps = acs.querySelectorAll('.acs-step[data-acs-target]');
    const panels = acs.querySelectorAll('.acs-panel[data-acs-panel]');

    steps.forEach(step => {
      step.addEventListener('click', () => {
        const id = step.getAttribute('data-acs-target');
        steps.forEach(s => s.classList.toggle('active', s === step));
        panels.forEach(p => p.classList.toggle('active', p.getAttribute('data-acs-panel') === id));
      });
    });
  });

  // =========================================================================
  // RP RULES VIEW TOGGLE (INTERACTIVE TABLE vs FULL FLAT LIST)
  // =========================================================================
  const rulesToggleBtn = document.getElementById('toggleRulesFlat');
  const rulesInteractive = document.getElementById('rulesInteractive');
  const rulesFlatList = document.getElementById('rulesFlatList');

  if (rulesToggleBtn && rulesInteractive && rulesFlatList) {
    rulesToggleBtn.addEventListener('click', () => {
      const showingFlat = rulesFlatList.classList.toggle('open');
      rulesInteractive.style.display = showingFlat ? 'none' : '';
      rulesToggleBtn.textContent = showingFlat ? 'Интерактивный режим' : 'Показать все правила списком';
    });
  }

  // =========================================================================
  // LIGHTBOX IMAGE ZOOM
  // =========================================================================
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  function openLightbox(src, caption) {
    lightboxImg.src = src;
    lightboxCaption.textContent = caption || '';
    lightbox.classList.add('open');
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightboxImg.src = '';
  }

  document.querySelectorAll('img[data-zoom]').forEach(img => {
    img.addEventListener('click', () => {
      openLightbox(img.src, img.getAttribute('data-caption') || img.alt);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) {
      closeLightbox();
    }
  });

  renderRoute(getRouteFromHash(), false);
})();
