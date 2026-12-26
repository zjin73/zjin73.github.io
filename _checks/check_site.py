"""Run from the repository root: python3 _checks/check_site.py (requires PyYAML)."""
from pathlib import Path
import re
import sys
import xml.etree.ElementTree as ET
import yaml

errors = []
warnings = []

def read(path):
    return Path(path).read_text(encoding="utf-8")

def check(ok, message):
    if not ok:
        errors.append(message)

def asset(value, source):
    if not value or "://" in str(value):
        return
    name = str(value).split("#")[0].split("?")[0].lstrip("/")
    check(Path(name).is_file(), f"{source}: missing file {name}")

def front(path):
    parts = read(path).split("---", 2)
    if len(parts) != 3 or parts[0].strip():
        errors.append(f"{path}: missing YAML front matter")
        return {}
    return yaml.safe_load(parts[1]) or {}

def collection(folder):
    return sorted(Path(folder).glob("*.md"))

config = yaml.safe_load(read("_config.yml"))
for key in ("avatar", "cv_link", "favicon", "favicon_dark"):
    asset(config.get(key), key)
for key in ("linkedin", "github_link", "youtube", "email"):
    check(config.get(key), f"_config.yml: missing {key}")

pairs = {}
for lang in ("en", "zh"):
    index = {}
    for path in collection("_blog_" + lang):
        meta = front(path)
        if meta.get("published") is False:
            continue
        key = meta.get("pair_id")
        check(isinstance(key, str) and key.strip(), f"{path}: missing string pair_id")
        check(key not in index, f"{path}: duplicate pair_id {key}")
        check(meta.get("title") and meta.get("date"), f"{path}: title or date missing")
        index[key] = str(meta.get("date"))
        for img in re.findall(r"!\[[^\]]*\]\((/assets/[^)]+)\)", read(path)):
            asset(img, path)
    pairs[lang] = index
for key in pairs["zh"].keys() - pairs["en"].keys():
    errors.append(f"{key}: Chinese post has no English entry")
for key in pairs["en"]:
    if key not in pairs["zh"]:
        warnings.append(f"{key}: English only")
    elif pairs["en"][key] != pairs["zh"][key]:
        warnings.append(f"{key}: different dates")

for path in collection("_teaching"):
    lesson = front(path)
    if lesson.get("published") is False:
        continue
    check(lesson.get("title") and lesson.get("course"), f"{path}: missing course or title")
    if lesson.get("course") != "Automatic Control Theory":
        warnings.append(f"{path}: excluded by the current course filter")
    for key in ("image", "notes_url", "materials_url"):
        asset(lesson.get(key), path)

news = yaml.safe_load(read("_data/news.yml")) or []
dates = [str(row.get("date", "")) for row in news]
check(dates == sorted(dates, reverse=True), "News must be ordered newest first")
check(all(dates), "News entry without a date")
papers = yaml.safe_load(read("_data/publications.yml"))["main"] or []
for item in papers:
    check(item.get("title") and item.get("year"), "Publication without title or year")
    for key in ("pdf", "supplement", "slides", "poster", "bibtex"):
        asset(item.get(key), item.get("title"))
paper_template = read("_includes/publications.md")
check("group_by_exp" in paper_template and "paper.year" in paper_template
      and "| sort: 'name' | reverse" in paper_template,
      "Group publications by year, newest first")
check("paper-list" in paper_template and "link.image" not in paper_template
      and "<img" not in paper_template and "col-sm-" not in paper_template,
      "Use the full text width for papers, without a thumbnail column")
moments = yaml.safe_load(read("_data/moments.yml")) or []
seen = set()
for item in moments:
    date = str(item.get("date", ""))
    check(date and date not in seen, f"Moments: missing or repeated date {date}")
    seen.add(date)
    for photo in item.get("photos") or []:
        asset(photo.get("src"), date)
for path in ("_includes/presentations.md", "_includes/teaching.html", "_data/news.yml"):
    for url in re.findall(r"""['"](/assets/[^'"]+)['"]""", read(path)):
        asset(url, path)

