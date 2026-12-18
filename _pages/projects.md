---
layout: page
title: research
permalink: /projects/
description: Machine learning for healthcare, from model development to clinical adoption — three research themes, each stating what was built, where it is used or validated, and what comes next.
nav: true
nav_order: 2
---

<!-- pages/projects.md — themes and foundations render in full; older projects as a compact list -->

<p class="pub-note">
  Jump to:
  <a href="#themes">Research Themes</a> &middot;
  <a href="#foundations">Foundations</a> &middot;
  <a href="#earlier">Earlier Projects</a> &middot;
  <a href="#development">Development Projects</a>
</p>

<h2 id="themes">Research Themes</h2>
<span id="current"></span>

{% assign themes = site.projects | where: "category", "theme" | sort: "importance" %}
{% for project in themes %}

<section class="research-project" id="{{ project.slug }}">
  <h3><a href="{{ project.url | relative_url }}">{{ project.title }}</a></h3>
  {{ project.content }}
</section>
{% endfor %}

<h2 id="foundations">Foundations</h2>

{% assign foundations = site.projects | where: "category", "foundation" | sort: "importance" %}
{% for project in foundations %}

<section class="research-project" id="{{ project.slug }}">
  <h3><a href="{{ project.url | relative_url }}">{{ project.title }}</a></h3>
  {{ project.content }}
</section>
{% endfor %}

<section class="research-project" id="additional">
  <h3>Multimodal Emotion Recognition from Speech and Text</h3>
  <p>
    Emotion recognition models that combine audio and text sequences, including a self-supervised contrastive loss. Published as short papers in the Korea Computer Congress proceedings (not journal articles):
  </p>
  <ul>
    <li>Nam† &amp; Lee*. Development and validation of emotion recognition model using audio and text sequences: two heads are better than one. <em>Korea Computer Congress</em>, 2022. Corresponding author.</li>
    <li>Nam†, Lee†, Choi &amp; Ha*. Self-supervised contrastive loss for multimodal emotion recognition. <em>Korea Computer Congress</em>, 2023. Co-first author.</li>
  </ul>
</section>

<h2 id="earlier">Earlier Projects</h2>
<p class="pub-note">Research projects from 2018–2023 at Samsung Medical Center, Incheon National University, and funded national programs.</p>

{% assign earlier = site.projects | where: "category", "earlier" | sort: "importance" %}

<ul class="earlier-projects">
  {% for project in earlier %}
    <li>
      <a href="{{ project.url | relative_url }}">{{ project.title }}</a>
      <div class="pub-note">{{ project.description }}</div>
    </li>
  {% endfor %}
</ul>

<h2 id="development">Development Projects</h2>
<p class="pub-note">Software development outside research.</p>

{% assign development = site.projects | where: "category", "development" | sort: "importance" %}

<ul class="earlier-projects">
  {% for project in development %}
    <li>
      <a href="{{ project.url | relative_url }}">{{ project.title }}</a>
      <div class="pub-note">{{ project.description }}</div>
    </li>
  {% endfor %}
</ul>
