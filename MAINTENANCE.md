# 网站维护说明

本网站部署于 **GitHub Pages（Jekyll + Bootstrap 5）**，采用模块化单栏/双栏自定义样式。日常内容更新只需修改 `_config.yml`、`_data/`、`_includes/`、`_blog_en/`、`_blog_zh/`、`_teaching/` 及 `assets/` 对应资源文件，无需修改布局与 CSS。

## 目录速查

```text
_config.yml                      网页标题、个人资料、链接及动效开关
index.md                         首页栏目顺序装配
pages/
├── bio.html                       /bio/ 个人简历页（无侧栏居中排版：左童年照 · 右不折行 Current State · 传记 · 左右双栏 [Education+Experience | 简易甘特图 Timeline] · Discover Another Side）
├── blog.html                    /blog/ 双语博客列表页（Substack 邮件订阅）
├── open-source.html             /workspace/ 导航栏 "Open Source" 页面（Projects 开源项目）
├── research.html                /research/ 学术研究总页（Publication 与 Presentations & Talks）
├── research-themes.html         /research/themes/ 研究方向专题页（System Identification · Motion Planning & MPC · Ceramic Plates Thermal Control，均附时长与机构分行说明）
└── teaching.html                /teaching/ 独立教学页（Online Courses 在线课程与 Teaching Experience）
_includes/
├── navigation.html              顶栏（About me ⌄ [Bio] | Research ⌄ [Themes, Publication, Talks] | Teaching ⌄ [Online Courses, Teaching Experience] | Open Source | Blog | CV；下滑后转为黑底白字并吸顶常驻）
├── sidebar.html                 首页左侧边栏（小幅紧密上半身圆形肖像 + 4 条引言）
├── right-rail.html              右侧边栏（透明无背景框 Feedback Control `C(s)/G(s)/H(s)` 闭环图、压缩连排 Interests、Research & Teaching 指引及合作邀请 + 复制邮箱）
├── profile-links.html           全平台原站图标外链（首页中栏单行精简展示 6 项，Bio 底部完整展示 8 项）
├── about.md                     About me 简介正文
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

- **导航栏**：`position: sticky; top: 0` 常驻顶栏（无 `ZJ` 徽标，保留 `Zhiheng Jin’s Homepage`），完整显示 `About me ⌄ [Bio] | Research ⌄ [Themes / Publication / Talks] | Teaching ⌄ [Online Courses / Teaching Experience] | Open Source | Blog | CV`；向下滚动时切换为 `#111111` 黑色常驻不隐藏，保持菜单项清晰跳转。
- **首页三栏无框布局（`/`，`max-width: 1154px`）**：顶部大标题 `Zhiheng Jin` 加大字体与上下留白，并在留白右下角置入纯图标 `LinkedIn` 与 `X`；左栏略微缩窄（`162px`），展示更聚焦上半身的小号圆形肖像（`150px`，`assets/img/avatar.JPG`）及 4 条 `Merriweather` 引言（蓝字置顶，末条 Feynman，取消左侧 Contact）；中栏加宽并放大正文字号（`16.5px`），展示 `About me`、红色 `News`（最新 3 条动态）及单行紧凑外链（`GitHub`、`Substack`、`YouTube`、`Bilibili`、`知乎`、`小红书`）；右栏为无卡片背景的简洁 `C(s) / G(s) / H(s)` 负反馈闭环图、压缩连排 `Interests`、指引及底部的合作邀请语与可复制邮箱 `zjin73@nuaa.edu.cn`。
- **独立子页**：
  - `Bio`（`/bio/`）：移除左侧边栏并采用居中单栏外框，顶部采用居中左右排版（左为无圆框无边框童年照 `assets/img/bio-childhood.jpg`，右为不折行逐行陈述的 `Current State`：`Position`、`Institution`、`City`、`Email`）；中间为 6 段传记，随后采用左右双栏展示：`Education` 与 `Experience` 置左，简易甘特图 `Timeline`（按比例体现各阶段持续时长与重合）置右，底部为 `"Discover Another Side"`。
  - `Research`（`/research/` 与 `/research/themes/`）：下拉含 `Themes`（`System Identification` [2026–Present, NUAA]、`Motion Planning & MPC` [2024–2027, NUAA] 与 `Precise Control of Ceramic Plates for Semiconductor Manufacturing` [2025–2026, JITRI]，均居中配图并用简明语言纯正描述研究问题，不展开细枝末节且不外跳站外链接）、`Publication` 与 `Talks`。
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
