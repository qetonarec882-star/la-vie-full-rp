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
    'lore/classification': 'Классификация КАО и правило коробки — La vie Full RP',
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
  // INTERACTIVE KAO CONSTRUCTOR (КАОМ / КАОНМ + SUBTYPES + FLAGS + 5 SCALES)
  // =========================================================================
  document.querySelectorAll('[data-kao-builder]').forEach(builder => {
    const SUBTYPES = {
      M: [
        { code: 'Б', name: 'Живой (Б)', desc: 'живое существо или разумный гуманоид' },
        { code: 'А', name: 'Предмет (А)', desc: 'вещь, статуя, механизм или вещество' },
        { code: 'Л', name: 'Место (Л)', desc: 'здание или аномальный участок земли' }
      ],
      NM: [
        { code: 'И', name: 'Информационный (И)', desc: 'опасный текст, образ, звук или вирус в сетях' },
        { code: 'П', name: 'Пространство и время (П)', desc: 'портал, карманное измерение или сбой времени' },
        { code: 'Э', name: 'Поле и энергия (Э)', desc: 'радиосигнал, излучение или бестелесная сущность' }
      ]
    };

    const LABELS = {
      danger:  ['', 'О-1 · Безвредный', 'О-2 · Опасный', 'О-3 · Смертельный', 'О-4 · Массовый', 'О-5 · Глобальный'],
      escape:  ['', 'П-1 · Пассивный', 'П-2 · Случайный', 'П-3 · Активный', 'П-4 · Агрессивный', 'П-5 · Неконтролируемый'],
      expose:  ['', 'Р-1 · Скрытый', 'Р-2 · Локальный', 'Р-3 · Городской', 'Р-4 · Региональный', 'Р-5 · Мировой'],
      utility: ['', 'Ц-1 · Бесполезный', 'Ц-2 · Научный', 'Ц-3 · Прикладной', 'Ц-4 · Стратегический', 'Ц-5 · Ключевой'],
      contain: ['', 'С-1 · Простая', 'С-2 · Стандартная', 'С-3 · Усиленная', 'С-4 · Тяжёлая', 'С-5 · Невозможная']
    };

    const SEG_COLORS = {
      1: { hex: '#46d88b', rgb: '70, 216, 139' },
      2: { hex: '#86b6e8', rgb: '134, 182, 232' },
      3: { hex: '#ebb347', rgb: '235, 179, 71' },
      4: { hex: '#ea7b3e', rgb: '234, 123, 62' },
      5: { hex: '#ea5555', rgb: '234, 85, 85' }
    };

    const PRESETS = {
      scp173:   { mode: 'M',  sub: 'А', mixed: false, noContain: false, danger: 3, escape: 3, expose: 2, utility: 1, contain: 3 },
      scp999:   { mode: 'M',  sub: 'Б', mixed: false, noContain: false, danger: 1, escape: 1, expose: 1, utility: 4, contain: 1 },
      nuke:     { mode: 'M',  sub: 'А', mixed: false, noContain: false, danger: 5, escape: 1, expose: 2, utility: 1, contain: 1 },
      scp106:   { mode: 'M',  sub: 'Б', mixed: true,  noContain: false, danger: 4, escape: 4, expose: 3, utility: 1, contain: 4 },
      infohaz:  { mode: 'NM', sub: 'И', mixed: false, noContain: false, danger: 4, escape: 5, expose: 5, utility: 1, contain: 4 },
      thaumiel: { mode: 'M',  sub: 'А', mixed: false, noContain: false, danger: 2, escape: 1, expose: 2, utility: 5, contain: 2 },
      archon:   { mode: 'NM', sub: 'П', mixed: false, noContain: true,  danger: 2, escape: 2, expose: 3, utility: 3, contain: 4 },
      apollyon: { mode: 'NM', sub: 'Э', mixed: false, noContain: false, danger: 5, escape: 5, expose: 5, utility: 1, contain: 5 }
    };

    const state = {
      mode: 'M',
      sub: 'А',
      mixed: false,
      noContain: false,
      danger: 3,
      escape: 3,
      expose: 2,
      utility: 1,
      contain: 3
    };

    const modeBtns = builder.querySelectorAll('[data-kao-mode]');
    const presetBtns = builder.querySelectorAll('[data-kao-preset]');
    const flagBtns = builder.querySelectorAll('[data-kao-flag]');
    const subWrap = builder.querySelector('[data-kao-subtypes]');
    const scaleRows = builder.querySelectorAll('[data-kao-scale]');
    const resPanel = builder.querySelector('.kao-result');
    const elKicker = builder.querySelector('[data-kao-kicker]');
    const elClass = builder.querySelector('[data-kao-class]');
    const elCode = builder.querySelector('[data-kao-code]');
    const elSummary = builder.querySelector('[data-kao-summary]');
    const elNote = builder.querySelector('[data-kao-note]');
    const elDirs = builder.querySelector('[data-kao-directives]');

    function renderSubtypes() {
      if (!subWrap) return;
      const list = SUBTYPES[state.mode];
      if (!list.some(item => item.code === state.sub)) {
        state.sub = list[0].code;
      }
      subWrap.innerHTML = '<span class="kao-preset-label">Вид объекта:</span>';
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
      const mixedTag = state.mixed ? '+С' : '';
      const subObj = (SUBTYPES[state.mode].find(x => x.code === state.sub) || SUBTYPES[state.mode][0]);

      let baseClass = 'Safe';
      let ruName = 'Безопасный';
      let color = '#46d88b';
      let rgb = '70, 216, 139';
      let reason = '';
      const notes = [];

      const isApollyon =
        state.contain === 5 &&
        (state.danger === 5 || (state.danger >= 4 && state.expose >= 4) || (state.escape === 5 && state.expose === 5 && state.danger >= 3));

      const canBeThaumiel =
        state.utility === 5 && state.contain <= 3 && state.escape <= 2 && state.danger <= 3;

      if (isApollyon) {
        baseClass = 'Apollyon';
        ruName = 'Аполлион';
        color = '#ff3355';
        rgb = '255, 51, 85';
        reason = `Сдерживание невозможно (С-5), при этом аномалия (${subObj.desc}) несёт прямую угрозу человечеству или краху «Завесы» (О-${state.danger}, Р-${state.expose}).`;
        if (state.noContain) {
          notes.push('Даже при включённой отметке «изоляция опаснее свободы» глобальную катастрофу относят к Аполлиону — оставлять её без попыток остановить нельзя.');
        }
      } else if (state.noContain) {
        baseClass = 'Archon';
        ruName = 'Архонт';
        color = '#b888f5';
        rgb = '184, 136, 245';
        reason = `Попытка изолировать объект (${subObj.desc}) нанесёт миру больше вреда, чем скрытое наблюдение. Фонд сознательно оставляет его без камеры и контролирует обстановку вокруг.`;
        if (state.danger >= 4) {
          notes.push(`Внимание: опасность высокая (О-${state.danger}), но изоляция признана ещё более разрушительной — нужен прямой контроль Совета O5 и ОВС.`);
        }
      } else if (canBeThaumiel) {
        baseClass = 'Thaumiel';
        ruName = 'Таумиэль';
        color = '#64b2ff';
        rgb = '100, 178, 255';
        reason = `Исключительная польза (Ц-5) при надёжном контроле (С-${state.contain}, П-${state.escape}, О-${state.danger}): ${subObj.desc} используется самим Фондом для сдерживания других угроз или защиты человечества.`;
      } else if (state.contain >= 4 || state.escape >= 4) {
        baseClass = 'Keter';
        ruName = 'Кетер';
        color = '#ea5555';
        rgb = '234, 85, 85';
        reason = `Тяжёлое сдерживание (С-${state.contain}) или высокий риск побега (П-${state.escape}): ${subObj.desc} постоянно требует больших ресурсов, спецоборудования и готовности сил реагирования.`;

        if (state.contain === 5) {
          notes.push('Полностью запереть объект нельзя (С-5), но угрозы мгновенной гибели человечества нет — поэтому вместо Аполлиона присвоен Кетер с постоянным перехватом и зачисткой следов.');
        }
        if (state.escape >= 4 && state.contain <= 2) {
          notes.push(`Уточнение по логике шкал: при высоком риске побега (П-${state.escape}) простой камеры (С-${state.contain}) на деле не хватит — класс повышен до Кетера, охрану нужно усилить.`);
        }
        if (state.danger === 1) {
          notes.push('Правило коробки в действии: объект безвреден (О-1), но удержать его крайне трудно — поэтому класс Кетер, а бойцам достаточно нелетального перехвата.');
        }
      } else if (state.contain >= 2 || state.escape >= 2) {
        baseClass = 'Euclid';
        ruName = 'Евклид';
        color = '#ebb347';
        rgb = '235, 179, 71';
        reason = `Нужен постоянный надзор (С-${state.contain}, П-${state.escape}): ${subObj.desc} удаётся держать в изоляции, но любая ошибка персонала или сбой техники может привести к инциденту.`;
        if (state.danger >= 4) {
          notes.push(`Сдерживание управляемое (Евклид), но из-за высокой опасности (О-${state.danger}) любая ошибка смены приведёт к тяжёлым жертвам.`);
        }
      } else {
        baseClass = 'Safe';
        ruName = 'Безопасный';
        color = '#46d88b';
        rgb = '70, 216, 139';
        reason = `Пассивный и понятный объект (П-1, С-1): ${subObj.desc} спокойно находится в хранилище и не нарушает изоляцию без вмешательства человека.`;
        if (state.danger >= 4) {
          notes.push(`Правило коробки в действии: объект смертельно опасен (О-${state.danger}), но сам не двигается (П-1) и надёжно лежит в сейфе (С-1). Класс остаётся Safe, зато доступ строго закрыт.`);
        }
        if (state.expose >= 4) {
          notes.push(`Хранить объект просто (С-1), но он слишком заметен снаружи (Р-${state.expose}) — главную работу здесь ведут ОВС и Отдел дезинформации.`);
        }
      }

      if (state.utility === 5 && baseClass !== 'Thaumiel' && baseClass !== 'Apollyon' && baseClass !== 'Archon') {
        notes.push(`Отказано в статусе Таумиэль: несмотря на ключевую пользу (Ц-5), объект пока слишком ненадёжен или опасен (О-${state.danger}, П-${state.escape}, С-${state.contain}).`);
      }

      if (state.mixed) {
        notes.push(
          isMat
            ? 'Пометка +С (смешанный тип): у материального объекта есть дополнительный нематериальный эффект — кроме замков и СБ нужна защита УЗИБ.'
            : 'Пометка +С (смешанный тип): нематериальное явление связано с физическим носителем или местом — кроме УЗИБ нужна охрана СБ на земле.'
        );
      }

      // Clearance level driven logically by class + danger + exposure
      let clearance = 'Уровень 1–2 (базовый рабочий допуск)';
      if (baseClass === 'Apollyon' || baseClass === 'Thaumiel' || state.danger === 5 || state.expose === 5) {
        clearance = 'Уровень 5 (Совет O5, при угрозе класса K — уведомление МСФ)';
      } else if (baseClass === 'Archon' || baseClass === 'Keter' || state.danger === 4 || state.expose === 4) {
        clearance = 'Уровень 3–4 (старший состав и дирекция комплекса)';
      } else if (baseClass === 'Euclid' || state.danger === 3 || state.expose === 3 || state.utility >= 4) {
        clearance = 'Уровень 2–3 (основной штат и старшие специалисты)';
      }

      // Services list built dynamically without duplicates
      const svcList = ['Научная служба'];
      if (isMat || state.mixed) svcList.push('Служба безопасности (СБ)');
      if (!isMat || state.mixed) svcList.push('УЗИБ');
      if (state.contain >= 3 && (isMat || state.mixed)) svcList.push('Инженерно-техническая служба');
      if ((state.escape >= 4 || state.contain >= 4) && baseClass !== 'Archon') {
        svcList.push(state.sub === 'Б' && state.danger >= 3 ? 'ТУМОГ и МОГ (Бета-7 / Эпсилон-11)' : 'ТУМОГ и дежурные МОГ');
      }
      if (state.danger >= 2 && (state.sub === 'Б' || state.sub === 'И' || state.mixed)) {
        svcList.push('Медицинская служба');
      }
      if (state.expose >= 3 || baseClass === 'Archon') {
        svcList.push('ОВС и Отдел дезинформации');
      }
      if (baseClass === 'Apollyon' || baseClass === 'Thaumiel') {
        svcList.push('прямой контроль Совета O5 и ОТУР');
      }

      const fullCode = `${branch}-${state.sub}${mixedTag} · ${baseClass.toUpperCase()}${suffix} · [О${state.danger} / П${state.escape} / Р${state.expose} / Ц${state.utility} / С${state.contain}]`;

      if (resPanel) {
        resPanel.style.setProperty('--res-color', color);
        resPanel.style.setProperty('--res-rgb', rgb);
      }
      if (elKicker) elKicker.textContent = `${branch}-${state.sub}${mixedTag} · ${ruName} · ${subObj.name}`;
      if (elClass) elClass.textContent = `${baseClass}${suffix}`;
      if (elCode) elCode.textContent = fullCode;
      if (elSummary) elSummary.textContent = reason;
      if (elNote) elNote.textContent = notes.join(' ');
      if (elDirs) {
        elDirs.innerHTML =
          `<div><strong>Нужный допуск:</strong> ${clearance}</div>` +
          `<div><strong>Какие службы работают:</strong> ${svcList.join(', ')}</div>` +
          `<div><strong>Расшифровка цифр:</strong> О — опасность · П — побег · Р — раскрытие · Ц — польза · С — сдерживание</div>`;
      }
    }

    function renderUI() {
      modeBtns.forEach(b => b.classList.toggle('active', b.getAttribute('data-kao-mode') === state.mode));
      flagBtns.forEach(b => {
        const key = b.getAttribute('data-kao-flag');
        const on = !!state[key];
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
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

    flagBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-kao-flag');
        state[key] = !state[key];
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
