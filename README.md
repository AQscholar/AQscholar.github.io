# 包云涛个人简历网站（瑞士网格 · 双岗位切换 · 中英双语版）

> **版权声明（All Rights Reserved）**：Copyright © 2026 包云涛（Bao Yuntao）。本仓库源代码、版面设计、个人简历信息及证件照图像保留全部权利，仅用于求职展示与招聘审阅；未经作者书面许可，禁止复制、转载、二次修改或盗用。详情见 [LICENSE](LICENSE)。

零构建、零依赖、原生 HTML + CSS + JavaScript 编写的个人简历与项目展示站点。采用**瑞士国际主义 12 栏网格风格**，支持**企业销售 / 商务拓展（默认 · 深海蓝 `#205B93`）**与**三维视觉设计（瑞士红 `#FF3B1F`）**双岗位版本一键切换、亮/暗主题扩散切换、中/英双语切换与 A4 导出打印。

---

## 目录结构

```text
resume-template/
├─ index.html          # 页面骨架与脚本加载顺序
├─ data/resume.js      # ★ 唯一需要修改的数据文件（sales / design 双档案、中英双语）
├─ css/
│  ├─ base.css         # 设计变量、12 栏网格、导航/光标/弹窗/Toast 全局样式
│  ├─ sections.css     # 各区块排版、岗位切换按钮、项目演示链接与响应式布局
│  └─ print.css        # A4 打印 / 导出 PDF 专用版式（按当前岗位自动适配排版）
├─ js/
│  ├─ render.js        # 双语字典、双岗位路由、DOM 渲染与 SVG/LIVE DEMO 封面
│  ├─ hero-grid.js     # 首屏模块化点阵与鼠标力场/点击涟漪
│  ├─ cursor.js        # 定制光标、坐标读数与磁吸交互
│  ├─ playground.js    # 能力气泡 2D 物理碰撞操场（可拖拽/打乱/筛选）
│  ├─ ui.js            # 岗位切换、主题扩散切换、网格辅助线、复制邮箱、弹窗与预览
│  ├─ effects.js       # Loader 幕布、Lenis 平滑滚动与 GSAP 滚动编排
│  └─ main.js          # 启动入口、语言热切换与岗位版本热切换
├─ assets/
│  └─ avatar.jpg       # 个人证件照
└─ README.md
```

---

## 快速预览与岗位链接

- **直接打开**：浏览器双击 `index.html` 即可运行（默认加载商务拓展版）。
- **本地服务**：在 `resume-template` 目录执行 `python -m http.server 8765`，访问：
  - 企业销售 / 商务拓展版：`http://localhost:8765/index.html?role=sales`
  - 三维视觉设计版：`http://localhost:8765/index.html?role=design`

---

## 如何修改内容

只需编辑 `data/resume.js`：

1. **修改默认岗位或主题色**：调整 `RESUME_DEFAULT_ROLE`（`'sales'` 或 `'design'`）以及各档案的 `theme.accent` / `theme.accentDark`。
2. **中英双语字段**：文本支持纯字符串或 `{ zh: '中文', en: 'English' }` 对象。
3. **项目直达演示与封面图**：
   - `works[].url` 填写线上链接时，卡片与弹窗会自动渲染 `LIVE DEMO` 徽标与「打开项目演示 ↗」按钮。
   - `works[].cover` 填入图片路径（如 `assets/work1.jpg`）即可替换几何占位封面。

---

## 交互与快捷键

- **右上角 `商务版 ⇄` / `设计版 ⇄`**：切换岗位版本并同步切换深海蓝 / 瑞士红强调色。
- **右上角 `GRID` 或键盘 `G`**：显示/隐藏 12 栏网格辅助线。
- **右上角 `EN / 中`**：即时切换中英文内容。
- **右上角太阳图标**：圆形扩散切换亮/暗主题（暗色下深海蓝自动提亮为 `#4D94D4` 保证对比度）。
- **右上角 `PDF`**：调用浏览器打印并自动套用 `css/print.css` 导出 A4 简历。
