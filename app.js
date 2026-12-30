(function () {
  'use strict';

  const VALID_ROUTES = new Set([
    'about',
    'lore',
    'lore/scp-foundation',
    'lore/chaos-insurgency',
    'lore/classification',
    'lore/n01-nisorios',
    'rules',
    'rules/basic-rp'
  ]);

  const PAGE_TITLES = {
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

  function closeSidebar() {
    sidebar?.classList.remove('open');
    backdrop?.classList.remove('open');
  }

  burgerBtn?.addEventListener('click', () => {
    sidebar?.classList.toggle('open');
    backdrop?.classList.toggle('open');
  });

  backdrop?.addEventListener('click', closeSidebar);

  // Sidebar collapsible groups
  document.querySelectorAll('[data-toggle-group]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-toggle-group');
      document.getElementById(id)?.classList.toggle('collapsed');
    });
  });

  function renderRoute(rawRoute) {
    const route = VALID_ROUTES.has(rawRoute) ? rawRoute : 'about';

    document.querySelectorAll('.page-view').forEach((view) => {
      view.classList.toggle('active', view.getAttribute('data-view') === route);
    });

    document.querySelectorAll('[data-route]').forEach((link) => {
      if (link.classList.contains('nav-link') || link.classList.contains('nav-sublink')) {
        link.classList.toggle('active', link.getAttribute('data-route') === route);
      }
    });

    // Ensure parent nav group is expanded when viewing a subpage
    if (route.startsWith('lore')) {
      document.getElementById('navGroupLore')?.classList.remove('collapsed');
    } else if (route.startsWith('rules')) {
      document.getElementById('navGroupRules')?.classList.remove('collapsed');
    }

    document.title = PAGE_TITLES[route] || 'La vie Full RP';
    window.scrollTo({ top: 0, behavior: 'instant' });
    closeSidebar();
  }

  function currentHashRoute() {
    return (window.location.hash || '#about').replace(/^#\/?/, '') || 'about';
  }

  window.addEventListener('hashchange', () => renderRoute(currentHashRoute()));

  document.querySelectorAll('a[data-route]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const r = a.getAttribute('data-route');
      if (r && VALID_ROUTES.has(r)) {
        e.preventDefault();
        if (currentHashRoute() !== r) {
          window.location.hash = '#' + r;
        } else {
          renderRoute(r);
        }
      }
    });
  });

  // Expand / collapse all accordion items inside a container
  document.querySelectorAll('[data-toggle-all]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const container = document.getElementById(btn.getAttribute('data-toggle-all'));
      if (!container) return;
      const items = Array.from(container.querySelectorAll('details'));
      const anyClosed = items.some((d) => !d.open);
      items.forEach((d) => { d.open = anyClosed; });
    });
  });

  // Image lightbox zoom
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  function closeLightbox() {
    lightbox?.classList.remove('open');
  }

  document.querySelectorAll('img[data-zoom]').forEach((img) => {
    img.addEventListener('click', () => {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = img.getAttribute('src') || '';
      lightboxImg.alt = img.getAttribute('alt') || '';
      if (lightboxCaption) {
        lightboxCaption.textContent = img.getAttribute('data-caption') || img.getAttribute('alt') || '';
      }
      lightbox.classList.add('open');
    });
  });

  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  renderRoute(currentHashRoute());
})();
