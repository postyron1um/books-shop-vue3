<template>
  <div class="book-specs">
    <h3 class="book-specs__title">Характеристики</h3>

    <div class="book-specs__grid">
      <div v-for="spec in activeSpecs" :key="spec.label" class="book-specs__item">
        <span class="book-specs__label">{{ spec.label }}</span>
        <span class="book-specs__value">{{ spec.value }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { IBook } from '../model/types'

const props = defineProps<{
  book: IBook
}>()

const activeSpecs = computed(() =>
  [
    { label: 'Страниц', value: props.book.pages },
    { label: 'Год издания', value: props.book.published },
    { label: 'Язык', value: props.book.language },
    { label: 'Переплет', value: props.book.format },
    { label: 'Издательство', value: props.book.publisher || '—' },
    { label: 'Возраст', value: props.book.ageLimit || '0+' },
    { label: 'ISBN', value: props.book.isbn },
    { label: 'Вес', value: props.book.weight ? `${props.book.weight} г` : null },
  ].filter((spec) => spec.value !== null),
)
</script>

<style scoped lang="scss">
.book-specs {
  margin-top: 3rem;

  &__title {
    font-size: 19.2px;
    font-weight: 700;
    margin-bottom: 1.5rem;
    color: var(--color-navy);
  }

  &__grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem 3rem;
  }

  &__item {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    font-size: 1.4rem;
    border-bottom: 1px dashed var(--color-neutral-200);
    padding-bottom: 0.3rem;
  }

  &__label {
    color: var(--color-gray);
    background-color: #fff;
    padding-right: 4px;
  }

  &__value {
    font-weight: 600;
    color: var(--color-navy);
    background-color: #fff;
    padding-left: 4px;
    text-align: end;
  }
}
</style>
