/* ==========================================================================
   effects.js —— Loader 幕布 / Lenis 平滑滚动 / GSAP ScrollTrigger 编排
   ========================================================================== */
(function () {
  var RT = window.RT = window.RT || {};
  var lenis = null;
  var gsapTickerFn = null;
  var mm = null;
  var secObserver = null;
  var scrollListener = null;

  function isReduced() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function updateProgressAndActive(id) {
    if (id) {
      document.querySelectorAll('[data-nav]').forEach(function (a) {
        a.classList.toggle('is-active', a.getAttribute('data-nav') === id);
      });
      document.querySelectorAll('[data-dot]').forEach(function (a) {
        a.classList.toggle('is-active', a.getAttribute('data-dot') === id);
      });
    }
  }

  function updateScrollBar() {
    var bar = document.getElementById('progress');
    if (!bar) return;
    var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    var ratio = Math.min(1, Math.max(0, window.scrollY / max));
    bar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
  }

  RT.Effects = {
    runLoader: function (onReveal) {
      var loader = document.getElementById('loader');
      var nameEl = document.getElementById('loaderName');
      var numEl = document.getElementById('loaderNum');
      var barEl = document.getElementById('loaderBar');
      var doneCalled = false;

      function finishImmediate() {
        if (doneCalled) return;
        doneCalled = true;
        document.documentElement.classList.remove('is-loading');
        if (loader) {
          loader.classList.add('is-done');
          loader.style.display = 'none';
        }
        if (onReveal) onReveal();
      }

      if (!loader || isReduced()) {
        finishImmediate();
        return;
      }

      var rawName = RT.t(window.RESUME_DATA && RESUME_DATA.profile && RESUME_DATA.profile.name) || 'PORTFOLIO';
      if (nameEl) {
        nameEl.innerHTML = Array.from(String(rawName)).map(function (ch, idx) {
          return '<span style="--i:' + idx + '">' + RT.esc(ch) + '</span>';
        }).join('');
      }

      var start = performance.now();
      var duration = 880;
      var safety = setTimeout(finishImmediate, 2500);

      function step(now) {
        var p = Math.min(1, (now - start) / duration);
        var eased = 1 - Math.pow(1 - p, 3);
        var pct = Math.round(eased * 100);
        if (numEl) numEl.textContent = String(pct);
        if (barEl) barEl.style.transform = 'scaleX(' + eased.toFixed(3) + ')';

        if (p < 1) {
          requestAnimationFrame(step);
        } else {
          clearTimeout(safety);
          if (doneCalled) return;
          doneCalled = true;
          loader.classList.add('is-done');
          document.documentElement.classList.remove('is-loading');
          setTimeout(function () {
            if (onReveal) onReveal();
          }, 220);
          setTimeout(function () {
            loader.style.display = 'none';
          }, 1150);
        }
      }

      requestAnimationFrame(step);
    },

    init: function () {
      this.cleanup();
      var reduced = isReduced();

      /* 滚动进度条与章节导航监听（不依赖外部 CDN） */
      scrollListener = updateScrollBar;
      window.addEventListener('scroll', scrollListener, { passive: true });
      updateScrollBar();

      if (window.IntersectionObserver) {
        secObserver = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              updateProgressAndActive(entry.target.id);
            }
          });
        }, { rootMargin: '-38% 0px -48% 0px', threshold: 0 });
        document.querySelectorAll('main section[id]').forEach(function (sec) {
          secObserver.observe(sec);
        });
      }

      /* Lenis 惯性平滑滚动 */
      if (window.Lenis && !reduced) {
        lenis = new window.Lenis({
          duration: 1.05,
          easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
          smoothWheel: true
        });
      }

      /* GSAP + ScrollTrigger（不可用时静默降级，所有内容保持可见） */
      if (window.gsap && window.ScrollTrigger && !reduced) {
        var gsap = window.gsap;
        var ScrollTrigger = window.ScrollTrigger;
        gsap.registerPlugin(ScrollTrigger);

        if (lenis) {
          lenis.on('scroll', ScrollTrigger.update);
          gsapTickerFn = function (time) { lenis.raf(time * 1000); };
          gsap.ticker.add(gsapTickerFn);
          gsap.ticker.lagSmoothing(0);
        }

        /* Hero 标题逐字升起 */
        var heroChars = document.querySelectorAll('.hero-title .ch');
        if (heroChars.length) {
          gsap.from(heroChars, {
            yPercent: 110,
            duration: 0.9,
            stagger: 0.035,
            ease: 'power4.out',
            clearProps: 'transform'
          });
        }

        /* 数字统计递增动画 */
        document.querySelectorAll('.stat-num[data-count]').forEach(function (el) {
          var target = Number(el.getAttribute('data-count')) || 0;
          var obj = { val: 0 };
          ScrollTrigger.create({
            trigger: el,
            start: 'top 88%',
            once: true,
            onEnter: function () {
              gsap.to(obj, {
                val: target,
                duration: 1.1,
                ease: 'power2.out',
                onUpdate: function () { el.textContent = String(Math.round(obj.val)); }
              });
            }
          });
        });

        /* 区块轻量入场 */
        document.querySelectorAll('.hl-row, .work-card, .trait-card').forEach(function (el) {
          gsap.from(el, {
            y: 26,
            opacity: 0,
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true }
          });
        });

        /* 桌面端：Experience 横向滚动 pin */
        mm = gsap.matchMedia();
        mm.add('(min-width: 901px)', function () {
          var sec = document.getElementById('experience');
          var viewport = document.getElementById('expViewport');
          var track = document.getElementById('expTrack');
          var prog = document.getElementById('expProgress');
          var counter = document.getElementById('expCounter');
          if (!sec || !viewport || !track) return;

          var cards = track.querySelectorAll('.exp-card');
          var total = cards.length || 1;
          var getDist = function () {
            return Math.max(0, track.scrollWidth - viewport.clientWidth);
          };

          if (getDist() <= 10) return;

          gsap.to(track, {
            x: function () { return -getDist(); },
            ease: 'none',
            scrollTrigger: {
              trigger: sec,
              pin: true,
              scrub: 0.8,
              start: 'top top+=72',
              end: function () { return '+=' + (getDist() + 260); },
              invalidateOnRefresh: true,
              onUpdate: function (self) {
                var p = self.progress;
                if (prog) prog.style.transform = 'scaleX(' + Math.max(1 / total, p).toFixed(3) + ')';
                if (counter) {
                  var cur = Math.min(total, Math.max(1, Math.round(p * (total - 1)) + 1));
                  counter.textContent = String(cur).padStart(2, '0') + ' / ' + String(total).padStart(2, '0');
                }
              }
            }
          });
        });
      } else if (lenis) {
        /* 无 GSAP 时仍保留 Lenis rAF */
        (function raf(time) {
          if (!lenis) return;
          lenis.raf(time);
          requestAnimationFrame(raf);
        })(performance.now());
      }
    },

    scrollTo: function (target) {
      if (lenis) {
        lenis.scrollTo(target, { offset: -64 });
      } else if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: 'smooth' });
      } else if (target && target.scrollIntoView) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    },

    stopLenis: function () {
      if (lenis && lenis.stop) lenis.stop();
    },

    startLenis: function () {
      if (lenis && lenis.start) lenis.start();
    },

    cleanup: function () {
      if (scrollListener) {
        window.removeEventListener('scroll', scrollListener);
        scrollListener = null;
      }
      if (secObserver) {
        secObserver.disconnect();
        secObserver = null;
      }
      if (mm) {
        mm.revert();
        mm = null;
      }
      if (window.ScrollTrigger && ScrollTrigger.getAll) {
        ScrollTrigger.getAll().forEach(function (st) { st.kill(true); });
      }
      if (window.gsap && gsapTickerFn) {
        window.gsap.ticker.remove(gsapTickerFn);
        gsapTickerFn = null;
      }
      if (lenis) {
        lenis.destroy();
        lenis = null;
      }
    }
  };
})();
