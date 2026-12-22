---
layout: page
title: Popularity vs. ItemCF
description: How much history does a user need before personalization beats simply recommending what is popular?
summary: How much history does a user need before item-based collaborative filtering beats a popularity list? A baseline comparison on four public datasets.
tools: Java MapReduce, Trino, Python
img: /assets/img/popularity-vs-itemcf.svg
img_alt: "Recall@20 by history length: ItemCF climbs above both popularity baselines on Yelp and stays below both on KuaiRand-27K"
github: https://github.com/cwzhang05/popularity-vs-itemcf
importance: 1
_styles: |
  .pvi { --s-item: #257de0; --s-all: #f47230; --s-recent: #00b894; --v-ink: #191919; --v-ink2: #666666; --v-grid: #e7e7e7; --v-axis: #c2c2c2; --v-surface: #ffffff; }
  html[data-theme="dark"] .pvi { --s-item: #338ced; --s-all: #e76624; --s-recent: #00a888; --v-ink: #efefef; --v-ink2: #9c9c9c; --v-grid: #303030; --v-axis: #474747; --v-surface: #1c1c1d; }
  .pvi { position: relative; margin: 1.25rem 0 2.25rem; }
  .pvi-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1.25rem; margin: 1.5rem 0 2rem; padding: 0; }
  .pvi-stats dt { font-size: 1.9rem; font-weight: 500; line-height: 1.2; }
  .pvi-stats dd { margin: 0; color: var(--global-text-color-light); font-size: 0.9rem; }
  .pvi-steps { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 0.75rem; padding: 0; margin: 1.25rem 0 2rem; list-style: none; }
  .pvi-steps li { padding: 0.75rem 0.9rem; border: 1px solid var(--global-divider-color); border-radius: 6px; font-size: 0.9rem; }
  .pvi-steps strong { display: block; font-size: 1rem; }
  .pvi-legend { display: flex; flex-wrap: wrap; gap: 0.4rem 1.25rem; margin-bottom: 0.75rem; font-size: 0.9rem; }
  .pvi-key { display: inline-block; width: 18px; height: 3px; margin-right: 6px; border-radius: 2px; vertical-align: middle; }
  .pvi-panels { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; }
  .pvi-panel h4 { margin: 0; font-size: 1rem; font-weight: 500; }
  .pvi-panel p { margin: 0 0 0.25rem; color: var(--v-ink2); font-size: 0.8rem; }
  .pvi svg { display: block; width: 100%; overflow: visible; }
  .pvi svg text { fill: var(--v-ink2); font-size: 12px; font-weight: 400; }
  .pvi svg text.strong { fill: var(--v-ink); }
  .pvi svg [tabindex]:focus { outline: none; }
  .pvi svg [tabindex]:focus-visible { outline: 2px solid var(--global-theme-color); outline-offset: 2px; }
  .pvi-tip { position: absolute; z-index: 5; padding: 0.45rem 0.65rem; border: 1px solid var(--v-axis); border-radius: 6px; background: var(--v-surface); font-size: 0.82rem; line-height: 1.45; pointer-events: none; white-space: nowrap; }
  .pvi-tip[hidden] { display: none; }
  .pvi-tip b { font-weight: 600; margin-right: 6px; }
  .pvi-note { margin: 0.75rem 0 0; color: var(--v-ink2); font-size: 0.85rem; }
  .pvi details { margin-top: 0.75rem; font-size: 0.9rem; }
  .pvi summary { cursor: pointer; color: var(--global-theme-color); }
  .pvi .pvi-scroll { overflow-x: auto; }
  .pvi table { width: 100%; margin-top: 0.5rem; font-variant-numeric: tabular-nums; }
  .pvi th, .pvi td { padding: 0.3rem 0.9rem 0.3rem 0; text-align: right; }
  .pvi th:first-child, .pvi td:first-child { text-align: left; }
---

Many users of a recommender system have only a few recorded interactions. This project tests whether item-based collaborative filtering (ItemCF) already helps such users, or whether a list of popular items is the better default. It compares both on Amazon Video Games, KuaiRand (short video), Yelp and MovieLens under one set of rules.

It was a group project for _Realtime and Big Data Analytics_ at NYU. [View the code]({{ page.github }}) or [read the final report (PDF)](https://github.com/cwzhang05/popularity-vs-itemcf/blob/main/docs/Final_Report.pdf).

<dl class="pvi-stats">
<div><dt>4</dt><dd>public datasets from four domains</dd></div>
<div><dt>323M</dt><dd>log records read for KuaiRand-27K</dd></div>
<div><dt>1 item</dt><dd>of history is enough for ItemCF to beat both baselines on Yelp</dd></div>
<div><dt>2.5×</dt><dd>recall of a one-day popularity window over a seven-day one on KuaiRand-27K</dd></div>
</dl>

## More history helps, but only in some domains

Recall@20 is the share of a user's future items that appear in a top-20 list. ItemCF sees 1, 3, 5 or 10 known items per user; the popularity lists do not use them, so their lines are flat.

<div class="pvi" id="pvi-history"></div>

ItemCF passes all-time popularity on Yelp and MovieLens from the first known item. Recent popularity still leads on MovieLens, and by a wide margin on Amazon. KuaiRand-1K has only 194 eligible users, so its estimates are imprecise.

## Catalog turnover separates the two groups

The out-of-catalog share is the part of users' future items that never appeared in the training data, so no method here can recommend them.

<div class="pvi" id="pvi-turnover"></div>

ItemCF beats all-time popularity only on the two datasets where at most 16% of future items are new. This is a pattern across a handful of datasets, not a proven cause.

## The right popularity list is hard to beat

Matching popularity to the domain mattered more than adding history: a shorter window for short video, and the user's own city for local businesses.

<div class="pvi" id="pvi-context"></div>

## How it was built

<ol class="pvi-steps">
<li><strong>Profile and clean</strong>Java MapReduce on each raw dataset</li>
<li><strong>Split by time</strong>Train on the past, test on later interactions</li>
<li><strong>ItemCF</strong>Item similarities with Java MapReduce</li>
<li><strong>Popularity</strong>All-time and recent lists with Trino</li>
<li><strong>Evaluate</strong>Recall, NDCG and hit rate with Python</li>
</ol>

KuaiRand-27K was run on a local machine with the same code; the main experiments ran on a Hadoop cluster.

## Contribution

- Built the KuaiRand pipeline: ingestion, profiling and cleaning with Java MapReduce.
- Scaled the experiment from KuaiRand-1K to 27K (323M log records, 12,118 eligible users).
- Added significance tests (paired t, Wilcoxon, McNemar, Holm correction) and the recent-window analysis.
- Found that a one-day popularity window is 2.5× as accurate as a seven-day one.

<script defer src="{{ '/assets/js/popularity-itemcf.js' | relative_url }}"></script>
