---
permalink: /
title: "About"
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

I am a postdoctoral fellow in the [Trustworthy AI Research Lab (TAILab)](https://www.ee.torontomu.ca/~samavi/research.html) at [Toronto Metropolitan University](https://www.torontomu.ca/) and a Vector Faculty Affiliate Researcher. Previously, I was a doctoral researcher in the same lab. I received my Ph.D. in Computer Systems Engineering from TMU in 2026, advised by [Reza Samavi](https://www.ee.torontomu.ca/~samavi/). My [research](/portfolio/) uses tools from statistics and optimization to build safe and trustworthy AI, with a focus on certified robustness, neural-network verification, and sequential change detection.

<div class="home-sections" markdown="0">
  <div class="home-section-tabs" role="group" aria-label="Academic information">
    <button type="button" aria-pressed="true" aria-controls="home-highlights" data-home-panel="home-highlights">Highlights</button>
    <button type="button" aria-pressed="false" aria-controls="home-teaching" data-home-panel="home-teaching">Teaching &amp; Mentorship</button>
    <button type="button" aria-pressed="false" aria-controls="home-service" data-home-panel="home-service">Service &amp; Awards</button>
  </div>
  <section id="home-highlights" class="home-section-panel" aria-label="Highlights" markdown="1">

- Our paper on [sparse second-order cone relaxations for certified robustness](https://arxiv.org/abs/2610.16016) is available on arXiv, in collaboration with researchers at Johns Hopkins University and Augusta University.
- Our paper on [quickest change detection with diffusion-integrated scores](https://arxiv.org/abs/2610.12200) is available on arXiv, in collaboration with researchers at Princeton University and Augusta University. Arman Adibi and I contributed equally.
- Our work on [cascading robustness verification](/publications/2025-02-06-cascading-robustness-verification/) was accepted at **IEEE SaTML 2026**.
- Our paper [CEAR: Certified Ensemble Adversarial Robustness in DNNs](/publications/2025-05-01-cear-certified-ensemble-adversarial-robustness/) was published at **Canadian AI 2026**.
- I completed my **Ph.D. in May 2026** and began my postdoctoral fellowship at TMU in **June 2026**.

  </section>
  <section id="home-teaching" class="home-section-panel" aria-label="Teaching and Mentorship" hidden>
<h3>Course Instructor</h3>
<ul>
  <li><strong>ELE 202 — Electric Circuit Analysis</strong>, Toronto Metropolitan University, Winter 2025.</li>
</ul>

<h3>Course Graduate Assistant · Toronto Metropolitan University</h3>
<ul>
  <li><strong>MTH 410 — Statistics</strong>, Winter 2026.</li>
  <li><strong>MTH 380 — Probability and Statistics I</strong>, Fall and Winter 2023.</li>
  <li><strong>MTH 312 — Differential Equations and Vector Calculus</strong>, Fall 2024.</li>
  <li><strong>MTH 110 — Discrete Mathematics I</strong>, Fall 2024.</li>
  <li><strong>ELE 504 — Electronic Circuits II</strong>, Fall 2024.</li>
  <li><strong>ELE 404 — Electronic Circuits I</strong>, 2022–2026.</li>
  <li><strong>ELE 302 — Electric Network</strong>, 2021–2025.</li>
  <li><strong>ELE 202 — Electric Circuit Analysis</strong>, 2022–2026.</li>
</ul>

<h3>Course Graduate Assistant · University of Tehran</h3>
<ul>
  <li><strong>Electronics III</strong>, Fall 2018.</li>
  <li><strong>Electronics II</strong>, 2018–2019.</li>
  <li><strong>Data Converters</strong>, Spring 2019.</li>
</ul>

<h3>Research Mentorship</h3>
<ul>
  <li><strong><a href="https://rushendra10.github.io/">Rushendra Sidibomma</a></strong> — Assisted with research supervision during his 2023 Mitacs Globalink internship at the Trustworthy AI Lab and continued collaborating through 2025 on certified robustness and scalable, cascading neural-network verification. Coauthor of a paper published at SaTML 2026; also collaborating on a manuscript planned for submission to AISTATS 2027.</li>
  <li><strong>Daniel Sadig</strong> — Assisted with supervision of his M.A.Sc. research in Computer Engineering at Toronto Metropolitan University on machine-learning robustness and probabilistic certified robustness. Coauthor of a paper published at Canadian AI 2026 and the CoRe-CROWN manuscript under review at AAAI 2027; also collaborating on a manuscript planned for submission to AISTATS 2027. Graduated in Summer 2026.</li>
  <li><strong>Hao Luo</strong> — Assisted with supervision of his M.Eng. research in Computer Engineering at Toronto Metropolitan University on machine-learning robustness and certified robustness; graduated in 2024.</li>
</ul>
  </section>
  <section id="home-service" class="home-section-panel" aria-label="Service and Awards" hidden markdown="1">

### Academic and Professional Service

- **Invited Reviewer**, *Machine Learning* (Springer Nature), 2026.
- **Invited Reviewer**, 18th Asian Conference on Machine Learning (ACML), 2026.

### Honors and Awards

- **TMU Graduate Fellowship**, 2023–2025.
- **Graduate Development Award**, 2021–2024.
- **FEAS Graduate Funding**, 2021–2023.
- **International Student Scholarship**, 2022–2023.
- **Top 0.5% of 40,000 candidates**, Nationwide Graduate Qualifying Examination in Electrical Engineering, 2017.
- **Top 1% of 251,956 candidates**, Nationwide University Entrance Qualification Test, 2013.

  </section>
</div>
<script>
(function () {
  var root = document.querySelector('.home-sections');
  if (!root) return;
  var buttons = root.querySelectorAll('[data-home-panel]');
  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      buttons.forEach(function (item) {
        var active = item === button;
        item.setAttribute('aria-pressed', String(active));
        document.getElementById(item.dataset.homePanel).hidden = !active;
      });
    });
  });
})();
</script>
<style>
.home-section-tabs { display: flex; flex-wrap: wrap; gap: .3rem 1.2rem; border-bottom: 1px solid var(--global-border-color); margin: 1.6rem 0 1rem; }
.home-section-tabs button { font: inherit; font-weight: 500; color: inherit; background: transparent; border: 0; border-bottom: 2px solid transparent; padding: .45rem 0; cursor: pointer; }
.home-section-tabs button[aria-pressed="true"] { border-bottom-color: currentColor; font-weight: 600; }
.home-section-panel[hidden] { display: none !important; }
.home-section-panel h3 { font-size: 1.05em; margin-top: 1.2em; }
</style>
