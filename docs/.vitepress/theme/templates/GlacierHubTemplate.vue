<script setup lang="ts">
import { computed, ref } from 'vue';
import { useData } from 'vitepress';
import { CONTENT_CATALOG, type ContentCategory } from '../../../data/catalog';
import { BRAND_PROFILES } from '../../../data/brands';
import { resolveHref } from '../utils/glacierMotion';

const { frontmatter } = useData();
const hubCategory = computed(() => (frontmatter.value.hubCategory as ContentCategory) || 'rankings');
const templateFilter = ref<string>('all');

const hubEntries = computed(() => {
  if (hubCategory.value === 'brands') {
    return CONTENT_CATALOG.filter((c) => c.category === 'brands' || c.category === 'pricing');
  }
  return CONTENT_CATALOG.filter((c) => c.category === hubCategory.value && c.templateType !== '一级专题首页');
});

const templateTypes = computed(() => {
  const set = new Set(hubEntries.value.map((e) => e.templateType));
  return Array.from(set);
});

const visibleEntries = computed(() => {
  if (templateFilter.value === 'all') return hubEntries.value;
  return hubEntries.value.filter((e) => e.templateType === templateFilter.value);
});
</script>

<template>
  <div class="glacier-container">
    <section class="glacier-panel glacier-reveal">
      <span class="glacier-badge glacier-badge-cyan" style="margin-bottom: 10px;">
        一级专题总览 · {{ frontmatter.sectionLabel || '专栏枢纽' }}
      </span>
      <h1 class="glacier-h1">{{ frontmatter.title }}</h1>
      <p style="font-size: 15px; color: var(--glacier-ink-muted); margin: 0 0 12px;">
        {{ frontmatter.description }}
      </p>
      <div class="glacier-prose">
        <Content />
      </div>
    </section>

    <section class="glacier-panel glacier-reveal">
      <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px;">
        <h2 class="glacier-section-title" style="margin: 0;">本栏目子专题与内容索引（{{ visibleEntries.length }} 篇）</h2>
      </div>

      <div v-if="templateTypes.length > 1" class="glacier-filter-bar">
        <button
          type="button"
          class="glacier-filter-pill"
          :class="{ 'is-active': templateFilter === 'all' }"
          @click="templateFilter = 'all'"
        >
          全部类型
        </button>
        <button
          v-for="tp in templateTypes"
          :key="tp"
          type="button"
          class="glacier-filter-pill"
          :class="{ 'is-active': templateFilter === tp }"
          @click="templateFilter = tp"
        >
          {{ tp }}
        </button>
      </div>

      <div class="glacier-grid-2">
        <a
          v-for="entry in visibleEntries"
          :key="entry.id"
          class="glacier-brand-card"
          :href="resolveHref(entry.url)"
        >
          <div style="display: flex; justify-content: space-between; gap: 8px;">
            <span class="glacier-badge">{{ entry.templateType }}</span>
            <span class="glacier-mono" style="font-size: 12px; color: var(--glacier-ink-soft);">{{ entry.updatedAt }}</span>
          </div>
          <strong style="font-size: 15.5px; color: var(--glacier-ink);">{{ entry.title }}</strong>
          <span style="font-size: 13.5px; color: var(--glacier-ink-muted);">{{ entry.summary }}</span>
        </a>
      </div>
    </section>

    <section v-if="hubCategory === 'brands'" class="glacier-panel glacier-reveal">
      <h2 class="glacier-section-title">15 家服务商独立档案直达</h2>
      <p class="glacier-section-sub">点击任一品牌进入独立资费、优惠码、协议支持与晚高峰适配档案页。</p>
      <div class="glacier-grid-3">
        <a
          v-for="b in BRAND_PROFILES"
          :key="b.slug"
          class="glacier-brand-card"
          :class="{ 'is-flagship': b.rank === 1 }"
          :href="resolveHref(b.detailPath)"
        >
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span class="glacier-mono" style="font-weight: 800; color: var(--glacier-accent);">#{{ b.rank }}</span>
            <span class="glacier-badge" :class="{ 'glacier-badge-flagship': b.rank === 1 }">{{ b.badgeText }}</span>
          </div>
          <strong style="font-size: 16px; color: var(--glacier-ink);">{{ b.name }}</strong>
          <span style="font-size: 13px; color: var(--glacier-ink-muted);">{{ b.compactQuotaSummary }}</span>
        </a>
      </div>
    </section>
  </div>
</template>
