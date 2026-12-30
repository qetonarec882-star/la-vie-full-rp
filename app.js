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
  // SEARCH CORPUS SYNONYM EXPANSION (e.g. WL <-> вайтлист, PK <-> пк, etc.)
  // =========================================================================
  function buildSearchCorpus(rawText) {
    const text = (rawText || '').toLowerCase().replace(/\s+/g, ' ').trim();
    const extras = [];
    if (/\bwl\b/.test(text) || text.includes('вайтлист')) extras.push('вайтлист вайтлиста whitelist wl');
    if (/\bpk\b/.test(text)) extras.push('пк пермакилл');
    if (/\bmute\b/.test(text) || text.includes('мут')) extras.push('мут mute');
    if (/\bgag\b/.test(text) || text.includes('гаг')) extras.push('гаг gag');
    if (/\bwarn\b/.test(text) || text.includes('варн')) extras.push('варн warn предупреждение');
    if (text.includes('пермабан') || text.includes('permaban')) extras.push('пермабан пермач permaban');
    if (text.includes('demote') || text.includes('снятие роли') || text.includes('снятие с роли')) extras.push('снятие кик demote job-ban');
    if (/\brdm\b/.test(text)) extras.push('рдм rdm');
    if (/\bnlr\b/.test(text)) extras.push('нлр nlr');
    if (/\bfearrp\b/.test(text)) extras.push('фиррп фир рп fearrp');
    if (/\bmetagaming\b/.test(text) || /\bmg\b/.test(text)) extras.push('мг метагейминг mg');
    if (/\bpowergaming\b/.test(text) || /\bpg\b/.test(text)) extras.push('пг павергейминг pg');
    if (/\bfailrp\b/.test(text) || /\bnonrp\b/.test(text)) extras.push('фейлрп нонрп failrp nonrp');
    if (/\bleaverp\b/.test(text)) extras.push('ливрп leaverp');
    if (/\bpainrp\b/.test(text)) extras.push('пейнрп painrp');
    return extras.length ? text + ' ' + extras.join(' ') : text;
  }

  function stemRuWord(word) {
    if (word.length < 5 || !/^[а-яё-]+$/.test(word)) return word;
    const s2 = word.replace(/(ами|ями|ого|его|ому|ему|ими|ыми|ою|ею|ей|ой|ий|ый|ая|яя|ое|ее|ие|ые|ов|ев|ом|ем|ам|ям|ах|ях|ую|юю)$/, '');
    if (s2 !== word && s2.length >= 4) return s2;
    const s1 = word.replace(/[аяиыуюеоьй]$/, '');
    return s1.length >= 4 ? s1 : word;
  }

  function matchesQuery(text, q) {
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

    const tabMeta = tabButtons.map(btn => {
      const paneId = btn.getAttribute('data-tab-target');
      const pane = tabPanes.find(p => p.getAttribute('data-tab-pane') === paneId) || null;
      const dossier = pane ? pane.querySelector('[data-dossier]') : null;
      const rows = dossier ? Array.from(dossier.querySelectorAll('.dossier-row[data-target]')) : [];
      const rowEntries = rows.map(row => {
        const targetId = row.getAttribute('data-target');
        const panel = dossier ? dossier.querySelector('.dossier-panel[data-panel="' + targetId + '"]') : null;
        const text = buildSearchCorpus(row.textContent + ' ' + (panel ? panel.textContent : ''));
        return { row, panel, text };
      });
      // Strip trailing " (N)" so we can display live "(matched/total)" cleanly
      const baseLabel = btn.textContent.replace(/\s*\(\d+\)\s*$/, '').trim();
      return { btn, paneId, pane, dossier, rowEntries, baseLabel, total: rowEntries.length };
    });

    const flatEntries = flatItems.map(item => ({
      item,
      text: buildSearchCorpus(item.textContent)
    }));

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
  // MTF DIRECTORY CATEGORY FILTER (.mtf-filter-bar -> .mtf-card)
  // =========================================================================
  document.querySelectorAll('.mtf-filter-bar').forEach(bar => {
    const scope = bar.closest('.page-view') || document;
    const buttons = Array.from(bar.querySelectorAll('.mtf-filter-btn[data-mtf-filter]'));
    const cards = Array.from(scope.querySelectorAll('.mtf-card[data-mtf-cat]'));
    const countEl = scope.querySelector('.mtf-count, #mtfCount, [data-mtf-count]');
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
