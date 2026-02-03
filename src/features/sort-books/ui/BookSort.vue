<template>
  <div class="book-sort">
    <label :for="selectId" class="book-sort__label">
      <slot name="label">Сортировать:</slot>
    </label>

    <BaseSelect
      :id="selectId"
      v-model="model"
      :options="BOOK_SORT_OPTIONS"
      class="book-sort__select"
    />
  </div>
</template>

<script setup lang="ts">
import { useId } from 'vue'

import type { BookSortSlug } from '@/entities/book/model/types'
import BaseSelect from '@/shared/component/ui/BaseSelect.vue'
import { BOOK_SORT_OPTIONS } from '@/entities/book/model/constants'

const selectId = useId()

const model = defineModel<BookSortSlug>({ required: true })
</script>

<style scoped lang="scss">
.book-sort {
  display: flex;
  align-items: center;
  gap: 1.2rem;

  &__label {
    font-size: 1.4rem;
    color: var(--color-gray);
    font-weight: 500;
    white-space: nowrap;
  }

  &__select {
    min-width: 22rem;
  }
}
</style>
