# 网站维护说明

本网站继续使用 **Jekyll + Minimal Light**。日常更新不需要修改布局、CSS 或 JavaScript；只需维护 Markdown/YAML 文件并上传配图。

## 目录速查

```text
_config.yml                  个人资料、链接和网站设置
_data/news.yml               首页 News（位于 About me 与 Publication 之间）
_data/publications.yml       Publication
_includes/                   首页各栏目内容
_blog_en/                    Blog 英文 Markdown
_blog_zh/                    Blog 中文 Markdown
_teaching/                   Teaching 课程与视频 Markdown
assets/blog/<文章ID>/         Blog 配图
assets/presentations/<项目ID>/ Presentation 的 Slides 与 Poster
assets/publications/<论文ID>/ Publication 的 PDF、BibTeX、补充材料等
assets/files/                CV 等文件
assets/img/                  头像、favicon
templates/                   可复制的 Markdown 模板
```

## 更新首页

- About me：编辑 `_includes/about.md`
- Publication：编辑 `_data/publications.yml`
- Presentations：编辑 `_includes/presentations.md`
- Education：编辑 `_includes/education.md`
- Experiences：编辑 `_includes/experiences.md`
- Open source / Projects（含 Teaching）：编辑 `_includes/open-source.md` 与 `_teaching/`
- News：编辑 `_data/news.yml`，最新内容放在最上方

News 显示在首页 `About me` 与 `Publication` 之间。首页只展示 `_data/news.yml` 最上方的 3 条；`All news >>` 会进入不在导航栏中的 `/news/` 完整列表页，完整页可通过 `<< Back to homepage` 返回首页。更新时继续把最新内容放在 YAML 最上方。

导航栏按首页内容分组：`About me`；`Publication`；`Presentations`；`Experience`（Experiences）；`Education`；`Projects`（包含 Teaching 与 Open source）；`Blog`（点击进入 `/blog/` 完整列表页）。七项在首页滚动时会随对应栏目位置连续高亮。所有站内 PDF 链接会直接以浏览器原生 PDF 打开并附带 `#view=Fit` 整页适配参数。左侧个人栏的地区（`location`）直接在 `_config.yml` 中修改即可。

### Publication：论文资源与回放

论文继续在 `_data/publications.yml` 中维护。原有必填信息不变，以下字段全部可选；只有填写后才会显示对应入口：

```yaml
- title: Paper title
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

推荐按钮顺序为：arXiv、PDF、Code、Project Page、DOI、Dataset、Demo、Supplement、Slides、Poster、BibTeX、YouTube Replay、Bilibili Replay。没有的字段直接不写，不会出现空按钮。

若论文文件由本站托管，按论文建立独立目录：

```text
assets/publications/paper-id/
├── paper.pdf
├── citation.bib
├── supplement.pdf
├── slides.pdf
└── poster.pdf
```

`keywords` 使用 YAML 数组，网页会以简洁的文字行显示，不做标签卡片。论文标题的默认跳转优先级为 PDF → arXiv → Project Page。

### Presentations：视频、Slides 与 Poster

每条 Presentation 仍在 `_includes/presentations.md` 中维护。条目内已经预留四类链接按钮：

- `YouTube`：填写 YouTube 视频链接。
- `Bilibili`：填写哔哩哔哩视频链接。
- `Slides`：填写 GitHub 文件链接，或上传 PDF 到本站。
- `Poster`：填写 GitHub 文件链接，或上传 PDF/图片到本站。

若文件由本站托管，建议每个 Presentation 使用独立目录：

```text
assets/presentations/intelligent-robotic-arm/
├── slides.pdf
├── poster.pdf
└── preview.jpg
```

然后在条目的 `presentation-actions` 中填写链接。尚未准备好的链接保持在 HTML 注释中，不会显示空按钮；准备好某个资源后，只保留对应的 `<a>` 并填写真实地址。例如：

```html
<div class="presentation-actions" aria-label="Presentation resources">
  <a class="presentation-link youtube" href="https://www.youtube.com/watch?v=VIDEO_ID">YouTube</a>
  <a class="presentation-link bilibili" href="https://www.bilibili.com/video/BV_ID">Bilibili</a>
  <a class="presentation-link slides" href="/assets/presentations/item-id/slides.pdf">Slides</a>
  <a class="presentation-link poster" href="/assets/presentations/item-id/poster.pdf">Poster</a>
