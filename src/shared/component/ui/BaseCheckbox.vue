<template>
  <label class="filter-panel__item">
    <input type="checkbox" :value v-model="model" class="filter-panel__checkbox" />
    <span v-if="label" class="filter-panel__text">{{ label }}</span>
  </label>
</template>

<script setup lang="ts">
defineProps<{
  label?: string
  value: unknown
}>()

const model = defineModel()
</script>

<style scoped></style>
