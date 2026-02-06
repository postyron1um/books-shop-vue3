<template>
  <div class="cart-wrapper">
    <div class="cart-item">
      <div class="cart-item__content">
        <img :src="cartItem?.cover" alt="" style="width: 100px; height: 100px" />
        <div class="">
          <h3>{{ cartItem.title }}</h3>
          <p>{{ cartItem.author }}</p>
          <div>
            <slot></slot>
          </div>
        </div>
      </div>

      <BasePrice :value="cartItem.price" size="md" />
    </div>
  </div>
</template>

<script setup lang="ts">
import BasePrice from '@/shared/component/ui/BasePrice.vue'
import type { ICartItem } from '../model/types'

interface IProps {
  cartItem: ICartItem
}

defineProps<IProps>()
</script>

<style scoped lang="scss">
.cart-wrapper {
  background-color: var(--color-white);
  padding: 2.4rem;
  box-shadow: 0px -1px 19px -3px var(--color-neutral-300);
  border-radius: 1rem;
}
.cart-item {
  display: flex;
  justify-content: space-between;
  &__content {
    display: flex;
    gap: 4rem;
  }
}
</style>
