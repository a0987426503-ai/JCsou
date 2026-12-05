<script setup lang="ts">
import { computed, ref } from 'vue';
import { BRAND_PROFILES, PRIMARY_BRAND, getBrandStats } from '../../../data/brands';
import { CONTENT_CATALOG, getCatalogStats } from '../../../data/catalog';
import { SITE_CONFIG } from '../../../data/site';
import { handleSpotlightMove, resolveHref, useCompareSelection } from '../utils/glacierMotion';
import GlacierCouponBadge from '../components/GlacierCouponBadge.vue';
import GlacierTopologySvg from '../components/GlacierTopologySvg.vue';
import GlacierPricingSpectrum from '../components/GlacierPricingSpectrum.vue';
import GlacierCompareBar from '../components/GlacierCompareBar.vue';

const brandStats = getBrandStats();
const catalogStats = getCatalogStats();
const { selectedSlugs, toggleBrand } = useCompareSelection();

const searchInput = ref('');
const activeFilter = ref<'all' | 'monthly' | 'annual' | 'payg' | 'coupon'>('all');

const filteredBrands = computed(() => {
  return BRAND_PROFILES.filter((b) => {
    if (activeFilter.value === 'monthly') return b.hasMonthlyEntry;
    if (activeFilter.value === 'annual') return b.hasAnnualPromo;
    if (activeFilter.value === 'payg') return b.hasPayg;
    if (activeFilter.value === 'coupon') return b.hasCoupon;
    return true;
  });
});

function goSearch() {
  const q = searchInput.value.trim();
  const base = resolveHref('/search.html');
  window.location.href = q ? `${base}?q=${encodeURIComponent(q)}` : base;
}

const byBucket = (bucket: string) =>
  CONTENT_CATALOG.filter((item) => item.sectionBucket === bucket);
</script>

