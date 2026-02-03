<template>
  <button
    v-if="isVisible || isActive"
    class="clear-filters-btn"
    :class="{ 'clear-filters-btn--active': isActive }"
    @click="$emit('clear')"
    type="button"
  >
    <slot>Очистить фильтры</slot>
  </button>
</template>

<script setup lang="ts">
interface Props {
  isActive: boolean
  isVisible?: boolean
}

withDefaults(defineProps<Props>(), {
  isVisible: false,
})

defineEmits<{
  (e: 'clear'): void
}>()
</script>

<style scoped lang="scss">
.clear-filters-btn {
  padding: 1rem 1.6rem;
  font-size: 1.4rem;
  font-weight: 600;
  border-radius: 0.8rem;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;

 
  background-color: var(--color-cream);
  color: var(--color-forest);

  &:hover {
    background-color: color-mix(in srgb, var(--color-cream), #000 5%);
  }

  &--active {
    background-color: var(--color-red); 
    color: #fff;

    &:hover {
      background-color: color-mix(in srgb, var(--color-red), #000 10%);
      transform: translateY(-1px);
    }
  }
}
</style>
