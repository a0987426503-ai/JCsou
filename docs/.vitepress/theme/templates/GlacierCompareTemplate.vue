<script setup lang="ts">
import { computed } from 'vue';
import { useData } from 'vitepress';
import { BRAND_PROFILES } from '../../../data/brands';
import { resolveHref, useCompareSelection } from '../utils/glacierMotion';
import GlacierCouponBadge from '../components/GlacierCouponBadge.vue';

const { frontmatter } = useData();
const { selectedSlugs, toggleBrand } = useCompareSelection();

const comparedBrands = computed(() =>
  BRAND_PROFILES.filter((b) => selectedSlugs.value.includes(b.slug))
);
</script>

<template>
  <div class="glacier-container">
    <section class="glacier-panel glacier-reveal">
      <span class="glacier-badge glacier-badge-cyan" style="margin-bottom: 8px;">多维度横向对比矩阵</span>
      <h1 class="glacier-h1">{{ frontmatter.title }}</h1>
      <p style="margin: 0 0 14px; font-size: 14.5px; color: var(--glacier-ink-muted);">
        点选下方任意 2～4 家服务商标签（当前已选 {{ comparedBrands.length }} 家），实时在下方对照矩阵中比对月付门槛、不限时按量包支持情况与优惠码。
      </p>

      <div class="glacier-filter-bar" role="group" aria-label="选择参与横向对比的品牌">
        <button
          v-for="b in BRAND_PROFILES"
          :key="b.slug"
          type="button"
          class="glacier-filter-pill"
          :class="{ 'is-active': selectedSlugs.includes(b.slug) }"
          @click="toggleBrand(b.slug)"
        >
          #{{ b.rank }} {{ b.name }}
        </button>
      </div>
    </section>

    <section class="glacier-panel glacier-reveal">
      <h2 class="glacier-section-title">已选品牌多维参数对比</h2>
      <div class="glacier-table-scroll" style="margin-top: 12px;">
        <table class="glacier-table">
          <thead>
            <tr>
              <th style="width: 150px;">对比维度</th>
              <th v-for="b in comparedBrands" :key="b.slug">
                #{{ b.rank }} {{ b.name }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>定位标签</strong></td>
              <td v-for="b in comparedBrands" :key="b.slug">{{ b.badgeText }}</td>
            </tr>
            <tr>
              <td><strong>线路承载架构</strong></td>
              <td v-for="b in comparedBrands" :key="b.slug">{{ b.routeLineType }}</td>
            </tr>
            <tr>
              <td><strong>月付起步门槛</strong></td>
              <td v-for="b in comparedBrands" :key="b.slug" class="glacier-mono">
                {{ b.startingMonthlyPrice ? `¥${b.startingMonthlyPrice}.00/月起` : '多梯度可选（结算页为准）' }}
              </td>
            </tr>
            <tr>
              <td><strong>年付轻量档</strong></td>
              <td v-for="b in comparedBrands" :key="b.slug" class="glacier-mono">
                {{ b.annualEntryPrice ? `¥${b.annualEntryPrice}.00/年` : '以官网实时档位为准' }}
              </td>
            </tr>
            <tr>
              <td><strong>不限时按量包</strong></td>
              <td v-for="b in comparedBrands" :key="b.slug">
                <span class="glacier-badge" :class="b.hasPayg ? 'glacier-badge-ok' : ''">
                  {{ b.hasPayg ? '支持不限时按量包' : '以周期流量为主' }}
                </span>
              </td>
            </tr>
            <tr>
              <td><strong>协议与客户端</strong></td>
              <td v-for="b in comparedBrands" :key="b.slug" style="font-size: 12.8px;">
                {{ b.protocols.join(' / ') }}<br />
                <span style="color: var(--glacier-ink-soft);">{{ b.clientSupport.join('、') }}</span>
              </td>
            </tr>
            <tr>
              <td><strong>优惠码</strong></td>
              <td v-for="b in comparedBrands" :key="b.slug">
                <GlacierCouponBadge v-if="b.affiliate.couponCode" :code="b.affiliate.couponCode" :hint="b.affiliate.couponHint" />
                <span v-else class="glacier-badge">{{ b.affiliate.couponHint }}</span>
              </td>
            </tr>
            <tr>
              <td><strong>晚高峰选型建议</strong></td>
              <td v-for="b in comparedBrands" :key="b.slug" style="font-size: 12.8px; color: var(--glacier-ink-muted);">
                {{ b.peakGuidance }}
              </td>
            </tr>
            <tr>
              <td><strong>档案与选购入口</strong></td>
              <td v-for="b in comparedBrands" :key="b.slug">
                <div style="display: flex; flex-direction: column; gap: 6px; align-items: flex-start;">
                  <a
                    class="glacier-btn glacier-btn-sm"
                    :class="b.rank === 1 ? 'glacier-btn-primary' : 'glacier-btn-outline'"
                    :href="resolveHref(b.affiliate.goPath)"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                  >
                    {{ b.ctaLabel }}
                  </a>
                  <a :href="resolveHref(b.detailPath)" style="font-size: 12.5px;">查看独立档案</a>
                </div>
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
