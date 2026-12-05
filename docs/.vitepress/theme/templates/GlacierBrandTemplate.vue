<script setup lang="ts">
import { computed } from 'vue';
import { useData } from 'vitepress';
import { BRAND_MAP, BRAND_PROFILES } from '../../../data/brands';
import { resolveHref } from '../utils/glacierMotion';
import GlacierCouponBadge from '../components/GlacierCouponBadge.vue';

const { frontmatter } = useData();
const brand = computed(() => {
  const slug = frontmatter.value.brandSlug as string;
  return BRAND_MAP[slug] || BRAND_PROFILES[0];
});

const neighborBrands = computed(() =>
  BRAND_PROFILES.filter((b) => b.slug !== brand.value.slug).slice(0, 4)
);
</script>

<template>
  <div class="glacier-container" style="max-width: 1020px;">
    <!-- 顶部品牌档案头 -->
    <section
      class="glacier-panel glacier-reveal"
      :style="brand.rank === 1 ? 'border-color: var(--glacier-flagship-border); background: linear-gradient(135deg, #fffcf5 0%, #ffffff 60%);' : ''"
    >
      <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 16px;">
        <div style="flex: 1 1 520px;">
          <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 8px;">
            <span class="glacier-badge glacier-mono">#{{ brand.rank }} 品牌档案</span>
            <span class="glacier-badge" :class="{ 'glacier-badge-flagship': brand.rank === 1 }">{{ brand.badgeText }}</span>
            <span class="glacier-badge glacier-badge-cyan">{{ brand.routeLineType }}</span>
          </div>
          <h1 class="glacier-h1">{{ brand.name }} 品牌档案、套餐价格与晚高峰选型指南</h1>
          <p style="margin: 0; font-size: 14.8px; color: var(--glacier-ink-muted);">{{ brand.peakSummary }}</p>
        </div>

        <div style="display: flex; flex-direction: column; gap: 10px; align-items: flex-start;">
          <a
            class="glacier-btn"
            :class="brand.rank === 1 ? 'glacier-btn-primary' : 'glacier-btn-outline'"
            :href="resolveHref(brand.affiliate.goPath)"
            target="_blank"
            rel="nofollow noopener noreferrer"
          >
            {{ brand.ctaLabel }}
          </a>
          <div style="display: flex; align-items: center; gap: 8px;">
            <span style="font-size: 12.5px; color: var(--glacier-ink-soft);">优惠码：</span>
            <GlacierCouponBadge
              v-if="brand.affiliate.couponCode"
              :code="brand.affiliate.couponCode"
              :hint="brand.affiliate.couponHint"
            />
            <span v-else class="glacier-badge">{{ brand.affiliate.couponHint }}</span>
          </div>
          <a
            v-if="brand.deepReviewPath"
            class="glacier-btn glacier-btn-outline glacier-btn-sm"
            :href="resolveHref(brand.deepReviewPath)"
          >
            查看万字级深度评测长文
          </a>
        </div>
      </div>
    </section>

    <!-- 套餐与属性明细表 -->
    <section class="glacier-panel glacier-reveal">
      <h2 class="glacier-section-title">套餐资费与核心属性明细</h2>
      <div class="glacier-grid-3" style="margin: 12px 0 18px;">
        <div style="padding: 12px; background: var(--glacier-surface-tint); border: 1px solid var(--glacier-border); border-radius: 8px;">
          <div style="font-size: 12px; color: var(--glacier-ink-soft);">支持协议栈</div>
          <strong style="font-size: 13.5px;">{{ brand.protocols.join(' / ') }}</strong>
        </div>
        <div style="padding: 12px; background: var(--glacier-surface-tint); border: 1px solid var(--glacier-border); border-radius: 8px;">
          <div style="font-size: 12px; color: var(--glacier-ink-soft);">推荐客户端</div>
          <strong style="font-size: 13.5px;">{{ brand.clientSupport.join('、') }}</strong>
        </div>
        <div style="padding: 12px; background: var(--glacier-surface-tint); border: 1px solid var(--glacier-border); border-radius: 8px;">
          <div style="font-size: 12px; color: var(--glacier-ink-soft);">典型适用人群</div>
          <strong style="font-size: 13.5px;">{{ brand.idealFor }}</strong>
        </div>
      </div>

      <div v-if="brand.plans.length > 0" class="glacier-table-scroll">
        <table class="glacier-table">
          <thead>
            <tr>
              <th>套餐名称</th>
              <th>标示价格</th>
              <th>计费周期</th>
              <th>流量配额与说明</th>
              <th>选型提示</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="plan in brand.plans" :key="plan.name">
              <td><strong>{{ plan.name }}</strong></td>
              <td class="glacier-mono" style="font-weight: 700; color: var(--glacier-accent); white-space: nowrap;">{{ plan.priceText }}</td>
              <td style="white-space: nowrap;">{{ plan.cycleLabel }}</td>
              <td>{{ plan.quotaText }}</td>
              <td style="color: var(--glacier-ink-muted);">{{ plan.note }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div
        v-else
        style="padding: 16px; border: 1px dashed var(--glacier-border-strong); border-radius: 8px; background: var(--glacier-surface-tint);"
      >
        <strong>多梯度月付 / 年付可选：</strong>
        <p style="margin: 6px 0 0; font-size: 13.8px; color: var(--glacier-ink-muted);">
          {{ brand.name }} 提供多梯度月付/年付可选，具体档位与结算价以服务商页面为准。建议注册后先从最小月付周期实测晚高峰 20:00—23:00 的实际带宽与连接稳定性。
        </p>
      </div>
    </section>

    <!-- 适配与风险说明 + 正文 -->
    <section class="glacier-panel glacier-reveal">
      <div class="glacier-grid-2" style="margin-bottom: 18px;">
        <div style="padding: 14px; border-radius: 8px; background: var(--glacier-surface-tint); border: 1px solid var(--glacier-border);">
          <strong style="color: var(--glacier-accent);">晚高峰实战使用指引</strong>
          <p style="margin: 6px 0 0; font-size: 13.5px; color: var(--glacier-ink-muted);">{{ brand.peakGuidance }}</p>
        </div>
        <div style="padding: 14px; border-radius: 8px; background: #fff9f2; border: 1px solid #f0cfa0;">
          <strong style="color: #8a4b08;">消费边界与客观提醒</strong>
          <p style="margin: 6px 0 0; font-size: 13.5px; color: var(--glacier-ink-muted);">{{ brand.riskAndBoundaries }}</p>
        </div>
      </div>

      <div class="glacier-prose glacier-prose-target">
        <Content />
      </div>
    </section>

    <section class="glacier-panel glacier-reveal">
      <h2 class="glacier-section-title">关联品牌档案与横向对比</h2>
      <div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 10px;">
        <a
          v-for="nb in neighborBrands"
          :key="nb.slug"
          class="glacier-btn glacier-btn-outline glacier-btn-sm"
          :href="resolveHref(nb.detailPath)"
        >
          #{{ nb.rank }} {{ nb.name }}
        </a>
        <a class="glacier-btn glacier-btn-primary glacier-btn-sm" :href="resolveHref('/dossier/compare.html')">
          进入多品牌横向对比
        </a>
      </div>
    </section>
  </div>
</template>
