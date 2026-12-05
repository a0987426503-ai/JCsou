<script setup lang="ts">
import { computed, ref } from 'vue';
import { useData } from 'vitepress';
import { BRAND_PROFILES } from '../../../data/brands';
import { resolveHref } from '../utils/glacierMotion';
import GlacierCouponBadge from '../components/GlacierCouponBadge.vue';

const { frontmatter } = useData();

const monthlyBudget = ref(40);
const needGb = ref(180);
const deviceCount = ref(2);
const usagePattern = ref<'daily' | 'backup' | 'annual'>('daily');

interface MatchedRecommendation {
  brandRank: number;
  brandName: string;
  brandSlug: string;
  detailPath: string;
  url: string;
  couponCode: string | null;
  couponHint: string;
  suggestedPlan: string;
  planPrice: string;
  reason: string;
}

const recommendations = computed<MatchedRecommendation[]>(() => {
  const results: MatchedRecommendation[] = [];

  if (usagePattern.value === 'backup') {
    const paygBrands = BRAND_PROFILES.filter((b) => b.hasPayg);
    for (const b of paygBrands) {
      const paygPlan = b.plans.find((p) => p.billingCycle === 'payg');
      results.push({
        brandRank: b.rank,
        brandName: b.name,
        brandSlug: b.slug,
        detailPath: b.detailPath,
        url: b.affiliate.goPath,
        couponCode: b.affiliate.couponCode,
        couponHint: b.affiliate.couponHint,
        suggestedPlan: paygPlan ? paygPlan.name : '不限时按量包',
        planPrice: paygPlan ? paygPlan.priceText : '结算页查看',
        reason: `支持不限时按量计费，避免月度未使用流量清零浪费，适合 ${deviceCount.value} 台设备低频或主备容灾。`,
      });
    }
    return results;
  }

  if (usagePattern.value === 'annual') {
    for (const b of BRAND_PROFILES.slice(0, 6)) {
      const annPlan = b.plans.find((p) => p.billingCycle === 'annual');
      if (annPlan) {
        results.push({
          brandRank: b.rank,
          brandName: b.name,
          brandSlug: b.slug,
          detailPath: b.detailPath,
          url: b.affiliate.goPath,
          couponCode: b.affiliate.couponCode,
          couponHint: b.affiliate.couponHint,
          suggestedPlan: annPlan.name,
          planPrice: annPlan.priceText,
          reason: `适合轻量年付（${annPlan.quotaText}）；建议仍先以入门月付试测 1 个月晚高峰表现后再锁定年度档。`,
        });
      }
    }
    return results;
  }

  // daily monthly pattern
  for (const b of BRAND_PROFILES.slice(0, 6)) {
    const monthlyPlans = b.plans.filter((p) => p.billingCycle === 'monthly');
    const best =
      monthlyPlans.find((p) => (p.numericMonthlyApprox || 0) <= monthlyBudget.value && monthlyPlans.length > 0) ||
      monthlyPlans[0];
    if (best) {
      results.push({
        brandRank: b.rank,
        brandName: b.name,
        brandSlug: b.slug,
        detailPath: b.detailPath,
        url: b.affiliate.goPath,
        couponCode: b.affiliate.couponCode,
        couponHint: b.affiliate.couponHint,
        suggestedPlan: best.name,
        planPrice: best.priceText,
        reason: `月预算 ¥${monthlyBudget.value} 内匹配档位（${best.quotaText}），覆盖 ${deviceCount.value} 台设备、约 ${needGb.value}GB/月 需求评估。`,
      });
    }
  }
  return results;
});
</script>

