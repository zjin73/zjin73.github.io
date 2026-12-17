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

<div class="row g-4 home-exp-grid">
  <div class="col-md-6">
    <h2 id="education">Education</h2>
    <ul class="cv-list edu-list">
      <li>
        <div class="cv-entry-head"><strong>M.Eng. in Control Science and Engineering</strong> <span class="cv-period">Sept 2024 – Present</span></div>
        <div class="cv-entry-org">Nanjing University of Aeronautics and Astronautics</div>
        <div class="cv-entry-meta">Nanjing, China · Supervisor: Dan Yu</div>
      </li>
      <li>
        <div class="cv-entry-head"><strong>B.Eng. in Aircraft Design and Engineering</strong> <span class="cv-period">Sept 2019 – Jun 2023</span></div>
        <div class="cv-entry-org">Shenyang Aerospace University</div>
        <div class="cv-entry-meta">Shenyang, China · Supervisor: Associate Prof. <a href="https://yjs.sau.edu.cn/info/1030/1233.htm" target="_blank" rel="noopener noreferrer">Yiming Du</a></div>
        <div class="cv-entry-meta">Thesis: <em>Comparative Study of Population-Based Metaheuristic Algorithms</em></div>
      </li>
    </ul>
  </div>

  <div class="col-md-6">
    <h2 id="internship">Internship</h2>
    <ul class="cv-list intern-list">
      <li>
        <div class="cv-entry-head"><strong>Research Intern</strong> <span class="cv-period">Oct 2025 – Present</span></div>
        <div class="cv-entry-org">Jiangsu Industrial Technology Research Institute</div>
        <div class="cv-entry-meta">Taixing, China</div>
      </li>
      <li>
        <div class="cv-entry-head"><strong>Engineering Intern</strong> <span class="cv-period">Aug 2021</span></div>
        <div class="cv-entry-org">Liaoning General Aviation Research Institute</div>
        <div class="cv-entry-meta">Shenyang, China</div>
      </li>
    </ul>
  </div>
</div>
