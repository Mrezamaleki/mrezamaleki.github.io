---
permalink: /
title: "About"
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

I am a postdoctoral fellow in the [Trustworthy AI Research Lab (TAILab)](https://www.ee.torontomu.ca/~samavi/research.html) at [Toronto Metropolitan University](https://www.torontomu.ca/) and a Vector Faculty Affiliate Researcher. Previously, I was a doctoral researcher in the same lab. I received my Ph.D. in Computer Systems Engineering from TMU in 2026, advised by [Reza Samavi](https://www.ee.torontomu.ca/~samavi/). My [research](/portfolio/) uses tools from statistics and optimization to build safe and trustworthy AI, with a focus on certified robustness, neural-network verification, and sequential change detection.

{% capture home_highlights %}
- Our paper on [sparse second-order cone relaxations for certified robustness](https://arxiv.org/abs/2610.16016) is available on arXiv, in collaboration with researchers at Johns Hopkins University and Augusta University.
- Our paper on [quickest change detection with diffusion-integrated scores](https://arxiv.org/abs/2610.12200) is available on arXiv, in collaboration with researchers at Princeton University and Augusta University. Arman Adibi and I contributed equally.
- Our work on [cascading robustness verification](/publications/2025-02-06-cascading-robustness-verification/) was accepted at **IEEE SaTML 2026**.
- Our paper [CEAR: Certified Ensemble Adversarial Robustness in DNNs](/publications/2025-05-01-cear-certified-ensemble-adversarial-robustness/) was published at **Canadian AI 2026**.
- I completed my **Ph.D. in May 2026** and began my postdoctoral fellowship at TMU in **June 2026**.
{% endcapture %}

{% capture home_teaching %}
### Course Instructor
- **ELE 202 — Electric Circuit Analysis**, Toronto Metropolitan University, Winter 2025.



### Course Graduate Assistant · Toronto Metropolitan University
- **MTH 410 — Statistics**, Winter 2026.
- **MTH 380 — Probability and Statistics I**, Fall and Winter 2023.
- **MTH 312 — Differential Equations and Vector Calculus**, Fall 2024.
- **MTH 110 — Discrete Mathematics I**, Fall 2024.
- **ELE 504 — Electronic Circuits II**, Fall 2024.
- **ELE 404 — Electronic Circuits I**, 2022–2026.
- **ELE 302 — Electric Network**, 2021–2025.
- **ELE 202 — Electric Circuit Analysis**, 2022–2026.



### Course Graduate Assistant · University of Tehran
- **Electronics III**, Fall 2018.
- **Electronics II**, 2018–2019.
- **Data Converters**, Spring 2019.



{% endcapture %}

{% capture home_mentorship %}
- **[Rushendra Sidibomma](https://rushendra10.github.io/)** — Assisted with research supervision during his 2023 Mitacs Globalink internship at the Trustworthy AI Lab and continued collaborating through 2025 on certified robustness and scalable, cascading neural-network verification. Coauthor of a paper published at SaTML 2026; also collaborating on a manuscript planned for submission to AISTATS 2027.
- **Daniel Sadig** — Assisted with supervision of his M.A.Sc. research in Computer Engineering at Toronto Metropolitan University on machine-learning robustness and probabilistic certified robustness. Coauthor of a paper published at Canadian AI 2026 and the CoRe-CROWN manuscript under review at AAAI 2027; also collaborating on a manuscript planned for submission to AISTATS 2027. Graduated in Summer 2026.
- **Hao Luo** — Assisted with supervision of his M.Eng. research in Computer Engineering at Toronto Metropolitan University on machine-learning robustness and certified robustness; graduated in 2024.
{% endcapture %}

{% capture home_service %}
- **Invited Reviewer**, *Machine Learning* (Springer Nature), 2026.
- **Invited Reviewer**, 18th Asian Conference on Machine Learning (ACML), 2026.
- **Reviewer**, IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), 2027.

{% endcapture %}

{% capture home_awards %}
- **TMU Graduate Fellowship**, 2023–2025.
- **Graduate Development Award**, 2021–2024.
- **FEAS Graduate Funding**, 2021–2023.
- **International Student Scholarship**, 2022–2023.
- **Top 0.5% of 40,000 candidates**, Nationwide Graduate Qualifying Examination in Electrical Engineering, 2017.
- **Top 1% of 251,956 candidates**, Nationwide University Entrance Qualification Test, 2013.
{% endcapture %}

<div class="home-switcher" markdown="0">
<input class="home-choice" type="radio" name="home-section" id="home-highlights" checked="checked">
<input class="home-choice" type="radio" name="home-section" id="home-teaching">
<input class="home-choice" type="radio" name="home-section" id="home-mentorship">
<input class="home-choice" type="radio" name="home-section" id="home-service">
<input class="home-choice" type="radio" name="home-section" id="home-awards">
<input class="home-choice" type="radio" name="home-section" id="home-talks">
<div class="home-tabs">
<label for="home-highlights">Highlights</label>
<label for="home-teaching">Teaching</label>
<label for="home-mentorship">Mentorship</label>
<label for="home-service">Service</label>
<label for="home-awards">Awards</label>
<label for="home-talks">Talks</label>
</div>
<div class="home-panel-frame">
<div class="home-panel highlights-panel">{{ home_highlights | markdownify }}</div>
<div class="home-panel teaching-panel">{{ home_teaching | markdownify }}</div>
<div class="home-panel mentorship-panel">{{ home_mentorship | markdownify }}</div>
<div class="home-panel service-panel">{{ home_service | markdownify }}</div>
<div class="home-panel awards-panel">{{ home_awards | markdownify }}</div>
<div class="home-panel talks-panel">
{% assign home_talks = site.talks | sort: "date" | reverse %}
{% for talk in home_talks %}
  <article class="talk-entry">
    <h3 class="talk-entry__title">{{ talk.title | escape }}</h3>
    <p class="talk-entry__venue">{{ talk.venue | escape }}</p>
    <p class="talk-entry__meta">{{ talk.type | escape }} · {{ talk.month | escape }} {{ talk.year }} · {{ talk.location | escape }}</p>
    <p class="talk-entry__description">{{ talk.summary | escape }}</p>
  </article>
{% endfor %}
</div>
</div>
</div>
<script>
  function openTalksFromLink() {
    if (window.location.hash === '#home-talks') {
      document.getElementById('home-talks').checked = true;
    }
  }

  window.addEventListener('hashchange', openTalksFromLink);
  openTalksFromLink();
</script>
<style>
.home-switcher {position:relative; margin:1.6rem 0; border:1px solid var(--global-border-color); border-radius:3px; padding:0 1rem; }
.home-switcher .home-choice {position:absolute; width:1px; height:1px; opacity:0; margin:0; padding:0;}
.home-switcher .home-tabs {display:flex; flex-wrap:wrap; gap:0 1.2rem; border-bottom:1px solid var(--global-border-color);}
.home-switcher .home-tabs label {display:block; width:auto; margin:0 0 -1px; padding:.7rem 0; font:inherit; font-weight:600; line-height:1.4; color:var(--global-text-color); border-bottom:2px solid transparent; cursor:pointer;}
.home-switcher .home-tabs label:hover {color:var(--site-accent);}
#home-highlights:checked ~ .home-tabs label[for="home-highlights"], #home-teaching:checked ~ .home-tabs label[for="home-teaching"], #home-service:checked ~ .home-tabs label[for="home-service"], #home-mentorship:checked ~ .home-tabs label[for="home-mentorship"], #home-awards:checked ~ .home-tabs label[for="home-awards"], #home-talks:checked ~ .home-tabs label[for="home-talks"] {color:var(--site-accent); border-bottom-color:var(--site-accent);}
#home-highlights:focus-visible ~ .home-tabs label[for="home-highlights"], #home-teaching:focus-visible ~ .home-tabs label[for="home-teaching"], #home-service:focus-visible ~ .home-tabs label[for="home-service"], #home-mentorship:focus-visible ~ .home-tabs label[for="home-mentorship"], #home-awards:focus-visible ~ .home-tabs label[for="home-awards"], #home-talks:focus-visible ~ .home-tabs label[for="home-talks"] {outline:2px solid var(--site-accent);}
.home-switcher .home-panel-frame {height:400px; overflow:hidden;}
.home-switcher .home-panel {display:none; box-sizing:border-box; height:100%; overflow-y:auto; padding:1rem .75rem 1rem 0;}
#home-highlights:checked ~ .home-panel-frame .highlights-panel, #home-teaching:checked ~ .home-panel-frame .teaching-panel, #home-service:checked ~ .home-panel-frame .service-panel, #home-mentorship:checked ~ .home-panel-frame .mentorship-panel, #home-awards:checked ~ .home-panel-frame .awards-panel, #home-talks:checked ~ .home-panel-frame .talks-panel {display:block;}
.home-switcher .home-panel ul {padding-left:1.2rem; margin-top:0;}
.home-switcher .home-panel li {margin-bottom:.65rem;}
.home-switcher .home-panel > h3 {font-weight:600; margin:1rem 0 .5rem;}
.home-switcher .home-panel > h3:first-child {margin-top:0;}
</style>
