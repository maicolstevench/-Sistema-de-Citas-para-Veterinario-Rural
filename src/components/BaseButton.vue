<template>
  <button
    class="base-button"
    :class="variantClass"
    :disabled="disabled"
    @click="$emit('click')"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
}>();

const variantClass = computed(() => {
  switch (props.variant) {
    case 'secondary': return 'btn-secondary';
    case 'danger': return 'btn-danger';
    default: return 'btn-primary';
  }
});
</script>

<style scoped>
.base-button {
  padding: 8px 14px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-weight: 600;
}
.btn-primary { background: #2563eb; color: white; }
.btn-secondary { background: #e5e7eb; color: #111827; }
.btn-danger { background: #ef4444; color: white; }
.base-button:disabled { opacity: 0.6; cursor: not-allowed; }
</style>
