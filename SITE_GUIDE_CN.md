# Zhiheng Jin 个人主页维护指南

适用于当前 Jekyll 三栏主页和独立子页。正式站点为 [zjin73.github.io](https://zjin73.github.io/)，仓库为 [zjin73/zjin73.github.io](https://github.com/zjin73/zjin73.github.io)。旧说明保留。遇到描述不符时，先查看本指南和实际渲染代码。

## 1. 每次更新的顺序

1. 查看 main 的最新提交和当前线上页面，记录此次需要改变的内容、目标 URL 和不应变化的部分。确认本地没有会被覆盖的编辑。
2. 在下表找实际数据源。按相邻记录填写，不要复制网站生成的 HTML。需要图片或附件时把资源和引用放在同一提交。文件名大小写必须完全一致。
3. 运行第 5 节的检查，确认变更范围。只改内容时无需编辑 CSS、布局、导航或构建配置。
4. 已获发布授权时，将核对过的改动提交到 main。检查 GitHub → Actions 中同一 SHA 的 Pages 构建、部署结果，再打开目标页面验证。连续提交时旧任务可能取消，应以最终 SHA 为准。

## 2. 内容入口

| 目标 | 编辑位置 | 影响与注意事项 |
| --- | --- | --- |
| 姓名、职位、学校、城市、邮箱、头像及平台 | `_config.yml` | 首页和 Bio 共用 `title`（英文名）和 `name_zh`（中文名）。`site_name` 统一控制左上角首页链接与浏览器标签页站名。仅首页底部显示合作与联系邀请，不指定读者身份，前面不加横线。在 `_layouts/homepage.html` 维护，get in touch 链接到 `site.email`。Biography 会把职位中的第一个 ` in ` 换成间隔点，删去学校末尾的 ` (NUAA)`。新格式要复查这两处过滤器。 |
| 首页 About me | `_includes/about.md` | 由 `index.md` 捕获后 markdownify。职位、学校等自然语言内容不会随着配置自动改写，换单位时同步核对。 |
| 首页 News | `_data/news.yml` | 文件从新到旧排列，`_includes/news.html` 只取前三条，不自动排序。必填 date、title，可选 display_date。在 title 内放链接使用现有 HTML 写法。 |
| 个人栏、框图、引言 | `_includes/sidebar.html` 输出照片和联系方式，五个图标在 `_includes/home-profile.html`。`_includes/right-rail.html` 输出框图与四项资源，引言在 `_includes/home-quotes.html`。 | 只换框图就只改 SVG。保留引言的 title、aria-label 和署名前的 `—&nbsp;`。邮箱复制依赖 `.copy-email-btn`、`data-email`、`.email-text`、`.copy-icon`。 |
| Biography 联系平台 | `pages/bio.html` 的 Other Ways to Reach Me 调用 `_includes/profile-links.html`，URL 统一在 `_config.yml`。 | network 为 GitHub、LinkedIn、X，writing 为 Substack、知乎、小红书，video 为 YouTube、Bilibili。保留 #another-side。通讯订阅用 substack_publication，个人主页用 substack。 |
| Biography | `pages/bio.html`、`_includes/education.html`、`_includes/experience.html` | `hero_title: Bio` 在照片上方显示居中的大标题，保留 `title: Biography` 和 `page_class: bio-page`，不设置 `hide_hero`。资料区保留 `#profile` 锚点，不显示 Profile 小标题。`.inner-page.bio-page` 的顶部内边距保留原来一行小标题的高度。照片右侧先显示中英文姓名，再列出四行资料。窄屏时姓名在照片下居中。之后依次是传记、教育、实习、社交汇总。教育和实习共用日期列，保持日期、标题、机构与地点分行。 |
| Publications | `_data/publications.yml` 下的 `main` | 见第 3 节。模板为 `_includes/publications.md`。状态只用站主提供的原文。 |
| Talks & Posters | `_includes/presentations.md` | 按年份手工倒序，复制同年 li。新年份用现有 `talks-YYYY` 标题和列表，会议、日期和城市按当前换行。 |
| Online Courses | `_teaching/*.md` | 只收个人公开课，模板 `templates/teaching.md`。下方有筛选细节。 |
| Teaching Experience | `_includes/teaching.html` | 学校助教、辅导记录，不进课程搜索，也不与实习混放。 |
| Blog | `_blog_en/*.md` 和 `_blog_zh/*.md` | 成对维护，见第 3 节。Substack 订阅地址是 `substack_publication`，个人档案是 `substack`，不要互换。 |
| Open Source | `_includes/open-source.md` | 保留 Markdown 三级分类标题、标题前后空行、每个项目单独的列表项及原有星数图片。页面入口是 `/workspace/`。 |
| Moments | `_data/moments.yml`、`assets/moments/` | 每天一个条目，同日照片放同一 photos 列表。按 date 倒序，display_date 只控制显示。未登记的目录图片会追加到末尾。 |
| CV、导航和旧路径 | `assets/files/cv.pdf`、`_includes/navigation.html`、`_includes/section-nav.html` | 保留 More 下的 Moments 和 CV。站内 PDF 使用 `_includes/pdf-href.html` 生成 Fit 视图，不要自己再加第二个片段。 |

## 3. 容易出现“已上传却没显示”的地方

### 论文、报告和附件

只上传文件不会生成论文或报告条目。下例演示字段，不能把示例数据当作真实成果发布。

```yaml
# 在已有 main 列表下插入一项，不重复写 main
  - title: "Paper title"
    year: 2026
    authors: "<strong>Zhiheng Jin</strong>, Coauthor"
    conference_short: "Venue"
    conference: "Full venue name, 2026."
    pdf: /assets/publications/example/paper.pdf
    keywords: ["System identification", "Control"]
```

- 总是显式填四位 year。按年份倒序，同年按文件顺序。论文条目仅展示文字和资源，旧 image 字段和图片文件保留，新增论文无需配图。conference_short 已包含在刊名中时不重复展示。题名链接优先使用 pdf，其次 arxiv，最后 page。资源字段还有 code、doi、dataset、demo、supplement、slides、poster、bibtex、youtube、bilibili。DOI 用完整网址，keywords 写数组，notes 是论文状态。没有资源就省略该字段，空字符串也可能触发按钮。不要填写未经确认的状态。
- 报告资料放 `assets/presentations/活动目录/`，在对应 li 的 `.presentation-actions` 内复制现有链接，选择 Slides、Poster 或视频。外部视频直接用完整 URL。本地 PDF 使用 `{% include pdf-href.html url='/assets/presentations/example/slides.pdf' %}`。路径不要加两次 assets。未公开文件不要放在公开仓库。

### 双语 Blog

复制 `templates/blog-en.md`、`templates/blog-zh.md` 到对应集合。两个文件的标题、正文和标签可不同，pair_id 必须相同且各语言内唯一。推荐同一天，英文文件名使用稳定的英文短名。下面两段分别是两份文件的开头。

```yaml
---
title: "A note on identification"
pair_id: identification-note
date: 2026-12-24
summary: "Notes on fitting a dynamical model."
tags: [Control, Identification]
---
```

```yaml
---
title: "系统辨识随笔"
pair_id: identification-note
date: 2026-12-24
summary: "拟合动力学模型时的一些笔记。"
tags: [控制, 系统辨识]
---
```

英文集合生成 URL 和列表，中文集合只提供配对内容。中文单独上传不会出现，重复 pair_id 只会取第一条匹配项。英文文件改名可能改变已有链接。列表按英文 date 倒序，使用英文 summary，正文语言开关同步切换标签。模板中的 cover 当前不渲染。两种语言共享 `assets/blog/identification-note/`，正文用 `![图注](/assets/blog/identification-note/figure-01.png)`。不要把图片目录误当文章目录。

### 公开课和照片

- `pages/courses.html` 目前精确筛选 `course: Automatic Control Theory`。新增该课程讲次可直接用模板。开放其他课程是单独的功能调整，需要同步改筛选和检查脚本。搜索读取 course、title、topics，不搜正文。保留 `teaching_search: true`、搜索框 ID 及 data-search。period、image、badge 是展示项。youtube_url、materials_url、notes_url 控制单课按钮。频道链接在课程页导语中随文显示，读取 site.youtube 和 site.bilibili，图标和平台名保持同一行。Bilibili 目前是页面级频道入口，单填 bilibili_url 不会生成按钮。讲义放在 `assets/teaching/课程目录/`。
- Moments 的 date 用引号包住的 YYYY-MM-DD，title 必填，summary 可选。每个照片对象写 src、alt，可加 caption、width、height。src 从 `/assets/` 开始。单图保持原比例，多图按 4:3 预览，点击原图。不要为同一张照片改用大小写不同的路径。
- YAML 用空格缩进。标题里有冒号加空格或井号时用引号。Markdown 文件第一行应为三个短横线，前面不放 BOM 或空行。不要把其他网站的脚本或不可信 HTML 放进会直接渲染的字段。

## 4. 视觉基线与不能顺手改动的细节

保持原有学术主页的白底、细线、深色正文和蓝色标题。不要把内容重新分栏、改成面板或整组按钮，不要加重复导航。以下均为 CSS 像素，记录的是当前基准值，允许浏览器字体和子像素舍入差异。

| 区域 | 基准与行为 |
| --- | --- |
| 样式加载 | Bootstrap 之后按 layout.css → typography.css → publications.css（仅研究和教学）→ components.css 加载。四个链接均使用构建时间 css_version，后续不再手改各页版本号。禁止在单页添加 style 块去覆盖全站。 |
| 字体和颜色 | `assets/css/typography.css` 的 `--qw-*` 是通用变量。Lato 正文和标题，Merriweather 引言，中文使用系统字体。正文 #212121、强调 #111827、标题 #0249e1、首页正文及侧栏文字链接 #023ab4（实色下划线）、次级文字 #5c6570，红色保留给 News 和论文状态。深色模式使用同名变量。 |
| 全站主导航 | 首页、各栏目和文章共用 `_includes/navigation.html`，样式集中在 `assets/css/layout.css`。992px 起，导航高 56px，菜单 16px / 300，当前项 400，白底下分别用 64%、82% 的黑色。导航左侧显示 Homepage of Zhiheng Jin，点击返回 `/`，不加图标。桌面站名为 20px / 300，手机端为 15–18px，折叠按钮靠右。About me 下拉菜单第一项 Homepage 直达 `/`，第二项 Biography 进入 `/bio/`。下拉箭头、滚动时的黑底和折叠菜单全站一致。保留滚动条占位，避免短页和长页切换时导航横移。不要给主导航添加首页专属选择器。Biography 高亮 About me，文章高亮 Blog，Moments 高亮 More。研究和教学的下拉菜单均在主导航中维护。 |
| 首页 | 992px 起三栏，版心最大 1280px，左右内边距 32–56px，侧栏 156–180px，栏距 28–48px，中栏自适应。姓名居中，60px / 300，行高 66px，字距 2px，中文 0.78em。调整空间时保持字号不变。桌面姓名区上留白 42px、下留白 186px。页面未滚动时，导航高 56px，姓名行顶端距页面顶部 98px，照片与框图从 350px 处开始。照片与框图顶端对齐，最大宽均为 168px，中栏上内边距 8px。 |
| 首页栏内排版 | 桌面首条引言距头像下沿约 26px（16px 栏间距加 10px 顶部内边距），独立于右栏 Research 的位置。引言 Merriweather 斜体 15px，行高 1.65，间距 32px。署名 Lato 正体 14px，前距 8px，保留横线和下划线。中栏标题 19pt，正文 14pt，1120px 起简介两端对齐。右栏标题 22px，正文 15px。框图下方依次是 Contact、Link、Research、Teaching、Blog、Open Source。五个图标在桌面宽 152px 以内单行均布，基准为 19px。 |
| 框图 | SVG 的 viewBox 为 0 0 264 181，桌面最大宽 168px（约高 115px），小屏最大宽 196px，高度自适应。浅蓝底 #deebf7，主通道 #000000，支路 #005a9c，反馈 #c00000，深色单边框 #0c2836（圆角 22、线宽 4.6，均为 SVG 坐标单位）。顶部 Identification 的 Id 标红，两侧保留激励和响应。黑色 Control 通过无框的粗体 System（单个 SVG `text` 标签，字宽 101，不加图形或导线）指向输出。蓝色 Approximation 支路保持直角，与输出在比较节点相交。红色 Optimization 放在弧形返回路径中央。保持纯色平面风格，不加金边、阴影或铭牌。配色在 components.css 的 `.m-diagram-svg` 中，用 `color` 和 `--badge-*` 随明暗模式切换。标签用 `textLength` 限制宽度，更换文字时同步检查箭头和两侧间距。分别以 150px、168px、196px 预览，不改 Contact 的相对位置。 |
| 内页 | 普通版心 960px，Biography 外框 1020px，博客文章阅读宽度 780px。正文 16–18.67px、行高 1.667，文章英文 1.78、中文 1.84。块间距 24–36px，条目间距 16–24px。标题沿用层级。Publications 和 Talks & Posters 的大标题下直接展示正文，切换页面使用顶部 Research 菜单。仅 Teaching 在大标题下显示另一教学分页的文字链接，不加整行横线或重复导语。教学分页链接在 `_includes/section-nav.html` 中按顺序配对路径与名称。 |
| 图文与资源 | 论文按年份分组，在 `.paper-list` 下通栏显示题名、作者、刊名与状态、可选资源和关键词，条目用细线分隔。课程维持左图右文，图列 26%、最大 250px，预览比例 270∶168。按钮共享细边框、两像素圆角和键盘焦点。保留研究展示年份及讲义链接。Moments 仍是时间轴。 |
| 小屏 | 小于 992px 折叠导航。600–991px 照片与联系方式并排，资源和引言各自两列。小于 600px 首页单列，照片下居中显示邮箱和五个 44px 点击区，Contact 和 Link 标题仅向辅助技术提供。小于 360px 中文名单独成行。移动端正文 17px、引言 16px。小于 768px 个人资料与履历上下排列，640px 及以下课程图文和文章翻页按钮堆叠，520px 及以下个人资料字段居中。 |
| 路径 | `/research/`、`/teaching/` 默认去论文、课程，旧的 #presentations 和 #teaching-experience 分别转去报告和教学经历。`/research/themes/` 仅用于旧链接，自动转到 Publications。Research 菜单只保留 Publications 和 Talks。不要移除现有锚点或隐藏标题，它们用于兼容旧链接。 |

`_layouts/homepage.html` 按手机阅读和键盘顺序渲染。姓名后依次为照片、邮箱、社交图标、About me、News、框图、Research、Teaching、Blog、Open Source、四条引言。桌面通过 layout.css 的 grid-template-areas 分配位置。不要重复渲染社交图标或用 order 重排内容。

改样式时先查实际页面上生效的选择器。全站字号、颜色先改 typography.css，导航和外层布局改 layout.css，图文条目改 publications.css，栏目、侧栏、文章、时间轴和按钮改 components.css。不要通过添加更多 !important 掩盖层叠顺序问题。站点默认不启用拓扑背景，不要借更新内容开启它。

### 标题、短语与自然换行

- 普通正文使用 `--qw-body` 和 `--qw-leading`。标题和简短导语使用 `text-wrap: balance`，长正文使用 `pretty` 减少末行孤词。浏览器不支持时按正常词界换行。不要为某一台电脑的行宽插入硬换行、连续空格或给整段加 `nowrap`。
- Bio 的单位与地点分别放在 `.cv-entry-org` 和 `.cv-entry-loc`。两者之间留普通空格，分隔点由样式生成，900px 及以下地点另起一行。报告按 `.talk-title`、`.talk-event`（内含 `.talk-date`）、地点、`.presentation-actions` 的顺序填写。课程的 topics 仍用两侧有空格的 ` · ` 分隔。按钮直接放在资源行内，允许整颗按钮换行。
- 博客仍用原有的 `pair_id` 配对。列表、文章和前后篇链接均将英文标题与括号内的中文标题分行排版，中文使用 `lang="zh-CN"`。不要在 Markdown 的 title 字段里另加译名或换行。文章二级标题沿用首页蓝色标题样式，单篇导航链接自动用满可用宽度。
- 回归检查时留意长英文标题、中文标点、地点与月份、侧栏短链接、课程主题、按钮组和末行孤词。手机上正常换行优先于缩小文字，超长链接可以在词内断开。表格、代码等确实需要横向滚动时，仅在局部容器滚动。

## 5. 发布前后检查

在仓库根目录执行。已有 Python 3 和 PyYAML 可以跳过前两行。虚拟环境放在仓库外。以下示例适用于 macOS / Linux。

```sh
python3 -m venv ../zjin-site-check
../zjin-site-check/bin/python -m pip install PyYAML
../zjin-site-check/bin/python _checks/check_site.py
git diff --check
git status --short
```

已安装依赖也可直接运行 `python3 _checks/check_site.py`。脚本只读源码，检查基本页面标记、配对、日期顺序、资源路径和常见样式问题。ERROR 返回非零值，WARN 表示要核对是否符合意图。它不校验远程网址、完整 CSS 语法或浏览器布局。

有 Ruby 和 Bundler 时可以本地预览。不要为一次内容更新升级 Gemfile。

```sh
bundle install
bundle exec jekyll build --strict_front_matter
bundle exec jekyll serve
```

打开 `http://127.0.0.1:4000/`。改过 _config.yml 后重启服务。核对如下项目。

- 1440px 和 1024px 检查导航、下拉、图标、三栏及正文边界。991px 和 992px 重点看断点。390px 和 320px 下无横向滚动，长标题、中文、日期和链接不互相遮挡。深浅色分别检查对比度，Tab 键可以看见焦点。
- 首页检查邮箱可复制、三条以内的新闻、四句引言和四个署名。Biography 检查当前职位、学校链接、邮箱、两节履历及底部平台汇总。
- 研究页检查年份、通栏题名、状态、报告地点和附件。课程搜索各试一个存在的词和一个不存在的词，再清空。教学经历不混入课程。检查 Open Source 外链及 GitHub 图标。
- Blog 检查列表合并、语言切换、文章图片、前后篇和订阅地址。Moments 核对时间、图注、原图、重复项。More 下的 CV 仍应打开原 PDF。
- 如有 GitHub 推送权限并已获发布授权，只提交本次指定文件。核对 `git diff --cached`，禁止直接覆盖远程新增内容。Pages 部署成功后复查真实 URL。若样式没变，先核对部署 SHA、HTML 中的 CSS 查询参数、资源状态和大小写，再判断浏览器缓存。回退用单独的 revert 提交，避免强推。

## 6. 交给下一位 Agent

可直接使用下面的任务描述，替换方括号内的内容。

> 先读取 AGENTS.md 与 SITE_GUIDE_CN.md，对照仓库最新 main，更新[栏目和条目]。允许改动[数据、资源与页面范围]。保持其余内容、相对位置、URL、字体、颜色、交互和断点。运行现有检查并复核对应页面。[是否授权发布]。报告改动文件、提交、验证结果及未验证部分。
