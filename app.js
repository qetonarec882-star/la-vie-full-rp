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
    'lore/scp-foundation/o4-command': 'Штаб O4: КИР, САР и МОГ — La vie Full RP',
    'lore/scp-foundation/services': 'Службы Фонда — La vie Full RP',
    'lore/scp-foundation/classification': 'Правило коробки и классификация SCP — La vie Full RP',
    'lore/scp-foundation/site-23': 'Исследовательская Зона Содержания-23 (RUS-Site-23) — La vie Full RP',
    'lore/chaos-insurgency': 'Повстанцы Хаоса — La vie Full RP',
    'rules': 'Правила сервера — La vie Full RP',
    'rules/basic-rp': 'Основные правила сервера — La vie Full RP',
    'rules/admin': 'Правила администрации и ивентологии — La vie Full RP',
    'rules/factions': 'Правила фракций — La vie Full RP',
    'rules/factions/foundation': 'Фонд SCP (Службы комплекса) — Правила — La vie Full RP',
    'rules/factions/class-d': 'Класс D — Правила — La vie Full RP',
    'rules/factions/chaos': 'Повстанцы Хаоса — Правила — La vie Full RP',
    'rules/factions/scp': 'Объекты SCP — Правила — La vie Full RP'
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
    'rules/factions': 'rules-factions',
    'rules/factions/foundation': 'rules-factions',
    'rules/factions/class-d': 'rules-factions',
    'rules/factions/chaos': 'rules-factions',
    'rules/factions/scp': 'rules-factions'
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


  // =========================================================================
  // SIDE TERM EXPLANATION DRAWER (.term-btn -> #termDrawer)
  // =========================================================================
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

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.term-btn[data-term]');
    if (btn) {
      e.preventDefault();
      e.stopPropagation();
      openTermDrawer(btn.getAttribute('data-term'));
    }
  });
  if (termClose) termClose.addEventListener('click', closeTermDrawer);
  if (termBackdrop) termBackdrop.addEventListener('click', closeTermDrawer);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && termDrawer && termDrawer.classList.contains('open')) {
      closeTermDrawer();
    }
  });

  renderRoute(getRouteFromHash(), false);
})();
