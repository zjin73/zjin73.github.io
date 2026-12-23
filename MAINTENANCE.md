# 网站维护说明

本网站部署于 **GitHub Pages（Jekyll + Bootstrap 5）**，采用模块化单栏/双栏自定义样式。日常内容更新只需修改 `_config.yml`、`_data/`、`_includes/`、`_blog_en/`、`_blog_zh/`、`_teaching/` 及 `assets/` 对应资源文件，无需修改布局与 CSS。

## 目录速查

```text
_config.yml                      网页标题、个人资料、链接及动效开关
index.md                         首页栏目顺序装配
pages/
├── bio.html                       /bio/ 个人简历页（无侧栏居中排版：左比例缩放无框童年照 · 右简明 Current State · 极简年份-身份轨迹曲线 · 传记 · Education · Experience · Discover Another Side）
├── blog.html                    /blog/ 双语博客列表页（Substack 邮件订阅）
├── open-source.html             /workspace/ 导航栏 "Open Source" 页面（Projects 开源项目）
├── research.html                /research/ 学术研究总页（Publication 与 Presentations & Talks）
├── research-themes.html         /research/themes/ 研究方向专题页（System Identification · Motion Planning & MPC · Ceramic Plates Thermal Control，均附时长与机构分行说明）
└── teaching.html                /teaching/ 独立教学页（Online Courses 在线课程与 Teaching Experience）
_includes/
├── navigation.html              顶栏（About me ⌄ [Bio] | Research ⌄ [Themes, Publication, Talks] | Teaching ⌄ [Online Courses, Teaching Experience] | Open Source | Blog | CV；保持原始比例静态展示，不压缩缩放）
├── sidebar.html                 首页左侧边栏（圆形肖像 + 蓝字置顶/System ID/成长/Feynman 引文）
├── right-rail.html              右侧边栏（精细化 Feedback Control 闭环原理图 `r(t)/e(t)/C(s)/u(t)/d(t)/G(s)/y(t)/H(s)/n(t)`、Contact Email、Interests、Research & Teaching 指引）
├── profile-links.html           8 个放大版原站图标外链（GitHub · LinkedIn · X · Substack · YouTube · Bilibili · 知乎 · 小红书），用于首页页脚及 Bio 页面底部
├── about.md                     About me 简介正文
├── about-links.html             About 页面协作邀请提示语
├── news.html                    News 渲染模板（读取 _data/news.yml）
├── publications.md              Publication 渲染模板（读取 _data/publications.yml）
├── presentations.md             Presentations & Talks 内容
├── education.html               Education 内容
├── experience.html              Experience 内容
├── teaching.html                Teaching 内容
├── open-source.md               Open Source 页内 Projects 列表
├── research-interests.md        侧栏研究方向关键词
└── pdf-href.html                站内 PDF 原生打开并附加 #view=Fit
_layouts/
├── homepage.html                公共外框与样式/脚本引入
└── blog-post.html               双语博客文章页（English / 中文切换 + 上下篇）
_data/
├── news.yml                     首页 News 动态条目（最新 3 条）
└── publications.yml             论文清单数据
_blog_en/ · _blog_zh/            中英配对博客 Markdown（以 pair_id 配对）
_teaching/                       在线课程条目 Markdown
assets/css/                      layout.css · typography.css · publications.css · components.css · motion.css
assets/js/                       favicon-switcher.js · teaching.js · topology.js
templates/                       Blog 与 Teaching 模板
```

## 当前设计规范

