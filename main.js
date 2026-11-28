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
    'pro.f1': 'Cybersécurité et IA, Université de Cagliari, 2026',
    'pro.f2t': 'Master 1', 'pro.f2': 'Systèmes embarqués, ENETCOM Sfax, 2023',
    'pro.f3t': 'Licence', 'pro.f3': 'TIC, spécialité IoT, ENETCOM Sfax, 2022',
    'pro.f4': 'langues : anglais, français, italien, arabe',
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
  });
  applyLang();

  /* ── Theme ── */
  document.getElementById('themeBtn').addEventListener('click', () => {
    const light = root.classList.toggle('light');
    store.set('theme', light ? 'light' : 'dark');
    if (window._setTiles) window._setTiles(light);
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
  const revealEls = document.querySelectorAll('.chapter h2, .chapter > p, .facts li, blockquote, .stat, .beat, .result, .talk, .project, .toolbox');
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
