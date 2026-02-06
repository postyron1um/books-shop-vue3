<template>
  <article class="book-card">
    <div class="book-card__visual">
      <img :src="book?.cover" alt="Обложка книги" class="book-card__image" />

      <div class="book-card__actions">
        <slot name="actions"></slot>
        <!-- <BaseButton variant="forest" >
          <ShoppingCart />
        </BaseButton>
        <BaseButton class="" variant="plain">
          <Heart class="heart-icon"/>
        </BaseButton> -->
      </div>
    </div>

    <div class="book-card__content">
      <h3 class="book-card__title">{{ book.title }}</h3>
      <p class="book-card__author">{{ book.author }}</p>

      <div class="book-card__rating-wrapper" v-if="book.rating">
        <BaseRating :value="book.rating" show-value />
      </div>

      <div class="book-card__footer">
        <BasePrice :value="book.price" size="md" />
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import BaseRating from '@/shared/component/ui/BaseRating.vue'
import type { IBook } from '../model/types'
import { Heart, ShoppingCart } from 'lucide-vue-next'
import BaseButton from '@/shared/component/ui/BaseButton.vue'
import BasePrice from '@/shared/component/ui/BasePrice.vue'

interface IProps {
  book: IBook
}
defineProps<IProps>()
</script>

<style scoped lang="scss">
.book-card {
  background-color: #fff;
  border-radius: 1.2rem;
  overflow: hidden;
  transition: transform 0.3s ease;
  box-shadow: 0 0.4rem 1.2rem rgba(0, 0, 0, 0.05);

  &:hover &__actions {
    opacity: 1;
    visibility: visible;
  }

  &__visual {
    position: relative;
  }

  &__actions {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 10px;

    position: absolute;
    bottom: 5px;

    right: 0;
    width: 100%;
    opacity: 0;
    visibility: hidden;
  }

  &__image {
    height: 28rem;
    width: 100%;
    object-fit: cover;
    display: block;
  }

  &__content {
    padding: 1.6rem;
  }

  &__title {
    font-size: 1.8rem;

    color: var(--color-navy);
    margin-bottom: 0.4rem;
  }

  &__author {
    font-size: 1.4rem;
    color: var(--color-gray);
    margin-bottom: 1.2rem;
  }

  &__rating-wrapper {
    margin-bottom: 1.6rem;
  }

  &__footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  &__price {
    color: var(--color-forest);
    font-weight: 700;
    font-size: 2rem;
  }
}

.heart-icon {
  color: #fff;
}
</style>
