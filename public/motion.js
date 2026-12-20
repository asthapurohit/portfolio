/* Motion for the portfolio. Without JavaScript, or with "reduce motion" on,
   every page shows its final state and nothing moves. */
(function () {
  // Nav: hides while scrolling down, comes back when scrolling up.
  var nav = document.querySelector('[data-nav]');
  if (nav) {
    var lastY = window.scrollY;
    window.addEventListener('scroll', function () {
      var y = window.scrollY;
      nav.classList.toggle('is-hidden', y > lastY && y > 200);
      lastY = y;
    }, { passive: true });
    nav.addEventListener('focusin', function () { nav.classList.remove('is-hidden'); });
  }

  // Custom cursor: a dot that tracks the mouse and a ring that trails it.
  // Only for a real mouse; touch devices keep their own behaviour.
  var cur = document.querySelector('.cursor');
  if (cur && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.documentElement.classList.add('has-cursor');
    var dot = cur.querySelector('.cursor__dot'), ring = cur.querySelector('.cursor__ring'), label = cur.querySelector('.cursor__label');
    var still = window.matchMedia('(prefers-reduced-motion: reduce)');
    var mx = -100, my = -100, rx = -100, ry = -100;
    var place = function (el, x, y) { el.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)'; };
    window.addEventListener('mousemove', function (e) {
      mx = e.clientX; my = e.clientY; place(dot, mx, my);
      cur.classList.remove('is-out');
    }, { passive: true });
    (function loop() {
      var k = still.matches ? 1 : 0.18;   // with reduced motion the ring doesn't trail
      rx += (mx - rx) * k; ry += (my - ry) * k; place(ring, rx, ry);
      requestAnimationFrame(loop);
    })();
    document.addEventListener('mouseover', function (e) {
      var t = e.target.closest ? e.target : null; if (!t) return;
      // Links and buttons grow the ring; elsewhere a data-cursor area shows its word.
      var link = t.closest('a, button, [role="button"]');
      var labelled = link ? null : t.closest('[data-cursor]');
      var text = labelled ? labelled.getAttribute('data-cursor') : '';
      label.textContent = text;
      cur.classList.toggle('is-label', !!text);
      cur.classList.toggle('on-dark', !!t.closest('.work, .manifesto, .contact, .scene--blue'));
      cur.classList.toggle('is-link', !text && !!link);
    });
    document.addEventListener('mousedown', function () { cur.classList.add('is-down'); });
    document.addEventListener('mouseup', function () { cur.classList.remove('is-down'); });
    document.documentElement.addEventListener('mouseleave', function () { cur.classList.add('is-out'); });
  }

  // A click anywhere on a project panel opens its first link (the case study, or the doc).
  document.addEventListener('click', function (e) {
    var panel = e.target.closest && e.target.closest('.panel');
    if (!panel || e.target.closest('a, button')) return;
    var first = panel.querySelector('.panel__links a');
    if (first) first.click();
  });

  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  if (window.Draggable) gsap.registerPlugin(Draggable);
  gsap.defaults({ ease: 'power3.out', duration: 0.6 });

  var $ = function (s, root) { return (root || document).querySelector(s); };
  var $$ = function (s, root) { return gsap.utils.toArray((root || document).querySelectorAll(s)); };

  // Split the manifesto into words once; the words light up as it scrolls past.
  var lit = $('[data-litup]');
  var words = [];
  if (lit) {
    lit.innerHTML = lit.textContent.trim().split(/\s+/).map(function (w) {
      return '<span class="w on">' + w.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</span>';
    }).join(' ');
    words = $$('.w', lit);
  }

  var mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', function () {

    // HERO
    var hero = $('[data-hero]');
    if (hero) {
      var parse = $('[data-parse]', hero);
      var marks = $$('mark', parse);
      var fields = $$('.parse__trip > div', parse);
      var replay = $('[data-replay]', parse);
      var stickers = $$('.stickers .sticker', hero);

      // Hide the parse's parts before anything paints, so the demo starts from an empty card.
      parse.classList.remove('is-done');
      gsap.set(fields, { autoAlpha: 0, y: 10 });
      gsap.set('[data-bubble]', { autoAlpha: 0 });

      var intro = gsap.timeline();
      intro.from('.hero__title .line > span', { yPercent: 110, duration: 0.9, ease: 'expo.out', stagger: 0.09 })
           .from('.hero__lede, .hero__actions', { y: 16, autoAlpha: 0, stagger: 0.08 }, '-=0.5')
           .from(parse, { y: 30, autoAlpha: 0, duration: 0.7 }, '-=0.7');

      // The parse: message arrives, each value lights up, then lands in its field.
      var tl = gsap.timeline({ paused: true });
      tl.call(function () { parse.classList.remove('is-done'); marks.forEach(function (m) { m.classList.remove('on'); }); })
        .set(fields, { autoAlpha: 0, y: 10 })
        .fromTo('[data-bubble]', { scale: 0.92, autoAlpha: 0, transformOrigin: '0 0' }, { scale: 1, autoAlpha: 1, duration: 0.45, ease: 'back.out(1.6)' })
        .to(fields.slice(0, 2), { autoAlpha: 1, y: 0, stagger: 0.12, duration: 0.35 }, '+=0.25');
      marks.forEach(function (m, i) {
        tl.call(function () { m.classList.add('on'); }, null, '+=0.2')
          .to(fields[i + 2], { autoAlpha: 1, y: 0, duration: 0.35 }, '+=0.15');
      });
      tl.to(fields[fields.length - 1], { autoAlpha: 1, y: 0, duration: 0.45, ease: 'back.out(1.6)' }, '+=0.3')
        .call(function () { parse.classList.add('is-done'); if (replay) replay.hidden = false; });
      intro.add(function () { tl.play(0); }, '-=0.2');

      var again = function () { if (replay) replay.hidden = true; tl.restart(); };
      if (replay) replay.addEventListener('click', function (e) { e.stopPropagation(); again(); });
      parse.addEventListener('click', function () { if (!tl.isActive()) again(); });

      // Stickers drop in, then they can be dragged around the hero.
      intro.from(stickers, { y: -160, rotation: function () { return gsap.utils.random(-40, 40); }, autoAlpha: 0,
        duration: 0.8, ease: 'back.out(1.4)', stagger: 0.1 }, '+=0.6');
      if (window.Draggable && stickers.length) {
        Draggable.create(stickers, { bounds: hero, zIndexBoost: true });
        var hint = $('[data-drag-hint]'); if (hint) hint.hidden = false;
      }
    }

    // HERO exit: headline and card part ways as the hero scrolls off
    if (hero) {
      var exit = { trigger: hero, start: 'top top', end: 'bottom top', scrub: true };
      gsap.to('.hero__title', { yPercent: -18, ease: 'none', scrollTrigger: exit });
      gsap.to('[data-parse]', { y: -120, ease: 'none', scrollTrigger: exit });
    }

    // CINEMA: pinned, scrubbed scenes
    var cine = $('[data-cine]');
    if (cine) {
      var scenes = $$('.scene', cine);
      cine.classList.add('is-live');
      gsap.set(scenes.slice(1), { clipPath: 'inset(100% 0% 0% 0%)' });
      var ct = gsap.timeline({ scrollTrigger: { trigger: cine, start: 'top top', end: '+=' + (scenes.length * 110) + '%', pin: true, scrub: 0.6, anticipatePin: 1 } });
      ct.to('.cine__bar', { scaleY: 1, duration: 0.4, ease: 'power2.out' });
      scenes.forEach(function (sc, i) {
        if (i) ct.to(sc, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'power2.inOut' });
        ct.from($$('.pillars i', sc), { yPercent: 100, stagger: 0.05, duration: 0.8, ease: 'power3.out' }, i ? '<0.2' : '<')
          .from($('.scene__num', sc), { scale: 2.6, yPercent: 18, autoAlpha: 0, transformOrigin: '0% 70%', duration: 1, ease: 'power3.out' }, '<')
          .from([$('.scene__tag', sc), $('.scene__label', sc), $('.scene__who', sc)], { y: 40, autoAlpha: 0, stagger: 0.1, duration: 0.5 }, '<0.45')
          .to($$('.pillars i', sc), { yPercent: -12, stagger: 0.03, duration: 0.8, ease: 'none' }, '<')
          .to({}, { duration: 0.5 });
      });
      ct.to('.cine__bar', { scaleY: 0, duration: 0.4, ease: 'power2.in' });
    }

    // MANIFESTO: scrubbed word lighting
    if (words.length) {
      words.forEach(function (w) { w.classList.remove('on'); });
      ScrollTrigger.create({
        trigger: lit, start: 'top 80%', end: 'bottom 45%', scrub: true,
        onUpdate: function (self) {
          var n = Math.round(self.progress * words.length);
          words.forEach(function (w, i) { w.classList.toggle('on', i < n); });
        }
      });
    }

    // WORK: the big title drifts, panels frame in, plain numbers count up
    if ($('.work__title')) {
      gsap.fromTo('.work__title', { xPercent: 4 }, { xPercent: -4, ease: 'none',
        scrollTrigger: { trigger: '.work', start: 'top bottom', end: 'top top', scrub: true } });
    }
    var panels = $$('.panel');
    if (panels.length) {
      gsap.set(panels, { autoAlpha: 0, y: 28, '--b': 0 });
      ScrollTrigger.batch(panels, {
        start: 'top 88%', once: true,
        onEnter: function (els) {
          gsap.to(els, { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.6 });
          gsap.to(els, { '--b': 1, stagger: 0.08, duration: 0.7, delay: 0.25, ease: 'expo.out' });
          els.forEach(function (el) {
            var num = el.querySelector('[data-count]');
            if (!num) return;
            var raw = num.textContent.trim();
            if (!/^\d[\d,]*\+?$/.test(raw)) return;
            var target = parseInt(raw.replace(/\D/g, ''), 10), plus = raw.slice(-1) === '+';
            var o = { v: 0 };
            gsap.to(o, { v: target, duration: 1.2, delay: 0.2, ease: 'power2.out', onUpdate: function () {
              num.textContent = Math.round(o.v).toLocaleString('en-IN') + (plus ? '+' : '');
            }, onComplete: function () { num.textContent = raw; } });
          });
        }
      });
    }

    // CASE STUDY: title rises in
    if ($('.study__title')) {
      gsap.from('.study__tags, .study__title, .study__deck', { y: 30, autoAlpha: 0, stagger: 0.08, duration: 0.7 });
    }

    return function () {
      var c = $('[data-cine]'); if (c) c.classList.remove('is-live');
      words.forEach(function (w) { w.classList.add('on'); });
      var p = $('[data-parse]'); if (p) p.classList.add('is-done');
    };
  });

  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
