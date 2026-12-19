(function () {
  'use strict';

  /* ---------- Header scroll state ---------- */
  var header = document.getElementById('siteHeader');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Mobile navigation ---------- */
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('mainNav');
  if (toggle && nav) {
    var closeNav = function () {
      document.body.classList.remove('nav-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', '메뉴 열기');
    };
    toggle.addEventListener('click', function () {
      var open = document.body.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeNav);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && document.body.classList.contains('nav-open')) closeNav();
    });
  }

  /* ---------- Portfolio tabs ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.pf-tab'));
  var overview = document.getElementById('pfOverview');
  var cases = Array.prototype.slice.call(document.querySelectorAll('.pf-details .case'));
  var count = document.getElementById('pfCount');

  function activate(filter) {
    tabs.forEach(function (t) {
      var on = t.getAttribute('data-filter') === filter;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
    });

    if (overview) overview.hidden = filter !== 'all';

    var shown = 0;
    cases.forEach(function (c) {
      var cats = (c.getAttribute('data-cat') || '').split(/\s+/);
      var on = filter !== 'all' && cats.indexOf(filter) !== -1;
      c.hidden = !on;
      c.classList.toggle('is-first', on && shown === 0);
      if (on) shown += 1;
    });

    if (count) {
      count.textContent = filter === 'all' ? cases.length + '개 사례' : shown + '개 사례';
    }
  }

  if (tabs.length) {
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () {
        activate(t.getAttribute('data-filter'));
      });
      t.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        var step = e.key === 'ArrowRight' ? 1 : tabs.length - 1;
        var next = tabs[(i + step) % tabs.length];
        next.focus();
        activate(next.getAttribute('data-filter'));
      });
    });

    /* Overview cards open the matching space tab */
    document.querySelectorAll('.ov-card[data-goto]').forEach(function (card) {
      card.addEventListener('click', function () {
        var filter = card.getAttribute('data-goto');
        activate(filter);
        var section = document.getElementById('portfolio');
        if (section) {
          var top = section.getBoundingClientRect().top + window.pageYOffset - 66;
          window.scrollTo({ top: top, behavior: 'smooth' });
        }
      });
    });

    activate('all');
  }
})();
