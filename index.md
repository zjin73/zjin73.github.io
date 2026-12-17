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
    <div class="about-stage-head">
      <span class="about-stage-num">1</span>
      <a class="about-stage-title" href="{{ '/workspace/#online-courses' | relative_url }}">Online Courses</a>
      <a class="about-stage-more" href="{{ '/workspace/#online-courses' | relative_url }}" aria-label="Open Online Courses">&rarr;</a>
    </div>
    <div class="about-stage-items"><a href="https://www.youtube.com/@zjin73" target="_blank" rel="noopener">Video (YouTube)</a> · <a href="https://github.com/zjin73/Control-Theory-Slides" target="_blank" rel="noopener">Slides</a></div>
  </div>
  <div class="about-stage-card">
    <div class="about-stage-head">
      <span class="about-stage-num">2</span>
      <a class="about-stage-title" href="{{ '/workspace/#ai-agents-control' | relative_url }}">AI Agents &amp; Control</a>
      <a class="about-stage-more" href="{{ '/workspace/#ai-agents-control' | relative_url }}" aria-label="Open AI Agents &amp; Control">&rarr;</a>
    </div>
    <div class="about-stage-items"><a href="https://github.com/zjin73/Agent-Control-and-Grid" target="_blank" rel="noopener">Control Theory Agent</a> <span class="about-stage-tag">GitHub</span></div>
  </div>
  <div class="about-stage-card">
    <div class="about-stage-head">
      <span class="about-stage-num">3</span>
      <a class="about-stage-title" href="https://substack.com/@zjin73" target="_blank" rel="noopener">Writing &amp; Notes</a>
      <a class="about-stage-more" href="https://substack.com/@zjin73" target="_blank" rel="noopener" aria-label="Open Substack">&rarr;</a>
    </div>
    <div class="about-stage-items"><a href="https://substack.com/@zjin73" target="_blank" rel="noopener">HenTalk &amp; Substack</a> <span class="about-stage-tag">Control &amp; Tech</span></div>
  </div>
</div>

<p class="about-sharing-note">I am passionate about sharing knowledge and writing technical notes—feel free to click the links above or visit <a href="{{ '/workspace/' | relative_url }}">Open Source</a> for more courses, code, and materials.</p>
<p class="about-closing-cta">I’m open to research discussions and collaboration—please feel free to get in touch!</p>

{% include publications.md %}

{% include presentations.md %}

<h2 id="education">Education</h2>

<ul class="cv-list edu-list">
  <li>
    <div class="cv-entry-head"><strong>MSc in Control Science and Engineering</strong> <span class="cv-period">(Sept 2024 – Present)</span></div>
    <div class="cv-entry-sub"><span class="cv-entry-org">Nanjing University of Aeronautics and Astronautics</span> · <span class="cv-entry-loc">Nanjing, China</span></div>
  </li>
  <li>
    <div class="cv-entry-head"><strong>B.Eng. in Aircraft Design and Engineering</strong> <span class="cv-period">(Sept 2019 – Jun 2023)</span></div>
    <div class="cv-entry-sub"><span class="cv-entry-org">Shenyang Aerospace University</span> · <span class="cv-entry-loc">Shenyang, China</span></div>
  </li>
</ul>

<h2 id="experience">Experience</h2>

<ul class="cv-list exp-list">
  <li>
    <div class="cv-entry-head"><strong>Research Intern</strong> <span class="cv-period">(Oct 2025 – Present)</span></div>
    <div class="cv-entry-sub"><span class="cv-entry-org">Jiangsu Industrial Technology Research Institute</span> · <span class="cv-entry-loc">Taixing, China</span></div>
  </li>
  <li>
    <div class="cv-entry-head"><strong>Teaching Assistant · Automatic Control Theory</strong> <span class="cv-period">(Spring 2025)</span></div>
    <div class="cv-entry-desc">Supported instruction in classical, discrete, nonlinear, and introductory modern control · <a class="presentation-link" href="{% include pdf-href.html url='/assets/teaching/automatic-control-theory/notes.pdf' %}" target="_blank" rel="noopener"><i class="fa-regular fa-file-pdf" aria-hidden="true"></i> Note</a></div>
  </li>
  <li>
    <div class="cv-entry-head"><strong>Engineering Intern</strong> <span class="cv-period">(Aug 2021)</span></div>
    <div class="cv-entry-sub"><span class="cv-entry-org">Liaoning General Aviation Research Institute</span> · <span class="cv-entry-loc">Shenyang, China</span></div>
  </li>
  <li>
    <div class="cv-entry-head"><strong>Peer Tutor · Academic Development Center</strong> <span class="cv-period">(Spring 2020)</span></div>
    <div class="cv-entry-desc">Tutored Linear Algebra and Theoretical Mechanics (20+ students).</div>
  </li>
</ul>
