export interface ICartItem {
  id: number
  bookId: number
  quantity: number

  title: string
  price: number
  cover: string
  author: string
}

export type CreateCartItemDto = Omit<ICartItem, 'id'>

export interface CartState {
  items: ICartItem[]
  isLoading: boolean
  error: string | null
}
