---
layout: page
permalink: /cv/
title: CV
nav: true
nav_order: 3
---

<!-- The CV shows again as soon as this file is back in assets/pdf/ -->

{% assign cv_path = "/assets/pdf/CV_Chuwen Zhang.pdf" %}
{% assign cv_file = site.static_files | where: "path", cv_path %}
{% assign cv_url = cv_path | relative_url | replace: " ", "%20" %}

{% if cv_file.size > 0 %}

See below or click <a href="{{ cv_url }}" target="_blank">CV</a>.

<object data="{{ cv_url }}" type="application/pdf" width="100%" height="1000px">
  <p>
    Unable to display the CV PDF in your browser.
    <a href="{{ cv_url }}" target="_blank">Open or download the PDF instead.</a>
  </p>
</object>

{% else %}

CV coming soon.

{% endif %}
