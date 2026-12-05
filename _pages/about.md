---
layout: about
title: Home
permalink: /
nav: true
nav_order: 1
selected_papers: true
no_top_margin: true
announcements:
  enabled: true
  scrollable: false
  limit: 3
---

<style>
.post-header { display: none; }
.post > article { margin-top: 0 !important; padding-top: 0 !important; }
.container.mt-5 { margin-top: 0 !important; }

/* ── Hero ─────────────────────────────────────── */
.hero-wrap {
  position: relative;
  border-radius: 14px;
  overflow: hidden;
  margin: 1rem 0 2.6rem;
  min-height: 18.75rem;
  display: flex;
}
.hero-bg {
  position: absolute;
  inset: 0;
  background-image: url('/assets/img/cm_building.jpg');
  background-size: cover;
  background-position: center 30%;
}
.hero-content {
  position: relative;
  z-index: 1;
  width: 100%;
  padding: 2rem 2.2rem 1.8rem;
  background: linear-gradient(to top, rgba(5,15,30,0.9) 0%, rgba(5,15,30,0.55) 55%, rgba(5,15,30,0.1) 100%);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
}
.hero-title {
  font-size: 2.6rem;
  font-weight: 800;
  color: #fff;
  line-height: 1.1;
  margin-bottom: 0.5rem;
  text-shadow: 0 2px 8px rgba(0,0,0,0.6);
}
.hero-subtitle {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 1.15rem;
  color: #dbe9f6;
  margin-bottom: 0.15rem;
  text-shadow: 0 1px 6px rgba(0,0,0,0.7);
}
.hero-subtitle i { color: #4da6ff; font-size: 1.2rem; }
.hero-tagline {
  font-size: 1.2rem;
  color: #f0f8ff;
  max-width: 46rem;
  line-height: 1.65;
  margin: 0.9rem 0 1.3rem;
  text-shadow: 0 1px 6px rgba(0,0,0,0.7);
}
.hero-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}
.btn-hp {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.55rem 1.1rem;
  border-radius: 999px;
  font-size: 0.95rem;
  font-weight: 600;
  text-decoration: none !important;
  transition: all 0.2s ease;
  border: 1px solid rgba(255,255,255,0.45);
  color: #fff !important;
  background: rgba(255,255,255,0.08);
  backdrop-filter: blur(4px);
}
.btn-hp i { font-size: 1.05rem; }
.btn-hp:hover {
  background: rgba(255,255,255,0.2);
  border-color: #fff;
  transform: translateY(-2px);
}

/* ── Section title ────────────────────────────── */
.sec-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
}
.sec-more {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--global-accent-color) !important;
  text-decoration: none !important;
  white-space: nowrap;
}
.sec-more:hover { text-decoration: underline !important; }
.sec-title,
.sec-head h2,
.post article > h2 {
  font-size: 1.25rem !important;
  font-weight: 700 !important;
  margin-bottom: 1rem !important;
  margin-top: 0 !important;
  padding-bottom: 0.45rem !important;
  border-bottom: 3px solid #4da6ff !important;
  display: inline-block !important;
}
.sec-head-pubs { margin-top: 2.6rem; }
.sec-head-news { margin-top: 2.6rem; }
/* latest news list at the bottom of the homepage */
.news-home .news { font-size: 0.95rem !important; }
.sec-head h2 a,
.post article > h2 a {
  text-decoration: none !important;
  color: inherit !important;
}

