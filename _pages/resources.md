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

<div class="tool-card" id="tool-lab">
  <div class="tool-card-header">
    <i aria-hidden="true" class="ti ti-package"></i>
    <div>
      <h3>Lab Inventory &amp; Tools</h3>
      <p>Reagents, cell lines and kits stocked in the Xu Lab, plus the LNP formulation calculator and the Prism template picker, all in one site.</p>
    </div>
    <div class="tool-card-actions">
      <button type="button" class="tool-fs">Fullscreen <span aria-hidden="true">⛶</span></button>
      <a href="https://lab-inventory-2s9.pages.dev/" target="_blank" rel="noopener">New tab <span aria-hidden="true">↗</span><span class="sr-only"> (opens in new tab)</span></a>
    </div>
  </div>
  <iframe
    class="tool-embed"
    src="https://lab-inventory-2s9.pages.dev/"
    title="Lab Inventory &amp; Tools"
    allowfullscreen
  ></iframe>
</div>

<script>
// "Fullscreen" expands the embedded site to the whole screen (Esc to leave),
// so it can be used in place without opening a new tab.
document.querySelectorAll('.tool-fs').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var frame = btn.closest('.tool-card').querySelector('.tool-embed');
    var req = frame && (frame.requestFullscreen || frame.webkitRequestFullscreen);
    if (req) { req.call(frame); } else { window.open(frame.src, '_blank', 'noopener'); }
  });
});
</script>