</div>
```

按钮顺序固定为 YouTube、Bilibili、Slides、Poster；没有的资源直接删掉对应链接即可，不需要修改 CSS 或页面布局。

## Blog：上传中英文 Markdown

### 文件位置

同一篇文章上传两份文件，文件名建议完全相同：

```text
_blog_en/graph-symmetry.md
_blog_zh/graph-symmetry.md
```

复制以下模板开始：

- `templates/blog-en.md`
- `templates/blog-zh.md`

### 必填信息

```yaml
---
title: English title / 中文标题
pair_id: graph-symmetry
date: 2026-12-03
summary: 列表页的一句话摘要
tags: [Control, Multi-Agent Systems]
cover: /assets/blog/graph-symmetry/cover.jpg
---
```

最重要的是：两份文件的 `pair_id` 必须完全相同。网站据此自动配对，并在列表中显示为：

```text
English title（中文标题）
```

首页 Blog 栏目按日期仅显示最新 4 篇，`All blogs >>` 进入 `/blog/` 完整列表页，完整页通过 `<< Back to homepage` 返回首页 Blog 栏目。进入文章后，可通过 `English / 中文` 按钮切换语言。若暂时只上传英文文件，文章仍会正常显示，只是不出现中文标题和语言切换按钮。

### Blog 配图

每篇文章建立独立文件夹：

```text
assets/blog/graph-symmetry/
├── cover.jpg
├── figure-01.png
└── experiment.gif
```

在两份 Markdown 中使用同一个绝对路径：

```markdown
![Symmetric formation](/assets/blog/graph-symmetry/figure-01.png)
```

建议：普通图片使用 JPG/WebP；需要透明背景的图使用 PNG；单张图片尽量小于 1 MB。

## Teaching：按课程维护视频和讲义

Teaching 每一个 Markdown 表示一项课程资源或一组视频。文件放在 `_teaching/`：

```text
_teaching/automatic-control-root-locus.md
_teaching/automatic-control-frequency-domain.md
```

复制 `templates/teaching.md`，并填写：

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

这里写本节课程的简介。
```

### Teaching 自动功能

- 首页 Teaching 当前只筛选并完整展示 `Automatic Control Theory`，不显示搜索框或折叠区域。
- `course` 相同的 Markdown 会自动归到同一课程下；名称必须保持完全一致。
- 搜索框会同时搜索课程名、视频标题和 `topics`。
- 填写 `youtube_url` 后显示 YouTube 按钮。
- 填写 `bilibili_url` 后显示 Bilibili 按钮。
- 填写 `materials_url` 后显示 GitHub Materials 按钮。
- 某个平台尚未上传时，删除或留空对应字段，按钮会自动隐藏。

讲义继续存放在 GitHub 仓库（如 `Control-Theory-Slides`），本网站只维护链接，避免重复上传大文件。

## 更新个人资料、头像和 CV

- 个人资料和社交链接：`_config.yml`
- 头像：替换 `assets/img/avatar.JPG`，文件名保持不变
- CV：替换 `assets/files/cv.pdf`，文件名保持不变
- 浏览器标签页名称：`_config.yml` 中的 `site_name`

## 发布前检查

1. YAML 的 `---` 开头和结尾不能删除。
2. 英文/中文 Blog 的 `pair_id` 必须相同。
3. URL 必须以 `https://` 开头。
4. 文件名使用英文小写、数字和连字符，避免空格。
5. 提交到 `main` 后，在 GitHub Actions 中确认 Pages 构建成功。

