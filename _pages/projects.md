---
layout: page
title: Project
permalink: /projects/
nav: true
nav_order: 1
_styles: |
  .project-feature { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: 1.5rem; align-items: center; padding: 1.25rem; margin-bottom: 1.5rem; border: 1px solid var(--global-divider-color); border-radius: 8px; }
  .project-feature img { display: block; width: 100%; height: auto; border-radius: 6px; }
  .project-feature h2 { margin: 0 0 0.5rem; font-size: 1.35rem; }
  .project-feature p { margin: 0 0 0.75rem; }
  .project-feature .project-tools { color: var(--global-text-color-light); font-size: 0.9rem; }
  .project-feature .project-links a { margin-right: 1.25rem; }
  @media (max-width: 700px) { .project-feature { grid-template-columns: minmax(0, 1fr); } }
---

{% assign sorted_projects = site.projects | sort: "importance" %}
{% for project in sorted_projects %}

<div class="project-feature">
<a href="{{ project.url | relative_url }}"><img src="{{ project.img | relative_url }}" alt="{{ project.img_alt }}"></a>
<div>
<h2><a href="{{ project.url | relative_url }}">{{ project.title }}</a></h2>
<p>{{ project.summary }}</p>
<p class="project-tools">{{ project.tools }}</p>
<p class="project-links"><a href="{{ project.url | relative_url }}">Results and charts</a>{% if project.github %}<a href="{{ project.github }}">Code on GitHub</a>{% endif %}</p>
</div>
</div>
{% endfor %}
