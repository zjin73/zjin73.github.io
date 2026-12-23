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

<nav class="home-explore" aria-label="Explore">
  <h2 id="explore">Explore</h2>
  <p>My <a href="{{ '/bio/' | relative_url }}">bio</a> covers my education and work experience.</p>
  <p>Browse my <a href="{{ '/research/publications/' | relative_url }}">publications</a> and <a href="{{ '/research/talks/' | relative_url }}">talks</a>.</p>
  <p>Find lectures and notes in my <a href="{{ '/teaching/courses/' | relative_url }}">online courses</a>.</p>
</nav>

{% include news.html %}
