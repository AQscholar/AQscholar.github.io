/* ==========================================================================
   render.js —— 双语字典、双岗位数据路由、DOM 渲染与占位封面（window.RT）
   ========================================================================== */
(function () {
  var RT = window.RT = window.RT || {};

  function resolveRole() {
    var profiles = window.RESUME_PROFILES || {};
    var urlRole = '';
    try {
      urlRole = new URLSearchParams(window.location.search).get('role') || '';
    } catch (e) {}
    if (urlRole && profiles[urlRole]) return urlRole;

    var savedRole = '';
    try { savedRole = localStorage.getItem('rt-role') || ''; } catch (e) {}
    if (savedRole && profiles[savedRole]) return savedRole;

    var def = window.RESUME_DEFAULT_ROLE || 'sales';
    return profiles[def] ? def : Object.keys(profiles)[0] || 'sales';
  }

  RT.role = resolveRole();

  RT.syncData = function () {
    var profiles = window.RESUME_PROFILES || {};
    var data = profiles[RT.role] || window.RESUME_DATA;
    if (data) window.RESUME_DATA = data;
    document.documentElement.setAttribute('data-role', RT.role);
    return data;
  };

  RT.syncAccent = function () {
    var d = window.RESUME_DATA;
    if (!d || !d.theme) return;
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    var color = (isDark && d.theme.accentDark) ? d.theme.accentDark : d.theme.accent;
    if (color) {
      document.documentElement.style.setProperty('--accent', color);
    }
  };

  RT.syncData();

  /* 读取本地语言偏好，默认回退到当前档案配置 */
  var savedLang = '';
  try { savedLang = localStorage.getItem('rt-lang') || ''; } catch (e) {}
  var defaultLang = (window.RESUME_DATA && RESUME_DATA.meta && RESUME_DATA.meta.defaultLang) || 'zh';
  RT.lang = (savedLang === 'zh' || savedLang === 'en') ? savedLang : defaultLang;

  RT.worksView = RT.worksView || 'grid';
  RT.skillFilter = RT.skillFilter || 'all';

  /* 双语静态界面文案字典 */
  RT.ui = {
    zh: {
      nav: [
        { id: 'about', idx: '01', label: '关于' },
        { id: 'skills', idx: '02', label: '能力' },
        { id: 'experience', idx: '03', label: '经历' },
        { id: 'works', idx: '04', label: '项目' },
        { id: 'traits', idx: '05', label: '特质' },
        { id: 'contact', idx: '06', label: '联系' }
      ],
      roleLabel: { sales: '商务版 ⇄', design: '设计版 ⇄' },
      roleTip: { sales: '当前：企业销售/商务拓展版（点击切至视觉设计版）', design: '当前：视觉设计版（点击切至企业销售/商务拓展版）' },
      toastRole: { sales: '已切换为：企业销售 / 商务拓展版', design: '已切换为：三维视觉设计版' },
      btnGrid: 'GRID',
      btnLang: 'EN',
      btnPdf: 'PDF',
      themeLabel: '切换亮暗主题',
      heroKicker: 'PORTFOLIO & RESUME / 12-COL SWISS GRID',
      heroStatusLabel: 'STATUS',
      heroLocLabel: 'LOCATION',
      heroClockLabel: 'LOCAL TIME',
      heroCtaWorks: { sales: '查看项目与案例', design: '浏览作品占位' },
      heroCtaContact: '复制邮箱联系',
      heroScroll: 'SCROLL',
      avatarTag: 'ID · PHOTO',
      sections: {
        about: { num: '01', title: '关于与核心优势', sub: 'ABOUT & CORE STRENGTHS' },
        skills: { num: '02', title: '能力矩阵与交互', sub: 'SKILLS & PLAYGROUND' },
        experience: { num: '03', title: '实践、实习与教育', sub: 'EXPERIENCE & EDUCATION' },
        works: {
          num: '04',
          title: { sales: '项目与商务案例', design: '作品集（占位）' },
          sub: { sales: 'PROJECTS & CASES', design: 'SELECTED WORKS' }
        },
        traits: { num: '05', title: '个人特质', sub: 'CHARACTER & TRAITS' },
        contact: { num: '06', title: '取得联系', sub: 'CONTACT' }
      },
      skillsAll: '全部能力',
      pgHint: '拖拽或甩动气泡，点击分类高亮对应能力',
      pgShake: '打乱',
      pgReset: '重置',
      worksNote: {
        sales: '第 1 项「手机端题库练习工具」可点击打开在线演示；其余案例支持替换现场图',
        design: '当前为占位卡片，填入 data/resume.js 中的 cover 字段即可显示真实作品图'
      },
      viewGrid: '卡片网格',
      viewIndex: '索引列表',
      phBadge: 'PLACEHOLDER',
      liveBadge: 'LIVE DEMO',
      phHint: '替换路径: data/resume.js → cover',
      demoBtn: '打开项目演示 ↗',
      cursorOpen: 'VIEW',
      modalTip: '提示：在 data/resume.js 对应项目的 cover 字段填入图片路径（如 assets/work1.jpg）即可替换此占位图。',
      copyLabel: '点击复制邮箱',
      sendMail: '发送邮件',
      exportPdf: '导出 A4 PDF',
      locKey: '所在城市',
      eduKey: '当前身份',
      linksKey: '项目演示',
      toastCopied: '邮箱已复制到剪贴板',
      toastCopyFail: '复制失败，请手动选中复制',
      toastLang: '已切换为中文',
      toastThemeLight: '已切换为亮色主题',
      toastThemeDark: '已切换为暗色主题',
      footerKeys: '按 [G] 开关 12 栏网格辅助线 · [ESC] 关闭弹窗',
      footerRights: '版权所有 · 未经授权禁止转载盗用',
      toastProtectCopy: '简历内容受版权保护，如需联系请点击「复制邮箱」按钮',
      backTop: '回到顶部 ↑',
      print: {
        highlights: 'CORE STRENGTHS / 核心优势',
        experience: 'EDUCATION & EXPERIENCE / 教育与实践经历',
        skills: 'SKILLS / 技能矩阵',
        traits: 'TRAITS / 个人特质',
        salesEdu: '教育背景 / EDUCATION',
        salesBd: '商务实践 / BD PRACTICE',
        salesIntern: '实习经历 / INTERNSHIP',
        salesAi: 'AI 应用项目 / AI APPLICATION'
      }
    },
    en: {
      nav: [
        { id: 'about', idx: '01', label: 'About' },
        { id: 'skills', idx: '02', label: 'Skills' },
        { id: 'experience', idx: '03', label: 'Experience' },
        { id: 'works', idx: '04', label: 'Projects' },
        { id: 'traits', idx: '05', label: 'Traits' },
        { id: 'contact', idx: '06', label: 'Contact' }
      ],
      roleLabel: { sales: 'BD ⇄', design: 'Design ⇄' },
      roleTip: { sales: 'Active: Enterprise Sales / BD (click to switch to Design)', design: 'Active: Visual Design (click to switch to Enterprise Sales / BD)' },
      toastRole: { sales: 'Switched to Enterprise Sales / BD Resume', design: 'Switched to Visual Design Resume' },
      btnGrid: 'GRID',
      btnLang: '中',
      btnPdf: 'PDF',
      themeLabel: 'Toggle light/dark theme',
      heroKicker: 'PORTFOLIO & RESUME / 12-COL SWISS GRID',
      heroStatusLabel: 'STATUS',
      heroLocLabel: 'LOCATION',
      heroClockLabel: 'LOCAL TIME',
      heroCtaWorks: { sales: 'View Projects & Cases', design: 'Explore Works' },
      heroCtaContact: 'Copy Email',
      heroScroll: 'SCROLL',
      avatarTag: 'ID · PHOTO',
      sections: {
        about: { num: '01', title: 'About & Strengths', sub: 'ABOUT & CORE STRENGTHS' },
        skills: { num: '02', title: 'Skills & Playground', sub: 'SKILLS & PLAYGROUND' },
        experience: { num: '03', title: 'Experience & Education', sub: 'EXPERIENCE & EDUCATION' },
        works: {
          num: '04',
          title: { sales: 'Projects & BD Cases', design: 'Works (Placeholder)' },
          sub: { sales: 'PROJECTS & CASES', design: 'SELECTED WORKS' }
        },
        traits: { num: '05', title: 'Personal Traits', sub: 'CHARACTER & TRAITS' },
        contact: { num: '06', title: 'Get in Touch', sub: 'CONTACT' }
      },
      skillsAll: 'All Skills',
      pgHint: 'Drag or toss spheres · filter categories above',
      pgShake: 'Shake',
      pgReset: 'Reset',
      worksNote: {
        sales: 'Item 01 includes a live interactive web app demo; other cases accept real venue photos',
        design: 'Placeholder cards — set works[].cover in data/resume.js to display your real visuals'
      },
      viewGrid: 'Grid',
      viewIndex: 'Index',
      phBadge: 'PLACEHOLDER',
      liveBadge: 'LIVE DEMO',
      phHint: 'Set cover in data/resume.js',
      demoBtn: 'Open Live Demo ↗',
      cursorOpen: 'VIEW',
      modalTip: 'Tip: Set the cover field of this item in data/resume.js (e.g. assets/work1.jpg) to replace this placeholder.',
      copyLabel: 'Click to copy email',
      sendMail: 'Send Email',
      exportPdf: 'Export A4 PDF',
      locKey: 'Location',
      eduKey: 'Status',
      linksKey: 'Live Demo',
      toastCopied: 'Email copied to clipboard',
      toastCopyFail: 'Copy failed — please copy manually',
      toastLang: 'Switched to English',
      toastThemeLight: 'Switched to Light theme',
      toastThemeDark: 'Switched to Dark theme',
      footerKeys: 'Press [G] for 12-col grid · [ESC] to close modal',
      footerRights: 'All Rights Reserved',
      toastProtectCopy: 'Protected content — please use the Copy Email button',
      backTop: 'Back to top ↑',
      print: {
        highlights: 'CORE STRENGTHS',
        experience: 'EDUCATION & EXPERIENCE',
        skills: 'SKILLS MATRIX',
        traits: 'PERSONAL TRAITS',
        salesEdu: 'EDUCATION',
        salesBd: 'BD PRACTICE',
        salesIntern: 'INTERNSHIP',
        salesAi: 'AI APPLICATION'
      }
    }
  };

  /* 双语字段取值，兼容字符串与数组 */
  RT.t = function (val) {
    if (val == null) return '';
    if (typeof val === 'string' || typeof val === 'number' || Array.isArray(val)) return val;
    if (typeof val === 'object') {
      if (val[RT.lang] != null) return val[RT.lang];
      if (val.zh != null) return val.zh;
      if (val.en != null) return val.en;
    }
    return '';
  };

  /* 按当前岗位取出差异化界面文案 */
  RT.rText = function (entry) {
    if (entry && typeof entry === 'object' && (entry.sales != null || entry.design != null)) {
      return entry[RT.role] != null ? entry[RT.role] : (entry.sales || entry.design || '');
    }
    return entry || '';
  };

  RT.L = function () {
    return RT.ui[RT.lang] || RT.ui.zh;
  };

  RT.esc = function (str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  /* 拆分文字为遮罩入场结构 */
  RT.splitChars = function (text) {
    var s = String(text || '');
    var tokens = s.split(/(\s+)/);
    return tokens.map(function (tok) {
      if (/^\s+$/.test(tok)) return tok;
      var chars = Array.from(tok).map(function (ch) {
        return '<span class="ch-w"><span class="ch">' + RT.esc(ch) + '</span></span>';
      }).join('');
      return /^[A-Za-z0-9\-_.]+$/.test(tok) ? '<span class="wd">' + chars + '</span>' : chars;
    }).join('');
  };

  function placeholderSvg(idx, hue) {
    var stroke = 'hsla(' + hue + ', 70%, 42%, 0.45)';
    var fill = 'hsla(' + hue + ', 75%, 52%, 0.18)';
    var shapes = [
      '<circle cx="240" cy="175" r="95" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/><line x1="40" y1="175" x2="360" y2="175" stroke="' + stroke + '" stroke-width="1.5"/><line x1="240" y1="30" x2="240" y2="270" stroke="' + stroke + '" stroke-width="1.5"/>',
      '<rect x="70" y="45" width="160" height="160" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/><rect x="170" y="95" width="160" height="160" fill="none" stroke="' + stroke + '" stroke-width="2"/>',
      '<polygon points="200,35 335,255 65,255" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/><circle cx="200" cy="180" r="38" fill="none" stroke="' + stroke + '" stroke-width="2"/>',
      '<g stroke="' + stroke + '" stroke-width="1.5" fill="none"><rect x="60" y="40" width="280" height="220"/><line x1="60" y1="113" x2="340" y2="113"/><line x1="60" y1="186" x2="340" y2="186"/><line x1="153" y1="40" x2="153" y2="260"/><line x1="246" y1="40" x2="246" y2="260"/><circle cx="246" cy="113" r="46" fill="' + fill + '"/></g>'
    ];
    return '<svg class="ph-svg" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + shapes[idx % shapes.length] + '</svg>';
  }

  RT.renderCover = function (work, idx) {
    var title = RT.esc(RT.t(work.title));
    if (work.cover) {
      return '<img src="' + RT.esc(work.cover) + '" alt="' + title + '" loading="lazy" draggable="false">';
    }
    var hue = Number(work.hue) || 210;
    var num = String(idx + 1).padStart(2, '0');
    var cat = RT.esc(RT.t(work.category));
    var L = RT.L();
    var hasLive = Boolean(work.url);
    var badge = hasLive
      ? '<span class="ph-badge is-live">' + L.liveBadge + '</span>'
      : '<span class="ph-badge">' + L.phBadge + '</span>';
    var footHint = hasLive
      ? String(work.url).replace(/^https?:\/\//, '').replace(/\/$/, '')
      : L.phHint;
    return (
      '<div class="ph-cover" style="--h:' + hue + '">' +
        placeholderSvg(idx, hue) +
        '<div class="ph-top">' +
          badge +
          '<span class="mono">' + cat + '</span>' +
        '</div>' +
        '<div class="ph-num">' + num + '</div>' +
        '<div class="ph-bottom">' +
          '<span>' + RT.esc(footHint) + '</span>' +
          '<span>' + RT.esc(work.year || '') + '</span>' +
        '</div>' +
      '</div>'
    );
  };

  function renderSecHead(secKey) {
    var sec = RT.L().sections[secKey];
    var title = RT.rText(sec.title);
    var sub = RT.rText(sec.sub);
    return (
      '<header class="sec-head g12">' +
        '<span class="sec-num">' + sec.num + '</span>' +
        '<div class="sec-title-wrap"><h2>' + RT.esc(title) + '</h2></div>' +
        '<span class="sec-sub mono">' + RT.esc(sub) + '</span>' +
      '</header>'
    );
  }

  RT.renderNav = function () {
    var d = window.RESUME_DATA;
    var L = RT.L();
    var nav = document.getElementById('nav');
    if (!nav || !d) return;
    var themeIcon =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">' +
        '<circle cx="12" cy="12" r="5"/>' +
        '<path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>' +
      '</svg>';
    var linksHtml = L.nav.map(function (item) {
      return (
        '<a href="#' + item.id + '" data-nav="' + item.id + '">' +
          '<span><em>' + item.idx + '</em>' + RT.esc(item.label) + '</span>' +
          '<span><em>' + item.idx + '</em>' + RT.esc(item.label) + '</span>' +
        '</a>'
      );
    }).join('');
    var gridOn = document.documentElement.classList.contains('grid-on');
    var roleText = RT.rText(L.roleLabel);
    var roleTip = RT.rText(L.roleTip);
    nav.innerHTML =
      '<a href="#hero" class="logo" data-magnetic><i></i><span>' + RT.esc(RT.t(d.profile.name)) + '</span></a>' +
      '<div class="nav-links">' + linksHtml + '</div>' +
      '<div class="nav-actions">' +
        '<button type="button" class="pill pill-role" id="btnRole" data-magnetic title="' + RT.esc(roleTip) + '"><i class="role-dot"></i><span>' + RT.esc(roleText) + '</span></button>' +
        '<button type="button" class="pill' + (gridOn ? ' is-on' : '') + '" id="btnGrid" data-magnetic title="G">' + L.btnGrid + '</button>' +
        '<button type="button" class="pill" id="btnLang" data-magnetic>' + L.btnLang + '</button>' +
        '<button type="button" class="pill" id="btnTheme" data-magnetic aria-label="' + RT.esc(L.themeLabel) + '">' + themeIcon + '</button>' +
        '<button type="button" class="pill" id="btnPrint" data-magnetic>' + L.btnPdf + '</button>' +
      '</div>';
  };

  RT.renderDots = function () {
    var L = RT.L();
    var dots = document.getElementById('dots');
    if (!dots) return;
    var items = [{ id: 'hero', idx: '00' }].concat(L.nav);
    dots.innerHTML = items.map(function (it, i) {
      return '<a href="#' + it.id + '" data-dot="' + it.id + '"' + (i === 0 ? ' class="is-active"' : '') + '><span>' + it.idx + '</span><i></i></a>';
    }).join('');
  };

  function renderHero(d, L) {
    var p = d.profile;
    var ctaText = RT.rText(L.heroCtaWorks);
    return (
      '<section class="hero" id="hero">' +
        '<canvas class="hero-canvas" id="heroCanvas" aria-hidden="true"></canvas>' +
        '<div class="hero-top g12">' +
          '<div class="hero-meta-left">' +
            '<span class="hero-badge mono"><i></i>' + RT.esc(RT.t(p.status)) + '</span>' +
          '</div>' +
          '<div class="hero-meta-mid mono">' + L.heroLocLabel + ' · ' + RT.esc(RT.t(p.location)) + '</div>' +
          '<div class="hero-meta-right mono">' + L.heroClockLabel + ' · <span id="liveClock">--:--:--</span></div>' +
        '</div>' +
        '<div class="hero-title">' +
          '<div class="hero-kicker mono">' + L.heroKicker + ' · ' + RT.esc(RT.t(p.altName)) + '</div>' +
          '<h1>' + RT.splitChars(RT.t(p.name)) + '</h1>' +
        '</div>' +
        '<div class="hero-foot g12">' +
          '<div class="hero-avatar">' +
            '<div class="avatar-frame">' +
              '<img src="' + RT.esc(p.avatar) + '" alt="' + RT.esc(RT.t(p.name)) + '" draggable="false">' +
              '<span class="avatar-tag">' + L.avatarTag + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="hero-copy">' +
            '<p class="hero-role">' + RT.esc(RT.t(p.role)) + '</p>' +
            '<p class="hero-tagline">' + RT.esc(RT.t(p.tagline)) + '</p>' +
            '<div class="hero-cta">' +
              '<a href="#works" class="btn btn-solid" data-magnetic>' + RT.esc(ctaText) + ' →</a>' +
              '<button type="button" class="btn" data-copy-email data-magnetic>' + RT.esc(L.heroCtaContact) + '</button>' +
            '</div>' +
          '</div>' +
          '<div class="hero-scroll mono">' +
            '<span>' + L.heroScroll + '</span>' +
            '<span class="scroll-line"><i></i></span>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderAbout(d) {
    var statsHtml = d.about.stats.map(function (st) {
      return (
        '<div class="stat-item">' +
          '<div class="stat-val"><span class="stat-num" data-count="' + Number(st.value) + '">' + Number(st.value) + '</span><span class="red">' + RT.esc(st.suffix || '') + '</span></div>' +
          '<p class="stat-label">' + RT.esc(RT.t(st.label)) + '</p>' +
        '</div>'
      );
    }).join('');
    var hlHtml = d.about.highlights.map(function (hl, idx) {
      return (
        '<article class="hl-row g12">' +
          '<span class="hl-idx">' + String(idx + 1).padStart(2, '0') + '</span>' +
          '<h3 class="hl-title">' + RT.esc(RT.t(hl.title)) + '</h3>' +
          '<p class="hl-desc">' + RT.esc(RT.t(hl.desc)) + '</p>' +
        '</article>'
      );
    }).join('');
    return (
      '<section class="sec" id="about">' +
        renderSecHead('about') +
        '<div class="g12"><p class="about-statement">' + RT.esc(RT.t(d.about.statement)) + '</p></div>' +
        '<div class="stats g12">' + statsHtml + '</div>' +
        '<div class="highlights">' + hlHtml + '</div>' +
      '</section>'
    );
  }

  function renderSkills(d, L) {
    var cur = RT.skillFilter || 'all';
    var filtersHtml = '<button type="button" class="pill' + (cur === 'all' ? ' is-active' : '') + '" data-skill-filter="all">' + RT.esc(L.skillsAll) + '</button>' +
      d.skills.categories.map(function (cat) {
        return '<button type="button" class="pill' + (cur === cat.id ? ' is-active' : '') + '" data-skill-filter="' + RT.esc(cat.id) + '">' + RT.esc(RT.t(cat.name)) + '</button>';
      }).join('');

    var groupsHtml = d.skills.categories.map(function (cat) {
      var dimClass = (cur !== 'all' && cur !== cat.id) ? ' is-dim' : (cur === cat.id ? ' is-focus' : '');
      var rowsHtml = cat.items.map(function (item) {
        var filled = Math.round((Number(item.level) || 0) / 10);
        var bars = '';
        for (var i = 1; i <= 10; i++) {
          bars += '<i' + (i <= filled ? ' class="is-on"' : '') + '></i>';
        }
        return (
          '<div class="skill-row">' +
            '<div class="skill-row-name">' + RT.esc(RT.t(item.name)) + '<small>' + RT.esc(RT.t(item.label)) + '</small></div>' +
            '<div class="skill-meter" aria-hidden="true">' + bars + '</div>' +
            '<span class="skill-pct">' + Number(item.level) + '%</span>' +
          '</div>'
        );
      }).join('');
      return (
        '<div class="skill-group' + dimClass + '" data-skill-cat="' + RT.esc(cat.id) + '">' +
          '<div class="skill-group-head">' +
            '<h3>' + RT.esc(RT.t(cat.name)) + '</h3>' +
            '<span>' + RT.esc(RT.t(cat.desc)) + '</span>' +
          '</div>' +
          rowsHtml +
        '</div>'
      );
    }).join('');

    return (
      '<section class="sec" id="skills">' +
        renderSecHead('skills') +
        '<div class="skill-filters">' + filtersHtml + '</div>' +
        '<div class="skills-grid g12">' +
          '<div class="playground-wrap">' +
            '<div class="pg-toolbar">' +
              '<span class="pg-hint mono">' + RT.esc(L.pgHint) + '</span>' +
              '<div class="pg-actions">' +
                '<button type="button" class="pill" data-pg-action="shake">' + RT.esc(L.pgShake) + '</button>' +
                '<button type="button" class="pill" data-pg-action="reset">' + RT.esc(L.pgReset) + '</button>' +
              '</div>' +
            '</div>' +
            '<div class="playground" id="playground"></div>' +
          '</div>' +
          '<div class="skill-table" id="skillTable">' + groupsHtml + '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderExperience(d) {
    var total = d.experience.length;
    var cardsHtml = d.experience.map(function (exp, idx) {
      var pts = exp.points.map(function (pt) {
        return '<li><span class="exp-pt-title">' + RT.esc(RT.t(pt.title)) + '</span><span class="exp-pt-text">' + RT.esc(RT.t(pt.text)) + '</span></li>';
      }).join('');
      return (
        '<article class="exp-card" data-type="' + RT.esc(exp.type) + '">' +
          '<div class="exp-card-top">' +
            '<span class="exp-tag">' + RT.esc(RT.t(exp.tag)) + '</span>' +
            '<span class="exp-period">' + RT.esc(RT.t(exp.period)) + '</span>' +
          '</div>' +
          '<div class="exp-idx">' + String(idx + 1).padStart(2, '0') + '</div>' +
          '<h3 class="exp-org">' + RT.esc(RT.t(exp.org)) + '</h3>' +
          '<p class="exp-role">' + RT.esc(RT.t(exp.role)) + '</p>' +
          '<ul class="exp-points">' + pts + '</ul>' +
        '</article>'
      );
    }).join('');
    return (
      '<section class="sec sec-exp" id="experience">' +
        renderSecHead('experience') +
        '<div class="exp-head-bar">' +
          '<div class="exp-progress"><i id="expProgress"></i></div>' +
          '<span class="exp-counter" id="expCounter">01 / ' + String(total).padStart(2, '0') + '</span>' +
        '</div>' +
        '<div class="exp-viewport" id="expViewport">' +
          '<div class="exp-track" id="expTrack">' + cardsHtml + '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderWorks(d, L) {
    var view = RT.worksView || 'grid';
    var noteText = RT.rText(L.worksNote);
    var cardsHtml = d.works.map(function (w, idx) {
      var tagsHtml = (w.tags || []).map(function (tg) { return '<li>' + RT.esc(tg) + '</li>'; }).join('');
      var demoLink = w.url
        ? '<a class="work-live-link" href="' + RT.esc(w.url) + '" target="_blank" rel="noopener">' + RT.esc(RT.t(w.urlLabel) || L.demoBtn) + '</a>'
        : '';
      return (
        '<article class="work-card" data-work-idx="' + idx + '" data-cursor="' + RT.esc(L.cursorOpen) + '">' +
          '<div class="work-cover">' + RT.renderCover(w, idx) + '</div>' +
          '<div class="work-body">' +
            '<div class="work-meta mono"><span>' + String(idx + 1).padStart(2, '0') + ' · ' + RT.esc(RT.t(w.category)) + '</span><span>' + RT.esc(w.year) + '</span></div>' +
            '<h3 class="work-title">' + RT.esc(RT.t(w.title)) + '</h3>' +
            '<p class="work-desc">' + RT.esc(RT.t(w.desc)) + '</p>' +
            demoLink +
            '<ul class="work-tags">' + tagsHtml + '</ul>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    var rowsHtml = d.works.map(function (w, idx) {
      var rightCell = w.url
        ? '<a class="work-live-link" href="' + RT.esc(w.url) + '" target="_blank" rel="noopener">↗</a>'
        : '↗';
      return (
        '<div class="work-row g12" data-work-idx="' + idx + '" data-cursor="' + RT.esc(L.cursorOpen) + '">' +
          '<span class="work-row-idx">' + String(idx + 1).padStart(2, '0') + '</span>' +
          '<span class="work-row-title">' + RT.esc(RT.t(w.title)) + '</span>' +
          '<span class="work-row-cat mono">' + RT.esc(RT.t(w.category)) + '</span>' +
          '<span class="work-row-year">' + RT.esc(w.year) + '</span>' +
          '<span class="work-row-arrow">' + rightCell + '</span>' +
        '</div>'
      );
    }).join('');

    return (
      '<section class="sec" id="works">' +
        renderSecHead('works') +
        '<div class="works-bar">' +
          '<span class="works-note mono">' + RT.esc(noteText) + '</span>' +
          '<div class="works-switch">' +
            '<button type="button" class="pill' + (view === 'grid' ? ' is-on' : '') + '" data-works-view="grid">' + RT.esc(L.viewGrid) + '</button>' +
            '<button type="button" class="pill' + (view === 'index' ? ' is-on' : '') + '" data-works-view="index">' + RT.esc(L.viewIndex) + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="works-grid' + (view === 'grid' ? '' : ' is-hidden') + '" id="worksGrid">' + cardsHtml + '</div>' +
        '<div class="works-list' + (view === 'index' ? '' : ' is-hidden') + '" id="worksList">' + rowsHtml + '</div>' +
      '</section>'
    );
  }

  function renderTraits(d) {
    var kws = RT.t(d.traits.keywords) || [];
    var group = '<div class="marquee-group">' + kws.map(function (k) {
      return '<span>' + RT.esc(k) + '</span><span class="marquee-sep">◆</span>';
    }).join('') + '</div>';
    var cards = d.traits.items.map(function (it, idx) {
      return (
        '<article class="trait-card">' +
          '<div class="trait-card-head mono"><i></i><span>0' + (idx + 1) + '</span></div>' +
          '<h3>' + RT.esc(RT.t(it.title)) + '</h3>' +
          '<p>' + RT.esc(RT.t(it.desc)) + '</p>' +
        '</article>'
      );
    }).join('');
    return (
      '<section class="sec" id="traits">' +
        renderSecHead('traits') +
        '<div class="marquee">' +
          '<div class="marquee-track">' + group + group + '</div>' +
          '<div class="marquee-track is-rev">' + group + group + '</div>' +
        '</div>' +
        '<div class="traits-cards g12">' + cards + '</div>' +
      '</section>'
    );
  }

  function renderContact(d, L) {
    var p = d.profile;
    var heading = RT.t(d.contact.heading) || ['', ''];
    var linksHtml = (p.links && p.links.length)
      ? '<div class="contact-kv"><span class="mono">' + RT.esc(L.linksKey) + '</span><span>' + p.links.map(function (lk) {
          return '<a class="contact-ext-link" href="' + RT.esc(lk.url) + '" target="_blank" rel="noopener">' + RT.esc(RT.t(lk.label)) + ' ↗</a>';
        }).join(' · ') + '</span></div>'
      : '';
    return (
      '<section class="sec sec-contact" id="contact">' +
        renderSecHead('contact') +
        '<h2 class="contact-heading"><span>' + RT.esc(heading[0] || '') + '</span><span class="red">' + RT.esc(heading[1] || '') + '</span></h2>' +
        '<p class="contact-sub">' + RT.esc(RT.t(d.contact.sub)) + '</p>' +
        '<div class="contact-grid g12">' +
          '<div class="contact-left">' +
            '<button type="button" class="contact-email" data-copy-email data-cursor="COPY" title="' + RT.esc(L.copyLabel) + '">' + RT.esc(p.email) + '</button>' +
            '<div class="contact-actions">' +
              '<a href="mailto:' + RT.esc(p.email) + '" class="btn btn-solid" data-magnetic>' + RT.esc(L.sendMail) + ' ↗</a>' +
              '<button type="button" class="btn" data-print data-magnetic>' + RT.esc(L.exportPdf) + '</button>' +
            '</div>' +
          '</div>' +
          '<div class="contact-right">' +
            '<div class="contact-kv"><span class="mono">' + RT.esc(L.locKey) + '</span><span>' + RT.esc(RT.t(p.location)) + '</span></div>' +
            '<div class="contact-kv"><span class="mono">' + RT.esc(L.eduKey) + '</span><span>' + RT.esc(RT.t(p.status)) + '</span></div>' +
            linksHtml +
          '</div>' +
        '</div>' +
      '</section>' +
      '<footer class="footer g12">' +
        '<div class="footer-copy mono">© ' + RT.esc(d.meta.year) + ' ' + RT.esc(RT.t(p.name)) + ' · ' + RT.esc(L.footerRights) + '</div>' +
        '<div class="footer-keys mono">' + RT.esc(L.footerKeys) + '</div>' +
        '<div class="footer-top"><button type="button" class="pill" id="btnTop" data-magnetic>' + RT.esc(L.backTop) + '</button></div>' +
      '</footer>'
    );
  }

  RT.renderMain = function () {
    var d = window.RESUME_DATA;
    var L = RT.L();
    var app = document.getElementById('app');
    if (!app || !d) return;
    app.innerHTML =
      renderHero(d, L) +
      renderAbout(d) +
      renderSkills(d, L) +
      renderExperience(d) +
      renderWorks(d, L) +
      renderTraits(d) +
      renderContact(d, L);
  };

  RT.renderPrint = function () {
    var d = window.RESUME_DATA;
    var L = RT.L();
    var sheet = document.getElementById('print-sheet');
    if (!sheet || !d) return;
    var p = d.profile;

    var headerHtml =
      '<div class="ps-header">' +
        '<div>' +
          '<div class="ps-name-row"><h1 class="ps-name">' + RT.esc(RT.t(p.name)) + '</h1><span class="ps-alt">' + RT.esc(RT.t(p.altName)) + '</span></div>' +
          '<div class="ps-role">' + RT.esc(RT.t(p.role)) + '</div>' +
          '<p class="ps-tagline">' + RT.esc(RT.t(p.tagline)) + '</p>' +
          '<div class="ps-meta"><span>' + RT.esc(RT.t(p.status)) + '</span><span>' + RT.esc(RT.t(p.location)) + '</span><span>' + RT.esc(p.email) + '</span></div>' +
        '</div>' +
        '<img class="ps-avatar" src="' + RT.esc(p.avatar) + '" alt="' + RT.esc(RT.t(p.name)) + '" draggable="false">' +
      '</div>';

    if (RT.role === 'sales') {
      var eduExp = d.experience.filter(function (e) { return e.type === 'edu'; });
      var bdExp = d.experience.filter(function (e) { return e.type === 'work'; });
      var bdItem = bdExp[0];
      var internItem = bdExp[1];
      var aiProj = d.works[0];

      var renderPts = function (exp) {
        return exp.points.map(function (pt) {
          return '<li><strong>' + RT.esc(RT.t(pt.title)) + '：</strong>' + RT.esc(RT.t(pt.text)) + '</li>';
        }).join('');
      };

      var eduHtml = eduExp.map(function (exp) {
        return '<div class="ps-exp-item"><div class="ps-exp-top"><span class="ps-exp-org">' + RT.esc(RT.t(exp.org)) + '</span><span class="ps-exp-period">' + RT.esc(RT.t(exp.period)) + '</span></div><div class="ps-exp-role">' + RT.esc(RT.t(exp.role)) + '</div></div>';
      }).join('');

      var bdHtml = bdItem ? (
        '<div class="ps-exp-item">' +
          '<div class="ps-exp-top"><span class="ps-exp-org">' + RT.esc(RT.t(bdItem.org)) + '</span><span class="ps-exp-period">' + RT.esc(RT.t(bdItem.period)) + '</span></div>' +
          '<div class="ps-exp-role">' + RT.esc(RT.t(bdItem.role)) + '</div>' +
          '<ul class="ps-exp-pts">' + renderPts(bdItem) + '</ul>' +
        '</div>'
      ) : '';

      var internHtml = internItem ? (
        '<div class="ps-exp-item">' +
          '<div class="ps-exp-top"><span class="ps-exp-org">' + RT.esc(RT.t(internItem.org)) + '</span><span class="ps-exp-period">' + RT.esc(RT.t(internItem.period)) + '</span></div>' +
          '<div class="ps-exp-role">' + RT.esc(RT.t(internItem.role)) + '</div>' +
          '<ul class="ps-exp-pts">' + renderPts(internItem) + '</ul>' +
        '</div>'
      ) : '';

      var aiHtml = aiProj ? (
        '<div class="ps-exp-item">' +
          '<div class="ps-project-head"><span class="ps-exp-org">' + RT.esc(RT.t(aiProj.title)) + '</span>' +
            (aiProj.url ? '<span class="ps-project-link">' + RT.esc(aiProj.url) + '</span>' : '') +
          '</div>' +
          '<p class="ps-project-desc">' + RT.esc(RT.t(aiProj.desc)) + '</p>' +
        '</div>'
      ) : '';

      sheet.innerHTML =
        headerHtml +
        '<div class="ps-sec"><div class="ps-sec-title"><span>01</span>' + RT.esc(L.print.salesEdu) + '</div>' + eduHtml + '</div>' +
        '<div class="ps-sec"><div class="ps-sec-title"><span>02</span>' + RT.esc(L.print.salesBd) + '</div>' + bdHtml + '</div>' +
        '<div class="ps-sec"><div class="ps-sec-title"><span>03</span>' + RT.esc(L.print.salesIntern) + '</div>' + internHtml + '</div>' +
        '<div class="ps-sec"><div class="ps-sec-title"><span>04</span>' + RT.esc(L.print.salesAi) + '</div>' + aiHtml + '</div>';
      return;
    }

    var hlHtml = d.about.highlights.map(function (hl) {
      return '<div class="ps-hl"><h4>' + RT.esc(RT.t(hl.title)) + '</h4><p>' + RT.esc(RT.t(hl.desc)) + '</p></div>';
    }).join('');
    var expHtml = d.experience.map(function (exp) {
      var pts = exp.points.map(function (pt) {
        return '<li><strong>' + RT.esc(RT.t(pt.title)) + '：</strong>' + RT.esc(RT.t(pt.text)) + '</li>';
      }).join('');
      return (
        '<div class="ps-exp-item">' +
          '<div class="ps-exp-top"><span class="ps-exp-org">' + RT.esc(RT.t(exp.org)) + '</span><span class="ps-exp-period">' + RT.esc(RT.t(exp.period)) + '</span></div>' +
          '<div class="ps-exp-role">' + RT.esc(RT.t(exp.tag)) + ' · ' + RT.esc(RT.t(exp.role)) + '</div>' +
          '<ul class="ps-exp-pts">' + pts + '</ul>' +
        '</div>'
      );
    }).join('');
    var skillsHtml = d.skills.categories.map(function (cat) {
      var list = cat.items.map(function (it) {
        return RT.esc(RT.t(it.name)) + ' (' + RT.esc(RT.t(it.label)) + ')';
      }).join(' · ');
      return '<div class="ps-skill-cat"><h4>' + RT.esc(RT.t(cat.name)) + '</h4><p class="ps-skill-tags">' + list + '</p></div>';
    }).join('');
    var traitsHtml = d.traits.items.map(function (it) {
      return '<div><h4>' + RT.esc(RT.t(it.title)) + '</h4><p>' + RT.esc(RT.t(it.desc)) + '</p></div>';
    }).join('');

    sheet.innerHTML =
      headerHtml +
      '<div class="ps-sec"><div class="ps-sec-title"><span>01</span>' + RT.esc(L.print.highlights) + '</div><div class="ps-hl-grid">' + hlHtml + '</div></div>' +
      '<div class="ps-sec"><div class="ps-sec-title"><span>02</span>' + RT.esc(L.print.experience) + '</div>' + expHtml + '</div>' +
      '<div class="ps-sec"><div class="ps-sec-title"><span>03</span>' + RT.esc(L.print.skills) + '</div><div class="ps-skills-grid">' + skillsHtml + '</div></div>' +
      '<div class="ps-sec"><div class="ps-sec-title"><span>04</span>' + RT.esc(L.print.traits) + '</div><div class="ps-traits">' + traitsHtml + '</div></div>';
  };

  RT.renderAll = function () {
    var d = RT.syncData();
    if (!d) return;
    document.documentElement.lang = RT.lang === 'en' ? 'en' : 'zh-CN';
    document.title = RT.t(d.meta.title);
    RT.syncAccent();
    RT.renderNav();
    RT.renderDots();
    RT.renderMain();
    RT.renderPrint();
  };
})();
