---
layout: homepage
permalink: /
---

<div id="about-me" class="profile-section">
  <h1 class="profile-name">{{ site.title }}{% if site.name_zh %}<span class="profile-name-zh">{{ site.name_zh }}</span>{% endif %}</h1>
  <div class="profile-hero">
    <div class="profile-hero-text">
      {% capture about_content %}{% include about.md %}{% endcapture %}
      {{ about_content | markdownify }}
    </div>
    <aside class="profile-hero-card" aria-label="Profile details">
      {% if site.avatar %}
      <div class="profile-photo-wrap">
        <img class="profile-photo" src="{{ site.avatar | relative_url }}" alt="Portrait of {{ site.title }}" width="185" height="185" decoding="async" fetchpriority="high">
      </div>
      {% endif %}
      <div class="profile-meta">
        <position style="font-size:1.05rem;">MSc Student in Control</position>
        <div class="profile-affiliation"><a href="{{ site.affiliation_link }}" rel="noopener"><autocolor>Nanjing University of Aeronautics and Astronautics</autocolor></a></div>
        {% if site.email %}
        <email><button type="button" class="copy-email-btn" data-email="{{ site.email }}" title="Click to copy email" aria-label="Copy email {{ site.email }}"><span class="email-text">{{ site.email }}</span><i class="fa-regular fa-copy copy-icon" aria-hidden="true"></i></button></email>
        {% endif %}
        <div class="social-icons" aria-label="Profile links">
          {% if site.cv_link %}<a href="{% include pdf-href.html url=site.cv_link %}" target="_blank" rel="noopener" aria-label="CV"><i class="ai ai-cv" style="font-size:1.3rem;"></i></a>{% endif %}
          {% if site.github_link %}<a href="{{ site.github_link }}" target="_blank" rel="noopener" aria-label="GitHub"><i class="fab fa-github"></i></a>{% endif %}
          {% if site.linkedin %}<a href="{{ site.linkedin }}" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="fab fa-linkedin"></i></a>{% endif %}
          {% if site.youtube %}<a href="{{ site.youtube }}" target="_blank" rel="noopener" aria-label="YouTube"><i class="fab fa-youtube"></i></a>{% endif %}
          {% if site.bilibili %}<a href="{{ site.bilibili }}" target="_blank" rel="noopener" aria-label="Bilibili"><i class="fab fa-bilibili"></i></a>{% endif %}
          {% if site.substack %}<a href="{{ site.substack }}" target="_blank" rel="noopener" aria-label="Substack"><i class="fa-regular fa-newspaper"></i></a>{% endif %}
        </div>
        {% if site.location %}
        <div class="sidebar-location" aria-label="Location">
          <i class="fa-solid fa-location-dot" aria-hidden="true"></i>
          <span>{{ site.location }}</span>
        </div>
        {% endif %}
      </div>
    </aside>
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
