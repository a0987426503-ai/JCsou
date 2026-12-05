<script setup lang="ts">
import { useData } from 'vitepress';
import GlacierTopologySvg from '../components/GlacierTopologySvg.vue';
import GlacierStickyToc from '../components/GlacierStickyToc.vue';
import GlacierReadingProgress from '../components/GlacierReadingProgress.vue';
import { resolveHref } from '../utils/glacierMotion';

const { frontmatter } = useData();
</script>

<template>
  <div class="glacier-container">
    <GlacierReadingProgress />

    <section class="glacier-panel glacier-reveal">
      <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 8px;">
        <span class="glacier-badge glacier-badge-cyan">原创性能观测报告</span>
        <span class="glacier-badge glacier-mono">观测时段：20:00—23:00 UTC+8</span>
      </div>
      <h1 class="glacier-h1">{{ frontmatter.title }}</h1>
      <p style="margin: 0 0 14px; font-size: 14.8px; color: var(--glacier-ink-muted);">{{ frontmatter.description }}</p>

      <div style="padding: 12px 14px; border-radius: 8px; background: var(--glacier-surface-tint); border: 1px solid var(--glacier-border); font-size: 13.5px;">
        <strong>测试口径与客观声明：</strong>
        {{ frontmatter.methodology || '本报告聚焦晚高峰跨网队列拥塞机制与个人宽带自检方法，不编造跨地区不可复现的静态测速跑分或虚假在线率百分比。' }}
      </div>
    </section>

    <GlacierTopologySvg />

    <div class="glacier-doc-layout">
      <section class="glacier-panel glacier-prose glacier-prose-target glacier-reveal">
        <Content />

        <div style="margin-top: 20px; padding-top: 14px; border-top: 1px solid var(--glacier-border); font-size: 13.5px;">
          <strong>复测延伸：</strong>
          <a :href="resolveHref('/telemetry/jitter-troubleshooting.html')">晚高峰卡顿 6 步排障</a> ·
          <a :href="resolveHref('/dossier/huanqiuti.html')">环球梯晚高峰架构拆解</a> ·
          <a :href="resolveHref('/calculator.html')">预算与配额测算器</a>
        </div>
      </section>

      <GlacierStickyToc title="观测报告目录" />
    </div>
  </div>
</template>
