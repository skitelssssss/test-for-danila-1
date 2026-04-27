"use client"

import { useState } from "react"
import { Link } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { Helmet } from "react-helmet-async"
import { Box, Typography, Button, IconButton, TextField, Divider } from "@mui/material"
import RemoveIcon from "@mui/icons-material/Remove"
import AddIcon from "@mui/icons-material/Add"
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline"
import { Section, EmptyState } from "../../shared/ui"
import {
  removeItem,
  incrementItem,
  decrementItem,
  applyPromo,
  clearCart,
} from "../../features/cart/model/cartSlice"
import {
  selectCartItems,
  selectCartSubtotal,
  selectCartTotals,
} from "../../features/cart/model/selectors"
import { pushToast } from "../../features/ui/model/uiSlice"
import type { AppDispatch } from "../../app/store"
import { formatPrice } from "../../shared/lib/format"
import styles from "./CartPage.module.scss"

const VALID_PROMO_CODES: Record<string, number> = {
  LUXE10: 10,
  MAISON15: 15,
  NOIRE20: 20,
}

export const CartPage = () => {
  const dispatch = useDispatch<AppDispatch>()
  const items = useSelector(selectCartItems)
  const totals = useSelector(selectCartTotals)
  const promoCode = useSelector((s: { cart: { promo: { code: string } | null } }) => s.cart.promo?.code)
  const [promoInput, setPromoInput] = useState("")

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase()
    if (code) {
      dispatch(applyPromo(code))
      dispatch(pushToast({ message: `Promo code applied`, variant: "success" }))
      setPromoInput("")
    } else {
      dispatch(pushToast({ message: "Invalid promo code", variant: "error" }))
    }
  }

  if (items.length === 0) {
    return (
      <Section spacing="lg">
        <Helmet>
          <title>Cart · MAISON NOIRE</title>
        </Helmet>
        <Typography variant="h2" align="center" className={styles.pageTitle}>
          Your bag
        </Typography>
        <EmptyState
          title="Your bag is empty"
          description="Discover our curated collection and find your next signature piece."
          action={
            <Button component={Link} to="/catalog" variant="contained" color="primary">
              Browse collection
            </Button>
          }
        />
      </Section>
    )
  }

  return (
    <>
      <Helmet>
        <title>Cart · MAISON NOIRE</title>
        <meta name="description" content="Review your selected items and proceed to checkout." />
      </Helmet>

      <Section spacing="md">
        <Typography variant="h2" align="center" className={styles.pageTitle}>
          Your bag
        </Typography>
        <Typography variant="body1" align="center" className={styles.subtitle}>
          {items.length} {items.length === 1 ? "item" : "items"} reserved for you
        </Typography>

        <div className={styles.layout}>
          <div className={styles.items}>
            {items.map((item) => (
              <article key={item.id} className={styles.item}>
                <Link to={`/product/${item.productId}`} className={styles.itemImage}>
                  <img src={item.productImage || "/placeholder.svg"} alt={item.productName} loading="lazy" />
                </Link>
                <div className={styles.itemInfo}>
                  <div>
                    <Typography variant="overline" className={styles.itemBrand}>
                      {item.brand}
                    </Typography>
                    <Typography
                      variant="h6"
                      component={Link}
                      to={`/product/${item.productId}`}
                      className={styles.itemTitle}
                    >
                      {item.productName}
                    </Typography>
                    {item.volumeMl && (
                      <Typography variant="body2" color="text.secondary">
                        {item.volumeMl} ml
                      </Typography>
                    )}
                  </div>
                  <Typography variant="h6" className={styles.itemPrice}>
                    {formatPrice(item.price * item.quantity)}
                  </Typography>
                </div>
                <div className={styles.itemControls}>
                  <div className={styles.qty} role="group" aria-label="Quantity">
                    <IconButton
                      size="small"
                      aria-label="Decrease quantity"
                      onClick={() =>
                        dispatch(decrementItem(item.id))
                      }
                    >
                      <RemoveIcon fontSize="small" />
                    </IconButton>
                    <span aria-live="polite">{item.quantity}</span>
                    <IconButton
                      size="small"
                      aria-label="Increase quantity"
                      onClick={() =>
                        dispatch(incrementItem(item.id))
                      }
                    >
                      <AddIcon fontSize="small" />
                    </IconButton>
                  </div>
                  <IconButton
                    aria-label={`Remove ${item.productName}`}
                    onClick={() => dispatch(removeItem(item.id))}
                    className={styles.removeBtn}
                  >
                    <DeleteOutlineIcon />
                  </IconButton>
                </div>
              </article>
            ))}

            <Box className={styles.actionsRow}>
              <Button component={Link} to="/catalog" variant="text">
                Continue shopping
              </Button>
              <Button
                onClick={() => dispatch(clearCart())}
                variant="text"
                color="inherit"
                className={styles.clearBtn}
              >
                Clear bag
              </Button>
            </Box>
          </div>

          <aside className={styles.summary}>
            <Typography variant="h6" className={styles.summaryTitle}>
              Order summary
            </Typography>

            <Box className={styles.summaryRow}>
              <span>Subtotal</span>
              <span>{formatPrice(totals.subtotal)}</span>
            </Box>

            {totals.discount > 0 && (
              <Box className={styles.summaryRow}>
                <span>Discount {promoCode && `(${promoCode})`}</span>
                <span className={styles.discount}>-{formatPrice(totals.discount)}</span>
              </Box>
            )}

            <Box className={styles.summaryRow}>
              <span>Delivery</span>
              <span>Complimentary</span>
            </Box>

            <Divider className={styles.summaryDivider} />

            <Box className={styles.summaryTotal}>
              <span>Total</span>
              <span>{formatPrice(totals.total)}</span>
            </Box>

            <Box className={styles.promo}>
              <Typography variant="overline" className={styles.promoLabel}>
                Promo code
              </Typography>
              <Box className={styles.promoRow}>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="Enter code"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  inputProps={{ "aria-label": "Promo code" }}
                />
                <Button variant="outlined" onClick={handleApplyPromo} disabled={!promoInput.trim()}>
                  Apply
                </Button>
              </Box>
              <Typography variant="caption" color="text.secondary">
                Try LUXE10, MAISON15, or NOIRE20
              </Typography>
            </Box>

            <Button variant="contained" color="primary" size="large" fullWidth className={styles.checkoutBtn}>
              Proceed to checkout
            </Button>

            <Typography variant="caption" align="center" className={styles.secureNote}>
              Secure checkout · Discreet packaging
            </Typography>
          </aside>
        </div>
      </Section>
    </>
  )
}

export default CartPage
