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

{% include blog-home.html %}
