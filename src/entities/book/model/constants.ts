import { BOOK_SORT, type BookGenreSlug, type BookSortSlug } from './types'

//  BOOK

export const GENRE_MAP: Record<BookGenreSlug, string> = {
  classics: 'Классика',
  poetry: 'Поэзия',
  modern: 'Современная литература',
  drama: 'Драма',
  adventure: 'Приключения',
  philosophy: 'Философия',
  history: 'История',
}

export const getGenreTitle = (genre: BookGenreSlug) => {
  if (genre) {
    return GENRE_MAP[genre]
  }
}

export const GENRE_OPTIONS = Object.entries(GENRE_MAP).map(([slug, title]) => ({
  title,
  value: slug as BookGenreSlug,
}))

// SORT

export const BOOK_SORT_MAP: Record<BookSortSlug, string> = {
  trending: 'В тренде',
  rating: 'Лучше оцененные',
  'price-low': 'Цена: от низкой к высокой',
  'price-high': 'Цена: от высокой к низкой',
}

export const BOOK_SORT_OPTIONS = Object.entries(BOOK_SORT_MAP).map(([value, title]) => ({
  value,
  title,
}))
