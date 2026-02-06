<template>
  <BaseButton variant="forest" class="compact-add-btn" @click.stop.prevent="handleQuickAdd">
    <ShoppingCart :size="20" />
  </BaseButton>
</template>

<script setup lang="ts">
import { ShoppingCart } from 'lucide-vue-next'
import BaseButton from '@/shared/component/ui/BaseButton.vue'
import { useCartStore } from '@/entities/cart/model/use-cart.store'
import type { IBook } from '@/entities/book/model/types'

const props = defineProps<{ book: IBook }>()
const cartStore = useCartStore()

const handleQuickAdd = () => {
  cartStore.addBookToCart({
    book: props.book,
    count: 1,
  })
}
</script>

<style scoped>
.compact-add-btn {
  padding: 0.8rem;
  border-radius: 50%;
}
</style>
