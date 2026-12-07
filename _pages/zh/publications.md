---
layout: page
permalink: /zh/publications/
title: 论文
nav: false
page_lang: zh-Hans
_styles: >
  /* page title (h1) stays available to screen readers */
  .post-header { position: absolute !important; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
  .post > article { margin-top: 0 !important; padding-top: 0 !important; }
---

<!-- Styles and script copied from _pages/publications.md; keep the two in step. Entries come from _bibliography/papers.bib. -->

<style>
.pub-header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-bottom: 1.2rem;
}
.pub-header-left {
  display: flex;
  align-items: baseline;
  gap: 0.75rem;
  flex-wrap: wrap;
}
.pub-main-title {
  font-size: 1.55rem;
  font-weight: 700;
  line-height: 1;
  margin: 0;
  padding-bottom: 0.45rem;
  border-bottom: 3px solid var(--lab-blue);
  display: inline-block;
}
.pub-desc {
  font-size: 0.85rem;
  color: var(--global-text-color-light, #888);
  margin: 0;
}
.pub-num {
  /* follows the body text: dark on a light background, light on a dark one */
  color: var(--global-text-color);
  font-weight: 400;
  margin-right: 0.35rem;
}
/* journal names (Science, Nature, …) bold and italic; the year stays regular.
   The <strong> needs naming directly: `.post article strong` sets it to normal
   weight, and a rule on the element beats one inherited from .periodical. */
.publications .periodical {
  font-weight: 400;
}
.publications .periodical strong {
  font-weight: 700;
}
.publications .periodical em {
  font-style: italic;
}
/* no year headings; the year filter at the top right is the only grouping control */
.publications h2.bibliography {
  display: none;
}
/* the headings used to separate the groups, so keep the gap between them */
.publications ol.bibliography {
  margin-bottom: 0;
}
.publications ol.bibliography + h2.bibliography + ol.bibliography {
  margin-top: 0;
}

/* the list sits in one tile, and the year filter matches the dark page */
.post .publications {
  background: var(--lab-tile);
  border-radius: 22px;
  box-shadow: 0 0 0 1px var(--lab-line), 0 12px 32px -14px var(--lab-shadow);
  padding: 12px 32px 20px;
}
#year-filter {
  background: var(--lab-tile);
  color: var(--lab-ink);
  border: 1px solid var(--lab-line);
  border-radius: 999px;
  padding: 4px 14px;
  font: inherit;
  font-size: 0.9rem;
}
#year-filter:focus-visible { outline: 2px solid var(--lab-blue); outline-offset: 2px; }
@media (max-width: 600px) {
  .post .publications { padding: 8px 18px 14px; }
}
</style>

<div class="pub-header-row">
  <div class="pub-header-left">
    <span class="pub-main-title">论文</span>
    <span class="pub-desc"><em>（<sup>*</sup> 共同第一作者；<sup>#</sup> 通讯作者）</em></span>
  </div>
  <label for="year-filter" class="sr-only">按年份筛选论文</label>
  <select id="year-filter" class="form-select" style="width: auto;">
    <option value="all">全部年份</option>
    <option value="2026">2026</option>
    <option value="2025">2025</option>
    <option value="2024">2024</option>
    <option value="2023">2023</option>
    <option value="2022">2022</option>
    <option value="2021">2021</option>
    <option value="2020">2020</option>
    <option value="2019">2019</option>
    <option value="2018">2018</option>
  </select>
</div>

<script>
document.addEventListener("DOMContentLoaded", function () {
  // number every paper, newest first: the newest gets the highest number
  var entries = document.querySelectorAll(".publications ol.bibliography > li");
  entries.forEach(function (li, i) {
    var title = li.querySelector(".title");
    if (!title) return;
    var num = document.createElement("span");
    num.className = "pub-num";
    num.textContent = entries.length - i + ".";
    title.insertBefore(num, title.firstChild);
  });

  document.getElementById("year-filter").addEventListener("change", function () {
    var selected = this.value;
    document.querySelectorAll("h2.bibliography").forEach(function (h2) {
      var year = h2.textContent.trim();
      var ol = h2.nextElementSibling;
      if (selected === "all" || year === selected) {
        h2.style.display = "";
        if (ol) ol.style.display = "";
      } else {
        h2.style.display = "none";
        if (ol) ol.style.display = "none";
      }
    });
  });
});
</script>

<div class="publications">

{% bibliography %}

</div>
