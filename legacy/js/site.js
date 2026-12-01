/* 7MD Corporation: small progressive enhancements. Every page works without this file. */
(function () {
  var root = document.documentElement;
  root.classList.add('js');

  /* Mobile menu */
  var btn = document.querySelector('.menu-btn');
  var drawer = document.getElementById('drawer');
  function setMenu(open) {
    drawer.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) { var f = drawer.querySelector('a'); if (f) f.focus(); }
  }
  if (btn && drawer) {
    btn.addEventListener('click', function () { setMenu(!drawer.classList.contains('open')); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('open')) { setMenu(false); btn.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (drawer.classList.contains('open') && !drawer.contains(e.target) && !btn.contains(e.target)) setMenu(false);
    });
    drawer.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    window.addEventListener('resize', function () { if (window.innerWidth > 900) setMenu(false); });
  }

  /* Header lifts and back-to-top appears once the page scrolls */
  var top = document.querySelector('.top'), totop = document.querySelector('.totop');
  var ticking = false;
  function onScroll() {
    var y = window.scrollY;
    if (top) top.classList.toggle('scrolled', y > 8);
    if (totop) totop.classList.toggle('show', y > window.innerHeight * 1.2);
    ticking = false;
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* Allocation cloth: select an area to read its share, amount and purpose; select again for the whole cloth */
  document.querySelectorAll('.alloc').forEach(function (al) {
    var cloth = al.querySelector('.cloth'), out = al.querySelector('.cloth-out');
    var hint = out ? out.innerHTML : '';
    var btns = al.querySelectorAll('button[data-i]');
    var rows = document.querySelectorAll('tr[data-i]');
    var current = null;
    function pick(i) {
      current = i;
      btns.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.i === i ? 'true' : 'false'); });
      rows.forEach(function (r) { r.classList.toggle('hl', r.dataset.i === i); });
      cloth.classList.toggle('has-sel', i !== null);
      if (!out) return;
      if (i === null) { out.innerHTML = hint; return; }
      var t = al.querySelector('template[data-i="' + i + '"]');
      if (t) { out.innerHTML = ''; out.appendChild(t.content.cloneNode(true)); }
    }
    btns.forEach(function (b) {
      b.addEventListener('click', function () { pick(current === b.dataset.i ? null : b.dataset.i); });
    });
  });

  /* Sector filter */
  document.querySelectorAll('.filter').forEach(function (f) {
    var list = f.nextElementSibling;
    f.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !list) return;
      f.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      list.dataset.f = b.dataset.f;
    });
  });

  /* Concept images open full size */
  var lb = document.querySelector('.lightbox');
  if (lb && typeof lb.showModal === 'function') {
    var lbImg = document.createElement('img'), lbCap = lb.querySelector('.lb-cap');
    lb.insertBefore(lbImg, lbCap);
    document.querySelectorAll('.feature figure img, .shots img').forEach(function (img) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'zoom';
      var zi = document.createElement('span'); zi.className = 'zi'; zi.setAttribute('aria-hidden', 'true');
      zi.innerHTML = '<svg class="ic"><use href="#i-expand"/></svg>';
      b.setAttribute('aria-label', 'View larger: ' + img.alt);
      img.parentNode.insertBefore(b, img); b.appendChild(img); b.appendChild(zi);
      b.addEventListener('click', function () {
        lbImg.src = img.currentSrc || img.src; lbImg.alt = img.alt;
        var cap = img.closest('figure') && img.closest('figure').querySelector('figcaption');
        lbCap.textContent = (cap && cap.textContent.trim() !== 'Illustrative concept' ? cap.textContent + ' ' : '') + '(Illustrative concept)';
        lb.showModal();
      });
    });
    lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });
  }

  /* The loom: the shuttle carries each woven pass across */
  var loom = document.querySelector('.loom');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.webdriver === true;
  if (reduce) root.classList.add('still');
  if (loom && !reduce) {
    var passes = loom.querySelectorAll('.pass.woven');
    passes.forEach(function (p, i) {
      var s = loom.querySelector('.shuttle[data-for="' + i + '"]');
      if (!s) return;
      var top = p.offsetTop + p.offsetHeight / 2 - 7;
      s.style.top = top + 'px';
      s.style.setProperty('--run', (loom.offsetWidth + 60) + 'px');
      s.style.animationDelay = (i === 0 ? 0.25 : 0.9) + 's';
    });
    loom.classList.add('weave');
  } else if (loom) {
    loom.classList.add('weave');
  }

  /* Seven threads weave in when they reach the viewport */
  var threads = document.querySelector('.threads');
  if (threads) {
    if ('IntersectionObserver' in window && !reduce) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { threads.classList.add('in'); io.disconnect(); }
        });
      }, { threshold: 0.35 });
      io.observe(threads);
      setTimeout(function () { threads.classList.add('in'); }, 4000);
    } else {
      threads.classList.add('in');
    }
  }

  /* Woven reveals: only for content that starts below the fold, so nothing visible on load is ever hidden */
  if (root.classList.contains('motion') && 'IntersectionObserver' in window) {
    var groups = [
      ['.sec-head, .ledger, .prio > a, .explore, .vm, .feature, .shots figure, .route, .contact .txt, .threads', 'rv'],
      ['main .band, .foot .band', 'rv-band'],
      ['.cloth-frame, .phases, .statement', 'rv-w'],
      ['.ruled', 'rv-list']
    ];
    var vh = window.innerHeight;
    var rio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    groups.forEach(function (g) {
      document.querySelectorAll(g[0]).forEach(function (el) {
        if (el.getBoundingClientRect().top < vh * 0.92) return;
        el.classList.add(g[1]); rio.observe(el);
      });
    });
    window.addEventListener('beforeprint', function () {
      document.querySelectorAll('.rv, .rv-band, .rv-w, .rv-list').forEach(function (el) { el.classList.add('in'); });
    });
  }

  /* Contact form: sends the enquiry to the 7MD server without leaving the page.
     Without JavaScript the form still posts normally and the server answers with a thank-you page. */
  var form = document.getElementById('contact-form');
  if (form && window.fetch) {
    var msg = form.querySelector('.msg');
    var sb = form.querySelector('button[type=submit]');
    var sbHtml = sb.innerHTML;
    form.noValidate = true;
    function say(text, kind) { msg.textContent = text; msg.className = 'msg' + (kind ? ' ' + kind : ''); }
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        say('Please fill in your name, email and a short message.', 'bad');
        return;
      }
      var d = new FormData(form), body = {};
      d.forEach(function (v, k) { body[k] = v; });
      body.page = location.pathname;
      sb.disabled = true; sb.textContent = 'Sending…'; say('');
      fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(body)
      }).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) { return { status: r.status, j: j }; });
      }).then(function (res) {
        if (res.j.ok) {
          form.reset();
          say('Thank you. Your enquiry has reached 7MD and we will reply by email.', 'ok');
        } else if (res.j.errors) {
          var first = Object.keys(res.j.errors)[0];
          var field = form.elements[first]; if (field) field.focus();
          say(res.j.errors[first], 'bad');
        } else {
          say(res.j.error || 'Your enquiry could not be sent. Please try again in a moment.', 'bad');
        }
      }).catch(function () {
        say('Your enquiry could not be sent. Please check your connection and try again.', 'bad');
      }).then(function () { sb.disabled = false; sb.innerHTML = sbHtml; });
    });
  }
})();
