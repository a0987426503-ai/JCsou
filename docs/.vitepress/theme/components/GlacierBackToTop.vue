<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import { prefersReducedMotion } from '../utils/glacierMotion';

const visible = ref(false);

function onScroll() {
  visible.value = window.scrollY > window.innerHeight * 0.9;
}

function scrollToTop() {
  if (prefersReducedMotion()) {
    window.scrollTo(0, 0);
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

onMounted(() => {
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll);
});
</script>

<template>
  <button
    v-if="visible"
    type="button"
    class="glacier-back-top"
    aria-label="返回页面顶部"
    title="返回顶部"
    @click="scrollToTop"
  >
    ↑
  </button>
</template>
