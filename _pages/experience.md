---
layout: default
title: "Experience"
permalink: /experience/
author_profile: false
---

<main id="main" class="experience-index" aria-labelledby="experience-title">
  <header class="experience-header">
    <h1 id="experience-title">{{ page.title | escape }}</h1>
    <nav class="experience-jump" aria-label="Experience sections">
      <a href="#research-appointments">Research appointments</a>
      <a href="#industry-research">Industry and applied research</a>
    </nav>
  </header>

  <section class="experience-index__group" aria-labelledby="research-appointments">
    <h2 id="research-appointments" class="experience-index__heading">Research appointments</h2>
    <ol class="experience-timeline" role="list">
      <li class="experience-timeline__item">
        <article class="experience-entry">
          <header class="experience-entry__heading">
            <h3 class="experience-entry__title">Postdoctoral Fellow</h3>
            <p class="experience-entry__organization">Trustworthy AI Research Lab, Toronto Metropolitan University</p>
            <p class="experience-entry__supervisor">Supervisor: Prof. Reza Samavi</p>
          </header>
          <div class="experience-entry__when">
            <p class="experience-entry__date"><time datetime="2026-06">June 2026</time>–present</p>
            <p class="experience-entry__place">Toronto, Canada</p>
          </div>
          <div class="experience-entry__body">
            <ul class="experience-entry__description">
              <li>Develop certified training objectives that combine neural network bound propagation with selective SOCP regularization.</li>
              <li>Compare LP, SOCP, and SDP relaxations in reproducible experiments measuring clean, adversarial, and certified accuracy.</li>
              <li>Collaborate with researchers at Princeton University and Augusta University on certified robustness and score-based quickest change detection.</li>
            </ul>
          </div>
        </article>
      </li>
      <li class="experience-timeline__item">
        <article class="experience-entry">
          <header class="experience-entry__heading">
            <h3 class="experience-entry__title">Doctoral Researcher / Research Assistant</h3>
            <p class="experience-entry__organization">Trustworthy AI Research Lab, Toronto Metropolitan University</p>
            <p class="experience-entry__supervisor">Supervisor: Prof. Reza Samavi</p>
          </header>
          <div class="experience-entry__when">
            <p class="experience-entry__date"><time datetime="2021-09">September 2021</time>–<time datetime="2026-05">May 2026</time></p>
            <p class="experience-entry__place">Toronto, Canada</p>
          </div>
          <div class="experience-entry__body">
            <ul class="experience-entry__description">
              <li>Developed neural network robustness certificates based on convex relaxations and cascading verification.</li>
              <li>Studied how selective lifting and sparse constraints affect certificate tightness and computational cost.</li>
              <li>Developed research software, ran benchmarks, prepared manuscripts and presentations, and assisted with student mentorship.</li>
            </ul>
          </div>
        </article>
      </li>
      <li class="experience-timeline__item">
        <article class="experience-entry">
          <header class="experience-entry__heading">
            <h3 class="experience-entry__title">Master’s Researcher / Research Assistant</h3>
            <p class="experience-entry__organization">Analog Integrated Circuit Design Laboratory, University of Tehran</p>
            <p class="experience-entry__supervisor">Supervisor: Prof. Shahin Jafarabadi Ashtiani</p>
          </header>
          <div class="experience-entry__when">
            <p class="experience-entry__date"><time datetime="2017">2017</time>–<time datetime="2020">2020</time></p>
            <p class="experience-entry__place">Tehran, Iran</p>
          </div>
          <div class="experience-entry__body">
            <ul class="experience-entry__description">
              <li>Modeled, optimized, and simulated inductive wireless power and data transfer systems.</li>
              <li>Contributed to the design and evaluation of amplifiers, coils, and rectifiers for a deep brain stimulator project.</li>
            </ul>
          </div>
        </article>
      </li>
    </ol>
  </section>

  <section class="experience-index__group" aria-labelledby="industry-research">
    <h2 id="industry-research" class="experience-index__heading">Industry and applied research</h2>
    <ol class="experience-timeline" role="list">
      <li class="experience-timeline__item">
        <article class="experience-entry">
          <header class="experience-entry__heading">
            <h3 class="experience-entry__title">Mitacs Accelerate Postdoctoral Research Project</h3>
            <p class="experience-entry__organization">Toronto Metropolitan University &amp; jamais51 Technologies</p>
          </header>
          <div class="experience-entry__when">
            <p class="experience-entry__date"><time datetime="2026-12">December 2026</time>–present</p>
            <p class="experience-entry__place">Toronto, Canada</p>
          </div>
          <div class="experience-entry__body">
            <p class="experience-entry__project"><em>Adversarial Robustness of Independent Settlement Verifiers</em></p>
            <ul class="experience-entry__description">
              <li>Develop a formal threat model for an independent verifier that checks end-of-day financial settlement reports against public blockchain records from Solana and Avalanche.</li>
              <li>Derive mathematical guarantees for linking each settlement report to the correct institutions, settlement day, and ledger records.</li>
              <li>Characterize when available evidence can confirm a reported balance or transfer, establish a discrepancy, or warrant withholding a verdict.</li>
              <li>Design a reproducible benchmark using archived test-network data and controlled reporting errors to estimate detection and false-alarm rates with confidence intervals.</li>
            </ul>
          </div>
        </article>
      </li>
      <li class="experience-timeline__item">
        <article class="experience-entry">
          <header class="experience-entry__heading">
            <h3 class="experience-entry__title">Head of Product &amp; Data</h3>
            <p class="experience-entry__organization">ParagraphAI</p>
          </header>
          <div class="experience-entry__when">
            <p class="experience-entry__date"><time datetime="2026-06">June</time>–<time datetime="2026-09">September 2026</time></p>
            <p class="experience-entry__place">Toronto, Canada</p>
          </div>
          <div class="experience-entry__body">
            <ul class="experience-entry__description">
              <li>Led product and data work, coordinating developers and domain experts to define measurable requirements and validate releases.</li>
              <li>Designed controlled experiments and analyzed engagement, conversion funnels, campaigns, and revenue to estimate effects and guide product decisions.</li>
              <li>Configured AI agent workflows for analytics, content generation, and business automation. Refined prompts and evaluated accuracy, consistency, and task performance.</li>
              <li>Collaborated with speech-language pathologists and developers at SpeechLP, a project within ParagraphAI, on product planning, content verification, and experiments for speech therapy games.</li>
            </ul>
          </div>
        </article>
      </li>
    </ol>
  </section>
</main>
