import type { IBook } from '@/entities/book/model/types'
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { ICartItem } from './types'
import { cartApi } from '../api'

export const useCartStore = defineStore('use-cart.store', () => {
  const cartItems = ref<ICartItem[]>([])

  const booksCounter = computed(() =>
    cartItems.value.length !== 0 ? cartItems.value.length : null,
  )

  const fetchCartItems = () => {
    cartApi.getCart().then((res) => {
      cartItems.value = res
    })
  }

  const findBookInCart = (bookId: number) => {
    return cartItems.value.find((book) => book.bookId === bookId)
  }

  const addBookToCart = async ({ book, count }: { book: IBook; count: number }) => {
    const itemInCart = findBookInCart(book.id)

    // 1️⃣ Уже есть → PATCH
    if (itemInCart) {
      const updated = await cartApi.updateQuantity(itemInCart.id, itemInCart.quantity + count)

      const index = cartItems.value.findIndex((i) => i.id === itemInCart.id)
      if (index !== -1) {
        cartItems.value[index] = updated
      }

      return
    }

    // 2️⃣ Нет → POST
    const serverItem = await cartApi.addToCart({
      bookId: book.id,
      title: book.title,
      price: book.price,
      cover: book.cover,
      author: book.author,
      quantity: count,
    })

    cartItems.value.push(serverItem)
  }

  const deleteBookFromCart = (id: number) => {
    if (!id) return
    cartItems.value = cartItems.value.filter((b) => b.id !== id)

    cartApi.deleteCartItem(id).catch(() => {
      cartItems.value = cartItems.value.filter((c) => c.id !== id)
    })
  }

  const updateBookQuntity = (cartItemId: number, quantity: number) => {
    const item = cartItems.value.find((c) => c.id === cartItemId)
    if (!item) return
    item.quantity = quantity
    cartApi.updateQuantity(cartItemId, quantity)
  }

  return {
    cartItems,
    fetchCartItems,
    booksCounter,
    addBookToCart,
    updateBookQuntity,
    deleteBookFromCart,
  }
})
