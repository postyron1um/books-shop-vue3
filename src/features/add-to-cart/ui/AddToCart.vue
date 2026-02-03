<template>
  <div class="add-to-cart">
    <BaseCounter v-model="quantity" :max="stock" size="lg" class="counter" />

    <BaseButton @click="handleAddToCart" variant="forest" class="add-to-cart-btn">
      <ShoppingCart /><span>В корзину</span>
    </BaseButton>
  </div>
</template>

<script setup lang="ts">
import type { IBook } from '@/entities/book/model/types'
import { useCartStore } from '@/entities/cart/model/use-cart.store'
import BaseButton from '@/shared/component/ui/BaseButton.vue'
import BaseCounter from '@/shared/component/ui/BaseCounter.vue'
import { ShoppingCart } from 'lucide-vue-next'
import { ref, computed } from 'vue'

const props = defineProps<{
  book: IBook
  stock: number
}>()

const cartStore = useCartStore()
const quantity = ref(1)

const totalFormatted = computed(() => `$ ${(quantity.value * props.book.price).toFixed(2)}`)

const handleAddToCart = () => {
  cartStore.addBookToCart({
    book: props.book,
    count: quantity.value,
  })

  console.log(cartStore.books)
}
</script>

<style scoped>
.add-to-cart {
  display: flex;
  gap: 1.2rem;
  align-items: center;
  width: 100%;
}

.add-to-cart-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1.2rem 2.4rem;
  flex: 1;
  border: 2px solid transparent;

  justify-content: center;
}
</style>
