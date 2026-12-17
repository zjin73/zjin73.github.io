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

<h2 id="education">Education</h2>

<ul class="cv-list edu-list">
  <li>
    <div class="cv-entry-head"><strong>M.Eng. in Control Science and Engineering</strong></div>
    <div class="cv-period">Sept 2024 – Present</div>
    <div class="cv-entry-org">Nanjing University of Aeronautics and Astronautics</div>
    <div class="cv-entry-meta">Nanjing, China · Supervisor: Dan Yu</div>
  </li>
  <li>
    <div class="cv-entry-head"><strong>B.Eng. in Aircraft Design and Engineering</strong></div>
    <div class="cv-period">Sept 2019 – Jun 2023</div>
    <div class="cv-entry-org">Shenyang Aerospace University</div>
    <div class="cv-entry-meta">Shenyang, China · Supervisor: Associate Prof. <a href="https://yjs.sau.edu.cn/info/1030/1233.htm" target="_blank" rel="noopener noreferrer">Yiming Du</a></div>
    <div class="cv-entry-meta">Thesis: <em>Comparative Study of Population-Based Metaheuristic Algorithms</em></div>
  </li>
</ul>
