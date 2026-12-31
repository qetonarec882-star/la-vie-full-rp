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
      window.requestAnimationFrame(drawRadialLines);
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
  function activateDossierTrigger(container, el, expandRadial) {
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
    if (container.id === 'servicesHierarchy' && expandRadial) {
      openRadialService(targetId);
    }
    scheduleScrollProgress();
  }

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
      else if (lightbox && lightbox.classList.contains('open')) closeLightbox();
      else if (isRadialOpen) closeRadialService();
    }
  });

  // Metro-line sub-branches & canonical station dossiers for #servicesHierarchy
  const SERVICES_METRO = {
    'svc-ms': {
      hub: 'МС',
      title: 'Медицинская служба (МС)',
      stations: [
        {
          id: 'amnestics',
          title: 'Амнезиаки',
          sub: 'Классы A–F, H и Омега',
          cat: 'Препараты Фонда',
          lead: 'Синтетические и специализированные препараты для выборочного стирания, блокировки или модификации памяти свидетелей и персонала. Выдаются строго по допуску и регламенту МС.',
          items: [
            ['Класс A (общее ретроградное)', 'Стирает недавний пласт воспоминаний — обычно от 30 минут до пары суток. Применяется к гражданским свидетелям после контакта с аномалией.'],
            ['Класс B (регрессивно-ретроградное)', 'Удаляет воспоминания в обратном порядке — от самых свежих вглубь прошлого по мере дозировки. Самый распространённый полевой препарат.'],
            ['Класс C (точечное стирание)', 'Используется под нейроконтролем для удаления конкретного фрагмента памяти без затирания остальной биографии.'],
            ['Класс D (прогрессивно-ретроградное)', 'Затрагивает более ранние пласты воспоминаний в хронологическом порядке формирования; требует стационарного наблюдения.'],
            ['Класс E (антиностальгическое)', 'Убирает эмоциональную остроту и закрепляет восприятие пережитой аномалии как обыденного явления, снижая риск паники и травмы.'],
            ['Класс F («Фуга»)', 'Вызывает диссоциативную фугу и стирает автобиографическую личность, сохраняя базовые двигательные и бытовые навыки.'],
            ['Класс H (антероградное)', 'Блокирует формирование новых воспоминаний на период действия препарата, позволяя безопасно сопровождать субъекта через закрытый сектор.'],
            ['Класс «Омега»', 'Усиленный состав на базе класса B для полной очистки памяти о существовании Фонда SCP при выходе сотрудника в отставку.']
          ]
        },
        {
          id: 'mnestics',
          title: 'Мнестики',
          sub: 'Классы W, X, Y и Z',
          cat: 'Антимеметическая фармакология',
          lead: 'Препараты, противоположные амнезиакам: они усиливают память и позволяют воспринимать антимемы — объекты, информация о которых сама стирается из сознания.',
          items: [
            ['Класс W', 'Базовый препарат: позволяет замечать антимемы и удерживать сведения о них в памяти; в малых дозах улучшает концентрацию.'],
            ['Класс X', 'Восстанавливает ранее подавленные, забытые или затёртые антимеметическим воздействием воспоминания.'],
            ['Класс Y', 'Обеспечивает стопроцентное запоминание всех поступающих данных в период действия препарата; вызывает тяжёлую перегрузку психики.'],
            ['Класс Z', 'Крайний препарат, биохимически лишающий мозг способности что-либо забывать. Всегда летален в течение нескольких часов (инсульт); несовместим с амнезиаками.']
          ]
        },
        {
          id: 'class-e-quarantine',
          title: 'Карантин класса E',
          sub: 'Изоляция в медблоке',
          cat: 'Медицинский протокол',
          lead: 'Временный статус, который врачи МС присваивают любому сотруднику, попавшему под неизвестное аномальное, биологическое или когнитивное воздействие во время инцидента.',
          items: [
            ['Основание перевода', 'Контакт со сбежавшим объектом, неизвестными спорами, токсинами, меметическим триггером или резкое изменение поведения после смены.'],
            ['Условия содержания', 'Полная изоляция в карантинном боксе медблока, регулярные анализы, психиатрический скрининг и запрет на возвращение к работе без заключения МС.'],
            ['Снятие статуса', 'Проводится комиссией врачей после подтверждения отсутствия заражения, вторичных эффектов и скрытого ментального влияния.']
          ]
        },
        {
          id: 'dr-mann',
          title: 'Д-р Эверетт Манн',
          sub: 'Хирург-исследователь',
          cat: 'Канонический персонаж МС',
          lead: 'Один из наиболее известных врачей и медицинских исследователей Фонда SCP, специалист по сложной, нестандартной и шоковой хирургии.',
          items: [
            ['Профиль', 'Медицинская служба, экспериментальная хирургия и изучение аномальной физиологии.'],
            ['Характеристика', 'Выделяется редким хирургическим мастерством, нетрадиционным научным подходом и репутацией эксцентричного врача-практика.']
          ]
        },
        {
          id: 'dr-glass',
          title: 'Д-р Саймон Гласс',
          sub: 'Главный психолог',
          cat: 'Канонический персонаж МС',
          lead: 'Руководитель психологического направления (Зона-17), отвечающий за психическое состояние и аттестацию высокопоставленных сотрудников Фонда.',
          items: [
            ['Профиль', 'Психиатрия, разбор посттравматических последствий и оценка профпригодности старшего персонала.'],
            ['Характеристика', 'Известен спокойствием, эмпатией и способностью сохранять трезвый рассудок после десятков закрытых интервью с очевидцами аномалий.']
          ]
        }
      ]
    },
    'svc-ns': {
      hub: 'НС',
      title: 'Научная служба (НС)',
      stations: [
        {
          id: 'humes-kant',
          title: 'Юмы и счётчик Канта',
          sub: 'Измерение реальности',
          cat: 'Онтология Фонда',
          lead: 'Базовый научный стандарт измерения плотности реальности, позволяющий выявлять пространственные разломы и скульпторов реальности до прорыва.',
          items: [
            ['Единица Юм (Ю)', 'Мера плотности реальности в конкретной точке. За норму базового мира принимается 1 Юм.'],
            ['Снижение ниже 1 Юма', 'Ткань реальности истончается, привычные законы физики дают сбои, возрастает риск пространственного прорыва.'],
            ['Повышение и скульпторы', 'Скульпторы реальности обладают высоким внутренним показателем Юмов и способны переписывать окружающее пространство под себя.'],
            ['Счётчик Канта', 'Прибор с эталонной калибровкой, фиксирующий перепады Юмов на ранней стадии и предупреждающий об аномальном искажении.']
          ]
        },
        {
          id: 'ous-tests',
          title: 'ОУС и порядок опытов',
          sub: 'Протоколы содержания',
          cat: 'Научный регламент',
          lead: 'Особые условия содержания (ОУС) — главный рабочий документ на каждый объект SCP, который разрабатывает и уточняет Научная служба.',
          items: [
            ['Структура ОУС', 'Точные требования к камере, материалам, обслуживанию, уровню допуска и мерам повторного сдерживания при побеге.'],
            ['Проведение опытов', 'Любой тест с участием класса D заранее согласуется с дирекцией и проходит под обязательным конвоем СБ.'],
            ['Экстренное право', 'Старший исследователь, закреплённый за конкретным объектом, вправе самостоятельно подать сигнал КИР при нарушении содержания.']
          ]
        },
        {
          id: 'dr-gears',
          title: 'Д-р Чарльз Гирс',
          sub: 'Куратор класса «Евклид»',
          cat: 'Канонический персонаж НС',
          lead: 'Эталонный старший исследователь Фонда, куратор крупных проектов и работы со сложными объектами класса «Евклид».',
          items: [
            ['Профиль', 'Аналитическая наука, систематизация ОУС и курирование объектов с непредсказуемым поведением.'],
            ['Характеристика', 'Отличается предельно ровным, лишённым паники и удивления складом ума, благодаря чему сохраняет точность решений в критических условиях.']
          ]
        },
        {
          id: 'dr-scranton',
          title: 'Д-р Тобиас Скрэнтон',
          sub: 'Создатель ЯРС',
          cat: 'Канонический персонаж НС',
          lead: 'Физик-теоретик Фонда, заложивший основу прикладной онтологии и создавший Якорь реальности Скрэнтона (ЯРС).',
          items: [
            ['Вклад в науку', 'Разработал метод принудительной стабилизации уровня Юмов, сделавший возможным надёжное содержание скульпторов реальности.'],
            ['Наследие', 'Его установки легли в основу стационарной системы «Тонущий корабль» в комплексах Фонда.']
          ]
        }
      ]
    },
    'svc-its': {
      hub: 'ИТС',
      title: 'Инженерно-техническая служба (ИТС)',
      stations: [
        {
          id: 'sra',
          title: 'Якорь Скрэнтона (ЯРС)',
          sub: 'Стабилизация реальности',
          cat: 'Оборудование ИТС',
          lead: 'Паратехнологическая установка, принудительно выравнивающая плотность реальности (Юмы) вокруг камеры или сектора.',
          items: [
            ['Принцип работы', 'Подавляет онтологическое превосходство скульпторов реальности и не даёт сущностям вроде SCP-106 уходить сквозь стены и измерения.'],
            ['Применение в Зоне', 'Стационарные блоки объединены в систему САР «Тонущий корабль», а мобильные модули применяются при локальных авариях.'],
            ['Техника безопасности', 'Длительное нахождение живых организмов внутри поля ЯРС на полной мощности смертельно опасно из-за нарушения клеточной биохимии.']
          ]
        },
        {
          id: 'sar-maint',
          title: 'Автоматика САР',
          sub: 'Обслуживание контрмер',
          cat: 'Системы комплекса',
          lead: 'ИТС отвечает за исправность встроенных механизированных и программных контрмер комплекса, срабатывающих при тревоге.',
          items: [
            ['Блокировка и свет', 'Гермошлюзы и вентиляция («День закрытых дверей»), ослепляющие стробоскопы и ультразвук («Злые окулисты»).'],
            ['Силовые рубежи', 'Высоковольтные «Ворота Тесла» (от Приоритета C), газовые магистрали («Астма моей бабушки») и линии резервного питания.']
          ]
        },
        {
          id: 'reactor-locks',
          title: 'Реактор и гермошлюзы',
          sub: 'Инфраструктура Зоны-23',
          cat: 'Эксплуатация базы',
          lead: 'Автономное энергоснабжение и жизнеобеспечение арктического комплекса на острове Северный целиком держатся на ИТС.',
          items: [
            ['Энергоузел', 'Поддержание главного реактора, резервных дизель-генераторов, отопления и герметичной вентиляции с фильтрацией.'],
            ['Ремонт в опасной зоне', 'Выход к повреждённым камерам содержания и в тяжёлый сектор выполняется исключительно под вооружённым прикрытием СБ или МОГ.']
          ]
        }
      ]
    },
    'svc-sb': {
      hub: 'СБ',
      title: 'Служба безопасности (СБ)',
      stations: [
        {
          id: 'posts-kpp',
          title: 'Посты, КПП и блок D',
          sub: 'Охрана периметра',
          cat: 'Повседневная служба',
          lead: 'Основная задача СБ в штатной смене — поддержание пропускного режима и физическая охрана всех ключевых узлов Зоны-23.',
          items: [
            ['Ключевые рубежи', 'Внешние Врата, внутренние КПП между секторами, коридоры тяжёлого содержания и блок содержания класса D.'],
            ['Конвоирование', 'Вывод заключённых класса D на согласованные опыты НС и обеспечение безопасности учёных у камер содержания.']
          ]
        },
        {
          id: 'evac-protocol',
          title: 'Эвакуация за 2–3 минуты',
          sub: 'Действия при тревоге',
          cat: 'Протокол ЧС',
          lead: 'С момента запуска системы «День закрытых дверей» у охраны есть всего 2–3 минуты до автоматического закрытия гермодверей.',
          items: [
            ['Вывод персонала', 'СБ собирает гражданских сотрудников в ближайших убежищах, пересчитывает людей и передаёт прибывшим МОГ список пропавших.'],
            ['Сдерживание', 'Бойцы СБ прикрывают эвакуацию и удерживают ключевые шлюзы до высадки профильной группы МОГ.']
          ]
        },
        {
          id: 'sb-kir',
          title: 'Право подачи КИР',
          sub: 'Проводная линия O4',
          cat: 'Полномочия при ЧС',
          lead: 'Служба безопасности входит в узкий круг уполномоченных структур, которые могут отправить Код изоляционного реагирования напрямую в Штаб O4.',
          items: [
            ['Когда подаётся', 'При вооружённом штурме (Белый), обнаружении врага внутри (Серый), прорыве объекта или массовом бунте с угрозой сектору.'],
            ['Канал связи', 'Сигнал передаётся только по выделенной проводной линии, защищённой от радиопомех и перехвата.']
          ]
        },
        {
          id: 'agent-strelnikov',
          title: 'Дмитрий Стрельников',
          sub: 'Начальник СБ Зоны-19',
          cat: 'Канонический персонаж СБ',
          lead: 'Один из самых узнаваемых оперативников и начальников службы безопасности в классическом каноне Фонда SCP.',
          items: [
            ['Послужной список', 'Бывший командир МОГ и многолетний начальник СБ Зоны-19, благополучно завершивший службу в отставке.'],
            ['Характеристика', 'Суровый практик армейской закалки, жёстко держащий порядок на постах и не терпящий беспечности рядом с камерами SCP.']
          ]
        }
      ]
    },
    'svc-as': {
      hub: 'АС',
      title: 'Административная служба (АС)',
      stations: [
        {
          id: 'mathias-cavali',
          title: 'Матиас Кавали',
          sub: 'Директор Зоны-23',
          cat: 'Руководство RUS-Site-23',
          lead: 'Действующий директор арктической Исследовательской Зоны Содержания-23 на острове Северный.',
          items: [
            ['Зона ответственности', 'Координирует работу 714 сотрудников из разных филиалов Организации по более чем 30 научным и инженерным направлениям.'],
            ['Внешняя связь', 'Отвечает за взаимодействие с материковой Зоной-52 в Мурманской области и подачу запросов в Штаб O4.']
          ]
        },
        {
          id: 'site-authority',
          title: 'Полномочия дирекции',
          sub: 'Управление комплексом',
          cat: 'Административная власть',
          lead: 'Внутри границ своего комплекса директор Зоны обладает всей полнотой локальной административной власти над службами Зоны.',
          items: [
            ['Подчинённые службы', 'Руководит СБ, НС, МС, ИТС и службой снабжения, распределяет бюджет, кадры и утверждает график опытов.'],
            ['Дисциплинарный уровень', 'Разбирает мелкие служебные проступки на месте (не передавая их в СВТ), но не вправе вмешиваться в работу ОВБ, СВТ и АПАИБ.']
          ]
        },
        {
          id: 'canon-directors',
          title: 'Тильда Муз и Жан Актис',
          sub: 'Известные директора Фонда',
          cat: 'Канонические персонажи АС',
          lead: 'Знаковые руководители крупных комплексов в общем лоре Фонда SCP, показывающие масштаб и ответственность должности директора Зоны.',
          items: [
            ['Тильда Муз', 'Директор крупнейшей Зоны-19, авторитетный специалист по практической тауматургии и управлению сложнейшими объектами.'],
            ['Жан Актис', 'Директор Зоны-81 и один из ключевых административных руководителей североамериканской сети комплексов.']
          ]
        }
      ]
    },
    'svc-log': {
      hub: 'Снабжение',
      title: 'Служба снабжения',
      stations: [
        {
          id: 'site52-bridge',
          title: 'Мост Зона-52 — Зона-23',
          sub: 'Морские и воздушные рейсы',
          cat: 'Арктическая логистика',
          lead: 'Изолированное положение Зоны-23 на Новой Земле делает регулярные рейсы из материковой Зоны-52 (Мурманская область) критически важными.',
          items: [
            ['Транспорт', 'Ледоколы для тяжёлых грузов и топлива, транспортные вертолёты для срочных поставок, ротации специалистов и переброски МОГ.'],
            ['Режим безопасности', 'Графики рейсов засекречены — за окнами погоды и приходом судов следит скрытый пост Повстанцев Хаоса на юге острова.']
          ]
        },
        {
          id: 'warehouses',
          title: 'Склады и контейнеры',
          sub: 'Учёт и хранение',
          cat: 'Складская служба',
          lead: 'Служба снабжения поддерживает автономный запас базы на случай длительных полярных штормов и изоляции.',
          items: [
            ['Номенклатура', 'Реакторное и дизельное топливо, химические реагенты НС, медикаменты МС, амуниция СБ и продовольствие.'],
            ['Упаковка и контроль', 'Подготовка защищённых транспортных контейнеров и строгий учёт каждого ящика при входе и выходе через Внешние Врата.']
          ]
        }
      ]
    },
    'svc-apaib': {
      hub: 'АПАИБ',
      title: 'АПАИБ (RAISA)',
      stations: [
        {
          id: 'maria-jones',
          title: 'Мария Джонс',
          sub: 'Директор и советник при O5',
          cat: 'Канонический персонаж АПАИБ',
          lead: 'Бессменный директор Администрации по архивно-информационной безопасности и один из советников при Совете O5.',
          items: [
            ['Статус и влияние', 'Не подчиняется директорам Зон, контролирует ключевые потоки информации между комплексами и лично подписывает обязательные директивы АПАИБ.'],
            ['Характер работы', 'Известна жёстким, требовательным подходом к дисциплине документации — от точности архивов зависит выживание целых Зон.']
          ]
        },
        {
          id: 'scipnet-ud',
          title: 'Сеть SCiPNET и УД',
          sub: 'Контроль доступа 0–5',
          cat: 'Информационная инфраструктура',
          lead: 'Закрытая внутренняя сеть Фонда, в которой хранятся все досье SCP, протоколы экспериментов и служебные директивы.',
          items: [
            ['Разграничение прав', 'АПАИБ настраивает видимость каждого документа строго по уровню допуска (УД 0–5) и правилу локальной осведомлённости.'],
            ['Аудит обращений', 'Каждое открытие закрытого файла фиксируется; попытка несанкционированного доступа мгновенно передаётся в ОВБ.']
          ]
        },
        {
          id: 'censorship-info',
          title: 'Цензура и инфоугрозы',
          sub: 'Защита целостности данных',
          cat: 'Инфобезопасность',
          lead: 'АПАИБ занимается далеко не только архивами — её аналитики следят за безопасностью и достоверностью всех сведений в Фонде.',
          items: [
            ['Засекречивание', 'Утверждает цензуру, изъятие чувствительных координат и разделение версий документов для разных уровней допуска.'],
            ['Аномалии в файлах', 'Отслеживает информационные и меметические угрозы в отчётах, а также выявляет подделки и следы перестройки реальности в базах данных.']
          ]
        },
        {
          id: 'proto-15a',
          title: 'Протокол 15-А',
          sub: 'Глубокое хранение архивов',
          cat: 'Аварийный протокол',
          lead: 'Экстренная процедура защиты информационных активов комплекса при угрозе захвата базы Повстанцами Хаоса или тяжёлом прорыве.',
          items: [
            ['Порядок запуска', 'Активируется сотрудниками АПАИБ или автоматически вместе с системой «День закрытых дверей» (Коды Белый и Серый).'],
            ['Эффект', 'Мгновенно отключает внешние терминалы, шифрует локальные серверы и переводит секретные архивы в недоступное глубокое хранение.']
          ]
        }
      ]
    },
    'svc-ovb': {
      hub: 'ОВБ',
      title: 'Отдел внутренней безопасности (ОВБ)',
      stations: [
        {
          id: 'org-in-org',
          title: '«Организация в Организации»',
          sub: 'Автономия от Зон',
          cat: 'Статус ОВБ',
          lead: 'ОВБ намеренно выведен из-под власти директоров Зон и оперативного командования, чтобы ни один руководитель не мог замять расследование.',
          items: [
            ['Независимость', 'Агенты ОВБ подчиняются исключительно своему руководству и Совету O5, при этом сами не командуют СБ и МОГ.'],
            ['Скрытый состав', 'Часть сотрудников отдела работает открыто, а часть действует под прикрытием внутри обычных служб комплекса.']
          ]
        },
        {
          id: 'counter-intel',
          title: 'Контрразведка и лояльность',
          sub: 'Поиск агентов ПХ',
          cat: 'Оперативная работа',
          lead: 'Главный барьер против внутреннего предательства, саботажа и внедрённых ячеек Повстанцев Хаоса.',
          items: [
            ['Проверки кадров', 'Проводит негласный мониторинг сотрудников, проверяет каналы связи и выявляет контакты с враждебными организациями.'],
            ['Реакция на Код Серый', 'При проникновении противника под видом персонала координирует верификацию пропусков и приказов через Командный центр.']
          ]
        },
        {
          id: 'prosecutor-handoff',
          title: 'Следователь-прокурор',
          sub: 'Передача дел в СВТ',
          cat: 'Следствие и обвинение',
          lead: 'ОВБ проводит задержания, допросы и сбор доказательств, после чего не выносит судебный приговор сам, а передаёт дело в трибунал.',
          items: [
            ['Собранное досье', 'Все улики, записи камер, логи SCiPNET и протоколы допросов оформляются в официальное обвинительное дело.'],
            ['Роль на суде', 'На заседании СВТ именно следователь-прокурор ОВБ поддерживает обвинение и представляет доказательства коллегии судей.']
          ]
        }
      ]
    },
    'svc-svt': {
      hub: 'СВТ',
      title: 'Служба внутренних трибуналов (СВТ)',
      stations: [
        {
          id: 'collegiums',
          title: 'Три коллегии с 1944 года',
          sub: 'Париж, Вашингтон, Стокгольм',
          cat: 'Структура СВТ',
          lead: 'Постоянный независимый судебный орган Фонда, действующий с 1944 года отдельно от командной вертикали Зон.',
          items: [
            ['Старшая коллегия (Париж)', 'Координирует судебную практику и рассматривает наиболее резонансные дела межрегионального уровня.'],
            ['2-я и 3-я коллегии', 'Расположены в Вашингтоне и Стокгольме; охватывают комплексы разных полушарий и направляют выездные составы судей.']
          ]
        },
        {
          id: 'secretariat',
          title: 'Секретариат и исполнение',
          sub: 'Аппарат и приговоры',
          cat: 'Подразделения СВТ',
          lead: 'Помимо судейских коллегий, в состав СВТ входят два постоянных исполнительных органа.',
          items: [
            ['Секретариат', 'Регистрирует поступающие дела ОВБ, ведёт судебные протоколы, хранит прецеденты и рассылает официальные постановления.'],
            ['Группа исполнения наказаний', 'Обеспечивает точное выполнение вступивших в силу приговоров — от понижения допуска и перевода до исключительных мер.']
          ]
        },
        {
          id: 'trial-order',
          title: 'Порядок трибунала',
          sub: '1, 3 или 5 судей',
          cat: 'Судебная процедура',
          lead: 'СВТ не занимается мелкими бытовыми проступками (их разбирает директор Зоны) и судит исключительно за тяжкие правонарушения.',
          items: [
            ['Состав суда', 'В зависимости от тяжести обвинения дело слушают 1, 3 или 5 судей трибунала.'],
            ['Стороны процесса', 'Обвинение поддерживает следователь-прокурор ОВБ; институт адвокатов отсутствует — подсудимый защищает себя сам.'],
            ['Особые линии', 'Приговор СВТ обжалуется в Суде O3, а по делам высшей важности действует прямая дополнительная линия к Совету O5.']
          ]
        }
      ]
    },
    'svc-o3': {
      hub: 'Суд O3',
      title: 'Суд O3',
      stations: [
        {
          id: 'o3-appeal',
          title: 'Высшая апелляция',
          sub: 'Пересмотр решений СВТ',
          cat: 'Юрисдикция Суда O3',
          lead: 'Высшая судебная инстанция Фонда, стоящая над коллегиями СВТ в отдельной независимой ветви власти.',
          items: [
            ['Апелляции', 'Пересматривает спорные приговоры трибуналов СВТ при выявлении процессуальных нарушений или новых доказательств.'],
            ['Прецеденты', 'Формирует обязательные разъяснения по сложным правовым коллизиям внутри Организации.']
          ]
        },
        {
          id: 'o3-high-rank',
          title: 'Дела старшего руководства',
          sub: 'Особая подсудность',
          cat: 'Компетенция',
          lead: 'Обычный трибунал не всегда может судить носителей 4-го уровня допуска — такие дела передаются в Суд O3.',
          items: [
            ['Круг дел', 'Злоупотребления директоров Зон, халатность глав крупных отделов, сокрытие прорывов и нарушения высших директив.'],
            ['Независимость', 'Суд O3 полностью защищён от давления со стороны дирекций комплексов и Штаба O4.']
          ]
        },
        {
          id: 'o3-o5-veto',
          title: 'Исключительное вето O5',
          sub: 'Предел судебной власти',
          cat: 'Верховенство права',
          lead: 'Решения Суда O3 окончательны для всех служб, отделов и директоров Фонда SCP.',
          items: [
            ['Пересмотр', 'Единственный орган, обладающий полномочием отменить или изменить вступивший в силу вердикт Суда O3, — Совет O5.']
          ]
        }
      ]
    },
    'svc-o4': {
      hub: 'Штаб O4',
      title: 'Штаб O4',
      stations: [
        {
          id: 'o4-kir',
          title: 'Коды КИР и приоритеты A–E',
          sub: '12 цветов тревоги',
          cat: 'Протокол изоляции',
          lead: 'Штаб O4 принимает все проводные сигналы бедствия от Зон формата «Номер Зоны — Приоритет — Цвет».',
          items: [
            ['Приоритеты A–E', 'Задают норматив реагирования: от немедленного ответа менее 1 часа (A) до планового сбора до 72 часов (E).'],
            ['12 цветовых кодов', 'Мгновенно сообщают характер угрозы — от меметики (Жёлтый) и биоугрозы (Зелёный) до штурма (Белый) и краха Фонда (Хладное серебро).']
          ]
        },
        {
          id: 'o4-sar',
          title: 'Санкция тяжёлых САР',
          sub: '«Предохранитель» от B+',
          cat: 'Управление защитой',
          lead: 'Локальные системы вроде блокировки шлюзов включаются на месте, но самые разрушительные контрмеры требуют санкции сверху.',
          items: [
            ['«Предохранитель»', 'Старший оператор Штаба O4 выдаёт санкцию на подрыв поверхностных боеголовок «Альфа» начиная с Приоритета B.'],
            ['Контроль изоляции', 'Штаб утверждает степень блокировки комплекса и координирует отключение систем после зачистки.']
          ]
        },
        {
          id: 'o4-dispatch',
          title: 'Направление МОГ',
          sub: 'Оперативный вылет',
          cat: 'Координация сил',
          lead: 'Поскольку МОГ не входят в штат отдельных Зон, именно Штаб O4 поднимает по тревоге нужные подразделения.',
          items: [
            ['Профильный подбор', 'Направляет конкретную группу под цвет кода (например Эпсилон-11 при Синем или Бета-7 при Зелёном) с учётом логистики базы.']
          ]
        }
      ]
    },
    'svc-mog': {
      hub: 'МОГ',
      title: 'Мобильные оперативные группы (МОГ)',
      stations: [
        {
          id: 'mtf-e11',
          title: 'Эпсилон-11',
          sub: '«Девятихвостая лиса»',
          cat: 'Внутренняя зачистка',
          lead: 'Основное подразделение реагирования при прорывах содержания внутри комплексов Фонда.',
          items: [
            ['Коды тревоги', 'Синий (подвижный SCP), Суперсиний (разумный SCP) и Чёрный (неликвидируемая угроза).'],
            ['Задачи', 'Заход в изолированный комплекс, восстановление контроля над шлюзами, возврат сбежавших объектов в камеры и эвакуация отставших сотрудников.']
          ]
        },
        {
          id: 'mtf-nu7',
          title: 'Ню-7',
          sub: '«Удар молота»',
          cat: 'Тяжёлый батальон',
          lead: 'Ударное соединение батальонного уровня с бронетехникой, тяжёлым вооружением и авиационной поддержкой.',
          items: [
            ['Коды тревоги', 'Белый (внешний штурм), Серый (враг внутри) и Красный (крупномасштабный агрессор).'],
            ['Задачи', 'Отражение рейдов Повстанцев Хаоса, деблокада баз и совместная работа с Эта-5 против гигантских существ.']
          ]
        },
        {
          id: 'mtf-spec',
          title: 'Бета-7 и Эта-10',
          sub: 'Заражение и меметика',
          cat: 'Профильные группы',
          lead: 'Узкоспециализированные группы, вылетающие на угрозы, против которых бесполезно обычное огнестрельное оружие.',
          items: [
            ['Бета-7 («Шляпные болванчики»)', 'Код Зелёный: локализация вирусов, аномальных токсинов, радиации и полная дезактивация поражённых отсеков.'],
            ['Эта-10 («Не вижу зла»)', 'Код Жёлтый: подавление визуальных меметических и когнитивных угроз в паре со звуковой группой Эта-11.']
          ]
        },
        {
          id: 'mtf-a1',
          title: 'Альфа-1',
          sub: '«Багряная десница»',
          cat: 'Особое подчинение O5',
          lead: 'Элитная личная гвардия Совета O5, выведенная из обычного подчинения Штабу O4.',
          items: [
            ['Назначение', 'Охрана Смотрителей, эвакуация персонала класса A и проведение наиболее закрытых операций Фонда.'],
            ['Появление в Зонах', 'В обычных сменах не участвует — задействуется только при событиях стратегического масштаба.']
          ]
        }
      ]
    },
    'svc-o5': {
      hub: 'Совет O5',
      title: 'Совет O5',
      stations: [
        {
          id: 'o5-thirteen',
          title: '13 Смотрителей',
          sub: 'O5-1 — O5-13, УД 5',
          cat: 'Высшее командование',
          lead: 'Коллегиальный орган из тринадцати человек с абсолютным 5-м уровнем допуска и статусом персонала класса A.',
          items: [
            ['Секретность', 'Имена, внешность, биографии и текущее местонахождение Смотрителей строго засекречены даже от директоров Зон.'],
            ['Стратегия', 'Совет утверждает глобальную политику Организации, распределение ресурсов и долгосрочные протоколы сохранения «Завесы».']
          ]
        },
        {
          id: 'o5-isolation',
          title: 'Запрет контакта и Альфа-1',
          sub: 'Безопасность класса A',
          cat: 'Протокол защиты',
          lead: 'Потеря или ментальная компрометация хотя бы одного Смотрителя способна поставить под удар весь Фонд.',
          items: [
            ['Изоляция от SCP', 'Членам Совета категорически запрещён прямой контакт с любыми аномалиями; всю информацию они получают через отчёты и советников.'],
            ['Личная охрана', 'Немедленную эвакуацию и безопасность Совета обеспечивает МОГ Альфа-1 («Багряная десница»).']
          ]
        },
        {
          id: 'o5-veto-omega',
          title: '«Омега» и право вето',
          sub: 'Исключительные решения',
          cat: 'Высшие полномочия',
          lead: 'Наиболее необратимые меры в Фонде не могут быть приведены в действие без прямого одобрения Совета O5.',
          items: [
            ['«Досрочная пенсия»', 'Подземные боеголовки «Омега» для полного уничтожения скомпрометированного комплекса санкционирует только Совет O5.'],
            ['Судебное вето', 'Только Совет O5 имеет право пересмотреть или отменить вступивший в силу приговор Суда O3 и СВТ.']
          ]
        }
      ]
    }
  };

  const SUBNODE_META = {
    'amnestics': { kind: 'tech', tag: 'Препараты', chips: ['A–F', 'H', 'Омега'] },
    'mnestics': { kind: 'tech', tag: 'Препараты', chips: ['W', 'X', 'Y', 'Z'] },
    'class-e-quarantine': { kind: 'protocol', tag: 'Протокол' },
    'dr-mann': { kind: 'person', tag: 'Личное дело', initials: 'ЭМ' },
    'dr-glass': { kind: 'person', tag: 'Личное дело', initials: 'СГ' },
    'humes-kant': { kind: 'tech', tag: 'Прибор', chips: ['1 Юм', 'Кант'] },
    'ous-tests': { kind: 'protocol', tag: 'Регламент' },
    'dr-gears': { kind: 'person', tag: 'Личное дело', initials: 'ЧГ' },
    'dr-scranton': { kind: 'person', tag: 'Личное дело', initials: 'ТС' },
    'sra': { kind: 'tech', tag: 'Установка', chips: ['ЯРС', 'Юмы'] },
    'sar-maint': { kind: 'tech', tag: 'Система', chips: ['САР', 'Шлюзы'] },
    'reactor-locks': { kind: 'unit', tag: 'Инфраструктура', code: 'ЗОНА-23' },
    'posts-kpp': { kind: 'unit', tag: 'Рубежи', code: 'КПП И БЛОК D' },
    'evac-protocol': { kind: 'protocol', tag: 'Протокол' },
    'sb-kir': { kind: 'protocol', tag: 'Полномочия' },
    'agent-strelnikov': { kind: 'person', tag: 'Личное дело', initials: 'ДС' },
    'mathias-cavali': { kind: 'person', tag: 'Директор', initials: 'МК' },
    'site-authority': { kind: 'protocol', tag: 'Полномочия' },
    'canon-directors': { kind: 'person', tag: 'Директора', initials: 'ТМ' },
    'site52-bridge': { kind: 'unit', tag: 'Логистика', code: 'ЗОНА-52' },
    'warehouses': { kind: 'tech', tag: 'Склад', chips: ['Топливо', 'Реагенты'] },
    'maria-jones': { kind: 'person', tag: 'Личное дело', initials: 'МД' },
    'scipnet-ud': { kind: 'tech', tag: 'Сеть', chips: ['SCiPNET', 'УД 0–5'] },
    'censorship-info': { kind: 'protocol', tag: 'Инфобезопасность' },
    'proto-15a': { kind: 'protocol', tag: 'Протокол' },
    'org-in-org': { kind: 'protocol', tag: 'Статус' },
    'counter-intel': { kind: 'unit', tag: 'Контрразведка', code: 'КОД СЕРЫЙ' },
    'prosecutor-handoff': { kind: 'protocol', tag: 'Следствие' },
    'collegiums': { kind: 'unit', tag: 'Коллегии', code: 'С 1944' },
    'secretariat': { kind: 'unit', tag: 'Аппарат', code: 'СВТ' },
    'trial-order': { kind: 'protocol', tag: 'Процедура' },
    'o3-appeal': { kind: 'protocol', tag: 'Апелляция' },
    'o3-high-rank': { kind: 'unit', tag: 'Подсудность', code: 'УД 4–5' },
    'o3-o5-veto': { kind: 'protocol', tag: 'Предел власти' },
    'o4-kir': { kind: 'tech', tag: 'Коды', chips: ['A–E', '12 кодов'] },
    'o4-sar': { kind: 'protocol', tag: 'Санкция' },
    'o4-dispatch': { kind: 'unit', tag: 'Вылет', code: 'МОГ' },
    'mtf-e11': { kind: 'unit', tag: 'Опергруппа', code: 'ЭПСИЛОН-11' },
    'mtf-nu7': { kind: 'unit', tag: 'Батальон', code: 'НЮ-7' },
    'mtf-spec': { kind: 'tech', tag: 'Спецгруппы', chips: ['Бета-7', 'Эта-10'] },
    'mtf-a1': { kind: 'unit', tag: 'Гвардия O5', code: 'АЛЬФА-1' },
    'o5-thirteen': { kind: 'unit', tag: 'Смотрители', code: 'O5-1 — O5-13' },
    'o5-isolation': { kind: 'protocol', tag: 'Безопасность' },
    'o5-veto-omega': { kind: 'tech', tag: 'Крайние меры', chips: ['Омега', 'Вето'] }
  };

  const SVC_META = {
    'svc-o5':    { short: 'O5',     sub: 'Высший орган Фонда',  ud: 'УД 5',   ghosts: [] },
    'svc-o3':    { short: 'Суд O3', sub: 'Высшая коллегия',     ud: 'УД 4–5', ghosts: [{ target: 'svc-o5', label: '↑ Совет O5', x: 50, y: 8 }] },
    'svc-svt':   { short: 'СВТ',    sub: 'Трибуналы',           ud: 'УД 3–4', ghosts: [{ target: 'svc-o3', label: '↑ Суд O3', x: 42, y: 8 }, { target: 'svc-o5', label: '↗ Совет O5', x: 74, y: 10 }] },
    'svc-ovb':   { short: 'ОВБ',    sub: 'Контрразведка',       ud: 'УД 3–4', ghosts: [{ target: 'svc-o5', label: '↑ Совет O5', x: 50, y: 8 }, { target: 'svc-svt', label: '→ СВТ', x: 14, y: 84 }] },
    'svc-as':    { short: 'АС',     sub: 'Дирекция Зоны',       ud: 'УД 2–4', ghosts: [{ target: 'svc-o5', label: '↑ Совет O5', x: 50, y: 8 }] },
    'svc-sb':    { short: 'СБ',     sub: 'Охрана Зоны',         ud: 'УД 2–3', ghosts: [{ target: 'svc-as', label: '↑ АС (Дирекция)', x: 50, y: 8 }] },
    'svc-ns':    { short: 'НС',     sub: 'Научная служба',      ud: 'УД 2–3', ghosts: [{ target: 'svc-as', label: '↑ АС (Дирекция)', x: 50, y: 8 }] },
    'svc-ms':    { short: 'МС',     sub: 'Медицинская служба',  ud: 'УД 2–3', ghosts: [{ target: 'svc-as', label: '↑ АС (Дирекция)', x: 50, y: 8 }] },
    'svc-its':   { short: 'ИТС',    sub: 'Техническая служба',  ud: 'УД 1–3', ghosts: [{ target: 'svc-as', label: '↑ АС (Дирекция)', x: 50, y: 8 }] },
    'svc-log':   { short: 'Снабж.', sub: 'Логистика',           ud: 'УД 1–2', ghosts: [{ target: 'svc-as', label: '↑ АС (Дирекция)', x: 50, y: 8 }] },
    'svc-o4':    { short: 'O4',     sub: 'КИР и САР',           ud: 'УД 4',   ghosts: [{ target: 'svc-o5', label: '↑ Совет O5', x: 50, y: 8 }, { target: 'svc-mog', label: '↓ МОГ', x: 84, y: 86 }] },
    'svc-mog':   { short: 'МОГ',    sub: 'Опергруппы',          ud: 'УД 3–4', ghosts: [{ target: 'svc-o4', label: '↑ Штаб O4', x: 50, y: 8 }] },
    'svc-apaib': { short: 'АПАИБ',  sub: 'Директор М. Джонс',   ud: 'УД 3–5', ghosts: [{ target: 'svc-o5', label: '↑ Совет O5', x: 50, y: 8 }] }
  };

  // Organic 360-degree scattered coordinates [x%, y%] — varied per service, guaranteed 0 overlaps
  const SCATTER_PRESETS = {
    'svc-ms':    [[19, 24], [81, 27], [17, 73], [48, 86], [83, 68]],
    'svc-ns':    [[20, 26], [81, 31], [23, 79], [78, 74]],
    'svc-sb':    [[22, 23], [80, 29], [18, 74], [79, 78]],
    'svc-apaib': [[20, 28], [80, 24], [24, 78], [78, 73]],
    'svc-mog':   [[19, 25], [81, 32], [22, 77], [77, 75]],
    'svc-its':   [[19, 30], [81, 37], [46, 84]],
    'svc-as':    [[20, 27], [80, 35], [52, 84]],
    'svc-ovb':   [[19, 28], [81, 36], [56, 83]],
    'svc-svt':   [[18, 32], [82, 38], [48, 84]],
    'svc-o3':    [[21, 29], [80, 35], [44, 83]],
    'svc-o4':    [[19, 30], [81, 33], [42, 83]],
    'svc-o5':    [[20, 26], [80, 33], [49, 82]],
    'svc-log':   [[21, 37], [79, 67]]
  };

  let isRadialOpen = false;
  let activeBranchService = 'svc-o5';
  let activeSubId = null;

  function buildSubnodeHtml(st, pos, idx) {
    const meta = SUBNODE_META[st.id] || { kind: 'protocol', tag: st.cat };
    const styleAttr = `style="left:${pos[0]}%;top:${pos[1]}%;--burst-delay:${idx * 55}ms;"`;
    if (meta.kind === 'person') {
      return (
        `<button type="button" class="svc-subnode kind-person" ${styleAttr} data-sub-id="${st.id}" role="tab" aria-selected="false">` +
          `<span class="org-node-pips" aria-hidden="true"></span>` +
          `<span class="svc-person-avatar" aria-hidden="true">${meta.initials || 'SCP'}</span>` +
          `<span class="svc-person-body">` +
            `<span class="svc-subnode-tag">${meta.tag}</span>` +
            `<span class="svc-subnode-title">${st.title}</span>` +
            `<span class="svc-subnode-sub">${st.sub}</span>` +
          `</span>` +
        `</button>`
      );
    }
    if (meta.kind === 'tech') {
      const chips = (meta.chips || []).map(c => `<span class="svc-subnode-chip">${c}</span>`).join('');
      return (
        `<button type="button" class="svc-subnode kind-tech" ${styleAttr} data-sub-id="${st.id}" role="tab" aria-selected="false">` +
          `<span class="org-node-pips" aria-hidden="true"></span>` +
          `<span class="svc-subnode-tag">${meta.tag}</span>` +
          `<span class="svc-subnode-title">${st.title}</span>` +
          `<span class="svc-subnode-sub">${st.sub}</span>` +
          (chips ? `<span class="svc-subnode-chips">${chips}</span>` : '') +
        `</button>`
      );
    }
    if (meta.kind === 'unit') {
      return (
        `<button type="button" class="svc-subnode kind-unit" ${styleAttr} data-sub-id="${st.id}" role="tab" aria-selected="false">` +
          `<span class="org-node-pips" aria-hidden="true"></span>` +
          `<span class="svc-subnode-top">` +
            `<span class="svc-subnode-tag">${meta.tag}</span>` +
            (meta.code ? `<span class="svc-unit-code">${meta.code}</span>` : '') +
          `</span>` +
          `<span class="svc-subnode-title">${st.title}</span>` +
          `<span class="svc-subnode-sub">${st.sub}</span>` +
        `</button>`
      );
    }
    return (
      `<button type="button" class="svc-subnode kind-protocol" ${styleAttr} data-sub-id="${st.id}" role="tab" aria-selected="false">` +
        `<span class="org-node-pips" aria-hidden="true"></span>` +
        `<span class="svc-subnode-tag">${meta.tag}</span>` +
        `<span class="svc-subnode-title">${st.title}</span>` +
        `<span class="svc-subnode-sub">${st.sub}</span>` +
      `</button>`
    );
  }

  function renderRadialSwitcher(serviceId) {
    const sw = document.getElementById('svcRadialSwitcher');
    const ws = document.getElementById('servicesHierarchy');
    if (!sw || !ws) return;
    const order = ['svc-o5', 'svc-o3', 'svc-svt', 'svc-ovb', 'svc-as', 'svc-sb', 'svc-ns', 'svc-ms', 'svc-its', 'svc-log', 'svc-o4', 'svc-mog', 'svc-apaib'];
    sw.innerHTML = order.map(id => {
      const node = ws.querySelector(`.org-node[data-target="${id}"]`);
      const acc = node?.getAttribute('data-accent') || '#ffffff';
      const rgb = node?.getAttribute('data-rgb') || '255,255,255';
      const meta = SVC_META[id];
      const act = id === serviceId ? ' active' : '';
      return `<button type="button" class="svc-mini-pill${act}" data-radial-jump="${id}" style="--pill-accent:${acc};--pill-rgb:${rgb};">${meta.short}</button>`;
    }).join('');
  }

  function openRadialService(serviceId) {
    const ws = document.getElementById('servicesHierarchy');
    const view = document.getElementById('svcRadialView');
    const nodesEl = document.getElementById('svcRadialNodes');
    const data = SERVICES_METRO[serviceId];
    const meta = SVC_META[serviceId];
    if (!ws || !view || !nodesEl || !data || !meta) return;

    isRadialOpen = true;
    activeBranchService = serviceId;
    activeSubId = null;

    ws.classList.add('is-radial-open');
    view.hidden = false;
    view.style.animation = 'none';
    void view.offsetWidth;
    view.style.animation = '';

    renderRadialSwitcher(serviceId);

    const coords = SCATTER_PRESETS[serviceId] || [[20, 26], [80, 30], [22, 78], [78, 74], [50, 86]];
    const ghostsHtml = (meta.ghosts || []).map(g => {
      const gNode = ws.querySelector(`.org-node[data-target="${g.target}"]`);
      const gAcc = gNode?.getAttribute('data-accent') || '#ffffff';
      return `<button type="button" class="svc-radial-ghost" data-radial-jump="${g.target}" style="left:${g.x}%;top:${g.y}%;--ghost-accent:${gAcc};">${g.label}</button>`;
    }).join('');

    const coreHtml =
      `<button type="button" class="svc-radial-core" id="svcRadialCore" data-radial-core>` +
        `<span class="org-node-pips" aria-hidden="true"></span>` +
        `<span class="svc-radial-core-ud">${meta.ud}</span>` +
        `<span class="svc-radial-core-title">${data.hub}</span>` +
        `<span class="svc-radial-core-sub">${meta.sub}</span>` +
      `</button>`;

    const subsHtml = data.stations.map((st, idx) => buildSubnodeHtml(st, coords[idx] || [50, 82], idx)).join('');
    nodesEl.innerHTML = ghostsHtml + coreHtml + subsHtml;

    window.requestAnimationFrame(drawRadialLines);
    scheduleScrollProgress();
  }

  function closeRadialService() {
    const ws = document.getElementById('servicesHierarchy');
    const view = document.getElementById('svcRadialView');
    const svg = document.getElementById('svcRadialSvg');
    if (!ws || !view) return;

    isRadialOpen = false;
    activeSubId = null;
    ws.classList.remove('is-radial-open');
    view.hidden = true;
    if (svg) svg.innerHTML = '';

    if (activeBranchService) {
      ws.querySelectorAll('.dossier-panel[data-panel]').forEach(p => {
        p.classList.toggle('active', p.getAttribute('data-panel') === activeBranchService);
      });
    }
    scheduleScrollProgress();
  }

  function openServiceSubDetail(subId) {
    const ws = document.getElementById('servicesHierarchy');
    const nodesEl = document.getElementById('svcRadialNodes');
    const panel = document.getElementById('svcSubDetail');
    const data = SERVICES_METRO[activeBranchService];
    if (!ws || !nodesEl || !panel || !data) return;

    if (activeSubId === subId) {
      closeServiceSubDetail();
      return;
    }

    const st = data.stations.find(s => s.id === subId);
    if (!st) return;
    activeSubId = subId;

    nodesEl.querySelectorAll('[data-sub-id]').forEach(btn => {
      const isAct = btn.getAttribute('data-sub-id') === subId;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });

    const kvHtml = (st.items && st.items.length)
      ? `<div class="svc-sub-kv">${st.items.map(([k, v]) =>
          `<div class="svc-sub-kv-row"><span class="svc-sub-kv-key">${k}</span><span class="svc-sub-kv-val">${v}</span></div>`
        ).join('')}</div>`
      : '';

    panel.innerHTML =
      `<button type="button" class="svc-sub-back" data-sub-back>← ${data.title}</button>` +
      `<div class="org-panel-header">` +
        `<span class="svc-sub-cat">${st.cat}</span>` +
        `<h3>${st.title}</h3>` +
      `</div>` +
      `<p class="svc-sub-lead">${st.lead}</p>` +
      kvHtml;

    ws.querySelectorAll('.dossier-panel[data-panel]').forEach(p => {
      p.classList.toggle('active', p === panel);
    });

    window.requestAnimationFrame(drawRadialLines);
    scheduleScrollProgress();
  }

  function closeServiceSubDetail() {
    const ws = document.getElementById('servicesHierarchy');
    const nodesEl = document.getElementById('svcRadialNodes');
    activeSubId = null;
    if (nodesEl) {
      nodesEl.querySelectorAll('[data-sub-id]').forEach(btn => {
        btn.classList.remove('active');
        btn.setAttribute('aria-selected', 'false');
      });
    }
    if (ws && activeBranchService) {
      ws.querySelectorAll('.dossier-panel[data-panel]').forEach(p => {
        p.classList.toggle('active', p.getAttribute('data-panel') === activeBranchService);
      });
    }
    window.requestAnimationFrame(drawRadialLines);
    scheduleScrollProgress();
  }

  // Draw crisp angled circuit lines radiating in ALL directions from Center Core to scattered blocks
  function drawRadialLines() {
    const stage = document.getElementById('svcRadialStage');
    const svg = document.getElementById('svcRadialSvg');
    const core = document.getElementById('svcRadialCore');
    const ws = document.getElementById('servicesHierarchy');
    if (!isRadialOpen || !stage || !svg || !core || !ws) return;
    if (stage.offsetParent === null || window.innerWidth <= 1040) {
      svg.innerHTML = '';
      return;
    }

    const w = stage.clientWidth;
    const h = stage.clientHeight;
    if (!w || !h) return;
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.setAttribute('width', w);
    svg.setAttribute('height', h);

    const accent = ws.style.getPropertyValue('--tree-accent').trim() || '#3b82f6';
    const rgb = ws.style.getPropertyValue('--tree-rgb').trim() || '59,130,246';
    const baseStroke = `rgba(${rgb}, 0.45)`;

    // Use layout offset metrics (immune to scale entrance animation!)
    const boxOf = el => {
      const cx = Math.round(el.offsetLeft);
      const cy = Math.round(el.offsetTop);
      const hw = Math.round(el.offsetWidth / 2);
      const hh = Math.round(el.offsetHeight / 2);
      return { cx, cy, l: cx - hw, r: cx + hw, t: cy - hh, b: cy + hh, w: hw * 2, h: hh * 2 };
    };

    const c = boxOf(core);

    function routeAngled(target) {
      const dx = target.cx - c.cx;
      const dy = target.cy - c.cy;
      let sx, sy, sLeadX, sLeadY, ex, ey, eLeadX, eLeadY;

      if (Math.abs(dx) > Math.abs(dy) * 0.72) {
        // Horizontal-dominant departure (left / right side of core)
        if (dx > 0) {
          sx = c.r; sy = c.cy + Math.max(-18, Math.min(18, Math.round(dy * 0.14)));
          sLeadX = sx + 26; sLeadY = sy;
          ex = target.l; ey = target.cy;
          eLeadX = ex - 22; eLeadY = ey;
        } else {
          sx = c.l; sy = c.cy + Math.max(-18, Math.min(18, Math.round(dy * 0.14)));
          sLeadX = sx - 26; sLeadY = sy;
          ex = target.r; ey = target.cy;
          eLeadX = ex + 22; eLeadY = ey;
        }
      } else {
        // Vertical-dominant departure (top / bottom of core)
        if (dy > 0) {
          sx = c.cx + Math.max(-28, Math.min(28, Math.round(dx * 0.2))); sy = c.b;
          sLeadX = sx; sLeadY = sy + 24;
          ex = target.cx; ey = target.t;
          eLeadX = ex; eLeadY = ey - 20;
        } else {
          sx = c.cx + Math.max(-28, Math.min(28, Math.round(dx * 0.2))); sy = c.t;
          sLeadX = sx; sLeadY = sy - 22;
          ex = target.cx; ey = target.b;
          eLeadX = ex; eLeadY = ey + 18;
        }
      }

      const d = `M ${sx} ${sy} L ${sLeadX} ${sLeadY} L ${eLeadX} ${eLeadY} L ${ex} ${ey}`;
      return { d, sx, sy, ex, ey };
    }

    let baseSvg = '';
    let hiSvg = '';

    // Faint dashed hairlines to peripheral ghost related services
    stage.querySelectorAll('.svc-radial-ghost').forEach(gEl => {
      const g = boxOf(gEl);
      const r = routeAngled(g);
      baseSvg += `<path d="${r.d}" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.1" stroke-dasharray="4 4" />`;
      baseSvg += `<circle cx="${r.ex}" cy="${r.ey}" r="2.2" fill="rgba(255,255,255,0.34)" />`;
    });

    // Main angled radial branches to all scattered varied blocks
    stage.querySelectorAll('.svc-subnode').forEach(sEl => {
      const id = sEl.getAttribute('data-sub-id');
      const s = boxOf(sEl);
      const r = routeAngled(s);
      if (id === activeSubId) {
        hiSvg += `<path d="${r.d}" fill="none" stroke="${accent}" stroke-width="2.2" />`;
        hiSvg += `<circle cx="${r.sx}" cy="${r.sy}" r="3.2" fill="${accent}" />`;
        hiSvg += `<circle cx="${r.ex}" cy="${r.ey}" r="3.4" fill="#ffffff" stroke="${accent}" stroke-width="1.6" />`;
      } else {
        baseSvg += `<path d="${r.d}" fill="none" stroke="${baseStroke}" stroke-width="1.35" />`;
        baseSvg += `<circle cx="${r.sx}" cy="${r.sy}" r="2.4" fill="${baseStroke}" />`;
        baseSvg += `<circle cx="${r.ex}" cy="${r.ey}" r="2.6" fill="${accent}" />`;
      }
    });

    svg.innerHTML = baseSvg + hiSvg;
  }

  const svcWorkspaceEl = document.getElementById('servicesHierarchy');
  if (svcWorkspaceEl) {
    svcWorkspaceEl.addEventListener('click', (e) => {
      if (e.target.closest('#svcRadialBack')) {
        closeRadialService();
        return;
      }
      if (e.target.closest('[data-sub-back]') || e.target.closest('[data-radial-core]')) {
        closeServiceSubDetail();
        return;
      }
      const jumpBtn = e.target.closest('[data-radial-jump]');
      if (jumpBtn) {
        const jumpId = jumpBtn.getAttribute('data-radial-jump');
        const targetNode = svcWorkspaceEl.querySelector(`.org-node[data-target="${jumpId}"]`);
        if (targetNode) activateDossierTrigger(svcWorkspaceEl, targetNode, true);
        return;
      }
      const subBtn = e.target.closest('[data-sub-id]');
      if (subBtn) {
        openServiceSubDetail(subBtn.getAttribute('data-sub-id'));
      }
    });
  }

  window.addEventListener('resize', () => {
    window.requestAnimationFrame(drawRadialLines);
  }, { passive: true });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => window.requestAnimationFrame(drawRadialLines));
  }

  document.querySelectorAll('[data-dossier]').forEach(container => {
    container.querySelectorAll('[data-target]').forEach(el => {
      el.addEventListener('click', () => activateDossierTrigger(container, el, true));
    });
    const initial = container.querySelector('[data-target].active');
    if (initial) activateDossierTrigger(container, initial, false);
  });

  renderRoute(getRouteFromHash(), false);
})();
