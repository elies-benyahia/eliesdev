/* ===================================================
   i18n.js — Elies.dev Portfolio
   Theme toggle + FR/EN translations + loader + menu
   =================================================== */

// ── Safe storage (private mode / blocked storage) ──
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
};

// Apply theme instantly to avoid a flash
document.documentElement.dataset.theme = store.get('eb_theme') || 'dark';

// ── Translation dictionary ──────────────────────────
const T = {
  fr: {
    // Shared
    skip: 'Aller au contenu',
    nav_home: 'Accueil',
    nav_skills: 'Compétences',
    nav_projects: 'Projets',
    menu: 'Menu',
    theme_to_light: 'Passer au thème clair',
    theme_to_dark: 'Passer au thème sombre',
    scroll_top: 'Retour en haut',
    footer_txt: '© 2026 Elies B. · Portfolio DWWM · Île-de-France',
    footer_projects: '© 2026 Elies B. · Projets de formation · Île-de-France',
    new_tab: 'nouvel onglet',

    // Page titles & descriptions
    title_index: 'Elies.dev — Portfolio de développeur web en formation DWWM',
    desc_index: "Portfolio d'Elies B., développeur web en formation DWWM en Île-de-France : projets HTML, CSS, JavaScript, PHP et WordPress.",
    title_projects: 'Projets — Elies.dev',
    desc_projects: "Projets réalisés pendant ma formation DWWM : fan site, jeux Memory, livre d'or, module de connexion, Oclock, e-commerce et blog WordPress.",
    title_skills: 'Compétences — Elies.dev',
    desc_skills: 'Stack technique travaillée en formation DWWM : HTML, CSS, JavaScript, React, PHP, MySQL, Node.js, Git et GitHub.',

    // INDEX — Hero
    hero_lbl: 'Développeur web en formation DWWM · Île-de-France',
    hero_h1: 'Je construis des<br>interfaces web<br><em>propres et solides.</em>',
    hero_desc: "Je conçois des projets web pendant ma formation DWWM avec une attention particulière au design, à l'accessibilité et à la qualité du code. L'objectif : montrer des bases sérieuses et une progression concrète sur des projets réels.",
    hero_btn_p: 'Voir mes projets',
    hero_btn_s: 'Voir mes compétences →',
    pc_title: 'Développeur Web',
    pc_status: 'Disponible',
    pc_btn: 'Mes projets',
    stat1: 'Projets de formation',
    stat2: 'Technologies principales',
    stat3: 'Portfolio en évolution',

    // INDEX — Skills
    sec_skills: 'Ce que je maîtrise',
    svc1_title: 'Intégration frontend',
    svc1_desc: 'Maquettes transformées en pages responsives, avec une attention à la hiérarchie visuelle, à la lisibilité et aux composants réutilisables.',
    svc2_title: 'Logique JavaScript',
    svc2_desc: 'Interactions, gestion du DOM, formulaires et mini-applications. Je construis des comportements clairs et faciles à maintenir.',
    svc3_title: 'Back-end PHP / MySQL',
    svc3_desc: 'Formulaires, sessions, authentification et requêtes SQL. Je travaille les bases du back-end avec une logique propre et structurée.',
    svc4_title: 'WordPress & Git',
    svc4_desc: 'Création de contenus, thèmes personnalisés et suivi du code avec Git/GitHub pour garder un projet clair et versionné.',
    tag_a11y: 'Accessibilité',

    // INDEX — Path
    sec_path: 'Mon parcours',
    proc1_title: 'Formation DWWM',
    proc1_desc: 'Je développe mes compétences sur les fondamentaux du métier de développeur web et je les applique sur des projets concrets.',
    proc2_title: 'Projets concrets',
    proc2_desc: 'Je mets en pratique HTML, CSS, JavaScript, PHP, MySQL et WordPress sur des exercices et réalisations visibles dans le portfolio.',
    proc3_title: 'Montée en niveau',
    proc3_desc: 'Le portfolio évolue au fil de la formation pour montrer une progression lisible, des bases solides et une meilleure maîtrise du design et du code.',

    // INDEX — Recent projects
    sec_recent: 'Projets récents',
    all_projects: 'Tous les projets',
    proj1_name: 'Fan site Elden Ring',
    proj2_name: 'Jeu Memory',
    proj3_name: 'Oclock',

    // INDEX — CTA
    cta_h2: 'Portfolio en construction, <em>base solide</em>.',
    avail_txt: 'En formation DWWM, portfolio mis à jour régulièrement',
    cta_btn_p: 'Voir les projets →',
    cta_btn_s: 'Voir mon GitHub',

    // PROJECTS
    p_lbl: 'Portfolio · Formation',
    p_h1: 'Projets <em>réalisés pendant ma formation</em>',
    p_sub: 'Une sélection de projets faits pendant ma formation, sans démos ni contenus hors parcours. HTML, CSS, JavaScript, PHP et WordPress.',
    p_note: 'Les liens renvoient vers le code source quand il est disponible. Le site reste centré sur les projets de formation uniquement.',
    p_list: 'Liste de projets de formation',
    p_n: 'Projet de formation',
    p_demo: 'Démo',
    p_repo: 'Code source',
    chip_security: 'Sécurité',
    chip_theme: 'Thème personnalisé',
    p1_title: 'Fan site Elden Ring',
    p1_desc: 'Site fan dédié à Elden Ring, avec articles, galeries et forum.',
    p1_alt: "Capture d'écran du projet Fan site Elden Ring",
    p2_title: 'Jeu Memory',
    p2_desc: 'Jeu de mémoire en ligne réalisé avec JavaScript, PHP, HTML et CSS.',
    p2_alt: "Capture d'écran du jeu Memory",
    p3_title: "Livre d'or",
    p3_desc: "Livre d'or en ligne réalisé avec PHP, HTML et CSS.",
    p3_alt: "Capture d'écran du livre d'or",
    p4_title: 'Module de connexion',
    p4_desc: "Module d'authentification avec validation côté serveur, sessions et protection basique.",
    p4_alt: "Capture d'écran du module de connexion",
    p5_title: 'Oclock',
    p5_desc: 'Application horloge, timer et alarme avec thème clair/sombre et minuteur.',
    p5_alt: "Capture d'écran du projet Oclock",
    p6_title: 'Jeu Memory JS',
    p6_desc: 'Version JavaScript du jeu Memory, avec HTML et CSS.',
    p7_title: 'Foot Market',
    p7_desc: 'Boutique e-commerce fictive, réalisée en groupe, dédiée à la vente de crampons de football pour femmes.',
    p7_alt: "Capture d'écran de Foot Market",
    p8_title: 'One Piece Actu',
    p8_desc: 'Blog WordPress avec thème personnalisé, articles, catégories et page à propos.',

    // SKILLS
    s_lbl: 'Stack technique',
    s_h1: 'Des outils appris,<br>mis au service de<br><em>mes projets de formation.</em>',
    s_sub: 'Voici les technologies que je travaille pendant ma formation DWWM, du maquettage au back-end, en passant par la base de données et le versioning.',
    s_fe_lbl: 'Frontend',
    s_fe_strong: 'Interfaces & UI',
    s_be_lbl: 'Backend',
    s_be_strong: 'Serveur & BDD',
    s_tools_lbl: 'Outils',
    s_tools_strong: 'Workflow & DevOps',
    s_html5_desc: 'Sémantique, accessibilité et structure propre conforme aux standards W3C.',
    s_css3_desc: 'Flexbox, Grid, animations, responsive design, variables CSS et pseudo-éléments.',
    s_js_desc: "ES6+, manipulation du DOM, fetch API, gestion d'événements et logique métier.",
    s_react_desc: "Composants, hooks, état local, SPA et intégration d'API REST.",
    s_php_desc: 'Développement back-end, formulaires sécurisés, sessions et requêtes PDO.',
    s_mysql_desc: 'Conception de schémas, requêtes SQL, jointures et optimisation.',
    s_nodejs_desc: "Création d'API REST, routes avec Express, middleware et JSON.",
    s_git_desc: 'Versioning, branches, pull requests, résolution de conflits, collaboration.',
    s_tools_sec: 'Outils & environnements',
    s_tool_seo: 'SEO technique',
    s_approach_sec: 'Ma façon de travailler',
    s_ap1_title: 'Code propre, toujours',
    s_ap1_desc: 'Je livre du code lisible, commenté et maintenable, pensé pour évoluer au fil de la formation et des futurs projets.',
    s_ap2_title: 'Communication fluide',
    s_ap2_desc: "Je documente mes choix et je garde un suivi clair de l'avancement pour rendre chaque projet compréhensible rapidement.",
    s_ap3_title: 'Livraison dans les délais',
    s_ap3_desc: 'Je travaille avec des objectifs réalistes et un planning simple pour livrer des projets de formation propres et finis.'
  },

  en: {
    // Shared
    skip: 'Skip to content',
    nav_home: 'Home',
    nav_skills: 'Skills',
    nav_projects: 'Projects',
    menu: 'Menu',
    theme_to_light: 'Switch to light theme',
    theme_to_dark: 'Switch to dark theme',
    scroll_top: 'Back to top',
    footer_txt: '© 2026 Elies B. · DWWM portfolio · Île-de-France',
    footer_projects: '© 2026 Elies B. · Training projects · Île-de-France',
    new_tab: 'new tab',

    // Page titles & descriptions
    title_index: 'Elies.dev — Portfolio of a web developer in training',
    desc_index: 'Portfolio of Elies B., web developer in DWWM training in Île-de-France: HTML, CSS, JavaScript, PHP and WordPress projects.',
    title_projects: 'Projects — Elies.dev',
    desc_projects: 'Projects built during my DWWM training: fan site, Memory games, guestbook, login module, Oclock, e-commerce and a WordPress blog.',
    title_skills: 'Skills — Elies.dev',
    desc_skills: 'Tech stack practised during my DWWM training: HTML, CSS, JavaScript, React, PHP, MySQL, Node.js, Git and GitHub.',

    // INDEX — Hero
    hero_lbl: 'Web developer in DWWM training · Île-de-France',
    hero_h1: 'I build web<br>interfaces that are<br><em>clean and solid.</em>',
    hero_desc: 'I build web projects during my DWWM training with a focus on design, accessibility and code quality. The goal: show solid foundations and real, visible progress on actual projects.',
    hero_btn_p: 'View my projects',
    hero_btn_s: 'View my skills →',
    pc_title: 'Web Developer',
    pc_status: 'Available',
    pc_btn: 'My projects',
    stat1: 'Training projects',
    stat2: 'Core technologies',
    stat3: 'Evolving portfolio',

    // INDEX — Skills
    sec_skills: 'What I work with',
    svc1_title: 'Frontend integration',
    svc1_desc: 'Mockups turned into responsive pages, with care for visual hierarchy, readability and reusable components.',
    svc2_title: 'JavaScript logic',
    svc2_desc: 'Interactions, DOM handling, forms and mini-apps. I build behaviour that is clear and easy to maintain.',
    svc3_title: 'PHP / MySQL back-end',
    svc3_desc: 'Forms, sessions, authentication and SQL queries. I practise back-end fundamentals with clean, structured logic.',
    svc4_title: 'WordPress & Git',
    svc4_desc: 'Content creation, custom themes and code tracking with Git/GitHub to keep projects clear and versioned.',
    tag_a11y: 'Accessibility',

    // INDEX — Path
    sec_path: 'My path',
    proc1_title: 'DWWM training',
    proc1_desc: 'I am building my skills on the fundamentals of web development and applying them to concrete projects.',
    proc2_title: 'Concrete projects',
    proc2_desc: 'I put HTML, CSS, JavaScript, PHP, MySQL and WordPress into practice through exercises and builds shown in this portfolio.',
    proc3_title: 'Levelling up',
    proc3_desc: 'The portfolio grows with the training to show clear progress, solid foundations and better command of design and code.',

    // INDEX — Recent projects
    sec_recent: 'Recent projects',
    all_projects: 'All projects',
    proj1_name: 'Elden Ring fan site',
    proj2_name: 'Memory game',
    proj3_name: 'Oclock',

    // INDEX — CTA
    cta_h2: 'Portfolio in progress, <em>solid foundations</em>.',
    avail_txt: 'In DWWM training, portfolio updated regularly',
    cta_btn_p: 'View projects →',
    cta_btn_s: 'View my GitHub',

    // PROJECTS
    p_lbl: 'Portfolio · Training',
    p_h1: 'Projects <em>built during my training</em>',
    p_sub: 'A selection of projects made during my training, with no off-curriculum demos or content. HTML, CSS, JavaScript, PHP and WordPress.',
    p_note: 'Links point to the source code when it is available. The site stays focused on training projects only.',
    p_list: 'List of training projects',
    p_n: 'Training project',
    p_demo: 'Demo',
    p_repo: 'Source code',
    chip_security: 'Security',
    chip_theme: 'Custom theme',
    p1_title: 'Elden Ring fan site',
    p1_desc: 'Fan site dedicated to Elden Ring, with articles, galleries and a forum.',
    p1_alt: 'Screenshot of the Elden Ring fan site project',
    p2_title: 'Memory game',
    p2_desc: 'Online memory game built with JavaScript, PHP, HTML and CSS.',
    p2_alt: 'Screenshot of the Memory game',
    p3_title: 'Guestbook',
    p3_desc: 'Online guestbook built with PHP, HTML and CSS.',
    p3_alt: 'Screenshot of the guestbook',
    p4_title: 'Login module',
    p4_desc: 'Authentication module with server-side validation, sessions and basic protection.',
    p4_alt: 'Screenshot of the login module',
    p5_title: 'Oclock',
    p5_desc: 'Clock, timer and alarm app with light/dark theme and countdown.',
    p5_alt: 'Screenshot of the Oclock project',
    p6_title: 'Memory JS game',
    p6_desc: 'JavaScript version of the Memory game, with HTML and CSS.',
    p7_title: 'Foot Market',
    p7_desc: "Fictional e-commerce shop, built as a team, selling women's football boots.",
    p7_alt: 'Screenshot of Foot Market',
    p8_title: 'One Piece Actu',
    p8_desc: 'WordPress blog with a custom theme, posts, categories and an about page.',

    // SKILLS
    s_lbl: 'Tech stack',
    s_h1: 'Tools I have learned,<br>put to work in<br><em>my training projects.</em>',
    s_sub: 'These are the technologies I work with during my DWWM training, from mockups to back-end, through databases and version control.',
    s_fe_lbl: 'Frontend',
    s_fe_strong: 'Interfaces & UI',
    s_be_lbl: 'Backend',
    s_be_strong: 'Server & DB',
    s_tools_lbl: 'Tools',
    s_tools_strong: 'Workflow & DevOps',
    s_html5_desc: 'Semantic markup, accessibility and clean structure following W3C standards.',
    s_css3_desc: 'Flexbox, Grid, animations, responsive design, CSS variables and pseudo-elements.',
    s_js_desc: 'ES6+, DOM manipulation, fetch API, event handling and business logic.',
    s_react_desc: 'Components, hooks, local state, SPA and REST API integration.',
    s_php_desc: 'Back-end development, secure forms, sessions and PDO queries.',
    s_mysql_desc: 'Schema design, SQL queries, joins and optimisation.',
    s_nodejs_desc: 'Building REST APIs, Express routes, middleware and JSON.',
    s_git_desc: 'Versioning, branches, pull requests, conflict resolution, collaboration.',
    s_tools_sec: 'Tools & environments',
    s_tool_seo: 'Technical SEO',
    s_approach_sec: 'How I work',
    s_ap1_title: 'Clean code, always',
    s_ap1_desc: 'I write readable, commented and maintainable code, designed to evolve through the training and future projects.',
    s_ap2_title: 'Clear communication',
    s_ap2_desc: 'I document my choices and keep progress easy to follow so every project can be understood quickly.',
    s_ap3_title: 'On-time delivery',
    s_ap3_desc: 'I work with realistic goals and a simple plan to deliver clean, finished training projects.'
  }
};

