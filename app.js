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
  // INTERACTIVE KAO CONSTRUCTOR (КАОМ / КАОНМ + 5 PARAMETERS)
  // =========================================================================
  document.querySelectorAll('[data-kao-builder]').forEach(builder => {
    const LABELS = {
      danger:  ['', '1 · Минимальный', '2 · Умеренный', '3 · Высокий', '4 · Смертельный', '5 · Критический'],
      escape:  ['', '1 · Нулевой', '2 · Низкий', '3 · Средний', '4 · Высокий', '5 · Неизбежный'],
      expose:  ['', '1 · Локальный', '2 · Секторный', '3 · Городской', '4 · Региональный', '5 · Глобальный'],
      utility: ['', '1 · Отсутствует', '2 · Научная', '3 · Прикладная', '4 · Стратегическая', '5 · Ключевая'],
      contain: ['', '1 · Базовая камера', '2 · Спецпротокол', '3 · Усиленный контур', '4 · Постоянное подавление', '5 · Невозможно']
    };

    const SEG_COLORS = {
      1: { hex: '#46d88b', rgb: '70, 216, 139' },
      2: { hex: '#86b6e8', rgb: '134, 182, 232' },
      3: { hex: '#ebb347', rgb: '235, 179, 71' },
      4: { hex: '#ea7b3e', rgb: '234, 123, 62' },
      5: { hex: '#ea5555', rgb: '234, 85, 85' }
    };

    const PRESETS = {
      scp173:   { mode: 'M',  danger: 4, escape: 3, expose: 2, utility: 1, contain: 3 },
      scp999:   { mode: 'M',  danger: 1, escape: 1, expose: 1, utility: 4, contain: 1 },
      infohaz:  { mode: 'NM', danger: 4, escape: 5, expose: 5, utility: 1, contain: 4 },
      thaumiel: { mode: 'M',  danger: 2, escape: 1, expose: 2, utility: 5, contain: 2 },
      apollyon: { mode: 'NM', danger: 5, escape: 5, expose: 5, utility: 1, contain: 5 }
    };

    const state = { mode: 'M', danger: 4, escape: 3, expose: 2, utility: 1, contain: 3 };

    const modeBtns = builder.querySelectorAll('[data-kao-mode]');
    const presetBtns = builder.querySelectorAll('[data-kao-preset]');
    const scaleRows = builder.querySelectorAll('[data-kao-scale]');
    const resPanel = builder.querySelector('.kao-result');
    const elKicker = builder.querySelector('[data-kao-kicker]');
    const elClass = builder.querySelector('[data-kao-class]');
    const elCode = builder.querySelector('[data-kao-code]');
    const elSummary = builder.querySelector('[data-kao-summary]');
    const elDirs = builder.querySelector('[data-kao-directives]');

    function computeKAO() {
      const isMat = state.mode === 'M';
      const branch = isMat ? 'КАОМ' : 'КАОНМ';
      const suffix = isMat ? '-М' : '-НМ';
      const natureWord = isMat ? 'материальный объект' : 'нематериальный феномен';

      let baseClass = 'Safe';
      let ruName = 'Безопасный';
      let color = '#46d88b';
      let rgb = '70, 216, 139';
      let reason = '';

      if (state.contain === 5 && (state.danger >= 4 || state.expose >= 4)) {
        baseClass = 'Apollyon';
        ruName = 'Аполлион';
        color = '#ff3355';
        rgb = '255, 51, 85';
        reason = `Сдерживание невозможно (5/5) при критической угрозе — ${natureWord} выходит из-под любого контроля и угрожает стабильности мира.`;
      } else if (state.utility === 5 && state.contain <= 3 && state.escape <= 2) {
        baseClass = 'Thaumiel';
        ruName = 'Таумиэль';
        color = '#64b2ff';
        rgb = '100, 178, 255';
        reason = `Исключительная стратегическая полезность (5/5) при контролируемом содержании — Фонд применяет этот ${natureWord} для удержания других аномалий или защиты человечества.`;
      } else if (!isMat && state.contain === 5 && state.danger <= 2 && state.utility >= 3) {
        baseClass = 'Archon';
        ruName = 'Архонт';
        color = '#b888f5';
        rgb = '184, 136, 245';
        reason = `Нематериальный феномен, попытка подавить который принесёт больше вреда реальности, чем его скрытое наблюдение на свободе.`;
      } else if (state.contain >= 4 || state.escape >= 4) {
        baseClass = 'Keter';
        ruName = 'Кетер';
        color = '#ea5555';
        rgb = '234, 85, 85';
        reason = `Высокий риск побега (${state.escape}/5) и тяжёлое сдерживание (${state.contain}/5) — ${natureWord} требует непрерывного контроля и готовности к прорыву.`;
      } else if (state.contain >= 2 || state.escape >= 2 || state.danger >= 3) {
        baseClass = 'Euclid';
        ruName = 'Евклид';
        color = '#ebb347';
        rgb = '235, 179, 71';
        reason = `Умеренно непредсказуемый ${natureWord}: требует отдельных протоколов содержания (${state.contain}/5) и регулярного надзора охраны и учёных.`;
      } else {
        baseClass = 'Safe';
        ruName = 'Безопасный';
        color = '#46d88b';
        rgb = '70, 216, 139';
        reason = `Низкая сложность сдерживания (${state.contain}/5) и минимальный риск побега (${state.escape}/5) — ${natureWord} стабилен в базовых условиях хранения.`;
      }

      // Clearance & Response contour
      const maxThreat = Math.max(state.danger, state.escape, state.expose, state.contain);
      let clearance = 'Уровень 1–2';
      let response = 'Дежурный состав СБ и Научная служба комплекса';
      if (baseClass === 'Apollyon' || baseClass === 'Thaumiel' || state.expose === 5) {
        clearance = 'Уровень 5 (Совет O5 / МСФ)';
        response = 'Прямой контроль Совета O5, ОТУР и особые подразделения вне ТУМОГ';
      } else if (baseClass === 'Keter' || maxThreat >= 4) {
        clearance = 'Уровень 3–4';
        response = 'Усиленный периметр СБ, немедленная координация через ТУМОГ и МОГ';
      } else if (baseClass === 'Euclid') {
        clearance = 'Уровень 2–3';
        response = 'Плановая охрана СБ и прикрытие Отдела дезинформации при утечке';
      }

      const codeStr = `${branch} · ${baseClass.toUpperCase()}${suffix} · [О${state.danger} / П${state.escape} / Р${state.expose} / Ц${state.utility} / С${state.contain}]`;

      if (resPanel) {
        resPanel.style.setProperty('--res-color', color);
        resPanel.style.setProperty('--res-rgb', rgb);
      }
      if (elKicker) elKicker.textContent = `${branch} · ${ruName} (${isMat ? 'Материальный' : 'Нематериальный'})`;
      if (elClass) elClass.textContent = `${baseClass}${suffix}`;
      if (elCode) elCode.textContent = codeStr;
      if (elSummary) elSummary.textContent = reason;
      if (elDirs) {
        elDirs.innerHTML =
          `<div><strong>Рекомендуемый допуск:</strong> ${clearance}</div>` +
          `<div><strong>Контур реагирования:</strong> ${response}</div>` +
          `<div><strong>Расшифровка шифра:</strong> О — опасность, П — побег, Р — раскрытие, Ц — полезность, С — сдерживание</div>`;
      }
    }

    function renderUI() {
      modeBtns.forEach(b => b.classList.toggle('active', b.getAttribute('data-kao-mode') === state.mode));

      scaleRows.forEach(row => {
        const key = row.getAttribute('data-kao-scale');
        const val = state[key];
        const valEl = row.querySelector('.kao-scale-val');
        if (valEl) valEl.textContent = LABELS[key][val];

        const col = SEG_COLORS[val];
        row.querySelectorAll('.kao-seg').forEach(seg => {
          const n = parseInt(seg.getAttribute('data-val'), 10);
          const isFilled = n <= val;
          seg.classList.toggle('filled', isFilled);
          seg.classList.toggle('current', n === val);
          seg.style.setProperty('--seg-color', col.hex);
          seg.style.setProperty('--seg-rgb', col.rgb);
        });
      });

      computeKAO();
    }

    modeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        state.mode = btn.getAttribute('data-kao-mode');
        renderUI();
      });
    });

    scaleRows.forEach(row => {
      const key = row.getAttribute('data-kao-scale');
      row.querySelectorAll('.kao-seg').forEach(seg => {
        seg.addEventListener('click', () => {
          state[key] = parseInt(seg.getAttribute('data-val'), 10);
          renderUI();
        });
      });
    });

    presetBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const p = PRESETS[btn.getAttribute('data-kao-preset')];
        if (!p) return;
        Object.assign(state, p);
        renderUI();
      });
    });

    renderUI();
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
