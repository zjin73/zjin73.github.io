<h2 id="publication" class="publications-heading">Publication</h2>

{% comment %}Set year on each paper. Older entries use the final year in the venue line.{% endcomment %}
{% assign paper_groups = site.data.publications.main | group_by_exp: "paper", "paper.year | default: paper.conference | remove: '.' | split: ' ' | last" | sort: 'name' | reverse %}
{% for paper_group in paper_groups %}
<h2 id="publications-{{ paper_group.name | slugify }}">{{ paper_group.name | escape }}</h2>
<div class="publications">
<ol class="bibliography">

{% for link in paper_group.items %}

<li>
<div class="pub-row">
  <div class="col-sm-3 abbr{% unless link.image %} no-teaser{% endunless %}">
    {% if link.image %}
    <img src="{{ link.image | relative_url }}" class="teaser img-fluid z-depth-1" alt="{{ link.title | strip_html | escape }}" width="270" height="123" loading="lazy" decoding="async">
    {% endif %}
    {% if link.conference_short %}
    <abbr class="badge{% unless link.image %} badge-static{% endunless %}">{{ link.conference_short }}</abbr>
    {% endif %}
  </div>
  <div class="col-sm-9">
    <div class="title">{% if link.pdf %}<a href="{% include pdf-href.html url=link.pdf title=link.title %}" target="_blank" rel="noopener">{{ link.title }}</a>{% elsif link.arxiv %}<a href="{{ link.arxiv }}" target="_blank" rel="noopener">{{ link.title }}</a>{% elsif link.page %}<a href="{{ link.page }}" target="_blank" rel="noopener">{{ link.title }}</a>{% else %}{{ link.title }}{% endif %}</div>
    <div class="author">{{ link.authors }}</div>
    <div class="periodical"><em>{{ link.conference }}</em></div>
    <div class="links">
      {% if link.arxiv %}
      <a href="{{ link.arxiv }}" class="btn btn-sm z-depth-0" role="button" target="_blank" rel="noopener">arXiv</a>
      {% endif %}
      {% if link.pdf %}
      <a href="{% include pdf-href.html url=link.pdf title=link.title %}" class="btn btn-sm z-depth-0" role="button" target="_blank" rel="noopener">PDF</a>
      {% endif %}
      {% if link.code %}
      <a href="{{ link.code }}" class="btn btn-sm z-depth-0" role="button" target="_blank" rel="noopener">Code</a>
      {% endif %}
      {% if link.page %}
      <a href="{{ link.page }}" class="btn btn-sm z-depth-0" role="button" target="_blank" rel="noopener">Project Page</a>
      {% endif %}
      {% if link.doi %}
      <a href="{{ link.doi }}" class="btn btn-sm z-depth-0" role="button" target="_blank" rel="noopener">DOI</a>
      {% endif %}
      {% if link.dataset %}
      <a href="{{ link.dataset }}" class="btn btn-sm z-depth-0" role="button" target="_blank" rel="noopener">Dataset</a>
      {% endif %}
      {% if link.demo %}
      <a href="{{ link.demo }}" class="btn btn-sm z-depth-0" role="button" target="_blank" rel="noopener">Demo</a>
      {% endif %}
      {% if link.supplement %}
      {% assign supp_title = link.title | append: ' — Supplement' %}
      <a href="{% include pdf-href.html url=link.supplement title=supp_title %}" class="btn btn-sm z-depth-0" role="button" target="_blank" rel="noopener">Supplement</a>
      {% endif %}
      {% if link.slides %}
      {% assign slides_title = link.title | append: ' — Slides' %}
      <a href="{% include pdf-href.html url=link.slides title=slides_title %}" class="btn btn-sm z-depth-0" role="button" target="_blank" rel="noopener">Slides</a>
      {% endif %}
      {% if link.poster %}
      {% assign poster_title = link.title | append: ' — Poster' %}
      <a href="{% include pdf-href.html url=link.poster title=poster_title %}" class="btn btn-sm z-depth-0" role="button" target="_blank" rel="noopener">Poster</a>
      {% endif %}
      {% if link.bibtex %}
      <a href="{{ link.bibtex }}" class="btn btn-sm z-depth-0" role="button" target="_blank" rel="noopener">BibTeX</a>
      {% endif %}
      {% if link.youtube %}
      <a href="{{ link.youtube }}" class="btn btn-sm z-depth-0" role="button" target="_blank" rel="noopener">YouTube Replay</a>
      {% endif %}
      {% if link.bilibili %}
      <a href="{{ link.bilibili }}" class="btn btn-sm z-depth-0" role="button" target="_blank" rel="noopener">Bilibili Replay</a>
      {% endif %}
      {% if link.notes %}
      <strong><i class="notes">{{ link.notes }}</i></strong>
      {% endif %}
      {% if link.others %}
      {{ link.others }}
      {% endif %}
    </div>
    {% if link.keywords %}
    <div class="pub-keywords"><strong>Keywords:</strong> {{ link.keywords | join: " · " }}</div>
    {% endif %}
  </div>
</div>
</li>

{% endfor %}

</ol>
</div>
{% endfor %}
