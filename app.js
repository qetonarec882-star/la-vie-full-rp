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
    'rules/factions'
  ];

  const ROUTE_TITLES = {
    'about': 'La vie Full RP — О нас',
    'lore': 'Лор сервера — La vie Full RP',
    'lore/scp-foundation': 'SCP Foundation — La vie Full RP',
    'lore/scp-foundation/o4-command': 'Штаб O4: КИР, САР и МОГ — La vie Full RP',
    'lore/scp-foundation/services': 'Службы и отделы Фонда — La vie Full RP',
    'lore/scp-foundation/classification': 'Правило коробки и классификация SCP — La vie Full RP',
    'lore/scp-foundation/site-23': 'Исследовательская Зона Содержания-23 (RUS-Site-23) — La vie Full RP',
    'lore/chaos-insurgency': 'Повстанцы Хаоса — La vie Full RP',
    'rules': 'Правила сервера — La vie Full RP',
    'rules/basic-rp': 'Основные правила сервера — La vie Full RP',
    'rules/admin': 'Правила администрации и ивентологии — La vie Full RP',
    'rules/factions': 'Правила фракций — La vie Full RP'
  };

  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebarBackdrop');
  const burgerBtn = document.getElementById('burgerBtn');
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

  // =========================================================================
  // TOP READING PROGRESS BAR (.scroll-progress)
  // =========================================================================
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

  // =========================================================================
  // HASH ROUTER
  // =========================================================================
  function getRouteFromHash() {
    let raw = (window.location.hash || '#about').replace(/^#\/?/, '').trim();
    if (raw === 'lore/site-23') raw = 'lore/scp-foundation/site-23';
    if (raw === 'lore/classification') raw = 'lore/scp-foundation/classification';
    if (raw === 'lore/o4-command' || raw === 'lore/o4') raw = 'lore/scp-foundation/o4-command';
    return VALID_ROUTES.includes(raw) ? raw : 'about';
  }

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
    'rules/factions': 'rules-factions'
  };

  function navigate(route) {
    if (!VALID_ROUTES.includes(route)) route = 'about';
    if (window.location.hash !== '#' + route) {
      window.location.hash = '#' + route;
    } else {
      renderRoute(route, true);
    }
  }

  function renderRoute(route, shouldScroll) {
    const theme = ROUTE_THEMES[route] || 'about';
    document.body.setAttribute('data-theme', theme);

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
    closeMobileMenu();

    if (shouldScroll) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    scheduleScrollProgress();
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
    if (detailWrap && customAccent && customRgb) {
      detailWrap.style.setProperty('--active-accent', customAccent);
      detailWrap.style.setProperty('--panel-accent-rgb', customRgb);
    }

    panels.forEach(p => {
      p.classList.toggle('active', p.getAttribute('data-panel') === targetId);
    });
    scheduleScrollProgress();
  }

  document.querySelectorAll('[data-dossier]').forEach(container => {
    const triggers = container.querySelectorAll('[data-target]');
    triggers.forEach(el => {
      el.addEventListener('click', () => activateDossierTrigger(container, el));
    });

    const initial = container.querySelector('[data-target].active');
    if (initial) activateDossierTrigger(container, initial);
  });

  // =========================================================================
  // MODE TABS (e.g. Уровни допуска / Правила / Отделы)
  // =========================================================================
  function activateTab(group, btn) {
    if (!group || !btn) return;
    const buttons = group.querySelectorAll('.mode-tab[data-tab-target]');
    const panes = group.querySelectorAll('.tab-pane[data-tab-pane]');
    const id = btn.getAttribute('data-tab-target');

    buttons.forEach(b => {
      const isActive = b === btn;
      b.classList.toggle('active', isActive);
      b.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });
    panes.forEach(p => {
      p.classList.toggle('active', p.getAttribute('data-tab-pane') === id);
    });
    scheduleScrollProgress();
  }

  document.querySelectorAll('[data-tabs]').forEach(group => {
    const buttons = group.querySelectorAll('.mode-tab[data-tab-target]');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => activateTab(group, btn));
    });
  });

  // =========================================================================
  // INTERACTIVE STORYBOOK VIEWER (SAFE NO-OP IF ABSENT)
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
      scheduleScrollProgress();
    }

    tabs.forEach((t, i) => t.addEventListener('click', () => goTo(i)));
    if (prevBtn) prevBtn.addEventListener('click', () => goTo(current - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goTo(current + 1));
    goTo(0);
  });

  // =========================================================================
  // RUSSIAN PLURAL HELPER FOR SEARCH COUNT BADGES
  // =========================================================================
  function pluralRu(n, forms) {
    const abs = Math.abs(n) % 100;
    const n1 = abs % 10;
    if (abs > 10 && abs < 20) return forms[2];
    if (n1 > 1 && n1 < 5) return forms[1];
    if (n1 === 1) return forms[0];
    return forms[2];
  }

  // =========================================================================
  // SEARCH CORPUS NORMALIZATION, SYNONYM EXPANSION & RUSSIAN STEMMING
  // =========================================================================
  function normalizeSearchText(rawText) {
    return (rawText || '')
      .toLowerCase()
      .replace(/ё/g, 'е')
      .replace(/[–—]/g, '-')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function hasToken(text, token) {
    return new RegExp('(^|[^a-zа-я0-9])' + token + '([^a-zа-я0-9]|$)').test(text);
  }

  function buildSearchCorpus(rawText) {
    const text = normalizeSearchText(rawText);
    const extras = [];
    if (hasToken(text, 'wl') || text.includes('вайтлист')) {
      extras.push('вайтлист вайтлиста whitelist wl');
    }
    if (hasToken(text, 'pk') || hasToken(text, 'пк') || text.includes('пермакил')) {
      extras.push('пк pk пермакилл');
    }
    if (hasToken(text, 'mute') || hasToken(text, 'мут')) {
      extras.push('мут mute');
    }
    if (hasToken(text, 'gag') || hasToken(text, 'гаг')) {
      extras.push('гаг gag');
    }
    if (hasToken(text, 'warn') || text.includes('варн') || text.includes('предупрежден')) {
      extras.push('варн warn предупреждение');
    }
    if (text.includes('пермабан') || text.includes('permaban') || text.includes('чс проекта')) {
      extras.push('пермабан пермач permaban чс');
    }
    if (text.includes('demote') || text.includes('изъятие') || text.includes('кик')) {
      extras.push('кик demote job-ban');
    }
    if (hasToken(text, 'кд') || text.includes('кулдаун') || text.includes('таймер')) {
      extras.push('кд кулдаун таймер пауза cooldown');
    }
    if (text.includes('бунт')) {
      extras.push('бунт бунта бунты бунтов восстание');
    }
    if (text.includes('рейд')) {
      extras.push('рейд рейда рейды рейдов штурм');
    }
    if (hasToken(text, 'кир') || text.includes('код изоляц') || text.includes('кодов изоляц')) {
      extras.push('кир код коды изоляции изоляционного реагирования');
    }
    if (hasToken(text, 'сар') || text.includes('автоматического реагирования')) {
      extras.push('сар автоматического реагирования день закрытых дверей предохранитель большой тостер тонущий корабль злые окулисты астма досрочная пенсия протокол 15-а');
    }
    if (text.includes('эзофиз')) {
      extras.push('эзофизика эзофизики');
    }
    if (text.includes('патафиз') || text.includes('нарративист')) {
      extras.push('патафизика патафизики нарративистика');
    }
    if (text.includes('триад')) {
      extras.push('триада триады триаде повстанцы хаоса');
    }
    if (hasToken(text, 'rdm') || hasToken(text, 'рдм')) extras.push('рдм rdm');
    if (hasToken(text, 'nlr') || hasToken(text, 'нлр')) extras.push('нлр nlr');
    if (hasToken(text, 'fearrp') || text.includes('фиррп')) extras.push('фиррп фир рп fearrp');
    if (hasToken(text, 'metagaming') || hasToken(text, 'mg') || hasToken(text, 'мг')) extras.push('мг метагейминг mg metagaming');
    if (hasToken(text, 'powergaming') || hasToken(text, 'pg') || hasToken(text, 'пг')) extras.push('пг павергейминг pg powergaming');
    if (hasToken(text, 'failrp') || hasToken(text, 'nonrp')) extras.push('фейлрп нонрп failrp nonrp');
    if (hasToken(text, 'leaverp') || text.includes('ливрп')) extras.push('ливрп leaverp');
    if (hasToken(text, 'painrp') || text.includes('пейнрп')) extras.push('пейнрп painrp');
    if (hasToken(text, 'afk') || hasToken(text, 'афк')) extras.push('афк afk');
    return extras.length ? text + ' ' + extras.join(' ') : text;
  }

  function stemRuWord(word) {
    if (word.length < 5 || !/^[а-я-]+$/.test(word)) return word;
    const s2 = word.replace(/(ами|ями|ого|его|ому|ему|ими|ыми|ою|ею|ей|ой|ий|ый|ая|яя|ое|ее|ие|ые|ов|ев|ом|ем|ам|ям|ах|ях|ую|юю)$/, '');
    if (s2 !== word && s2.length >= 4) return s2;
    const s1 = word.replace(/[аяиыуюеоьй]$/, '');
    return s1.length >= 4 ? s1 : word;
  }

  function matchesQuery(text, rawQ) {
    const q = normalizeSearchText(rawQ);
    if (!q) return true;
    if (text.includes(q)) return true;
    const tokens = q.split(/\s+/).filter(Boolean);
    if (!tokens.length) return true;
    return tokens.every(tok => {
      if (text.includes(tok)) return true;
      const stemmed = stemRuWord(tok);
      return stemmed !== tok && text.includes(stemmed);
    });
  }

  // =========================================================================
  // GENERALIZED FLAT-LIST TOGGLE & INSTANT SEARCH ACROSS RULE/DIRECTORY PAGES
  // =========================================================================
  document.querySelectorAll('[data-filter-page]').forEach(page => {
    const toggleBtn = page.querySelector('[data-flat-toggle]');
    const interactiveEl = toggleBtn
      ? document.getElementById(toggleBtn.getAttribute('data-target-interactive'))
      : page.querySelector('[data-tabs]');
    const flatEl = toggleBtn
      ? document.getElementById(toggleBtn.getAttribute('data-target-flat'))
      : page.querySelector('.rules-flat-list');

    const searchInput = page.querySelector('[data-rules-search]');
    const clearBtn = page.querySelector('[data-rules-clear]');
    const countBadge = page.querySelector('[data-rules-count]');
    const emptyState = page.querySelector('[data-rules-empty]');
    const emptyQuerySpan = page.querySelector('[data-rules-empty-query]');

    const unitFormsRaw = (countBadge && countBadge.getAttribute('data-unit-forms')) || 'правило,правила,правил';
    const unitForms = unitFormsRaw.split(',').map(s => s.trim());

    const labelFlat = (toggleBtn && toggleBtn.getAttribute('data-label-flat')) || 'Показать все правила списком';
    const labelInteractive = (toggleBtn && toggleBtn.getAttribute('data-label-interactive')) || 'Интерактивный режим';

    // Cache tab base titles and per-row search corpus once
    const tabButtons = interactiveEl ? Array.from(interactiveEl.querySelectorAll('.mode-tab[data-tab-target]')) : [];
    const tabPanes = interactiveEl ? Array.from(interactiveEl.querySelectorAll('.tab-pane[data-tab-pane]')) : [];
    const flatItems = flatEl ? Array.from(flatEl.querySelectorAll('.rule-flat-item')) : [];

    const rowCorpusById = new Map();
    const tabMeta = tabButtons.map(btn => {
      const paneId = btn.getAttribute('data-tab-target');
      const pane = tabPanes.find(p => p.getAttribute('data-tab-pane') === paneId) || null;
      const dossier = pane ? pane.querySelector('[data-dossier]') : null;
      const rows = dossier ? Array.from(dossier.querySelectorAll('.dossier-row[data-target]')) : [];
      const rowEntries = rows.map(row => {
        const targetId = row.getAttribute('data-target');
        const panel = dossier ? dossier.querySelector('.dossier-panel[data-panel="' + targetId + '"]') : null;
        const rawCombined = row.textContent + ' ' + (panel ? panel.textContent : '');
        if (targetId) rowCorpusById.set(targetId, rawCombined);
        const text = buildSearchCorpus(rawCombined);
        return { row, panel, text };
      });
      // Strip trailing " (N)" so we can display live "(matched/total)" cleanly
      const baseLabel = btn.textContent.replace(/\s*\(\d+\)\s*$/, '').trim();
      return { btn, paneId, pane, dossier, rowEntries, baseLabel, total: rowEntries.length };
    });

    const flatEntries = flatItems.map(item => {
      const ruleId = item.getAttribute('data-rule-id');
      const linked = ruleId && rowCorpusById.has(ruleId) ? rowCorpusById.get(ruleId) : '';
      return {
        item,
        text: buildSearchCorpus(item.textContent + ' ' + linked)
      };
    });

    const interactiveTotal = tabMeta.reduce((acc, t) => acc + t.total, 0);
    const flatTotal = flatEntries.length;
    let isFlatMode = false;
    let hasNoResults = false;

    function syncVisibility() {
      if (emptyState) {
        emptyState.classList.toggle('open', hasNoResults);
        emptyState.classList.toggle('is-visible', hasNoResults);
      }
      if (interactiveEl) {
        interactiveEl.style.display = (isFlatMode || hasNoResults) ? 'none' : '';
      }
      if (flatEl) {
        flatEl.classList.toggle('open', isFlatMode && !hasNoResults);
      }
      if (toggleBtn) {
        toggleBtn.textContent = isFlatMode ? labelInteractive : labelFlat;
        toggleBtn.setAttribute('aria-pressed', isFlatMode ? 'true' : 'false');
      }
      scheduleScrollProgress();
    }

    function applyFilter() {
      const rawQuery = searchInput ? searchInput.value.trim() : '';
      const q = rawQuery.toLowerCase();
      const isFiltering = q.length > 0;

      if (clearBtn) {
        clearBtn.hidden = !isFiltering;
        clearBtn.classList.toggle('is-hidden', !isFiltering);
      }

      // Filter interactive dossier tabs & rows
      let interactiveMatches = 0;
      let firstMatchingTab = null;
      let activeTabHasMatches = false;

      tabMeta.forEach(meta => {
        let tabMatches = 0;
        let firstVisibleRow = null;
        let activeRowStillVisible = false;

        meta.rowEntries.forEach(entry => {
          const hit = !isFiltering || matchesQuery(entry.text, q);
          entry.row.classList.toggle('is-filtered-out', !hit);
          if (hit) {
            tabMatches++;
            if (!firstVisibleRow) firstVisibleRow = entry.row;
            if (entry.row.classList.contains('active')) activeRowStillVisible = true;
          }
        });

        interactiveMatches += tabMatches;

        // Update tab button label with live count
        meta.btn.innerHTML = meta.baseLabel + ' <span class="tab-count">(' + (isFiltering ? tabMatches + '/' + meta.total : meta.total) + ')</span>';
        meta.btn.disabled = isFiltering && tabMatches === 0;
        meta.btn.style.opacity = (isFiltering && tabMatches === 0) ? '0.38' : '';
        if (meta.dossier) {
          meta.dossier.classList.toggle('is-filtered-out', isFiltering && tabMatches === 0);
        }

        if (tabMatches > 0) {
          if (!firstMatchingTab) firstMatchingTab = meta;
          if (meta.btn.classList.contains('active')) activeTabHasMatches = true;
          if (meta.dossier && !activeRowStillVisible && firstVisibleRow) {
            activateDossierTrigger(meta.dossier, firstVisibleRow);
          }
        }
      });

      // Switch to a matching tab automatically if the currently open tab has 0 matches
      if (isFiltering && !activeTabHasMatches && firstMatchingTab && interactiveEl) {
        activateTab(interactiveEl, firstMatchingTab.btn);
      }

      // Filter flat-list items
      let flatMatches = 0;
      flatEntries.forEach(entry => {
        const hit = !isFiltering || matchesQuery(entry.text, q);
        entry.item.classList.toggle('is-filtered-out', !hit);
        if (hit) flatMatches++;
      });

      const useFlatStats = isFlatMode && flatTotal > 0;
      const activeTotal = useFlatStats ? flatTotal : (interactiveTotal || flatTotal);
      const shownMatches = useFlatStats ? flatMatches : (interactiveTotal > 0 ? interactiveMatches : flatMatches);
      hasNoResults = isFiltering && shownMatches === 0;

      if (emptyQuerySpan) {
        emptyQuerySpan.textContent = rawQuery;
      }

      if (countBadge) {
        if (isFiltering) {
          countBadge.textContent = 'Найдено: ' + shownMatches + ' из ' + activeTotal;
          countBadge.classList.add('has-filter');
        } else {
          countBadge.textContent = activeTotal + ' ' + pluralRu(activeTotal, unitForms);
          countBadge.classList.remove('has-filter');
        }
      }

      syncVisibility();
    }

    if (toggleBtn && interactiveEl && flatEl) {
      toggleBtn.addEventListener('click', () => {
        isFlatMode = !isFlatMode;
        applyFilter();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', applyFilter);
      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && searchInput.value) {
          e.preventDefault();
          searchInput.value = '';
          applyFilter();
        }
      });
    }

    if (clearBtn && searchInput) {
      clearBtn.addEventListener('click', () => {
        searchInput.value = '';
        applyFilter();
        searchInput.focus();
      });
    }

    // Initialize clean badge counts & tab counters on load
    applyFilter();
  });

  // =========================================================================
  // MTF DIRECTORY CATEGORY FILTER (.mtf-filter-bar:not(.kir-filter-bar) -> .mtf-card)
  // =========================================================================
  document.querySelectorAll('.mtf-filter-bar:not(.kir-filter-bar)').forEach(bar => {
    const scope = bar.closest('.page-view') || document;
    const controls = bar.closest('.mtf-controls');
    const buttons = Array.from(bar.querySelectorAll('.mtf-filter-btn[data-mtf-filter]'));
    const cards = Array.from(scope.querySelectorAll('.mtf-card[data-mtf-cat]'));
    const countEl = (controls && controls.querySelector('#mtfCount, [data-mtf-count], .mtf-count'))
      || scope.querySelector('#mtfCount, [data-mtf-count]');
    if (!buttons.length || !cards.length) return;

    function applyMtfFilter(cat) {
      let shown = 0;
      cards.forEach(card => {
        const rawCats = (card.getAttribute('data-mtf-cat') || '').toLowerCase().split(/[\s,]+/).filter(Boolean);
        const hit = cat === 'all' || rawCats.includes(cat);
        card.classList.toggle('is-filtered-out', !hit);
        card.hidden = !hit;
        if (hit) shown++;
      });

      buttons.forEach(b => {
        const isActive = (b.getAttribute('data-mtf-filter') || 'all') === cat;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });

      if (countEl) {
        if (cat === 'all') {
          countEl.textContent = cards.length + ' ' + pluralRu(cards.length, ['опергруппа', 'опергруппы', 'опергрупп']);
        } else {
          countEl.textContent = 'Показано: ' + shown + ' из ' + cards.length;
        }
      }
      scheduleScrollProgress();
    }

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        applyMtfFilter((btn.getAttribute('data-mtf-filter') || 'all').toLowerCase());
      });
    });

    const initialBtn = buttons.find(b => b.classList.contains('active')) || buttons[0];
    applyMtfFilter((initialBtn.getAttribute('data-mtf-filter') || 'all').toLowerCase());
  });

  // =========================================================================
  // KIR CODE CATEGORY FILTER (.kir-filter-bar -> .kir-card)
  // =========================================================================
  document.querySelectorAll('.kir-filter-bar').forEach(bar => {
    const scope = bar.closest('.page-view') || document;
    const controls = bar.closest('.mtf-controls');
    const buttons = Array.from(bar.querySelectorAll('.mtf-filter-btn[data-kir-filter]'));
    const cards = Array.from(scope.querySelectorAll('.kir-card[data-kir-cat]'));
    const countEl = (controls && controls.querySelector('#kirCount, [data-kir-count], .mtf-count'))
      || scope.querySelector('#kirCount, [data-kir-count]');
    if (!buttons.length || !cards.length) return;

    function applyKirFilter(cat) {
      let shown = 0;
      cards.forEach(card => {
        const cats = (card.getAttribute('data-kir-cat') || '').toLowerCase().split(/[\s,]+/).filter(Boolean);
        const hit = cat === 'all' || cats.includes(cat);
        card.classList.toggle('is-filtered-out', !hit);
        card.hidden = !hit;
        if (hit) shown++;
      });
      buttons.forEach(b => {
        const isActive = (b.getAttribute('data-kir-filter') || 'all') === cat;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });
      if (countEl) {
        countEl.textContent = cat === 'all'
          ? cards.length + ' ' + pluralRu(cards.length, ['код', 'кода', 'кодов'])
          : 'Показано: ' + shown + ' из ' + cards.length;
      }
      scheduleScrollProgress();
    }

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        applyKirFilter((btn.getAttribute('data-kir-filter') || 'all').toLowerCase());
      });
    });

    const initialBtn = buttons.find(b => b.classList.contains('active')) || buttons[0];
    applyKirFilter((initialBtn.getAttribute('data-kir-filter') || 'all').toLowerCase());
  });

  // =========================================================================
  // INTERACTIVE SITE-23 CUTAWAY EXPLORER ([data-cutaway])
  // =========================================================================
  document.querySelectorAll('[data-cutaway]').forEach(ws => {
    const triggers = Array.from(ws.querySelectorAll('[data-cutaway-target]'));
    const navButtons = Array.from(ws.querySelectorAll('.cutaway-nav-btn[data-cutaway-target]'));
    const panels = Array.from(ws.querySelectorAll('.cutaway-panel[data-cutaway-panel]'));
    if (!triggers.length || !panels.length) return;

    function selectFloor(floorId) {
      if (!floorId) return;
      triggers.forEach(el => {
        const isActive = el.getAttribute('data-cutaway-target') === floorId;
        el.classList.toggle('active', isActive);
        if (el.hasAttribute('aria-pressed')) {
          el.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        }
        if (el.hasAttribute('aria-selected')) {
          el.setAttribute('aria-selected', isActive ? 'true' : 'false');
        }
      });
      panels.forEach(p => {
        p.classList.toggle('active', p.getAttribute('data-cutaway-panel') === floorId);
      });
      scheduleScrollProgress();
    }

    triggers.forEach(el => {
      el.addEventListener('click', () => {
        selectFloor(el.getAttribute('data-cutaway-target'));
      });
    });

    navButtons.forEach((btn, idx) => {
      btn.addEventListener('keydown', (e) => {
        let nextIdx = -1;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextIdx = (idx + 1) % navButtons.length;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') nextIdx = (idx - 1 + navButtons.length) % navButtons.length;
        if (nextIdx >= 0) {
          e.preventDefault();
          const nextBtn = navButtons[nextIdx];
          selectFloor(nextBtn.getAttribute('data-cutaway-target'));
          nextBtn.focus();
        }
      });
    });

    const activePanel = panels.find(p => p.classList.contains('active')) || panels[0];
    selectFloor(activePanel.getAttribute('data-cutaway-panel'));
  });

  // =========================================================================
  // INTERACTIVE KIR DISPATCH SIMULATOR (#kirConsole)
  // =========================================================================
  const kirConsole = document.getElementById('kirConsole');
  if (kirConsole) {
    const signalEl = document.getElementById('kirSignalCode');
    const timeEl = document.getElementById('kirSignalTime');
    const mtfEl = document.getElementById('kirSignalMtf');
    const sarEl = document.getElementById('kirSignalSar');
    const resetBtn = document.getElementById('kirResetBtn');
    const prioBtns = Array.from(kirConsole.querySelectorAll('.kir-prio-btn[data-prio]'));
    const o4View = kirConsole.closest('.page-view');
    const kirCards = o4View ? Array.from(o4View.querySelectorAll('.kir-card[data-kir-code]')) : [];

    const PRIO_INFO = {
      A: { time: '< 1 ч (критический максимум)', sar: 'САР-1 (с санкции O4), САР-2 (КПЭ), САР-3–САР-7' },
      B: { time: '< 2 ч (срочный ввод МОГ)', sar: 'САР-1 (порог B, санкция O4), САР-3, САР-4, САР-5, САР-6, САР-7' },
      C: { time: '< 5 ч (локальная эскалация)', sar: 'САР-4 («Большой тостер», порог C), САР-5 («День закрытых дверей»), САР-7' },
      D: { time: '< 24 ч (умеренный инцидент)', sar: 'САР-5 («День закрытых дверей») в затронутом крыле' },
      E: { time: '< 72 ч (плановое реагирование)', sar: 'Мониторинг и изоляция архивов (Протокол 15-А при риске)' }
    };

    let currentPrio = 'A';
    let selectedCard = kirCards.find(c => c.getAttribute('data-kir-code') === 'КРАСНЫЙ') || kirCards[0];

    function updateKirConsole() {
      if (!selectedCard) return;
      const code = selectedCard.getAttribute('data-kir-code') || 'КРАСНЫЙ';
      const color = selectedCard.getAttribute('data-kir-color') || '#ea5555';
      const rgb = selectedCard.getAttribute('data-kir-rgb') || '234, 85, 85';
      const mtf = selectedCard.getAttribute('data-kir-mtf') || 'По решению Штаба O4';
      const prio = PRIO_INFO[currentPrio] || PRIO_INFO.A;

      kirConsole.style.setProperty('--con-color', color);
      kirConsole.style.setProperty('--con-rgb', rgb);
      if (signalEl) signalEl.textContent = '23/' + currentPrio + '/' + code;
      if (timeEl) timeEl.textContent = prio.time;
      if (mtfEl) mtfEl.textContent = mtf;
      if (sarEl) sarEl.textContent = prio.sar;

      kirCards.forEach(c => c.classList.toggle('is-selected', c === selectedCard));
      prioBtns.forEach(b => b.classList.toggle('active', b.getAttribute('data-prio') === currentPrio));
    }

    prioBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        currentPrio = btn.getAttribute('data-prio') || 'A';
        updateKirConsole();
      });
    });

    kirCards.forEach(card => {
      card.addEventListener('click', () => {
        selectedCard = card;
        updateKirConsole();
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        currentPrio = 'A';
        selectedCard = kirCards.find(c => c.getAttribute('data-kir-code') === 'КРАСНЫЙ') || kirCards[0];
        updateKirConsole();
      });
    }

    updateKirConsole();
  }

  // =========================================================================
  // GLOBAL QUICK-JUMP COMMAND PALETTE (CTRL+K / #cmdTrigger)
  // =========================================================================
  const cmdPalette = document.getElementById('cmdPalette');
  const cmdInput = document.getElementById('cmdInput');
  const cmdResults = document.getElementById('cmdResults');
  const cmdClose = document.getElementById('cmdClose');
  const cmdTrigger = document.getElementById('cmdTrigger');

  if (cmdPalette && cmdInput && cmdResults) {
    const ROUTE_LABELS = {
      'about': 'О нас',
      'lore': 'Лор',
      'lore/scp-foundation': 'SCP Foundation',
      'lore/scp-foundation/o4-command': 'Штаб O4',
      'lore/scp-foundation/services': 'Службы и отделы',
      'lore/scp-foundation/classification': 'Классификация SCP',
      'lore/scp-foundation/site-23': 'Зона-23',
      'lore/chaos-insurgency': 'Повстанцы Хаоса',
      'rules': 'Правила',
      'rules/basic-rp': 'Правила сервера',
      'rules/admin': 'Администрация',
      'rules/factions': 'Правила фракций'
    };

    const indexItems = [];

    // 1. Pages
    VALID_ROUTES.forEach(r => {
      const view = document.querySelector('.page-view[data-view="' + r + '"]');
      const h1 = view ? (view.querySelector('h1') ? view.querySelector('h1').textContent.trim() : ROUTE_LABELS[r]) : ROUTE_LABELS[r];
      const lead = view && view.querySelector('.page-lead') ? view.querySelector('.page-lead').textContent.trim() : '';
      indexItems.push({
        title: h1,
        sub: lead.slice(0, 92),
        section: 'Раздел',
        route: r,
        corpus: buildSearchCorpus(h1 + ' ' + ROUTE_LABELS[r] + ' ' + lead)
      });
    });

    // 2. Dossier rows (rules, services, org-chart, clearance, classes)
    document.querySelectorAll('.page-view[data-view]').forEach(view => {
      const route = view.getAttribute('data-view');
      const sec = ROUTE_LABELS[route] || route;
      view.querySelectorAll('.dossier-row[data-target]').forEach(row => {
        const targetId = row.getAttribute('data-target');
        const nameEl = row.querySelector('.dossier-row-name');
        const subEl = row.querySelector('.dossier-row-sub');
        const panel = view.querySelector('.dossier-panel[data-panel="' + targetId + '"]');
        const title = nameEl ? nameEl.textContent.trim() : targetId;
        const sub = subEl ? subEl.textContent.trim() : '';
        indexItems.push({
          title,
          sub,
          section: sec,
          route,
          dossierRow: row,
          corpus: buildSearchCorpus(title + ' ' + sub + ' ' + (panel ? panel.textContent : ''))
        });
      });

      // 3. KIR, SAR, MTF, Cutaway floors
      view.querySelectorAll('.kir-card, .sar-card, .mtf-card, .cutaway-panel').forEach(card => {
        const h = card.querySelector('h3');
        if (!h) return;
        const codeEl = card.querySelector('.sar-code, .mtf-code, .kir-level, .cutaway-clearance');
        const title = (card.classList.contains('sar-card') || card.classList.contains('mtf-card')) && codeEl
          ? codeEl.textContent.trim() + ' — ' + h.textContent.trim()
          : h.textContent.trim();
        const sub = card.querySelector('p') ? card.querySelector('p').textContent.trim().slice(0, 96) : '';
        indexItems.push({
          title,
          sub,
          section: sec,
          route,
          targetEl: card,
          cutawayId: card.getAttribute('data-cutaway-panel') || null,
          corpus: buildSearchCorpus(title + ' ' + card.textContent)
        });
      });
    });

    let currentMatches = [];
    let selectedIdx = 0;

    function openCmd() {
      cmdPalette.classList.add('open');
      cmdInput.value = '';
      renderCmdResults('');
      setTimeout(() => cmdInput.focus(), 20);
    }

    function closeCmd() {
      cmdPalette.classList.remove('open');
    }

    function jumpToItem(item) {
      closeCmd();
      navigate(item.route);
      setTimeout(() => {
        if (item.dossierRow) {
          const pane = item.dossierRow.closest('.tab-pane[data-tab-pane]');
          const tabsRoot = item.dossierRow.closest('[data-tabs]');
          if (pane && tabsRoot) {
            const tabBtn = tabsRoot.querySelector('.mode-tab[data-tab-target="' + pane.getAttribute('data-tab-pane') + '"]');
            if (tabBtn) activateTab(tabsRoot, tabBtn);
          }
          const dossier = item.dossierRow.closest('[data-dossier]');
          if (dossier) activateDossierTrigger(dossier, item.dossierRow);
          item.dossierRow.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else if (item.cutawayId) {
          const trigger = document.querySelector('[data-cutaway-target="' + item.cutawayId + '"]');
          if (trigger) trigger.click();
          const ws = document.querySelector('[data-cutaway]');
          if (ws) ws.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else if (item.targetEl) {
          if (item.targetEl.classList.contains('kir-card')) item.targetEl.click();
          item.targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 60);
    }

    function renderCmdResults(raw) {
      const q = normalizeSearchText(raw);
      currentMatches = q
        ? indexItems.filter(it => matchesQuery(it.corpus, q)).slice(0, 14)
        : indexItems.slice(0, 12);
      selectedIdx = 0;
      cmdResults.innerHTML = '';

      if (!currentMatches.length) {
        cmdResults.innerHTML = '<div class="cmd-empty">По запросу ничего не найдено. Попробуйте: «бунт», «САР-5», «Уровень -4», «Эпсилон-11», «RDM» или «Триада».</div>';
        return;
      }

      currentMatches.forEach((item, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cmd-item' + (idx === 0 ? ' is-selected' : '');
        btn.innerHTML =
          '<div><span class="cmd-item-title"></span><span class="cmd-item-sub"></span></div>' +
          '<span class="cmd-item-section"></span>';
        btn.querySelector('.cmd-item-title').textContent = item.title;
        btn.querySelector('.cmd-item-sub').textContent = item.sub;
        btn.querySelector('.cmd-item-section').textContent = item.section;
        btn.addEventListener('click', () => jumpToItem(item));
        cmdResults.appendChild(btn);
      });
    }

    function syncSelected() {
      Array.from(cmdResults.querySelectorAll('.cmd-item')).forEach((el, idx) => {
        el.classList.toggle('is-selected', idx === selectedIdx);
        if (idx === selectedIdx) el.scrollIntoView({ block: 'nearest' });
      });
    }

    if (cmdTrigger) cmdTrigger.addEventListener('click', openCmd);
    if (cmdClose) cmdClose.addEventListener('click', closeCmd);
    cmdPalette.addEventListener('click', (e) => { if (e.target === cmdPalette) closeCmd(); });
    cmdInput.addEventListener('input', () => renderCmdResults(cmdInput.value));
    cmdInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' && currentMatches.length) {
        e.preventDefault();
        selectedIdx = (selectedIdx + 1) % currentMatches.length;
        syncSelected();
      } else if (e.key === 'ArrowUp' && currentMatches.length) {
        e.preventDefault();
        selectedIdx = (selectedIdx - 1 + currentMatches.length) % currentMatches.length;
        syncSelected();
      } else if (e.key === 'Enter' && currentMatches[selectedIdx]) {
        e.preventDefault();
        jumpToItem(currentMatches[selectedIdx]);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closeCmd();
      }
    });

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (cmdPalette.classList.contains('open')) closeCmd();
        else openCmd();
      }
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
    if (e.key === 'Escape' && lightbox && lightbox.classList.contains('open')) {
      closeLightbox();
    }
  });

  renderRoute(getRouteFromHash(), false);
})();
