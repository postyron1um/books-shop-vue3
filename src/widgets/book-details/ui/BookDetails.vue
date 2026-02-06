<template>
  <div class="book-details">
    <div class="book-details__container">
      <div class="book-details__container__image-layout">
        <BookImage :cover="book.cover" />
      </div>

      <div>
        <BookInfo :book />
        <div class="actions">
          <div class="actions__primary">
            <AddToCart :book :price="book.price" />
            <ToggleWishlist />
          </div>

          <ReadSample class="actions__read-sample" />
        </div>
        <BookAttributes :book />
      </div>
    </div>

    <BookDescription :description="book.description" class="book-details__description" />
  </div>
</template>

<script setup lang="ts">
import type { IBookDetails } from '@/entities/book/model/types'
import BookAttributes from '@/entities/book/ui/BookAttributes.vue'
import BookDescription from '@/entities/book/ui/BookDescription.vue'
import BookImage from '@/entities/book/ui/BookImage.vue'
import BookInfo from '@/entities/book/ui/BookInfo.vue'
import AddToCart from '@/features/cart/add-to-cart/ui/AddToCart.vue'
import ReadSample from '@/features/read-sample/ui/ReadSample.vue'
import ToggleWishlist from '@/features/toggle-wishlist/ui/ToggleWishlist.vue'

defineProps<{ book: IBookDetails }>()
</script>

<style scoped lang="scss">
.book-details {
  &__description {
    margin-top: 1.6rem;
  }
}

.book-details__container {
  display: grid;
  gap: 4rem;

  grid-template-columns: repeat(2, minmax(0, 1fr));

  &__image-layout {
    display: flex;
    justify-content: center;
    width: 100%;
    height: 50rem;
  }
}

.actions {
  display: flex;
  flex-direction: column;
  gap: 1.6rem;

  &__primary {
    display: flex;
    gap: 2rem;
  }

  &__read-sample {
    width: 100%;
  }
}

.actions__read-sample-btn {
  margin-top: 1rem;
  width: 100%;
}
</style>
