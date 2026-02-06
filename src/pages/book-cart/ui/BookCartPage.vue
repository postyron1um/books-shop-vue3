<template>
  <div>
    <CartListWidget class="cart-list__widget" />
    <CartSummaryWidget />
  </div>
</template>

<script setup lang="ts">
import CartListWidget from '@/widgets/cart-list/ui/CartListWidget.vue'
import CartSummaryWidget from '@/widgets/cart-summary/ui/CartSummaryWidget.vue'
</script>

<style scoped>
.cart-list__widget {
  margin: 2rem 0;
}
</style>