layout = read("_layouts/homepage.html")
check(layout.count("?v={{ css_version }}") == 4, "Check the four CSS version references")
check("m-grid-3col" in layout and "include right-rail.html" in layout, "Homepage layout changed")
check(0 <= layout.find("include sidebar.html") < layout.find("main-column m-center-col")
      < layout.find("include right-rail.html") < layout.find("include home-quotes.html"),
      "Keep the mobile sequence: portrait and contact, text, badge and resources, quotes")
profile = read("_includes/sidebar.html")
badge = read("_includes/right-rail.html")
check(0 <= profile.find('class="headshot"') < profile.find("copy-email-btn")
      < profile.find("<h2>Link</h2>") < profile.find("include home-profile.html")
      and profile.count("include home-profile.html") == 1, "Check portrait, Contact and Link order")
check(0 <= badge.find('class="m-diagram-box"') < badge.find("<h2>Research</h2>")
      < badge.find("<h2>Teaching</h2>") < badge.find("<h2>Blog</h2>") < badge.find("<h2>Open Source</h2>"),
      "Check the diagram and resource order")
check('href="mailto:{{ site.email | escape }}"' in layout and 'class="site-footnote"' in layout,
      "Keep the contact invitation and email link")
check(layout.count('class="site-footnote"') == 1 and
      re.search(r"""{% if page.url == '/' %}\s*<footer[^>]*>[^{}]*site-footnote.*?</footer>\s*{% endif %}""", layout, re.S),
      "The contact invitation belongs only on the homepage")
legacy = read("pages/research-themes.html")
check(front("pages/research-themes.html").get("permalink") == "/research/themes/" and
      sum("permalink: /research/themes/" in read(p) for p in Path("pages").glob("*.html")) == 1
      and 'http-equiv="refresh"' in legacy and "/research/publications/" in legacy,
      "Redirect the former research themes URL to Publications")
navigation = read("_includes/navigation.html")
banner = re.search(r"<header\b.*?</header>", layout, re.S)
check(banner and "section-nav" not in layout and "<a " not in banner.group(),
      "Keep subpage links out of the title banner")
workspace_intro = read("pages/open-source.html").split("</p>", 1)[0]
check("/teaching/" not in workspace_intro and "/research/" not in workspace_intro,
      "Keep the Open Source introduction free of cross-links")
for source in (navigation, badge):
    check("/research/themes/" not in source and "/research/publications/" in source
          and "/research/talks/" in source, "Keep Publications and Talks & Posters in Research")
check(">Talks &amp; Posters</a>" in navigation and front("pages/talks.html").get("title") == "Talks & Posters",
      "Match the Talks & Posters menu label to the page title")
check("/teaching/courses/" in navigation and "/teaching/experience/" in navigation,
      "Keep both teaching destinations in the main menu")
bio = read("pages/bio.html")
bio_meta = front("pages/bio.html")
check(bio_meta.get("hero_title") == "Bio" and not bio_meta.get("hide_hero")
      and bio_meta.get("title") == "Biography", "Keep the Bio heading and Biography page title")
profiles = read("_includes/profile-links.html")
check('<section id="profile"' in bio and '>Profile</h2>' not in bio,
      "Keep the profile anchor without a separate heading")
check(0 <= bio.find('id="profile"') < bio.find('class="bio-profile-name"') < bio.find("site.position")
      and all("site.title" in src and "site.name_zh" in src for src in (layout, bio))
      and config.get("name_zh"), "Check the Profile name and its shared Chinese spelling")
check('id="another-side"' in bio and all(f'profile-links.html group="{name}"' in bio
      for name in ("network", "writing", "video")), "Check Biography contact groups")
for key in ("github_link", "linkedin", "x_link", "substack", "zhihu", "xiaohongshu", "youtube", "bilibili"):
    check(config.get(key) and "site." + key in profiles, f"Missing Biography platform: {key}")
# SVG labels can contain differently coloured tspans. Check their combined text.
svg = ET.fromstring(re.search(r"<svg\b.*?</svg>", badge, re.S)[0])
nodes = {node.get("id"): node for node in svg.iter() if "id" in node.attrib}
check(len(svg.findall(".//rect")) == 1 and "crest-frame" in nodes
      and nodes["crest-frame"].get("rx") == "22"
      and not any(node.tag in {"filter", "linearGradient", "radialGradient"} for node in svg.iter()),
      "Keep one rounded flat badge without shadows, plaques or gradients")
