<script setup lang="ts">
import { SITE_CONFIG } from '../../../data/site';
import { resolveHref } from '../utils/glacierMotion';
</script>

<template>
  <footer class="glacier-footer" role="contentinfo">
    <div class="glacier-container">
      <div class="glacier-footer-grid">
        <div>
          <div style="font-size: 16px; font-weight: 800; color: #ffffff; margin-bottom: 8px;">
            {{ SITE_CONFIG.brandName }}
          </div>
          <p style="margin: 0 0 10px; line-height: 1.65; color: #b7cede;">
            {{ SITE_CONFIG.subBrandName }} 专注于 {{ SITE_CONFIG.perspectiveTitle }}，收录真实服务商资费梯度、协议机制与客户端配置参考。
          </p>
          <p style="margin: 0; font-size: 12.5px; color: #90b1c7;">
            独立编辑评测与商业推广链接清晰区隔；本站非任何品牌官方网站，不作退款、隐私或永久在线等超范围保证，最终价格与权益以服务商结算页为准。
          </p>
        </div>

        <div>
          <div style="font-weight: 700; color: #ffffff; margin-bottom: 10px;">核心入口</div>
          <ul style="list-style: none; padding: 0; margin: 0; display: grid; gap: 6px;">
            <li><a :href="resolveHref('/peak-rankings/index.html')">晚高峰榜与选型专题</a></li>
            <li><a :href="resolveHref('/dossier/index.html')">15 家品牌档案库</a></li>
            <li><a :href="resolveHref('/dossier/pricing-ledger.html')">套餐价格数据库</a></li>
            <li><a :href="resolveHref('/dossier/compare.html')">品牌横向对比矩阵</a></li>
          </ul>
        </div>

        <div>
          <div style="font-weight: 700; color: #ffffff; margin-bottom: 10px;">技术与工具</div>
          <ul style="list-style: none; padding: 0; margin: 0; display: grid; gap: 6px;">
            <li><a :href="resolveHref('/telemetry/index.html')">晚高峰线路观测</a></li>
            <li><a :href="resolveHref('/clients/index.html')">第三方客户端百科</a></li>
            <li><a :href="resolveHref('/calculator.html')">预算与配额测算器</a></li>
            <li><a :href="resolveHref('/search.html')">站内分类搜索</a></li>
          </ul>
        </div>

        <div>
          <div style="font-weight: 700; color: #ffffff; margin-bottom: 10px;">站点信息与联系</div>
          <ul style="list-style: none; padding: 0; margin: 0; display: grid; gap: 6px;">
            <li>
              合作 / 勘误 Telegram：
              <a
                :href="SITE_CONFIG.telegramUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="glacier-mono"
              >{{ SITE_CONFIG.telegramHandle }}</a>
            </li>
            <li><a :href="resolveHref('/about.html')">编辑原则与测试口径</a></li>
            <li><a :href="resolveHref('/sitemap.html')">全站视觉索引地图</a></li>
            <li><a :href="resolveHref('/feed.xml')">RSS 订阅源</a></li>
          </ul>
        </div>
      </div>

      <div
        style="margin-top: 24px; padding-top: 16px; border-top: 1px solid rgba(255,255,255,0.12); display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; font-size: 12.5px; color: #8eaec4;"
      >
        <span>© {{ SITE_CONFIG.copyrightYear }} {{ SITE_CONFIG.brandName }} ({{ SITE_CONFIG.domain }})</span>
        <span>部分外链包含渠道追踪标识，站内收录排序遵循主编测试口径与周期弹性考量。</span>
      </div>
    </div>
  </footer>
</template>
