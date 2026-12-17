# 个人学术网站：详细中文维护手册

> 本手册为 [MAINTENANCE.md](MAINTENANCE.md) 的详细补充说明，完全对应当前最新仓库结构与视觉设计。  
> 日常维护仅需修改 `_config.yml`、`_data/`、`_includes/`、`_blog_en/`、`_blog_zh/`、`_teaching/` 和 `assets/` 资源；推送至 `main` 分支后 GitHub Actions 将自动构建上线。

---

## 1. 技术栈与核心设计

- **构建平台**：GitHub Pages（Jekyll 3.x + Bootstrap 5.3.8 CDN + Font Awesome 6.7.2）
- **核心样式分层**（均位于 `assets/css/`，由 `_layouts/homepage.html` 引入）：
  1. `layout.css`：顶栏导航、桌面端 `18%` 吸顶左栏（`#sidebar`）+ `71.1%` 紧邻主栏（`.home-main-col`）、响应式单栏回退及深色模式基础框架。
  2. `typography.css`：`PingFang SC` `15px` 紧凑正文尺度、`#0047AB` 统一蓝主色、`h2[id]` 分段单底线、实心圆点列表及 `Education / Experience` 紧凑双行排版。
  3. `publications.css`：论文列表、会议蓝色徽章、缩略图投影以及红色状态提示（`.notes`）。
  4. `components.css`：三栏半高入口卡片（`.about-stage-grid`）、黑白方框资源按钮（`.presentation-link`）、单行邮箱复制按钮及博客/开源子页面样式。
  5. `motion.css`：滚动渐显动画（由 `_config.yml` 中 `enable_motion` 控制）。

---

## 2. 完整目录总览

```text
.
├── _config.yml                  # 站点标题 (Zhiheng Jin’s Homepage)、个人链接与开关
├── index.md                     # 首页装配文件
├── pages/
│   ├── blog.html                # /blog/ 博客列表页
│   └── open-source.html         # /workspace/ ("Open Source" 页面，含课程搜索与 Projects)
├── _includes/
│   ├── navigation.html          # 顶部导航栏 (Homepage | Open Source | Blog | CV / Resume)
│   ├── sidebar.html             # 左侧吸顶信息栏
│   ├── about.md                 # About Me 正文
│   ├── about-highlights.html    # 3 个快捷卡片 + 分享引导语 + 合作邀约行
│   ├── publications.md          # Publication 列表渲染模板
│   ├── presentations.md         # Presentations 条目
│   ├── education.html           # Education 条目
│   ├── experience.html          # Experience 条目
│   ├── open-source.md           # Open Source 页面内 Projects 列表
│   ├── research-interests.md    # 侧栏研究方向
│   └── pdf-href.html            # 站内 PDF 原生打开 (#view=Fit)
├── _layouts/
│   ├── homepage.html            # 通用外框、样式/脚本引用及邮箱复制脚本
│   └── blog-post.html           # 双语博客正文布局与上下篇导航
├── _data/
│   └── publications.yml         # 论文条目数据源
├── _blog_en/                    # 英文博客文章
├── _blog_zh/                    # 中文配对博客文章
├── _teaching/                   # 在线课程数据（Automatic Control Theory）
├── assets/
│   ├── css/                     # layout.css / typography.css / publications.css / components.css / motion.css
│   ├── js/                      # favicon-switcher.js / teaching.js / topology.js
│   ├── files/                   # cv.pdf
│   ├── img/                     # 头像 avatar.JPG (400×400 1:1)、SVG 图标及论文/课程配图
│   ├── blog/                    # 博客配图目录
│   ├── presentations/           # Slides 与 Poster 文件
│   ├── publications/            # 论文 PDF 与补充材料目录
│   └── teaching/                # 课程讲义 notes.pdf
└── templates/                   # blog-en.md / blog-zh.md / teaching.md 模板
```

---

## 3. 安全维护规范

1. **只改内容文件**：日常更新优先修改 `_includes/`、`_data/`、`_blog_en/`、`_blog_zh/`、`_teaching/`。
2. **保持静态缓存版本号同步**：若修改了 `assets/css/` 下任意 CSS 文件或替换 `assets/img/avatar.JPG`，请同步递增 `_layouts/homepage.html` 或 `_includes/sidebar.html` 中对应文件后的 `?v=` 查询参数，避免 CDN 缓存旧文件。
3. **保留 Jekyll Front Matter**：`_blog_en/`、`_blog_zh/`、`_teaching/`、`pages/` 与 `index.md` 顶部的 `--- ... ---` 不可删除。
4. **文件名规范**：资源文件名尽量使用小写字母、数字和连字符，避免空格与中文路径。

---

## 4. 各模块操作指南

### 4.1 侧栏与个人资料
- 标题（`<title>`）、姓名、邮箱、地区及外链地址在 `_config.yml` 修改。
- 左侧身份描述、学校链接以及当前展示的 5 个社交按钮（`GitHub`、`LinkedIn`、`X`、`Substack`、`YouTube`）在 `_includes/sidebar.html` 维护；`Research Interests` 关键词在 `_includes/research-interests.md` 维护。
- 更换头像时，先将照片按 `1:1` 正方形裁剪（建议 `400×400` 以上、面部居中），覆盖 `assets/img/avatar.JPG`，并更新 `_includes/sidebar.html` 中 `avatar.JPG?v=...` 版本号。

### 4.2 首页模块（`index.md` + `_includes/`）
首页当前按顺序由以下文件拼接：
1. `About Me`：`_includes/about.md`（简介） + `_includes/about-highlights.html`（3 张双行入口卡片、分享引导与合作尾行）。
2. `Publication`：`_includes/publications.md` 自动读取 `_data/publications.yml`。
3. `Presentations`：`_includes/presentations.md`，资源链接统一使用 `class="presentation-link"`（黑字黑框白底）。
4. `Education`：`_includes/education.html`（每项两行：学位+时间、学校·地点）。
5. `Experience`：`_includes/experience.html`（每项两行：职位+时间、机构·地点或简述+行内 `Note` 按钮）。

### 4.3 Open Source 页面（`pages/open-source.html`）
- 页面路由保持 `/workspace/`（兼容卡片与外部书签跳转），导航栏显示为 **Open Source**，页面标题为 `Open Source`。
- 上半部分 `Online Courses` 自动读取 `_teaching/` 中 `course: Automatic Control Theory` 的文章，支持 `assets/js/teaching.js` 实时搜索过滤，并展示 `YouTube`、`Materials`、`Notes` 按钮。
- 下半部分 `Projects` 渲染 `_includes/open-source.md` 中的开源项目条目（`AI Agents & Control`、`Robotics`、`Courseware`）。

### 4.4 双语博客（`_blog_en/` + `_blog_zh/`）
- 使用 `templates/blog-en.md` 与 `templates/blog-zh.md` 创建一对文章，确保两份文件头部 `pair_id` 完全相同。
- `_layouts/blog-post.html` 会自动匹配同 `pair_id` 的中英文内容，生成 `English / 中文` 切换按钮以及上下篇翻页卡片；`/blog/` 列表页由 `pages/blog.html` 按日期倒序自动生成。

### 4.5 动效与背景开关（`_config.yml`）
- `enable_motion: true`：启用或关闭页面元素滚动渐显（`assets/css/motion.css`）。
- `enable_topology_bg: false`：设为 `true` 可重新开启背景拓扑连线粒子画布（`assets/js/topology.js`）。
