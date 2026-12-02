/* ==========================================================================
   hero-grid.js —— Hero 区瑞士模块化点阵与鼠标力场交互
   ========================================================================== */
(function () {
  var RT = window.RT = window.RT || {};
  var state = null;

  function readColors() {
    var cs = getComputedStyle(document.documentElement);
    return {
      ink: cs.getPropertyValue('--ink').trim() || '#0A0A0A',
      line: cs.getPropertyValue('--line').trim() || 'rgba(10,10,10,.14)',
      accent: cs.getPropertyValue('--accent').trim() || '#FF3B1F'
    };
  }

  function buildPoints(w, h) {
    var step = w < 640 ? 44 : 54;
    var cols = Math.max(2, Math.floor(w / step));
    var rows = Math.max(2, Math.floor(h / step));
    var ox = (w - (cols - 1) * step) / 2;
    var oy = (h - (rows - 1) * step) / 2;
    var pts = [];
    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        pts.push({ bx: ox + c * step, by: oy + r * step, x: ox + c * step, y: oy + r * step, s: 1 });
      }
    }
    return pts;
  }

  function drawFrame(s) {
    var ctx = s.ctx;
    var w = s.w;
    var h = s.h;
    ctx.clearRect(0, 0, w, h);

    var mx = s.mx;
    var my = s.my;
    var hasMouse = s.activeMouse;
    var radius = 170;
    var near = [];

    for (var i = 0; i < s.pts.length; i++) {
      var p = s.pts[i];
      var tx = p.bx;
      var ty = p.by;
      var ts = 1;
      var inf = 0;

      if (hasMouse) {
        var dx = p.bx - mx;
        var dy = p.by - my;
        var dist = Math.hypot(dx, dy);
        if (dist < radius) {
          inf = 1 - dist / radius;
          var push = inf * 10;
          if (dist > 1) {
            tx += (dx / dist) * push;
            ty += (dy / dist) * push;
          }
          ts = 1 + inf * 2.6;
        }
      }

      /* 叠加点击涟漪偏移 */
      for (var k = 0; k < s.ripples.length; k++) {
        var rp = s.ripples[k];
        var rx = p.bx - rp.x;
        var ry = p.by - rp.y;
        var rd = Math.hypot(rx, ry);
        var band = Math.abs(rd - rp.r);
        if (band < 48 && rd > 1) {
          var wave = (1 - band / 48) * rp.alpha * 14;
          tx += (rx / rd) * wave;
          ty += (ry / rd) * wave;
          ts = Math.max(ts, 1 + (1 - band / 48) * rp.alpha * 2.4);
          inf = Math.max(inf, (1 - band / 48) * rp.alpha);
        }
      }

      p.x += (tx - p.x) * 0.16;
      p.y += (ty - p.y) * 0.16;
      p.s += (ts - p.s) * 0.18;

      if (inf > 0.28) {
        near.push({ x: p.x, y: p.y, inf: inf });
      }

      var size = 2 * p.s;
      ctx.fillStyle = inf > 0.22 ? s.colors.accent : s.colors.line;
      ctx.globalAlpha = inf > 0.22 ? Math.min(1, 0.35 + inf * 0.65) : 0.75;
      ctx.fillRect(p.x - size / 2, p.y - size / 2, size, size);
    }

    /* 靠近鼠标的节点间绘瑞士红几何连线 */
    if (near.length > 1) {
      ctx.strokeStyle = s.colors.accent;
      ctx.lineWidth = 1;
      for (var a = 0; a < near.length && a < 16; a++) {
        for (var b = a + 1; b < near.length && b < 16; b++) {
          var d2 = Math.hypot(near[a].x - near[b].x, near[a].y - near[b].y);
          if (d2 < 82) {
            ctx.globalAlpha = Math.min(near[a].inf, near[b].inf) * 0.55;
            ctx.beginPath();
            ctx.moveTo(near[a].x, near[a].y);
            ctx.lineTo(near[b].x, near[b].y);
            ctx.stroke();
          }
        }
      }
    }
    ctx.globalAlpha = 1;

    /* 更新并清理涟漪 */
    for (var j = s.ripples.length - 1; j >= 0; j--) {
      s.ripples[j].r += 8;
      s.ripples[j].alpha *= 0.94;
      if (s.ripples[j].alpha < 0.03) s.ripples.splice(j, 1);
    }
  }

  RT.HeroGrid = {
    init: function () {
      this.destroy();
      var hero = document.getElementById('hero');
      var canvas = document.getElementById('heroCanvas');
      if (!hero || !canvas) return;

      var ctx = canvas.getContext('2d');
      if (!ctx) return;

      var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var s = {
        hero: hero,
        canvas: canvas,
        ctx: ctx,
        w: 0,
        h: 0,
        pts: [],
        ripples: [],
        mx: -9999,
        my: -9999,
        activeMouse: false,
        visible: true,
        reduced: reduced,
        raf: 0,
        colors: readColors(),
        onMove: null,
        onLeave: null,
        onClick: null,
        ro: null,
        io: null
      };
      state = s;

      function resize() {
        var rect = hero.getBoundingClientRect();
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        s.w = Math.max(1, rect.width);
        s.h = Math.max(1, rect.height);
        canvas.width = Math.round(s.w * dpr);
        canvas.height = Math.round(s.h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        s.pts = buildPoints(s.w, s.h);
        if (s.reduced) drawFrame(s);
      }

      function loop() {
        if (!state || !s.visible || s.reduced) {
          s.raf = 0;
          return;
        }
        drawFrame(s);
        s.raf = requestAnimationFrame(loop);
      }

      s.onMove = function (e) {
        var r = hero.getBoundingClientRect();
        s.mx = e.clientX - r.left;
        s.my = e.clientY - r.top;
        s.activeMouse = true;
      };
      s.onLeave = function () {
        s.activeMouse = false;
      };
      s.onClick = function (e) {
        if (s.reduced || e.target.closest('a, button')) return;
        var r = hero.getBoundingClientRect();
        s.ripples.push({ x: e.clientX - r.left, y: e.clientY - r.top, r: 8, alpha: 1 });
      };

      hero.addEventListener('pointermove', s.onMove, { passive: true });
      hero.addEventListener('pointerleave', s.onLeave, { passive: true });
      hero.addEventListener('click', s.onClick);

      if (window.ResizeObserver) {
        s.ro = new ResizeObserver(resize);
        s.ro.observe(hero);
      }
      if (window.IntersectionObserver) {
        s.io = new IntersectionObserver(function (entries) {
          s.visible = entries[0] ? entries[0].isIntersecting : true;
          if (s.visible && !s.raf && !s.reduced) s.raf = requestAnimationFrame(loop);
        }, { threshold: 0.02 });
        s.io.observe(hero);
      }

      resize();
      if (!s.reduced) {
        s.raf = requestAnimationFrame(loop);
      }
    },

    refreshColors: function () {
      if (!state) return;
      state.colors = readColors();
      if (state.reduced) drawFrame(state);
    },

    destroy: function () {
      if (!state) return;
      if (state.raf) cancelAnimationFrame(state.raf);
      if (state.hero) {
        state.hero.removeEventListener('pointermove', state.onMove);
        state.hero.removeEventListener('pointerleave', state.onLeave);
        state.hero.removeEventListener('click', state.onClick);
      }
      if (state.ro) state.ro.disconnect();
      if (state.io) state.io.disconnect();
      state = null;
    }
  };
})();
