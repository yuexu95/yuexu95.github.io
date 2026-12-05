---
layout: page
permalink: /resources/
title: Resources
nav: true
nav_order: 6
navbar_social: true
---

<style>
/* page title (h1) stays available to screen readers */
.post-header { position: absolute !important; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
.post > article { margin-top: 0 !important; padding-top: 0 !important; }

.resource-header {
  margin-bottom: 2rem;
}
.resource-header h2 {
  font-size: 1.55rem;
  font-weight: 700;
  padding-bottom: 0.45rem;
  border-bottom: 3px solid #3D9BE9;
  display: inline-block;
  margin-bottom: 0.6rem;
}
.resource-header p {
  font-size: 0.95rem;
  color: var(--global-text-color-light, #666);
}

.tool-card {
  border: 1px solid var(--global-divider-color, #e0e0e0);
  background: #1E2127;
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 2.5rem;
}
.tool-card-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.2rem 1.5rem;
  background: rgba(61,155,233,.14);
  color: #EDEFF2;
}
.tool-card-header i {
  font-size: 1.6rem;
  color: #3D9BE9;
}
.tool-card-header h3 {
  font-size: 1.05rem;
  font-weight: 700;
  margin: 0 0 0.15rem;
  color: #EDEFF2;
}
.tool-card-header p {
  font-size: 0.82rem;
  color: #8FCBF5;
  margin: 0;
}
.tool-card-header a {
  margin-left: auto;
  font-size: 0.8rem;
  color: #3D9BE9;
  text-decoration: none;
  border: 1px solid #3D9BE9;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  white-space: nowrap;
  flex-shrink: 0;
}
.tool-card-header a:hover { background: rgba(61,155,233,0.15); }
.tool-embed {
  width: 100%;
  height: 700px;
  border: none;
  display: block;
}

.tool-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}
.tool-tab {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.9rem;
  font-weight: 600;
  padding: 0.4rem 1rem;
  border: 1px solid #3D9BE9;
  border-radius: 20px;
  background: transparent;
  color: var(--global-text-color);
  cursor: pointer;
}
.tool-tab:hover { background: rgba(61,155,233,0.15); }
.tool-tab.active {
  background: #0A6FC2;
  border-color: #0A6FC2;
  color: #EDEFF2;
}
.tool-card[hidden] { display: none; }

@media (max-width: 600px) {
  /* move the "Open in full" button below the title so the text isn't squeezed */
  .tool-card-header { flex-wrap: wrap; align-items: flex-start; gap: 0.6rem 0.8rem; padding: 1rem 1.1rem; }
  .tool-card-header > div { flex: 1 1 calc(100% - 2.4rem); min-width: 0; }
  .tool-card-header a { margin-left: 2.4rem; }
  .tool-tab { font-size: 0.85rem; padding: 0.35rem 0.85rem; }
  .tool-embed { height: 600px; }
}

/* a dark ground while an embedded tool loads */
.tool-card iframe { background: #1E2127; }
</style>

<div class="resource-header">
  <h2>Tools & Resources</h2>
  <p>Interactive tools developed by the Xu Lab to support lipid nanoparticle research and nucleic acid delivery.</p>
</div>

<div class="tool-tabs" role="tablist" aria-label="Lab tools">
  <button type="button" class="tool-tab active" role="tab" id="tab-tool-formulation" aria-selected="true" aria-controls="tool-formulation" tabindex="0" data-target="tool-formulation"><i class="ti ti-calculator" aria-hidden="true"></i> LNP Formulation Calculator</button>
  <button type="button" class="tool-tab" role="tab" id="tab-tool-inventory" aria-selected="false" aria-controls="tool-inventory" tabindex="-1" data-target="tool-inventory"><i class="ti ti-package" aria-hidden="true"></i> Lab Inventory</button>
  <button type="button" class="tool-tab" role="tab" id="tab-tool-dataviz" aria-selected="false" aria-controls="tool-dataviz" tabindex="-1" data-target="tool-dataviz"><i class="ti ti-chart-bar" aria-hidden="true"></i> Data Visualization</button>
</div>

<div class="tool-card" id="tool-formulation" role="tabpanel" aria-labelledby="tab-tool-formulation">
  <div class="tool-card-header">
    <i aria-hidden="true" class="ti ti-calculator"></i>
    <div>
      <h3>LNP Formulation Calculator</h3>
      <p>Calculate molar ratios, component masses, and formulation parameters for lipid nanoparticle preparation.</p>
    </div>
    <a href="https://huggingface.co/spaces/YUEXU95/formulation" target="_blank" rel="noopener">Open in full <span aria-hidden="true">↗</span><span class="sr-only"> (opens in new tab)</span></a>
  </div>
  <iframe
    class="tool-embed"
    src="https://yuexu95-formulation.hf.space"
    title="LNP Formulation Calculator"
    allow="accelerometer; camera; microphone"
  ></iframe>
</div>

<div class="tool-card" id="tool-inventory" role="tabpanel" aria-labelledby="tab-tool-inventory" hidden>
  <div class="tool-card-header">
    <i aria-hidden="true" class="ti ti-package"></i>
    <div>
      <h3>Lab Inventory</h3>
      <p>Track reagents, lipids, and supplies stocked in the Xu Lab.</p>
    </div>
    <a href="https://lab-inventory-2s9.pages.dev/" target="_blank" rel="noopener">Open in full <span aria-hidden="true">↗</span><span class="sr-only"> (opens in new tab)</span></a>
  </div>
  <iframe
    class="tool-embed"
    src="https://lab-inventory-2s9.pages.dev/"
    title="Lab Inventory"
    loading="lazy"
  ></iframe>
</div>

<div class="tool-card" id="tool-dataviz" role="tabpanel" aria-labelledby="tab-tool-dataviz" hidden>
  <div class="tool-card-header">
    <i aria-hidden="true" class="ti ti-chart-bar"></i>
    <div>
      <h3>Data Visualization</h3>
      <p>Explore and visualize Xu Lab experimental data.</p>
    </div>
    <a href="https://datavisualization.cpuxuyue.workers.dev/" target="_blank" rel="noopener">Open in full <span aria-hidden="true">↗</span><span class="sr-only"> (opens in new tab)</span></a>
  </div>
  <iframe
    class="tool-embed"
    src="https://datavisualization.cpuxuyue.workers.dev/"
    title="Data Visualization"
    loading="lazy"
  ></iframe>
</div>

<script>
  (function () {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('.tool-tab'));
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.classList.toggle('active', on);
        t.setAttribute('aria-selected', on);
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.dataset.target).hidden = !on;
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { select(tab, false); });
      // WAI-ARIA tabs pattern: arrows move between tabs, Home/End jump to ends
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
        else if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
        else if (e.key === 'Home') next = tabs[0];
        else if (e.key === 'End') next = tabs[tabs.length - 1];
        if (next) { e.preventDefault(); select(next, true); }
      });
    });
  })();
</script>
