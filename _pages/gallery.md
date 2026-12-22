---
layout: page
title: Gallery
permalink: /gallery/
description: Travel, sports and other moments outside of research.
nav: true
nav_order: 4
_styles: |
  .photo-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 1.5rem; }
  .photo-grid figure { margin: 0; }
  .photo-grid img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 6px; }
  .photo-grid img.medium-zoom-image--opened { object-fit: contain; }
  .photo-grid figcaption { margin-top: 0.5rem; padding: 0; text-align: center; font-size: 0.95rem; }
  .french-card { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1.25rem 2.5rem; margin-bottom: 2rem; padding: 1.25rem 1.5rem; border: 1px solid var(--global-divider-color); border-radius: 8px; }
  .french-card h2 { margin: 0; font-size: 1.5rem; }
  .french-card p { margin: 0.25rem 0 0; color: var(--global-text-color-light); font-size: 0.95rem; }
  .french-card dl { display: flex; gap: 2.5rem; margin: 0; }
  .french-card dl div { display: flex; flex-direction: column-reverse; }
  .french-card dt { color: var(--global-text-color-light); font-size: 0.9rem; font-weight: 400; }
  .french-card dd { margin: 0; font-size: 1.9rem; font-weight: 500; line-height: 1.2; }
---

<!-- The French card reads _data/duolingo.yml, which .github/workflows/update-duolingo.yml refreshes daily -->

{% assign french = site.data.duolingo %}
{% if french.french_xp %}

<div class="french-card">
<div>
<h2 lang="fr">J'apprends le français</h2>
<p>Learning French on Duolingo, as of {{ french.updated | date: "%B %-d, %Y" }}</p>
</div>
<dl>
<div><dt>French XP</dt><dd>{{ french.french_xp }}</dd></div>
<div><dt>day streak</dt><dd>{{ french.streak }}</dd></div>
</dl>
</div>
{% endif %}

<!-- Photos live in assets/img/gallery/ and their captions in _data/gallery.yml -->

{% assign folder = "/assets/img/gallery/" %}
{% assign shown = "|" %}
{% capture photos %}
{% for item in site.data.gallery %}
{% assign path = folder | append: item.file %}
{% assign match = site.static_files | where: "path", path %}
{% if match.size > 0 %}
{% assign shown = shown | append: path | append: "|" %}
{% include figure.liquid path=path sizes="(min-width: 768px) 300px, 95vw" alt=item.caption caption=item.caption zoomable=true %}
{% endif %}
{% endfor %}
{% for file in site.static_files %}
{% assign key = file.path | prepend: "|" | append: "|" %}
{% assign ext = file.extname | downcase %}
{% if file.path contains folder %}
{% unless shown contains key %}
{% if ext == ".jpg" or ext == ".jpeg" or ext == ".png" %}
{% include figure.liquid path=file.path sizes="(min-width: 768px) 300px, 95vw" alt=file.basename zoomable=true %}
{% endif %}
{% endunless %}
{% endif %}
{% endfor %}
{% endcapture %}
{% assign has_photos = photos | strip %}

{% if has_photos != "" %}

<div class="photo-grid">
{{ photos | strip_newlines }}
</div>

{% else %}

Photos coming soon.

{% endif %}