// Project card helpers (number label + accessible link names)
['fr', 'en'].forEach(l => {
  const d = T[l];
  for (let i = 1; i <= 8; i++) {
    const t = d['p' + i + '_title'];
    d['p' + i + '_n'] = String(i).padStart(2, '0') + ' — ' + d.p_n;
    d['p' + i + '_demo'] = d.p_demo + ' — ' + t + ' (' + d.new_tab + ')';
    d['p' + i + '_repo'] = d.p_repo + ' — ' + t + ' (' + d.new_tab + ')';
  }
});

// ── Theme ──────────────────────────────────────────
function currentLang() { return store.get('eb_lang') === 'en' ? 'en' : 'fr'; }
function toggleTheme() {
  const t = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = t;
  store.set('eb_theme', t);
  _syncTheme(t);
}
function _syncTheme(t) {
  const s = document.getElementById('iconSun'), m = document.getElementById('iconMoon');
  const btn = document.getElementById('themeBtn');
  if (s && m) {
    s.style.display = t === 'dark' ? '' : 'none';
    m.style.display = t === 'light' ? '' : 'none';
  }
  if (btn) btn.setAttribute('aria-label', T[currentLang()][t === 'dark' ? 'theme_to_light' : 'theme_to_dark']);
}

// ── i18n ───────────────────────────────────────────
function setLang(l) {
  store.set('eb_lang', l);
  applyLang(l);
}
function applyLang(l) {
  const lang = T[l] || T.fr;
  document.documentElement.lang = l;
  ['FR', 'EN'].forEach(code => {
    const b = document.getElementById('lang' + code);
    if (!b) return;
    const on = code.toLowerCase() === l;
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', on);
  });
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.dataset.i18n;
    if (lang[k] !== undefined) el.textContent = lang[k];
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const k = el.dataset.i18nHtml;
    if (lang[k] !== undefined) el.innerHTML = lang[k];
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const k = el.dataset.i18nAria;
    if (lang[k] !== undefined) el.setAttribute('aria-label', lang[k]);
  });
  document.querySelectorAll('[data-i18n-alt]').forEach(el => {
    const k = el.dataset.i18nAlt;
    if (lang[k] !== undefined) el.alt = lang[k];
  });
  const page = document.body.dataset.page;
  if (page && lang['title_' + page]) {
    document.title = lang['title_' + page];
    const md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', lang['desc_' + page]);
  }
  const st = document.querySelector('.scroll-top');
  if (st) st.setAttribute('aria-label', lang.scroll_top);
  _syncTheme(document.documentElement.dataset.theme);
}

