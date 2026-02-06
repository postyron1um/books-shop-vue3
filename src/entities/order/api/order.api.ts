// Получить все заказы и оформить заказ

const orderApi = {
  getOrders() {
    const response = fetch(`__BASE__URL/orders`).then((res) => {
      if (!res.ok) throw new Error('Ошибка при получение списка заказов')
      return res.json()
    })
    return response
  },
}
