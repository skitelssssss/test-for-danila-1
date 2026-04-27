import { createSelector } from "@reduxjs/toolkit"
import type { RootState } from "@app/store"

export const selectCartItems = (s: RootState) => s.cart.items
export const selectPromo = (s: RootState) => s.cart.promo
export const selectPromoError = (s: RootState) => s.cart.promoError

export const selectCartCount = createSelector([selectCartItems], (items) =>
  items.reduce((sum, i) => sum + i.quantity, 0),
)

export const selectCartSubtotal = createSelector([selectCartItems], (items) =>
  items.reduce((sum, i) => sum + i.price * i.quantity, 0),
)

export const selectCartTotals = createSelector(
  [selectCartSubtotal, selectPromo],
  (subtotal, promo) => {
    const discount = promo ? Math.round((subtotal * promo.discountPercent) / 100) : 0
    const shipping = subtotal >= 15000 || subtotal === 0 ? 0 : 590
    const total = subtotal - discount + shipping
    return { subtotal, discount, shipping, total }
  },
)
