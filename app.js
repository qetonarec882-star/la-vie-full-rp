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
    'lore/classification': 'Правило коробки и система S7-APCS — La vie Full RP',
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
  // PROJECT «NISORIOS» CINEMATIC STORYBOOK VIEWER
  // =========================================================================
  document.querySelectorAll('[data-story]').forEach(root => {
    const tabs = Array.from(root.querySelectorAll('.story-tab[data-story-idx]'));
    const chapters = Array.from(root.querySelectorAll('.story-chapter[data-chapter-idx]'));
    const prevBtn = root.querySelector('[data-story-prev]');
    const nextBtn = root.querySelector('[data-story-next]');
    const counter = root.querySelector('[data-story-counter]');
    let current = 0;

    function goTo(idx) {
      if (idx < 0 || idx >= tabs.length) return;
      current = idx;
      tabs.forEach((t, i) => {
        t.classList.toggle('active', i === current);
        t.setAttribute('aria-selected', i === current ? 'true' : 'false');
      });
      chapters.forEach((c, i) => {
        c.classList.toggle('active', i === current);
      });
      if (prevBtn) prevBtn.disabled = current === 0;
      if (nextBtn) nextBtn.disabled = current === tabs.length - 1;
      if (counter) counter.textContent = 'Глава ' + (current + 1) + ' из ' + tabs.length;
    }

    tabs.forEach((t, i) => t.addEventListener('click', () => goTo(i)));
    if (prevBtn) prevBtn.addEventListener('click', () => goTo(current - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goTo(current + 1));
    goTo(0);
  });

  // =========================================================================
  // S7-APCS INTERACTIVE ИПУ REFERENCE MATRIX
  // =========================================================================
  document.querySelectorAll('[data-ipu]').forEach(root => {
    const RISKS = {
      A: {
        name: 'A — Практически неизбежное событие',
        desc: 'ОУС не дают полной гарантии сдерживания либо требуют огромных сил и техники. Малейший сбой или халатность приводят к прорыву.'
      },
      B: {
        name: 'B — Крайне вероятное событие',
        desc: 'Сложное содержание со значительными ресурсами; возможны непредвиденные ситуации, а сбои оборудования ведут к нарушению ОУС.'
      },
      C: {
        name: 'C — Вероятное событие',
        desc: 'Средний риск прорыва: объект стабильно удерживается по регламенту, но ошибки персонала или отказы систем быстро создают угрозу.'
      },
      D: {
        name: 'D — Маловероятное событие',
        desc: 'Простое содержание с минимумом персонала и техники. К нарушению ОУС способны привести только серьёзные форс-мажоры.'
      },
      E: {
        name: 'E — Крайне маловероятное событие',
        desc: 'Обычное хранение в подготовленной ячейке или сейфе с минимальным либо отсутствующим контролем со стороны персонала.'
      }
    };

    const SCALES = {
      '5': { name: '5 — Локальный масштаб', desc: 'Последствия до приезда сил реагирования ограничиваются камерой, помещением или одним человеком.' },
      '4': { name: '4 — Масштаб комплекса', desc: 'При прорыве под угрозой оказывается сектор, Зона или ближайшие окрестности объекта.' },
      '3': { name: '3 — Масштаб города', desc: 'Воздействие успевает затронуть крупный район, город или большое число гражданских.' },
      '2': { name: '2 — Региональный масштаб', desc: 'Крупная катастрофа в масштабах региона или страны, требующая мобилизации МОГ и жёсткого прикрытия.' }
    };

    const SPECIALS = {
      K1: {
        kicker: 'Масштаб 1 класса · Угроза конца света',
        title: 'Сценарий класса K',
        color: '#ff3355',
        rgb: '255, 51, 85',
        desc: 'По правилам S7-APCS, если нарушение ОУС способно запустить глобальную катастрофу 1 класса, координаты вроде A1 или E1 не ставят — вместо них сразу прописывают конкретный код сценария (XK, CK, ZK, NK, GH, SK).',
        meta: [
          '<strong>Рекомендуемый класс:</strong> Кетер или Аполлион (при неизбежности прорыва)',
          '<strong>Приоритет реагирования:</strong> прямой контроль Совета O5 и ОТУР'
        ]
      },
      EEE: {
        kicker: 'Особый код ИПУ · Зелёная зона',
        title: 'EEE — Прорыв исключён',
        color: '#46d88b',
        rgb: '70, 216, 139',
        desc: 'Вероятность нарушения особых условий содержания полностью исключена. Применяется для самых надёжных объектов класса «Безопасный», а также для нейтрализованных аномалий.',
        meta: [
          '<strong>Соответствующий класс:</strong> Безопасный или Нейтрализованный',
          '<strong>Режим:</strong> стандартное архивное или сейфовое хранение'
        ]
      },
      T: {
        kicker: 'Особый код ИПУ · Служебный объект',
        title: 'T — Таумиэль без угрозы',
        color: '#64b2ff',
        rgb: '100, 178, 255',
        desc: 'Ставится объектам класса «Таумиэль», которые сами по себе не представляют опасности и используются Фондом для сдерживания других SCP или защиты мира.',
        meta: [
          '<strong>Соответствующий класс:</strong> Таумиэль (Thaumiel)',
          '<strong>Допуск:</strong> строго ограничен, обычно Уровень 5 (Совет O5)'
        ]
      },
      C_BAR: {
        kicker: 'Особый код ИПУ · Без камеры',
        title: 'Ȼ — Содержание невозможно / не ведётся',
        color: '#b888f5',
        rgb: '184, 136, 245',
        desc: 'Присваивается аномалиям со статусом «не содержится» и объектам класса «Архонт», которые Фонд сознательно оставляет на свободе, ограничиваясь наблюдением и прикрытием.',
        meta: [
          '<strong>Соответствующий класс:</strong> Архонт или Тикондерога',
          '<strong>Основные службы:</strong> Научная служба, ОВС и Отдел дезинформации'
        ]
      },
      AAA: {
        kicker: 'Особый код ИПУ · Максимальная тревога',
        title: 'AAA — Нарушение неизбежно',
        color: '#ff3355',
        rgb: '255, 51, 85',
        desc: 'Нарушение ОУС неизбежно при любых доступных мерах сдерживания. Обязательно выставляется всем объектам класса «Аполлион», а также Кетеру, чьи условия содержания признаны неэффективными.',
        meta: [
          '<strong>Соответствующий класс:</strong> Аполлион (обязательно) или критический Кетер',
          '<strong>Режим:</strong> чрезвычайные протоколы Совета O5 и МСФ'
        ]
      },
      UNK: {
        kicker: 'Особый код ИПУ · Требуется изучение',
        title: '? — Недостаточно данных',
        color: '#a6a6a6',
        rgb: '166, 166, 166',
        desc: 'Временное обозначение для только что обнаруженных или плохо изученных аномалий, по которым ещё нельзя достоверно оценить риск и масштаб прорыва.',
        meta: [
          '<strong>Статус:</strong> предварительное содержание, усиленная осторожность',
          '<strong>Задача смены:</strong> сбор данных для перевода в основную сетку ИПУ'
        ]
      }
    };

    const ZONE_INFO = {
      'zone-green': { label: 'Зелёная зона · Рекомендуется «Безопасный»', color: '#46d88b', rgb: '70, 216, 139' },
      'zone-amber': { label: 'Жёлтая зона · Рекомендуется не ниже «Евклида»', color: '#ebb347', rgb: '235, 179, 71' },
      'zone-red':   { label: 'Красная зона · Рекомендуется не ниже «Кетера»', color: '#ea5555', rgb: '234, 85, 85' }
    };

    const buttons = root.querySelectorAll('[data-ipu-code]');
    const detail = root.querySelector('[data-ipu-detail]');
    const elKicker = root.querySelector('[data-ipu-kicker]');
    const elTitle = root.querySelector('[data-ipu-title]');
    const elDesc = root.querySelector('[data-ipu-desc]');
    const elMeta = root.querySelector('[data-ipu-meta]');

    function selectCell(btn) {
      const code = btn.getAttribute('data-ipu-code');
      buttons.forEach(b => b.classList.toggle('active', b === btn));

      if (SPECIALS[code]) {
        const sp = SPECIALS[code];
        if (detail) {
          detail.style.setProperty('--det-color', sp.color);
          detail.style.setProperty('--det-rgb', sp.rgb);
        }
        if (elKicker) elKicker.textContent = sp.kicker;
        if (elTitle) elTitle.textContent = sp.title;
        if (elDesc) elDesc.textContent = sp.desc;
        if (elMeta) elMeta.innerHTML = sp.meta.map(m => `<div>${m}</div>`).join('');
        return;
      }

      const letter = code.charAt(0);
      const num = code.charAt(1);
      const risk = RISKS[letter];
      const scale = SCALES[num];
      const zoneClass = btn.classList.contains('zone-red')
        ? 'zone-red'
        : (btn.classList.contains('zone-amber') ? 'zone-amber' : 'zone-green');
      const z = ZONE_INFO[zoneClass];

      if (detail) {
        detail.style.setProperty('--det-color', z.color);
        detail.style.setProperty('--det-rgb', z.rgb);
      }
      if (elKicker) elKicker.textContent = z.label;
      if (elTitle) elTitle.textContent = `ИПУ · ${code}`;
      if (elDesc) elDesc.textContent = `${risk.desc} ${scale.desc}`;
      if (elMeta) {
        elMeta.innerHTML =
          `<div><strong>Риск нарушения ОУС:</strong> ${risk.name}</div>` +
          `<div><strong>Масштаб последствий:</strong> ${scale.name}</div>`;
      }
    }

    buttons.forEach(btn => btn.addEventListener('click', () => selectCell(btn)));
    const initial = root.querySelector('[data-ipu-code].active') || buttons[0];
    if (initial) selectCell(initial);
  });

  // =========================================================================
  // INTERACTIVE HORIZONTAL SCALES (VEDIST 6-LEVEL BAR)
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
