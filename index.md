---
layout: homepage
permalink: /
---

<h2 id="about-me">About Me</h2>

<div class="home-intro">
{% capture about_content %}{% include about.md %}{% endcapture %}
{{ about_content | markdownify }}
</div>

<div class="about-stage-grid" aria-label="Featured areas">
  <div class="about-stage-card">
    <div class="about-stage-head"><span class="about-stage-num">1</span>Online Courses</div>
    <p class="about-stage-lede">Self-recorded control theory lectures, structured slides, and handwritten study notes.</p>
    <div class="about-stage-items">
      <div class="about-stage-item">
        <a href="https://www.youtube.com/@zjin73" target="_blank" rel="noopener">Automatic Control Theory</a> <span class="about-stage-tag">YouTube · Bilibili</span><br>
        Course videos, worked examples, and reference materials.
      </div>
      <div class="about-stage-item">
        <a href="https://github.com/zjin73/Control-Theory-Slides" target="_blank" rel="noopener">Control Theory Slides</a> <span class="about-stage-tag">Courseware</span><br>
        Structured lecture slides accompanying the video lectures.
      </div>
    </div>
    <a class="about-stage-more" href="{{ '/workspace/#online-courses' | relative_url }}">Online Courses &rarr;</a>
  </div>
  <div class="about-stage-card">
    <div class="about-stage-head"><span class="about-stage-num">2</span>AI Agents &amp; Control</div>
    <p class="about-stage-lede">Integrating AI agents with dynamical systems, robotics, and automation workflows.</p>
    <div class="about-stage-items">
      <div class="about-stage-item">
        <a href="https://github.com/zjin73/Agent-Control-and-Grid" target="_blank" rel="noopener">Control Theory Agent</a> <span class="about-stage-tag">GitHub</span><br>
        Integrating AI agents with control theory and industrial automation.
      </div>
      <div class="about-stage-item">
        <a href="https://github.com/zjin73/Motion-Planning" target="_blank" rel="noopener">Motion Planning</a> <span class="about-stage-tag">Robotics</span><br>
        Multi-Panda generative trajectory planning core code and showcases.
      </div>
    </div>
    <a class="about-stage-more" href="{{ '/workspace/#ai-agents-control' | relative_url }}">AI Agents &amp; Control &rarr;</a>
  </div>
</div>

{% include news.html %}

{% include publications.md %}

{% include presentations.md %}

<h2 id="education">Education</h2>

<ul class="cv-list edu-list">
  <li>
    <div class="cv-entry-head"><strong>M.Eng. in Control Science and Engineering</strong></div>
    <div class="cv-period">Sept 2024 – Present</div>
    <div class="cv-entry-org">Nanjing University of Aeronautics and Astronautics</div>
    <div class="cv-entry-meta">Nanjing, China</div>
    <div class="cv-entry-meta">Supervisor: Dan Yu</div>
  </li>
  <li>
    <div class="cv-entry-head"><strong>B.Eng. in Aircraft Design and Engineering</strong></div>
    <div class="cv-period">Sept 2019 – Jun 2023</div>
    <div class="cv-entry-org">Shenyang Aerospace University</div>
    <div class="cv-entry-meta">Shenyang, China</div>
    <div class="cv-entry-meta">Thesis: <em>Comparative Study of Population-Based Metaheuristic Algorithms</em></div>
    <div class="cv-entry-meta">Supervisor: Associate Prof. <a href="https://yjs.sau.edu.cn/info/1030/1233.htm" target="_blank" rel="noopener noreferrer">Yiming Du</a></div>
  </li>
</ul>

<h2 id="experience">Experience</h2>

<h3>Internship</h3>
<ul class="cv-list intern-list">
  <li>
    <div class="cv-entry-head"><strong>Research Intern</strong></div>
    <div class="cv-period">Oct 2025 – Present</div>
    <div class="cv-entry-org">Jiangsu Industrial Technology Research Institute</div>
    <div class="cv-entry-meta">Taixing, China</div>
  </li>
  <li>
    <div class="cv-entry-head"><strong>Engineering Intern</strong></div>
    <div class="cv-period">Aug 2021</div>
    <div class="cv-entry-org">Liaoning General Aviation Research Institute</div>
    <div class="cv-entry-meta">Shenyang, China</div>
  </li>
</ul>

<h3>Teaching Experience</h3>
<ul class="cv-list teach-exp-list">
  <li>
    <div class="cv-entry-head"><strong>Teaching Assistant · Automatic Control Theory</strong></div>
    <div class="cv-period">Fall 2025, Fall 2026</div>
    <div class="cv-entry-desc">Supported instruction covering transfer functions, time-domain analysis, root locus, frequency-domain methods, compensation, discrete control, nonlinear systems, and introductory modern control.</div>
    <div class="presentation-actions" aria-label="Course notes">
      <a class="presentation-link" href="{% include pdf-href.html url='/assets/teaching/automatic-control-theory/notes.pdf' %}" target="_blank" rel="noopener"><i class="fa-regular fa-file-pdf" aria-hidden="true"></i> Note</a>
    </div>
  </li>
  <li>
    <div class="cv-entry-head"><strong>Peer Tutor · Academic Development Center</strong></div>
    <div class="cv-period">Spring 2020</div>
    <div class="cv-entry-desc">Tutored Linear Algebra and Theoretical Mechanics, supporting more than 20 students.</div>
  </li>
</ul>