/* ── Research focus cards ─────────────────────── */
.research-grid {
  display: grid;
  /* three equal cards spanning the centered page column */
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}
.research-card {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--global-divider-color, #e0e0e0);
  border-radius: 12px;
  padding: 1.2rem 1.2rem 1rem;
  background: rgba(77,166,255,0.04);
  text-decoration: none !important;
  color: inherit !important;
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}
.research-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 28px rgba(0,0,0,0.1);
  border-color: #4da6ff;
}
.rc-icon-wrap {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: linear-gradient(135deg, #0a2a4a, #1a5276);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 0.8rem;
}
.rc-icon-wrap i { font-size: 1.4rem; color: #4da6ff; }
.research-card h3 {
  font-size: 1rem;
  font-weight: 700;
  margin: 0 0 0.4rem;
  color: var(--global-text-color);
}
.research-card p {
  font-size: 0.85rem;
  line-height: 1.55;
  color: var(--global-text-color-light, #666);
  margin: 0 0 0.8rem;
}
.rc-more {
  margin-top: auto;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--global-accent-color);
}
.research-card:hover .rc-more { text-decoration: underline; }

@media (max-width: 760px) {
  .research-grid { grid-template-columns: 1fr; }
  /* icon on the left, title stacked above description on the right */
  .research-card {
    display: grid;
    grid-template-columns: auto 1fr;
    column-gap: 0.9rem;
    align-items: start;
    padding: 1rem;
  }
  .rc-icon-wrap { grid-row: span 2; margin-bottom: 0; }
  .rc-more { display: none; }
  .research-card p { margin: 0; }
}
@media (max-width: 600px) {
  .hero-wrap { min-height: 240px; margin-bottom: 2rem; }
  .hero-content { padding: 1.3rem 1.1rem; }
  .hero-title { font-size: 1.7rem; }
  .hero-subtitle { font-size: 0.85rem; align-items: flex-start; }
  .hero-subtitle i { margin-top: 0.15rem; }
  .hero-tagline { font-size: 0.92rem; line-height: 1.55; margin: 0.7rem 0 1rem; }
  .hero-buttons { gap: 0.45rem; }
  .btn-hp { padding: 0.4rem 0.8rem; font-size: 0.8rem; }
  .sec-head-pubs, .sec-head-news { margin-top: 2rem; }
}

/* ── Abbr badges (Cell, Nat. Biotechnol., etc.) ─ */
.publications abbr.badge {
  background: transparent !important;
  color: var(--global-accent-color) !important;
  border: 1.5px solid #4da6ff !important;
  font-size: 0.72rem !important;
  font-weight: 600 !important;
  border-radius: 6px !important;
  padding: 0.2rem 0.45rem !important;
  text-transform: none !important;
  letter-spacing: 0 !important;
}

/* ── Publication buttons ──────────────────────── */
.publications .btn.btn-sm.z-depth-0 {
  font-size: 0.72rem !important;
  padding: 0.15rem 0.55rem !important;
  border-radius: 20px !important;
  background: var(--global-bg-color) !important;
  color: var(--global-text-color) !important;
  font-weight: 600 !important;
  border: 1.5px solid #4da6ff !important;
  box-shadow: none !important;
  line-height: 1.6 !important;
  text-transform: none !important;
  letter-spacing: 0 !important;
}
.publications .btn.btn-sm.z-depth-0:hover {
  background: #0b5cc7 !important;
  border-color: #0b5cc7 !important;
  color: #fff !important;
}

/* ── Selected Publications (homepage): cover + journal only, one row of 5, Cell first ── */
.selected-compact {
  margin-top: 0 !important;
}
/* fixed-width covers, left-aligned (not stretched across the page column) */
.selected-compact ol.bibliography {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 11.44rem));
  justify-content: start;
  column-gap: 1.2rem;
  row-gap: 0;
  list-style: none;
  padding: 0;
}
.selected-compact ol.bibliography li {
  margin-bottom: 0;
}
/* Show only one row: the pinned Cell cover plus (columns - 1) others */
.selected-compact ol.bibliography li:nth-child(n+7 of :not(:has(.pin-first))) {
  display: none;
}
.selected-compact ol.bibliography li:has(.pin-first) {
  order: -1;
}
.compact-pub-card {
  display: flex;
  flex-direction: column;
  text-decoration: none !important;
  transition: transform 0.2s ease;
}
.compact-pub-card:hover {
  transform: translateY(-4px);
}
.compact-pub-card .preview {
  width: 100%;
  /* uniform journal-cover box; cover crops the few % of mismatch so every cover is the same size */
  aspect-ratio: 3 / 4;
  object-fit: cover;
  object-position: top center;
  background: var(--global-bg-color);
  border-radius: 2px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.12);
}
.compact-pub-journal {
  font-size: 1.0rem;
  font-weight: 500;
  font-style: italic;
  text-align: center;
  color: var(--global-text-color);
  margin-top: 0.01rem;
  line-height: 1.3;
}
.compact-pub-card:hover .compact-pub-journal {
  color: var(--global-accent-color);
}
.compact-pub-year {
  font-style: normal;
  color: var(--global-text-color-light, #888);
}
@media (max-width: 900px) {
  .selected-compact ol.bibliography { grid-template-columns: repeat(3, 1fr); }
  .selected-compact ol.bibliography li:nth-child(n+3 of :not(:has(.pin-first))) { display: none; }
}
@media (max-width: 460px) {
  .selected-compact ol.bibliography { grid-template-columns: repeat(2, 1fr); }
  .selected-compact ol.bibliography li:nth-child(n+2 of :not(:has(.pin-first))) { display: none; }
}
</style>

<!-- ── HERO ─────────────────────────────────────── -->
<div class="hero-wrap">
  <div class="hero-bg"></div>
  <div class="hero-content">
    <h1 class="hero-title">Xu Lab</h1>
    <div class="hero-subtitle"><i class="ti ti-building-hospital" aria-hidden="true"></i>Center for Molecular Oncology and Cellular Therapeutics (MOCT)</div>
    <div class="hero-subtitle"><i class="ti ti-map-pin" aria-hidden="true"></i>Children's Mercy Research Institute, Kansas City, MO</div>
    <div class="hero-tagline">
      Engineering AI-driven platforms and ionizable lipid nanoparticles to transform nucleic acid delivery into precision medicine for pediatric cancer and genetic diseases.
    </div>
    <div class="hero-buttons">
      <a class="btn-hp" href="/news/"><i class="ti ti-news" aria-hidden="true"></i>News</a>
      <a class="btn-hp" href="/members/"><i class="ti ti-users" aria-hidden="true"></i>Members</a>
      <a class="btn-hp" href="/join/"><i class="ti ti-user-plus" aria-hidden="true"></i>Join Us</a>
    </div>
  </div>
</div>

<!-- ── RESEARCH ───────────────────────────────────── -->
<div class="sec-head">
  <h2 class="sec-title">Research Focus</h2>
  <a class="sec-more" href="/research/">All research <span aria-hidden="true">→</span></a>
</div>

<div class="research-grid">
  <a class="research-card" href="/research/#lnp-engineering">
    <div class="rc-icon-wrap"><i class="ti ti-flask" aria-hidden="true"></i></div>
    <h3>Lipid Nanoparticle Engineering</h3>
    <p>Combinatorial ionizable-lipid libraries built on automated self-driving platforms, generating standardized structure–activity datasets.</p>
    <span class="rc-more">Learn more <span aria-hidden="true">→</span></span>
  </a>
  <a class="research-card" href="/research/#ai-delivery">
    <div class="rc-icon-wrap"><i class="ti ti-brain" aria-hidden="true"></i></div>
    <h3>AI for Drug Delivery</h3>
    <p>Foundation models trained on these datasets to discover and optimize lipids with tunable organ tropism.</p>
    <span class="rc-more">Learn more <span aria-hidden="true">→</span></span>
  </a>
  <a class="research-card" href="/research/#immunotherapy">
    <div class="rc-icon-wrap"><i class="ti ti-dna" aria-hidden="true"></i></div>
    <h3>Gene Therapeutics</h3>
    <p>Organ-targeted carriers translated into precise in vivo nucleic acid medicines against pediatric tumors.</p>
    <span class="rc-more">Learn more <span aria-hidden="true">→</span></span>
  </a>
</div>
