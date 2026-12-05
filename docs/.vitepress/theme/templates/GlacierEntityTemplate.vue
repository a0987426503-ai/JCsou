<script setup lang="ts">
import { computed } from 'vue';
import { useData } from 'vitepress';
import { resolveHref } from '../utils/glacierMotion';

interface RelatedEntity {
  label: string;
  role: string;
  href?: string;
}

const { frontmatter } = useData();
const entities = computed<RelatedEntity[]>(() => (frontmatter.value.relatedEntities as RelatedEntity[]) || []);
</script>

<template>
  <div class="glacier-container" style="max-width: 980px;">
    <section class="glacier-panel glacier-reveal">
      <span class="glacier-badge glacier-badge-cyan" style="margin-bottom: 8px;">技术实体知识档案</span>
      <h1 class="glacier-h1">{{ frontmatter.title }}</h1>
      <div
        v-if="frontmatter.definition"
        style="margin-top: 12px; padding: 14px 16px; background: var(--glacier-surface-tint); border: 1px solid var(--glacier-border); border-left: 4px solid var(--glacier-accent); border-radius: 0 8px 8px 0;"
      >
        <strong style="font-size: 13px; color: var(--glacier-accent);">术语定义与本质边界</strong>
        <p style="margin: 4px 0 0; font-size: 14.5px; color: var(--glacier-ink);">{{ frontmatter.definition }}</p>
      </div>
    </section>

    <section v-if="entities.length > 0" class="glacier-panel glacier-reveal">
      <h2 class="glacier-section-title">关联技术实体与协同关系</h2>
      <div class="glacier-grid-3" style="margin-top: 12px;">
        <div
          v-for="ent in entities"
          :key="ent.label"
          style="padding: 12px 14px; border: 1px solid var(--glacier-border); border-radius: 8px; background: var(--glacier-surface-tint);"
        >
          <strong style="display: block; font-size: 14.5px; color: var(--glacier-ink);">
            <a v-if="ent.href" :href="resolveHref(ent.href)">{{ ent.label }}</a>
            <span v-else>{{ ent.label }}</span>
          </strong>
          <span style="font-size: 12.8px; color: var(--glacier-ink-muted);">{{ ent.role }}</span>
        </div>
      </div>
    </section>

    <section class="glacier-panel glacier-prose glacier-prose-target glacier-reveal">
      <Content />
    </section>

    <section v-if="frontmatter.boundaryNote" class="glacier-panel glacier-panel-compact glacier-reveal" style="background: #fff9f2; border-color: #f0cfa0;">
      <strong style="font-size: 13.5px; color: #8a4b08;">工程适用边界说明</strong>
      <p style="margin: 4px 0 0; font-size: 13.5px; color: var(--glacier-ink-muted);">{{ frontmatter.boundaryNote }}</p>
    </section>
  </div>
</template>
