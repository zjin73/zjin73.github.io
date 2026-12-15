---
layout: homepage
permalink: /
---

<div class="home-intro">
{% capture about_content %}{% include about.md %}{% endcapture %}
{{ about_content | markdownify }}
</div>

{% include news.html %}
