(function () {
  'use strict';

  // Jahr im Footer
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Mobiles Menü
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('nav');
  function closeNav() {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Menü öffnen');
  }
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') closeNav();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeNav();
  });

  // Einblenden beim Scrollen
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 70 + 'ms';
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  // Zähler in den Kennzahlen
  var counters = document.querySelectorAll('[data-count]');
  function runCounter(el) {
    var target = parseInt(el.dataset.count, 10);
    if (!target) { el.textContent = '0'; return; }
    var start = null, dur = 1200;
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { runCounter(en.target); co.unobserve(en.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { co.observe(c); });
  } else {
    counters.forEach(runCounter);
  }

  // Filter und Suche
  var chips = document.querySelectorAll('.chip');
  var cards = document.querySelectorAll('.card');
  var search = document.getElementById('search');
  var empty = document.getElementById('empty');
  var activeFilter = 'alle';

  function applyFilter() {
    var q = search.value.trim().toLowerCase();
    var visible = 0;
    cards.forEach(function (card) {
      var okCat = activeFilter === 'alle' || card.dataset.cat === activeFilter;
      var okText = !q || card.textContent.toLowerCase().indexOf(q) !== -1;
      var show = okCat && okText;
      card.classList.toggle('hide', !show);
      if (show) visible++;
    });
    empty.hidden = visible !== 0;
  }
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.classList.remove('active'); });
      chip.classList.add('active');
      activeFilter = chip.dataset.filter;
      applyFilter();
    });
  });
  search.addEventListener('input', applyFilter);

  // Leuchteffekt, der der Maus auf den Karten folgt
  cards.forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  // Glühen, das dem Cursor folgt
  var glow = document.querySelector('.cursor-glow');
  if (glow && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('pointermove', function (e) {
      glow.style.opacity = '1';
      glow.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)';
    });
    document.addEventListener('pointerleave', function () { glow.style.opacity = '0'; });
  }

  // Neon-Flackern des Logos (nach dem Aufbau und bei Klick)
  var logo = document.querySelector('.logo');
  function flicker() {
    logo.classList.remove('flicker');
    void logo.getBoundingClientRect();
    logo.classList.add('flicker');
  }
  setTimeout(flicker, 3600);
  setInterval(function () {
    if (Math.random() < 0.5) flicker();
  }, 9000);
  logo.addEventListener('click', flicker);
})();
