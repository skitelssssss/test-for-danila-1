import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

export interface CartItem {
  id: string // composite: productId + volumeId
  productId: string
  productSlug: string
  productName: string
  productImage: string
  brand: string
  volumeMl: number
  volumeId: string
  price: number
  oldPrice?: number
  quantity: number
}

export interface PromoCode {
  code: string
  discountPercent: number
}

const VALID_PROMOS: Record<string, number> = {
  WELCOME10: 10,
  NOIR15: 15,
  LUXE20: 20,
}

export interface CartState {
  items: CartItem[]
  promo: PromoCode | null
  promoError: string | null
}

const initialState: CartState = {
  items: [],
  promo: null,
  promoError: null,
}

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<Omit<CartItem, "id" | "quantity"> & { quantity?: number }>) {
      const id = `${action.payload.productId}_${action.payload.volumeId}`
      const existing = state.items.find((i) => i.id === id)
      const qty = action.payload.quantity ?? 1
      if (existing) {
        existing.quantity += qty
      } else {
        state.items.push({ ...action.payload, id, quantity: qty })
      }
    },
    removeItem(state, action: PayloadAction<string>) {
      state.items = state.items.filter((i) => i.id !== action.payload)
    },
    incrementItem(state, action: PayloadAction<string>) {
      const item = state.items.find((i) => i.id === action.payload)
      if (item) item.quantity += 1
    },
    decrementItem(state, action: PayloadAction<string>) {
      const item = state.items.find((i) => i.id === action.payload)
      if (item && item.quantity > 1) item.quantity -= 1
    },
    clearCart(state) {
      state.items = []
      state.promo = null
      state.promoError = null
    },
    applyPromo(state, action: PayloadAction<string>) {
      const code = action.payload.trim().toUpperCase()
      const discount = VALID_PROMOS[code]
      if (discount) {
        state.promo = { code, discountPercent: discount }
        state.promoError = null
      } else {
        state.promo = null
        state.promoError = "Промокод недействителен"
      }
    },
    removePromo(state) {
      state.promo = null
      state.promoError = null
    },
  },
})

export const {
  addItem,
  removeItem,
  incrementItem,
  decrementItem,
  clearCart,
  applyPromo,
  removePromo,
} = cartSlice.actions

export default cartSlice.reducer
