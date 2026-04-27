export type OrderStatus = "pending" | "processing" | "shipped" | "delivered" | "cancelled"

export interface OrderItem {
  productId: string
  productName: string
  productImage: string
  volumeMl: number
  quantity: number
  price: number
}

export interface Order {
  id: string
  number: string
  date: string
  status: OrderStatus
  items: OrderItem[]
  total: number
  shippingAddress: string
}

export const orderStatusLabel: Record<OrderStatus, string> = {
  pending: "Ожидает оплаты",
  processing: "В обработке",
  shipped: "Отправлен",
  delivered: "Доставлен",
  cancelled: "Отменён",
}
