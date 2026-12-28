<<<<<<< HEAD
/**
 * Mariano Tanoni · Portfolio
 * Navegación suave, menú móvil, fondo de circuitos animado,
 * foto rotativa y animación de entrada de las tarjetas.
 */
=======
/*-------------* Mariano Tanoni · Portfolio *------------*/
>>>>>>> 6b3a3d3bc2508dc5112ff2296f51009ffa29b617
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var topbar = document.querySelector('.topbar');

  /* ------------------------------------------------------------------
   * Desplazamiento suave
   * ------------------------------------------------------------------ */
  var scrollFrame = null;

  function scrollToY(target) {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    target = Math.max(0, Math.min(target, max));

    if (reduceMotion) {
      window.scrollTo(0, target);
      return;
    }

    var start = window.scrollY;
    var distance = target - start;
    var duration = Math.min(1800, Math.max(900, Math.abs(distance) * 0.6));
    var startTime = null;

    cancelAnimationFrame(scrollFrame);

    function step(time) {
      if (startTime === null) startTime = time;
      var k = Math.min(1, (time - startTime) / duration);
      var eased = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      window.scrollTo(0, start + distance * eased);
      if (k < 1) scrollFrame = requestAnimationFrame(step);
    }

    scrollFrame = requestAnimationFrame(step);
  }

  // Si la persona usa la rueda, el dedo o el teclado, se corta la animación.
  ['wheel', 'touchstart', 'keydown'].forEach(function (eventName) {
    window.addEventListener(eventName, function () {
      cancelAnimationFrame(scrollFrame);
    }, { passive: true });
  });

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      var target = document.getElementById(link.getAttribute('href').slice(1));
      if (!target) return;
      event.preventDefault();
      var y = target.id === 'inicio'
        ? 0
        : target.getBoundingClientRect().top + window.scrollY - topbar.offsetHeight + 1;
      scrollToY(y);
    });
  });

  /* ------------------------------------------------------------------
   * Menú activo y botón "volver arriba"
   * ------------------------------------------------------------------ */
  var toTop = document.getElementById('to-top');
  var menuLinks = Array.prototype.slice.call(document.querySelectorAll('#menu a'));
  var sections = menuLinks.map(function (link) {
    return document.getElementById(link.getAttribute('href').slice(1));
  });

  toTop.addEventListener('click', function () {
    scrollToY(0);
  });

  function updateOnScroll() {
    var y = window.scrollY + topbar.offsetHeight + 80;
    var current = -1;

    sections.forEach(function (section, i) {
      if (section && section.offsetTop <= y) current = i;
    });

    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      current = menuLinks.length - 1;
    }

    menuLinks.forEach(function (link, i) {
      link.classList.toggle('active', i === current);
    });

    toTop.classList.toggle('show', window.scrollY > 500);
  }

  window.addEventListener('scroll', updateOnScroll, { passive: true });
  updateOnScroll();

  /* ------------------------------------------------------------------
   * Fondo de circuitos: pistas con pulsos de luz que las recorren
   * ------------------------------------------------------------------ */
  var DIRECTIONS = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
  var CELL = 26;

  // Generador pseudoaleatorio con semilla: el dibujo es siempre el mismo.
  function seededRandom(seed) {
    return function () {
      seed |= 0;
      seed = (seed + 0x6D2B79F5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  var boards = Array.prototype.slice.call(document.querySelectorAll('canvas.circuit')).map(function (canvas, i) {
    return {
      canvas: canvas,
      ctx: canvas.getContext('2d'),
      base: document.createElement('canvas'),
      seed: 11 + i * 7,
      traces: [],
      width: 0,
      height: 0
    };
  });

  function buildBoard(board) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = board.canvas.clientWidth;
    var h = board.canvas.clientHeight;
    if (!w || !h) return;

    board.width = w;
    board.height = h;
    board.canvas.width = board.base.width = Math.round(w * dpr);
    board.canvas.height = board.base.height = Math.round(h * dpr);
    board.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var g = board.base.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, w, h);

    var rootStyle = getComputedStyle(document.documentElement);
    var light = board.canvas.dataset.tone === 'light';
    var color = rootStyle.getPropertyValue(light ? '--accent' : '--hero-accent').trim() || '#5cc8f0';
    var padFill = getComputedStyle(board.canvas.parentElement).backgroundColor;

    if (!padFill || padFill === 'transparent' || padFill === 'rgba(0, 0, 0, 0)') {
      padFill = rootStyle.getPropertyValue('--bg').trim();
    }

    board.color = color;
    board.light = light;
    board.traces = [];

    var random = seededRandom(board.seed);
    var cols = Math.ceil(w / CELL);
    var rows = Math.ceil(h / CELL);
    var count = Math.round((w * h) / (light ? 30000 : 16000));

    g.strokeStyle = color;
    g.fillStyle = color;
    g.lineWidth = 1.3;
    g.lineJoin = 'round';

    for (var i = 0; i < count; i++) {
      var x = Math.floor(random() * cols);
      var y = Math.floor(random() * rows);
      var dir = Math.floor(random() * 4) * 2;
      var points = [[x * CELL, y * CELL]];
      var segments = 2 + Math.floor(random() * 4);
      var k;

      for (k = 0; k < segments; k++) {
        var len = 2 + Math.floor(random() * 7);
        x += DIRECTIONS[dir][0] * len;
        y += DIRECTIONS[dir][1] * len;
        points.push([x * CELL, y * CELL]);
        dir = (dir + (random() < 0.5 ? 1 : 7)) % 8;
      }

      var total = 0;
      var lengths = [];
      for (k = 1; k < points.length; k++) {
        var segLength = Math.hypot(points[k][0] - points[k - 1][0], points[k][1] - points[k - 1][1]);
        lengths.push(segLength);
        total += segLength;
      }

      board.traces.push({
        points: points,
        lengths: lengths,
        total: total,
        t: random(),
        speed: 40 + random() * 50,
        active: random() < 0.55
      });

      // Pista
      g.globalAlpha = light ? 0.11 : 0.26;
      g.beginPath();
      g.moveTo(points[0][0], points[0][1]);
      for (k = 1; k < points.length; k++) g.lineTo(points[k][0], points[k][1]);
      g.stroke();

      // Pads: el inicial hueco y el final relleno
      [points[0], points[points.length - 1]].forEach(function (pt, j) {
        g.globalAlpha = light ? 0.28 : 0.5;
        g.beginPath();
        g.arc(pt[0], pt[1], 4, 0, Math.PI * 2);
        if (j) {
          g.fill();
        } else {
          g.globalAlpha = 1;
          g.fillStyle = padFill;
          g.fill();
          g.fillStyle = color;
          g.globalAlpha = light ? 0.28 : 0.5;
          g.stroke();
        }
      });
    }

    g.globalAlpha = 1;
    paintBoard(board, 0);
  }

  function paintBoard(board, dt) {
    if (!board.width) return;
    var c = board.ctx;

    c.clearRect(0, 0, board.width, board.height);
    c.drawImage(board.base, 0, 0, board.width, board.height);
    if (reduceMotion) return;

    c.fillStyle = board.color;
    c.shadowColor = board.color;
    c.shadowBlur = board.light ? 6 : 10;

    board.traces.forEach(function (trace) {
      if (!trace.active) return;

      trace.t += (dt * trace.speed) / trace.total;
      if (trace.t > 1.4) trace.t = -0.4 * Math.random();
      if (trace.t < 0 || trace.t > 1) return;

      var dist = trace.t * trace.total;
      var k = 0;
      while (k < trace.lengths.length - 1 && dist > trace.lengths[k]) {
        dist -= trace.lengths[k];
        k++;
      }

      var f = Math.min(1, dist / trace.lengths[k]);
      var a = trace.points[k];
      var b = trace.points[k + 1];

      c.globalAlpha = board.light ? 0.6 : 0.9;
      c.beginPath();
      c.arc(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, 2.4, 0, Math.PI * 2);
      c.fill();
    });

    c.globalAlpha = 1;
    c.shadowBlur = 0;
  }

  function buildAllBoards() {
    boards.forEach(buildBoard);
  }

  buildAllBoards();

  var resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(buildAllBoards, 150);
  });

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', buildAllBoards);

  if (!reduceMotion) {
    var lastTime = 0;
    (function loop(time) {
      var dt = Math.min(0.05, (time - lastTime) / 1000 || 0);
      lastTime = time;
      boards.forEach(function (board) {
        var rect = board.canvas.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < window.innerHeight) paintBoard(board, dt);
      });
      requestAnimationFrame(loop);
    })(0);
  }

  /* ------------------------------------------------------------------
   * Menú hamburguesa en pantallas chicas
   * ------------------------------------------------------------------ */
  var menu = document.getElementById('menu');
  var menuBtn = document.getElementById('menu-btn');

  function setMenu(open) {
    menu.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  }

  menuBtn.addEventListener('click', function () {
    setMenu(!menu.classList.contains('open'));
  });

  menuLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      setMenu(false);
    });
  });

  document.addEventListener('click', function (event) {
    if (!topbar.contains(event.target)) setMenu(false);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') setMenu(false);
  });

  /* ------------------------------------------------------------------
   * Foto de portada: rota sola cada 4 s y cambia con un click
   * ------------------------------------------------------------------ */
  var photoBtn = document.getElementById('photo');
  var dotsBox = document.getElementById('dots');
  var photos = Array.prototype.slice.call(photoBtn.querySelectorAll('img'));
  var currentPhoto = 0;
  var photoTimer = null;

  var dots = photos.map(function () {
    var dot = document.createElement('i');
    dotsBox.appendChild(dot);
    return dot;
  });

  function showPhoto(n) {
    currentPhoto = (n + photos.length) % photos.length;
    photos.forEach(function (img, i) {
      img.classList.toggle('on', i === currentPhoto);
    });
    dots.forEach(function (dot, i) {
      dot.classList.toggle('on', i === currentPhoto);
    });
  }

  function startPhotos() {
    if (reduceMotion) return;
    clearInterval(photoTimer);
    photoTimer = setInterval(function () {
      showPhoto(currentPhoto + 1);
    }, 4000);
  }

  photoBtn.addEventListener('click', function () {
    showPhoto(currentPhoto + 1);
    startPhotos();
  });
  photoBtn.addEventListener('mouseenter', function () {
    clearInterval(photoTimer);
  });
  photoBtn.addEventListener('mouseleave', startPhotos);

  showPhoto(0);
  startPhotos();

  /* ------------------------------------------------------------------
   * Las tarjetas aparecen con una animación al entrar en pantalla
   * ------------------------------------------------------------------ */
  if (!reduceMotion && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    document.querySelectorAll('.card, .edu, .skill, .project, .contact__item, .span-bar, .path').forEach(function (el) {
      if (el.getBoundingClientRect().top > window.innerHeight) observer.observe(el);
    });
  }
})();
