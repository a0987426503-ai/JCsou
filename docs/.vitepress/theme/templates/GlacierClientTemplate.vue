<script setup lang="ts">
import { computed } from 'vue';
import { useData } from 'vitepress';
import { resolveHref } from '../utils/glacierMotion';
import GlacierStickyToc from '../components/GlacierStickyToc.vue';
import GlacierReadingProgress from '../components/GlacierReadingProgress.vue';

const { frontmatter } = useData();
const platforms = computed<string[]>(() => (frontmatter.value.platforms as string[]) || []);
const cores = computed<string[]>(() => (frontmatter.value.cores as string[]) || []);
const troubleshootSteps = computed<string[]>(() => (frontmatter.value.troubleshootSteps as string[]) || []);
</script>

<template>
  <div class="glacier-container">
    <GlacierReadingProgress />

    <section class="glacier-panel glacier-reveal">
      <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 8px;">
        <span class="glacier-badge glacier-badge-cyan">客户端知识百科</span>
        <span v-for="pf in platforms" :key="pf" class="glacier-badge">{{ pf }}</span>
        <span v-for="core in cores" :key="core" class="glacier-badge glacier-badge-ok">内核：{{ core }}</span>
      </div>
      <h1 class="glacier-h1">{{ frontmatter.title }}</h1>
      <p style="margin: 0; font-size: 14.8px; color: var(--glacier-ink-muted);">{{ frontmatter.description }}</p>
    </section>

    <div class="glacier-doc-layout">
      <div style="display: grid; gap: 20px;">
        <section class="glacier-panel glacier-prose glacier-prose-target glacier-reveal" style="margin-bottom: 0;">
          <Content />
        </section>

        <section v-if="troubleshootSteps.length > 0" class="glacier-panel glacier-reveal" style="margin-bottom: 0;">
          <h2 class="glacier-section-title">订阅导入与连接故障速查清单</h2>
          <ol style="margin: 10px 0 0; padding-left: 20px; display: grid; gap: 8px; font-size: 14px;">
            <li v-for="(step, idx) in troubleshootSteps" :key="idx">{{ step }}</li>
          </ol>
          <div style="margin-top: 14px;">
            <a class="glacier-btn glacier-btn-outline glacier-btn-sm" :href="resolveHref('/clients/subscription-errors.html')">
              查看完整订阅报错排障指南
            </a>
          </div>
        </section>
      </div>

      <GlacierStickyToc title="配置百科目录" />
    </div>
  </div>
</template>