- **导航栏**：保持原始全比例顶部导航栏（无 `ZJ` 徽标，保留 `Zhiheng Jin’s Homepage`），完整显示 `About me ⌄ [Bio] | Research ⌄ [Themes / Publication / Talks] | Teaching ⌄ [Online Courses / Teaching Experience] | Open Source | Blog | CV`；下滑时保持原始尺寸与清晰分割线，不做缩小或隐藏。
- **首页三栏无框布局（`/`，`max-width: 1154px`）**：居中细字重钴蓝（`#0249e1`）大标题 `Zhiheng Jin`；左栏为圆形上半身肖像（`assets/img/avatar.JPG`）及 `Merriweather` 引言（蓝字 *"Control performance is determined by model quality."* 置顶，其次为系统辨识名言、成长寄语，末条为 Richard Feynman 名言）；中栏展示 `About me`、红色 `News`（最新 3 条动态）及协作邀请；右栏为精细化 `FEEDBACK CONTROL` 经典负反馈控制原理框图（`r(t) → Σ → e(t) → C(s) → u(t) → +d(t) → G(s) → y(t)` 配合传感器 `H(s)` 与量测噪声 `n(t)`）、`Contact` 邮箱、`Interests` 与指引；首页页脚展示放大版 8 个带图标外链（`GitHub`、`LinkedIn`、`X`、`Substack`、`YouTube`、`Bilibili`、`知乎`、`小红书`）。
- **独立子页**：
  - `Bio`（`/bio/`）：移除左侧边栏并采用居中单栏外框，顶部采用比例协调的居中左右排版（左为无圆框、无边框、缩至 `116px` 协调比例的童年照 `assets/img/bio-childhood.jpg`，右为简明自然陈述 `Current State`，仅列身份、单位、地点与邮箱联系）；配图保留极简大图轨迹（横坐标仅年份、纵坐标仅身份，去除冗余小字），随后为完整传记正文（2001 年生于泰安、沈航本科、南航硕士、戏剧与科技写作）、`Education` / `Experience`（不放 `Teaching`），以及底部 `"Discover Another Side"`（展示 8 个带图标外链）；各子页返回链接均统一为极简文本样式。
  - `Research`（`/research/` 与 `/research/themes/`）：下拉含 `Themes`（`System Identification` [2026–Present, NUAA]、`Motion Planning & MPC` [2024–2027, NUAA] 与站内自足版 `Precise Control of Ceramic Plates for Semiconductor Manufacturing` [2025–2026, JITRI]，标题下分行标明时间与机构，不外跳站外链接）、`Publication` 与 `Talks`。
  - `Teaching`（`/teaching/`）：独立一级导航栏，汇集 `Online Courses (Personal Sharing)` 与 `Teaching Experience`。
  - `Open Source`（`/workspace/`）与 `Blog`（`/blog/`）：`Open Source` 聚焦开源 `Projects`；`Blog` 底部提供 `Substack` 邮件订阅入口。
- **动效开关（`_config.yml`）**：
  - `enable_motion: true`：控制滚动渐显动画（`assets/css/motion.css`）。
  - `enable_topology_bg: false`：控制动态背景画布（`assets/js/topology.js`），需要时可改回 `true`。

## 日常内容维护

### 1. 修改首页资料
- **个人信息 / 邮箱 / 社交链接 / 标题**：个人信息编辑 `_config.yml` 或 `_includes/right-rail.html`（以及 `_includes/research-interests.md`）；首页底部外链编辑 `_includes/profile-links.html`。
- **About Me 简介与 News**：简介正文编辑 `_includes/about.md`；动态更新编辑 `_data/news.yml` 与 `_includes/news.html`。
- **Bio / Education / Experience**：分别编辑 `_includes/education.html`、`_includes/experience.html`（汇总于 `pages/bio.html`）；Teaching 体验与在线课程统一维护于 `_includes/teaching.html`（显示于 `pages/teaching.html`）。
- **Research / Presentations**：论文数据维护 `_data/publications.yml`，学术报告编辑 `_includes/presentations.md`（汇总于 `pages/research.html`）。资源按钮（`Note`、`Slides`、`Poster`）使用 `class="presentation-link"`（黑字黑方框白底样式）。

### 2. Publication 维护（`_data/publications.yml`）
每篇论文支持以下字段（缺省字段自动隐藏按钮）：

```yaml
- title: Paper title
  authors: <strong>Zhiheng Jin</strong>, Coauthor
  conference_short: RA-L
  conference: "IEEE Robotics and Automation Letters, 2027."
  image: /assets/img/paper-teaser.webp
  notes: Under Review
  arxiv: https://arxiv.org/abs/XXXX.XXXXX
  pdf: /assets/publications/paper-id/paper.pdf
  code: https://github.com/zjin73/REPOSITORY
  page: https://example.com/project-page
  doi: https://doi.org/10.xxxx/xxxxx
  dataset: https://example.com/dataset
  demo: https://example.com/demo
  supplement: /assets/publications/paper-id/supplement.pdf
  slides: /assets/publications/paper-id/slides.pdf
  poster: /assets/publications/paper-id/poster.pdf
  bibtex: /assets/publications/paper-id/citation.bib
  youtube: https://www.youtube.com/watch?v=VIDEO_ID
```

`notes`（如 `Under Review`）会以红色字体突出显示。论文 PDF 与补充材料建议存放于 `assets/publications/<paper-id>/`。

### 3. Open Source 与在线课程维护
- **Projects 开源项目**：编辑 `_includes/open-source.md`（页面标题为 `Projects`，导航栏显示为 `Open Source`，路由为 `/workspace/`）。
- **Online Courses 在线课程**：在 `_teaching/` 下维护课程 Markdown（可复制 `templates/teaching.md`），当前支持 `YouTube`（`youtube_url`）、`Materials`（`materials_url`）与 `Notes`（`notes_url`）。

### 4. 中英双语博客维护
- 分别在 `_blog_en/` 和 `_blog_zh/` 放置英文与中文 Markdown（参考 `templates/blog-en.md` 与 `templates/blog-zh.md`），确保两份文件头部 `pair_id` 完全一致即可自动配对并在正文页切换语言。
- 文章配图放入 `assets/blog/<article-id>/`，正文内以 `/assets/blog/<article-id>/...` 引用。
