import type { IBook } from '@/entities/book/model/types'
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

type BookCart = IBook & { count: number }

export const useCartStore = defineStore('use-cart.store', () => {
  const books = ref<BookCart[]>([])

  const booksCounter = computed(() => (books.value.length !== 0 ? books.value.length : null))

  const findBookInCart = (bookId: number) => {
    return books.value.find((book) => book.id === bookId)
  }

  const addBookToCart = ({ book, count }: { book: IBook; count: number }) => {
    if (findBookInCart(book.id)) return
    books.value.push({ ...book, count })
  }

  const deleteBookFromCart = (bookId: number) => {
    if (!bookId) return
    books.value = books.value.filter((b) => b.id !== bookId)
  }

  return {
    books,
    booksCounter,
    addBookToCart,
    deleteBookFromCart,
  }
})
