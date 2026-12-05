---
layout: about
title: Home
permalink: /
nav: true
nav_order: 1
selected_papers: true
no_top_margin: true
join_cta: true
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
  border-radius: 16px;
  overflow: hidden;
  margin: 1rem 0 3rem;
  min-height: 26rem;
  display: flex;
  background: #06121f;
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
  padding: 3rem 2.75rem 2.5rem;
  /* darker on the left where the text sits, so the photo still shows on the right */
  background:
    linear-gradient(90deg, rgba(5,15,30,0.94) 0%, rgba(5,15,30,0.82) 45%, rgba(5,15,30,0.35) 100%),
    linear-gradient(to top, rgba(5,15,30,0.6) 0%, rgba(5,15,30,0) 60%);
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.hero-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  align-self: flex-start;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #cfe6ff;
  background: rgba(77,166,255,0.16);
  border: 1px solid rgba(77,166,255,0.45);
  border-radius: 999px;
  padding: 0.3rem 0.8rem;
  margin-bottom: 1.1rem;
}
.hero-eyebrow i { font-size: 0.95rem; color: #7cc0ff; }
.hero-title {
  font-size: 1.15rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: #9ccfff;
  margin: 0 0 0.35rem;
}
.hero-mission {
  font-size: 2.6rem;
  font-weight: 800;
  color: #fff;
  line-height: 1.12;
  max-width: 40rem;
  margin: 0 0 1rem;
  letter-spacing: -0.01em;
}
.hero-mission em {
  font-style: normal;
  color: #7cc0ff;
}
.hero-tagline {
  font-size: 1.08rem;
  color: #e3eef9;
  max-width: 38rem;
  line-height: 1.65;
  margin: 0 0 1.6rem;
}
.hero-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
}
.btn-hp {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.65rem 1.25rem;
  border-radius: 999px;
  font-size: 0.95rem;
  font-weight: 600;
  text-decoration: none !important;
  transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
  border: 1px solid rgba(255,255,255,0.5);
  color: #fff !important;
  background: rgba(255,255,255,0.08);
}
.btn-hp i { font-size: 1.05rem; }
.btn-hp:hover {
  background: rgba(255,255,255,0.2);
  border-color: #fff;
  transform: translateY(-2px);
}
.btn-hp.btn-primary-hp {
  background: #fff;
  border-color: #fff;
  color: #0a2a4a !important;
}
.btn-hp.btn-primary-hp:hover { background: #dcecff; border-color: #dcecff; }
.hero-affil {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 1.4rem;
  margin-top: 2rem;
  padding-top: 1.1rem;
  border-top: 1px solid rgba(255,255,255,0.18);
  font-size: 0.88rem;
  color: #c9d8e8;
}
.hero-affil span { display: inline-flex; align-items: center; gap: 0.4rem; }
.hero-affil i { color: #7cc0ff; font-size: 1rem; }

/* ── Section title ────────────────────────────── */
.home-section { margin-bottom: 3rem; }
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
  font-size: 1.35rem !important;
  font-weight: 700 !important;
  margin-bottom: 1.1rem !important;
  margin-top: 0 !important;
  padding-bottom: 0.45rem !important;
  border-bottom: 3px solid #4da6ff !important;
  display: inline-block !important;
}
.sec-head h2 a,
.post article > h2 a {
  text-decoration: none !important;
  color: inherit !important;
}
.sec-lead {
  font-size: 0.95rem;
  color: var(--global-text-color-light);
  max-width: 46rem;
  margin: -0.3rem 0 1.2rem;
}

/* ── Research focus cards ─────────────────────── */
.research-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.1rem;
}
.research-card {
  position: relative;
  display: flex;
  flex-direction: column;
  border: 1px solid var(--global-divider-color, #e0e0e0);
  border-radius: 14px;
  padding: 1.4rem 1.4rem 1.2rem;
  background: var(--global-card-bg-color);
  text-decoration: none !important;
  color: inherit !important;
  overflow: hidden;
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}
/* accent bar along the top of each card */
.research-card::before {
  content: "";
  position: absolute;
  left: 0; right: 0; top: 0;
  height: 4px;
  background: linear-gradient(90deg, #1a5276, #4da6ff);
}
.research-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 28px rgba(0,0,0,0.1);
  border-color: #4da6ff;
}
.rc-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.9rem;
}
.rc-num {
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--global-text-color-light);
}
.rc-icon-wrap {
  width: 46px;
  height: 46px;
  border-radius: 12px;
  background: linear-gradient(135deg, #0a2a4a, #1a5276);
  display: flex;
  align-items: center;
  justify-content: center;
}
.rc-icon-wrap i { font-size: 1.45rem; color: #7cc0ff; }
.research-card h3 {
  font-size: 1.05rem;
  font-weight: 700;
  margin: 0 0 0.45rem;
  color: var(--global-text-color);
}
.research-card p {
  font-size: 0.9rem;
  line-height: 1.6;
  color: var(--global-text-color-light);
  margin: 0 0 1rem;
}
.rc-more {
  margin-top: auto;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--global-accent-color);
}
.research-card:hover .rc-more { text-decoration: underline; }

/* ── Latest news cards ────────────────────────── */
.news-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.1rem;
}
.news-card {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  border: 1px solid var(--global-divider-color, #e0e0e0);
  border-radius: 14px;
  padding: 1.2rem 1.3rem;
  background: var(--global-card-bg-color);
  color: inherit !important;
  text-decoration: none !important;
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}
a.news-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 28px rgba(0,0,0,0.1);
  border-color: #4da6ff;
}
.news-card-date {
  align-self: flex-start;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--global-accent-color);
  background: rgba(77,166,255,0.12);
  border-radius: 6px;
  padding: 0.2rem 0.55rem;
}
.news-card-title {
  font-size: 0.97rem;
  font-weight: 600;
  line-height: 1.5;
  color: var(--global-text-color);
  margin: 0;
}
a.news-card:hover .news-card-title { color: var(--global-accent-color); }
.news-card-loc {
  margin-top: auto;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.8rem;
  color: var(--global-text-color-light);
}

