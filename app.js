(function () {
  'use strict';

  const VALID_ROUTES = [
    'about',
    'lore',
    'lore/scp-foundation',
    'lore/scp-foundation/o4-command',
    'lore/scp-foundation/services',
    'lore/scp-foundation/classification',
    'lore/scp-foundation/site-23',
    'lore/chaos-insurgency',
    'rules',
    'rules/basic-rp',
    'rules/admin',
    'rules/factions',
    'rules/factions/foundation',
    'rules/factions/class-d',
    'rules/factions/chaos',
    'rules/factions/scp'
  ];

  const ROUTE_TITLES = {
    'about': 'La vie Full RP — О нас',
    'lore': 'Лор сервера — La vie Full RP',
    'lore/scp-foundation': 'SCP Foundation — La vie Full RP',
    'lore/scp-foundation/o4-command': 'Штаб O4 — La vie Full RP',
    'lore/scp-foundation/services': 'Службы Фонда — La vie Full RP',
    'lore/scp-foundation/classification': 'Классификация SCP — La vie Full RP',
    'lore/scp-foundation/site-23': 'Зона-23 (RUS-Site-23) — La vie Full RP',
    'lore/chaos-insurgency': 'Повстанцы Хаоса — La vie Full RP',
    'rules': 'Правила сервера — La vie Full RP',
    'rules/basic-rp': 'Основные правила сервера — La vie Full RP',
    'rules/admin': 'Администрация и ивентология — La vie Full RP',
    'rules/factions': 'Правила фракций — La vie Full RP',
    'rules/factions/foundation': 'Фонд SCP — Правила — La vie Full RP',
    'rules/factions/class-d': 'Класс D — Правила — La vie Full RP',
    'rules/factions/chaos': 'Повстанцы Хаоса — Правила — La vie Full RP',
    'rules/factions/scp': 'Объекты SCP — Правила — La vie Full RP'
  };

  const MOBILE_LABELS = {
    'about': 'О нас',
    'lore': 'Лор',
    'lore/scp-foundation': 'SCP Foundation',
    'lore/scp-foundation/o4-command': 'Штаб O4',
    'lore/scp-foundation/services': 'Службы Фонда',
    'lore/scp-foundation/classification': 'Классификация',
    'lore/scp-foundation/site-23': 'Зона-23',
    'lore/chaos-insurgency': 'Повстанцы Хаоса',
    'rules': 'Правила',
    'rules/basic-rp': 'Основные правила',
    'rules/admin': 'Администрация',
    'rules/factions': 'Фракции',
    'rules/factions/foundation': 'Фонд SCP',
    'rules/factions/class-d': 'Класс D',
    'rules/factions/chaos': 'ПХ',
    'rules/factions/scp': 'Объекты SCP'
  };

  const ROUTE_THEMES = {
    'about': 'about',
    'lore': 'lore',
    'lore/scp-foundation': 'scp-foundation',
    'lore/scp-foundation/o4-command': 'o4-command',
    'lore/scp-foundation/services': 'services',
    'lore/scp-foundation/classification': 'classification',
    'lore/scp-foundation/site-23': 'site-23',
    'lore/chaos-insurgency': 'chaos-insurgency',
    'rules': 'rules',
    'rules/basic-rp': 'rules-basic',
    'rules/admin': 'rules-admin',
    'rules/factions': 'rules-factions',
    'rules/factions/foundation': 'rules-factions',
    'rules/factions/class-d': 'rules-factions',
    'rules/factions/chaos': 'rules-factions',
    'rules/factions/scp': 'rules-factions'
  };

  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebarBackdrop');
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileRouteLabel = document.getElementById('mobileRouteLabel');
  const scrollProgressBar = document.getElementById('scrollProgressBar');

  function openMobileMenu() {
    if (!sidebar || !backdrop) return;
    sidebar.classList.add('open');
    backdrop.classList.add('open');
  }

  function closeMobileMenu() {
    if (!sidebar || !backdrop) return;
    sidebar.classList.remove('open');
    backdrop.classList.remove('open');
  }

  if (burgerBtn) {
    burgerBtn.addEventListener('click', () => {
      if (sidebar.classList.contains('open')) closeMobileMenu();
      else openMobileMenu();
    });
  }
  if (backdrop) backdrop.addEventListener('click', closeMobileMenu);

  document.querySelectorAll('[data-toggle-group]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const group = document.getElementById(btn.getAttribute('data-toggle-group'));
      if (group) group.classList.toggle('collapsed');
    });
  });

  // Reading progress bar
  let progressTicking = false;
  function updateScrollProgress() {
    progressTicking = false;
    if (!scrollProgressBar) return;
    const docEl = document.documentElement;
    const scrollTop = window.scrollY || docEl.scrollTop || 0;
    const maxScroll = Math.max(0, docEl.scrollHeight - window.innerHeight);
    const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)) : 0;
    scrollProgressBar.style.width = pct.toFixed(2) + '%';
  }
  function scheduleScrollProgress() {
    if (!progressTicking) {
      progressTicking = true;
      window.requestAnimationFrame(updateScrollProgress);
    }
  }
  window.addEventListener('scroll', scheduleScrollProgress, { passive: true });
  window.addEventListener('resize', scheduleScrollProgress, { passive: true });

  // Hash router
  function getRouteFromHash() {
    let raw = (window.location.hash || '#about').replace(/^#\/?/, '').trim();
    if (raw === 'lore/site-23') raw = 'lore/scp-foundation/site-23';
    if (raw === 'lore/classification') raw = 'lore/scp-foundation/classification';
    if (raw === 'lore/o4-command' || raw === 'lore/o4') raw = 'lore/scp-foundation/o4-command';
    return VALID_ROUTES.includes(raw) ? raw : 'about';
  }

  function renderRoute(route, shouldScroll) {
    document.body.setAttribute('data-theme', ROUTE_THEMES[route] || 'about');

    document.querySelectorAll('.page-view').forEach(view => {
      view.classList.toggle('active', view.getAttribute('data-view') === route);
    });

    document.querySelectorAll('.nav-tile-wrap[data-tile-route]').forEach(wrap => {
      const target = wrap.getAttribute('data-tile-route');
      const isMatch = route === target || (target !== 'about' && route.startsWith(target + '/'));
      wrap.classList.toggle('is-active', isMatch);
    });

    document.querySelectorAll('.nav-subtile[data-route]').forEach(sub => {
      const subRoute = sub.getAttribute('data-route');
      sub.classList.toggle('active', subRoute === route);
      sub.classList.toggle('has-active-child', route.startsWith(subRoute + '/'));
    });

    if (route.startsWith('lore/')) {
      const g = document.getElementById('navGroupLore');
      if (g) g.classList.remove('collapsed');
    } else if (route.startsWith('rules/')) {
      const g = document.getElementById('navGroupRules');
      if (g) g.classList.remove('collapsed');
    }

    document.title = ROUTE_TITLES[route] || 'La vie Full RP';
    if (mobileRouteLabel) mobileRouteLabel.textContent = MOBILE_LABELS[route] || 'О нас';
    closeMobileMenu();

    if (shouldScroll) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    scheduleScrollProgress();
    if (route === 'lore/scp-foundation/services') {
      window.requestAnimationFrame(drawServicesExtraLine);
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

  // Interactive org-chart trees ([data-dossier])
  function activateDossierTrigger(container, el) {
    if (!container || !el) return;
    const triggers = container.querySelectorAll('[data-target]');
    const panels = container.querySelectorAll('.dossier-panel[data-panel]');
    const detailWrap = container.querySelector('.dossier-detail-wrap');
    const targetId = el.getAttribute('data-target');

    triggers.forEach(t => {
      const isActive = t === el;
      t.classList.toggle('active', isActive);
      t.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });

    const customAccent = el.getAttribute('data-accent');
    const customRgb = el.getAttribute('data-rgb');
    if (customAccent && customRgb) {
      if (container.classList.contains('org-workspace')) {
        container.style.setProperty('--tree-accent', customAccent);
        container.style.setProperty('--tree-rgb', customRgb);
      }
      if (detailWrap) {
        detailWrap.style.setProperty('--active-accent', customAccent);
        detailWrap.style.setProperty('--panel-accent-rgb', customRgb);
      }
    }

    panels.forEach(p => {
      p.classList.toggle('active', p.getAttribute('data-panel') === targetId);
    });
    scheduleScrollProgress();
  }

  document.querySelectorAll('[data-dossier]').forEach(container => {
    container.querySelectorAll('[data-target]').forEach(el => {
      el.addEventListener('click', () => activateDossierTrigger(container, el));
    });
    const initial = container.querySelector('[data-target].active');
    if (initial) activateDossierTrigger(container, initial);
  });

  // Side Term Explanation Drawer (.term-btn -> #termDrawer)
  const TERM_GLOSSARY = {
    'protocol-15a': {
      cat: 'Протокол безопасности',
      title: 'Протокол 15-А',
      body: 'Аварийная защита серверов и архивов комплекса. При объявлении тревоги или угрозе захвата базы сотрудники АПАИБ и автоматика переводят секретные базы данных в глубокое хранение и блокируют доступ, чтобы противник не смог украсть файлы.'
    },
    'scipnet': {
      cat: 'Внутренняя сеть',
      title: 'SCiPNET',
      body: 'Закрытая компьютерная сеть Фонда SCP. В ней хранятся досье объектов, отчёты об опытах и рабочие протоколы. Какие файлы видит сотрудник, зависит от его уровня допуска (УД 0–5).'
    },
    'veil': {
      cat: 'Принцип Фонда',
      title: '«Завеса»',
      body: 'Невидимая граница между миром аномалий и обычной жизнью человечества. Фонд скрывает объекты и инциденты, чтобы гражданские жили спокойно и не знали о реальных угрозах.'
    },
    'amnestics': {
      cat: 'Препараты Фонда',
      title: 'Амнезиаки',
      body: 'Специальные препараты для выборочного стирания памяти. Медицинская служба применяет их к случайным свидетелям, персоналу после секретных инцидентов и при переводе между Зонами.'
    },
    'ous': {
      cat: 'Документация SCP',
      title: 'ОУС (Особые условия содержания)',
      body: 'Чёткая инструкция для каждого объекта SCP: какая камера ему нужна, как её обслуживать, кто может проводить опыты и как вернуть аномалию при побеге.'
    },
    'kir': {
      cat: 'Протокол тревоги',
      title: 'КИР (Код изоляционного реагирования)',
      body: 'Короткий сигнал бедствия формата «Зона — Приоритет — Цвет» (например 23/A/КРАСНЫЙ), который отправляется по проводной линии в Штаб O4. По нему сразу понятно, какая угроза и какие МОГ высылать.'
    },
    'sar': {
      cat: 'Автоматика базы',
      title: 'САР (Системы Автоматического Реагирования)',
      body: 'Встроенная автоматика самого комплекса: блокировка гермошлюзов («День закрытых дверей»), стробоскопы, Ворота Тесла, газовые магистрали, якоря реальности и аварийные боеголовки.'
    },
    'kas': {
      cat: 'Тип угрозы',
      title: 'КАС (Крупномасштабная агрессивная сущность)',
      body: 'Огромный и крайне опасный объект уровня SCP-682, способный разрушить комплекс. На его поимку вызывают тяжёлые группы — Ню-7 и Эта-5.'
    },
    'nlu': {
      cat: 'Тип угрозы',
      title: 'НЛУ (Неликвидируемая угроза)',
      body: 'Объект, которого невозможно убить оружием (например SCP-096). По нему не стреляют впустую — группы возвращают его в спокойное состояние и уводят обратно в камеру.'
    },
    'class-e': {
      cat: 'Карантинный статус',
      title: 'Класс E',
      body: 'Временный статус для любого сотрудника, попавшего под аномальное, биологическое или психическое воздействие. Человека изолируют в медблоке до полной проверки врачей МС.'
    },
    'anchors': {
      cat: 'Инженерная защита',
      title: 'Якоря реальности',
      body: 'Стационарные установки комплекса, которые стабилизируют пространство вокруг себя. Они не дают сущностям вроде SCP-106 проходить сквозь стены и уходить в другие измерения.'
    },
    'site-52': {
      cat: 'Логистика Фонда',
      title: 'Зона-52',
      body: 'Ближайшая материковая база Фонда в Мурманской области. Через неё морским и воздушным путём в арктическую Зону-23 доставляют грузы, топливо, персонал, класс D и подкрепления МОГ.'
    },
    'triad': {
      cat: 'История ПХ',
      title: '«Триада»',
      body: 'Мятежное руководство (граф Фредерикс, генерал Уэстон и доктор Фриц), поднявшее Гражданскую войну в Фонде в 1924–1926 годах. Из уцелевших остатков «Триады» и выросли Повстанцы Хаоса.'
    },
    'gamma-class': {
      cat: 'Иерархия ПХ',
      title: 'Гамма-класс',
      body: 'Полевые командиры ячеек, координаторы агентуры и учёные-перебежчики Повстанцев Хаоса. Именно Гамма-класс планирует и возглавляет вооружённые рейды на Зону-23.'
    }
  };

  const termDrawer = document.getElementById('termDrawer');
  const termBackdrop = document.getElementById('termBackdrop');
  const termCat = document.getElementById('termDrawerCat');
  const termTitle = document.getElementById('termDrawerTitle');
  const termBody = document.getElementById('termDrawerBody');
  const termClose = document.getElementById('termDrawerClose');

  function openTermDrawer(key) {
    const item = TERM_GLOSSARY[key];
    if (!item || !termDrawer) return;
    if (termCat) termCat.textContent = item.cat;
    if (termTitle) termTitle.textContent = item.title;
    if (termBody) termBody.textContent = item.body;
    termDrawer.classList.add('open');
    termDrawer.setAttribute('aria-hidden', 'false');
    if (termBackdrop) termBackdrop.classList.add('open');
  }

  function closeTermDrawer() {
    if (!termDrawer) return;
    termDrawer.classList.remove('open');
    termDrawer.setAttribute('aria-hidden', 'true');
    if (termBackdrop) termBackdrop.classList.remove('open');
  }

  // One-click clipboard copy for /advert command templates (.copy-cmd)
  function copyText(str) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(str).catch(() => fallbackCopy(str));
    }
    return Promise.resolve(fallbackCopy(str));
  }

  function fallbackCopy(str) {
    const ta = document.createElement('textarea');
    ta.value = str;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch {}
    document.body.removeChild(ta);
  }

  document.addEventListener('click', (e) => {
    const termBtn = e.target.closest('.term-btn[data-term]');
    if (termBtn) {
      e.preventDefault();
      e.stopPropagation();
      openTermDrawer(termBtn.getAttribute('data-term'));
      return;
    }

    const copyBtn = e.target.closest('.copy-cmd[data-copy]');
    if (copyBtn) {
      e.preventDefault();
      const cmd = copyBtn.getAttribute('data-copy');
      const tag = copyBtn.querySelector('.copy-cmd-tag');
      copyText(cmd).then(() => {
        copyBtn.classList.add('is-copied');
        if (tag) tag.textContent = 'Скопировано ✓';
        clearTimeout(copyBtn._copyTimer);
        copyBtn._copyTimer = setTimeout(() => {
          copyBtn.classList.remove('is-copied');
          if (tag) tag.textContent = 'Копировать';
        }, 1800);
      });
    }
  });

  if (termClose) termClose.addEventListener('click', closeTermDrawer);
  if (termBackdrop) termBackdrop.addEventListener('click', closeTermDrawer);

  // Lightbox image zoom
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  function openLightbox(src, caption) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    if (lightboxCaption) lightboxCaption.textContent = caption || '';
    lightbox.classList.add('open');
  }

  function closeLightbox() {
    if (!lightbox || !lightboxImg) return;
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
    if (e.key === 'Escape') {
      if (termDrawer && termDrawer.classList.contains('open')) closeTermDrawer();
      if (lightbox && lightbox.classList.contains('open')) closeLightbox();
    }
  });

  // Dynamic architectural SVG dashed lines:
  // 1) СВТ -> Совет O5 (additional direct review line)
  // 2) ОВБ -> СВТ (investigative case & prosecutor handoff)
  function drawServicesExtraLine() {
    const root = document.getElementById('svcTreeRoot');
    const svg = document.getElementById('svcExtraSvg');
    const o5 = document.getElementById('nodeO5');
    const svt = document.getElementById('nodeSvt');
    const ovb = document.getElementById('nodeOvb');
    if (!root || !svg || !o5 || !svt) return;
    if (root.offsetParent === null || window.innerWidth <= 1120) {
      svg.innerHTML = '';
      return;
    }

    const rRoot = root.getBoundingClientRect();
    const rO5 = o5.getBoundingClientRect();
    const rSvt = svt.getBoundingClientRect();
    if (!rRoot.width || !rO5.width || !rSvt.width) return;

    const w = Math.ceil(rRoot.width);
    const h = Math.ceil(rRoot.height);
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.setAttribute('width', w);
    svg.setAttribute('height', h);

    let markup = '';

    // 1. Violet dashed line: СВТ -> Совет O5 along left gutter
    const x1 = Math.round(rSvt.left - rRoot.left);
    const y1 = Math.round(rSvt.top + rSvt.height / 2 - rRoot.top);
    const x2 = Math.round(rO5.left - rRoot.left);
    const y2 = Math.round(rO5.top + rO5.height / 2 - rRoot.top);
    const gutterX = Math.max(8, x1 - 20);
    const labelX = Math.round((gutterX + x2) / 2);

    markup +=
      `<path d="M ${x1} ${y1} L ${gutterX} ${y1} L ${gutterX} ${y2} L ${x2 - 6} ${y2}" fill="none" stroke="rgba(192,132,252,0.82)" stroke-width="1.4" stroke-dasharray="5 4" />` +
      `<circle cx="${x1}" cy="${y1}" r="2.8" fill="#c084fc" />` +
      `<polygon points="${x2 - 1},${y2} ${x2 - 8},${y2 - 3.6} ${x2 - 8},${y2 + 3.6}" fill="#c084fc" />` +
      `<text x="${labelX}" y="${y2 - 7}" text-anchor="middle" fill="rgba(216,180,254,0.92)" font-family="IBM Plex Mono, monospace" font-size="9.5" letter-spacing="0.4">ДОП. ЛИНИЯ К O5</text>`;

    // 2. Crimson dashed line: ОВБ -> СВТ (handoff of cases & investigator-prosecutor)
    if (ovb) {
      const rOvb = ovb.getBoundingClientRect();
      if (rOvb.width && rOvb.left > rSvt.right + 4 && rSvt.top > rOvb.bottom - 12) {
        const ox1 = Math.round(rOvb.left + rOvb.width / 2 - rRoot.left);
        const oy1 = Math.round(rOvb.bottom - rRoot.top);
        const ox2 = Math.round(rSvt.right - rRoot.left);
        const oy2 = Math.round(rSvt.top + rSvt.height / 2 - rRoot.top);

        markup +=
          `<path d="M ${ox1} ${oy1} L ${ox1} ${oy2} L ${ox2 + 6} ${oy2}" fill="none" stroke="rgba(248,113,113,0.82)" stroke-width="1.35" stroke-dasharray="4 3.5" />` +
          `<circle cx="${ox1}" cy="${oy1}" r="2.6" fill="#f87171" />` +
          `<polygon points="${ox2 + 1},${oy2} ${ox2 + 8},${oy2 - 3.4} ${ox2 + 8},${oy2 + 3.4}" fill="#f87171" />` +
          `<text x="${ox1}" y="${oy2 + 15}" text-anchor="middle" fill="rgba(252,165,165,0.92)" font-family="IBM Plex Mono, monospace" font-size="8.6" letter-spacing="0.3">ДЕЛА И ПРОКУРОР</text>`;
      }
    }

    svg.innerHTML = markup;
  }

  window.addEventListener('resize', () => {
    window.requestAnimationFrame(drawServicesExtraLine);
  }, { passive: true });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => window.requestAnimationFrame(drawServicesExtraLine));
  }

  renderRoute(getRouteFromHash(), false);
})();
