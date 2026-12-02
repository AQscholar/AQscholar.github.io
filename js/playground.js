/* ==========================================================================
   playground.js —— 技能气泡 2D 物理碰撞操场（重力 / 反弹 / 拖拽投掷 / 筛选）
   ========================================================================== */
(function () {
  var RT = window.RT = window.RT || {};
  var state = null;

  function collectItems() {
    var cats = (window.RESUME_DATA && RESUME_DATA.skills && RESUME_DATA.skills.categories) || [];
    var out = [];
    cats.forEach(function (cat) {
      cat.items.forEach(function (it) {
        out.push({
          cat: cat.id,
          name: RT.t(it.name),
          level: Number(it.level) || 70
        });
      });
    });
    return out;
  }

  function mapRadius(level, boxW) {
    var scale = boxW < 420 ? 0.78 : 1;
    var norm = Math.max(0, Math.min(1, (level - 55) / 40));
    return Math.round((33 + norm * 21) * scale);
  }

  function applyFilterClasses(s, catId) {
    s.balls.forEach(function (b) {
      b.el.classList.remove('is-match', 'is-dim');
      if (catId && catId !== 'all') {
        if (b.cat === catId) {
          b.el.classList.add('is-match');
          b.vy -= 4.5 + Math.random() * 2.5;
          b.vx += (Math.random() - 0.5) * 3;
        } else {
          b.el.classList.add('is-dim');
        }
      }
    });
  }

  function layoutDrop(s) {
    var cols = Math.max(3, Math.floor(s.w / 100));
    s.balls.forEach(function (b, idx) {
      var col = idx % cols;
      var row = Math.floor(idx / cols);
      var cellW = s.w / cols;
      b.x = Math.max(b.r + 4, Math.min(s.w - b.r - 4, cellW * (col + 0.5) + (Math.random() - 0.5) * 14));
      b.y = b.r + 14 + row * (b.r * 1.45);
      b.vx = (Math.random() - 0.5) * 2.2;
      b.vy = Math.random() * 1.5;
    });
  }

  function stepPhysics(s) {
    var balls = s.balls;
    var w = s.w;
    var h = s.h;
    var gravity = 0.36;
    var wallBounce = 0.62;
    var friction = 0.992;

    for (var i = 0; i < balls.length; i++) {
      var b = balls[i];
      if (b === s.dragBall) continue;
      b.vy += gravity;
      b.vx *= friction;
      b.vy *= friction;
      b.x += b.vx;
      b.y += b.vy;

      /* 边界碰撞 */
      if (b.x - b.r < 0) {
        b.x = b.r;
        b.vx = Math.abs(b.vx) * wallBounce;
      } else if (b.x + b.r > w) {
        b.x = w - b.r;
        b.vx = -Math.abs(b.vx) * wallBounce;
      }
      if (b.y - b.r < 0) {
        b.y = b.r;
        b.vy = Math.abs(b.vy) * wallBounce;
      } else if (b.y + b.r > h) {
        b.y = h - b.r;
        b.vy = -Math.abs(b.vy) * wallBounce;
        if (Math.abs(b.vy) < 0.65) b.vy = 0;
        b.vx *= 0.96;
      }
    }

    /* 两两圆形碰撞（两次迭代增强堆叠稳定性） */
    for (var iter = 0; iter < 2; iter++) {
      for (var a = 0; a < balls.length; a++) {
        for (var c = a + 1; c < balls.length; c++) {
          var b1 = balls[a];
          var b2 = balls[c];
          var dx = b2.x - b1.x;
          var dy = b2.y - b1.y;
          var dist = Math.hypot(dx, dy);
          var minDist = b1.r + b2.r + 2;
          if (dist < minDist) {
            var nx = dist > 0.001 ? dx / dist : 1;
            var ny = dist > 0.001 ? dy / dist : 0;
            var overlap = (minDist - dist) * 0.5;
            if (b1 !== s.dragBall) { b1.x -= nx * overlap; b1.y -= ny * overlap; }
            if (b2 !== s.dragBall) { b2.x += nx * overlap; b2.y += ny * overlap; }

            var rvx = b2.vx - b1.vx;
            var rvy = b2.vy - b1.vy;
            var velAlong = rvx * nx + rvy * ny;
            if (velAlong < 0) {
              var imp = -(1 + 0.55) * velAlong * 0.5;
              if (b1 !== s.dragBall) { b1.vx -= imp * nx; b1.vy -= imp * ny; }
              if (b2 !== s.dragBall) { b2.vx += imp * nx; b2.vy += imp * ny; }
            }
          }
        }
      }
    }

    for (var j = 0; j < balls.length; j++) {
      var bl = balls[j];
      bl.x = Math.max(bl.r, Math.min(w - bl.r, bl.x));
      bl.y = Math.max(bl.r, Math.min(h - bl.r, bl.y));
      bl.el.style.transform = 'translate3d(' + (bl.x - bl.r).toFixed(1) + 'px,' + (bl.y - bl.r).toFixed(1) + 'px,0)';
    }
  }

  RT.Playground = {
    init: function () {
      this.destroy();
      var box = document.getElementById('playground');
      if (!box) return;

      var items = collectItems();
      var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var rect = box.getBoundingClientRect();

      var s = {
        box: box,
        w: Math.max(260, rect.width || 520),
        h: Math.max(280, rect.height || 440),
        balls: [],
        dragBall: null,
        dragOffX: 0,
        dragOffY: 0,
        lastX: 0,
        lastY: 0,
        visible: true,
        reduced: reduced,
        raf: 0,
        ro: null,
        io: null,
        onPointerMove: null,
        onPointerUp: null
      };
      state = s;

      box.innerHTML = '';
      if (reduced) box.classList.add('is-static');

      items.forEach(function (it) {
        var r = mapRadius(it.level, s.w);
        var el = document.createElement('div');
        el.className = 'ball';
        el.style.width = (r * 2) + 'px';
        el.style.height = (r * 2) + 'px';
        el.innerHTML = '<span class="ball-name">' + RT.esc(it.name) + '</span><span class="ball-lvl">' + it.level + '</span>';

        var ball = { el: el, cat: it.cat, level: it.level, r: r, x: 0, y: 0, vx: 0, vy: 0 };

        el.addEventListener('pointerdown', function (e) {
          if (s.reduced) return;
          e.preventDefault();
          var br = box.getBoundingClientRect();
          var px = e.clientX - br.left;
          var py = e.clientY - br.top;
          s.dragBall = ball;
          s.dragOffX = ball.x - px;
          s.dragOffY = ball.y - py;
          s.lastX = px;
          s.lastY = py;
          ball.vx = 0;
          ball.vy = 0;
          el.classList.add('is-dragging');
          if (el.setPointerCapture) {
            try { el.setPointerCapture(e.pointerId); } catch (err) {}
          }
        });

        box.appendChild(el);
        s.balls.push(ball);
      });

      s.onPointerMove = function (e) {
        if (!s.dragBall) return;
        var br = box.getBoundingClientRect();
        var px = e.clientX - br.left;
        var py = e.clientY - br.top;
        var b = s.dragBall;
        var vx = (px - s.lastX) * 0.75;
        var vy = (py - s.lastY) * 0.75;
        b.vx = Math.max(-18, Math.min(18, vx));
        b.vy = Math.max(-18, Math.min(18, vy));
        b.x = Math.max(b.r, Math.min(s.w - b.r, px + s.dragOffX));
        b.y = Math.max(b.r, Math.min(s.h - b.r, py + s.dragOffY));
        s.lastX = px;
        s.lastY = py;
      };

      s.onPointerUp = function () {
        if (!s.dragBall) return;
        s.dragBall.el.classList.remove('is-dragging');
        s.dragBall = null;
      };

      window.addEventListener('pointermove', s.onPointerMove, { passive: true });
      window.addEventListener('pointerup', s.onPointerUp, { passive: true });
      window.addEventListener('pointercancel', s.onPointerUp, { passive: true });

      applyFilterClasses(s, RT.skillFilter || 'all');

      if (reduced) return;

      layoutDrop(s);

      function loop() {
        if (!state || !s.visible) {
          s.raf = 0;
          return;
        }
        stepPhysics(s);
        s.raf = requestAnimationFrame(loop);
      }

      if (window.ResizeObserver) {
        s.ro = new ResizeObserver(function () {
          var r = box.getBoundingClientRect();
          if (r.width < 10 || r.height < 10) return;
          s.w = r.width;
          s.h = r.height;
          s.balls.forEach(function (b) {
            b.r = mapRadius(b.level, s.w);
            b.el.style.width = (b.r * 2) + 'px';
            b.el.style.height = (b.r * 2) + 'px';
          });
        });
        s.ro.observe(box);
      }

      if (window.IntersectionObserver) {
        s.io = new IntersectionObserver(function (entries) {
          s.visible = entries[0] ? entries[0].isIntersecting : true;
          if (s.visible && !s.raf) s.raf = requestAnimationFrame(loop);
        }, { threshold: 0.02 });
        s.io.observe(box);
      }

      s.raf = requestAnimationFrame(loop);
    },

    filter: function (catId) {
      if (!state) return;
      applyFilterClasses(state, catId);
    },

    shake: function () {
      if (!state || state.reduced) return;
      state.balls.forEach(function (b) {
        b.vx += (Math.random() - 0.5) * 16;
        b.vy -= 7 + Math.random() * 9;
      });
    },

    reset: function () {
      if (!state || state.reduced) return;
      layoutDrop(state);
    },

    destroy: function () {
      if (!state) return;
      if (state.raf) cancelAnimationFrame(state.raf);
      window.removeEventListener('pointermove', state.onPointerMove);
      window.removeEventListener('pointerup', state.onPointerUp);
      window.removeEventListener('pointercancel', state.onPointerUp);
      if (state.ro) state.ro.disconnect();
      if (state.io) state.io.disconnect();
      state = null;
    }
  };
})();
