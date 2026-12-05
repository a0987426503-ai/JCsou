<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
import { useRoute } from 'vitepress';

interface TocHeading {
  id: string;
  text: string;
  level: number;
}

const props = withDefaults(
  defineProps<{
    containerSelector?: string;
    title?: string;
  }>(),
  {
    containerSelector: '.glacier-prose-target',
    title: '本页章节索引',
  }
);

const route = useRoute();
const headings = ref<TocHeading[]>([]);
const activeId = ref('');
const mobileCollapsed = ref(false);
let observer: IntersectionObserver | null = null;

function scanHeadings() {
  if (typeof document === 'undefined') return;
  if (observer) {
    observer.disconnect();
    observer = null;
  }

  const root = document.querySelector(props.containerSelector) || document.querySelector('.glacier-main');
  if (!root) return;

  const nodes = Array.from(root.querySelectorAll<HTMLElement>('h2, h3'));
  const list: TocHeading[] = [];

  nodes.forEach((node, idx) => {
    if (!node.id) {
      node.id = `sec-${idx + 1}`;
    }
    const text = (node.textContent || '').replace(/#$/, '').trim();
    if (text) {
      list.push({
        id: node.id,
        text,
        level: node.tagName === 'H3' ? 3 : 2,
      });
    }
  });

  headings.value = list;
  if (list.length > 0 && !activeId.value) {
    activeId.value = list[0].id;
  }

  if ('IntersectionObserver' in window && nodes.length > 0) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            activeId.value = (entry.target as HTMLElement).id;
          }
        }
      },
      { rootMargin: '-84px 0px -68% 0px', threshold: 0 }
    );
    nodes.forEach((n) => observer?.observe(n));
  }
}

onMounted(() => {
  nextTick(scanHeadings);
});

watch(
  () => route.path,
  () => {
    nextTick(() => {
      activeId.value = '';
      scanHeadings();
    });
  }
);

onUnmounted(() => {
  observer?.disconnect();
});
</script>

<template>
  <aside class="glacier-sticky-toc" aria-label="文章目录">
    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px;">
      <strong style="font-size: 13.5px; color: var(--glacier-ink);">{{ title }}</strong>
      <button
        type="button"
        class="glacier-btn glacier-btn-outline glacier-btn-sm"
        style="padding: 2px 8px; font-size: 11.5px;"
        @click="mobileCollapsed = !mobileCollapsed"
      >
        {{ mobileCollapsed ? '展开' : '收起' }}
      </button>
    </div>

    <nav v-show="!mobileCollapsed">
      <a
        v-for="item in headings"
        :key="item.id"
        :href="'#' + item.id"
        class="glacier-toc-link"
        :class="{ 'is-sub': item.level === 3, 'is-active': activeId === item.id }"
      >
        {{ item.text }}
      </a>
      <div v-if="headings.length === 0" style="font-size: 12.5px; color: var(--glacier-ink-soft);">
        正在读取章节结构…
      </div>
    </nav>
  </aside>
</template>
