/* =========================================================
   Case-study viewer
   Intro (logo draws → slogan → Figma badge) → curtain lifts →
   Figma template screens (carousel) + a hidden case study tab.
   Content comes from js/cases.js (window.CASE_STUDIES).
   ========================================================= */
(function () {
  'use strict';

  var DATA = window.CASE_STUDIES;
  var cv = document.getElementById('caseViewer');
  if (!DATA || !cv) return;

  var root = document.documentElement;
  var gsap = window.gsap;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var KEYS = Object.keys(DATA);

  var intro = cv.querySelector('.cv-intro');
  var curtain = cv.querySelector('.cv-curtain');
  var logo = cv.querySelector('.cv-logo');
  var shape = cv.querySelector('.cv-logo-shape');
  var slogan = cv.querySelector('.cv-slogan span');
  var badge = cv.querySelector('.cv-figma');
  var badgePieces = cv.querySelectorAll('.cv-figma-mark path');
  var badgeName = cv.querySelector('.cv-figma-name');
  var hint = cv.querySelector('.cv-hint');
  var shell = cv.querySelector('.cv-shell');
  var scroller = cv.querySelector('.cv-scroll');
  var titleEl = document.getElementById('cvTitle');
  var numEl = cv.querySelector('.cv-num');
  var tabs = Array.prototype.slice.call(cv.querySelectorAll('.cv-tabs [role="tab"]'));
  var pill = cv.querySelector('.cv-tab-pill');
  var closeBtn = cv.querySelector('.cv-close');
  var templatePanel = document.getElementById('cvTemplate');
  var casePanel = document.getElementById('cvCase');
  var stage = cv.querySelector('.cv-stage');
  var track = cv.querySelector('.cv-track');
  var prevBtn = cv.querySelector('.cv-prev');
  var nextBtn = cv.querySelector('.cv-next');
  var countEl = cv.querySelector('.cv-count');
  var capEl = cv.querySelector('.cv-cap-text');
  var thumbsEl = cv.querySelector('.cv-thumbs');
  var conceptEl = cv.querySelector('.cv-concept');

  var state = { key: null, data: null, index: 0, tab: 'template', open: false, tl: null, trigger: null, io: null };
  var slides = [];
  var thumbs = [];

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function src(key, file) { return 'assets/case/' + key + '/' + file; }
  var FIGMA = '<svg class="figma-ic" aria-hidden="true"><use href="#figma-logo"/></svg>';

  /* ---------- Build: screens ---------- */
  function buildScreens() {
    var d = state.data;
    track.innerHTML = '';
    thumbsEl.innerHTML = '';
    slides = []; thumbs = [];
    d.screens.forEach(function (s, i) {
      var slide = document.createElement('div');
      slide.className = 'cv-slide';
      slide.setAttribute('role', 'group');
      slide.setAttribute('aria-roledescription', 'slide');
      slide.setAttribute('aria-label', (i + 1) + ' of ' + d.screens.length + ': ' + s[1]);
      var img = '<img alt="' + esc(d.title + ': ' + s[1]) + '" draggable="false" data-src="' + src(state.key, s[0]) + '">';
      if (d.frame === 'phone') {
        slide.innerHTML = '<div class="frame-phone" style="height:100%"><div class="fp-screen">' + img + '</div></div>';
      } else {
        slide.innerHTML = '<div class="frame-browser"><div class="fb-bar"><i></i><i></i><i></i><span class="fb-url">' + FIGMA + esc(d.url) + '</span></div>' + img + '</div>';
      }
      slide.dataset.i = i;
      track.appendChild(slide);
      slides.push(slide);

      var t = document.createElement('button');
      t.type = 'button';
      t.className = 'cv-thumb';
      t.setAttribute('aria-label', 'Screen ' + (i + 1) + ': ' + s[1]);
      t.innerHTML = '<img src="' + src(state.key, s[0]) + '" alt="" loading="lazy" draggable="false">';
      t.addEventListener('click', function () { go(i); });
      thumbsEl.appendChild(t);
      thumbs.push(t);
    });
    conceptEl.textContent = d.concept || '';
  }

  /* ---------- Build: case study ---------- */
  function buildCase() {
    var d = state.data, k = state.key;
    var heroShots = d.frame === 'phone'
      ? [d.screens[0], d.screens[Math.floor(d.screens.length / 2)], d.screens[d.screens.length - 1]]
      : [d.screens[0]];
    var nextKey = KEYS[(KEYS.indexOf(k) + 1) % KEYS.length];
    var icons = ['bi-eye', 'bi-ui-checks-grid', 'bi-hourglass-split'];
    var h = '';
    h += '<div class="cs"><div class="cs-wrap">';
    h += '<header>';
    h += '<p class="cs-eyebrow" data-cs>Case study · ' + esc(d.num) + ' — ' + esc(d.category) + '</p>';
    h += '<h2 class="cs-title" data-cs style="--i:1">' + esc(d.title) + '</h2>';
    h += '<p class="cs-sub" data-cs style="--i:2">' + esc(d.subtitle) + '</p>';
    h += '<p class="cs-lead" data-cs style="--i:3">' + esc(d.lead) + '</p>';
    h += '<ul class="cs-meta" data-cs style="--i:4">';
    d.meta.forEach(function (m) { h += '<li><small>' + esc(m[0]) + '</small><span>' + esc(m[1]) + '</span></li>'; });
    h += '<li><small>Tool</small><span class="cs-tool">' + FIGMA + 'Figma</span></li>';
    h += '</ul></header>';

    h += '<div class="cs-hero-shot is-' + d.frame + '" data-cs>';
    heroShots.forEach(function (s) { h += '<img src="' + src(k, s[0]) + '" alt="" loading="lazy" draggable="false">'; });
    h += '</div>';

    h += '<section class="cs-section"><h3 class="cs-h" data-cs><span>01</span>Overview</h3><p class="cs-p" data-cs style="--i:1">' + esc(d.overview) + '</p></section>';

    h += '<section class="cs-section"><h3 class="cs-h" data-cs><span>02</span>The problem</h3><div class="cs-grid">';
    d.problems.forEach(function (p, i) {
      h += '<article class="cs-card" data-cs style="--i:' + (i + 1) + '"><span class="cs-ic"><i class="bi ' + icons[i % 3] + '"></i></span><h4>' + esc(p[0]) + '</h4><p>' + esc(p[1]) + '</p></article>';
    });
    h += '</div></section>';

    h += '<section class="cs-section"><h3 class="cs-h" data-cs><span>03</span>Goals</h3><ol class="cs-goals">';
    d.goals.forEach(function (g, i) { h += '<li data-cs style="--i:' + (i + 1) + '">' + esc(g) + '</li>'; });
    h += '</ol></section>';

    h += '<section class="cs-section"><h3 class="cs-h" data-cs><span>04</span>Process</h3><ol class="cs-process" data-cs-line>';
    d.process.forEach(function (p, i) {
      var isFigma = /figma/i.test(p[0]) || /figma/i.test(p[1]);
      h += '<li data-cs style="--i:' + (i + 1) + '"' + (isFigma ? ' class="is-figma"' : '') + '><span class="cs-step-dot">' + (isFigma ? FIGMA : pad(i + 1)) + '</span><h4>' + esc(p[0]) + '</h4><p>' + esc(p[1]) + '</p></li>';
    });
    h += '</ol></section>';

    h += '<section class="cs-section"><h3 class="cs-h" data-cs><span>05</span>Key screens &amp; decisions</h3>';
    d.decisions.forEach(function (x, i) {
      h += '<div class="cs-decision"><figure class="cs-shot is-' + d.frame + '" data-cs><img src="' + src(k, x[0]) + '" alt="' + esc(d.title + ': ' + x[1]) + '" loading="lazy" draggable="false"></figure>';
      h += '<div data-cs style="--i:1"><span class="cs-k">Decision ' + pad(i + 1) + '</span><h4>' + esc(x[1]) + '</h4><p>' + esc(x[2]) + '</p></div></div>';
    });
    h += '</section>';

    h += '<section class="cs-section"><h3 class="cs-h" data-cs><span>06</span>Visual system</h3><div class="cs-visual"><div class="cs-swatches">';
    d.palette.forEach(function (c, i) {
      h += '<div class="cs-swatch" data-cs style="--i:' + i + ';--c:' + c[0] + '"><i></i><div><b>' + esc(c[1]) + '</b><code>' + c[0] + '</code></div></div>';
    });
    h += '</div><div class="cs-type" data-cs style="--i:2"><span class="aa">A<em>a</em></span><p><b>' + esc(d.type[0]) + '</b> ' + esc(d.type[1]) + '<br><b>' + esc(d.type[2]) + '</b> ' + esc(d.type[3]) + '</p></div></div></section>';

    h += '<section class="cs-section"><div class="cs-outcome" data-cs><div><h3 class="cs-h"><span>07</span>Outcome</h3><p>' + esc(d.outcome) + '</p></div>';
    h += '<div><h5>What I learned</h5><ul>';
    d.learnings.forEach(function (l) { h += '<li><i class="bi bi-check2-circle"></i><span>' + esc(l) + '</span></li>'; });
    h += '</ul></div></div></section>';

    h += '<footer class="cs-foot" data-cs><span class="cs-made">' + FIGMA + '<span>Designed in <b>Figma</b> by Bhoomika Shivappa</span></span>';
    h += '<div class="cs-actions"><button type="button" class="cs-btn" data-cs-action="template">' + FIGMA + 'View Figma template</button>';
    h += '<button type="button" class="cs-btn is-solid" data-cs-action="next" data-next="' + nextKey + '">Next: ' + esc(DATA[nextKey].title) + ' <i class="bi bi-arrow-right"></i></button></div></footer>';
    if (d.concept) h += '<p class="cs-note">' + esc(d.concept) + '. Brand names and product imagery belong to their owners.</p>';
    h += '</div></div>';
    casePanel.innerHTML = h;
  }

  function observeCase() {
    if (state.io) state.io.disconnect();
    var items = casePanel.querySelectorAll('[data-cs], [data-cs-line]');
    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    state.io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); state.io.unobserve(e.target); }
      });
    }, { root: scroller, threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach(function (el) { state.io.observe(el); });
  }

  /* ---------- Carousel ---------- */
  function layout() {
    if (!state.data) return;
    var W = stage.clientWidth, H = stage.clientHeight;
    var sw, sh, gap;
    if (state.data.frame === 'phone') {
      var ratio = 0.93 * (1555 / 720) + 0.07;       // frame height / width
      sw = Math.min((H - 24) / ratio, 340, W * 0.62);
      sh = sw * ratio;
      gap = Math.max(sw * 0.16, 18);
    } else {
      var r = 1001 / 1600;
      var small = W < 768;
      sw = Math.min(small ? W * 0.86 : W * 0.72, (H - (small ? 64 : 24) - 34) / r, 1180);
      sh = sw * r + 34;
      gap = Math.max(sw * 0.05, 16);
    }
    cv.style.setProperty('--sw', Math.round(sw) + 'px');
    cv.style.setProperty('--sh', Math.round(sh) + 'px');
    cv.style.setProperty('--gap', Math.round(gap) + 'px');
  }

  function loadNear(i) {
    slides.forEach(function (s, j) {
      if (Math.abs(j - i) <= 2) {
        var img = s.querySelector('img');
        if (img && img.dataset.src) { img.src = img.dataset.src; img.removeAttribute('data-src'); }
      }
    });
  }

  function paint() {
    var phone = state.data.frame === 'phone';
    slides.forEach(function (s, j) {
      var d = j - state.index, a = Math.abs(d);
      s.style.setProperty('--d', d);
      s.style.setProperty('--s', a === 0 ? 1 : phone ? 0.84 : 0.86);
      s.style.setProperty('--o', a === 0 ? 1 : a === 1 ? (phone ? 0.55 : 0.4) : (phone && a === 2 ? 0.22 : 0));
      s.style.setProperty('--sat', a === 0 ? 1 : 0.35);
      s.classList.toggle('is-active', a === 0);
      s.classList.toggle('is-far', a > 2);
      s.setAttribute('aria-hidden', a === 0 ? 'false' : 'true');
    });
  }

  function go(i, silent) {
    var n = slides.length;
    i = Math.max(0, Math.min(n - 1, i));
    var changed = i !== state.index;
    state.index = i;
    loadNear(i);
    paint();
    prevBtn.disabled = i === 0;
    nextBtn.disabled = i === n - 1;
    countEl.innerHTML = '<b>' + pad(i + 1) + '</b> / ' + pad(n);
    var text = state.data.screens[i][1];
    if (changed && !silent && !reduceMotion) {
      capEl.classList.add('is-swap');
      setTimeout(function () { capEl.textContent = text; capEl.classList.remove('is-swap'); }, 220);
    } else {
      capEl.textContent = text;
    }
    thumbs.forEach(function (t, j) {
      t.classList.toggle('is-active', j === i);
      t.setAttribute('aria-current', j === i ? 'true' : 'false');
    });
    var at = thumbs[i];
    if (at) thumbsEl.scrollTo({ left: at.offsetLeft - thumbsEl.clientWidth / 2 + at.offsetWidth / 2, behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  prevBtn.addEventListener('click', function () { go(state.index - 1); });
  nextBtn.addEventListener('click', function () { go(state.index + 1); });

  // Swipe / drag
  var drag = null;
  stage.addEventListener('pointerdown', function (e) {
    if (e.target.closest('.cv-nav') || (e.pointerType === 'mouse' && e.button !== 0)) return;
    drag = { x: e.clientX, y: e.clientY, dx: 0, id: e.pointerId, moved: false, target: e.target.closest('.cv-slide') };
  });
  stage.addEventListener('pointermove', function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    drag.dx = e.clientX - drag.x;
    if (!drag.moved && Math.abs(drag.dx) > 8 && Math.abs(drag.dx) > Math.abs(e.clientY - drag.y)) {
      drag.moved = true;
      stage.classList.add('is-dragging');
      try { stage.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    }
    if (drag.moved) {
      var edge = (state.index === 0 && drag.dx > 0) || (state.index === slides.length - 1 && drag.dx < 0);
      cv.style.setProperty('--drag', (edge ? drag.dx * 0.3 : drag.dx) + 'px');
    }
  });
  function endDrag(e) {
    if (!drag || (e && e.pointerId !== drag.id)) return;
    var d = drag; drag = null;
    stage.classList.remove('is-dragging');
    cv.style.setProperty('--drag', '0px');
    if (d.moved) {
      var limit = Math.min(80, stage.clientWidth * 0.12);
      if (d.dx < -limit) go(state.index + 1);
      else if (d.dx > limit) go(state.index - 1);
    } else if (d.target && !d.target.classList.contains('is-active')) {
      go(+d.target.dataset.i);
    }
  }
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);

  // Screens are for viewing, not saving
  cv.addEventListener('contextmenu', function (e) { if (e.target.tagName === 'IMG') e.preventDefault(); });
  cv.addEventListener('dragstart', function (e) { if (e.target.tagName === 'IMG') e.preventDefault(); });

  /* ---------- Tabs ---------- */
  function movePill() {
    var active = tabs.filter(function (t) { return t.getAttribute('aria-selected') === 'true'; })[0];
    if (!active) return;
    pill.style.width = active.offsetWidth + 'px';
    pill.style.transform = 'translateX(' + active.offsetLeft + 'px)';
  }

  function setTab(name, opts) {
    opts = opts || {};
    if (state.io) state.io.disconnect();
    state.tab = name;
    tabs.forEach(function (t) {
      var on = t.dataset.tab === name;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
    });
    movePill();
    scroller.scrollTop = 0;
    if (name === 'case') {
      templatePanel.hidden = true;
      casePanel.hidden = false;
      casePanel.classList.remove('is-revealing');
      if (!opts.instant && !reduceMotion) { void casePanel.offsetWidth; casePanel.classList.add('is-revealing'); }
      if (!opts.deferObserve) observeCase();
    } else {
      casePanel.hidden = true;
      templatePanel.hidden = false;
      layout();
      paint();
      if (!opts.instant && gsap && !reduceMotion) {
        gsap.fromTo(templatePanel, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out', clearProps: 'all' });
      }
    }
  }

  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { if (state.tab !== t.dataset.tab) setTab(t.dataset.tab); });
    t.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault(); e.stopPropagation();
      var next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      next.focus();
      setTab(next.dataset.tab);
    });
  });

  casePanel.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-cs-action]');
    if (!btn) return;
    if (btn.dataset.csAction === 'template') { setTab('template'); tabs[0].focus(); }
    if (btn.dataset.csAction === 'next') switchCase(btn.dataset.next);
  });

  /* ---------- Load a project into the viewer ---------- */
  function load(key, tab, deferObserve) {
    state.key = key;
    state.data = DATA[key];
    state.index = 0;
    cv.dataset.frame = state.data.frame;
    cv.style.setProperty('--acc', state.data.accent);
    titleEl.textContent = state.data.title;
    numEl.textContent = 'Case ' + state.data.num + ' · ' + state.data.category;
    badgeName.textContent = state.data.title;
    buildScreens();
    buildCase();
    setTab(tab, { instant: true, deferObserve: deferObserve });
    go(0, true);
  }

  function switchCase(key) {
    if (!gsap || reduceMotion) { load(key, 'case'); return; }
    gsap.to(scroller, {
      autoAlpha: 0, y: -20, duration: 0.35, ease: 'power2.in', onComplete: function () {
        load(key, 'case');
        gsap.fromTo(scroller, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out', clearProps: 'all' });
      }
    });
  }

  /* ---------- Open / intro / close ---------- */
  function revealShell() {
    intro.style.display = 'none';
    shell.style.visibility = 'visible';
    movePill();
    var focusTarget = state.tab === 'template' ? stage : tabs[1];
    focusTarget.focus({ preventScroll: true });
  }

  function open(key, tab, trigger, point) {
    if (!DATA[key]) return;
    state.open = true;
    state.trigger = trigger || document.activeElement;
    var animated = !!gsap && !reduceMotion;
    load(key, tab || 'template', animated);

    cv.hidden = false;
    root.classList.add('cv-open');
    layout(); paint(); movePill();
    cv.setAttribute('tabindex', '-1');
    cv.focus({ preventScroll: true });

    if (!gsap || reduceMotion) { revealShell(); return; }

    var px = point ? point.x : window.innerWidth / 2;
    var py = point ? point.y : window.innerHeight / 2;
    var length = shape.getTotalLength ? shape.getTotalLength() : 2400;

    intro.style.display = '';
    shell.style.visibility = 'hidden';
    gsap.set([intro, curtain, logo, shape, slogan, slogan.parentNode, badge, badgePieces, badgeName, hint, shell, track], { clearProps: 'all' });
    gsap.set(curtain, { clipPath: 'circle(0px at ' + px + 'px ' + py + 'px)' });
    gsap.set(shape, { strokeDasharray: length, strokeDashoffset: length, fillOpacity: 0 });
    gsap.set(slogan, { clipPath: 'inset(-40% 110% -40% -10%)' });
    gsap.set(badge, { autoAlpha: 0, y: 24 });
    gsap.set(badgePieces, { scale: 0 });
    gsap.set(badgeName, { autoAlpha: 0, x: -8 });
    gsap.set(hint, { autoAlpha: 0 });
    gsap.set(logo, { autoAlpha: 1 });

    var R = Math.hypot(Math.max(px, window.innerWidth - px), Math.max(py, window.innerHeight - py));
    var tl = gsap.timeline();
    state.tl = tl;
    tl.to(curtain, { clipPath: 'circle(' + Math.ceil(R + 20) + 'px at ' + px + 'px ' + py + 'px)', duration: 0.8, ease: 'power3.inOut' }, 0)
      .to(shape, { strokeDashoffset: 0, duration: 1.05, ease: 'power2.inOut' }, 0.45)
      .to(shape, { fillOpacity: 1, duration: 0.35 }, 1.4)
      .to(logo, { filter: 'drop-shadow(0 0 18px rgba(242,184,75,.45))', duration: 0.35 }, 1.4)
      .to(slogan, { clipPath: 'inset(-40% -10% -40% -10%)', duration: 1.1, ease: 'power1.inOut' }, 1.5)
      .to(hint, { autoAlpha: 0.7, duration: 0.4 }, 1.2)
      .to(badge, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out' }, 2.0)
      .to(badgePieces, { scale: 1, duration: 0.45, stagger: 0.08, ease: 'back.out(2.4)' }, 2.1)
      .to(badgeName, { autoAlpha: 1, x: 0, duration: 0.45, ease: 'power2.out' }, 2.4)
      .addLabel('reveal', 3.5)
      .to([logo, slogan.parentNode, hint], { autoAlpha: 0, y: -24, duration: 0.4, ease: 'power2.in', stagger: 0.04 }, 'reveal')
      .to(badge, { autoAlpha: 0, y: 16, duration: 0.35, ease: 'power2.in' }, 'reveal+=0.1')
      .add(function () { shell.style.visibility = 'visible'; movePill(); }, 'reveal+=0.3')
      .to(curtain, { yPercent: -100, duration: 0.9, ease: 'power3.inOut' }, 'reveal+=0.3')
      .from(shell.querySelector('.cv-bar'), { y: -30, autoAlpha: 0, duration: 0.6, ease: 'power3.out' }, 'reveal+=0.7')
      .add(revealShell);
    if (state.tab === 'template') {
      tl.from(track, { y: 70, scale: 0.94, autoAlpha: 0, duration: 1, ease: 'power3.out', clearProps: 'all' }, 'reveal+=0.5')
        .from([templatePanel.querySelector('.cv-caption'), thumbsEl], { y: 30, autoAlpha: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out', clearProps: 'all' }, 'reveal+=0.8');
    } else {
      tl.add(function () {
        casePanel.classList.remove('is-revealing'); void casePanel.offsetWidth; casePanel.classList.add('is-revealing');
        observeCase();
      }, 'reveal+=0.45');
    }
  }

  function skip() {
    var tl = state.tl;
    if (tl && tl.isActive() && tl.time() < tl.labels.reveal) tl.seek('reveal');
  }
  intro.addEventListener('click', skip);

  function close() {
    if (!state.open) return;
    state.open = false;
    if (state.tl) { state.tl.kill(); state.tl = null; }
    function done() {
      cv.hidden = true;
      root.classList.remove('cv-open');
      intro.style.display = '';
      if (gsap) gsap.set([cv, shell, intro, curtain], { clearProps: 'all' });
      if (state.io) state.io.disconnect();
      track.innerHTML = ''; casePanel.innerHTML = '';
      if (state.trigger && state.trigger.focus) state.trigger.focus({ preventScroll: true });
    }
    if (!gsap || reduceMotion) { done(); return; }
    gsap.to(cv, { autoAlpha: 0, scale: 0.985, duration: 0.4, ease: 'power2.in', onComplete: done });
  }
  closeBtn.addEventListener('click', close);

  /* ---------- Keyboard: Esc, arrows, skip, focus trap ---------- */
  document.addEventListener('keydown', function (e) {
    if (!state.open) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    var introOn = intro.style.display !== 'none' && state.tl && state.tl.isActive();
    if (introOn && (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight')) { e.preventDefault(); skip(); return; }
    if (state.tab === 'template' && !introOn && !(e.target.getAttribute && e.target.getAttribute('role') === 'tab')) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(state.index + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(state.index - 1); }
    }
    if (e.key === 'Tab') {
      var f = Array.prototype.filter.call(shell.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])'), function (el) {
        return !el.disabled && el.offsetParent !== null && el.tabIndex >= 0;
      });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === cv)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  var resizeT;
  window.addEventListener('resize', function () {
    if (!state.open) return;
    clearTimeout(resizeT);
    resizeT = setTimeout(function () { layout(); paint(); movePill(); }, 80);
  });

  /* ---------- Triggers ---------- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-open-case]');
    if (!a) return;
    e.preventDefault();
    // Always land on the Figma template first; the Case study tab is one tap away
    open(a.dataset.openCase, 'template', a, { x: e.clientX || window.innerWidth / 2, y: e.clientY || window.innerHeight / 2 });
  });

  // Deep link: #case-biryani opens that case study once the site intro has finished
  var m = /^#case-([a-z]+)$/.exec(location.hash);
  if (m && DATA[m[1]]) {
    var wait = setInterval(function () {
      if (!root.classList.contains('intro-active')) { clearInterval(wait); open(m[1], 'template'); }
    }, 200);
  }
})();
