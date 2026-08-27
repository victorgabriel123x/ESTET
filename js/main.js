/* =========================================================
   SEIVA — main.js
   JavaScript Vanilla, sem bibliotecas externas
   ========================================================= */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  requestAnimationFrame(function () { document.body.classList.add('is-ready'); });

  /* ——— pílula: estado ao rolar + item atual ——— */
  (function pill() {
    var pill = $('[data-pill]');
    var wa = $('.wa-float');
    var links = $$('.pill__nav a');
    var sections = links
      .map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); })
      .filter(Boolean);
    var ticking = false;

    function update() {
      var y = window.scrollY;
      if (pill) pill.classList.toggle('is-stuck', y > 40);
      if (wa) wa.classList.toggle('is-visible', y > 380);
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();

    if (sections.length && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          links.forEach(function (a) {
            a.classList.toggle('is-current', a.getAttribute('href') === '#' + e.target.id);
          });
        });
      }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
      sections.forEach(function (s) { io.observe(s); });
    }
  })();

  /* ——— sheet mobile ——— */
  (function sheet() {
    var toggle = $('[data-sheet-toggle]');
    var panel = $('[data-sheet]');
    var pill = $('[data-pill]');
    if (!toggle || !panel) return;

    function setOpen(open) {
      panel.classList.toggle('is-open', open);
      if (open) panel.removeAttribute('inert'); else panel.setAttribute('inert', '');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Fechar navegação' : 'Abrir navegação');
      if (pill) pill.classList.toggle('sheet-open', open);
    }
    toggle.addEventListener('click', function () {
      setOpen(!panel.classList.contains('is-open'));
    });
    $$('[data-sheet-link]', panel).forEach(function (a) {
      a.addEventListener('click', function () { setOpen(false); });
    });
    document.addEventListener('click', function (e) {
      if (!panel.classList.contains('is-open')) return;
      if (panel.contains(e.target) || toggle.contains(e.target)) return;
      setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && panel.classList.contains('is-open')) { setOpen(false); toggle.focus(); }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1000 && panel.classList.contains('is-open')) setOpen(false);
    });
  })();

  /* ——— máscaras de reveal ——— */
  (function masks() {
    var targets = $$('[data-mask]');
    if (!targets.length) return;
    if (reduced || !('IntersectionObserver' in window)) {
      targets.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });
    targets.forEach(function (el) { io.observe(el); });
  })();

  /* ——— protocolos: acordeão + imagem sincronizada ——— */
  (function protocolos() {
    var root = $('[data-protocolos]');
    if (!root) return;
    var items = $$('.proto', root);
    var imgs = $$('[data-proto-img]', root);
    if (!items.length) return;

    // estado inicial: colapsa o que não está aberto (sem JS tudo fica legível)
    items.forEach(function (item) {
      var panel = $('.proto__panel', item);
      var btn = $('[data-proto-btn]', item);
      if (!panel || !btn) return;
      if (item.classList.contains('is-open')) {
        panel.style.height = 'auto';
        btn.setAttribute('aria-expanded', 'true');
      } else {
        panel.style.height = '0px';
        btn.setAttribute('aria-expanded', 'false');
      }
    });

    function collapse(item) {
      var panel = $('.proto__panel', item);
      var btn = $('[data-proto-btn]', item);
      if (!panel) return;
      panel.style.height = panel.scrollHeight + 'px';
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { panel.style.height = '0px'; });
      });
      item.classList.remove('is-open');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    }

    function expand(item) {
      var panel = $('.proto__panel', item);
      var btn = $('[data-proto-btn]', item);
      if (!panel) return;
      item.classList.add('is-open');
      if (btn) btn.setAttribute('aria-expanded', 'true');
      panel.style.height = panel.scrollHeight + 'px';
      var done = function (e) {
        if (e.propertyName !== 'height') return;
        panel.style.height = 'auto';
        panel.removeEventListener('transitionend', done);
      };
      if (reduced) { panel.style.height = 'auto'; }
      else { panel.addEventListener('transitionend', done); }

      var i = items.indexOf(item);
      imgs.forEach(function (im, n) { im.classList.toggle('is-active', n === i); });
    }

    items.forEach(function (item) {
      var btn = $('[data-proto-btn]', item);
      if (!btn) return;
      btn.addEventListener('click', function () {
        var isOpen = item.classList.contains('is-open');
        items.forEach(function (other) {
          if (other.classList.contains('is-open')) collapse(other);
        });
        if (!isOpen) expand(item);
      });
    });

    // altura recalculada em resize para o item aberto
    window.addEventListener('resize', function () {
      var open = items.filter(function (i) { return i.classList.contains('is-open'); })[0];
      if (!open) return;
      var panel = $('.proto__panel', open);
      if (panel) panel.style.height = 'auto';
    });
  })();

  /* ——— jornada: linha desenhada pelo scroll ——— */
  (function jornada() {
    var section = $('[data-jornada]');
    if (!section) return;
    var path = $('[data-jornada-path]', section);
    var steps = $$('.jornada__steps li', section);

    if ('IntersectionObserver' in window && !reduced) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) e.target.classList.add('is-in'); });
      }, { rootMargin: '0px 0px -25% 0px', threshold: 0.2 });
      steps.forEach(function (s) { io.observe(s); });
    } else {
      steps.forEach(function (s) { s.classList.add('is-in'); });
    }

    if (!path || reduced) return;
    var len = path.getTotalLength();
    path.style.strokeDasharray = len;
    path.style.strokeDashoffset = len;

    var wrap = $('.jornada__wrap', section);
    var ticking = false;
    function draw() {
      var r = (wrap || section).getBoundingClientRect();
      var vh = window.innerHeight;
      var total = r.height + vh * 0.5;
      var progress = (vh * 0.85 - r.top) / total;
      progress = Math.max(0, Math.min(1, progress));
      path.style.strokeDashoffset = (len * (1 - progress)).toFixed(2);
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(draw); }
    }, { passive: true });
    window.addEventListener('resize', draw);
    draw();
  })();

})();
