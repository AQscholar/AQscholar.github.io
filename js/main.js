/* ==========================================================================
   main.js —— 应用入口：主题应用 / 渲染初始化 / 双语与双岗位热切换
   ========================================================================== */
(function () {
  var RT = window.RT = window.RT || {};

  function applyThemeFromData() {
    var d = RT.syncData ? RT.syncData() : window.RESUME_DATA;
    if (!d) return;
    var saved = '';
    try { saved = localStorage.getItem('rt-theme') || ''; } catch (e) {}
    if (!saved && d.theme && d.theme.defaultMode) {
      document.documentElement.setAttribute('data-theme', d.theme.defaultMode);
    }
    if (RT.syncAccent) RT.syncAccent();
  }

  function rebuildView(restoreY, toastMsg) {
    if (RT.UI && RT.UI.startClock) RT.UI.startClock();
    if (RT.HeroGrid && RT.HeroGrid.init) RT.HeroGrid.init();
    if (RT.Playground && RT.Playground.init) RT.Playground.init();
    if (RT.Effects && RT.Effects.init) RT.Effects.init();

    window.scrollTo(0, restoreY);
    if (window.ScrollTrigger && ScrollTrigger.refresh) {
      ScrollTrigger.refresh();
    }
    if (toastMsg && RT.UI && RT.UI.toast) {
      RT.UI.toast(toastMsg);
    }
  }

  RT.switchLang = function (next) {
    var y = window.scrollY;
    if (RT.Effects && RT.Effects.cleanup) RT.Effects.cleanup();
    if (RT.Playground && RT.Playground.destroy) RT.Playground.destroy();
    if (RT.HeroGrid && RT.HeroGrid.destroy) RT.HeroGrid.destroy();

    RT.lang = (next === 'zh' || next === 'en') ? next : (RT.lang === 'zh' ? 'en' : 'zh');
    try { localStorage.setItem('rt-lang', RT.lang); } catch (e) {}

    RT.renderAll();
    rebuildView(y, RT.L().toastLang);
  };

  RT.switchRole = function (next) {
    var profiles = window.RESUME_PROFILES || {};
    var target = (next && profiles[next]) ? next : (RT.role === 'sales' ? 'design' : 'sales');
    if (!profiles[target]) return;

    var y = window.scrollY;
    if (RT.Effects && RT.Effects.cleanup) RT.Effects.cleanup();
    if (RT.Playground && RT.Playground.destroy) RT.Playground.destroy();
    if (RT.HeroGrid && RT.HeroGrid.destroy) RT.HeroGrid.destroy();

    RT.role = target;
    RT.skillFilter = 'all';
    try { localStorage.setItem('rt-role', RT.role); } catch (e) {}
    try {
      if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
        var u = new URL(window.location.href);
        u.searchParams.set('role', RT.role);
        window.history.replaceState(null, '', u.toString());
      }
    } catch (e) {}

    RT.syncData();
    RT.renderAll();
    rebuildView(y, RT.rText(RT.L().toastRole));
  };

  function boot() {
    if (!window.RESUME_DATA && !window.RESUME_PROFILES) return;
    applyThemeFromData();

    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) {
      document.documentElement.classList.add('is-loading');
    }

    RT.renderAll();
    if (RT.UI) {
      RT.UI.init();
      RT.UI.startClock();
    }
    if (RT.Cursor) RT.Cursor.init();
    if (RT.HeroGrid) RT.HeroGrid.init();
    if (RT.Playground) RT.Playground.init();

    if (RT.Effects && RT.Effects.runLoader) {
      RT.Effects.runLoader(function () {
        RT.Effects.init();
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
