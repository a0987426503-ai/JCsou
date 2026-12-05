<script setup lang="ts">
import { computed } from 'vue';
import { useData } from 'vitepress';
import { resolveHref } from '../utils/glacierMotion';

interface TrapItem {
  signal: string;
  risk: string;
  mitigation: string;
}

const { frontmatter } = useData();
const traps = computed<TrapItem[]>(() => (frontmatter.value.traps as TrapItem[]) || []);
const checklist = computed<string[]>(() => (frontmatter.value.checklist as string[]) || []);
</script>

<template>
  <div class="glacier-container" style="max-width: 980px;">
    <section class="glacier-panel glacier-reveal" style="border-color: #eab308; background: linear-gradient(135deg, #fffdf4 0%, #ffffff 60%);">
      <span class="glacier-badge glacier-badge-flagship" style="margin-bottom: 8px;">风险情报档案</span>
      <h1 class="glacier-h1">{{ frontmatter.title }}</h1>
      <p style="margin: 0; font-size: 14.8px; color: var(--glacier-ink-muted);">{{ frontmatter.description }}</p>
    </section>

    <section v-if="traps.length > 0" class="glacier-panel glacier-reveal">
      <h2 class="glacier-section-title">常见风险信号与反制识别</h2>
      <div class="glacier-table-scroll" style="margin-top: 12px;">
        <table class="glacier-table">
          <thead>
            <tr>
              <th>风险特征信号</th>
              <th>潜在成因与后果</th>
              <th>稳妥规避做法</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(t, i) in traps" :key="i">
              <td><strong>{{ t.signal }}</strong></td>
              <td style="color: var(--glacier-ink-muted);">{{ t.risk }}</td>
              <td style="color: var(--glacier-ok-ink);">{{ t.mitigation }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="glacier-panel glacier-prose glacier-prose-target glacier-reveal">
      <Content />
    </section>

    <section v-if="checklist.length > 0" class="glacier-panel glacier-reveal">
      <h2 class="glacier-section-title">订阅隔离与主备容灾实操清单</h2>
      <ul style="margin: 10px 0 0; padding-left: 20px; display: grid; gap: 8px; font-size: 14px;">
        <li v-for="(item, idx) in checklist" :key="idx">{{ item }}</li>
      </ul>
      <div style="margin-top: 14px; display: flex; flex-wrap: wrap; gap: 10px;">
        <a class="glacier-btn glacier-btn-primary glacier-btn-sm" :href="resolveHref('/dossier/pricing-ledger.html')">
          筛选含不限时备用包的品牌
        </a>
        <a class="glacier-btn glacier-btn-outline glacier-btn-sm" :href="resolveHref('/calculator.html')">
          用预算测算器规划主备搭配
        </a>
      </div>
    </section>
  </div>
</template>
