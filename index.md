---
layout: homepage
permalink: /
---

{% include home-profile.html %}

<h2 id="about-me">About me</h2>

<div class="home-intro">
{% capture about_content %}{% include about.md %}{% endcapture %}
{{ about_content | markdownify }}
</div>

{% include news.html %}
