/* =========================================================
   Team viewer
   "Explore the team" → logo draws → "Team Introductory" →
   team badge → curtain lifts → Team page (like Selected work)
   with a LinkedIn tab of profile cards (skills, work, connect).
   ========================================================= */
(function () {
  'use strict';

  var tv = document.getElementById('teamViewer');
  if (!tv) return;

  var root = document.documentElement;
  var gsap = window.gsap;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var intro = tv.querySelector('.cv-intro');
  var curtain = tv.querySelector('.cv-curtain');
  var logo = tv.querySelector('.cv-logo');
  var shape = tv.querySelector('.cv-logo-shape');
  var slogan = tv.querySelector('.cv-slogan span');
  var badge = tv.querySelector('.tv-badge');
  var faces = tv.querySelectorAll('.tv-badge-faces img');
  var badgeText = tv.querySelector('.tv-badge .cv-figma-text');
  var hint = tv.querySelector('.cv-hint');
  var shell = tv.querySelector('.cv-shell');
  var bar = tv.querySelector('.cv-bar');
  var scroller = tv.querySelector('.cv-scroll');
  var tabs = Array.prototype.slice.call(tv.querySelectorAll('[role="tab"]'));
  var pill = tv.querySelector('.cv-tab-pill');
  var closeBtn = tv.querySelector('.cv-close');
  var panels = { team: document.getElementById('tvTeam'), linked: document.getElementById('tvLinked') };

  var state = { open: false, tab: 'team', tl: null, trigger: null };

  function movePill() {
    var active = tabs.filter(function (t) { return t.getAttribute('aria-selected') === 'true'; })[0];
    if (!active) return;
    pill.style.width = active.offsetWidth + 'px';
    pill.style.transform = 'translateX(' + active.offsetLeft + 'px)';
  }

  function animateIn(panel, delay) {
    if (!gsap || reduceMotion) return;
    var items = panel.querySelectorAll('.tv-in');
    gsap.fromTo(items, { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.07, ease: 'power3.out', delay: delay || 0, clearProps: 'all' });
  }

  function setTab(name, opts) {
    opts = opts || {};
    state.tab = name;
    tabs.forEach(function (t) {
      var on = t.dataset.tab === name;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
    });
    movePill();
    Object.keys(panels).forEach(function (k) { panels[k].hidden = k !== name; });
    tv.classList.toggle('is-linked', name === 'linked');
    if (!opts.keepScroll) scroller.scrollTop = 0;
    if (!opts.instant) {
      if (gsap && !reduceMotion) gsap.fromTo(panels[name], { clipPath: 'inset(8% 0 0 0 round 24px)' }, { clipPath: 'inset(0% 0 0 0 round 0px)', duration: 0.8, ease: 'power3.out', clearProps: 'clipPath' });
      animateIn(panels[name], 0.1);
    }
  }

  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { if (state.tab !== t.dataset.tab) setTab(t.dataset.tab); });
    t.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      var next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      next.focus();
      setTab(next.dataset.tab);
    });
  });

  // "View LinkedIn profile" on a team card → LinkedIn tab, scrolled to that person
  tv.addEventListener('click', function (e) {
    var b = e.target.closest('[data-tv-profile]');
    if (!b) return;
    setTab('linked');
    var target = document.getElementById('li-' + b.dataset.tvProfile);
    if (target && window.innerWidth < 992) {
      setTimeout(function () { scroller.scrollTo({ top: target.offsetTop - 16, behavior: reduceMotion ? 'auto' : 'smooth' }); }, 350);
    } else if (target) {
      target.classList.remove('is-flash'); void target.offsetWidth; target.classList.add('is-flash');
    }
  });

  function revealShell() {
    intro.style.display = 'none';
    shell.style.visibility = 'visible';
    movePill();
    tabs[0].focus({ preventScroll: true });
  }

  function open(trigger, point) {
    state.open = true;
    state.trigger = trigger || document.activeElement;
    tv.hidden = false;
    root.classList.add('cv-open');
    setTab('team', { instant: true });
    tv.setAttribute('tabindex', '-1');
    tv.focus({ preventScroll: true });

    if (!gsap || reduceMotion) { revealShell(); return; }

    var px = point ? point.x : window.innerWidth / 2;
    var py = point ? point.y : window.innerHeight / 2;
    var length = shape.getTotalLength ? shape.getTotalLength() : 2400;
    var R = Math.hypot(Math.max(px, window.innerWidth - px), Math.max(py, window.innerHeight - py));

    intro.style.display = '';
    shell.style.visibility = 'hidden';
    gsap.set([tv, intro, curtain, logo, shape, slogan, slogan.parentNode, badge, faces, badgeText, hint, shell, bar], { clearProps: 'all' });
    gsap.set(curtain, { clipPath: 'circle(0px at ' + px + 'px ' + py + 'px)' });
    gsap.set(shape, { strokeDasharray: length, strokeDashoffset: length, fillOpacity: 0 });
    gsap.set(slogan, { clipPath: 'inset(-40% 110% -40% -10%)' });
    gsap.set(badge, { autoAlpha: 0, y: 24 });
    gsap.set(faces, { scale: 0 });
    gsap.set(badgeText, { autoAlpha: 0, x: -8 });
    gsap.set(hint, { autoAlpha: 0 });
    gsap.set(panels.team.querySelectorAll('.tv-in'), { autoAlpha: 0, y: 40 });

    var tl = gsap.timeline();
    state.tl = tl;
    tl.to(curtain, { clipPath: 'circle(' + Math.ceil(R + 20) + 'px at ' + px + 'px ' + py + 'px)', duration: 0.8, ease: 'power3.inOut' }, 0)
      .to(shape, { strokeDashoffset: 0, duration: 1.05, ease: 'power2.inOut' }, 0.45)
      .to(shape, { fillOpacity: 1, duration: 0.35 }, 1.4)
      .to(logo, { filter: 'drop-shadow(0 0 18px rgba(242,184,75,.45))', duration: 0.35 }, 1.4)
      .to(slogan, { clipPath: 'inset(-40% -10% -40% -10%)', duration: 1.0, ease: 'power1.inOut' }, 1.5)
      .to(hint, { autoAlpha: 0.7, duration: 0.4 }, 1.2)
      .to(badge, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out' }, 2.0)
      .to(faces, { scale: 1, duration: 0.5, stagger: 0.12, ease: 'back.out(2.2)' }, 2.1)
      .to(badgeText, { autoAlpha: 1, x: 0, duration: 0.45, ease: 'power2.out' }, 2.35)
      .addLabel('reveal', 3.4)
      .to([logo, slogan.parentNode, hint], { autoAlpha: 0, y: -24, duration: 0.4, ease: 'power2.in', stagger: 0.04 }, 'reveal')
      .to(badge, { autoAlpha: 0, y: 16, duration: 0.35, ease: 'power2.in' }, 'reveal+=0.1')
      .add(function () { shell.style.visibility = 'visible'; movePill(); }, 'reveal+=0.3')
      .to(curtain, { yPercent: -100, duration: 0.9, ease: 'power3.inOut' }, 'reveal+=0.3')
      .from(bar, { y: -30, autoAlpha: 0, duration: 0.6, ease: 'power3.out', clearProps: 'all' }, 'reveal+=0.7')
      .to(panels.team.querySelectorAll('.tv-in'), { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out', clearProps: 'all' }, 'reveal+=0.55')
      .add(revealShell);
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
      tv.hidden = true;
      root.classList.remove('cv-open');
      intro.style.display = '';
      if (gsap) gsap.set([tv, shell, intro, curtain], { clearProps: 'all' });
      if (gsap) gsap.set(tv.querySelectorAll('.tv-in'), { clearProps: 'all' });
      if (state.trigger && state.trigger.focus) state.trigger.focus({ preventScroll: true });
    }
    if (!gsap || reduceMotion) { done(); return; }
    gsap.to(tv, { autoAlpha: 0, scale: 0.985, duration: 0.4, ease: 'power2.in', onComplete: done });
  }
  closeBtn.addEventListener('click', close);

  document.addEventListener('keydown', function (e) {
    if (!state.open) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    var introOn = intro.style.display !== 'none' && state.tl && state.tl.isActive();
    if (introOn && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); skip(); return; }
    if (e.key === 'Tab') {
      var f = Array.prototype.filter.call(shell.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])'), function (el) {
        return !el.disabled && el.offsetParent !== null && el.tabIndex >= 0;
      });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === tv)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  window.addEventListener('resize', function () { if (state.open) movePill(); });

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-open-team]');
    if (!t) return;
    e.preventDefault();
    open(t, { x: e.clientX || window.innerWidth / 2, y: e.clientY || window.innerHeight / 2 });
  });
})();
