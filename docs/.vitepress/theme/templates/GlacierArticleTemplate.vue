<script setup lang="ts">
import { computed } from 'vue';
import { useData } from 'vitepress';
import { CONTENT_CATALOG } from '../../../data/catalog';
import { resolveHref } from '../utils/glacierMotion';

interface FaqItem {
  q: string;
  a: string;
}

const { frontmatter, page } = useData();
const faqs = computed<FaqItem[]>(() => (frontmatter.value.faqs as FaqItem[]) || []);

const relatedItems = computed(() => {
  const customPaths = frontmatter.value.related as string[] | undefined;
  if (Array.isArray(customPaths) && customPaths.length) {
    return CONTENT_CATALOG.filter((item) => customPaths.includes(item.url)).slice(0, 4);
  }
  const currentUrl = '/' + (page.value.relativePath || '').replace(/\.md$/, '.html');
  return CONTENT_CATALOG.filter(
    (item) => item.url !== currentUrl && item.category === frontmatter.value.category
  ).slice(0, 3);
});
</script>

<template>
  <div class="glacier-container" style="max-width: 960px;">
    <article class="glacier-panel glacier-reveal">
      <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px;">
        <span class="glacier-badge glacier-badge-cyan">{{ frontmatter.categoryLabel || '实战指南' }}</span>
        <span class="glacier-badge glacier-mono">更新 {{ frontmatter.updatedAt || '2026-12-05' }}</span>
      </div>
      <h1 class="glacier-h1">{{ frontmatter.title }}</h1>

      <div
        v-if="frontmatter.answerFirst"
        style="margin: 14px 0 20px; padding: 14px 16px; border-left: 4px solid var(--glacier-cyan); background: var(--glacier-surface-tint); border-radius: 0 8px 8px 0;"
      >
        <strong style="display: block; font-size: 13px; color: var(--glacier-cyan); margin-bottom: 4px;">
          核心结论（Answer-First）
        </strong>
        <p style="margin: 0; font-size: 14.5px; color: var(--glacier-ink);">{{ frontmatter.answerFirst }}</p>
      </div>

      <div class="glacier-prose glacier-prose-target">
        <Content />
      </div>
    </article>

    <section v-if="faqs.length > 0" class="glacier-panel glacier-reveal">
      <h2 class="glacier-section-title">常见问答（FAQ）</h2>
      <div style="display: grid; gap: 12px; margin-top: 12px;">
        <div
          v-for="(faq, idx) in faqs"
          :key="idx"
          style="padding: 12px 14px; border: 1px solid var(--glacier-border); border-radius: 8px; background: var(--glacier-surface-tint);"
        >
          <h3 style="margin: 0 0 6px; font-size: 14.5px; color: var(--glacier-ink);">{{ faq.q }}</h3>
          <p style="margin: 0; font-size: 13.5px; color: var(--glacier-ink-muted);">{{ faq.a }}</p>
        </div>
      </div>
    </section>

    <section v-if="relatedItems.length > 0" class="glacier-panel glacier-reveal">
      <h2 class="glacier-section-title">相关阅读</h2>
      <div class="glacier-grid-2" style="margin-top: 12px;">
        <a
          v-for="item in relatedItems"
          :key="item.id"
          class="glacier-brand-card"
          :href="resolveHref(item.url)"
        >
          <span class="glacier-badge" style="width: fit-content;">{{ item.categoryLabel }}</span>
          <strong style="font-size: 14.5px; color: var(--glacier-ink);">{{ item.title }}</strong>
          <span style="font-size: 12.8px; color: var(--glacier-ink-muted);">{{ item.summary }}</span>
        </a>
      </div>
    </section>
  </div>
</template>
