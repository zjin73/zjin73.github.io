# 网站维护说明

本网站部署于 **GitHub Pages（Jekyll + Bootstrap 5）**。整体框架、样式与加载性能架构已定型，**日常维护只需修改少量内容文件**（如首页 `index.md` / `_includes/about.md`、`_data/*.yml`、`_blog_en/` / `_blog_zh/`、`_teaching/` 及 `assets/` 图片），通常无需改动 `_layouts/` 与 CSS。

## 日常高频维护速查

| 更新场景 | 直接修改的文件 | 说明 |
| --- | --- | --- |
| 首页简介正文与结构 | `_includes/about.md`、`index.md` | 绝大多数首页正文增改只需维护 `_includes/about.md`（或调整 `index.md` 模块顺序） |
| 首页 News 动态 | `_data/news.yml` | 按倒序放置最新 3 条动态 |
| Moments 时间线瞬间 | `_data/moments.yml`、`assets/moments/` | 按倒序新增条目，图片推荐转 `<= 1200px` 的 `.webp` 后放入 `assets/moments/` |
| 论文与报告清单 | `_data/publications.yml`、`_includes/presentations.md` | 自动按年份降序分组展示 |
| 在线课程与教学经历 | `_teaching/*.md`、`_includes/teaching.html` | 可复制 `templates/teaching.md` 新增课程 |
| 中英双语博客 | `_blog_en/*.md`、`_blog_zh/*.md` | 两端保持一致的 `pair_id`，配图放入 `assets/blog/<slug>/` |
| 个人资料 / 外链 / 开关 | `_config.yml` | 修改标题、邮箱、各平台链接及动效开关（`enable_motion`、`enable_topology_bg`） |

## 架构与目录概览

```text
_config.yml                      站点配置、链接与动效开关
index.md                         首页中栏内容装配（About me + News）
_data/
├── news.yml                     首页 News 动态数据
├── publications.yml             论文清单数据
└── moments.yml                  Moments 时间线图文数据（按日期降序）
_includes/
├── navigation.html              吸顶黑灰导航栏（About me ⌄ | Research ⌄ | Teaching ⌄ | Blog | Open Source | More ⌄）
├── section-nav.html             Research / Teaching 内部二级切换栏
├── sidebar.html                 首页左侧栏（上半身圆形肖像 + 核心引言）
├── right-rail.html              首页右侧栏（SysID 波形示意图、Explore 指引、Link 平台链接）
├── profile-links.html           跨平台图标外链（首页右栏、Bio 底部共用）
├── about.md                     About me 简介正文
├── news.html                    News 渲染模板
├── publications.md              Publication 按年份分组渲染模板
├── presentations.md             Talks & Posters 按年份分组内容
├── education.html               Education 记录
├── experience.html              Experience 记录
├── teaching.html                Teaching Experience 记录
├── open-source.md               Open Source 项目列表
└── pdf-href.html                站内 PDF 打开辅助（附加 #view=Fit）
pages/
├── bio.html                     /bio/（童年照、Current State、传记、Education、Experience、外链）
├── research.html                /research/（跳转/聚合导航）
├── publications.html            /research/publications/
├── talks.html                   /research/talks/
├── research-themes.html         /research/themes/（旧专题页源码留存）
├── legacy-themes.html           /research/themes/ 历史兼容跳转
├── teaching.html                /teaching/
├── courses.html                 /teaching/courses/
├── teaching-experience.html     /teaching/experience/
├── blog.html                    /blog/（含 Substack 订阅引导）
├── open-source.html             /workspace/
└── moments.html                 /moments/（倒序时间线展示 + 研究仿真示例）
_layouts/
├── homepage.html                公共外框（含异步外链字体、按需加载 CSS 与吸顶导航脚本）
└── blog-post.html               双语博客正文模板（English / 中文切换 + 上下篇）
```

## 性能优化与图片规范（保持秒开）

- **避免大体积原图**：所有新配图建议转为 `.webp`（照片最大边不超过 `1200px`，动态仿真图使用动态 `.webp` 替代大体积 `.gif`），单张配图控制在 `100 KB` 以内；`<img>` 标签务必带上 `width`、`height` 与 `loading="lazy" decoding="async"`（首屏头像保持 `fetchpriority="high"`）。
- **外部字体与非首屏样式**：`_layouts/homepage.html` 已配置 Google Fonts 与 FontAwesome 异步加载（不阻塞首屏渲染），移除了未使用的 `academicons` 外链，且仅在 `/research/` 与 `/teaching/` 按需加载 `publications.css`。
- **Publication 字段参考**：`_data/publications.yml` 支持 `title`、`authors`、`conference_short`、`conference`、`year`、`image`、`notes`（红字）、`arxiv`、`pdf`、`code`、`page`、`doi`、`dataset`、`demo`、`supplement`、`slides`、`poster`、`bibtex`、`youtube`、`bilibili`；缺省字段自动隐藏按钮。
