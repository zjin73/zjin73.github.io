---
layout: homepage
permalink: /
---

<h1 class="home-page-heading">About Me</h1>

<div class="home-intro">
{% capture about_content %}{% include about.md %}{% endcapture %}
{{ about_content | markdownify }}
</div>

{% include news.html %}
