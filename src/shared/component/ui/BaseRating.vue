<template>
  <div class="rating">
    <div class="rating__stars">
      <svg
        v-for="star in 5"
        :key="star"
        :class="['rating__star', { 'rating__star--active': star <= Math.round(value) }]"
        viewBox="0 0 20 20"
        fill="currentColor"
      >
        <path
          d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
        />
      </svg>
    </div>
    <span v-if="showValue" class="rating__value">{{ value }}</span>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  value: number
  showValue?: boolean
}>()
</script>

<style scoped lang="scss">
.rating {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;

  &__stars {
    display: flex;
    gap: 0.1rem;
  }

  &__star {
    width: 1.4rem; 
    height: 2.2rem;
    color: #e2e8f0; 
    transition: color 0.2s ease;
    
    &--active {
      color: #fbbf24; 
    }
  }

  &__value {
    font-size: 1.6rem;
    font-weight: 600;
    color: var(--color-gray);
  }
}
</style>
