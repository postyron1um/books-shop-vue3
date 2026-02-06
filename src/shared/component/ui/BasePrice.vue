<template>
  <div v-if="value" class="price" :class="[`price--${size}`]">$ {{ value }}</div>
</template>

<script setup lang="ts">
interface IProps {
  value: number
  size?: 'sm' | 'md' | 'lg'
}

withDefaults(defineProps<IProps>(), {
  size: 'md',
})
</script>

<style scoped lang="scss">
.price {
  color: var(--color-forest);
  font-weight: 700;
  font-size: 2rem;
  font-family: inherit;

  &--sm {
    font-size: 1.4rem;
  }
  &--md {
    font-size: 2rem;
  }
  &--lg {
    font-size: 3.2rem;
  }
}
</style>
