<template>
  <div class="home-page">
    <section class="hero">
      <div class="hero__container container">
        <div class="hero__layout">
          <div class="hero__content">
            <h1 class="hero__title">
              Добро пожаловать в вашу <span class="hero__title--accent">Библиотеку</span>
            </h1>
            <p class="hero__description">
              Откройте для себя избранные коллекции книг — от бестселлеров до редких жемчужин.
              Найдите свою следующую любимую книгу с помощью наших рекомендаций.
            </p>
            <RouterLink to="/catalog" class="btn btn--primary"> Смотреть каталог → </RouterLink>
          </div>

          <div class="hero__visual">
            <div class="book-mockup">
              <div class="book-mockup__info">
                <div class="book-mockup__title">Война<br />и<br />Мир</div>
                <div class="book-mockup__author">Лев Толстой</div>
                <div class="book-mockup__description">Эпический роман судеб</div>

                <div class="book-mockup__spine"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="search-section container">
      <h2 class="search-section__title">Найдите вашу следующую книгу</h2>
      <!-- <form @submit.prevent="handleSearch" class="search-section__form">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Поиск по названию..."
          class="search-section__input"
        />
        <button type="submit" class="btn btn--primary btn--icon">
          <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </button>
      </form> -->
    </section>

    <section class="trending">
      <div class="trending__container container">
        <header class="trending__header">
          <div class="trending__caption">
            <h2 class="trending__title">Сейчас в моде</h2>
            <p>Избранные бестселлеры и любимые книги читателей</p>
          </div>
          <RouterLink to="/category" class="btn btn--secondary">Смотреть все →</RouterLink>
        </header>
        <div class="trending__grid" v-if="books.length > 0">
          <BookCard v-for="book in books" :key="book.id" :book />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import BookCard from '@/entities/book/ui/BookCard.vue'
import { onMounted, ref } from 'vue'

import { type IBook } from '@/entities/book/model/types'
import { fetchBooks } from '@/entities/book/api'

const books = ref<IBook[]>([])

onMounted(async () => {
  books.value = await fetchBooks()
})
</script>

<style lang="scss" scoped>
.container {
  max-width: 120rem;
  margin: 0 auto;
  padding: 0 1.5rem;
}

.btn {
  display: inline-flex;
  padding: 1.2rem 2.4rem;
  border-radius: 0.8rem;
  font-weight: 600;
  font-size: 1.6rem;
  transition: 0.3s;
  cursor: pointer;
  text-decoration: none;

  &--primary {
    background-color: var(--color-forest);
    color: white;
    &:hover {
      background-color: #1a6b1a;
    }
  }

  &--secondary {
    border: 0.2rem solid var(--color-navy);
    color: var(--color-navy);
  }
}

.hero {
  padding: 8rem 0;

  &__layout {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 3rem;
  }

  &__content {
    flex: 1;
  }

  &__title {
    font-size: 6rem;

    color: var(--color-navy);
    line-height: 1.1;
    margin-bottom: 2.4rem;

    &--accent {
      color: var(--color-forest);
    }
  }

  &__description {
    font-size: 1.8rem;
    line-height: 1.6;
    margin-bottom: 3.2rem;
    color: var(--color-gray);
  }
}

.hero__visual {
  display: flex;
  justify-content: end;
  align-items: center;
  max-width: 30%;
}

.book-mockup {
  width: 30rem;
  height: 42rem;
  padding: 3rem;
  border-radius: 1.5rem;

  background: radial-gradient(circle at 50% 45%, #7a3a16 0%, #3d1a0a 55%, #1f0d05 100%);
  color: #fff;
  box-shadow: 0 2rem 4rem rgba(0, 0, 0, 0.4);

  display: flex;
  flex-direction: column;
  justify-content: center;
  transition: transform 0.5s ease;

  &__info {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    text-align: center;
  }

  &__title {
    font-size: 4.2rem;
    font-family: serif;
    line-height: 1;
  }

  &__author {
    font-size: 1.8rem;
    font-weight: 400;
    opacity: 0.9;
  }

  &__description {
    font-size: 1.3rem;
    font-weight: 300;
    opacity: 0.7;
    text-transform: lowercase;
  }
}

.search-section {
  text-align: center;
  max-width: 80rem;
  margin: 4rem auto;

  &__title {
    font-size: 2.8rem;
    font-family: serif;
    color: var(--color-navy);
    margin-bottom: 2rem;
  }

  &__form {
    display: flex;
    gap: 1rem;
  }

  &__input {
    flex: 1;
    font-size: 1.6rem;
    padding: 1.5rem 2.4rem;
    border: 0.2rem solid #eee;
    border-radius: 1.2rem;
    outline: none;
    transition: border-color 0.3s;

    &:focus {
      border-color: var(--color-forest);
    }
  }
}

.icon {
  width: 2rem;
  height: 2rem;
  display: block;
}

.btn--icon {
  padding: 1.2rem 2.4rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.trending {
  padding: 6rem 0;

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    margin-bottom: 4rem;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(28rem, 1fr));
    gap: 3rem;
  }

  &__title {
    font-size: 3.6rem;
    font-family: serif;
    color: var(--color-navy);
    margin-bottom: 1rem;
  }

  &__caption p {
    font-size: 1.6rem;
    color: var(--color-gray);
  }
}
</style>