// ── Page loader ────────────────────────────────────
(function () {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const loader = document.createElement('div');
  loader.id = 'pageLoader';
  loader.setAttribute('aria-hidden', 'true');
  loader.innerHTML = [
    '<img class="ldr-logo" src="assets/img/logo.webp" alt="" width="90" height="82" draggable="false">',
    '<div class="ldr-code"><span class="ldr-line" id="ldrTxt"></span><span class="ldr-cursor"></span></div>',
    '<div class="ldr-bar-wrap"><div class="ldr-bar" id="ldrBar"></div></div>'
  ].join('');
  document.body.appendChild(loader);
  document.body.style.overflow = 'hidden';

  const lines = ['loading portfolio...', 'building components...', 'ready.'];
  let li = 0, ci = 0, done = false;
  const txtEl = document.getElementById('ldrTxt');
  const barEl = document.getElementById('ldrBar');

  let pct = 0;
  const barTick = setInterval(() => {
    pct = Math.min(pct + (Math.random() * 4 + 1), 94);
    barEl.style.width = pct + '%';
  }, 40);

  function typeNext() {
    if (done || li >= lines.length) return;
    const word = lines[li];
    if (ci <= word.length) {
      txtEl.textContent = word.substring(0, ci);
      ci++;
      setTimeout(typeNext, ci === word.length + 1 ? 400 : 38 + Math.random() * 28);
    } else {
      li++; ci = 0;
      setTimeout(typeNext, 180);
    }
  }
  if (reduced) txtEl.textContent = lines[0]; else typeNext();

  function dismiss() {
    if (done) return;
    done = true;
    clearInterval(barTick);
    barEl.style.transition = 'width .25s ease';
    barEl.style.width = '100%';
    setTimeout(() => {
      loader.classList.add('hidden');
      document.body.style.overflow = '';
      setTimeout(() => loader.remove(), 520);
    }, 280);
  }
  if (document.readyState === 'complete') setTimeout(dismiss, 300);
  else window.addEventListener('load', dismiss, { once: true });
  // Never block the page for more than 2.5s (slow mobile networks)
  setTimeout(dismiss, 2500);
})();

