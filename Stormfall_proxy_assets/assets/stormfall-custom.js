/* Stormfall customizations: hide removed sections, rebrand remaining visible text, Battery Saver */
(function () {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (window.__stormfallCustomLoaded) return;
  window.__stormfallCustomLoaded = true;

  var BATTERY_KEY = 'stormfall-battery-saver';
  // Force built-in adless mode on permanently
  try { localStorage.setItem('achroma-adless', '1'); } catch (e) {}
  try { localStorage.setItem('achroma-ad-smartlink-i', '0'); } catch (e) {}

  // 1. Inject immediate CSS rules so removed items never flash on load
  var css = [
    /* Hidden navigation / buttons */
    '[data-tab-url="app://ai"], [data-tab-url^="app://ai/"], [data-open-page="pages/ai.html"], [aria-label="AI"], .home-discord, [data-tab-url="app://vms"], [data-tab-url^="app://vms/"], [data-open-page="pages/vms.html"], [aria-label="VMs"], #cloud-sync-btn, .cloud-sync, [data-tab-url="app://music"], [data-tab-url^="app://music/"], [data-open-page="pages/music.html"], [aria-label="Music"],',
    '[data-tab-url="app://chat"], [data-tab-url^="app://chat/"],',
    '[data-tab-url="app://linkgen"], [data-tab-url^="app://linkgen/"],',
    '[data-tab-url="app://shop"], [data-tab-url^="app://shop/"],',
    '[data-tab-url="app://plus"], [data-tab-url^="app://plus/"],',
    '[data-tab-url="app://account"], [data-tab-url^="app://account/"],',
    '[aria-label="Get Stormfall Plus"], [aria-label="Get Achroma Plus"],',
    '[aria-label="Stormfall Plus"], [aria-label="Achroma Plus"],',
    '[aria-label="Sign in to sync"], [aria-label="Sign in"],',
    '.ad-slot, .ad-banner, .ad-container, .adsbygoogle, [data-ad-slot], [id^="google_ads_"], .sf-hidden { display: none !important; visibility: hidden !important; pointer-events: none !important; }',

    /* Battery Saver mode styles */
    'html.sf-battery-saver *, html.sf-battery-saver *::before, html.sf-battery-saver *::after {',
    '  animation-duration: 0.001ms !important;',
    '  animation-iteration-count: 1 !important;',
    '  animation-play-state: paused !important;',
    '  transition-duration: 0.001ms !important;',
    '  backdrop-filter: none !important;',
    '  -webkit-backdrop-filter: none !important;',
    '  scroll-behavior: auto !important;',
    '}',
    'html.sf-battery-saver video, html.sf-battery-saver .animated-bg, html.sf-battery-saver .mist, html.sf-battery-saver #rain {',
    '  display: none !important;',
    '}',
    'html.sf-battery-saver canvas.bg-canvas, html.sf-battery-saver [class*="AnimatedBackground"], html.sf-battery-saver [class*="Aurora"], html.sf-battery-saver [class*="Beams"], html.sf-battery-saver [class*="Galaxy"], html.sf-battery-saver [class*="Particles"], html.sf-battery-saver [class*="Plasma"], html.sf-battery-saver [class*="Prism"], html.sf-battery-saver [class*="Silk"], html.sf-battery-saver [class*="Threads"], html.sf-battery-saver [class*="LightPillar"], html.sf-battery-saver [class*="GhostFibers"], html.sf-battery-saver [class*="FluxLines"] {',
    '  display: none !important;',
    '}',

    /* Battery Saver Settings card */
    '#sf-battery-card {',
    '  margin: 16px 0;',
    '  padding: 16px 18px;',
    '  border-radius: 14px;',
    '  border: 1px solid rgba(150, 180, 255, 0.18);',
    '  background: rgba(16, 24, 44, 0.72);',
    '  color: #e8ebf5;',
    '  display: flex;',
    '  align-items: center;',
    '  justify-content: space-between;',
    '  gap: 16px;',
    '  font-family: Inter, system-ui, -apple-system, sans-serif;',
    '}',
    '#sf-battery-card .sf-bt-title { font-size: 15px; font-weight: 600; color: #e8ebf5; margin: 0 0 4px 0; }',
    '#sf-battery-card .sf-bt-desc { font-size: 12.5px; color: #8d93a8; margin: 0; line-height: 1.4; }',
    '#sf-battery-toggle {',
    '  position: relative; flex: 0 0 46px; width: 46px; height: 26px;',
    '  border-radius: 999px; border: 1px solid rgba(150, 180, 255, 0.25);',
    '  background: rgba(255, 255, 255, 0.12); cursor: pointer; padding: 0;',
    '  transition: background 0.18s ease;',
    '}',
    '#sf-battery-toggle::after {',
    '  content: ""; position: absolute; top: 3px; left: 3px; width: 18px; height: 18px;',
    '  border-radius: 50%; background: #e8ebf5; transition: transform 0.18s ease;',
    '}',
    '#sf-battery-toggle[aria-pressed="true"] { background: #4a86e8; border-color: #5aa8ff; }',
    '#sf-battery-toggle[aria-pressed="true"]::after { transform: translateX(20px); }'
  ].join('\n');

  function injectStyle() {
    if (document.getElementById('sf-custom-style')) return;
    var s = document.createElement('style');
    s.id = 'sf-custom-style';
    s.textContent = css;
    (document.head || document.documentElement).appendChild(s);
  }
  injectStyle();

  // 2. Battery Saver state management
  function isBatterySaverOn() {
    try { return localStorage.getItem(BATTERY_KEY) === '1'; } catch (e) { return false; }
  }

  function applyBatterySaver(on) {
    document.documentElement.classList.toggle('sf-battery-saver', !!on);
    try {
      var vids = document.querySelectorAll('video');
      for (var i = 0; i < vids.length; i++) {
        if (on) vids[i].pause();
        else if (vids[i].autoplay) vids[i].play().catch(function () {});
      }
    } catch (e) {}
    var btn = document.getElementById('sf-battery-toggle');
    if (btn) btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    // Propagate to same-origin iframes
    try {
      var frames = document.querySelectorAll('iframe');
      for (var j = 0; j < frames.length; j++) {
        try {
          var fd = frames[j].contentDocument;
          if (fd && fd.documentElement) {
            fd.documentElement.classList.toggle('sf-battery-saver', !!on);
          }
        } catch (e) {}
      }
    } catch (e) {}
  }

  function setBatterySaver(on) {
    try { localStorage.setItem(BATTERY_KEY, on ? '1' : '0'); } catch (e) {}
    applyBatterySaver(on);
  }

  // Listen across tabs/iframes
  window.addEventListener('storage', function (e) {
    if (e.key === BATTERY_KEY) applyBatterySaver(e.newValue === '1');
  });

  applyBatterySaver(isBatterySaverOn());

  // 3. Inject Battery Saver card on Settings page
  function injectBatteryCard() {
    var path = (location.pathname || '').toLowerCase();
    var hash = (location.hash || '').toLowerCase();
    var isSettings = path.indexOf('settings.html') !== -1 || hash.indexOf('settings') !== -1;
    if (!isSettings) return;
    if (document.getElementById('sf-battery-card')) return;

    var host = document.querySelector('main, .settings-content, .settings-list, [class*="settings"], #root > div, body');
    if (!host) return;

    var card = document.createElement('div');
    card.id = 'sf-battery-card';
    card.innerHTML =
      '<div>' +
        '<div class="sf-bt-title">Battery Saver</div>' +
        '<div class="sf-bt-desc">Pauses animated backgrounds, videos, blur effects, and extra animations to reduce CPU/GPU usage and save battery.</div>' +
      '</div>' +
      '<button type="button" id="sf-battery-toggle" aria-label="Toggle Battery Saver" aria-pressed="' + (isBatterySaverOn() ? 'true' : 'false') + '"></button>';

    card.querySelector('#sf-battery-toggle').addEventListener('click', function () {
      setBatterySaver(!isBatterySaverOn());
    });

    if (host.firstChild) host.insertBefore(card, host.firstChild);
    else host.appendChild(card);
  }

  // 4. Hide removed UI buttons/links/tabs by selector and exact visible label
  var HIDDEN_LABELS = {
    'chat': true,
    'ai': true,
    'vms': true,
    'join our discord': true,
    'music': true,
    'link gen': true,
    'linkgen': true,
    'shop': true,
    'get stormfall plus': true,
    'get achroma plus': true,
    'stormfall plus': true,
    'achroma plus': true,
    'sign in': true,
    'sign in to sync': true,
    'log in': true
  };

  function scrubUI() {
    // Elements with explicit removed tab URLs
    var sel = [
      '[data-tab-url="app://chat"]', '[data-tab-url^="app://chat/"]',
      '[data-tab-url="app://linkgen"]', '[data-tab-url^="app://linkgen/"]',
      '[data-tab-url="app://shop"]', '[data-tab-url^="app://shop/"]',
      '[data-tab-url="app://plus"]', '[data-tab-url^="app://plus/"]',
      '[data-tab-url="app://account"]', '[data-tab-url^="app://account/"]'
    ].join(',');
    var nodes = document.querySelectorAll(sel);
    for (var i = 0; i < nodes.length; i++) {
      if (!nodes[i].classList.contains('sf-hidden')) nodes[i].classList.add('sf-hidden');
    }

    // Buttons / links / clickable nav items matching hidden labels
    var btns = document.querySelectorAll('button, a, [role="button"], [role="tab"], [role="menuitem"]');
    for (var j = 0; j < btns.length; j++) {
      var el = btns[j];
      if (el.id === 'sf-battery-toggle') continue;
      if (el.classList.contains('sf-hidden')) continue;
      var label = (el.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();
      var aria = (el.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().toLowerCase();
      if (HIDDEN_LABELS[label] || HIDDEN_LABELS[aria]) {
        el.classList.add('sf-hidden');
      }
    }

    // Replace any remaining visible "Achroma" text nodes with "Stormfall"
    if (document.body) {
      var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
      var n;
      while ((n = walker.nextNode())) {
        var parent = n.parentNode;
        if (!parent || parent.nodeName === 'SCRIPT' || parent.nodeName === 'STYLE') continue;
        var val = n.nodeValue;
        if (val && (val.indexOf('Achroma') !== -1 || /\bachroma\b/i.test(val))) {
          n.nodeValue = val.replace(/\bAchroma\b/g, 'Stormfall').replace(/\bachroma\b/gi, 'Stormfall');
        }
      }
    }

    // Re-sync title if needed
    if (document.title && /achroma/i.test(document.title)) {
      document.title = document.title.replace(/\bAchroma\b/gi, 'Stormfall');
    }

    injectBatteryCard();
    if (isBatterySaverOn()) applyBatterySaver(true);
  }

  // Throttled MutationObserver with re-entrancy guard
  var scheduled = false;
  var busy = false;
  function scheduleScrub() {
    if (scheduled || busy) return;
    scheduled = true;
    (window.requestAnimationFrame || setTimeout)(function () {
      scheduled = false;
      busy = true;
      try {
        scrubUI();
      } finally {
        busy = false;
      }
    });
  }

  function start() {
    injectStyle();
    scrubUI();
    var obs = new MutationObserver(scheduleScrub);
    obs.observe(document.documentElement, { childList: true, subtree: true });
    window.addEventListener('hashchange', scheduleScrub);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
}());


/* Stormfall home page mist & rain background */
(function () {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (window.__sfHomeRainInit) return;
  window.__sfHomeRainInit = true;
  if (window.top !== window.self) return;

  function mount() {
    if (!document.body) return;
    if (!document.querySelector('.sf-mist')) {
      var mist = document.createElement('div');
      mist.className = 'sf-mist';
      mist.setAttribute('aria-hidden', 'true');
      document.body.insertBefore(mist, document.body.firstChild);
    }
    var c = document.getElementById('sf-rain');
    if (!c) {
      c = document.createElement('canvas');
      c.id = 'sf-rain';
      c.setAttribute('aria-hidden', 'true');
      c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:1;';
      document.body.insertBefore(c, document.body.firstChild);
    }
    if (!c.getContext) return;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    var x = c.getContext('2d');
    var W = 0, H = 0, layers = [], raf = 0, last = 0, flash = 0, nextFlash = 8000 + Math.random() * 16000;
    var LAYERS = [
      { n: 0.95, len: [5, 10], v: [5, 8], a: 0.11, w: 0.7 },
      { n: 0.50, len: [9, 17], v: [9, 13], a: 0.19, w: 1.0 },
      { n: 0.20, len: [16, 30], v: [15, 22], a: 0.30, w: 1.4 }
    ];
    function rnd(r) { return r[0] + Math.random() * (r[1] - r[0]); }
    function drop(l, init) { return { x: Math.random() * (W + 240) - 120, y: init ? Math.random() * H : -rnd(l.len), len: rnd(l.len), v: rnd(l.v) }; }
    function size() {
      var dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      W = window.innerWidth; H = window.innerHeight;
      c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
      var base = Math.min(W * H / 8500, 260);
      layers = LAYERS.map(function (l) {
        var ds = [];
        for (var i = 0; i < Math.round(base * l.n); i++) ds.push(drop(l, true));
        return { l: l, drops: ds };
      });
    }
    function frame(t) {
      raf = requestAnimationFrame(frame);
      if (document.documentElement.classList.contains('sf-battery-saver')) { x.clearRect(0, 0, W, H); return; }
      var dt = Math.min((t - last) / 16.67 || 1, 3); last = t;
      var wind = 0.2 + Math.sin(t / 11000) * 0.07;
      x.clearRect(0, 0, W, H);
      if (t > nextFlash) { flash = 1; nextFlash = t + 22000 + Math.random() * 38000; }
      if (flash > 0.01) {
        x.fillStyle = 'rgba(140,175,255,' + (flash * 0.045).toFixed(4) + ')';
        x.fillRect(0, 0, W, H);
        flash *= Math.pow(0.955, dt);
      }
      x.lineCap = 'round';
      for (var i = 0; i < layers.length; i++) {
        var g = layers[i], l = g.l;
        x.lineWidth = l.w; x.strokeStyle = 'rgba(150,190,255,' + l.a + ')'; x.beginPath();
        for (var j = 0; j < g.drops.length; j++) {
          var d = g.drops[j];
          x.moveTo(d.x, d.y); x.lineTo(d.x - d.len * wind, d.y + d.len);
          d.y += d.v * dt; d.x -= d.v * wind * dt;
          if (d.y > H + 20) { d.y = -d.len; d.x = Math.random() * (W + 240) - 60; d.v = rnd(l.v); }
        }
        x.stroke();
      }
    }
    function vis() {
      if (document.hidden) { cancelAnimationFrame(raf); raf = 0; }
      else if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
    }
    window.addEventListener('resize', size);
    document.addEventListener('visibilitychange', vis);
    try { if (localStorage.getItem('stormfall-battery-saver') === '1') document.documentElement.classList.add('sf-battery-saver'); } catch (e) {}
    window.addEventListener('storage', function (e) { if (e.key === 'stormfall-battery-saver') document.documentElement.classList.toggle('sf-battery-saver', e.newValue === '1'); });
    size(); last = performance.now(); raf = requestAnimationFrame(frame);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, { once: true });
  else mount();
})();
