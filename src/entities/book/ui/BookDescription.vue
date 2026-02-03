<template>
  <div class="book-description">
    <h2 class="book-description__title">Об этой книге</h2>

    <div class="book-description__content">
      <div
        class="book-description__text-wrapper"
        :class="{ 'is-collapsed': !isExpanded && isLongText }"
      >
        <p class="book-description__text">
          {{ description }}
        </p>
      </div>

      <button v-if="isLongText" @click="isExpanded = !isExpanded" class="book-description__toggle">
        {{ isExpanded ? 'Свернуть' : 'Читать далее...' }}
      </button>

      <p v-if="synopsis" class="book-description__synopsis">
        {{ synopsis }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const props = defineProps<{
  description: string
  synopsis?: string
  limit?: number
}>()

const DEFAULT_LIMIT = 450
const isExpanded = ref(false)

const isLongText = computed(() => props.description?.length > (props.limit || DEFAULT_LIMIT))
</script>

<style scoped lang="scss">
.book-description {
  background-color: var(--color-white);
  border-radius: 0.8rem;
  padding: 2rem 4rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
  margin-bottom: 2rem;

  &__text-wrapper {
    position: relative;
    transition: max-height 0.3s ease;
    overflow: hidden;

    &.is-collapsed {
      max-height: 150px;

      &::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 0;
        width: 100%;
        height: 80px;
        background: linear-gradient(to bottom, transparent, var(--color-white));
      }
    }
  }

  &__text {
    color: var(--color-neutral-700);
    line-height: 1.7;
    white-space: pre-line;
  }

  &__toggle {
    background: none;
    border: none;
    color: var(--color-primary);
    font-weight: 600;
    cursor: pointer;
    padding: 0;
    margin-top: 0.5rem;
    font-size: 0.95rem;

    &:hover {
      text-decoration: underline;
    }
  }

  &__synopsis {
    margin-top: 1.5rem;
    color: var(--color-neutral-500);
    font-style: italic;
    border-left: 3px solid var(--color-neutral-200);
    padding-left: 1rem;
  }
}
</style>
