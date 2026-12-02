/* ==========================================================================
   ui.js —— UI 交互事件委托：主题扩散 / 岗位切换 / 网格 / 复制 / 弹窗 / 预览
   ========================================================================== */
(function () {
  var RT = window.RT = window.RT || {};
  var inited = false;
  var clockTimer = 0;
  var toastTimer = 0;
  var activePreviewIdx = -1;
  var allowProgrammaticCopy = false;

  function showToast(msg) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('is-on');
    }, 2400);
  }

  function toggleTheme(triggerEl, evt) {
    var root = document.documentElement;
    var cur = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    var next = cur === 'dark' ? 'light' : 'dark';
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function apply() {
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('rt-theme', next); } catch (e) {}
      if (RT.syncAccent) RT.syncAccent();
      if (RT.HeroGrid && RT.HeroGrid.refreshColors) RT.HeroGrid.refreshColors();
    }

    var L = RT.L();
    var msg = next === 'dark' ? L.toastThemeDark : L.toastThemeLight;

    if (!document.startViewTransition || reduced) {
      apply();
      showToast(msg);
      return;
    }

    var x = window.innerWidth / 2;
    var y = 30;
    if (evt && typeof evt.clientX === 'number' && evt.clientX > 0) {
      x = evt.clientX;
      y = evt.clientY;
    } else if (triggerEl) {
      var rect = triggerEl.getBoundingClientRect();
      x = rect.left + rect.width / 2;
      y = rect.top + rect.height / 2;
    }
    var endR = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    var vt = document.startViewTransition(apply);
    vt.ready.then(function () {
      document.documentElement.animate(
        { clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + endR + 'px at ' + x + 'px ' + y + 'px)'] },
        { duration: 620, easing: 'cubic-bezier(.7, 0, .2, 1)', pseudoElement: '::view-transition-new(root)' }
      );
    }).catch(function () {});
    showToast(msg);
  }

  function toggleGrid() {
    var root = document.documentElement;
    var on = root.classList.toggle('grid-on');
    var btn = document.getElementById('btnGrid');
    if (btn) btn.classList.toggle('is-on', on);
  }

  function copyEmail() {
    var email = (window.RESUME_DATA && RESUME_DATA.profile && RESUME_DATA.profile.email) || '';
    if (!email) return;
    var L = RT.L();

    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = email;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      ta.style.userSelect = 'text';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      allowProgrammaticCopy = true;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      allowProgrammaticCopy = false;
      document.body.removeChild(ta);
      showToast(ok ? L.toastCopied + ' (' + email + ')' : L.toastCopyFail);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(function () {
        showToast(L.toastCopied + ' (' + email + ')');
      }).catch(fallback);
    } else {
      fallback();
    }
  }

  function setSkillFilter(catId) {
    RT.skillFilter = catId || 'all';
    document.querySelectorAll('[data-skill-filter]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-skill-filter') === RT.skillFilter);
    });
    document.querySelectorAll('#skillTable .skill-group').forEach(function (grp) {
      var gCat = grp.getAttribute('data-skill-cat');
      grp.classList.toggle('is-dim', RT.skillFilter !== 'all' && gCat !== RT.skillFilter);
      grp.classList.toggle('is-focus', RT.skillFilter !== 'all' && gCat === RT.skillFilter);
    });
    if (RT.Playground && RT.Playground.filter) {
      RT.Playground.filter(RT.skillFilter);
    }
  }

  function setWorksView(view) {
    RT.worksView = view === 'index' ? 'index' : 'grid';
    var grid = document.getElementById('worksGrid');
    var list = document.getElementById('worksList');
    if (grid) grid.classList.toggle('is-hidden', RT.worksView !== 'grid');
    if (list) list.classList.toggle('is-hidden', RT.worksView !== 'index');
    document.querySelectorAll('[data-works-view]').forEach(function (btn) {
      btn.classList.toggle('is-on', btn.getAttribute('data-works-view') === RT.worksView);
    });
    hidePreview();
    if (window.ScrollTrigger && ScrollTrigger.refresh) {
      ScrollTrigger.refresh();
    }
  }

  function openModal(idx) {
    var works = (window.RESUME_DATA && RESUME_DATA.works) || [];
    var work = works[idx];
    var modal = document.getElementById('modal');
    if (!work || !modal) return;

    var L = RT.L();
    var tagsHtml = (work.tags || []).map(function (tg) {
      return '<li>' + RT.esc(tg) + '</li>';
    }).join('');
    var demoBtn = work.url
      ? '<a class="btn btn-solid modal-demo-btn" href="' + RT.esc(work.url) + '" target="_blank" rel="noopener">' + RT.esc(RT.t(work.urlLabel) || L.demoBtn) + '</a>'
      : '';
    var placeholderTip = (work.cover || work.url)
      ? ''
      : '<p class="mono" style="color:var(--accent)">' + RT.esc(L.modalTip) + '</p>';

    modal.innerHTML =
      '<div class="modal-bg" data-modal-close></div>' +
      '<div class="modal-panel" role="dialog" aria-modal="true" aria-label="' + RT.esc(RT.t(work.title)) + '">' +
        '<button type="button" class="modal-close" data-modal-close aria-label="Close">×</button>' +
        '<div class="modal-cover">' + RT.renderCover(work, idx) + '</div>' +
        '<div class="modal-body">' +
          '<div class="modal-meta mono"><span>' + String(idx + 1).padStart(2, '0') + ' · ' + RT.esc(RT.t(work.category)) + '</span><span>' + RT.esc(work.year) + '</span></div>' +
          '<h3>' + RT.esc(RT.t(work.title)) + '</h3>' +
          '<p>' + RT.esc(RT.t(work.desc)) + '</p>' +
          demoBtn +
          placeholderTip +
          '<ul class="tags">' + tagsHtml + '</ul>' +
        '</div>' +
      '</div>';

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    if (RT.Effects && RT.Effects.stopLenis) RT.Effects.stopLenis();
  }

  function closeModal() {
    var modal = document.getElementById('modal');
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    if (RT.Effects && RT.Effects.startLenis) RT.Effects.startLenis();
  }

  function showPreview(idx, x, y) {
    var preview = document.getElementById('preview');
    var works = (window.RESUME_DATA && RESUME_DATA.works) || [];
    var work = works[idx];
    if (!preview || !work || window.innerWidth <= 900) return;

    if (activePreviewIdx !== idx) {
      activePreviewIdx = idx;
      preview.innerHTML = RT.renderCover(work, idx);
    }
    var pw = 340;
    var ph = 425;
    var px = Math.min(window.innerWidth - pw - 24, Math.max(24, x + 28));
    var py = Math.min(window.innerHeight - ph - 24, Math.max(24, y - ph * 0.45));
    preview.style.transform = 'translate3d(' + px + 'px,' + py + 'px,0)';
    preview.classList.add('is-on');
  }

  function hidePreview() {
    var preview = document.getElementById('preview');
    if (preview) preview.classList.remove('is-on');
    activePreviewIdx = -1;
  }

  RT.UI = {
    init: function () {
      if (inited) return;
      inited = true;

      document.addEventListener('click', function (e) {
        var t = e.target;
        if (!t || !t.closest) return;

        if (t.closest('#btnRole')) {
          if (RT.switchRole) RT.switchRole();
          return;
        }
        if (t.closest('#btnTheme')) {
          toggleTheme(t.closest('#btnTheme'), e);
          return;
        }
        if (t.closest('#btnLang')) {
          if (RT.switchLang) RT.switchLang();
          return;
        }
        if (t.closest('#btnGrid')) {
          toggleGrid();
          return;
        }
        if (t.closest('#btnPrint') || t.closest('[data-print]')) {
          window.print();
          return;
        }
        if (t.closest('[data-copy-email]')) {
          copyEmail();
          return;
        }

        var sf = t.closest('[data-skill-filter]');
        if (sf) {
          setSkillFilter(sf.getAttribute('data-skill-filter'));
          return;
        }

        var pgAct = t.closest('[data-pg-action]');
        if (pgAct && RT.Playground) {
          var act = pgAct.getAttribute('data-pg-action');
          if (act === 'shake') RT.Playground.shake();
          if (act === 'reset') RT.Playground.reset();
          return;
        }

        var wv = t.closest('[data-works-view]');
        if (wv) {
          setWorksView(wv.getAttribute('data-works-view'));
          return;
        }

        /* 优先响应卡片内部的外链演示按钮，避免误开弹窗 */
        if (t.closest('.work-live-link')) {
          return;
        }

        var workItem = t.closest('[data-work-idx]');
        if (workItem) {
          openModal(Number(workItem.getAttribute('data-work-idx')));
          return;
        }

        if (t.closest('[data-modal-close]')) {
          closeModal();
          return;
        }

        var hl = t.closest('.hl-row');
        if (hl) {
          var was = hl.classList.contains('is-active');
          document.querySelectorAll('.hl-row').forEach(function (r) { r.classList.remove('is-active'); });
          if (!was) hl.classList.add('is-active');
          return;
        }

        if (t.closest('#btnTop')) {
          if (RT.Effects && RT.Effects.scrollTo) {
            RT.Effects.scrollTo(0);
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
          return;
        }

        var anchor = t.closest('a[href^="#"]');
        if (anchor) {
          var href = anchor.getAttribute('href');
          if (href && href.length > 1) {
            var target = document.querySelector(href);
            if (target) {
              e.preventDefault();
              if (RT.Effects && RT.Effects.scrollTo) {
                RT.Effects.scrollTo(target);
              } else {
                target.scrollIntoView({ behavior: 'smooth' });
              }
            }
          }
        }
      });

      /* 作品索引行悬停预览跟随 */
      document.addEventListener('pointermove', function (e) {
        var row = e.target && e.target.closest ? e.target.closest('.work-row[data-work-idx]') : null;
        if (row && RT.worksView === 'index') {
          showPreview(Number(row.getAttribute('data-work-idx')), e.clientX, e.clientY);
        } else if (activePreviewIdx !== -1) {
          hidePreview();
        }
      }, { passive: true });

      /* 快捷键：G 切换网格线，Escape 关闭弹窗 */
      document.addEventListener('keydown', function (e) {
        var tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : '';
        if (tag === 'input' || tag === 'textarea' || e.metaKey || e.ctrlKey || e.altKey) return;
        if (e.key === 'g' || e.key === 'G') {
          toggleGrid();
        } else if (e.key === 'Escape') {
          closeModal();
        }
      });

      /* 温和防盗用：阻止右键菜单保存、拖拽图片与整页选区复制（保留内置复制邮箱按钮可用） */
      document.addEventListener('contextmenu', function (e) {
        e.preventDefault();
      });

      document.addEventListener('dragstart', function (e) {
        if (e.target && (e.target.tagName === 'IMG' || (e.target.closest && e.target.closest('img')))) {
          e.preventDefault();
        }
      });

      document.addEventListener('copy', function (e) {
        if (allowProgrammaticCopy) return;
        e.preventDefault();
        showToast(RT.L().toastProtectCopy);
      });
    },

    startClock: function () {
      clearInterval(clockTimer);
      function update() {
        var el = document.getElementById('liveClock');
        if (!el) return;
        var now = new Date();
        el.textContent =
          String(now.getHours()).padStart(2, '0') + ':' +
          String(now.getMinutes()).padStart(2, '0') + ':' +
          String(now.getSeconds()).padStart(2, '0');
      }
      update();
      clockTimer = setInterval(update, 1000);
    },

    toast: showToast
  };
})();
