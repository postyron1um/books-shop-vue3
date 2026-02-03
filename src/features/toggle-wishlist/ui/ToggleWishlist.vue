<template>
  <button class="wishlist-button" @click="toggleWishlist">
    <Heart class="heart-icon" />
  </button>
</template>

<script setup lang="ts">
import { Heart } from 'lucide-vue-next'

const toggleWishlist = () => {
  // TODO: логика добавления в избранное
}
</script>

<style scoped lang="scss">
.wishlist-button {
  padding: 1.2rem 2.4rem;
  border: 2px solid;
  border-radius: 0.8rem;
  box-sizing: border-box;

  transition: background 0.3s, color 0.3s;

  &:hover {
    color: #fff;
    background: var(--color-red-500);
  }
}

.heart-icon {
  width: 20px;
  height: 20px;
}
</style>