<template>
  <div class="glacier-container">
    <section class="glacier-panel glacier-reveal">
      <span class="glacier-badge glacier-badge-cyan" style="margin-bottom: 8px;">交互消费决策工具</span>
      <h1 class="glacier-h1">{{ frontmatter.title }}</h1>
      <p style="margin: 0; font-size: 14.5px; color: var(--glacier-ink-muted);">{{ frontmatter.description }}</p>
    </section>

    <div class="glacier-grid-2 glacier-reveal" style="align-items: start;">
      <!-- 输入控件区 -->
      <section class="glacier-panel" style="margin-bottom: 0;">
        <h2 class="glacier-section-title">1. 输入个人预算与使用参数</h2>
        <div style="display: grid; gap: 16px; margin-top: 14px;">
          <div>
            <label for="calc-pattern" style="display: block; font-weight: 700; font-size: 13.5px; margin-bottom: 6px;">
              使用频率与计费偏好
            </label>
            <select
              id="calc-pattern"
              v-model="usagePattern"
              style="width: 100%; padding: 9px 12px; border-radius: 8px; border: 1px solid var(--glacier-border-strong); font-size: 14px; background: #fff;"
            >
              <option value="daily">日常主力：月付刚需（推荐先月付试测晚高峰）</option>
              <option value="backup">低频 / 容灾：不限时按量流量包</option>
              <option value="annual">轻量固定：低门坎年付小包（60GB/月级）</option>
            </select>
          </div>

          <div>
            <label for="calc-budget" style="display: flex; justify-content: space-between; font-weight: 700; font-size: 13.5px; margin-bottom: 6px;">
              <span>可接受月均预算上限</span>
              <span class="glacier-mono" style="color: var(--glacier-accent);">¥{{ monthlyBudget }}/月</span>
            </label>
            <input id="calc-budget" v-model.number="monthlyBudget" type="range" min="15" max="130" step="5" style="width: 100%;" />
          </div>

          <div>
            <label for="calc-gb" style="display: flex; justify-content: space-between; font-weight: 700; font-size: 13.5px; margin-bottom: 6px;">
              <span>预估每月流量消耗（GB）</span>
              <span class="glacier-mono" style="color: var(--glacier-accent);">{{ needGb }} GB</span>
            </label>
            <input id="calc-gb" v-model.number="needGb" type="range" min="30" max="750" step="10" style="width: 100%;" />
          </div>

          <div>
            <label for="calc-devices" style="display: flex; justify-content: space-between; font-weight: 700; font-size: 13.5px; margin-bottom: 6px;">
              <span>同时使用终端数量（PC / 手机 / 平板）</span>
              <span class="glacier-mono" style="color: var(--glacier-accent);">{{ deviceCount }} 台</span>
            </label>
            <input id="calc-devices" v-model.number="deviceCount" type="range" min="1" max="6" step="1" style="width: 100%;" />
          </div>
        </div>
      </section>

      <!-- 实时测算输出区 -->
      <section class="glacier-panel" style="margin-bottom: 0;">
        <h2 class="glacier-section-title">2. 实时测算匹配建议（{{ recommendations.length }} 项）</h2>
        <p style="font-size: 13px; color: var(--glacier-ink-soft); margin-bottom: 12px;">
          提示：若同时开启高清流媒体或大文件同步，建议将月配额适当上浮 30%；首次购买优先用月付验证 20:00—23:00 稳连表现。
        </p>

        <div style="display: grid; gap: 12px;">
          <div
            v-for="rec in recommendations"
            :key="rec.brandSlug"
            style="padding: 12px 14px; border-radius: 10px; border: 1px solid var(--glacier-border); background: var(--glacier-surface-tint);"
          >
            <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px;">
              <div>
                <span class="glacier-mono" style="font-weight: 800; color: var(--glacier-accent);">#{{ rec.brandRank }}</span>
                <a :href="resolveHref(rec.detailPath)" style="font-weight: 750; font-size: 15px; margin-left: 6px; color: var(--glacier-ink);">
                  {{ rec.brandName }}
                </a>
                <span style="margin-left: 8px; font-size: 13px; font-weight: 600;">{{ rec.suggestedPlan }}</span>
              </div>
              <span class="glacier-mono" style="font-weight: 800; color: var(--glacier-accent);">{{ rec.planPrice }}</span>
            </div>

            <p style="margin: 6px 0 10px; font-size: 13px; color: var(--glacier-ink-muted);">{{ rec.reason }}</p>

            <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px;">
              <GlacierCouponBadge v-if="rec.couponCode" :code="rec.couponCode" :hint="rec.couponHint" />
              <span v-else class="glacier-badge">{{ rec.couponHint }}</span>
              <a
                class="glacier-btn glacier-btn-sm"
                :class="rec.brandRank === 1 ? 'glacier-btn-primary' : 'glacier-btn-outline'"
                :href="resolveHref(rec.url)"
                target="_blank"
                rel="nofollow noopener noreferrer"
              >
                前往 {{ rec.brandName }} 注册 / 选购
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>

    <section class="glacier-panel glacier-prose glacier-prose-target glacier-reveal" style="margin-top: 22px;">
      <Content />
    </section>
  </div>
</template>
