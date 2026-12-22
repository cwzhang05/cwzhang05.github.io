---
layout: page
permalink: /publications/
title: Publication
nav: true
nav_order: 2
_styles: |
  .paper-list { margin: 0; padding: 0; list-style: none; }
  .paper-list li { margin-bottom: 1.75rem; line-height: 1.6; }
  .paper-list p { margin: 0; }
  .paper-list strong { font-weight: 700; }
  .paper-list .paper-title { font-size: 1.1rem; }
---

<!-- The papers are listed in _data/publications.yml -->
<ul class="paper-list">
{% for paper in site.data.publications %}
<li>
<div class="paper-title"><a href="{{ paper.links.paper }}">{{ paper.title }}</a></div>
{{ paper.authors | markdownify }}
<div><em>{{ paper.venue }}</em>, {{ paper.year }}</div>
<div>{% for link in paper.links %}<a href="{{ link[1] }}">[{{ link[0] }}]</a> {% endfor %}</div>
</li>
{% endfor %}
</ul>
