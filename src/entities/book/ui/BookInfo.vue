<template>
  <div class="book-info">
    <div class="book-info__header">
      <div class="book-info__genre">
        <BaseBadge variant="outline">
          {{ getGenreTitle(book.genre) }}
        </BaseBadge>
      </div>
      <h1 class="book-info__title">{{ book.title }}</h1>
      <p class="book-info__author">{{ book.author }}</p>
      <BaseRating v-if="book.rating" :value="book.rating" />
      <BaseDivider class="divider" />
      <BasePrice :value="book.price" size="lg" class="book-info__price"/>
    </div>
  </div>
</template>

<script setup lang="ts">
import BaseRating from '@/shared/component/ui/BaseRating.vue'
import type { IBook } from '../model/types'
import BasePrice from '@/shared/component/ui/BasePrice.vue'
import { getGenreTitle } from '../model/constants'
import BaseBadge from '@/shared/component/ui/BaseBadge.vue'
import BaseDivider from '@/shared/component/ui/BaseDivider.vue'
import BookImage from './BookImage.vue'

defineProps<{ book: IBook }>()
</script>

<style scoped lang="scss">
.book-info {
  &__title {
    font-size: 4.8rem;
  }

  &__author {
    font-size: 2rem;
    color: var(--color-gray);
    margin: 8px 0;
  }

  &__price {
    margin: 1rem 0;
  }
}

.divider {
  margin: 1rem 0;
}
</style>
