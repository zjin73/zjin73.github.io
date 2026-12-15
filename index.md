---
layout: homepage
permalink: /
---

<div class="home-intro">
{% capture about_content %}{% include about.md %}{% endcapture %}
{{ about_content | markdownify }}
</div>

{% include news.html %}

<div class="row g-4 home-exp-grid">
  <div class="col-md-6">
    <h2 id="education">Education</h2>
    <ul>
      <li>
        <strong>M.Eng. in Control Science and Engineering</strong> <br>
        <em>Nanjing University of Aeronautics and Astronautics</em> (Sept 2024 – Present) <br>
        Nanjing, China · Supervisor: Dan Yu
      </li>
      <li>
        <strong>B.Eng. in Aircraft Design and Engineering</strong> <br>
        <em>Shenyang Aerospace University</em> (Sept 2019 – Jun 2023) <br>
        Shenyang, China · Supervisor: Associate Prof. <a href="https://yjs.sau.edu.cn/info/1030/1233.htm" target="_blank" rel="noopener noreferrer">Yiming Du</a> <br>
        Thesis: <em>Comparative Study of Population-Based Metaheuristic Algorithms</em>
      </li>
    </ul>
  </div>

  <div class="col-md-6">
    <h2 id="internship">Internship</h2>
    <ul>
      <li>
        <strong>Research Intern</strong> <br>
        <em>Jiangsu Industrial Technology Research Institute</em> (Oct 2025 – Present) <br>
        Taixing, China
      </li>
      <li>
        <strong>Engineering Intern</strong> <br>
        <em>Liaoning General Aviation Research Institute</em> (Aug 2021) <br>
        Shenyang, China
      </li>
    </ul>
  </div>
</div>
