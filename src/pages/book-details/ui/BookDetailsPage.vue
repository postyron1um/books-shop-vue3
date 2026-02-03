<template>
  <div class="book-details-page">
    <BaseBreadcrumb :items="menuBreadcrumbs" class="breadcrumb" />
    <BookDetails v-if="book" :book />
  </div>
</template>

<script setup lang="ts">
import { fetchBookBySlug } from '@/entities/book/api'
import type { IBook } from '@/entities/book/model/types'
import BaseBreadcrumb from '@/shared/component/ui/BaseBreadcrumb.vue'
import BookDetails from '@/widgets/book-catalog/book-details/ui/BookDetails.vue'
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const isLoading = ref(false)
const book = ref<IBook | null>(null)
const error = ref('')

const menuBreadcrumbs = [
  {
    title: 'Главная',
    path: '/',
  },
  {
    title: 'Каталог',
    path: '/category',
  },
  {
    title: 'Война и мир',
  },
]

const loadBook = async () => {
  isLoading.value = true
  const slug = route.params.slug as string

  try {
    book.value = await fetchBookBySlug(slug)
  } catch (err) {
    error.value = err
  } finally {
    isLoading.value = false
  }
}

onMounted(loadBook)
</script>

<style scoped lang="scss">
.book-details-page {
  padding: 8rem;
}

.breadcrumb {
  margin-bottom: 32px;
}
</style>
