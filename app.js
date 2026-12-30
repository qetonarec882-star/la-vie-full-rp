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
  // INTERACTIVE KAO CONSTRUCTOR (КАОМ / КАОНМ + SUBTYPES + 5 INDEX SCALES)
  // =========================================================================
  document.querySelectorAll('[data-kao-builder]').forEach(builder => {
    const SUBTYPES = {
      M: [
        { code: 'Б', name: 'Биогенный (Б)', desc: 'живой организм или гуманоидное существо' },
        { code: 'А', name: 'Артефактный (А)', desc: 'неодушевлённый предмет, механизм или вещество' },
        { code: 'Л', name: 'Локационный (Л)', desc: 'недвижимая аномальная зона или сооружение' }
      ],
      NM: [
        { code: 'И', name: 'Инфокогнитивный (И)', desc: 'инфоугроза, меметический или антимеметический феномен' },
        { code: 'П', name: 'Пространственно-темпоральный (П)', desc: 'разлом метрики, временная петля или сдвиг причинности' },
        { code: 'Э', name: 'Полевой / Энергетический (Э)', desc: 'сигнал, частота, бестелесная сущность или сбой уровня Юма' }
      ]
    };

    const LABELS = {
      danger:  ['', 'О-1 · Инертный', 'О-2 · Травматичный', 'О-3 · Летальный', 'О-4 · Массово-летальный', 'О-5 · Экзистенциальный'],
      escape:  ['', 'П-1 · Статичный', 'П-2 · Ситуативный', 'П-3 · Активный', 'П-4 · Прорывной', 'П-5 · Неудержимый'],
      expose:  ['', 'Р-1 · Внутренний (Тёмный)', 'Р-2 · Периметровый (Влам)', 'Р-3 · Муниципальный (Кенек)', 'Р-4 · Региональный (Экхи)', 'Р-5 · Глобальный (Амита)'],
      utility: ['', 'Ц-1 · Нулевая', 'Ц-2 · Познавательная', 'Ц-3 · Техническая', 'Ц-4 · Стратегическая', 'Ц-5 · Ключевая (Таумиэль)'],
      contain: ['', 'С-1 · Стандартный', 'С-2 · Регламентный', 'С-3 · Усиленный', 'С-4 · Экстремальный', 'С-5 · Невозможный']
    };

    const SEG_COLORS = {
      1: { hex: '#46d88b', rgb: '70, 216, 139' },
      2: { hex: '#86b6e8', rgb: '134, 182, 232' },
      3: { hex: '#ebb347', rgb: '235, 179, 71' },
      4: { hex: '#ea7b3e', rgb: '234, 123, 62' },
      5: { hex: '#ea5555', rgb: '234, 85, 85' }
    };

    const PRESETS = {
      scp173:   { mode: 'M',  sub: 'А', danger: 3, escape: 3, expose: 2, utility: 1, contain: 3 },
      scp999:   { mode: 'M',  sub: 'Б', danger: 1, escape: 1, expose: 1, utility: 4, contain: 1 },
      scp106:   { mode: 'M',  sub: 'Б', danger: 4, escape: 4, expose: 3, utility: 1, contain: 4 },
      infohaz:  { mode: 'NM', sub: 'И', danger: 4, escape: 5, expose: 5, utility: 1, contain: 4 },
      thaumiel: { mode: 'M',  sub: 'А', danger: 2, escape: 1, expose: 2, utility: 5, contain: 2 },
      archon:   { mode: 'NM', sub: 'П', danger: 2, escape: 2, expose: 3, utility: 4, contain: 5 }
    };

    const state = { mode: 'M', sub: 'А', danger: 3, escape: 3, expose: 2, utility: 1, contain: 3 };

    const modeBtns = builder.querySelectorAll('[data-kao-mode]');
    const presetBtns = builder.querySelectorAll('[data-kao-preset]');
    const subWrap = builder.querySelector('[data-kao-subtypes]');
    const scaleRows = builder.querySelectorAll('[data-kao-scale]');
    const resPanel = builder.querySelector('.kao-result');
    const elKicker = builder.querySelector('[data-kao-kicker]');
    const elClass = builder.querySelector('[data-kao-class]');
    const elCode = builder.querySelector('[data-kao-code]');
    const elSummary = builder.querySelector('[data-kao-summary]');
    const elDirs = builder.querySelector('[data-kao-directives]');

    function renderSubtypes() {
      if (!subWrap) return;
      const list = SUBTYPES[state.mode];
      if (!list.some(item => item.code === state.sub)) {
        state.sub = list[0].code;
      }
      subWrap.innerHTML = '<span class="kao-preset-label">Подтип природы:</span>';
      list.forEach(item => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'kao-sub-btn' + (item.code === state.sub ? ' active' : '');
        btn.textContent = item.name;
        btn.addEventListener('click', () => {
          state.sub = item.code;
          renderUI();
        });
        subWrap.appendChild(btn);
      });
    }

    function computeKAO() {
      const isMat = state.mode === 'M';
      const branch = isMat ? 'КАОМ' : 'КАОНМ';
      const suffix = isMat ? '-М' : '-НМ';
      const subObj = (SUBTYPES[state.mode].find(x => x.code === state.sub) || SUBTYPES[state.mode][0]);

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
        reason = `Невозможное сдерживание (С-5) в сочетании с критической угрозой (О-${state.danger} / Р-${state.expose}): ${subObj.desc} выходит за пределы возможностей земного Фонда и несёт риск сценария класса K.`;
      } else if (state.utility === 5 && state.contain <= 3 && state.escape <= 2) {
        baseClass = 'Thaumiel';
        ruName = 'Таумиэль';
        color = '#64b2ff';
        rgb = '100, 178, 255';
        reason = `Ключевая ценность (Ц-5) при управляемом содержании (С-${state.contain}): ${subObj.desc} задействуется Фондом как инструмент сдерживания других аномалий или стратегический резерв.`;
      } else if (!isMat && state.contain === 5 && state.danger <= 2 && state.utility >= 3) {
        baseClass = 'Archon';
        ruName = 'Архонт';
        color = '#b888f5';
        rgb = '184, 136, 245';
        reason = `Нематериальный феномен (${subObj.desc}), попытка принудительно подавить который разрушит привычную реальность сильнее, чем скрытое наблюдение за ним.`;
      } else if (state.contain >= 4 || state.escape >= 4) {
        baseClass = 'Keter';
        ruName = 'Кетер';
        color = '#ea5555';
        rgb = '234, 85, 85';
        reason = `Прорывной профиль (П-${state.escape}, С-${state.contain}): ${subObj.desc} требует активного инженерного или информационного подавления и постоянной готовности сил реагирования.`;
      } else if (state.contain >= 2 || state.escape >= 2 || state.danger >= 3) {
        baseClass = 'Euclid';
        ruName = 'Евклид';
        color = '#ebb347';
        rgb = '235, 179, 71';
        reason = `Автономный или не до конца предсказуемый профиль (С-${state.contain}, П-${state.escape}): ${subObj.desc} удерживается при строгом соблюдении регламента и регулярных проверках.`;
      } else {
        baseClass = 'Safe';
        ruName = 'Безопасный';
        color = '#46d88b';
        rgb = '70, 216, 139';
        reason = `Статичный и контролируемый профиль (С-1, П-1): ${subObj.desc} не нарушает границ хранения без внешнего вмешательства.`;
      }

      // Services & clearance recommendation
      let clearance = 'Уровень 1–2';
      let services = isMat
        ? 'Служба безопасности (СБ), Научная служба'
        : 'Научная служба, УЗИБ (информационная изоляция)';

      if (baseClass === 'Apollyon' || baseClass === 'Thaumiel' || state.expose === 5) {
        clearance = 'Уровень 5 (Совет O5 / МСФ)';
        services = 'Прямой надзор Совета O5, ОТУР, Отдел дезинформации и особые МОГ вне ТУМОГ';
      } else if (baseClass === 'Keter' || state.danger >= 4 || state.expose >= 4) {
        clearance = 'Уровень 3–4';
        services = isMat
          ? 'Усиленный контур СБ, Инженерная служба, ТУМОГ и МОГ' + (state.expose >= 3 ? ', ОВС и дезинформация' : '')
          : 'УЗИБ, Отдел дезинформации, Научная служба и профильные МОГ через ТУМОГ';
      } else if (baseClass === 'Euclid') {
        clearance = 'Уровень 2–3';
        services = isMat
          ? 'СБ комплекса, Научная и Инженерная службы' + (state.expose >= 3 ? ', ОВС' : '')
          : 'Научная служба, УЗИБ, Медицинская служба (амнезиаки и психконтроль)';
      }

      const fullCode = `${branch}-${state.sub} · ${baseClass.toUpperCase()}${suffix} · [О${state.danger} / П${state.escape} / Р${state.expose} / Ц${state.utility} / С${state.contain}]`;

      if (resPanel) {
        resPanel.style.setProperty('--res-color', color);
        resPanel.style.setProperty('--res-rgb', rgb);
      }
      if (elKicker) elKicker.textContent = `${branch}-${state.sub} · ${ruName} · ${subObj.name}`;
      if (elClass) elClass.textContent = `${baseClass}${suffix}`;
      if (elCode) elCode.textContent = fullCode;
      if (elSummary) elSummary.textContent = reason;
      if (elDirs) {
        elDirs.innerHTML =
          `<div><strong>Допуск к материалам:</strong> ${clearance}</div>` +
          `<div><strong>Профильные службы:</strong> ${services}</div>` +
          `<div><strong>Матрица шифра:</strong> О — опасность · П — побег · Р — раскрытие · Ц — ценность · С — сдерживание</div>`;
      }
    }

    function renderUI() {
      modeBtns.forEach(b => b.classList.toggle('active', b.getAttribute('data-kao-mode') === state.mode));
      renderSubtypes();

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
