(function () {
  'use strict';
  const root = document.documentElement;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  };
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
