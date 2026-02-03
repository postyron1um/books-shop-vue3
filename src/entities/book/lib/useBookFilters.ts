import { computed, ref, watch, type Ref } from 'vue'
import { BOOK_SORT, type BookGenreSlug, type BookSortSlug, type IBook } from '../model/types'

export const useBookFilters = (books: Ref<IBook[]>) => {
  const DEFAULT_FILTERS = {
    SORT: BOOK_SORT.TRENDING,
  }

  const selectedGenres = ref<BookGenreSlug[]>([])
  const sortBy = ref<BookSortSlug>(BOOK_SORT.TRENDING)

  const absoluteMinPrice = computed(() =>
    books.value.length ? Math.min(...books.value.map((b) => b.price)) : 0,
  )
  const absoluteMaxPrice = computed(() =>
    books.value.length ? Math.max(...books.value.map((b) => b.price)) : 0,
  )

  const priceRange = ref<[number, number]>([absoluteMinPrice.value, absoluteMaxPrice.value])

  const filterByGenre = (books: IBook[], genres: BookGenreSlug[]): IBook[] => {
    if (genres.length === 0) {
      return books
    }
    return books.filter((b) => genres.includes(b.genre))
  }

  const filterByPrice = (books: IBook[], priceRange: [number, number]) => {
    return books.filter((b) => b.price >= priceRange[0] && b.price <= priceRange[1])
  }

  const sortBooks = (books: IBook[], strategy: BookSortSlug) => {
    const sorted = [...books]

    const strategies = {
      [BOOK_SORT.PRICE_LOW]: (a: IBook, b: IBook) => a.price - b.price,
      [BOOK_SORT.PRICE_HIGH]: (a: IBook, b: IBook) => b.price - a.price,
      [BOOK_SORT.RATING]: (a: IBook, b: IBook) => {
        if (a.rating && b.rating) {
          return b.rating - a.rating
        }
        return 0
      },
      [BOOK_SORT.TRENDING]: () => 0,
    }

    return sorted.sort(strategies[strategy])
  }

  const filteredBooks = computed(() => {
    let result = [...books.value]

    result = filterByGenre(result, selectedGenres.value)
    result = filterByPrice(result, priceRange.value)
    result = sortBooks(result, sortBy.value)
    return result
  })

  const hasActiveFilters = computed(
    () =>
      selectedGenres.value.length > 0 ||
      priceRange.value[0] !== absoluteMinPrice.value ||
      priceRange.value[1] !== absoluteMaxPrice.value,
  )

  const clearAllFilters = () => {
    selectedGenres.value = []
    sortBy.value = DEFAULT_FILTERS.SORT
    priceRange.value = [absoluteMinPrice.value, absoluteMaxPrice.value]
  }

  watch(books, (newBooks) => {
    if (newBooks.length > 0) {
      priceRange.value = [absoluteMinPrice.value, absoluteMaxPrice.value]
    }
  })

  return {
    selectedGenres,
    priceRange,
    sortBy,

    filteredBooks,

    hasActiveFilters,
    clearAllFilters,
  }
}
