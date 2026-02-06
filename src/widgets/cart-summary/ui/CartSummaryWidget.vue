/** * Виджет оформление заказа - сумма заказа, кнопка покупки - обработка покупки, отправка запроса
на бек */

<template>
  <div class="cart-summary">
    <h2 class="cart-summary__title">Итоговая сумма</h2>
    <ul class="cart-summary__list">
      <li class="cart-summary__item">
        <span class="cart-summary__label">Подитог</span>
        <span class="cart-summary__value">
          <BasePrice value="24" class="cart-summary__total-price" />
        </span>
      </li>
      <li class="cart-summary__item">
        <span class="cart-summary__label">Доставка</span>
        <span class="cart-summary__value">
          <BasePrice :value="12" class="cart-summary__total-price" />
        </span>
      </li>
    </ul>
    <BaseDivider />
    <div class="cart-summary__total">
      <p class="cart-summary__total-label">Итого</p>
      <BasePrice :value="100" class="cart-summary__total-price" size="lg" />
    </div>
    <div class="cart-summary__actions">
      <BaseButton variant="forest" :full-width="true"> Оформить заказ </BaseButton>
      <BaseButton variant="outline" :full-width="true"> Продолжить покупки </BaseButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import BaseButton from '@/shared/component/ui/BaseButton.vue'
import BaseDivider from '@/shared/component/ui/BaseDivider.vue'
import BasePrice from '@/shared/component/ui/BasePrice.vue'
</script>

<style scoped lang="scss">
.cart-summary {
  padding: 2.4rem;
  background-color: var(--color-white);
  &__title {
    font-weight: 600;
  }

  &__list {
    display: grid;
    grid-template-columns: 1fr;
    gap: 10px;
    padding: 0;
  }

  &__item {
    display: flex;
    justify-content: space-between;
  }

  &__total {
    display: flex;
    justify-content: space-between;
    align-items: center;
    &-label {
      font-size: 2.4rem;
    }
  }

  &__actions {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1rem;
  }
}
</style>
