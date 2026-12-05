<script setup lang="ts">
import { ref } from 'vue';

defineProps<{
  title: string;
  subtitle?: string;
}>();

// 默认展开，保证静态 HTML 与无 JS 环境完整可读 (#9)
const isExpanded = ref(true);
</script>

<template>
  <section class="glacier-collapse-box" :class="{ 'is-collapsed': !isExpanded }">
    <button
      type="button"
      class="glacier-collapse-trigger"
      :aria-expanded="isExpanded ? 'true' : 'false'"
      @click="isExpanded = !isExpanded"
    >
      <span>
        {{ title }}
        <span v-if="subtitle" style="font-weight: 400; font-size: 12.5px; color: var(--glacier-ink-soft); margin-left: 8px;">
          {{ subtitle }}
        </span>
      </span>
      <span class="glacier-mono" style="font-size: 12px; color: var(--glacier-accent); white-space: nowrap;">
        {{ isExpanded ? '收起章节 ▲' : '展开全文 ▼' }}
      </span>
    </button>

    <div class="glacier-collapse-body">
      <slot />
    </div>
  </section>
</template>