// ── Initialisation ─────────────────────────────────
(function () {
  applyLang(currentLang());
})();

// ── Mobile hamburger ────────────────────────────────
(function () {
  const burger = document.getElementById('hamburger');
  const mnav = document.getElementById('mobileNav');
  if (!burger || !mnav) return;
  const page = location.pathname.split('/').pop() || 'index.html';
  mnav.querySelectorAll('a').forEach(a => {
    const href = a.getAttribute('href');
    const active = href === page || href === page + '.html';
    a.classList.toggle('active', active);
    if (active) a.setAttribute('aria-current', 'page');
  });
  function setOpen(open, focusBurger) {
    burger.classList.toggle('open', open);
    mnav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    if (open) { const first = mnav.querySelector('a'); if (first) first.focus(); }
    else if (focusBurger) burger.focus();
  }
  burger.addEventListener('click', e => {
    e.stopPropagation();
    setOpen(!mnav.classList.contains('open'));
  });
  mnav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('click', e => {
    if (mnav.classList.contains('open') && !burger.contains(e.target) && !mnav.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mnav.classList.contains('open')) setOpen(false, true);
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && mnav.classList.contains('open')) setOpen(false);
  });
})();

// ── Scroll to top ───────────────────────────────────
(function () {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'scroll-top';
  btn.setAttribute('aria-label', T[currentLang()].scroll_top);
  btn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true" focusable="false"><path d="M18 15l-6-6-6 6"/></svg>';
  document.body.appendChild(btn);
  const update = () => {
    const vis = window.scrollY > 400;
    btn.classList.toggle('visible', vis);
    btn.tabIndex = vis ? 0 : -1;
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }));
})();
