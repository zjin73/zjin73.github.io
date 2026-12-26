# zjin73.github.io 维护约定

此文件适用于整个仓库。先读 [中文维护指南](SITE_GUIDE_CN.md)，再核对当前分支和将要修改的文件。站主本次明确要求优先。本仓库曾用过多种版式，旧 README 和两份旧维护文档保留作参考，不能据此恢复旧设计。

## 按任务选择文件

- 只更新信息时，先找数据文件、Markdown 或现有 include。沿用邻近条目，保留作者的拼写、年份、状态、原有链接和 DOM 顺序。不要在模板另抄一份数据。上传文件和注册展示记录通常是两步。
- 只更新样式时，保留页面路径、锚点、导航、集合、排序、移动端顺序和交互。禁止顺便调整文章、履历、研究结论、发表状态或外链。样式放进现有 CSS，新增局部样式用页面类限定。
- 全站主导航共用 `_includes/navigation.html` 与 `assets/css/layout.css` 的 `#navbar` 样式，首页、内页和博客文章保持同一套尺寸、颜色、箭头及交互。不要把导航样式限定到首页三栏。About me 下依次为 Homepage（返回 `/`）和 Biography，Moments 归入 More。
- 首页桌面端左栏为照片和四条引言。中间是 About me 和 News。右栏为系统辨识框图、Contact 与可复制邮箱、Link（LinkedIn、X、GitHub、Substack、YouTube 单行排列）、Research、Teaching、Blog、Open Source。桌面版心最大 1280px，侧栏 156–180px，照片和框图顶端对齐。英文姓名 60px / 300，字距 2px。桌面姓名区上留 42px、下留 186px，姓名行顶端距页面顶部 98px，手机端独立设置。标题蓝 #0249E1 与正文链接蓝 #023AB4 分开。导航栏左侧显示 `_config.yml` 中的 `site_name` 并链接到首页，不加图标，保留 favicon。
- 首页按手机阅读顺序输出，依次是 `_includes/sidebar.html`（照片、邮箱和社交链接）、正文（About me 和 News）、`_includes/right-rail.html`（框图与资源）、`_includes/home-quotes.html`（引言）。小于 600px 单列，600–991px 按组并排，992px 起按命名网格区排三栏。禁止用 order 调换阅读顺序或复制节点。
- Biography 页用共享内页标题样式在照片上方居中显示 Bio，导航和浏览器标签仍用 Biography。保留 #profile 锚点和照片上方的留白，不显示 Profile 小标题。中英文姓名与首页共用 title 和 name_zh，放在职位上方，手机端在照片下居中。Other Ways to Reach Me 按 network、writing、video 展示八个平台，保留 #another-side。仅首页底部显示面向所有人的合作、答疑及联系邀请，不加分隔线，get in touch 使用 site.email。桌面照片下至首条引言约 26px，不与右栏 Research 强制对齐。
- 系统辨识勋章保持 264×181 的 SVG 坐标和桌面最大宽 168px。浅蓝底、深色圆角单边框，颜色随深色模式切换。顶部保留激励波形、Identification（Id 标红）与响应波形。保留 Control 主通道、无框粗体纯文字 System（不加输电塔和导线）、蓝色 Approximation 直角支路、比较节点与红色 Optimization 弧形反馈回路。保持扁平线图，不添加金边、铭牌、渐变或投影。
- Research 只保留 Publications 和 Talks & Posters，默认打开 Publications。旧地址 /research/themes/ 只跳转到论文页。Research、Teaching 和 Open Source 大标题下不设分页跳转，切换页面使用顶部导航。保留正文中的课程视频、讲义和 GitHub 链接。
- Publications 按年倒序、同年按数据顺序，采用纯文字通栏。保留状态与资源，不显示论文配图或预留图列。课程仍为左图右文。
- 保留子页结构、课程与教学经历的区别、英文文章与中文配对方式、分类年份和已有跳转。除非任务明确改变设计，勿增加首页快捷导航、卡片或新的框架、字体、图标库。
- 内页沿用首页蓝色标题与正文变量。标题和导语均衡换行，段落减少孤词，短日期与按钮保持完整。双语标题分行，履历地点在窄屏单列。按 SITE_GUIDE_CN.md 第 4 节的示例维护，不为特定屏宽在文案中硬断行。
- 四条引言用 Merriweather 斜体，署名用 Lato 正体，均靠左，署名前用长横线和不换行空格。保留出处链接、title 和 aria-label 中的归属限定。不要把相关论述改写成已确认的逐字引文。

## 合并前

1. 从当前 main 开始，查看未提交的改动。只改本次需要的文件。不要强推、整库替换或重置站主的新提交。
2. 有 Python 和 PyYAML 时执行 `python3 _checks/check_site.py`。有 Ruby 环境时运行 `bundle exec jekyll build --strict_front_matter`。无本地环境时核对源文件，发布后检查 Pages 构建与实际页面，说明未执行的检查。
3. 对照指南检查 1440、1024、390、320 像素下的排版和键盘焦点。视觉任务额外核对 991/992 像素、浅色和深色。实际验证哪些就报告哪些。
4. 有发布授权才推送。提交前复查分支头，发生冲突时在最新内容上重做最小改动。检查与最终提交 SHA 对应的 Pages 任务。核对线上内容后报告改动、链接和限制。
5. 站主明确调整以上约定时，同步更新指南、此文件与受影响的检查项，勿为消除报错而删掉测试。
