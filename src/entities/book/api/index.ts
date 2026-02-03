import type { IBook, IBookDetails } from '../model/types'

export const fetchBooks = async (): Promise<IBook[]> => {
  const response = await fetch('http://localhost:3001/books')
  if (!response.ok) throw new Error('Ошибка при загрузке книг')
  return await response.json()
}

export const fetchBookBySlug = async (slug: string): Promise<IBookDetails | null> => {
  const response = await fetch(`http://localhost:3001/books?slug=${slug}`)
  const data = await response.json()
  return data.length > 0 ? data[0] : null
}
