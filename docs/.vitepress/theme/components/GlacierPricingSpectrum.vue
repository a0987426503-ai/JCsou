<script setup lang="ts">
import { computed, ref } from 'vue';
import { BRAND_PROFILES } from '../../../data/brands';

const disclosedBrands = computed(() =>
  BRAND_PROFILES.filter((b) => b.startingMonthlyPrice !== null)
);

const maxPrice = 128;
const activeBrandSlug = ref(disclosedBrands.value[0]?.slug || 'huanqiuti');

const activeBrand = computed(
  () => disclosedBrands.value.find((b) => b.slug === activeBrandSlug.value) || disclosedBrands.value[0]
);
</script>

<template>
  <div class="glacier-panel glacier-panel-compact">
    <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 12px;">
      <div>
        <strong style="font-size: 14.5px; color: var(--glacier-ink);">已披露月付起步价与年付入口对比图谱（#1—#6）</strong>
        <span style="font-size: 12.5px; color: var(--glacier-ink-soft); margin-left: 8px;">悬停或点击条形查看完整档位区间</span>
      </div>
      <span class="glacier-badge">单位：人民币 CNY</span>
    </div>

    <div style="display: grid; gap: 10px;">
      <div
        v-for="brand in disclosedBrands"
        :key="brand.slug"
        role="button"
        tabindex="0"
        style="display: grid; grid-template-columns: 110px 1fr 130px; align-items: center; gap: 12px; cursor: pointer; padding: 6px 8px; border-radius: 8px;"
        :style="{ background: activeBrand.slug === brand.slug ? 'var(--glacier-surface-alt)' : 'transparent' }"
        @mouseenter="activeBrandSlug = brand.slug"
        @focus="activeBrandSlug = brand.slug"
        @click="activeBrandSlug = brand.slug"
      >
        <div style="font-weight: 700; font-size: 13.5px; color: var(--glacier-ink); white-space: nowrap;">
          #{{ brand.rank }} {{ brand.name }}
        </div>
        <div style="height: 16px; background: #e6eff6; border-radius: 999px; overflow: hidden; position: relative;">
          <div
            style="height: 100%; border-radius: 999px; transition: width 0.25s ease;"
            :style="{
              width: Math.max(18, Math.round(((brand.startingMonthlyPrice || 20) / maxPrice) * 100)) + '%',
              background: brand.rank === 1 ? 'linear-gradient(90deg, #b45309, #d97706)' : 'linear-gradient(90deg, #0b6aa2, #0b8a9e)'
            }"
          />
        </div>
        <div class="glacier-mono" style="font-size: 12.5px; text-align: right; color: var(--glacier-ink); white-space: nowrap;">
          ¥{{ brand.startingMonthlyPrice }}/月起 · 年¥{{ brand.annualEntryPrice }}
        </div>
      </div>
    </div>

    <div
      v-if="activeBrand"
      style="margin-top: 12px; padding: 11px 14px; border: 1px solid var(--glacier-border); border-radius: 8px; background: var(--glacier-surface-tint); font-size: 13px;"
    >
      <strong>{{ activeBrand.name }}</strong>（优惠码：<span class="glacier-mono">{{ activeBrand.affiliate.couponCode || '无' }}</span>）：
      {{ activeBrand.compactQuotaSummary }}
    </div>
  </div>
</template>
