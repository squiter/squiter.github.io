(() => {
  const UI_STRINGS = {
    en: {
      pageTitle: 'Brunno dos Santos (@squiter) — Projects & Links',
      pageDescription:
        'Personal portfolio and links for Brunno dos Santos (@squiter): macOS apps, RPG tools, Obsidian plugins, Emacs packages, and CLI utilities.',
      langSwitchAria: 'Language switcher',
      themeToggleAria: 'Toggle color theme',
      socialLinksAria: 'Social links',
      filtersAria: 'Filter projects by category',
      heroEyebrow: 'São Paulo, Brazil · Software Engineer',
      heroSubtitle:
        'Building small, focused software — desktop utilities, local-first apps, tabletop RPG tools, Obsidian plugins, and CLI utilities.',
      izumiLink: 'Izumi (Boston Terrier)',
      izumiShort: 'Izumi 🐾',
      filterAll: 'All',
      filterApps: 'Apps',
      filterRpg: 'RPG',
      filterPkm: 'Obsidian',
      filterCli: 'CLI & Tools',
      featuredHeading: 'Featured Showcase',
      featuredHint: 'Click any preview to inspect full size',
      toolsHeading: 'Other Tools & Packages',
      toolsHint: 'Smaller focused utilities & packages',
      footerNote: 'Built as a static GitHub Pages site by Brunno dos Santos.',
      inspectShot: 'Inspect',
      galleryCount: (n) => `${n} previews`,
      animatedGif: 'Live GIF',
      visitSite: 'Website',
      viewRepo: 'GitHub',
      openDemo: 'Open app',
      prevImageAria: 'Previous screenshot',
      nextImageAria: 'Next screenshot',
      closeLightboxAria: 'Close preview',
      viewProjectLink: 'Open project ↗',
      counterLabel: (i, total) => `${i} / ${total}`,
    },
    pt: {
      pageTitle: 'Brunno dos Santos (@squiter) — Projetos & Links',
      pageDescription:
        'Portfólio e links de Brunno dos Santos (@squiter): apps macOS, ferramentas de RPG, plugins do Obsidian, pacotes Emacs e utilitários CLI.',
      langSwitchAria: 'Selecionar idioma',
      themeToggleAria: 'Alternar tema claro/escuro',
      socialLinksAria: 'Redes e links',
      filtersAria: 'Filtrar projetos por categoria',
      heroEyebrow: 'São Paulo, Brasil · Engenheiro de Software',
      heroSubtitle:
        'Criando software enxuto e focado — utilitários para desktop, apps local-first, ferramentas de RPG de mesa, plugins de Obsidian e utilitários CLI.',
      izumiLink: 'Izumi (Boston Terrier)',
      izumiShort: 'Izumi 🐾',
      filterAll: 'Todos',
      filterApps: 'Apps',
      filterRpg: 'RPG',
      filterPkm: 'Obsidian',
      filterCli: 'CLI & Ferramentas',
      featuredHeading: 'Projetos em Destaque',
      featuredHint: 'Clique em qualquer imagem para ampliar',
      toolsHeading: 'Outras Ferramentas & Pacotes',
      toolsHint: 'Utilitários enxutos e pacotes open source',
      footerNote: 'Site estático no GitHub Pages por Brunno dos Santos.',
      inspectShot: 'Ampliar',
      galleryCount: (n) => `${n} telas`,
      animatedGif: 'GIF ao vivo',
      visitSite: 'Site',
      viewRepo: 'GitHub',
      openDemo: 'Abrir app',
      prevImageAria: 'Imagem anterior',
      nextImageAria: 'Próxima imagem',
      closeLightboxAria: 'Fechar visualização',
      viewProjectLink: 'Abrir projeto ↗',
      counterLabel: (i, total) => `${i} / ${total}`,
    },
  };

  const FEATURED_PROJECTS = [
    {
      id: 'moonvault',
      title: 'Moonvault',
      wide: true,
      accent: '#9b87f5',
      categories: ['apps', 'rpg'],
      language: 'TypeScript',
      windowLabel: 'moonvaultrpg.com',
      stageType: 'window',
      website: 'https://moonvaultrpg.com',
      tags: ['TTRPG', 'Worldbuilding', 'Local-first'],
      description: {
        en: 'Campaign and worldbuilding workspace built for tabletop RPG Game Masters — connecting lore, NPCs, locations, maps, and live session prep.',
        pt: 'Workspace de campanhas e worldbuilding para mestres de RPG de mesa — conectando lore, NPCs, locais, mapas e preparo de sessões.',
      },
      images: [
        {
          src: 'assets/projects/moonvault-campaign.jpg',
          alt: {
            en: 'Moonvault campaign overview showing world notes, session prep, and linked entities',
            pt: 'Visão geral de campanha no Moonvault com notas do mundo, preparo de sessão e entidades conectadas',
          },
          caption: {
            en: 'Campaign overview workspace',
            pt: 'Visão geral da campanha',
          },
        },
        {
          src: 'assets/projects/moonvault-graph.png',
          alt: {
            en: 'Moonvault relationship graph connecting lore, NPCs, locations, and monsters',
            pt: 'Grafo de relacionamentos do Moonvault conectando lore, NPCs, locais e monstros',
          },
          caption: {
            en: 'Interactive lore & NPC relationship graph',
            pt: 'Grafo interativo de lore e NPCs',
          },
        },
      ],
    },
    {
      id: 'feitin',
      title: 'Feitin',
      accent: '#b362ff',
      categories: ['apps'],
      language: 'Go',
      windowLabel: 'Self-hosted · PWA',
      stageType: 'window',
      repo: 'https://github.com/squiter/feitin',
      tags: ['Self-hosted', 'SQLite', 'Offline-first', 'PWA'],
      description: {
        en: 'Self-hosted, offline-first task manager built with Go, SQLite, and PWA — featuring shared household lists, natural-language quick add, and Web Push reminders.',
        pt: 'Gerenciador de tarefas self-hosted e offline-first feito com Go, SQLite e PWA — com listas compartilhadas, adição rápida em linguagem natural e lembretes via Web Push.',
      },
      images: [
        {
          src: 'assets/projects/feitin-desktop-dark.png',
          alt: {
            en: 'Feitin desktop dark theme (Lavanda) showing Today view and natural-language Quick Add',
            pt: 'Feitin no tema escuro Lavanda exibindo a visão Hoje e adição rápida em linguagem natural',
          },
          caption: {
            en: 'Lavanda (dark) — Today view & natural-language Quick Add',
            pt: 'Lavanda (escuro) — Visão Hoje e adição rápida em linguagem natural',
          },
        },
        {
          src: 'assets/projects/feitin-desktop-light.png',
          alt: {
            en: 'Feitin desktop light theme (Ametista) showing shared grocery list and collapsible sections',
            pt: 'Feitin no tema claro Ametista exibindo lista compartilhada de mercado e seções recolhíveis',
          },
          caption: {
            en: 'Ametista (light) — Shared lists & collapsible sections',
            pt: 'Ametista (claro) — Listas compartilhadas e seções recolhíveis',
          },
        },
        {
          src: 'assets/projects/feitin-mobile-pwa.png',
          alt: {
            en: 'Feitin installable mobile PWA interface on iOS',
            pt: 'Interface mobile do PWA instalável do Feitin no iOS',
          },
          caption: {
            en: 'Installable iOS / mobile PWA',
            pt: 'PWA instalável para iOS e mobile',
          },
        },
      ],
    },
    {
      id: 'cante',
      title: 'Cante',
      accent: '#2dd4bf',
      categories: ['apps'],
      language: 'Swift',
      stars: 3,
      windowLabel: 'macOS · Homebrew',
      stageType: 'contain',
      badgeKey: 'animatedGif',
      repo: 'https://github.com/squiter/cante',
      tags: ['macOS', 'Spotify', 'Overlay'],
      description: {
        en: 'Floating macOS desktop overlay that tracks Spotify playback and renders the current and next synced lyric lines in real time.',
        pt: 'Overlay flutuante para macOS que acompanha o Spotify e exibe a linha atual e a próxima da letra em tempo real.',
      },
      images: [
        {
          src: 'assets/projects/cante-demo.gif',
          alt: {
            en: 'Animated demo of Cante floating lyrics overlay on macOS',
            pt: 'Demo animada da overlay flutuante de letras do Cante no macOS',
          },
          caption: {
            en: 'Real-time floating lyrics overlay on macOS',
            pt: 'Overlay flutuante de letras em tempo real no macOS',
          },
        },
      ],
    },
    {
      id: 'tiny-wins',
      title: 'Tiny Wins',
      accent: '#f59e0b',
      categories: ['apps'],
      language: 'React Native',
      windowLabel: 'iOS · Android',
      stageType: 'phones',
      repo: 'https://github.com/squiter/tiny-wins',
      tags: ['Expo', 'SQLite', 'Local-first'],
      description: {
        en: 'A warm, local-first habit tracker built with React Native, Expo, and SQLite. Designed for calm daily check-ins in English and Portuguese.',
        pt: 'Rastreador de hábitos acolhedor e local-first feito com React Native, Expo e SQLite. Pensado para check-ins diários leves em PT e EN.',
      },
      images: [
        {
          src: 'assets/projects/tiny-wins-ios-dark.png',
          alt: {
            en: 'Tiny Wins habit tracker dark mode on iOS',
            pt: 'Tiny Wins no modo escuro no iOS',
          },
          caption: {
            en: 'Dark theme — daily check-in tiles',
            pt: 'Tema escuro — check-ins diários',
          },
        },
        {
          src: 'assets/projects/tiny-wins-ios-light.png',
          alt: {
            en: 'Tiny Wins habit tracker light mode on iOS',
            pt: 'Tiny Wins no modo claro no iOS',
          },
          caption: {
            en: 'Warm light theme on iOS',
            pt: 'Tema claro acolhedor no iOS',
          },
        },
      ],
    },
    {
      id: 'senhor-sr',
      title: 'Senhor SR',
      accent: '#a78bfa',
      categories: ['pkm'],
      language: 'TypeScript',
      windowLabel: 'Obsidian Plugin',
      stageType: 'window',
      repo: 'https://github.com/squiter/obsidian-sr-companion',
      tags: ['Obsidian', 'Spaced Repetition', 'Telemetry'],
      description: {
        en: 'Companion plugin for Obsidian Spaced Repetition adding bounded random review sessions, study streak dashboards, and Bases-ready telemetry.',
        pt: 'Plugin complementar para Obsidian Spaced Repetition com sessões aleatórias limitadas, dashboard de estatísticas e telemetria pronta para Bases.',
      },
      images: [
        {
          src: 'assets/projects/senhor-sr-dashboard.png',
          alt: {
            en: 'Senhor SR study statistics dashboard inside Obsidian',
            pt: 'Dashboard de estatísticas de estudo do Senhor SR no Obsidian',
          },
          caption: {
            en: 'Study statistics & retention dashboard',
            pt: 'Dashboard de estatísticas e retenção',
          },
        },
        {
          src: 'assets/projects/senhor-sr-modal.png',
          alt: {
            en: 'Senhor SR custom bounded review session modal',
            pt: 'Modal de sessão de revisão personalizada do Senhor SR',
          },
          caption: {
            en: 'Bounded custom review session picker',
            pt: 'Seletor de sessão de revisão limitada',
          },
        },
      ],
    },
  ];

  const TOOL_PROJECTS = [
    {
      name: 'bwop-sync',
      language: 'Go',
      categories: ['cli'],
      url: 'https://github.com/squiter/bwop-sync',
      description: {
        en: 'Sync a Bitwarden vault into 1Password cleanly via their official CLIs.',
        pt: 'Sincroniza um cofre Bitwarden para o 1Password usando as CLIs oficiais.',
      },
    },
    {
      name: 'calendar-busy-sync',
      language: 'TypeScript',
      categories: ['cli'],
      url: 'https://github.com/squiter/calendar-busy-sync',
      description: {
        en: 'Mirrors availability across multiple Google Calendar accounts as private Busy blocks via Apps Script.',
        pt: 'Espelha disponibilidade entre várias contas do Google Agenda como blocos Ocupado via Apps Script.',
      },
    },
    {
      name: 'mythic-gme',
      language: 'JavaScript',
      categories: ['rpg'],
      url: 'https://squiter.github.io/mythic-gme/',
      repoUrl: 'https://github.com/squiter/mythic-gme',
      description: {
        en: 'Web helper for the Mythic Game Master Emulator to run solo tabletop RPG sessions.',
        pt: 'Ferramenta web para o Mythic Game Master Emulator voltada a sessões solo de RPG de mesa.',
      },
    },
  ];

  let currentLang = detectInitialLang();
  let currentFilter = 'all';
  let lightboxState = null;

  const showcaseGrid = document.getElementById('showcase-grid');
  const toolsGrid = document.getElementById('tools-grid');
  const toolsSection = document.getElementById('tools-section');
  const featuredSection = showcaseGrid.closest('.showcase-section');
  const langButtons = Array.from(document.querySelectorAll('[data-lang-choice]'));
  const filterButtons = Array.from(document.querySelectorAll('[data-filter]'));
  const themeToggle = document.getElementById('theme-toggle');

  const lightbox = document.getElementById('lightbox');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxLink = document.getElementById('lightbox-link');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  function detectInitialLang() {
    const preset = document.documentElement.dataset.lang;
    if (preset === 'pt' || preset === 'en') return preset;
    const langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'];
    return langs.some((l) => /^pt\b/i.test(l)) ? 'pt' : 'en';
  }

  function t(key) {
    return UI_STRINGS[currentLang][key];
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function applyStaticTranslations() {
    document.documentElement.lang = currentLang === 'pt' ? 'pt-BR' : 'en';
    document.documentElement.dataset.lang = currentLang;
    document.title = t('pageTitle');
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t('pageDescription'));

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (typeof val === 'string') el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria-label');
      const val = t(key);
      if (typeof val === 'string') el.setAttribute('aria-label', val);
    });

    langButtons.forEach((btn) => {
      const active = btn.getAttribute('data-lang-choice') === currentLang;
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function renderStage(project) {
    const badgeText = project.badgeKey
      ? t(project.badgeKey)
      : project.images.length > 1
        ? t('galleryCount')(project.images.length)
        : t('inspectShot');

    if (project.stageType === 'phones') {
      const [first, second] = project.images;
      return `
        <button type="button" class="project-stage" data-open-lightbox="${project.id}" aria-label="${escapeHtml(project.title)} — ${escapeHtml(badgeText)}">
          <span class="stage-badge">${escapeHtml(badgeText)}</span>
          <div class="phone-stage">
            <div class="phone-bezel">
              <img src="${first.src}" alt="${escapeHtml(first.alt[currentLang])}" decoding="async">
            </div>
            <div class="phone-bezel is-secondary">
              <img src="${second.src}" alt="${escapeHtml(second.alt[currentLang])}" decoding="async">
            </div>
          </div>
        </button>
      `;
    }

    const cover = project.images[0];
    const mediaClass = project.stageType === 'contain' ? 'window-media is-contain' : 'window-media';
    return `
      <button type="button" class="project-stage" data-open-lightbox="${project.id}" aria-label="${escapeHtml(project.title)} — ${escapeHtml(badgeText)}">
        <span class="stage-badge">${escapeHtml(badgeText)}</span>
        <div class="window-frame">
          <div class="window-chrome">
            <span class="window-dots" aria-hidden="true"><i></i><i></i><i></i></span>
            <span class="window-label">${escapeHtml(project.windowLabel)}</span>
          </div>
          <div class="${mediaClass}">
            <img src="${cover.src}" alt="${escapeHtml(cover.alt[currentLang])}" decoding="async">
          </div>
        </div>
      </button>
    `;
  }

  function renderProjects() {
    const visibleFeatured = FEATURED_PROJECTS.filter(
      (p) => currentFilter === 'all' || p.categories.includes(currentFilter),
    );
    const visibleTools = TOOL_PROJECTS.filter(
      (p) => currentFilter === 'all' || p.categories.includes(currentFilter),
    );

    featuredSection.classList.toggle('is-hidden', visibleFeatured.length === 0);
    toolsSection.classList.toggle('is-hidden', visibleTools.length === 0);

    showcaseGrid.innerHTML = visibleFeatured
      .map((project) => {
        const wideClass = project.wide && currentFilter === 'all' ? ' is-wide' : '';
        const starsBadge = project.stars
          ? `<span class="badge"><span class="badge-star" aria-hidden="true">★</span>${project.stars}</span>`
          : '';
        const tagsHtml = project.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join('');
        const websiteBtn = project.website
          ? `<a class="card-btn card-btn-primary" href="${project.website}" target="_blank" rel="noopener noreferrer">${escapeHtml(t('visitSite'))} ↗</a>`
          : '';
        const repoBtnClass = project.website ? 'card-btn' : 'card-btn card-btn-primary';
        const repoBtn = project.repo
          ? `<a class="${repoBtnClass}" href="${project.repo}" target="_blank" rel="noopener noreferrer">${escapeHtml(t('viewRepo'))} ↗</a>`
          : '';

        return `
          <article class="project-card${wideClass}" style="--card-accent: ${project.accent}">
            ${renderStage(project)}
            <div class="card-body">
              <div class="card-top">
                <h3 class="card-title">${escapeHtml(project.title)}</h3>
                <div class="meta-badges">
                  <span class="badge">${escapeHtml(project.language)}</span>
                  ${starsBadge}
                </div>
              </div>
              <p class="card-desc">${escapeHtml(project.description[currentLang])}</p>
              <div class="card-footer">
                <div class="card-tags">${tagsHtml}</div>
                <div class="card-actions">
                  ${websiteBtn}
                  ${repoBtn}
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    toolsGrid.innerHTML = visibleTools
      .map((tool) => {
        const starsBadge = tool.stars
          ? `<span class="badge"><span class="badge-star" aria-hidden="true">★</span>${tool.stars}</span>`
          : '';
        const actionLabel = tool.repoUrl ? t('openDemo') : t('viewRepo');
        return `
          <a class="tool-card" href="${tool.url}" target="_blank" rel="noopener noreferrer">
            <div class="tool-top">
              <h3 class="tool-name">${escapeHtml(tool.name)}</h3>
              <div class="meta-badges">
                ${starsBadge}
              </div>
            </div>
            <p class="tool-desc">${escapeHtml(tool.description[currentLang])}</p>
            <div class="tool-foot">
              <span>${escapeHtml(tool.language)}</span>
              <span class="tool-arrow">${escapeHtml(actionLabel)} ↗</span>
            </div>
          </a>
        `;
      })
      .join('');
  }

  function updateLightboxView() {
    if (!lightboxState) return;
    const { project, index } = lightboxState;
    const item = project.images[index];
    const total = project.images.length;

    lightboxTitle.textContent = project.title;
    lightboxCaption.textContent = item.caption[currentLang];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt[currentLang];
    lightboxCounter.textContent = t('counterLabel')(index + 1, total);
    lightboxLink.href = project.website || project.repo;
    lightboxLink.textContent = t('viewProjectLink');

    const hasMultiple = total > 1;
    lightboxPrev.hidden = !hasMultiple;
    lightboxNext.hidden = !hasMultiple;
  }

  function openLightbox(projectId) {
    const project = FEATURED_PROJECTS.find((p) => p.id === projectId);
    if (!project || !project.images.length) return;
    lightboxState = { project, index: 0, opener: document.activeElement };
    updateLightboxView();
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    document.getElementById('lightbox-close').focus();
  }

  function closeLightbox() {
    if (!lightboxState) return;
    const opener = lightboxState.opener;
    lightboxState = null;
    lightbox.hidden = true;
    lightboxImg.removeAttribute('src');
    document.body.style.overflow = '';
    if (opener && typeof opener.focus === 'function') opener.focus();
  }

  function stepLightbox(delta) {
    if (!lightboxState) return;
    const total = lightboxState.project.images.length;
    lightboxState.index = (lightboxState.index + delta + total) % total;
    updateLightboxView();
  }

  function setLanguage(lang, persist) {
    if (lang !== 'en' && lang !== 'pt') return;
    currentLang = lang;
    if (persist) {
      try {
        localStorage.setItem('squiter-lang', lang);
      } catch (_) {}
    }
    applyStaticTranslations();
    renderProjects();
    if (lightboxState) updateLightboxView();
  }

  function setFilter(filter) {
    currentFilter = filter;
    filterButtons.forEach((btn) => {
      const active = btn.getAttribute('data-filter') === filter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    renderProjects();
  }

  function toggleTheme() {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('squiter-theme', next);
    } catch (_) {}
  }

  // Event listeners
  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.getAttribute('data-lang-choice'), true));
  });

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => setFilter(btn.getAttribute('data-filter')));
  });

  themeToggle.addEventListener('click', toggleTheme);

  showcaseGrid.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-open-lightbox]');
    if (!trigger) return;
    openLightbox(trigger.getAttribute('data-open-lightbox'));
  });

  lightbox.addEventListener('click', (event) => {
    if (event.target.hasAttribute('data-lightbox-close')) closeLightbox();
  });

  lightboxPrev.addEventListener('click', () => stepLightbox(-1));
  lightboxNext.addEventListener('click', () => stepLightbox(1));

  document.addEventListener('keydown', (event) => {
    if (!lightboxState) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') stepLightbox(-1);
    if (event.key === 'ArrowRight') stepLightbox(1);
  });

  // Initial render
  applyStaticTranslations();
  renderProjects();
})();
