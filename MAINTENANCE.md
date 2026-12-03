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
- Open source：编辑 `_includes/open-source.md`
- News：编辑 `_data/news.yml`，最新内容放在最上方

News 显示在首页 `About me` 与 `Publication` 之间；左侧个人栏的地区（`location`）和快捷跳转（`quick_links`）直接在 `_config.yml` 中修改即可，无需改动 HTML/CSS。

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

进入文章后，可通过 `English / 中文` 按钮切换语言。若暂时只上传英文文件，文章仍会正常显示，只是不出现中文标题和语言切换按钮。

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
