export const GENRES = {
  CLASSICS: 'classics',
  POETRY: 'poetry',
  MODERN: 'modern',
  DRAMA: 'drama',
  ADVENTURE: 'adventure',
  PHILOSOPHY: 'philosophy',
  HISTORY: 'history',
} as const

export type BookGenreSlug = (typeof GENRES)[keyof typeof GENRES]

export interface IBook {
  id: number
  title: string
  author: string
  price: number
  rating: number | null
  cover: string
  genre: BookGenreSlug
  badge: string | null
  slug: string
}

export interface IBookDetails extends IBook {
  pages: number
  published: string
  isbn: string
  language: string
  format: string
  publisher: string
  description: string
  ageLimit?: string
  weight?: string
  synopsis?: string | null
}

export const BOOK_SORT = {
  TRENDING: 'trending',
  RATING: 'rating',
  PRICE_LOW: 'price-low',
  PRICE_HIGH: 'price-high',
} as const

export type BookSortSlug = (typeof BOOK_SORT)[keyof typeof BOOK_SORT]
