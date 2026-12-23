# 网站维护说明

本网站部署于 **GitHub Pages（Jekyll + Bootstrap 5）**，采用模块化单栏/双栏自定义样式。日常内容更新只需修改 `_config.yml`、`_data/`、`_includes/`、`_blog_en/`、`_blog_zh/`、`_teaching/` 及 `assets/` 对应资源文件，无需修改布局与 CSS。

## 目录速查

```text
_config.yml                      网页标题、个人资料、链接及动效开关
index.md                         首页栏目顺序装配
pages/
├── bio.html                       /bio/ 个人简历页（Education · Experience · Teaching，位于 About Me 下拉菜单）
├── blog.html                    /blog/ 双语博客列表页
├── open-source.html             /workspace/ 导航栏 "Open Source" 页面（含 Online Courses 与 Projects）
└── research.html                /research/ 学术研究页（Publication 与 Presentations & Talks）
_includes/
├── navigation.html              顶栏（About Me ⌄ [Bio] | Research | Open Source | Blog | CV / Resume）
├── sidebar.html                 左侧固定信息栏（1:1 方形头像、英文姓名、单位、一键复制邮箱、Research Interests）
├── about.md                     About Me 简介正文
├── about-links.html             About 页面最下方合作邀请与外链图标栏（GitHub · LinkedIn · X · Substack · YouTube）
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

- **导航栏**：`About Me ⌄（含 Bio 下拉） | Research | Open Source | Blog | CV / Resume`（非固定顶栏，随页面滚动）。
- **左侧信息栏（`#sidebar`）**：桌面端 `21%–25%` 宽度、`position: sticky` 吸顶固定；包含 `1:1` 方形圆角头像（`assets/img/avatar.JPG`）、姓名（不显示中文名）、身份与学校、一键复制邮箱（`Copied` 单行防换行）以及 `Research Interests`。
- **首页正文栏（`.home-main-col`）**：桌面端 `75%–79%` 宽度，紧贴左侧信息栏向右展开；字体以 `PingFang SC` 为主（`15px`、`#0047AB` 统一蓝色主色调），模块顺序为：
  `About Me → News → 合作邀请与图标外链（GitHub · LinkedIn · X · Substack · YouTube）`。
- **独立子页**：
  - `Bio`（`/bio/`）：通过 `About Me` 下拉菜单进入，展示 `Education → Experience → Teaching`。
  - `Research`（`/research/`）：通过顶栏 `Research` 进入，展示 `Publication → Presentations & Talks`。
- **动效开关（`_config.yml`）**：
  - `enable_motion: true`：控制滚动渐显动画（`assets/css/motion.css`）。
  - `enable_topology_bg: false`：控制动态背景画布（`assets/js/topology.js`），需要时可改回 `true`。

## 日常内容维护

### 1. 修改首页资料
- **个人信息 / 邮箱 / 社交链接 / 标题**：个人信息编辑 `_config.yml` 或 `_includes/sidebar.html`（以及 `_includes/research-interests.md`）；首页底部的图标外链编辑 `_includes/about-links.html`。
- **About Me 简介与 News**：简介正文编辑 `_includes/about.md`；动态更新编辑 `_data/news.yml` 与 `_includes/news.html`。
- **Bio / Education / Experience / Teaching**：分别编辑 `_includes/education.html`、`_includes/experience.html`、`_includes/teaching.html`（汇总于 `pages/bio.html`）。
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
