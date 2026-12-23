---
layout: homepage
permalink: /
---

<h2 id="about-me">About Me</h2>

<div class="home-intro">
{% capture about_content %}{% include about.md %}{% endcapture %}
{{ about_content | markdownify }}
</div>

{% include news.html %}

{% include about-links.html %}
