---
layout: homepage
permalink: /
---

<h2 id="about-me">About Me</h2>

{% capture about_content %}{% include about.md %}{% endcapture %}
{{ about_content | markdownify }}

<div class="about-cards">
  <div class="about-card">
    <div class="about-card-title"><i class="fa-solid fa-compass-drafting" aria-hidden="true"></i>Systems &amp; Control</div>
    Researching dynamical systems, system identification, and reliable industrial process control at <a href="#education">NUAA</a>.
  </div>
  <div class="about-card">
    <div class="about-card-title"><i class="fa-solid fa-robot" aria-hidden="true"></i>AI Agents &amp; Automation</div>
    Building workflows combining <a href="#projects">AI agents</a> with control theory and manipulator motion planning.
  </div>
  <div class="about-card">
    <div class="about-card-title"><i class="fa-solid fa-book-open" aria-hidden="true"></i>Teaching &amp; Writing</div>
    Sharing open <a href="{{ '/teaching/' | relative_url }}">Automatic Control Theory</a> lectures and bilingual engineering essays on the <a href="{{ '/blog/' | relative_url }}">Blog</a>.
  </div>
</div>

<h2 id="research-interests">Research Interests</h2>

{% include research-interests.md %}

{% include news.html %}

{% include publications.md %}

{% include presentations.md %}

{% include experiences.md %}

{% include education.md %}

<h2 id="projects">Projects</h2>
<span id="open-source" class="anchor-alias" aria-hidden="true"></span>

<div id="teaching">
{% include teaching-home.html %}
</div>

{% capture open_source_content %}{% include open-source.md %}{% endcapture %}
{{ open_source_content | markdownify }}

{% include blog-home.html %}
