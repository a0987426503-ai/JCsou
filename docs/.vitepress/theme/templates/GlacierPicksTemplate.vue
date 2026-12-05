<script setup lang="ts">
import { computed, ref } from 'vue';
import { useData } from 'vitepress';
import { BRAND_PROFILES } from '../../../data/brands';
import { resolveHref } from '../utils/glacierMotion';
import GlacierCouponBadge from '../components/GlacierCouponBadge.vue';

const { frontmatter } = useData();
const cycleFilter = ref<'all' | 'monthly' | 'payg' | 'coupon'>('all');

const pickSlugs = computed<string[]>(() => {
  const list = frontmatter.value.pickSlugs as string[] | undefined;
  return Array.isArray(list) && list.length ? list : BRAND_PROFILES.slice(0, 6).map((b) => b.slug);
});

const matchedBrands = computed(() => {
  return BRAND_PROFILES.filter((b) => pickSlugs.value.includes(b.slug)).filter((b) => {
    if (cycleFilter.value === 'monthly') return b.hasMonthlyEntry;
    if (cycleFilter.value === 'payg') return b.hasPayg;
    if (cycleFilter.value === 'coupon') return b.hasCoupon;
    return true;
  });
});
</script>

<template>
  <div class="glacier-container">
    <section class="glacier-panel glacier-reveal">
      <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px;">
        <span class="glacier-badge glacier-badge-cyan">二级商业选型专题</span>
        <span class="glacier-badge">{{ frontmatter.focusTag || '20:00—23:00 晚高峰选型' }}</span>
      </div>
      <h1 class="glacier-h1">{{ frontmatter.title }}</h1>
      <div
        v-if="frontmatter.verdict"
        style="margin: 12px 0 0; padding: 14px 16px; border-left: 4px solid var(--glacier-accent); background: var(--glacier-surface-tint); border-radius: 0 8px 8px 0;"
      >
        <strong style="display: block; font-size: 13.5px; color: var(--glacier-accent); margin-bottom: 4px;">
          专题选型结论摘要
        </strong>
        <p style="margin: 0; font-size: 14.5px; color: var(--glacier-ink);">{{ frontmatter.verdict }}</p>
      </div>
    </section>

    <section class="glacier-panel glacier-reveal">
      <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px;">
        <h2 class="glacier-section-title" style="margin: 0;">对比筛选与周期方案（{{ matchedBrands.length }} 家匹配）</h2>
        <div class="glacier-filter-bar" style="margin-bottom: 0;">
          <button type="button" class="glacier-filter-pill" :class="{ 'is-active': cycleFilter === 'all' }" @click="cycleFilter = 'all'">全部</button>
          <button type="button" class="glacier-filter-pill" :class="{ 'is-active': cycleFilter === 'monthly' }" @click="cycleFilter = 'monthly'">月付试测</button>
          <button type="button" class="glacier-filter-pill" :class="{ 'is-active': cycleFilter === 'payg' }" @click="cycleFilter = 'payg'">含不限时包</button>
          <button type="button" class="glacier-filter-pill" :class="{ 'is-active': cycleFilter === 'coupon' }" @click="cycleFilter = 'coupon'">含优惠码</button>
        </div>
      </div>

      <div class="glacier-grid-2">
        <article
          v-for="brand in matchedBrands"
          :key="brand.slug"
          class="glacier-brand-card"
          :class="{ 'is-flagship': brand.rank === 1 }"
        >
          <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px;">
            <div style="display: flex; align-items: center; gap: 8px;">
              <span class="glacier-mono" style="font-weight: 800; color: var(--glacier-accent);">#{{ brand.rank }}</span>
              <a :href="resolveHref(brand.detailPath)" style="font-size: 16px; font-weight: 800; color: var(--glacier-ink);">
                {{ brand.name }}
              </a>
            </div>
            <span class="glacier-badge" :class="{ 'glacier-badge-flagship': brand.rank === 1 }">{{ brand.badgeText }}</span>
          </div>

          <p style="margin: 0; font-size: 13.5px; color: var(--glacier-ink-muted);">{{ brand.peakSummary }}</p>
          <div style="font-size: 12.8px; padding: 8px 10px; border-radius: 6px; background: var(--glacier-surface-tint); border: 1px solid var(--glacier-border);">
            <strong>套餐梯度：</strong>{{ brand.compactQuotaSummary }}
          </div>

          <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; margin-top: auto;">
            <div style="display: flex; align-items: center; gap: 8px;">
              <GlacierCouponBadge
                v-if="brand.affiliate.couponCode"
                :code="brand.affiliate.couponCode"
                :hint="brand.affiliate.couponHint"
              />
              <span v-else class="glacier-badge">{{ brand.affiliate.couponHint }}</span>
            </div>
            <a
              class="glacier-btn glacier-btn-sm"
              :class="brand.rank === 1 ? 'glacier-btn-primary' : 'glacier-btn-outline'"
              :href="resolveHref(brand.affiliate.goPath)"
              target="_blank"
              rel="nofollow noopener noreferrer"
            >
              {{ brand.ctaLabel }}
            </a>
          </div>
        </article>
      </div>
    </section>

    <section class="glacier-panel glacier-prose glacier-prose-target glacier-reveal">
      <Content />
    </section>

    <section class="glacier-panel glacier-panel-compact glacier-reveal" style="background: var(--glacier-surface-tint);">
      <strong style="font-size: 13.5px; color: var(--glacier-ink);">商业边界与周期提示</strong>
      <p style="margin: 6px 0 0; font-size: 13px; color: var(--glacier-ink-muted);">
        所有品牌套餐定价、优惠码生效比例及节点可用区域均以服务商注册结算页实时信息为准。建议优先从最小月付周期实测晚高峰 20:00—23:00 体验，确认适配本地网络后再行升级周期。
      </p>
    </section>
  </div>
</template>
