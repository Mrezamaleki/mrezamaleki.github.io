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



### Research Mentorship
- **[Rushendra Sidibomma](https://rushendra10.github.io/)** — Assisted with research supervision during his 2023 Mitacs Globalink internship at the Trustworthy AI Lab and continued collaborating through 2025 on certified robustness and scalable, cascading neural-network verification. Coauthor of a paper published at SaTML 2026; also collaborating on a manuscript planned for submission to AISTATS 2027.
- **Daniel Sadig** — Assisted with supervision of his M.A.Sc. research in Computer Engineering at Toronto Metropolitan University on machine-learning robustness and probabilistic certified robustness. Coauthor of a paper published at Canadian AI 2026 and the CoRe-CROWN manuscript under review at AAAI 2027; also collaborating on a manuscript planned for submission to AISTATS 2027. Graduated in Summer 2026.
- **Hao Luo** — Assisted with supervision of his M.Eng. research in Computer Engineering at Toronto Metropolitan University on machine-learning robustness and certified robustness; graduated in 2024.
{% endcapture %}

{% capture home_service %}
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
{% endcapture %}

<div class="home-switcher" markdown="0">
<div class="home-tabs" role="tablist" aria-label="Academic information">
<button type="button" role="tab" id="home-tab-0" aria-controls="home-panel-0" aria-selected="true" tabindex="0">Highlights</button>
<button type="button" role="tab" id="home-tab-1" aria-controls="home-panel-1" aria-selected="false" tabindex="-1">Teaching &amp; Mentorship</button>
<button type="button" role="tab" id="home-tab-2" aria-controls="home-panel-2" aria-selected="false" tabindex="-1">Service &amp; Awards</button>
</div>
<div class="home-panel-frame">
<section id="home-panel-0" role="tabpanel" aria-labelledby="home-tab-0" class="home-panel">
{{ home_highlights | markdownify }}
</section>
<section id="home-panel-1" role="tabpanel" aria-labelledby="home-tab-1" class="home-panel" hidden>
{{ home_teaching | markdownify }}
</section>
<section id="home-panel-2" role="tabpanel" aria-labelledby="home-tab-2" class="home-panel" hidden>
{{ home_service | markdownify }}
</section>
<span class="home-scroll-hint" aria-hidden="true" hidden>Scroll for more ↓</span>
</div>
</div>
<style>
.home-tabs {display:flex; flex-wrap:wrap; gap:0 1.2rem; border-bottom:1px solid var(--global-border-color); margin-top:1.6rem;}
.home-tabs button {font-family:inherit; font-size:1.12rem; font-weight:600; background:none; color:var(--global-text-color); opacity:.55; border:0; border-bottom:2px solid transparent; margin-bottom:-1px; padding:.45rem 0 .65rem; cursor:pointer;}
.home-tabs button[aria-selected="true"] {opacity:1; border-bottom-color:#f58220;}
.home-panel-frame {position:relative; border-bottom:1px solid var(--global-border-color);}
.home-panel {height:400px; overflow-y:auto; padding:1rem 1rem 1.5rem 0; scrollbar-width:auto;}
.home-panel[hidden], .home-scroll-hint[hidden] {display:none!important;}
.home-panel ul {padding-left:1.2rem; margin-top:0;}
.home-panel li {margin-bottom:.65rem;}
.home-panel h3 {font-family:inherit; font-size:1rem; margin:1rem 0 .5rem;}
.home-panel h3:first-child {margin-top:0;}
.home-scroll-hint {position:absolute; right:1.2rem; bottom:.35rem; font-size:.72rem; color:var(--global-text-color); background:var(--global-bg-color); opacity:.8; pointer-events:none; padding:0 .25rem;}
</style>
<script>
(function(){
 var root=document.querySelector('.home-switcher');
 if(!root)return;
 var tabs=Array.from(root.querySelectorAll('[role="tab"]'));
 var panels=Array.from(root.querySelectorAll('[role="tabpanel"]'));
 var hint=root.querySelector('.home-scroll-hint');
 function update(){var p=panels.find(function(x){return !x.hidden;});hint.hidden=!p||p.scrollHeight-p.clientHeight-p.scrollTop<3;}
 function select(i,focus){tabs.forEach(function(t,j){t.setAttribute('aria-selected',String(i===j));t.tabIndex=i===j?0:-1;panels[j].hidden=i!==j;});panels[i].scrollTop=0;if(focus)tabs[i].focus();update();}
 tabs.forEach(function(t,i){t.addEventListener('click',function(){select(i,false);});t.addEventListener('keydown',function(e){var j=e.key==='ArrowRight'?(i+1)%tabs.length:e.key==='ArrowLeft'?(i+tabs.length-1)%tabs.length:e.key==='Home'?0:e.key==='End'?tabs.length-1:-1;if(j>=0){e.preventDefault();select(j,true);}});});
 panels.forEach(function(p){p.addEventListener('scroll',update);});window.addEventListener('resize',update);update();
})();
</script>
