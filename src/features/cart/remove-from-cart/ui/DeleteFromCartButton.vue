<template>
  <BaseButton variant="danger" size="md" @click="handleDeleteCartItem">
    <Trash class="trash-icon" :size="16" />
  </BaseButton>
</template>

<script setup lang="ts">
import { useCartStore } from '@/entities/cart/model/use-cart.store'
import BaseButton from '@/shared/component/ui/BaseButton.vue'
import { Trash } from 'lucide-vue-next'

const cartStore = useCartStore()

const props = defineProps<{
  id: number
}>()

const handleDeleteCartItem = () => {
  cartStore.deleteBookFromCart(props.id)
}
</script>

<style scoped>
.trash-icon {
  color: var(--color-white);
}
</style>
