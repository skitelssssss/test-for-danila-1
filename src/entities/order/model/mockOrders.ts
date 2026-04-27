import type { Order } from "./types"

export const mockOrders: Order[] = [
  {
    id: "o-001",
    number: "MN-2025-0142",
    date: "2025-12-18T14:32:00Z",
    status: "delivered",
    items: [
      {
        productId: "p-001",
        productName: "Noir Absolu",
        productImage: "/images/product-1.jpg",
        volumeMl: 50,
        quantity: 1,
        price: 26900,
      },
      {
        productId: "p-006",
        productName: "Obsidian",
        productImage: "/images/product-6.jpg",
        volumeMl: 50,
        quantity: 1,
        price: 27900,
      },
    ],
    total: 54800,
    shippingAddress: "Москва, ул. Тверская, 12, кв. 45",
  },
  {
    id: "o-002",
    number: "MN-2026-0087",
    date: "2026-02-04T11:18:00Z",
    status: "shipped",
    items: [
      {
        productId: "p-003",
        productName: "Rose Impériale",
        productImage: "/images/product-3.jpg",
        volumeMl: 75,
        quantity: 1,
        price: 42900,
      },
    ],
    total: 42900,
    shippingAddress: "Санкт-Петербург, Невский пр., 28",
  },
  {
    id: "o-003",
    number: "MN-2026-0231",
    date: "2026-04-12T09:45:00Z",
    status: "processing",
    items: [
      {
        productId: "p-002",
        productName: "Ambre Dorée",
        productImage: "/images/product-2.jpg",
        volumeMl: 50,
        quantity: 2,
        price: 24900,
      },
    ],
    total: 49800,
    shippingAddress: "Москва, ул. Тверская, 12, кв. 45",
  },
]