check(any(label.text == "System" and len(label) == 0 for label in svg.iter("text"))
      and "system-wordmark" not in nodes,
      "Keep System as plain text without transmission-line artwork")
check({"excitation", "response", "comparator"} <= nodes.keys(),
      "Preserve stimulus, response and the mismatch comparator")
check("model-branch" in nodes and re.fullmatch(r"M[\d.]+ [\d.]+V[\d.]+H[\d.]+",
      nodes["model-branch"].get("d", "")), "Keep the right-angle model input")
check("error-feedback" in nodes and nodes["error-feedback"].get("d", "").count("Q") == 2
      and nodes["error-feedback"].get("stroke") == "var(--badge-red)",
      "Keep the two curved red feedback segments around Optimization")
check(svg.get("viewBox") == "0 0 264 181"
      and sorted("".join(label.itertext()) for label in svg.iter("text")) ==
      ["Approximation", "Control", "Identification", "Optimization", "System"],
      "Check badge dimensions and labels")
home_css = read("assets/css/components.css")
layout_css = read("assets/css/layout.css")
check(bool(config.get("site_name")) and "navbar-brand" in navigation
      and """href="{{ '/' | relative_url }}">{{ site.site_name | escape }}</a>""" in navigation,
      "Use the configured site name as the navbar home link")
check(0 <= navigation.find("""href="{{ '/' | relative_url }}">Homepage</a>""")
      < navigation.find(">Biography</a>"), "Check the About me submenu order")
check(layout.count("{% include navigation.html %}") == 1
      and "#navbar nav.navbar .nav-link" in layout_css
      and not re.search(r"body:has\(\.m-grid-3col\)\s+(?:#navbar|nav\.navbar|\.m-nav-|\.m-brand)",
                        layout_css + home_css),
      "Keep the primary navigation shared across the homepage, sections and blog posts")
check("font-size: 60px" in layout_css and "letter-spacing: 2px" in layout_css
      and "padding-block: 42px 186px;" in layout_css,
      "Keep the desktop name at 60px with 42px above and 186px below")
check("max-width: 1280px" in layout_css and "font-size: 14pt" in home_css
      and "var(--rail) minmax(0, 1fr) var(--rail)" in layout_css
      and all(row in layout_css for row in ('"portrait main badge"', '"portrait main contact"', '"quotes   main contact"',
                                         '"quotes   main resources"')),
      "Check desktop grid areas and body type")
check("--qw-link: #023ab4" in read("assets/css/typography.css"),
      "Keep the homepage text link blue distinct from the heading blue")
check("limit: 3" in read("_includes/news.html"), "Homepage news limit changed")
check(read("_includes/home-quotes.html").count("<footer>—&nbsp;") == 4, "Check four quote credits")
for path in ("pages/blog.html", "_layouts/blog-post.html"):
    template = read(path)
    check('class="primary-title"' in template and 'class="paired-title" lang="zh-CN"' in template,
          f"{path}: keep the two title languages independently wrappable")
for path in ("_includes/education.html", "_includes/experience.html"):
    check(not re.search(r'·\s*<span class="cv-entry-loc"', read(path)),
          f"{path}: the location separator comes from CSS and disappears on small screens")
for path in ("assets/css/layout.css", "assets/css/typography.css",
             "assets/css/components.css", "assets/css/publications.css"):
    css = read(path)
    check(css.count("{") == css.count("}"), f"{path}: unbalanced braces")
for path in Path("pages").glob("*.html"):
    check("<style" not in read(path), f"{path}: keep page styles in assets/css")
for kind, messages in (("WARN", warnings), ("ERROR", errors)):
    for message in messages:
        print(kind, message)
print(f"{len(pairs['en'])} posts, {len(papers)} papers, {len(moments)} moments, "
      f"{len(warnings)} warnings, {len(errors)} errors")
sys.exit(1 if errors else 0)
