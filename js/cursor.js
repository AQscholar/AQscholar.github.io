/* ==========================================================================
   cursor.js —— 瑞士风格自定义光标（红色原点 + 惯性圆环 + 坐标读数 + 磁吸）
   ========================================================================== */
(function () {
  var RT = window.RT = window.RT || {};
  var inited = false;

  RT.Cursor = {
    init: function () {
      if (inited) return;
      var canHover = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!canHover || reduced) return;

      var wrap = document.getElementById('cursor');
      if (!wrap) return;
      var dot = wrap.querySelector('.cursor-dot');
      var ring = wrap.querySelector('.cursor-ring');
      var label = wrap.querySelector('.cursor-label');
      var xy = wrap.querySelector('.cursor-xy');
      if (!dot || !ring || !xy) return;

      inited = true;
      document.documentElement.classList.add('has-cursor');

      var mx = -100;
      var my = -100;
      var rx = -100;
      var ry = -100;
      var magEl = null;

      function pad4(n) {
        var v = Math.max(0, Math.round(n));
        return String(v).padStart(4, '0');
      }

      function tick() {
        rx += (mx - rx) * 0.18;
        ry += (my - ry) * 0.18;
        ring.style.transform = 'translate3d(' + rx + 'px,' + ry + 'px,0)';
        xy.style.transform = 'translate3d(' + rx + 'px,' + ry + 'px,0)';
        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);

      document.addEventListener('pointermove', function (e) {
        mx = e.clientX;
        my = e.clientY;
        wrap.classList.add('is-vis');
        dot.style.transform = 'translate3d(' + mx + 'px,' + my + 'px,0)';
        xy.textContent = 'X:' + pad4(mx) + ' Y:' + pad4(my);

        /* 磁吸元素偏移 */
        var target = e.target && e.target.closest ? e.target.closest('[data-magnetic]') : null;
        if (magEl && magEl !== target) {
          magEl.style.transform = '';
          magEl = null;
        }
        if (target) {
          magEl = target;
          var r = target.getBoundingClientRect();
          var dx = (mx - (r.left + r.width / 2)) * 0.22;
          var dy = (my - (r.top + r.height / 2)) * 0.22;
          target.style.transform = 'translate3d(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px,0)';
        }
      }, { passive: true });

      document.addEventListener('pointerover', function (e) {
        var el = e.target && e.target.closest ? e.target.closest('[data-cursor]') : null;
        if (el && label) {
          label.textContent = el.getAttribute('data-cursor') || '';
          wrap.classList.add('is-label');
          wrap.classList.remove('is-hover');
          return;
        }
        var interactive = e.target && e.target.closest
          ? e.target.closest('a, button, .work-card, .work-row, .hl-row, .ball')
          : null;
        if (interactive) {
          wrap.classList.add('is-hover');
        }
      });

      document.addEventListener('pointerout', function (e) {
        var rel = e.relatedTarget;
        var nextLabel = rel && rel.closest ? rel.closest('[data-cursor]') : null;
        if (!nextLabel) {
          wrap.classList.remove('is-label');
        }
        var nextInt = rel && rel.closest
          ? rel.closest('a, button, .work-card, .work-row, .hl-row, .ball')
          : null;
        if (!nextInt) {
          wrap.classList.remove('is-hover');
        }
        if (!rel) {
          wrap.classList.remove('is-vis');
          if (magEl) {
            magEl.style.transform = '';
            magEl = null;
          }
        }
      });

      document.addEventListener('pointerdown', function () { wrap.classList.add('is-down'); });
      document.addEventListener('pointerup', function () { wrap.classList.remove('is-down'); });
    }
  };
})();
