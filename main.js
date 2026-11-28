(function () {
  'use strict';
  const root = document.documentElement;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  };
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── French strings (English lives in the HTML) ── */
  const FR = {
    'nav.1': 'Fondations', 'nav.2': 'Spécialisation', 'nav.3': 'Recherche', 'nav.4': 'Projets', 'nav.5': 'Contact',
    'pro.k': 'Ingénieure IA · Paris',
    'pro.role': 'Intelligence artificielle et cybersécurité',
    'pro.p': "Master en ingénierie informatique, cybersécurité et intelligence artificielle de l'Université de Cagliari, avec six mois de recherche au CNAM Paris. Je cherche une thèse financée ou un poste en machine learning en France.",
    'pro.cv': 'CV (PDF)', 'pro.start': 'Mon parcours', 'pro.contact': 'Contact',
    'pro.f1': 'Cybersécurité et IA, 2026', 'pro.f2u': 'mois', 'pro.f2': 'de recherche en ML au CNAM Paris',
    'pro.f3': "d'AUC en test sur SWaT avec ma méthode de graphe", 'pro.f4': 'langues : arabe, français, anglais, italien',
    'take.k': 'Ce que j’en retiens',

    'c1.k': '01 · Fondations',
    'c1.h': 'Systèmes embarqués et signaux réels',
    'c1.p1': "J'ai suivi une formation d'ingénieure à l'ENETCOM Sfax, avec une licence TIC (spécialité IoT) et un master 1 en systèmes embarqués. Chez ESSE, j'ai conçu un système portable de mesure EMG : firmware ESP32, capteurs sur deux groupes musculaires, application Flutter synchronisée en temps réel avec Firebase et traitement du signal sous MATLAB.",
    'c1.p2': "Sa validation sur plus de 20 sessions de test supervisées m'a appris à travailler avec des données bruitées et incomplètes, et à les vérifier avec soin avant d'en tirer des conclusions.",
    'c1.f1': '<b>Licence TIC, spécialité IoT</b>, puis master 1 en systèmes embarqués',
    'c1.f2': '<b>Quatre stages</b> : STEG, IGL Distribution, ESSE, Exadev',
    'c1.f3': '<b>Du matériel au web</b> : afficheur Arduino, plateforme e-commerce Laravel',
    'c1.q': 'Des résultats fiables commencent par des données fiables.',

    'c2.k': '02 · Spécialisation',
    'c2.h': 'Intelligence artificielle et cybersécurité',
    'c2.p1': "Je suis partie en Italie pour un master en ingénierie informatique, cybersécurité et intelligence artificielle, à l'Université de Cagliari, avec des cours de machine learning, de deep learning, de vision par ordinateur et de sécurité.",
    'c2.p2': "J'ai développé un classifieur d'images de cancer de la peau sur plus de 500 images, avec plus de 90 % de précision, et j'ai été sélectionnée pour un échange Erasmus au CNAM Paris.",
    'c2.s1': "de précision en classification d'images médicales",
    'c2.s2': "images dans mon projet de classification du cancer de la peau",

    'c3.k': '03 · Recherche',
    'c3.h': 'Machine learning pour la sécurité des réseaux',
    'c3.p1': "Pendant mon semestre Erasmus au CNAM Paris, j'ai étudié la sécurité réseau, le big data, la forensique et l'analyse de malwares. J'ai ensuite rejoint l'équipe de recherche ROC pour un stage de recherche de six mois (septembre 2025 à mars 2026) sur la détection d'anomalies à base de graphes.",
    'c3.b1k': 'Le problème',
    'c3.b1': "Un réseau de neurones sur graphes ne vaut que par le graphe qu'on lui donne. Dans les vrais systèmes de supervision, les dépendances entre variables sont inconnues, et leurs noms sont souvent anonymisés.",
    'c3.b2k': 'Mon approche',
    'c3.b2': "Une méthode de construction de graphe qui n'utilise que les signaux : la PCA garde les motifs principaux, et le Dynamic Time Warping compare les signaux par leur forme, malgré les décalages temporels. Elle ne demande aucun nom de variable et s'intègre au framework GraGOD sans modifier les modèles.",
    'c3.b3k': 'Le résultat, sur le jeu de données industriel SWaT',
    'c3.r1': 'GDN sans graphe', 'c3.r2': 'GDN avec mon graphe PCA + DTW',
    'c3.r3': 'AUC en test. Le modèle GCN progresse aussi, de 90 % à 95,37 %.',
    'c3.p2': "Sur CISCO et WADI, les résultats sont restés proches du hasard pour toutes les configurations de graphe, ce qui désigne la qualité des données comme principale limite. C'est ce qui m'attire vers la recherche sur de meilleures données réseau.",
    'c3.tk': 'Séminaire de l’équipe ROC · CNAM Paris · 10 décembre 2025',
    'c3.tl': 'Voir la page du séminaire ↗',

    'c4.k': '04 · Projets',
    'c4.h': 'Projets appliqués',
    'p1.d': "Prédit la durée de vie restante de moteurs d'avion : ingestion, prétraitement, modèle et interface de prédiction.",
    'p2.d': "Un serveur de classification d'images avec des modèles TorchVision : envoi, transformations, histogrammes et résultats téléchargeables.",
    'p3.d': 'Classe les mots de passe en faibles, moyens et forts avec des variables TF-IDF et une comparaison de modèles supervisés.',
    'p4.d': 'Une boutique tech avec catalogue, panier, paiement, formulaires de contact et tableau de bord admin.',
    'p.site': 'Site en ligne ↗',
    't.ml': 'Machine learning', 't.sec': 'Sécurité', 't.code': 'Code', 't.sys': 'Systèmes',
    't.secv': 'Détection d’intrusions · sécurité réseau · forensique · analyse de malwares',

    'c5.k': '05 · Prochaine étape',
    'c5.h': 'Ouverte aux thèses et aux postes en machine learning',
    'c5.p': "J'ai obtenu mon master en septembre 2026. Je suis à Paris et disponible dès maintenant. Je m'intéresse au machine learning sur graphes, à la détection d'anomalies, aux séries temporelles et au machine learning pour les réseaux et la sécurité.",
    'ask.k': 'Interroger mon assistant',
    'chip.research': 'Sur quoi porte ta recherche ?', 'chip.phd': 'Tu cherches une thèse ?',
    'chip.projects': 'Montre-moi tes projets', 'chip.stack': 'Tes outils ?',
    'ask.label': 'Poser une question à Eya', 'ask.ph': 'Posez-moi une question…',
    'ask.note': "Les réponses viennent d'un assistant IA qui connaît mon CV. Pour tout ce qui est important, écrivez-moi.",
  };


  const GREETING = {
    en: "Hello! Ask me about my research, my projects or the positions I am looking for.",
    fr: "Bonjour ! Posez-moi une question sur ma recherche, mes projets ou les postes que je recherche.",
  };

  /* Prepared answers: used for the chips when the AI is unavailable. */
  const CANNED = {
    en: {
      research: "During my research internship at CNAM Paris I worked on anomaly detection for cybersecurity: a preprocessing pipeline over 4 benchmark datasets and a training and evaluation workflow for graph neural network intrusion detection. My thesis combined PCA, Dynamic Time Warping and GNNs on multivariate time series from the SWaT industrial dataset.",
      phd: "Yes! I finished my M.Sc. in Cybersecurity and Artificial Intelligence in September 2026 and I'm looking for a funded PhD in France, ideally around graph ML, anomaly detection, time series or ML for security. I'm based in Paris and available now.",
      projects: "A few of them: AeroRUL (predictive maintenance on NASA CMAPSS), VisionLab (an image classification server with TorchVision), PassGuard (password strength classification) and Zedify (a Laravel e-commerce platform). They're all in the Projects section with live links.",
      stack: "Mostly Python with PyTorch, scikit-learn, pandas and NumPy, plus TensorFlow/Keras. I also work with C/C++, MATLAB, Laravel and Flutter, and on the hardware side ESP32, Arduino and Raspberry Pi.",
      contact: "The easiest is email: eyazineddine902@gmail.com. You can also find me on LinkedIn (linkedin.com/in/eyazineddine).",
      offline: "My assistant is offline right now. The best way to ask me is by email: eyazineddine902@gmail.com.",
      busy: "That's a lot of questions at once! Give it a minute, or email me at eyazineddine902@gmail.com.",
    },
    fr: {
      research: "Pendant mon stage de recherche au CNAM Paris, j'ai travaillé sur la détection d'anomalies pour la cybersécurité : une chaîne de prétraitement sur 4 jeux de données de référence et un protocole d'entraînement et d'évaluation de modèles GNN pour la détection d'intrusions. Mon mémoire combinait ACP, Dynamic Time Warping et GNN sur les séries temporelles du jeu de données industriel SWaT.",
      phd: "Oui ! J'ai obtenu mon master en cybersécurité et intelligence artificielle en septembre 2026 et je cherche une thèse financée en France, idéalement autour du graph ML, de la détection d'anomalies, des séries temporelles ou du ML pour la sécurité. Je suis à Paris et disponible dès maintenant.",
      projects: "Quelques-uns : AeroRUL (maintenance prédictive sur NASA CMAPSS), VisionLab (serveur de classification d'images avec TorchVision), PassGuard (classification de la robustesse des mots de passe) et Zedify (plateforme e-commerce Laravel). Tout est dans la section Projets, avec les liens.",
      stack: "Surtout Python avec PyTorch, scikit-learn, pandas et NumPy, et aussi TensorFlow/Keras. Je travaille aussi en C/C++, MATLAB, Laravel et Flutter, et côté matériel avec ESP32, Arduino et Raspberry Pi.",
      contact: "Le plus simple est l'email : eyazineddine902@gmail.com. Tu peux aussi me trouver sur LinkedIn (linkedin.com/in/eyazineddine).",
      offline: "Mon assistant est hors ligne pour le moment. Le mieux est de m'écrire : eyazineddine902@gmail.com.",
      busy: "Beaucoup de questions d'un coup ! Réessaie dans une minute, ou écris-moi à eyazineddine902@gmail.com.",
    },
  };

  /* ── Language ── */
  const EN = {};
  document.querySelectorAll('[data-i18n]').forEach(el => { EN[el.dataset.i18n] = el.innerHTML; });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => { EN[el.dataset.i18nPh] = el.placeholder; });
  let lang = root.lang === 'fr' ? 'fr' : 'en';
  const langBtn = document.getElementById('langBtn');

  function applyLang() {
    const dict = lang === 'fr' ? FR : EN;
    document.querySelectorAll('[data-i18n]').forEach(el => { const v = dict[el.dataset.i18n]; if (v != null) el.innerHTML = v; });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => { const v = dict[el.dataset.i18nPh]; if (v != null) el.placeholder = v; });
    root.lang = lang;
    langBtn.textContent = lang === 'fr' ? 'EN' : 'FR';
    langBtn.setAttribute('aria-label', lang === 'fr' ? 'Switch to English' : 'Passer en français');
  }
  langBtn.addEventListener('click', () => {
    lang = lang === 'fr' ? 'en' : 'fr';
    store.set('lang', lang);
    applyLang();
    if (!history.length) typeInto(GREETING[lang]);
  });
  applyLang();

  /* ── Theme ── */
  document.getElementById('themeBtn').addEventListener('click', () => {
    const light = root.classList.toggle('light');
    store.set('theme', light ? 'light' : 'dark');
    if (window._setTiles) window._setTiles(light);
  });

  /* ── Speech bubble ── */
  const bubble = document.getElementById('bubble');
  const bubbleText = document.getElementById('bubbleText');
  let typingTimer = null;

  function typeInto(text) {
    clearInterval(typingTimer);
    bubble.classList.remove('thinking');
    if (reduced) { bubbleText.textContent = text; return; }
    let i = 0;
    bubbleText.textContent = '';
    const step = Math.max(1, Math.round(text.length / 220));
    typingTimer = setInterval(() => {
      i += step;
      bubbleText.textContent = text.slice(0, i);
      if (i >= text.length) clearInterval(typingTimer);
    }, 22);
  }
  function thinking() {
    clearInterval(typingTimer);
    bubble.classList.add('thinking');
    bubbleText.innerHTML = '<span class="dots" aria-label="…"><span></span><span></span><span></span></span>';
  }
  // Type the greeting only once the chat scrolls into view.
  if ('IntersectionObserver' in window) {
    const go = new IntersectionObserver(es => {
      if (es[0].isIntersecting) { if (!history.length) typeInto(GREETING[lang]); go.disconnect(); }
    }, { threshold: 0.4 });
    go.observe(bubble);
  } else typeInto(GREETING[lang]);

  /* ── Chat ── */
  const history = [];
  const form = document.getElementById('askForm');
  const input = document.getElementById('askInput');
  const sendBtn = document.getElementById('askBtn');
  let busy = false;

  async function ask(question, cannedKey) {
    if (busy || !question.trim()) return;
    busy = true; sendBtn.disabled = true;
    thinking();
    let answer = null;
    try {
      const r = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, history: history.slice(-6), lang }),
      });
      if (r.status === 429) answer = CANNED[lang].busy;
      else if (r.ok) { const d = await r.json(); answer = (d && d.answer) || null; }
    } catch (e) { /* network or no backend: fall through */ }
    if (!answer) answer = cannedKey ? CANNED[lang][cannedKey] : CANNED[lang].offline;
    history.push({ role: 'user', content: question }, { role: 'assistant', content: answer });
    typeInto(answer);
    busy = false; sendBtn.disabled = false;
  }

  document.getElementById('chips').addEventListener('click', e => {
    const b = e.target.closest('.chip');
    if (b) ask(b.textContent.trim(), b.dataset.q);
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const q = input.value.trim();
    if (!q) return;
    input.value = '';
    ask(q, null);
  });

  /* ── Reading progress + active chapter ── */
  const bar = document.getElementById('progressBar');
  const links = [...document.querySelectorAll('.chapters a')];
  const chapters = links.map(a => document.querySelector(a.getAttribute('href')));
  function onScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
    const y = window.scrollY + window.innerHeight * 0.4;
    let cur = -1;
    chapters.forEach((s, i) => { if (s && s.offsetTop <= y) cur = i; });
    links.forEach((a, i) => a.classList.toggle('active', i === cur));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── Reveal on scroll (content is visible by default; only below-the-fold items animate in) ── */
  const revealEls = document.querySelectorAll('.chapter h2, .chapter > p, .facts li, blockquote, .stat, .beat, .result, .talk, .project, .toolbox, .chat');
  if (!reduced && 'IntersectionObserver' in window) {
    const ro = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        en.target.classList.remove('pending');
        if (en.target.classList.contains('result')) en.target.classList.add('seen');
        ro.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    revealEls.forEach(el => {
      el.classList.add('reveal');
      if (el.getBoundingClientRect().top > window.innerHeight) { el.classList.add('pending'); ro.observe(el); }
      else if (el.classList.contains('result')) el.classList.add('seen');
    });
  } else document.querySelectorAll('.result').forEach(el => el.classList.add('seen'));

  /* ── Story map: flies to each chapter's city ── */
  if (window.L && document.getElementById('leaflet-map')) {
    const STOPS = [
      { name: 'Sfax', lat: 34.74, lng: 10.76, z: 8 },
      { name: 'Cagliari', lat: 39.22, lng: 9.11, z: 8 },
      { name: 'Paris', lat: 48.86, lng: 2.35, z: 9 },
    ];
    const TILES = {
      dark: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}',
      light: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',
    };
    const map = L.map('leaflet-map', {
      center: [STOPS[0].lat, STOPS[0].lng], zoom: 6, zoomControl: false, scrollWheelZoom: false,
      dragging: false, touchZoom: false, doubleClickZoom: false, keyboard: false,
    });
    const opts = { maxZoom: 16, attribution: 'Tiles © <a href="https://www.esri.com">Esri</a>, © <a href="https://openstreetmap.org">OpenStreetMap</a> contributors' };
    let layer = L.tileLayer(root.classList.contains('light') ? TILES.light : TILES.dark, opts).addTo(map);
    window._setTiles = light => { map.removeLayer(layer); layer = L.tileLayer(light ? TILES.light : TILES.dark, opts).addTo(map); };

    const route = STOPS.map(s => [s.lat, s.lng]);
    L.polyline(route, { color: '#a78bfa', weight: 2.5, opacity: .9, dashArray: '6 8' }).addTo(map);
    STOPS.forEach(s => {
      L.circleMarker([s.lat, s.lng], { radius: 8, color: '#fff', weight: 2, fillColor: '#a78bfa', fillOpacity: 1 })
        .addTo(map).bindTooltip(s.name, { permanent: true, direction: 'top', offset: [0, -10], className: 'map-tip' });
    });

    const label = document.getElementById('mapLabel');
    const story = [...document.querySelectorAll('.chapter[data-stop]')];
    let current = -1;
    function go(i) {
      if (i === current) return;
      current = i;
      const s = STOPS[i];
      label.textContent = s.name;
      if (reduced) map.setView([s.lat, s.lng], s.z); else map.flyTo([s.lat, s.lng], s.z, { duration: 1.8 });
    }
    const so = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) go(+en.target.dataset.stop); });
    }, { rootMargin: '-40% 0px -50% 0px' });
    story.forEach(s => so.observe(s));
    go(0);
  }
})();
