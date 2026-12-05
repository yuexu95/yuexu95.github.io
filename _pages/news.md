---
layout: page
permalink: /news/
title: News
nav: true
nav_order: 5
navbar_social: true
_styles: >
  /* page title (h1) stays available to screen readers */
  .post-header { position: absolute !important; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
  .post > article { margin-top: 0 !important; padding-top: 0 !important; }
---

<style>
.sec-title {
  font-size: 1.55rem;
  font-weight: 700;
  padding-bottom: 0.45rem;
  border-bottom: 3px solid #3D9BE9;
  display: inline-block;
  margin-bottom: 1.2rem;
}
/* larger news text, still below the section title size */
.news .news-item {
  font-size: 1.2rem;
  line-height: 1.6;
}
/* the list sits in one tile, like the news on the home page */
.news .news-list {
  background: #1E2127;
  border-radius: 22px;
  box-shadow: 0 0 0 1px rgba(255,255,255,.06), 0 12px 32px -14px rgba(0,0,0,.6);
  padding: 8px 32px;
}
.news .news-list .news-item {
  padding: 18px 0;
  margin: 0;
  border-top: 1px solid rgba(255,255,255,.07);
}
.news .news-list .news-item:first-child { border-top: 0; }
.news .news-date,
.news .news-date a {
  color: #8FCBF5;
  font-size: 1rem;
  text-decoration: none;
}
.news .news-date a:hover { text-decoration: underline; }
.news .news-location { color: #A3A8B0; }
@media (max-width: 600px) {
  .news .news-list { padding: 4px 20px; }
  .news .news-item { font-size: 1.02rem; }
}
</style>

<h2 class="sec-title">News</h2>

{% include news.liquid limit=false %}
