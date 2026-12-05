// Sokovialabs — small progressive enhancements
(function () {
  document.documentElement.classList.remove('no-js');

  // Sticky header border on scroll
  var header = document.querySelector('.site-header');
  var onScroll = function () {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  var btn = document.querySelector('.menu-btn');
  if (btn) {
    btn.addEventListener('click', function () {
      var open = document.body.classList.toggle('menu-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.querySelectorAll('.nav-links a').forEach(function (a) {
      a.addEventListener('click', function () {
        document.body.classList.remove('menu-open');
        btn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Reveal on scroll
  var items = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Contact form: open the visitor's email app with the message filled in
  var form = document.querySelector('[data-contact-form]');
  if (form) {
    var t = new URLSearchParams(location.search).get('topic');
    if (t && form.topic) form.topic.value = t;
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var d = new FormData(form);
      var to = form.getAttribute('data-to');
      var subject = '[' + (d.get('topic') || 'General') + '] ' + (d.get('name') || '');
      var body = (d.get('message') || '') + '\n\n— ' + (d.get('name') || '') +
        (d.get('company') ? ', ' + d.get('company') : '') + '\n' + (d.get('email') || '');
      window.location.href = 'mailto:' + to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      var note = form.querySelector('.form-note');
      if (note) note.textContent = 'Opening your email app… If nothing happens, write to us at ' + to + '.';
    });
  }

  // Bond field: drifting nodes that form bonds when close, and with the pointer
  document.querySelectorAll('[data-bondfield]').forEach(function (box) {
    var cv = box.querySelector('canvas'); if (!cv || !cv.getContext) return;
    var ctx = cv.getContext('2d'), dpr = Math.min(window.devicePixelRatio || 1, 2);
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var W = 0, H = 0, nodes = [], mouse = { x: -9999, y: -9999, on: false }, raf = 0, visible = true;
    function size() {
      var r = box.getBoundingClientRect(); W = r.width; H = r.height;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(90, Math.max(34, W * H / 9000)));
      nodes = [];
      for (var i = 0; i < n; i++) nodes.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.8 + 1.2, hue: Math.random() < .18 });
    }
    function step() {
      ctx.clearRect(0, 0, W, H);
      var link = Math.min(150, Math.max(90, W / 9));
      for (var i = 0; i < nodes.length; i++) {
        var a = nodes[i];
        if (!reduce) { a.x += a.vx; a.y += a.vy; }
        if (a.x < -20) a.x = W + 20; if (a.x > W + 20) a.x = -20; if (a.y < -20) a.y = H + 20; if (a.y > H + 20) a.y = -20;
        if (mouse.on) { var dx = mouse.x - a.x, dy = mouse.y - a.y, d = Math.sqrt(dx * dx + dy * dy); if (d < 180 && d > 1) { a.x += dx / d * .6; a.y += dy / d * .6; } }
        for (var j = i + 1; j < nodes.length; j++) {
          var b = nodes[j], ex = a.x - b.x, ey = a.y - b.y, e = ex * ex + ey * ey;
          if (e < link * link) { var t = 1 - Math.sqrt(e) / link; ctx.strokeStyle = 'rgba(170,210,255,' + (t * .45).toFixed(3) + ')'; ctx.lineWidth = t * 1.4; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        if (mouse.on) { var mx = a.x - mouse.x, my = a.y - mouse.y, m = Math.sqrt(mx * mx + my * my); if (m < 200) { ctx.strokeStyle = 'rgba(207,229,255,' + ((1 - m / 200) * .8).toFixed(3) + ')'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); } }
      }
      for (var k = 0; k < nodes.length; k++) {
        var p = nodes[k]; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.hue ? 'rgba(156,200,245,1)' : 'rgba(240,246,255,.85)'; ctx.fill();
        if (p.hue) { ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2); ctx.fillStyle = 'rgba(156,200,245,.12)'; ctx.fill(); }
      }
      if (mouse.on) { ctx.beginPath(); ctx.arc(mouse.x, mouse.y, 5, 0, Math.PI * 2); ctx.fillStyle = '#cfe5ff'; ctx.fill(); }
      if (!reduce && visible) raf = requestAnimationFrame(step);
    }
    function pos(ev) { var r = box.getBoundingClientRect(), t = ev.touches ? ev.touches[0] : ev; mouse.x = t.clientX - r.left; mouse.y = t.clientY - r.top; mouse.on = true; }
    box.addEventListener('mousemove', pos); box.addEventListener('touchmove', pos, { passive: true });
    box.addEventListener('mouseleave', function () { mouse.on = false; }); box.addEventListener('touchend', function () { mouse.on = false; });
    window.addEventListener('resize', function () { size(); if (reduce) step(); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; cancelAnimationFrame(raf); if (visible) step(); }).observe(box);
    size(); step();
  });

  // Footer year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
