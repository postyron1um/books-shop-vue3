<template>
  <nav class="breadcrumbs">
    <div v-for="(item, index) in items" :key="item.title" class="breadcrumbs__item">
      <component
        :is="item.path ? 'RouterLink' : 'span'"
        :to="item.path"
        class="breadcrumbs__text"
        :class="{ 'breadcrumbs__text--link': item.path }"
      >
        {{ item.title }}
      </component>

      <span v-if="index < items.length - 1" class="breadcrumbs__separator">/</span>
    </div>
  </nav>
</template>

<script setup lang="ts">
interface IBreadcrumb {
  title: string
  path?: string
}

defineProps<{
  items: IBreadcrumb[]
}>()
</script>

<style scoped lang="scss">
.breadcrumbs {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  font-size: 1.6rem;

  &__item {
    display: flex;
    align-items: center;
    gap: 0.8rem;
  }

  &__text {
    color: var(--color-gray);
    text-decoration: none;

    &--link {
      color: var(--color-forest);
      transition: color 0.2s;
      &:hover {
        color: var(--color-navy);
      }
    }
  }

  &__separator {
    color: var(--color-gray-light);
    user-select: none;
  }
}
</style>
