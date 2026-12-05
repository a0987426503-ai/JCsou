<script setup lang="ts">
import { computed, nextTick, onMounted, watch } from 'vue';
import { useData, useRoute } from 'vitepress';
import { resolveHref, setupGlacierReveals } from './utils/glacierMotion';
import GlacierHeader from './components/GlacierHeader.vue';
import GlacierFooter from './components/GlacierFooter.vue';
import GlacierBackToTop from './components/GlacierBackToTop.vue';

import GlacierHomeTemplate from './templates/GlacierHomeTemplate.vue';
import GlacierHubTemplate from './templates/GlacierHubTemplate.vue';
import GlacierPicksTemplate from './templates/GlacierPicksTemplate.vue';
import GlacierArticleTemplate from './templates/GlacierArticleTemplate.vue';
import GlacierBrandTemplate from './templates/GlacierBrandTemplate.vue';
import GlacierDeepReviewTemplate from './templates/GlacierDeepReviewTemplate.vue';
import GlacierPricingTemplate from './templates/GlacierPricingTemplate.vue';
import GlacierCompareTemplate from './templates/GlacierCompareTemplate.vue';
import GlacierClientTemplate from './templates/GlacierClientTemplate.vue';
import GlacierEntityTemplate from './templates/GlacierEntityTemplate.vue';
import GlacierReportTemplate from './templates/GlacierReportTemplate.vue';
import GlacierRiskTemplate from './templates/GlacierRiskTemplate.vue';
import GlacierCalculatorTemplate from './templates/GlacierCalculatorTemplate.vue';
import GlacierSearchTemplate from './templates/GlacierSearchTemplate.vue';

const { frontmatter, page } = useData();
const route = useRoute();

const templateName = computed(() => (frontmatter.value.template as string) || 'article');
const isHome = computed(() => (page.value.relativePath || '') === 'index.md');

const breadcrumbs = computed(() => {
  const rel = (page.value.relativePath || '').replace(/\\/g, '/');
  if (!rel || rel === 'index.md') return [];
  const items: Array<{ label: string; href: string | null }> = [{ label: '首页', href: '/' }];
  const map: Record<string, string> = {
    'peak-rankings': '晚高峰榜',
    dossier: '品牌档案',
    telemetry: '线路观测',
    clients: '客户端志',
  };
  const segs = rel.split('/');
  if (segs.length >= 2 && map[segs[0]] && rel !== `${segs[0]}/index.md`) {
    items.push({ label: map[segs[0]], href: `/${segs[0]}/index.html` });
  }
  if (segs.length === 3 && segs[0] === 'dossier' && segs[1] === 'brands') {
    items.push({ label: '全部品牌档案', href: '/dossier/index.html' });
  }
  items.push({ label: (frontmatter.value.title as string) || page.value.title || '当前页', href: null });
  return items;
});

onMounted(() => {
  nextTick(setupGlacierReveals);
});

watch(
  () => route.path,
  () => {
    nextTick(setupGlacierReveals);
  }
);
</script>

<template>
  <div class="glacier-shell">
    <GlacierHeader />

    <main class="glacier-main" id="main-content">
      <div v-if="!isHome && !page.isNotFound && breadcrumbs.length" class="glacier-container">
        <nav class="glacier-breadcrumb" aria-label="面包屑导航">
          <template v-for="(bc, idx) in breadcrumbs" :key="idx">
            <span v-if="idx > 0" aria-hidden="true">/</span>
            <a v-if="bc.href" :href="resolveHref(bc.href)">{{ bc.label }}</a>
            <span v-else style="color: var(--glacier-ink); font-weight: 600;">{{ bc.label }}</span>
          </template>
        </nav>
      </div>

      <div v-if="page.isNotFound" class="glacier-container" style="max-width: 720px;">
        <section class="glacier-panel">
          <h1 class="glacier-h1">页面未找到（404）</h1>
          <p style="color: var(--glacier-ink-muted);">
            您访问的路径不存在或已调整，请返回首页百科索引或使用全站分类检索。
          </p>
          <div style="display: flex; gap: 10px; margin-top: 14px;">
            <a class="glacier-btn glacier-btn-primary" :href="resolveHref('/')">返回首页</a>
            <a class="glacier-btn glacier-btn-outline" :href="resolveHref('/search.html')">站内检索</a>
          </div>
        </section>
      </div>

      <template v-else>
        <GlacierHomeTemplate v-if="templateName === 'home'" />
        <GlacierHubTemplate v-else-if="templateName === 'hub'" />
        <GlacierPicksTemplate v-else-if="templateName === 'picks'" />
        <GlacierBrandTemplate v-else-if="templateName === 'brand'" />
        <GlacierDeepReviewTemplate v-else-if="templateName === 'deep-review'" />
        <GlacierPricingTemplate v-else-if="templateName === 'pricing'" />
        <GlacierCompareTemplate v-else-if="templateName === 'compare'" />
        <GlacierClientTemplate v-else-if="templateName === 'client'" />
        <GlacierEntityTemplate v-else-if="templateName === 'entity'" />
        <GlacierReportTemplate v-else-if="templateName === 'report'" />
        <GlacierRiskTemplate v-else-if="templateName === 'risk'" />
        <GlacierCalculatorTemplate v-else-if="templateName === 'calculator'" />
        <GlacierSearchTemplate v-else-if="templateName === 'search'" />
        <GlacierArticleTemplate v-else />
      </template>
    </main>

    <GlacierFooter />
    <GlacierBackToTop />
  </div>
</template>
