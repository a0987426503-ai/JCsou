<script setup lang="ts">
import { ref } from 'vue';

const props = defineProps<{
  code: string;
  hint?: string;
}>();

const copied = ref(false);

async function copyCode() {
  let ok = false;
  if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(props.code);
      ok = true;
    } catch {
      ok = false;
    }
  }
  if (!ok && typeof document !== 'undefined') {
    const textarea = document.createElement('textarea');
    textarea.value = props.code;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    document.body.removeChild(textarea);
  }
  if (ok) {
    copied.value = true;
    window.setTimeout(() => {
      copied.value = false;
    }, 1800);
  }
}
</script>

<template>
  <button
    type="button"
    class="glacier-coupon-btn"
    :class="{ 'is-copied': copied }"
    :aria-label="'复制优惠码 ' + code"
    :title="hint ? `${hint}：点击复制 ${code}` : `点击复制优惠码 ${code}`"
    @click="copyCode"
  >
    <span>{{ copied ? '已复制' : code }}</span>
    <span style="font-size: 11px; font-weight: 500; opacity: 0.82;">{{ copied ? '✓' : '复制' }}</span>
  </button>
</template>
