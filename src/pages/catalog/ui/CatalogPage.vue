<template>
  <div class="catalog">
    <div class="catalog__container container">
      <header class="catalog__header">
        <h1 class="catalog__title">Исследуйте нашу коллекцию</h1>
        <p class="catalog__subtitle">Откройте для себя тысячи книг по всем жанрам</p>
      </header>

      <BookCatalog />
    </div>
  </div>
</template>

<script setup lang="ts">
import BookCatalog from '@/widgets/book-catalog/ui/BookCatalog.vue'
</script>

<style lang="scss" scoped>
.catalog {
  background-color: var(--color-cream);
  min-height: 100vh;
  padding: 8rem;

  &__header {
    margin-bottom: 4rem;
  }

  &__title {
    font-size: 4rem;
    font-family: serif;
    color: var(--color-navy);
    margin-bottom: 0.8rem;
  }

  &__subtitle {
    font-size: 1.6rem;
    color: var(--color-gray);
  }

  &__layout {
    display: grid;
    grid-template-columns: 28rem 1fr;
    gap: 4rem;

    @media (max-width: 768px) {
      grid-template-columns: 1fr;
    }
  }

  &__toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: #fff;
    gap: 0.8rem;
    padding: 1.6rem 2.4rem;
    border-radius: 1.2rem;
    margin-bottom: 3.2rem;
    box-shadow: 0 0.4rem 2rem rgba(0, 0, 0, 0.03);
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(28rem, 1fr));
    gap: 3.2rem;
  }

  &__select {
    font-size: 1.4rem;
    padding: 0.8rem 1.2rem;
    border: 0.1rem solid #eee;
    border-radius: 0.6rem;
    outline: none;

    &:focus {
      border-color: var(--color-forest);
    }
  }

  &__sort {
    display: flex;
    gap: 1rem;
    align-items: center;
  }

  &__count {
    font-size: 1.6rem;
  }

  &__sort-label {
    font-size: 1.6rem;
  }
  &__empty {
    display: flex;
    flex-direction: column;
    gap: 10px;
    align-items: center;
  }
}
</style>
