---
layout: homepage
permalink: /
---

<section id="about-me" class="site-section">
  <h2>About me</h2>
  {% capture about_content %}{% include about.md %}{% endcapture %}
  {{ about_content | markdownify }}
</section>

<section id="news" class="site-section">
  {% include news.html %}
</section>

<section id="publication" class="site-section">
  {% include publications.md %}
</section>

<section id="presentations" class="site-section">
  {% include presentations.md %}
</section>

<section id="experiences" class="site-section">
  {% include experiences.md %}
</section>

<section id="education" class="site-section">
  {% include education.md %}
</section>

<section id="projects" class="site-section">
  <span id="open-source" class="section-anchor-alias" aria-hidden="true"></span>
  <h2>Projects</h2>
  <div id="teaching" class="projects-teaching">
    {% include teaching-home.html %}
  </div>
  {% capture open_source_content %}{% include open-source.md %}{% endcapture %}
  {{ open_source_content | markdownify }}
</section>

<section id="blog" class="site-section">
  {% include blog-home.html %}
</section>

<div class="home-end-space" aria-hidden="true"></div>
