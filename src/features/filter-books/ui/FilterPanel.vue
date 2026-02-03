<template>
  <aside class="catalog__sidebar">
    <div class="filter-panel">
      <div class="filter-panel__section">
        <h3 class="filter-panel__label">Жанр</h3>
        <div class="filter-panel__list">
          <BaseCheckbox
            v-for="{ title, value } in GENRE_OPTIONS"
            :key="value"
            :label="title"
            :value
            v-model="selectedGenres"
          />
        </div>
      </div>

      <div class="filter-panel__section">
        <h3 class="filter-panel__label">Диапазон цен</h3>
        <BaseRangeSlider v-model="priceRange" :min="0" :max="100" />
        <div class="filter-panel__range-values">${{ priceRange[0] }} — ${{ priceRange[1] }}</div>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { GENRE_OPTIONS } from '@/entities/book/model/constants'
import BaseCheckbox from '@/shared/component/ui/BaseCheckbox.vue';
import BaseRangeSlider from '@/shared/component/ui/BaseRangeSlider.vue'

const selectedGenres = defineModel<string[]>('genres', { default: () => [] })
const priceRange = defineModel<[number, number]>('price', { default: () => [0, 50] })
</script>

<style scoped lang="scss">
.filter-panel {
  background: #fff;
  padding: 2.4rem;
  border-radius: 1.2rem;
  box-shadow: 0 0.4rem 2rem rgba(0, 0, 0, 0.03);
  position: sticky;
  top: 115px;
  &__clear {
    max-width: 200px;

    padding: 1rem;
    font-size: 1.2rem;
    color: var(--color-forest);
    background: var(--color-cream);
    border: none;
    border-radius: 0.8rem;
    cursor: pointer;
    transition: 0.3s;

    &--active {
      background-color: var(--color-red);
      color: #fff;
    }

    &:hover {
      filter: brightness(0.95);
    }
  }

  &__section {
    padding-bottom: 2.4rem;
    margin-bottom: 2.4rem;
    border-bottom: 0.1rem solid #f0f0f0;

    &:last-child {
      border-bottom: none;
      margin-bottom: 0;
      padding-bottom: 0;
    }
  }

  &__label {
    font-size: 2.8rem;
    color: var(--color-navy);
    margin-bottom: 1.6rem;
  }

  &__item {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 1rem;
    cursor: pointer;
    font-size: 1.6rem;
    color: var(--color-gray);
    font-weight: 600;

    &:hover .filter-panel__text {
      color: var(--color-navy);
    }
  }

  &__checkbox {
    width: 1.8rem;
    height: 1.8rem;
    accent-color: var(--color-forest);
  }

  &__slider {
    width: 100%;
    accent-color: var(--color-forest);
    margin-bottom: 1rem;
  }
}
</style>
