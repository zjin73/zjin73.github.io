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

<ul>
  <li>
    <strong>M.Eng. in Control Science and Engineering</strong> <br>
    <em>Nanjing University of Aeronautics and Astronautics</em> (Sept 2024 – Present) <br>
    Nanjing, China <br>
    Supervisor: Dan Yu
  </li>
  <li>
    <strong>B.Eng. in Aircraft Design and Engineering</strong> <br>
    <em>Shenyang Aerospace University</em> (Sept 2019 – Jun 2023) <br>
    Shenyang, China <br>
    Thesis: <em>Comparative Study of Population-Based Metaheuristic Algorithms</em> <br>
    Supervisor: Associate Prof. <a href="https://yjs.sau.edu.cn/info/1030/1233.htm" target="_blank" rel="noopener noreferrer">Yiming Du</a>
  </li>
</ul>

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

<h2 id="teaching-experience">Teaching Experience</h2>

<ul>
  <li>
    <strong>Teaching Assistant · Automatic Control Theory</strong> (Fall 2025, Fall 2026) <br>
    Supported instruction covering transfer functions, time-domain analysis, root locus, frequency-domain methods, compensation, discrete control, nonlinear systems, and introductory modern control. <br>
    <span class="presentation-actions" aria-label="Course notes">
      <a class="presentation-link" href="{% include pdf-href.html url='/assets/teaching/automatic-control-theory/notes.pdf' %}" target="_blank" rel="noopener"><i class="fa-regular fa-file-pdf" aria-hidden="true"></i> Note</a>
    </span>
  </li>
  <li>
    <strong>Peer Tutor · Academic Development Center</strong> (Spring 2020) <br>
    Tutored Linear Algebra and Theoretical Mechanics, supporting more than 20 students.
  </li>
</ul>
