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

<div class="tool-tabs" role="tablist" aria-label="实验室工具">
  <button type="button" class="tool-tab active" role="tab" id="tab-tool-formulation" aria-selected="true" aria-controls="tool-formulation" tabindex="0" data-target="tool-formulation"><i class="ti ti-calculator" aria-hidden="true"></i> LNP 配方计算器</button>
  <button type="button" class="tool-tab" role="tab" id="tab-tool-inventory" aria-selected="false" aria-controls="tool-inventory" tabindex="-1" data-target="tool-inventory"><i class="ti ti-package" aria-hidden="true"></i> 实验室库存</button>
  <button type="button" class="tool-tab" role="tab" id="tab-tool-dataviz" aria-selected="false" aria-controls="tool-dataviz" tabindex="-1" data-target="tool-dataviz"><i class="ti ti-chart-bar" aria-hidden="true"></i> 数据可视化</button>
</div>

<div class="tool-card" id="tool-formulation" role="tabpanel" aria-labelledby="tab-tool-formulation">
  <div class="tool-card-header">
    <i aria-hidden="true" class="ti ti-calculator"></i>
    <div>
      <h3>LNP 配方计算器</h3>
      <p>计算脂质纳米颗粒制备所需的摩尔比、各组分质量和配方参数。</p>
    </div>
    <a href="https://huggingface.co/spaces/YUEXU95/formulation" target="_blank" rel="noopener">全屏打开 <span aria-hidden="true">↗</span><span class="sr-only">（在新标签页打开）</span></a>
  </div>
  <iframe
    class="tool-embed"
    src="https://yuexu95-formulation.hf.space/?__theme=dark"
    title="LNP 配方计算器"
    allow="accelerometer; camera; microphone"
  ></iframe>
</div>

<div class="tool-card" id="tool-inventory" role="tabpanel" aria-labelledby="tab-tool-inventory" hidden>
  <div class="tool-card-header">
    <i aria-hidden="true" class="ti ti-package"></i>
    <div>
      <h3>实验室库存</h3>
      <p>记录 Xu Lab 现有的试剂、脂质和耗材。</p>
    </div>
    <a href="https://lab-inventory-2s9.pages.dev/" target="_blank" rel="noopener">全屏打开 <span aria-hidden="true">↗</span><span class="sr-only">（在新标签页打开）</span></a>
  </div>
  <iframe
    class="tool-embed"
    src="https://lab-inventory-2s9.pages.dev/"
    title="实验室库存"
    loading="lazy"
  ></iframe>
</div>

<div class="tool-card" id="tool-dataviz" role="tabpanel" aria-labelledby="tab-tool-dataviz" hidden>
  <div class="tool-card-header">
    <i aria-hidden="true" class="ti ti-chart-bar"></i>
    <div>
      <h3>数据可视化</h3>
      <p>浏览并可视化 Xu Lab 的实验数据。</p>
    </div>
    <a href="https://datavisualization.cpuxuyue.workers.dev/" target="_blank" rel="noopener">全屏打开 <span aria-hidden="true">↗</span><span class="sr-only">（在新标签页打开）</span></a>
  </div>
  <iframe
    class="tool-embed"
    src="https://datavisualization.cpuxuyue.workers.dev/"
    title="数据可视化"
    loading="lazy"
  ></iframe>
</div>

<script>
{% include lab_pages/resources.js %}
</script>
