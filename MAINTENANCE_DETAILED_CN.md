# 个人学术网站：详细中文维护手册

> 本手册是独立的进阶维护文档，不替代现有的 `MAINTENANCE.md`。  
> 日常更新优先修改 Markdown、YAML 和资源文件；除非需要改变样式或功能，不要直接修改布局、CSS 与 JavaScript。

## 1. 网站技术结构

本站基于：

- GitHub Pages
- Jekyll
- Minimal Light 主题
- 首页 Markdown / HTML include
- YAML 数据文件
- 少量原生 CSS 与 JavaScript

发布分支为 `main`。提交到 `main` 后，GitHub Pages 会自动构建并更新网站。

## 2. 目录总览

```text
_config.yml                       网站身份、链接、主题和集合设置
index.md                          首页栏目装配顺序
_data/
├── news.yml                      News 数据
└── publications.yml              Publication 数据
_includes/
├── about.md                      About me
├── education.md                  Education
├── experiences.md                Experiences
├── presentations.md              Presentations
├── open-source.md                Open source
├── publications.md               Publication 渲染模板
├── news.html                     News 渲染模板
└── navigation.html               导航栏
_layouts/
├── homepage.html                 首页和普通页面公共布局
└── blog-post.html                Blog 正文布局
_blog_en/                         英文 Blog
_blog_zh/                         中文 Blog
_teaching/                        个人分享类 Teaching
assets/
├── blog/<文章ID>/                Blog 配图
├── presentations/<项目ID>/       Slides、Poster 等
├── publications/<论文ID>/        PDF、BibTeX、补充材料等
├── files/                        CV 等下载文件
├── img/                          头像、论文预览图、favicon
├── css/                          页面样式
└── js/                           导航、动画、Teaching 搜索等
templates/                        Blog 与 Teaching 模板
```

## 3. 最安全的日常维护原则

1. 文字内容优先修改 `_includes/`、`_data/`、`_blog_en/`、`_blog_zh/` 或 `_teaching/`。
2. 图片、PDF、BibTeX 等文件放入 `assets/` 对应目录。
3. 文件名只使用英文小写、数字和连字符，不使用空格。
4. YAML 中的冒号后必须有空格；含特殊符号或冒号的长句建议加英文双引号。
5. 不要删除 Markdown 文件顶部的 `---`。
6. 没有资源链接时直接不写对应字段，页面不会显示空按钮。
7. 修改 CSS 或 JavaScript 后，应同步增加布局文件中的版本号，避免浏览器缓存旧文件。

## 4. 修改个人身份信息

编辑 `_config.yml`：

```yaml
title: Zhiheng Jin
name_zh: 靳志衡
site_name: "Zhiheng Jin ｜ NUAA"
position: MSc Student in Control Science and Engineering
affiliation: Nanjing University of Aeronautics and Astronautics (NUAA)
affiliation_link: https://www.nuaa.edu.cn/
email: zjin73@nuaa.edu.cn
location: "Nanjing, Jiangsu, China"
```

说明：

- `title`：英文姓名。
- `name_zh`：中文姓名；当前显示在英文名下方。
- `site_name`：浏览器标签页标题，不在网页正文中显示。
- `position`：当前身份。
- `affiliation`：学校或机构。
- `email`：点击后复制。
- `location`：左栏地区信息。

## 5. 头像、CV 和浏览器图标

### 5.1 头像

当前头像：

```text
assets/img/avatar.JPG
```

直接替换同名文件即可。建议使用正方形图片，至少 600 × 600 px。

### 5.2 CV

当前 CV：

```text
assets/files/cv.pdf
```

更新时替换同名 PDF，左栏 CV 图标链接不需要修改。

### 5.3 浏览器 favicon

当前使用：

```text
assets/img/h-mark-light.svg
assets/img/h-mark-dark.svg
```

图标固定保留：

- 左侧 `H`
- 右上折角符号
- 右下圆点
- 三者的相对位置

允许修改背景色、边框色和明暗模式颜色。路径在 `_config.yml` 中配置：

```yaml
favicon: assets/img/h-mark-light.svg
favicon_dark: assets/img/h-mark-dark.svg
```

