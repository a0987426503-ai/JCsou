<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { useData } from 'vitepress';
import { BRAND_PROFILES } from '../../../data/brands';
import { CONTENT_CATALOG } from '../../../data/catalog';
import { resolveHref } from '../utils/glacierMotion';

type SearchTab = 'all' | 'brands' | 'pricing' | 'clients' | 'telemetry';

interface SearchDoc {
  id: string;
  title: string;
  url: string;
  category: SearchTab;
  categoryLabel: string;
  snippet: string;
  searchText: string;
}

const { frontmatter } = useData();
const query = ref('');
const activeTab = ref<SearchTab>('all');
const pagefindResults = ref<SearchDoc[]>([]);
const usingPagefind = ref(false);

const localCorpus = computed<SearchDoc[]>(() => {
  const brandDocs: SearchDoc[] = BRAND_PROFILES.map((b) => ({
    id: 'brand-' + b.slug,
    title: `#${b.rank} ${b.name} 品牌档案与资费详情`,
    url: b.detailPath,
    category: 'brands',
    categoryLabel: '品牌档案',
    snippet: `${b.compactQuotaSummary}。${b.peakSummary}`,
    searchText: `${b.name} ${b.badgeText} ${b.routeLineType} ${b.compactQuotaSummary} ${b.peakSummary} ${b.affiliate.couponCode || ''} ${b.protocols.join(' ')} ${b.clientSupport.join(' ')}`.toLowerCase(),
  }));

  const articleDocs: SearchDoc[] = CONTENT_CATALOG.map((c) => {
    let tab: SearchTab = 'telemetry';
    if (c.category === 'brands' || c.category === 'rankings') tab = 'brands';
    if (c.category === 'pricing' || c.category === 'tools') tab = 'pricing';
    if (c.category === 'clients') tab = 'clients';
    if (c.category === 'telemetry') tab = 'telemetry';

    return {
      id: c.id,
      title: c.title,
      url: c.url,
      category: tab,
      categoryLabel: c.categoryLabel,
      snippet: c.summary,
      searchText: `${c.title} ${c.summary} ${c.categoryLabel} ${c.keywords.join(' ')}`.toLowerCase(),
    };
  });

  return [...brandDocs, ...articleDocs];
});

let pagefindModule: any = null;

async function runPagefindIfAvailable(q: string) {
  if (typeof window === 'undefined' || window.location.protocol === 'file:' || !q.trim()) {
    usingPagefind.value = false;
    pagefindResults.value = [];
    return;
  }
  try {
    if (!pagefindModule) {
      const pfPath = '/pagefind/pagefind.js';
      pagefindModule = await import(/* @vite-ignore */ pfPath);
      await pagefindModule.options({ excerptLength: 28 });
    }
    const res = await pagefindModule.search(q);
    const loaded: SearchDoc[] = [];
    for (const item of res.results.slice(0, 20)) {
      const data = await item.data();
      const rawUrl: string = data.url || '/';
      let cat: SearchTab = 'telemetry';
      let catLabel = '线路与避坑';
      if (rawUrl.includes('/dossier/pricing')) {
        cat = 'pricing';
        catLabel = '套餐资费';
      } else if (rawUrl.includes('/dossier/') || rawUrl.includes('/peak-rankings/')) {
        cat = 'brands';
        catLabel = '品牌档案';
      } else if (rawUrl.includes('/clients/')) {
        cat = 'clients';
        catLabel = '客户端教程';
      } else if (rawUrl.includes('/calculator')) {
        cat = 'pricing';
        catLabel = '套餐资费';
      }
      loaded.push({
        id: item.id,
        title: (data.meta && data.meta.title) || rawUrl,
        url: rawUrl,
        category: cat,
        categoryLabel: catLabel,
        snippet: (data.excerpt || '').replace(/<[^>]+>/g, ''),
        searchText: '',
      });
    }
    pagefindResults.value = loaded;
    usingPagefind.value = loaded.length > 0;
  } catch {
    usingPagefind.value = false;
    pagefindResults.value = [];
  }
}

watch(query, (val) => {
  runPagefindIfAvailable(val);
});

onMounted(() => {
  const params = new URLSearchParams(window.location.search);
  const q = params.get('q');
  if (q) {
    query.value = q;
  }
});

