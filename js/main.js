/* =========================================================
   Bhoomika Shivappa — Portfolio interactions
   ========================================================= */
(function () {
  'use strict';

  /* ---------- Config ----------
     Paste a form endpoint (e.g. https://formspree.io/f/xxxxxxx) to deliver
     messages straight to email. While empty, the forms fall back to opening
     the visitor's email app with the message filled in. */
  var CONFIG = {
    contactEndpoint: '',
    newsletterEndpoint: '',
    email: 'bhoomikashivappa08@gmail.com'
  };

  var root = document.documentElement;
  var body = document.body;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- Hero entrance ---------- */
  function startHero() {
    document.querySelectorAll('.hero-anim').forEach(function (el, i) {
      el.style.setProperty('--i', i);
    });
    // Phones/tablets: the device image sits below the text, so keep it hidden in place
    // and reveal it with the scroll animation once the visitor starts scrolling
    var heroVisual = document.getElementById('heroVisual');
    var stacked = window.matchMedia('(max-width: 991.98px)');
    if (heroVisual && stacked.matches && !reduceMotion) {
      heroVisual.classList.add('hv-wait');
      var showVisual = function () {
        heroVisual.classList.add('hv-show');
        window.removeEventListener('scroll', onHeroScroll);
      };
      var onHeroScroll = function () {
        if (window.scrollY > 24 && heroVisual.getBoundingClientRect().top < window.innerHeight * 0.92) showVisual();
      };
      window.addEventListener('scroll', onHeroScroll, { passive: true });
      if (stacked.addEventListener) stacked.addEventListener('change', function (e) { if (!e.matches) showVisual(); });
    }
    requestAnimationFrame(function () {
      body.classList.add('hero-in');
      var visual = document.getElementById('heroVisual');
      if (visual && !reduceMotion) {
        setTimeout(function () { visual.querySelector('img').classList.add('hero-float'); }, 1400);
      }
    });
  }

  /* ---------- Intro: logo draw → tagline handwritten at the bottom → logo flies to navbar + curtain lift ---------- */
  function runIntro() {
    var intro = document.getElementById('intro');
    if (!root.classList.contains('intro-active') || !intro) { startHero(); return; }

    var finished = false;
    function finish() {
      if (finished) return;
      finished = true;
      root.classList.remove('intro-active');
      intro.remove();
      startHero();
    }

    if (typeof window.gsap === 'undefined') { finish(); return; }
    var gsap = window.gsap;

    var logo = document.getElementById('introLogo');
    var shape = logo.querySelector('.intro-logo-shape');
    var tagline = document.getElementById('introTagline');
    var curtain = intro.querySelector('.intro-curtain');
    var navLogo = document.getElementById('navLogo');
    var skip = document.getElementById('introSkip');

    var length = shape.getTotalLength ? shape.getTotalLength() : 2400;
    gsap.set(shape, { strokeDasharray: length, strokeDashoffset: length });

    // Two lines, written one after the other on every screen size.
    // Each letter is wrapped in its own span so it can be uncovered in turn.
    var LINES = ['Collaborative Project of Bhoomika', 'with her Team'];
    var chars = [];
    tagline.textContent = '';
    LINES.forEach(function (line, li) {
      var row = document.createElement('span');
      row.className = 'ln';
      row.setAttribute('aria-hidden', 'true');
      var words = line.split(' ');
      words.forEach(function (word, wi) {
        var w = document.createElement('span');
        w.className = 'w';
        Array.prototype.forEach.call(word, function (c, ci) {
          var ch = document.createElement('span');
          ch.className = 'ch';
          ch.textContent = c;
          ch.dataset.line = li;
          ch.dataset.first = ci === 0 ? '1' : '';
          w.appendChild(ch);
          chars.push(ch);
        });
        row.appendChild(w);
        if (wi < words.length - 1) row.appendChild(document.createTextNode(' '));
      });
      tagline.appendChild(row);
    });

    /* Pencil sound: a soft, synthesised graphite scratch per letter (no audio file).
       Browsers only allow sound after the visitor has interacted with the site, so on a
       first visit the writing may play silently; it never blocks the animation. */
    var audio = null;
    function initAudio() {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      try {
        var ctx = new AC();
        var len = Math.floor(ctx.sampleRate * 0.25);
        var buf = ctx.createBuffer(1, len, ctx.sampleRate);
        var d = buf.getChannelData(0);
        for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (0.6 + 0.4 * Math.random());
        audio = { ctx: ctx, noise: buf };
        if (ctx.state === 'suspended' && ctx.resume) ctx.resume().catch(function () {});
      } catch (err) { audio = null; }
    }
    function scratch(strength) {
      if (!audio || audio.ctx.state !== 'running') return;
      var ctx = audio.ctx, t = ctx.currentTime;
      var src = ctx.createBufferSource();
      src.buffer = audio.noise;
      src.playbackRate.value = 0.8 + Math.random() * 0.5;
      var band = ctx.createBiquadFilter();
      band.type = 'bandpass';
      band.frequency.value = 2600 + Math.random() * 2200;
      band.Q.value = 0.9;
      var high = ctx.createBiquadFilter();
      high.type = 'highpass';
      high.frequency.value = 1200;
      var g = ctx.createGain();
      var peak = 0.05 * strength;
      var dur = 0.05 + Math.random() * 0.05;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(peak, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      src.connect(band); band.connect(high); high.connect(g); g.connect(ctx.destination);
      src.start(t, Math.random() * 0.15, dur + 0.02);
    }
    function stopAudio() {
      if (audio && audio.ctx.close) { audio.ctx.close().catch(function () {}); }
      audio = null;
    }

    function flyTarget() {
      var from = logo.getBoundingClientRect();
      var to = navLogo.getBoundingClientRect();
      // the SVG viewBox has 6px of stroke padding on each side (364 vs 352)
      var visibleWidth = from.width * 352 / 364;
      return {
        x: (to.left + to.width / 2) - (from.left + from.width / 2),
        y: (to.top + to.height / 2) - (from.top + from.height / 2),
        scale: to.width / visibleWidth
      };
    }

    var tl = gsap.timeline({ paused: true, onComplete: function () { stopAudio(); finish(); } });

    // Built once the font is ready. Slow handwriting: each letter takes about 0.14 s,
    // words are separated by a short pause and each finished line rests before the next.
    function build() {
      var WRITE = 1.7, PER = 0.14, STROKE = 0.26, WORD_PAUSE = 0.2, LINE_PAUSE = 0.9;
      var t = WRITE;

      tl.to(shape, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut' }, 0.2)
        .to(shape, { fillOpacity: 1, duration: 0.35, ease: 'power1.out' }, 1.4)
        .to(logo, { filter: 'drop-shadow(0 0 18px rgba(242,184,75,.45))', duration: 0.35 }, 1.4);

      chars.forEach(function (ch, i) {
        var newLine = i > 0 && ch.dataset.line !== chars[i - 1].dataset.line;
        var wordStart = i > 0 && !newLine && ch.dataset.first === '1';
        if (newLine) t += LINE_PAUSE;
        else if (wordStart) t += WORD_PAUSE;
        tl.to(ch, { clipPath: 'inset(-40% -20% -40% -20%)', duration: STROKE, ease: 'power1.out' }, t)
          .call(scratch, [newLine || wordStart || i === 0 ? 1 : 0.75], t);
        t += PER;
      });

      var END = t + STROKE + 0.8;   // writing finished + a short hold
      tl.to(tagline, { opacity: 0, y: 10, duration: 0.3, ease: 'power1.in' }, END)
        .add(function () {
          var f = flyTarget();
          gsap.to(logo, { x: f.x, y: f.y, scale: f.scale, filter: 'drop-shadow(0 0 0 rgba(0,0,0,0))', duration: 0.8, ease: 'power3.inOut' });
        }, END + 0.1)
        .to(shape, { strokeOpacity: 0, duration: 0.3 }, END + 0.2)
        .to(curtain, { yPercent: -100, duration: 0.8, ease: 'power3.inOut' }, END + 0.2)
        .to(skip, { opacity: 0, duration: 0.2 }, END + 0.1)
        .to({}, { duration: 0.75 }, END + 0.2);
    }

    function skipIntro() {
      if (finished) return;
      tl.kill();
      stopAudio();
      gsap.to(intro, { opacity: 0, duration: 0.3, onComplete: finish });
    }
    skip.addEventListener('click', skipIntro);
    window.addEventListener('keydown', function onKey(e) {
      if (e.key === 'Tab') return; // let keyboard users reach the Skip button
      window.removeEventListener('keydown', onKey);
      skipIntro();
    });
    intro.addEventListener('click', function (e) { if (e.target !== skip) skipIntro(); });

    // Wait (briefly) for the tagline font so the text doesn't swap mid-reveal
    var started = false;
    /* Browsers block sound until the visitor interacts with the page. When that is the case,
       wait for one tap first, so the pencil scratches can actually be heard. */
    function showGate() {
      var gate = document.getElementById('introGate');
      if (!gate) { tl.play(); return; }
      gate.hidden = false;
      gate.addEventListener('click', function go(e) {
        e.stopPropagation(); // don't treat this tap as "skip the intro"
        gate.removeEventListener('click', go);
        audio.ctx.resume().then(function () {
          gate.hidden = true;
          if (audio.ctx.state !== 'running') audio = null;
          tl.play();
        }, function () { gate.hidden = true; audio = null; tl.play(); });
      });
    }
    function start() {
      if (started) return;
      started = true;
      initAudio();
      build();
      if (!audio || audio.ctx.state === 'running') { tl.play(); return; }
      showGate();
    }
    if (document.fonts && document.fonts.load) {
      document.fonts.load('600 40px "Dancing Script"').then(start, start);
      setTimeout(start, 1200);
    } else {
      start();
    }
  }

  /* ---------- Scroll reveal ---------- */
  function initReveal() {
    var items = document.querySelectorAll('[data-reveal]');
    items.forEach(function (el) {
      var siblings = Array.prototype.filter.call(el.parentElement.children, function (c) { return c.hasAttribute('data-reveal'); });
      el.style.setProperty('--i', Math.min(siblings.indexOf(el), 6));
    });
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Navbar: scrolled state, progress bar, back-to-top, active link ---------- */
  function initNav() {
    var header = document.getElementById('siteHeader');
    var progress = document.getElementById('scrollProgress');
    var toTop = document.getElementById('backToTop');
    var indicator = document.getElementById('navIndicator');
    var links = Array.prototype.slice.call(document.querySelectorAll('#navLinks a'));
    var sections = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });

    function moveIndicator(link) {
      if (!indicator || !link || !link.offsetParent) return;
      indicator.style.width = link.offsetWidth + 'px';
      indicator.style.transform = 'translateX(' + link.parentElement.offsetLeft + 'px)';
    }

    var ticking = false;
    function onScroll() {
      var y = window.scrollY;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      header.classList.toggle('scrolled', y > 20);
      progress.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';
      toTop.classList.toggle('show', y > 700);

      var current = 0;
      var mark = y + window.innerHeight * 0.35;
      sections.forEach(function (s, i) { if (s && s.offsetTop <= mark) current = i; });
      if (y + window.innerHeight >= document.documentElement.scrollHeight - 4) current = sections.length - 1;
      links.forEach(function (a, i) { a.classList.toggle('active', i === current); });
      moveIndicator(links[current]);
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
    }, { passive: true });
    window.addEventListener('resize', onScroll);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(onScroll);
    onScroll();

    toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }); });
  }

  /* ---------- Mobile menu ---------- */
  function initMobileMenu() {
    var menuEl = document.getElementById('mobileMenu');
    if (!menuEl) return;
    menuEl.querySelectorAll('.mobile-links li').forEach(function (li, i) {
      li.style.transitionDelay = (120 + i * 60) + 'ms';
    });
    menuEl.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (!window.bootstrap) return;
        e.preventDefault();
        var target = document.querySelector(a.getAttribute('href'));
        var oc = window.bootstrap.Offcanvas.getOrCreateInstance(menuEl);
        menuEl.addEventListener('hidden.bs.offcanvas', function once() {
          menuEl.removeEventListener('hidden.bs.offcanvas', once);
          if (target) target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
        });
        oc.hide();
      });
    });
  }

  /* ---------- FAQ accordion (one open at a time) ---------- */
  function initFaq() {
    var items = document.querySelectorAll('.faq-item');
    items.forEach(function (item) {
      var btn = item.querySelector('.faq-q');
      btn.addEventListener('click', function () {
        var willOpen = !item.classList.contains('open');
        items.forEach(function (other) {
          other.classList.remove('open');
          other.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
        });
        if (willOpen) {
          item.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* ---------- Hero device tilt + magnetic buttons (desktop pointers only) ---------- */
  function initPointerEffects() {
    if (reduceMotion || !finePointer) return;

    var hero = document.querySelector('.hero');
    var img = document.querySelector('#heroVisual img');
    if (hero && img) {
      hero.addEventListener('mousemove', function (e) {
        var r = hero.getBoundingClientRect();
        var dx = (e.clientX - r.left) / r.width - 0.5;
        var dy = (e.clientY - r.top) / r.height - 0.5;
        img.style.transform = 'rotateY(' + (dx * 10) + 'deg) rotateX(' + (-dy * 8) + 'deg)';
      });
      hero.addEventListener('mouseleave', function () { img.style.transform = ''; });
    }

    document.querySelectorAll('.magnetic').forEach(function (btn) {
      btn.addEventListener('mousemove', function (e) {
        var r = btn.getBoundingClientRect();
        var x = e.clientX - r.left - r.width / 2;
        var y = e.clientY - r.top - r.height / 2;
        btn.style.transform = 'translate(' + x * 0.2 + 'px,' + y * 0.3 + 'px)';
      });
      btn.addEventListener('mouseleave', function () { btn.style.transform = ''; });
    });
  }

  /* ---------- Portraits: mouse tilt (desktop) + gentle scroll drift (laptop/desktop) ---------- */
  function initPortraits() {
    if (reduceMotion) return;
    var portraits = Array.prototype.slice.call(document.querySelectorAll('.portrait'));
    if (!portraits.length) return;

    if (finePointer) {
      portraits.forEach(function (fig) {
        var inner = fig.querySelector('.portrait-inner');
        fig.addEventListener('mousemove', function (e) {
          var r = fig.getBoundingClientRect();
          var dx = (e.clientX - r.left) / r.width - 0.5;
          var dy = (e.clientY - r.top) / r.height - 0.5;
          inner.style.transform = 'rotateY(' + (dx * 14) + 'deg) rotateX(' + (-dy * 14) + 'deg)';
        });
        fig.addEventListener('mouseleave', function () { inner.style.transform = ''; });
      });
    }

    var ticking = false;
    function drift() {
      var wide = window.innerWidth >= 992;
      portraits.forEach(function (fig) {
        var inner = fig.querySelector('.portrait-inner');
        if (!wide) { inner.style.removeProperty('--py'); return; }
        var r = fig.getBoundingClientRect();
        var offset = (r.top + r.height / 2) - window.innerHeight / 2;
        var py = Math.max(-26, Math.min(26, -offset * 0.06));
        inner.style.setProperty('--py', py.toFixed(1) + 'px');
      });
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(drift); }
    }, { passive: true });
    window.addEventListener('resize', drift);
    drift();
  }

  /* ---------- Selected work: panel widen, filters ---------- */
  function initProjects() {
    var section = document.getElementById('projects');
    var grid = document.getElementById('projectsGrid');
    var tabs = document.getElementById('filterTabs');
    if (!section || !grid || !tabs) return;
    var cards = Array.prototype.slice.call(grid.querySelectorAll('.project'));
    var pill = tabs.querySelector('.filter-pill');
    var countEl = document.getElementById('projectsCount');

    // Cream panel starts inset with rounded corners and widens to full width as it scrolls in
    if (!reduceMotion) {
      var ticking = false;
      var panel = function () {
        var r = section.getBoundingClientRect();
        var vh = window.innerHeight;
        var p = Math.max(0, Math.min(1, (vh - r.top) / (vh * 0.65)));
        var maxInset = window.innerWidth < 768 ? 14 : 48;
        section.style.setProperty('--pi', ((1 - p) * maxInset).toFixed(1) + 'px');
        section.style.setProperty('--pr', ((1 - p) * 44).toFixed(1) + 'px');
        ticking = false;
      };
      window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(panel); } }, { passive: true });
      window.addEventListener('resize', panel);
      panel();
    }

    // Sliding pill behind the active filter
    function movePill(btn) {
      pill.style.width = btn.offsetWidth + 'px';
      pill.style.transform = 'translateX(' + btn.offsetLeft + 'px)';
    }
    var active = tabs.querySelector('.is-active');
    movePill(active);
    window.addEventListener('resize', function () { movePill(tabs.querySelector('.is-active')); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { movePill(tabs.querySelector('.is-active')); });

    function setCount(n) {
      countEl.textContent = (n < 10 ? '0' : '') + n;
      countEl.classList.remove('bump'); void countEl.offsetWidth; countEl.classList.add('bump');
    }

    // Alternate poster side on every visible row
    function flipRows() {
      var n = 0;
      cards.forEach(function (c) { if (!c.hidden) { c.classList.toggle('is-flipped', n % 2 === 1); n++; } });
    }
    flipRows();

    var busy = null;
    function applyFilter(filter) {
      var show = cards.filter(function (c) { return filter === 'all' || c.dataset.category.split(' ').indexOf(filter) !== -1; });
      var leaving = cards.filter(function (c) { return !c.hidden && show.indexOf(c) === -1; });
      clearTimeout(busy);
      leaving.forEach(function (c) { c.classList.add('is-leaving'); });
      busy = setTimeout(function () {
        leaving.forEach(function (c) { c.hidden = true; c.classList.remove('is-leaving'); });
        grid.classList.toggle('is-filtered', filter !== 'all');
        var entering = show.filter(function (c) { return c.hidden; });
        show.forEach(function (c) { c.hidden = false; });
        flipRows();
        show.forEach(function (c, i) {
          c.classList.add('is-visible');
          if (entering.indexOf(c) !== -1) {
            c.classList.add('is-entering');
            c.style.transitionDelay = (i * 70) + 'ms';
            requestAnimationFrame(function () { requestAnimationFrame(function () { c.classList.remove('is-entering'); }); });
            setTimeout(function () { c.style.transitionDelay = ''; }, 600);
          }
        });
        setCount(show.length);
      }, reduceMotion ? 0 : 280);
    }

    tabs.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-filter]');
      if (!btn || btn.classList.contains('is-active')) return;
      tabs.querySelectorAll('button[data-filter]').forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      movePill(btn);
      btn.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
      applyFilter(btn.dataset.filter);
    });
  }

  /* ---------- Forms ---------- */
  function setFieldValidity(form) {
    var ok = true;
    form.querySelectorAll('[required]').forEach(function (input) {
      var valid = input.checkValidity();
      var field = input.closest('.field');
      if (field) field.classList.toggle('invalid', !valid);
      if (!valid) ok = false;
    });
    return ok;
  }

  function postJSON(url, data) {
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data)
    }).then(function (res) { if (!res.ok) throw new Error('Request failed'); });
  }

  function initContactForm() {
    var form = document.getElementById('contactForm');
    var btn = document.getElementById('submitBtn');
    var status = document.getElementById('formStatus');
    if (!form) return;

    form.addEventListener('input', function (e) {
      var field = e.target.closest('.field');
      if (field && field.classList.contains('invalid') && e.target.checkValidity()) field.classList.remove('invalid');
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      status.className = 'form-status';
      if (!setFieldValidity(form)) {
        status.textContent = 'Please fill in your name, a valid email, the project type and a message.';
        status.classList.add('error');
        var firstBad = form.querySelector('.invalid input, .invalid select, .invalid textarea');
        if (firstBad) firstBad.focus();
        return;
      }
      var data = Object.fromEntries(new FormData(form).entries());

      if (!CONFIG.contactEndpoint) {
        var subject = 'Project enquiry: ' + data.project_type + ' (' + data.name + ')';
        var bodyText = data.message + '\n\n— ' + data.name + '\n' + data.email + (data.phone ? '\n' + data.phone : '');
        window.location.href = 'mailto:' + CONFIG.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(bodyText);
        status.textContent = 'Your email app should open with the message ready to send.';
        status.classList.add('ok');
        return;
      }

      btn.classList.add('loading'); btn.disabled = true;
      postJSON(CONFIG.contactEndpoint, data).then(function () {
        btn.classList.remove('loading'); btn.classList.add('done');
        status.textContent = 'Thanks! I’ll get back to you within 24 hours.';
        status.classList.add('ok');
        form.reset();
        setTimeout(function () { btn.classList.remove('done'); btn.disabled = false; }, 4000);
      }).catch(function () {
        btn.classList.remove('loading'); btn.disabled = false;
        status.innerHTML = 'Something went wrong. Please email me at <a href="mailto:' + CONFIG.email + '">' + CONFIG.email + '</a>.';
        status.classList.add('error');
      });
    });
  }

  function initSubscribe() {
    var form = document.getElementById('subscribeForm');
    var status = document.getElementById('subscribeStatus');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = form.querySelector('input');
      status.className = 'form-status small mt-2';
      if (!input.checkValidity()) {
        status.textContent = 'Please enter a valid email address.';
        status.classList.add('error');
        return;
      }
      if (!CONFIG.newsletterEndpoint) {
        window.location.href = 'mailto:' + CONFIG.email + '?subject=' + encodeURIComponent('Subscribe me to updates') + '&body=' + encodeURIComponent('Please add ' + input.value + ' to your updates list.');
        status.textContent = 'Your email app should open to confirm the subscription.';
        status.classList.add('ok');
        return;
      }
      postJSON(CONFIG.newsletterEndpoint, { email: input.value }).then(function () {
        status.textContent = 'Subscribed. Thank you!';
        status.classList.add('ok');
        form.reset();
      }).catch(function () {
        status.textContent = 'Could not subscribe right now. Please try again later.';
        status.classList.add('error');
      });
    });
  }

  /* ---------- Boot ---------- */
  initReveal();
  initNav();
  initMobileMenu();
  initFaq();
  initPointerEffects();
  initPortraits();
  initProjects();
  initContactForm();
  initSubscribe();
  runIntro();
})();
