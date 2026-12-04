---
layout: homepage
permalink: /
---

<h2 id="about-me">About Me</h2>

{% capture about_content %}{% include about.md %}{% endcapture %}
{{ about_content | markdownify }}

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
