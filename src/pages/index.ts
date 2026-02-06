import type { RouteRecordRaw } from 'vue-router'

export const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    component: () => import('./main/ui/MainPage.vue'),
  },
  {
    path: '/category',
    component: () => import('./catalog/ui/CatalogPage.vue'),
  },
  {
    path: '/catalog/:genre/:slug',
    name: 'book-details',
    component: () => import('./book-details/ui/BookDetailsPage.vue')
  },
  {
    path: '/cart',
    name: 'cart',
    component: () => import('./book-cart/ui/BookCartPage.vue')
  }
]
