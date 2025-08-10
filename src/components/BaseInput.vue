<template>
  <input
    :type="type"
    :value="modelValue"
    :placeholder="placeholder"
    class="base-input"
    @input="onInput"
  />
</template>

<script setup lang="ts">
const props = defineProps<{
  type?: string;
  modelValue?: string;
  placeholder?: string;
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void;
}>();

function onInput(e: Event) {
  const val = (e.target as HTMLInputElement).value;
  emit('update:modelValue', val);
}
</script>

<style scoped>
.base-input {
  padding: 10px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  width: 100%;
  box-sizing: border-box;
}
</style>
