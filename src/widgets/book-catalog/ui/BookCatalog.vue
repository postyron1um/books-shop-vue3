<template>
  <div class="catalog__layout">
    <FilterPanel v-model:genres="selectedGenres" v-model:price="priceRange" />

    <main class="catalog__main">
      <div class="catalog__toolbar">
        <span class="catalog__count">Найдено {{ filteredBooks?.length || 0 }} книг</span>
        <BookSort v-model="sortBy" />
        <ClearFiltersButton
          :is-active="!!hasActiveFilters"
          :is-visible="true"
          @clear="clearAllFilters"
        />
      </div>

      <div v-if="filteredBooks.length > 0" class="catalog__grid">
        <RouterLink
          v-for="book in books"
          :key="book.id"
          :to="{ name: 'book-details', params: { genre: book.genre, slug: book.slug } }"
          class="card-wrapper"
        >
          <BookCard :book="book">
            <template #actions>
              <AddToCartButton :book />
            </template>
          </BookCard>
        </RouterLink>
      </div>

      <div v-else class="catalog__empty">
        <h3 class="catalog__empty-title">Книги не найдены</h3>
        <ClearFiltersButton :is-active="true" />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import BookCard from '@/entities/book/ui/BookCard.vue'
import { type IBook } from '@/entities/book/model/types'
import FilterPanel from '@/features/filter-books/ui/FilterPanel.vue'
import BookSort from '@/features/sort-books/ui/BookSort.vue'
import ClearFiltersButton from '@/features/clear-filters/ui/ClearFiltersButton.vue'
import { useBookFilters } from '@/entities/book'
import { fetchBooks } from '@/entities/book/api'
import { useRouter } from 'vue-router'
import AddToCartButton from '@/features/cart/add-to-cart/ui/AddToCartButton.vue'

const router = useRouter()
const books = ref<IBook[]>([])

const { filteredBooks, sortBy, priceRange, selectedGenres, hasActiveFilters, clearAllFilters } =
  useBookFilters(books)

onMounted(async () => {
  const res = await fetchBooks()
  books.value = res
})
</script>

<style lang="scss" scoped>
.catalog {
  background-color: var(--color-cream);
  min-height: 100vh;
  padding: 8rem;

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
