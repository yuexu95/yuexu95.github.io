---
layout: page
permalink: /zh/resources/
title: 资源
nav: false
page_lang: zh-Hans
---

<style>
{% include lab_pages/resources.css %}
</style>

<div class="resource-header">
  <h2>工具与资源</h2>
  <p>Xu Lab 开发的交互式工具，服务于脂质纳米颗粒研究和核酸递送。</p>
</div>

<div class="tool-card" id="tool-lab">
  <div class="tool-card-header">
    <i aria-hidden="true" class="ti ti-package"></i>
    <div>
      <h3>实验室库存与工具</h3>
      <p>Xu Lab 现有的试剂、细胞系和试剂盒，以及 LNP 配方计算器和 Prism 模板选择器，都在同一个网站里。</p>
    </div>
    <div class="tool-card-actions">
      <button type="button" class="tool-fs">全屏 <span aria-hidden="true">⛶</span></button>
      <a href="https://lab-inventory-2s9.pages.dev/" target="_blank" rel="noopener">新标签页 <span aria-hidden="true">↗</span><span class="sr-only">（在新标签页打开）</span></a>
    </div>
  </div>
  <iframe
    class="tool-embed"
    src="https://lab-inventory-2s9.pages.dev/"
    title="实验室库存与工具"
    allowfullscreen
  ></iframe>
</div>

<script>
// “全屏”把嵌入的网站放大到整个屏幕（按 Esc 退出），不用另开标签页就能直接使用。
document.querySelectorAll('.tool-fs').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var frame = btn.closest('.tool-card').querySelector('.tool-embed');
    var req = frame && (frame.requestFullscreen || frame.webkitRequestFullscreen);
    if (req) { req.call(frame); } else { window.open(frame.src, '_blank', 'noopener'); }
  });
});
</script>
