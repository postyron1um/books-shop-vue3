import type { ICartItem } from '../model/types'

export const cartApi = {
  async getCart(): Promise<ICartItem[]> {
    return fetch(`${__BASE_URL__}/cart`).then((res) => {
      if (!res.ok) throw new Error('Ошибка запроса корзины')
      return res.json()
    })
  },

  async addToCart(item: ICartItem) {
    return fetch(`${__BASE_URL__}/cart`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item),
    }).then((res) => {
      if (!res.ok) throw new Error('Ошибка при добавление в корзину')
      return res.json()
    })
  },

  async updateQuantity(id: number, quantity: number) {
    return fetch(`${__BASE_URL__}/cart/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ quantity }),
    }).then((res) => {
      if (!res.ok) throw new Error('Ошибка при обновление')
      return res.json()
    })
  },

  async deleteCartItem(id: number) {
    return fetch(`${__BASE_URL__}/cart/${id}`, {
      method: 'DELETE',
    }).then((res) => {
      if (!res.ok) throw new Error('Ошибка при обновление')
      return res.json()
    })
  },
}