const matchedDocs = computed(() => {
  const q = query.value.trim().toLowerCase();
  const baseList = usingPagefind.value && q ? pagefindResults.value : localCorpus.value.filter((d) => !q || d.searchText.includes(q));
  if (activeTab.value === 'all') return baseList;
  return baseList.filter((d) => d.category === activeTab.value);
});
</script>

<template>
  <div class="glacier-container" style="max-width: 980px;">
    <section class="glacier-panel glacier-reveal">
      <span class="glacier-badge glacier-badge-cyan" style="margin-bottom: 8px;">全站分类检索（Pagefind + 本地词库）</span>
      <h1 class="glacier-h1">{{ frontmatter.title }}</h1>

      <div style="display: flex; flex-wrap: wrap; gap: 10px; margin: 14px 0;">
        <label for="glacier-search-input" style="position: absolute; width: 1px; height: 1px; overflow: hidden;">输入搜索关键词</label>
        <input
          id="glacier-search-input"
          v-model="query"
          type="search"
          placeholder="输入品牌名、套餐价格、优惠码、客户端或排查报错关键词…"
          style="flex: 1 1 300px; padding: 11px 14px; border-radius: 8px; border: 1px solid var(--glacier-border-strong); font-size: 14.5px; background: #fff;"
        />
        <button v-if="query" type="button" class="glacier-btn glacier-btn-outline" @click="query = ''">清空</button>
      </div>

      <div class="glacier-filter-bar" role="tablist" aria-label="搜索结果分类过滤">
        <button type="button" class="glacier-filter-pill" :class="{ 'is-active': activeTab === 'all' }" @click="activeTab = 'all'">全部</button>
        <button type="button" class="glacier-filter-pill" :class="{ 'is-active': activeTab === 'brands' }" @click="activeTab = 'brands'">品牌档案</button>
        <button type="button" class="glacier-filter-pill" :class="{ 'is-active': activeTab === 'pricing' }" @click="activeTab = 'pricing'">套餐资费</button>
        <button type="button" class="glacier-filter-pill" :class="{ 'is-active': activeTab === 'clients' }" @click="activeTab = 'clients'">客户端教程</button>
        <button type="button" class="glacier-filter-pill" :class="{ 'is-active': activeTab === 'telemetry' }" @click="activeTab = 'telemetry'">线路与避坑</button>
      </div>
    </section>

    <section class="glacier-panel glacier-reveal">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
        <strong style="font-size: 14px; color: var(--glacier-ink-muted);">
          共命中 {{ matchedDocs.length }} 条记录
        </strong>
        <span class="glacier-badge">{{ usingPagefind ? 'Pagefind 全文引擎' : '全站直引目录索引' }}</span>
      </div>

      <div v-if="matchedDocs.length > 0" style="display: grid; gap: 12px;">
        <a
          v-for="doc in matchedDocs"
          :key="doc.id"
          class="glacier-brand-card"
          :href="resolveHref(doc.url)"
        >
          <div style="display: flex; justify-content: space-between; gap: 8px; align-items: center;">
            <strong style="font-size: 15.5px; color: var(--glacier-ink);">{{ doc.title }}</strong>
            <span class="glacier-badge">{{ doc.categoryLabel }}</span>
          </div>
          <span style="font-size: 13.5px; color: var(--glacier-ink-muted);">{{ doc.snippet }}</span>
        </a>
      </div>

      <div
        v-else
        style="padding: 20px; text-align: center; background: var(--glacier-surface-tint); border: 1px dashed var(--glacier-border-strong); border-radius: 10px;"
      >
        <strong style="display: block; margin-bottom: 6px;">未找到完全匹配的内容</strong>
        <p style="margin: 0 0 12px; font-size: 13.5px; color: var(--glacier-ink-muted);">
          您可以尝试检索：“环球梯”、“HQ66”、“Shadowrocket”、“Clash 订阅”、“IEPL”或“年付避坑”。
        </p>
        <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 8px;">
          <button type="button" class="glacier-filter-pill" @click="query = '环球梯'">环球梯</button>
          <button type="button" class="glacier-filter-pill" @click="query = 'Clash'">Clash</button>
          <button type="button" class="glacier-filter-pill" @click="query = 'Shadowrocket'">小火箭</button>
          <button type="button" class="glacier-filter-pill" @click="query = '不限时'">不限时流量包</button>
        </div>
      </div>
    </section>
  </div>
</template>
