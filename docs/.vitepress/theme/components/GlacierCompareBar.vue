<script setup lang="ts">
import { computed } from 'vue';
import { BRAND_MAP } from '../../../data/brands';
import { resolveHref, useCompareSelection } from '../utils/glacierMotion';

const { selectedSlugs } = useCompareSelection();

const selectedNames = computed(() =>
  selectedSlugs.value.map((slug) => BRAND_MAP[slug]?.name).filter(Boolean)
);
</script>

<template>
  <div v-if="selectedSlugs.length >= 2" class="glacier-compare-bar" role="region" aria-label="品牌对比选中栏">
    <span style="font-size: 13px;">
      已选对比（{{ selectedSlugs.length }}/4）：
      <strong>{{ selectedNames.join(' vs ') }}</strong>
    </span>
    <a
      class="glacier-btn glacier-btn-primary glacier-btn-sm"
      :href="resolveHref('/dossier/compare.html')"
    >
      进入横向对比
    </a>
  </div>
</template>
