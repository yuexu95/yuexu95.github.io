---
layout: page
permalink: /resources/
title: Resources
nav: true
nav_order: 6
navbar_social: true
---

<style>
{% include lab_pages/resources.css %}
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
    src="https://yuexu95-formulation.hf.space/?__theme=dark"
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
{% include lab_pages/resources.js %}
</script>