修改 SVG 后若浏览器仍显示旧图标，请强制刷新、清除该站点缓存，或关闭后重新打开标签页。favicon 缓存通常比普通 CSS 缓存更顽固。

## 6. 更新 About me

编辑：

```text
_includes/about.md
```

可以使用普通 Markdown：

```markdown
I am currently ...

My research interests ...

<div class="interest-list">
  <span>Control Theory</span>
  <span>Multi-Agent Systems</span>
</div>
```

不要删除首页 `index.md` 中对 About 内容的 `markdownify` 处理，否则 Markdown 可能原样显示。

## 7. 更新 News

编辑：

```text
_data/news.yml
```

最新内容放在最上面：

```yaml
- date: 2026-12-03
  title: Presented new work on multi-agent coordination.
```

建议：

- 日期统一使用 `YYYY-MM-DD`。
- 每条只写一件事。
- 保持一句话长度。
- News 位于 About me 与 Publication 之间，不属于导航栏。
- 首页只显示最上方 3 条；`All news >>` 进入 `/news/` 完整列表页。
- `/news/` 不进入导航栏，并提供 `<< Back to homepage` 返回首页。

## 8. 更新 Publication

论文数据位于：

```text
_data/publications.yml
```

完整示例：

```yaml
main:
  - title: Paper Title
    authors: <strong>Zhiheng Jin</strong>, Coauthor
    conference_short: RA-L
    conference: "IEEE Robotics and Automation Letters, 2027."
    image: ./assets/img/paper-teaser.png
    notes: Accepted
    keywords: [Multi-Agent Systems, Motion Planning, Diffusion Models]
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
    bilibili: https://www.bilibili.com/video/BV_ID
```

字段说明：

- `conference_short`：图片左上角短标签。
- `conference`：完整期刊或会议名称。
- `image`：论文预览图。
- `notes`：Under Review、Accepted、Oral 等状态。
- `keywords`：关键词数组。
- `arxiv`、`pdf`、`code`、`page`、`doi`：常规论文入口。
- `dataset`、`demo`、`supplement`：数据、演示和补充材料。
- `slides`、`poster`：展示材料。
- `bibtex`：BibTeX 文件。
- `youtube`、`bilibili`：报告回放。

标题链接优先级：PDF → arXiv → Project Page。

本站托管文件建议放在：

```text
assets/publications/paper-id/
├── paper.pdf
├── citation.bib
├── supplement.pdf
├── slides.pdf
└── poster.pdf
```

## 9. 更新 Presentations

编辑：

```text
_includes/presentations.md
```

条目结构：

```html
<article class="timeline-item">
  <div class="timeline-date">Oct 2024</div>
  <div>
    <h3>Presentation Title</h3>
    <p><strong>Poster</strong> · Event Name<br>Xi’an, China</p>
    <div class="presentation-actions" aria-label="Presentation resources">
      <a class="presentation-link youtube" href="YOUTUBE_URL">YouTube</a>
      <a class="presentation-link bilibili" href="BILIBILI_URL">Bilibili</a>
      <a class="presentation-link slides" href="/assets/presentations/item-id/slides.pdf">Slides</a>
      <a class="presentation-link poster" href="/assets/presentations/item-id/poster.pdf">Poster</a>
    </div>
  </div>
</article>
```

尚未准备好的入口直接删除对应 `<a>`，不要使用 `href="#"`。

推荐目录：

```text
assets/presentations/item-id/
├── slides.pdf
├── poster.pdf
└── preview.jpg
```

## 10. 更新 Education 与 Experiences

Education：

```text
_includes/education.md
```

Experiences：

```text
_includes/experiences.md
```

Experiences 中必须区分：

- Internship Experience：研究或工程实习。
- Teaching Experience：正式承担的助教、辅导或教学岗位。

导航栏 More 下的 Teaching 页面是个人知识分享，不属于 Teaching Experience。

## 11. 更新 Open source

编辑：

```text
_includes/open-source.md
```

使用普通 Markdown：

```markdown
### Robotics & Courseware

- **[Repository Name](https://github.com/zjin73/repository)**  
  One-sentence description.
```

