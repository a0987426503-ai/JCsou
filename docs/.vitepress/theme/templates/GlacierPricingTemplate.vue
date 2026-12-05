<script setup lang="ts">
import { computed, ref } from 'vue';
import { useData } from 'vitepress';
import { BRAND_PROFILES } from '../../../data/brands';
import { resolveHref } from '../utils/glacierMotion';
import GlacierPricingSpectrum from '../components/GlacierPricingSpectrum.vue';
import GlacierCouponBadge from '../components/GlacierCouponBadge.vue';

const { frontmatter } = useData();
const cycleFilter = ref<'all' | 'monthly' | 'annual' | 'payg'>('all');

interface FlatPlanRow {
  brandRank: number;
  brandName: string;
  brandSlug: string;
  brandUrl: string;
  detailPath: string;
  couponCode: string | null;
  couponHint: string;
  planName: string;
  priceText: string;
  billingCycle: 'monthly' | 'quarterly' | 'annual' | 'payg';
  cycleLabel: string;
  quotaText: string;
  note: string;
}

const allPlanRows = computed<FlatPlanRow[]>(() => {
  const rows: FlatPlanRow[] = [];
  for (const b of BRAND_PROFILES) {
    if (b.plans.length > 0) {
      for (const p of b.plans) {
        rows.push({
          brandRank: b.rank,
          brandName: b.name,
          brandSlug: b.slug,
          brandUrl: b.affiliate.goPath,
          detailPath: b.detailPath,
          couponCode: b.affiliate.couponCode,
          couponHint: b.affiliate.couponHint,
          planName: p.name,
          priceText: p.priceText,
          billingCycle: p.billingCycle,
          cycleLabel: p.cycleLabel,
          quotaText: p.quotaText,
          note: p.note,
        });
      }
    } else {
      rows.push({
        brandRank: b.rank,
        brandName: b.name,
        brandSlug: b.slug,
        brandUrl: b.affiliate.goPath,
        detailPath: b.detailPath,
        couponCode: b.affiliate.couponCode,
        couponHint: b.affiliate.couponHint,
        planName: '多梯度月付/年付可选',
        priceText: '结算页实时定价',
        billingCycle: 'monthly',
        cycleLabel: '多周期可选',
        quotaText: '具体档位与结算价以服务商页面为准',
        note: '建议进入注册面板后按最小月付周期开启测试',
      });
    }
  }
  return rows;
});

const visibleRows = computed(() => {
  if (cycleFilter.value === 'all') return allPlanRows.value;
  return allPlanRows.value.filter((r) => r.billingCycle === cycleFilter.value);
});
</script>

<template>
  <div class="glacier-container">
    <section class="glacier-panel glacier-reveal">
      <span class="glacier-badge glacier-badge-cyan" style="margin-bottom: 8px;">套餐价格数据库</span>
      <h1 class="glacier-h1">{{ frontmatter.title }}</h1>
      <p style="margin: 0; font-size: 14.5px; color: var(--glacier-ink-muted);">
        {{ frontmatter.description }}
      </p>
    </section>

    <GlacierPricingSpectrum />

    <section class="glacier-panel glacier-reveal">
      <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px;">
        <h2 class="glacier-section-title" style="margin: 0;">全站资费账本明细（当前显示 {{ visibleRows.length }} 条）</h2>
        <div class="glacier-filter-bar" style="margin-bottom: 0;">
          <button type="button" class="glacier-filter-pill" :class="{ 'is-active': cycleFilter === 'all' }" @click="cycleFilter = 'all'">全部周期</button>
          <button type="button" class="glacier-filter-pill" :class="{ 'is-active': cycleFilter === 'monthly' }" @click="cycleFilter = 'monthly'">月付 / 多周期</button>
          <button type="button" class="glacier-filter-pill" :class="{ 'is-active': cycleFilter === 'annual' }" @click="cycleFilter = 'annual'">年付档位</button>
          <button type="button" class="glacier-filter-pill" :class="{ 'is-active': cycleFilter === 'payg' }" @click="cycleFilter = 'payg'">不限时按量包</button>
        </div>
      </div>

      <div class="glacier-table-scroll">
        <table class="glacier-table">
          <thead>
            <tr>
              <th>品牌</th>
              <th>方案名称</th>
              <th>周期</th>
              <th>标示价格</th>
              <th>配额与备注</th>
              <th>优惠码</th>
              <th>直达</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(row, idx) in visibleRows" :key="row.brandSlug + '-' + idx" :class="{ 'is-flagship-row': row.brandRank === 1 }">
              <td style="white-space: nowrap;">
                <span class="glacier-mono" style="color: var(--glacier-accent); font-weight: 700;">#{{ row.brandRank }}</span>
                <a :href="resolveHref(row.detailPath)" style="margin-left: 4px; font-weight: 700; color: var(--glacier-ink);">{{ row.brandName }}</a>
              </td>
              <td><strong>{{ row.planName }}</strong></td>
              <td style="white-space: nowrap;">{{ row.cycleLabel }}</td>
              <td class="glacier-mono" style="font-weight: 700; color: var(--glacier-accent); white-space: nowrap;">{{ row.priceText }}</td>
              <td style="font-size: 12.8px; color: var(--glacier-ink-muted);">{{ row.quotaText }}（{{ row.note }}）</td>
              <td>
                <GlacierCouponBadge v-if="row.couponCode" :code="row.couponCode" :hint="row.couponHint" />
                <span v-else class="glacier-badge" style="font-size: 11.5px;">{{ row.couponHint }}</span>
              </td>
              <td>
                <a
                  class="glacier-btn glacier-btn-sm"
                  :class="row.brandRank === 1 ? 'glacier-btn-primary' : 'glacier-btn-outline'"
                  :href="resolveHref(row.brandUrl)"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                >
                  前往 {{ row.brandName }} 注册 / 选购
                </a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="glacier-panel glacier-prose glacier-prose-target glacier-reveal">
      <Content />
    </section>
  </div>
</template>
