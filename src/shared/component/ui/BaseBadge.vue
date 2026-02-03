<template>
  <div class="base-badge" :class="[`base-badge--${variant}`]">
    <slot />
  </div>
</template>

<script setup lang="ts">
interface IProps {
  variant?: 'default' | 'outline' | 'secondary' | 'destructive'
}
withDefaults(defineProps<IProps>(), {
  variant: 'default',
})
</script>

<style scoped lang="scss">
.base-badge {
  border-radius: 1rem;
  width: fit-content;
  padding: 0.4rem 0.8rem;
  font-size: 1.2rem;
  &--default {
    background-color: var(--color-primary);
    color: #fff;
  }
  &--outline {
    border: 1px solid var(--color-primary);
  }
}
</style>
