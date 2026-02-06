<template>
  <div class="cart-list">
    <CartItem v-for="cart in cartItems" :key="cart.id" :cart-item="cart">
      <div class="cart-item__actions">
        <BaseCounter
          size="md"
          :model-value="cart.quantity"
          @update:model-value="onQuantityChange(cart.id, $event)"
        />
        <DeleteFromCartButton :id="cart.id" />
      </div>
    </CartItem>
  </div>
</template>

<script setup lang="ts">
import { useCartStore } from '@/entities/cart/model/use-cart.store'
import CartItem from '@/entities/cart/ui/CartItem.vue'
import DeleteFromCartButton from '@/features/cart/remove-from-cart/ui/DeleteFromCartButton.vue'
import BaseCounter from '@/shared/component/ui/BaseCounter.vue'
import debounce from '@/shared/lib/debounce'
import { computed, onMounted } from 'vue'

const cartStore = useCartStore()

const cartItems = computed(() => cartStore.cartItems)

const onQuantityChange = debounce((cartItemId: number, quantity: number) => {
  cartStore.updateBookQuntity(cartItemId, quantity)
}, 200)

onMounted(() => {
  cartStore.fetchCartItems()
})
</script>

<style scoped>
.cart-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.cart-item__actions {
  display: flex;
  gap: 1rem;
}
</style>