首页通过 `markdownify` 渲染该文件。若页面出现 `###`、`**` 或列表短横线原样显示，优先检查 `index.md` 中 Open source 的 capture/markdownify 是否仍然存在。

## 12. Blog：中英文配对维护

同一篇文章上传两份 Markdown：

```text
_blog_en/graph-symmetry.md
_blog_zh/graph-symmetry.md
```

英文文件：

```yaml
---
title: Symmetry in Multi-Agent Networks
pair_id: graph-symmetry
date: 2026-12-03
summary: A short introduction.
tags: [Control, Multi-Agent Systems]
cover: /assets/blog/graph-symmetry/cover.jpg
---
```

中文文件：

```yaml
---
title: 多智能体网络中的对称性
pair_id: graph-symmetry
date: 2026-12-03
summary: 一句话摘要。
tags: [控制, 多智能体系统]
cover: /assets/blog/graph-symmetry/cover.jpg
---
```

关键规则：

1. 两份文件的 `pair_id` 必须完全相同。
2. 推荐文件名也完全相同。
3. 英文文件决定文章是否出现在列表中。
4. 中文文件用于生成中文标题和语言切换。
5. 文章图片放在独立目录。
6. 首页 Blog 仅显示最新 4 篇；`All blogs >>` 进入 `/blog/` 完整列表页，`<< Back to homepage` 返回首页。

```text
assets/blog/graph-symmetry/
├── cover.jpg
├── figure-01.png
└── experiment.gif
```

正文插图：

```markdown
![Symmetric formation](/assets/blog/graph-symmetry/figure-01.png)
```

## 13. Teaching：个人分享页面

Teaching 首页栏目用于个人课程讲解、视频和讲义分享，不等于履历中的 Teaching Experience。当前首页只完整展示 `Automatic Control Theory`，不使用搜索或折叠。

每个 Markdown 表示一项课程资源：

```text
_teaching/automatic-control-root-locus.md
```

模板：

```yaml
---
course: Automatic Control Theory
title: Root Locus Method
period: 2026 Fall
topics: Root Locus · Stability · Controller Design
youtube_url: https://www.youtube.com/watch?v=VIDEO_ID
bilibili_url: https://www.bilibili.com/video/BV_ID
materials_url: https://github.com/zjin73/Control-Theory-Slides/tree/main/root-locus
---

这里写课程简介。
```

规则：

- `course` 完全相同的条目会归入同一课程。
- 搜索支持课程名、标题和 `topics`。
- YouTube、Bilibili、Materials 字段可选。
- 没有的平台字段直接删除或留空。
- 讲义优先存放在 GitHub 课件仓库，网站只维护链接。

## 14. 导航栏

导航栏目定义在：

```text
_includes/navigation.html
```

当前七个导航项与首页栏目顺序一一对应：

- About me
- Publication：对应 Publication
- Presentations：对应 Presentations
- Experience：对应 Experiences
- Education：对应 Education
- Projects：对应 Projects（包含原 Open source 列表与 Teaching 子栏目）
- Blog：点击直接跳转 `/blog/` 完整列表页；在首页滚动至底部 Blog 栏目时同样会高亮

Teaching 现已置于 Projects 栏目最上方（以类似 Publication 的图文条目展示，含 `YouTube`、`Bilibili`、`Materials` 按钮）；自动控制原理手写讲义 `Note` 按钮放在 `Experience → Teaching Experience` 的 `Automatic Control Theory` 条目下；所有站内 PDF 链接均直接以原生 PDF 打开并附带 `#view=Fit` 参数。News 完整页不进入导航栏。

## 15. 背景拓扑动画

代码：

```text
assets/js/topology.js
```

主要可调参数位于 `opts`：

- `linkDist`：节点连接距离。
- `grabDist`：鼠标连接范围。
- `stopDelayMs`：鼠标停止多久后进入静止拓扑。
- `waveSpeedPxPerSec`：锁定波传播速度。
- `baseSpeed`：节点基础运动速度。
- `visualOpacity`：整个拓扑动画的显示强度，当前为 `0.56`（上一版强度的 70%）。
- `formationGain`：拓扑锁定后的编队保持增益。