/* ── Join CTA band ────────────────────────────── */
.join-band {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  margin: 3rem 0 2rem;
  padding: 2rem 2.2rem;
  border-radius: 16px;
  background: linear-gradient(135deg, #0a2a4a 0%, #154360 100%);
  color: #fff;
}
.join-band h2 {
  font-size: 1.4rem !important;
  font-weight: 800 !important;
  color: #fff !important;
  margin: 0 0 0.4rem !important;
  padding: 0 !important;
  border: 0 !important;
}
.join-band p { color: #d4e6f5; margin: 0; max-width: 40rem; line-height: 1.6; }
.join-band .btn-hp { flex-shrink: 0; }

@media (max-width: 900px) {
  .news-grid { grid-template-columns: 1fr; gap: 0.8rem; }
  .news-card { flex-direction: row; flex-wrap: wrap; align-items: baseline; column-gap: 0.8rem; }
  .news-card-title { flex: 1 1 60%; }
  .news-card-loc { flex-basis: 100%; margin-top: 0; }
}
@media (max-width: 760px) {
  .research-grid { grid-template-columns: 1fr; }
  /* icon on the left, title stacked above description on the right */
  .research-card {
    display: grid;
    grid-template-columns: auto 1fr;
    column-gap: 0.95rem;
    align-items: start;
    padding: 1.1rem 1rem 1rem;
  }
  .rc-top { grid-row: span 2; margin-bottom: 0; }
  .rc-num, .rc-more { display: none; }
  .research-card p { margin: 0; }
  .join-band { flex-direction: column; align-items: flex-start; padding: 1.6rem 1.4rem; }
}
@media (max-width: 600px) {
  .hero-wrap { min-height: 0; margin-bottom: 2.2rem; }
  .hero-content {
    padding: 1.6rem 1.25rem 1.4rem;
    background: linear-gradient(to top, rgba(5,15,30,0.95) 0%, rgba(5,15,30,0.85) 60%, rgba(5,15,30,0.6) 100%);
  }
  .hero-eyebrow { font-size: 0.68rem; padding: 0.25rem 0.65rem; margin-bottom: 0.9rem; }
  .hero-title { font-size: 1rem; }
  .hero-mission { font-size: 1.75rem; }
  .hero-tagline { font-size: 0.95rem; line-height: 1.55; margin-bottom: 1.2rem; }
  .hero-buttons { gap: 0.5rem; }
  .btn-hp { padding: 0.5rem 0.95rem; font-size: 0.85rem; }
  .hero-affil { font-size: 0.8rem; margin-top: 1.4rem; }
  .home-section { margin-bottom: 2.2rem; }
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
<section class="hero-wrap" aria-labelledby="hero-title">
  <div class="hero-bg"></div>
  <div class="hero-content">
    <span class="hero-eyebrow"><i class="ti ti-sparkles" aria-hidden="true"></i>Nucleic acid delivery · AI for science</span>
    <h1 class="hero-title" id="hero-title">Xu Lab</h1>
    <p class="hero-mission">AI-guided lipid nanoparticles for <em>pediatric precision medicine</em>.</p>
    <p class="hero-tagline">
      We engineer AI-driven platforms and ionizable lipid nanoparticles to turn nucleic acid delivery into precise medicines for pediatric cancer and genetic diseases.
    </p>
    <div class="hero-buttons">
      <a class="btn-hp btn-primary-hp" href="/research/"><i class="ti ti-microscope" aria-hidden="true"></i>Explore our research</a>
      <a class="btn-hp" href="/publications/"><i class="ti ti-book" aria-hidden="true"></i>Publications</a>
      <a class="btn-hp" href="/join/"><i class="ti ti-user-plus" aria-hidden="true"></i>Join Us</a>
    </div>
    <div class="hero-affil">
      <span><i class="ti ti-building-hospital" aria-hidden="true"></i>Center for Molecular Oncology and Cellular Therapeutics (MOCT)</span>
      <span><i class="ti ti-map-pin" aria-hidden="true"></i>Children's Mercy Research Institute, Kansas City, MO</span>
    </div>
  </div>
</section>

<!-- ── RESEARCH ───────────────────────────────────── -->
<section class="home-section" aria-labelledby="research-heading">
  <div class="sec-head">
    <h2 class="sec-title" id="research-heading">Research Focus</h2>
    <a class="sec-more" href="/research/">All research <span aria-hidden="true">→</span></a>
  </div>
  <p class="sec-lead">Three connected programs: build the data, learn from it, and turn it into therapies.</p>

  <div class="research-grid">
    <a class="research-card" href="/research/#lnp-engineering">
      <div class="rc-top">
        <div class="rc-icon-wrap"><i class="ti ti-flask" aria-hidden="true"></i></div>
        <span class="rc-num" aria-hidden="true">01</span>
      </div>
      <h3>Lipid Nanoparticle Engineering</h3>
      <p>Combinatorial ionizable-lipid libraries built on automated self-driving platforms, generating standardized structure–activity datasets.</p>
      <span class="rc-more">Learn more <span aria-hidden="true">→</span></span>
    </a>
    <a class="research-card" href="/research/#ai-delivery">
      <div class="rc-top">
        <div class="rc-icon-wrap"><i class="ti ti-brain" aria-hidden="true"></i></div>
        <span class="rc-num" aria-hidden="true">02</span>
      </div>
      <h3>AI for Drug Delivery</h3>
      <p>Foundation models trained on these datasets to discover and optimize lipids with tunable organ tropism.</p>
      <span class="rc-more">Learn more <span aria-hidden="true">→</span></span>
    </a>
    <a class="research-card" href="/research/#immunotherapy">
      <div class="rc-top">
        <div class="rc-icon-wrap"><i class="ti ti-dna" aria-hidden="true"></i></div>
        <span class="rc-num" aria-hidden="true">03</span>
      </div>
      <h3>Gene Therapeutics</h3>
      <p>Organ-targeted carriers translated into precise in vivo nucleic acid medicines against pediatric tumors.</p>
      <span class="rc-more">Learn more <span aria-hidden="true">→</span></span>
    </a>
  </div>
</section>
