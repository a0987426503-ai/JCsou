<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useData } from 'vitepress';
import { CENTER_NAV_ENTRIES, SITE_CONFIG } from '../../../data/site';
import { resolveHref } from '../utils/glacierMotion';

const { page } = useData();
const drawerOpen = ref(false);

const currentRelPath = computed(() => '/' + (page.value.relativePath || 'index.md').replace(/\\/g, '/'));

function isNavActive(prefix: string): boolean {
  return currentRelPath.value.startsWith(prefix);
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && drawerOpen.value) {
    drawerOpen.value = false;
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown);
});
</script>

<template>
  <header class="glacier-header" role="banner">
    <div class="glacier-header-inner">
      <a class="glacier-brand-link" :href="resolveHref('/')" :aria-label="SITE_CONFIG.brandName + ' 首页'">
        <span class="glacier-brand-mark" aria-hidden="true">JC</span>
        <span class="glacier-brand-titles">
          <span class="glacier-brand-name">{{ SITE_CONFIG.brandName }}</span>
          <span class="glacier-brand-sub">{{ SITE_CONFIG.subBrandName }}</span>
        </span>
      </a>

      <nav class="glacier-nav-center" aria-label="主导航">
        <a
          v-for="item in CENTER_NAV_ENTRIES"
          :key="item.link"
          class="glacier-nav-item"
          :class="{ 'is-active': isNavActive(item.matchPrefix) }"
          :href="resolveHref(item.link)"
        >
          {{ item.label }}
        </a>
      </nav>

      <div class="glacier-header-actions">
        <a class="glacier-search-trigger" :href="resolveHref('/search.html')" aria-label="站内检索">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <span class="glacier-search-label">百科检索</span>
        </a>

        <button
          type="button"
          class="glacier-mobile-toggle"
          :aria-expanded="drawerOpen ? 'true' : 'false'"
          aria-label="打开导航菜单"
          @click="drawerOpen = true"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>
    </div>

    <div
      v-if="drawerOpen"
      class="glacier-mobile-backdrop"
      aria-hidden="true"
      @click="drawerOpen = false"
    />

    <aside
      v-if="drawerOpen"
      class="glacier-mobile-drawer"
      role="dialog"
      aria-label="移动端导航"
    >
      <div class="glacier-mobile-drawer-head">
        <strong style="font-size: 15px;">{{ SITE_CONFIG.brandName }}</strong>
        <button
          type="button"
          class="glacier-btn glacier-btn-outline glacier-btn-sm"
          aria-label="关闭导航菜单"
          @click="drawerOpen = false"
        >
          关闭
        </button>
      </div>

      <a
        class="glacier-mobile-link"
        :class="{ 'is-active': currentRelPath === '/index.md' }"
        :href="resolveHref('/')"
        @click="drawerOpen = false"
      >
        首页百科索引
      </a>

      <a
        v-for="item in CENTER_NAV_ENTRIES"
        :key="item.link"
        class="glacier-mobile-link"
        :class="{ 'is-active': isNavActive(item.matchPrefix) }"
        :href="resolveHref(item.link)"
        @click="drawerOpen = false"
      >
        {{ item.label }}
      </a>

      <a
        class="glacier-mobile-link"
        :href="resolveHref('/search.html')"
        @click="drawerOpen = false"
      >
        站内全文检索
      </a>
      <a
        class="glacier-mobile-link"
        :href="resolveHref('/about.html')"
        @click="drawerOpen = false"
      >
        编辑原则与联系
      </a>
    </aside>
  </header>
</template>
