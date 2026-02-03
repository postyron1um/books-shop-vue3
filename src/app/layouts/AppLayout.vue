<template>
  <div class="layout">
    <header class="header">
      <div class="header__logo">
        <RouterLink to="/" class="header__logo-link">
          <svg class="header__logo-icon" fill="currentColor" viewBox="0 0 24 24">
            <path
              d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm2 2v14h12V5H6z"
            />
          </svg>
          <span class="header__logo-text">Библиотека</span>
        </RouterLink>
      </div>

      <nav class="header__nav">
        <ul class="header__nav-list">
          <li class="header__nav-item" v-for="item in navList" :key="item.path">
            <RouterLink :to="item.path" class="header__logo-link">
              {{ item.label }}
            </RouterLink>
          </li>
        </ul>
      </nav>

      <div class="header__actions">
        <button class="search-button">
          <Search />
        </button>
        <RouterLink to="/cart">
          <div class="cart-icon-wrapper">
            <ShoppingCart class="cart-icon" />
            <span v-if="cartStore.booksCounter" class="books-counter">{{
              cartStore.booksCounter
            }}</span>
          </div>
        </RouterLink>
        <RouterLink to="/favorite">
          <Heart />
        </RouterLink>
        <RouterLink to="/profile">
          <User />
        </RouterLink>
      </div>
    </header>

    <main class="layout__main" id="main">
      <slot></slot>
    </main>
  </div>
</template>

<script setup lang="ts">
import { useCartStore } from '@/entities/cart/model/use-cart.store'
import { Heart, Search, ShoppingCart, User } from 'lucide-vue-next'
import { computed } from 'vue'

const cartStore = useCartStore()
const counter = computed(() => cartStore.booksCounter)
const navList = [
  {
    label: 'Главная',
    path: '/',
  },
  {
    label: 'Каталог',
    path: '/category',
  },
]
</script>
<style scoped>
.layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.layout__main {
  flex: 1;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  background-color: #ffffff;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 1000;
}

.header__logo {
  display: flex;
  align-items: center;
  height: 80px;
}

.header__logo-link {
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  font-size: 15px;
  font-weight: 500;
  color: rgb(26, 35, 50);
}

.header__logo-icon {
  width: 32px;
  height: 32px;
  color: #228b22;
}

.header__nav-list {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 16px;
}

.header__actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.search-button {
  cursor: pointer;
}

.cart-icon-wrapper {
  position: relative;
}

.books-counter {
  position: absolute;
  top: 0;
  right: 5px;
  background-color: var(--color-forest);
  color: #fff;
  padding: 0.2rem 0.6rem;
  border-radius: 50%;
}
</style>
