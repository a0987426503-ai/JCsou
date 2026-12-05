<script setup lang="ts">
import { useData } from 'vitepress';
import { PRIMARY_BRAND } from '../../../data/brands';
import { resolveHref } from '../utils/glacierMotion';
import GlacierReadingProgress from '../components/GlacierReadingProgress.vue';
import GlacierStickyToc from '../components/GlacierStickyToc.vue';
import GlacierCouponBadge from '../components/GlacierCouponBadge.vue';
import GlacierCollapsible from '../components/GlacierCollapsible.vue';

const { frontmatter } = useData();
</script>

<template>
  <div class="glacier-container">
    <GlacierReadingProgress />

    <section
      class="glacier-panel glacier-reveal"
      style="border-color: var(--glacier-flagship-border); background: linear-gradient(135deg, #fffcf5 0%, #ffffff 55%);"
    >
      <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 16px;">
        <div style="flex: 1 1 560px;">
          <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 8px;">
            <span class="glacier-badge glacier-badge-flagship">{{ PRIMARY_BRAND.badgeText }}</span>
            <span class="glacier-badge glacier-badge-cyan">万字级深度评测档案</span>
            <span class="glacier-badge glacier-mono">更新 {{ frontmatter.updatedAt || '2026-12-05' }}</span>
          </div>
          <h1 class="glacier-h1">{{ frontmatter.title }}</h1>
          <p style="margin: 0; font-size: 14.8px; color: var(--glacier-ink-muted);">
            {{ frontmatter.description }}
          </p>
        </div>
        <div style="display: flex; flex-direction: column; gap: 8px; align-items: flex-start;">
          <a
            class="glacier-btn glacier-btn-primary"
            :href="resolveHref(PRIMARY_BRAND.affiliate.goPath)"
            target="_blank"
            rel="nofollow noopener noreferrer"
          >
            {{ PRIMARY_BRAND.ctaLabel }}
          </a>
          <GlacierCouponBadge
            v-if="PRIMARY_BRAND.affiliate.couponCode"
            :code="PRIMARY_BRAND.affiliate.couponCode"
            :hint="PRIMARY_BRAND.affiliate.couponHint"
          />
        </div>
      </div>
    </section>

    <div class="glacier-doc-layout">
      <div class="glacier-panel glacier-prose glacier-prose-target">
        <Content />

        <GlacierCollapsible
          title="附录：环球梯全系 11 档资费对照表与短周期实测核验清单"
          subtitle="（默认展开便于全文检索，支持按需折叠）"
        >
          <div class="glacier-table-scroll">
            <table class="glacier-table">
              <thead>
                <tr>
                  <th>套餐名称</th>
                  <th>周期类型</th>
                  <th>参考标价</th>
                  <th>核心适用定位</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="plan in PRIMARY_BRAND.plans" :key="plan.name">
                  <td><strong>{{ plan.name }}</strong></td>
                  <td>{{ plan.cycleLabel }}</td>
                  <td class="glacier-mono">{{ plan.priceText }}</td>
                  <td>{{ plan.note }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </GlacierCollapsible>

        <div style="margin-top: 22px; padding-top: 16px; border-top: 1px solid var(--glacier-border);">
          <strong>相关阅读：</strong>
          <div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 8px;">
            <a :href="resolveHref('/dossier/brands/huanqiuti.html')">环球梯品牌基础档案页</a>
            <span>·</span>
            <a :href="resolveHref('/dossier/compare.html')">与大佬云 / 闪电鼠 / 云界线横向对比</a>
            <span>·</span>
            <a :href="resolveHref('/telemetry/peak-window-2026.html')">2026 晚高峰性能观测报告</a>
          </div>
        </div>
      </div>

      <GlacierStickyToc title="深度评测目录" />
    </div>
  </div>
</template>