<template>
  <div class="glacier-container">
    <!-- 1. 品牌定位与百科检索 + 动态数据索引（无全屏营销 Hero） -->
    <section
      class="glacier-panel glacier-spotlight glacier-reveal"
      @mousemove="handleSpotlightMove"
    >
      <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 18px;">
        <div style="flex: 1 1 560px;">
          <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px;">
            <span class="glacier-badge glacier-badge-cyan">{{ SITE_CONFIG.perspectiveTitle }}</span>
            <span class="glacier-badge glacier-mono">观测窗口 {{ SITE_CONFIG.perspectiveWindow }}</span>
          </div>
          <h1 class="glacier-h1">
            2026 稳定机场推荐与梯子实战百科：晚高峰 20:00—23:00 稳连索引
          </h1>
          <p style="margin: 0 0 14px; color: var(--glacier-ink-muted); font-size: 14.8px;">
            {{ SITE_CONFIG.brandName }}（{{ SITE_CONFIG.subBrandName }}）专注晚高峰跨网拥塞规律、专线与多入口中转实测口径、真实套餐梯度档案及主流客户端排障百科。全站倡导先月付实测晚间高峰表现，再按需决定长周期或配置按量备用包。
          </p>

          <form
            role="search"
            style="display: flex; flex-wrap: wrap; gap: 8px; max-width: 620px;"
            @submit.prevent="goSearch"
          >
            <label for="home-wiki-search" style="position: absolute; width: 1px; height: 1px; overflow: hidden;">
              搜索机场品牌、套餐价格、客户端或协议教程
            </label>
            <input
              id="home-wiki-search"
              v-model="searchInput"
              type="search"
              placeholder="检索品牌（如 环球梯 / 大佬云）、客户端（Clash / 小火箭）或问题…"
              style="flex: 1 1 280px; padding: 10px 14px; border-radius: 8px; border: 1px solid var(--glacier-border-strong); font-size: 14px; background: #ffffff; color: var(--glacier-ink);"
            />
            <button type="submit" class="glacier-btn glacier-btn-primary">检索全站百科</button>
          </form>
        </div>

        <!-- 动态读取真实数据源的数据索引 -->
        <div
          style="flex: 0 1 360px; width: 100%; background: var(--glacier-surface-tint); border: 1px solid var(--glacier-border); border-radius: 12px; padding: 14px 16px;"
          aria-label="真实数据源统计索引"
        >
          <div style="font-size: 12.5px; font-weight: 700; color: var(--glacier-ink-muted); margin-bottom: 10px;">
            实时数据底座索引（动态统计自站内账本）
          </div>
          <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px;">
            <div style="background: #fff; border: 1px solid var(--glacier-border); border-radius: 8px; padding: 10px;">
              <div class="glacier-mono" style="font-size: 20px; font-weight: 800; color: var(--glacier-accent);">
                {{ brandStats.totalBrands }} 家
              </div>
              <div style="font-size: 12px; color: var(--glacier-ink-soft);">已建档服务商档案</div>
            </div>
            <div style="background: #fff; border: 1px solid var(--glacier-border); border-radius: 8px; padding: 10px;">
              <div class="glacier-mono" style="font-size: 20px; font-weight: 800; color: var(--glacier-accent);">
                {{ brandStats.disclosedPlanCount }} 档
              </div>
              <div style="font-size: 12px; color: var(--glacier-ink-soft);">已核录明码套餐</div>
            </div>
            <div style="background: #fff; border: 1px solid var(--glacier-border); border-radius: 8px; padding: 10px;">
              <div class="glacier-mono" style="font-size: 20px; font-weight: 800; color: var(--glacier-cyan);">
                ¥{{ brandStats.minMonthlyPrice }}/月起
              </div>
              <div style="font-size: 12px; color: var(--glacier-ink-soft);">最低月付试错门槛</div>
            </div>
            <div style="background: #fff; border: 1px solid var(--glacier-border); border-radius: 8px; padding: 10px;">
              <div class="glacier-mono" style="font-size: 20px; font-weight: 800; color: var(--glacier-ink);">
                {{ brandStats.couponCount }} 枚 / {{ brandStats.paygBrandCount }} 家
              </div>
              <div style="font-size: 12px; color: var(--glacier-ink-soft);">可用优惠码 / 含不限时包</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. 【环球梯】重点推荐区 -->
    <section
      class="glacier-panel glacier-spotlight glacier-reveal"
      style="border-color: var(--glacier-flagship-border); background: linear-gradient(135deg, #fffcf5 0%, #ffffff 55%);"
      @mousemove="handleSpotlightMove"
    >
      <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 16px;">
        <div style="flex: 1 1 580px;">
          <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 8px;">
            <span class="glacier-badge glacier-badge-flagship">#1 {{ PRIMARY_BRAND.badgeText }}</span>
            <span class="glacier-badge">{{ PRIMARY_BRAND.routeLineType }}</span>
          </div>
          <h2 style="margin: 0 0 8px; font-size: 1.38rem; color: var(--glacier-ink);">
            主推参考：{{ PRIMARY_BRAND.name }} —— 月付 ¥19 起全梯度 + 不限时备用包双轨架构
          </h2>
          <p style="margin: 0 0 12px; font-size: 14.2px; color: var(--glacier-ink-muted);">
            {{ PRIMARY_BRAND.peakSummary }}
          </p>
          <div style="display: flex; flex-wrap: wrap; gap: 10px; align-items: center;">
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
            <a class="glacier-btn glacier-btn-outline" :href="resolveHref(PRIMARY_BRAND.deepReviewPath || '/dossier/huanqiuti.html')">
              阅读万字晚高峰评测
            </a>
            <a class="glacier-btn glacier-btn-outline" :href="resolveHref(PRIMARY_BRAND.detailPath)">
              查看 11 档完整资费表
            </a>
          </div>
        </div>

        <div style="flex: 0 1 320px; width: 100%; background: #ffffff; border: 1px solid #ecd39d; border-radius: 10px; padding: 12px 14px; font-size: 13px;">
          <div style="font-weight: 700; color: var(--glacier-flagship-ink); margin-bottom: 6px;">晚高峰试错建议路线</div>
          <ul style="margin: 0; padding-left: 18px; color: var(--glacier-ink-muted);">
            <li>入门试测：环球轻享 ¥19.00 / 环球畅享 ¥29.00</li>
            <li>年度轻用：环球学生套餐 ¥96.00</li>
            <li>容灾备线：备用包 ¥39.00 / 随行包 ¥86.00（不限时）</li>
            <li>优惠码：<span class="glacier-mono">HQ66</span>（适用范围以结算页为准）</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 3. 网络线路与协议百科入口 + SVG 矢量拓扑 -->
    <section class="glacier-reveal">
      <GlacierTopologySvg />
      <div class="glacier-grid-4" style="margin-bottom: 22px;">
        <a class="glacier-brand-card" :href="resolveHref('/telemetry/transit-vs-iepl.html')">
          <strong style="font-size: 14.5px; color: var(--glacier-ink);">专线、中转与直连区别</strong>
          <span style="font-size: 12.8px; color: var(--glacier-ink-muted);">拆解 IEPL/IPLC 与公网 BPG 中转在晚高峰的丢包边界</span>
        </a>
        <a class="glacier-brand-card" :href="resolveHref('/telemetry/protocol-stack.html')">
          <strong style="font-size: 14.5px; color: var(--glacier-ink);">主流协议栈原理百科</strong>
          <span style="font-size: 12.8px; color: var(--glacier-ink-muted);">VLESS、Trojan、Shadowsocks 与 Hysteria 2 拥塞对比</span>
        </a>
        <a class="glacier-brand-card" :href="resolveHref('/telemetry/peak-window-2026.html')">
          <strong style="font-size: 14.5px; color: var(--glacier-ink);">20:00—23:00 性能观测</strong>
          <span style="font-size: 12.8px; color: var(--glacier-ink-muted);">个人宽带跨网抖动自检方法与测速口径说明</span>
        </a>
        <a class="glacier-brand-card" :href="resolveHref('/telemetry/risk-advisory.html')">
          <strong style="font-size: 14.5px; color: var(--glacier-ink);">低价年付避坑与容灾</strong>
          <span style="font-size: 12.8px; color: var(--glacier-ink-muted);">先月付试错原则、订阅安全与主备双通道清单</span>
        </a>
      </div>
    </section>

    <!-- 4. 15 家品牌档案与晚高峰榜单（桌面 100% 宽度无横向滚动条） -->
    <section class="glacier-panel glacier-reveal" id="peak-leaderboard">
      <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 12px; margin-bottom: 12px;">
        <div>
          <h2 class="glacier-section-title">2026 机场与梯子品牌档案总榜（{{ BRAND_PROFILES.length }} 家收录）</h2>
          <p class="glacier-section-sub" style="margin-bottom: 0;">
            #1～#2 固定顺位，#3～#6 与 #7～#15 已在数据入库时独立分配序列；勾选任意 2～4 家可直接发起横向对比。
          </p>
        </div>
        <a class="glacier-btn glacier-btn-outline glacier-btn-sm" :href="resolveHref('/dossier/compare.html')">
          打开横向对比矩阵
        </a>
      </div>

      <div class="glacier-filter-bar" role="group" aria-label="榜单属性筛选">
        <button
          type="button"
          class="glacier-filter-pill"
          :class="{ 'is-active': activeFilter === 'all' }"
          @click="activeFilter = 'all'"
        >
          全部品牌 ({{ BRAND_PROFILES.length }})
        </button>
        <button
          type="button"
          class="glacier-filter-pill"
          :class="{ 'is-active': activeFilter === 'monthly' }"
          @click="activeFilter = 'monthly'"
        >
          支持月付试测
        </button>
        <button
          type="button"
          class="glacier-filter-pill"
          :class="{ 'is-active': activeFilter === 'annual' }"
          @click="activeFilter = 'annual'"
        >
          含年付档位
        </button>
        <button
          type="button"
          class="glacier-filter-pill"
          :class="{ 'is-active': activeFilter === 'payg' }"
          @click="activeFilter = 'payg'"
        >
          含不限时按量包
        </button>
        <button
          type="button"
          class="glacier-filter-pill"
          :class="{ 'is-active': activeFilter === 'coupon' }"
          @click="activeFilter = 'coupon'"
        >
          提供优惠码
        </button>
      </div>

      <div class="glacier-table-scroll">
        <table class="glacier-table">
          <thead>
            <tr>
              <th style="width: 52px;">对比</th>
              <th style="width: 155px;">顺位与品牌</th>
              <th>套餐价格与配额摘要</th>
              <th style="width: 130px;">优惠码</th>
              <th style="width: 195px;">直达入口</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="brand in filteredBrands"
              :key="brand.slug"
              :class="{ 'is-flagship-row': brand.rank === 1 }"
            >
              <td>
                <label style="display: inline-flex; align-items: center; gap: 4px; cursor: pointer;">
                  <input
                    type="checkbox"
                    :checked="selectedSlugs.includes(brand.slug)"
                    :aria-label="'勾选对比 ' + brand.name"
                    @change="toggleBrand(brand.slug)"
                  />
                </label>
              </td>
              <td>
                <div style="display: flex; flex-direction: column; gap: 4px;">
                  <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
                    <span class="glacier-mono" style="font-weight: 800; color: var(--glacier-accent);">#{{ brand.rank }}</span>
                    <a :href="resolveHref(brand.detailPath)" style="font-weight: 750; color: var(--glacier-ink);">
                      {{ brand.name }}
                    </a>
                  </div>
                  <span
                    class="glacier-badge"
                    :class="{ 'glacier-badge-flagship': brand.rank === 1 }"
                    style="width: fit-content; font-size: 11px;"
                  >
                    {{ brand.badgeText }}
                  </span>
                </div>
              </td>
              <td>
                <div class="glacier-compact-cell">{{ brand.compactQuotaSummary }}</div>
                <div style="margin-top: 4px; font-size: 12px; color: var(--glacier-ink-soft);">
                  {{ brand.routeLineType }} · <a :href="resolveHref(brand.detailPath)">完整档案</a>
                </div>
              </td>
              <td>
                <GlacierCouponBadge
                  v-if="brand.affiliate.couponCode"
                  :code="brand.affiliate.couponCode"
                  :hint="brand.affiliate.couponHint"
                />
                <span v-else class="glacier-badge" style="font-size: 12px;">{{ brand.affiliate.couponHint }}</span>
              </td>
              <td>
                <a
                  class="glacier-btn glacier-btn-sm"
                  :class="brand.rank === 1 ? 'glacier-btn-primary' : 'glacier-btn-outline'"
                  :href="resolveHref(brand.affiliate.goPath)"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                >
                  {{ brand.ctaLabel }}
                </a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- 5. 套餐价格数据库概览 + 光谱图 -->
    <section class="glacier-reveal">
      <GlacierPricingSpectrum />
    </section>

    <!-- 6. 分类选择入口 -->
    <section class="glacier-panel glacier-reveal">
      <h2 class="glacier-section-title">按使用场景与预算快速分流</h2>
      <p class="glacier-section-sub">结合晚高峰稳连需求、预算上限与终端工具直接切入对应专题页。</p>
      <div class="glacier-grid-4">
        <a class="glacier-brand-card" :href="resolveHref('/peak-rankings/iepl-dedicated.html')">
          <span class="glacier-badge glacier-badge-cyan" style="width: fit-content;">场景 01</span>
          <strong>专线与高稳低延迟选型</strong>
          <span style="font-size: 13px; color: var(--glacier-ink-muted);">晚高峰游戏、远程桌面与稳定交互路线对比</span>
        </a>
        <a class="glacier-brand-card" :href="resolveHref('/peak-rankings/budget-monthly.html')">
          <span class="glacier-badge" style="width: fit-content;">场景 02</span>
          <strong>便宜月付 & 学生轻量梯子</strong>
          <span style="font-size: 13px; color: var(--glacier-ink-muted);">¥19—¥24 入门月付、¥96 年付小包与按量备线</span>
        </a>
        <a class="glacier-brand-card" :href="resolveHref('/peak-rankings/ai-streaming.html')">
          <span class="glacier-badge" style="width: fit-content;">场景 03</span>
          <strong>ChatGPT / AI 与流媒体解锁</strong>
          <span style="font-size: 13px; color: var(--glacier-ink-muted);">减少降智风控与 Netflix/TikTok 跨区校验问题</span>
        </a>
        <a class="glacier-brand-card" :href="resolveHref('/calculator.html')">
          <span class="glacier-badge" style="width: fit-content;">工具 04</span>
          <strong>预算与月流量配额测算器</strong>
          <span style="font-size: 13px; color: var(--glacier-ink-muted);">按设备数与日常习惯测算合适套餐梯度</span>
        </a>
      </div>
    </section>

    <!-- 7. 深度评测 / 第三方客户端 / AI与流媒体 / 性能观测 / 故障诊断 / 消费工具 -->
    <div class="glacier-grid-2 glacier-reveal">
      <section class="glacier-panel" style="margin-bottom: 0;">
        <h2 class="glacier-section-title">深度评测与选型专栏</h2>
        <ul style="margin: 10px 0 0; padding-left: 18px; display: grid; gap: 8px; font-size: 14px;">
          <li v-for="item in byBucket('reviews')" :key="item.id">
            <a :href="resolveHref(item.url)"><strong>{{ item.title }}</strong></a>
            <div style="font-size: 12.5px; color: var(--glacier-ink-muted);">{{ item.summary }}</div>
          </li>
        </ul>
      </section>

      <section class="glacier-panel" style="margin-bottom: 0;">
        <h2 class="glacier-section-title">第三方客户端百科</h2>
        <ul style="margin: 10px 0 0; padding-left: 18px; display: grid; gap: 8px; font-size: 14px;">
          <li v-for="item in byBucket('clients')" :key="item.id">
            <a :href="resolveHref(item.url)"><strong>{{ item.title }}</strong></a>
            <div style="font-size: 12.5px; color: var(--glacier-ink-muted);">{{ item.summary }}</div>
          </li>
        </ul>
      </section>

      <section class="glacier-panel" style="margin-bottom: 0;">
        <h2 class="glacier-section-title">AI 与流媒体 / 性能观测</h2>
        <ul style="margin: 10px 0 0; padding-left: 18px; display: grid; gap: 8px; font-size: 14px;">
          <li v-for="item in [...byBucket('ai-streaming'), ...byBucket('telemetry')]" :key="item.id">
            <a :href="resolveHref(item.url)"><strong>{{ item.title }}</strong></a>
            <div style="font-size: 12.5px; color: var(--glacier-ink-muted);">{{ item.summary }}</div>
          </li>
        </ul>
      </section>

      <section class="glacier-panel" style="margin-bottom: 0;">
        <h2 class="glacier-section-title">故障诊断、避坑与消费工具</h2>
        <ul style="margin: 10px 0 0; padding-left: 18px; display: grid; gap: 8px; font-size: 14px;">
          <li v-for="item in [...byBucket('troubleshooting'), ...byBucket('tools')]" :key="item.id">
            <a :href="resolveHref(item.url)"><strong>{{ item.title }}</strong></a>
            <div style="font-size: 12.5px; color: var(--glacier-ink-muted);">{{ item.summary }}</div>
          </li>
        </ul>
      </section>
    </div>

    <!-- 8. 最新更新与编辑原则披露 -->
    <section class="glacier-panel glacier-reveal" style="margin-top: 22px;">
      <div class="glacier-grid-2">
        <div>
          <h2 class="glacier-section-title">最近更新档案与站点索引</h2>
          <p style="font-size: 13.5px; color: var(--glacier-ink-muted); margin-bottom: 10px;">
            当前站内共索引 {{ catalogStats.totalIndexedDocs }} 个规范 HTML 页面（含 15 家独立品牌档案页、{{ catalogStats.catalogItems }} 篇专题评测与教程工具）。
          </p>
          <ul style="margin: 0; padding-left: 18px; font-size: 13.5px; display: grid; gap: 6px;">
            <li><a :href="resolveHref('/dossier/huanqiuti.html')">环球梯万字深度评测与晚高峰 11 档资费拆解</a>（2026-12-05）</li>
            <li><a :href="resolveHref('/dossier/pricing-ledger.html')">全量套餐价格账本与优惠码过滤表</a>（2026-12-05）</li>
            <li><a :href="resolveHref('/telemetry/peak-window-2026.html')">2026 晚高峰 20:00—23:00 性能观测口径报告</a>（2026-12-05）</li>
            <li><a :href="resolveHref('/sitemap.html')">查看全站视觉地图与全部页面直达</a></li>
          </ul>
        </div>
        <div>
          <h2 class="glacier-section-title">编辑独立性与合规边界披露</h2>
          <p style="font-size: 13.5px; color: var(--glacier-ink-muted); margin-bottom: 10px;">
            本站为独立第三方技术参考与资费归纳站点，非任何机场或代理软件官方。所有价格、流量倍率、优惠码及客户端兼容情况请以各服务商注册结算页实时披露为准；本站不承诺退款保障、永久运营或绝对匿名，建议始终采用短周期先测并保持异品牌备线。
          </p>
          <p style="font-size: 13.5px; color: var(--glacier-ink-muted); margin: 0;">
            商务合作、资料勘误或下架沟通请联系唯一官方 Telegram：
            <a :href="SITE_CONFIG.telegramUrl" target="_blank" rel="noopener noreferrer" class="glacier-mono">{{ SITE_CONFIG.telegramHandle }}</a>。
          </p>
        </div>
      </div>
    </section>

    <GlacierCompareBar />
  </div>
</template>