只想调淡背景时修改 `visualOpacity`，不要分别修改所有节点和连线颜色。

修改 JavaScript 后，在 `_layouts/homepage.html` 中增加版本号：

```html
<script src="{{ '/assets/js/topology.js' | relative_url }}?v=6" defer></script>
```

## 16. CSS 与缓存版本

主要样式：

```text
assets/css/site.css
assets/css/motion.css
```

修改后同步增加：

```html
<link rel="stylesheet" href="{{ '/assets/css/site.css' | relative_url }}?v=12">
<link rel="stylesheet" href="{{ '/assets/css/motion.css' | relative_url }}?v=4">
```

版本号只用于让浏览器重新请求文件，不代表软件版本。

## 17. 发布流程

### GitHub 网页操作

1. 打开仓库 `zjin73/zjin73.github.io`。
2. 上传或编辑文件。
3. 提交到 `main`。
4. 打开 Actions，等待 Pages 构建完成。
5. 访问 `https://zjin73.github.io/` 检查结果。

### 建议的检查顺序

1. 浏览器标签标题与 favicon。
2. 导航栏桌面端与移动端。
3. About、News、Publication。
4. Presentation 地址是否正确换行。
5. Experiences 两类经历是否分开。
6. Open source 是否正确渲染 Markdown。
7. Blog 中英文配对。
8. Teaching 搜索与三个资源按钮。
9. 深色模式。
10. 背景动画与鼠标交互。

## 18. 常见问题

### 18.1 页面没有立即更新

- 等待 GitHub Actions / Pages 构建完成。
- 强制刷新。
- CSS/JS 修改后检查版本号是否增加。
- favicon 需要关闭标签页后重新打开。

### 18.2 页面直接显示 Markdown 符号

检查对应 include 是否经过 `markdownify`；不要把需要解析的 Markdown 直接嵌入 HTML 容器而不做转换。

### 18.3 YAML 构建失败

常见原因：

- 冒号后没有空格。
- 缩进不是两个空格。
- 引号未闭合。
- URL 或标题中含特殊字符但没有加引号。
- 列表项漏写 `-`。

### 18.4 按钮没有显示

- 检查字段名拼写。
- 检查 URL 是否为空。
- 检查 YAML 缩进。
- 检查模板是否支持该字段。

### 18.5 Blog 没有中文标题

- 检查中英文 `pair_id` 是否完全一致。
- 检查中文文件是否放入 `_blog_zh/`。
- 检查英文文件是否存在，因为列表以英文集合为主。

### 18.6 Teaching 搜索不到课程

- 确认 `course`、`title` 或 `topics` 中包含关键词。
- 同一课程的 `course` 必须使用完全相同的拼写。

### 18.7 图像显示失败

- 路径建议以 `/assets/` 开头。
- 检查文件名大小写；GitHub Pages 区分大小写。
- 不使用中文、空格和括号作为资源文件名。

## 19. 发布前清单

- [ ] YAML 能正常解析。
- [ ] 所有新增 URL 可访问。
- [ ] 图片和 PDF 路径大小写正确。
- [ ] Blog 的中英文 `pair_id` 一致。
- [ ] Teaching 的课程名拼写一致。
- [ ] 没有空按钮或 `href="#"`。
- [ ] 桌面端导航无溢出。
- [ ] 移动端菜单可展开。
- [ ] 深色模式文字可读。
- [ ] Open source 未显示 Markdown 原始符号。
- [ ] CSS/JS 版本号已增加。
- [ ] GitHub Pages 构建成功。

## 20. 回滚建议

若更新后网站异常：

1. 在 GitHub 仓库打开最近一次正常提交。
2. 对比出问题的文件。
3. 优先只回退对应内容文件，不要整体覆盖仓库。
4. 若是 YAML 问题，先修复缩进或引号。
5. 若是 CSS/JS 问题，恢复该文件并再次增加缓存版本号。

不要删除 `main` 分支，也不要重建整个仓库。本站的维护原则是小范围修改、逐项验证。
