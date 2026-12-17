# Zhiheng Jin’s Homepage

Source repository for [zjin73.github.io](https://zjin73.github.io/), built with Jekyll and Bootstrap 5 for GitHub Pages.

## Structure

```text
.
├── _config.yml                  # Identity, profile links, appearance toggles, collections
├── index.md                     # Homepage assembly (About Me + Highlights + Publications + Presentations + Education + Experience)
├── pages/
│   ├── blog.html                # /blog/ bilingual post index
│   └── open-source.html         # /workspace/ ("Open Source": Online Courses + Projects)
├── _includes/
│   ├── navigation.html          # Top navigation bar (Homepage | Open Source | Blog | CV / Resume)
│   ├── sidebar.html             # Sticky left profile sidebar (avatar, contact, links, research interests)
│   ├── about.md                 # About Me prose
│   ├── about-highlights.html    # Compact 3-card highlights + sharing & contact lines
│   ├── publications.md          # Publication list renderer (reads _data/publications.yml)
│   ├── presentations.md         # Conference presentations & posters
│   ├── education.html           # Education entries
│   ├── experience.html          # Internship & teaching experience entries
│   ├── open-source.md           # Open-source project listings rendered inside Open Source page
│   ├── research-interests.md    # Semicolon-separated interests in sidebar
│   └── pdf-href.html            # Native browser PDF viewer helper (#view=Fit)
├── _layouts/
│   ├── homepage.html            # Shared page shell & CSS/JS imports
│   └── blog-post.html           # Bilingual blog post template (English / 中文 toggle + post pager)
├── _data/
│   └── publications.yml         # Structured publication metadata
├── _blog_en/                    # English Markdown blog posts
├── _blog_zh/                    # Paired Chinese Markdown blog posts (matched via pair_id)
├── _teaching/                   # Online course entries (Automatic Control Theory)
├── assets/
│   ├── css/
│   │   ├── layout.css           # Navbar, sticky sidebar, responsive grid (18% / 71.1%), footer, dark mode
│   │   ├── typography.css       # PingFang SC 15px scale, #0047AB palette, section dividers, dot lists
│   │   ├── publications.css     # Publication cards, venue badges, teaser shadows, Under Review highlight
│   │   ├── components.css       # 3-card spotlight row, square white/black resource buttons, blog/subpage UI
│   │   └── motion.css           # Scroll reveal transitions (toggled by enable_motion)
│   ├── js/
│   │   ├── favicon-switcher.js  # Light/dark SVG favicon switcher
│   │   ├── teaching.js          # Client-side course filter on Open Source page
│   │   └── topology.js          # Optional background topology canvas (toggled by enable_topology_bg)
│   ├── files/                   # cv.pdf
│   ├── img/                     # 1:1 avatar.JPG, SVG favicons, paper teasers, course graphic
│   ├── blog/                    # Per-article image folders
│   ├── presentations/           # Slides & poster PDFs
│   ├── publications/            # Per-paper PDF/BibTeX folders
│   └── teaching/                # Course notes PDFs
├── templates/                   # Starter Markdown templates for blog & teaching entries
├── MAINTENANCE.md               # Quick maintenance guide (Chinese)
└── MAINTENANCE_DETAILED_CN.md   # Detailed maintenance manual (Chinese)
```

## Local Preview

```bash
bundle install
bundle exec jekyll serve
```
