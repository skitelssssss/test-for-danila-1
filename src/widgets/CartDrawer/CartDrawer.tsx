import { useNavigate } from "react-router-dom"
import { Drawer, IconButton, Button } from "@mui/material"
import {
  CloseOutlined,
  AddOutlined,
  RemoveOutlined,
  DeleteOutlineOutlined,
  ShoppingBagOutlined,
} from "@mui/icons-material"
import { useAppDispatch, useAppSelector } from "@app/store"
import { closeCartDrawer } from "@features/ui/model/uiSlice"
import {
  decrementItem,
  incrementItem,
  removeItem,
} from "@features/cart/model/cartSlice"
import {
  selectCartItems,
  selectCartTotals,
} from "@features/cart/model/selectors"
import { formatPrice, pluralize } from "@shared/lib/format"
import { EmptyState } from "@shared/ui"
import styles from "./CartDrawer.module.scss"

export const CartDrawer = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const open = useAppSelector((s) => s.ui.isCartDrawerOpen)
  const items = useAppSelector(selectCartItems)
  const { subtotal, shipping, total } = useAppSelector(selectCartTotals)

  const close = () => dispatch(closeCartDrawer())

  const handleCheckout = () => {
    close()
    navigate("/cart")
  }

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={close}
      PaperProps={{
        sx: {
          width: { xs: "100vw", sm: 460 },
          backgroundColor: "#0d0d0d",
          backgroundImage: "none",
        },
        role: "dialog",
        "aria-label": "Корзина",
      }}
    >
      <div className={styles.root}>
        <header className={styles.header}>
          <h2 className={styles.title}>
            Корзина
            {items.length > 0 && (
              <span className={styles.count}>
                {items.reduce((s, i) => s + i.quantity, 0)}{" "}
                {pluralize(
                  items.reduce((s, i) => s + i.quantity, 0),
                  ["позиция", "позиции", "позиций"],
                )}
              </span>
            )}
          </h2>
          <IconButton onClick={close} aria-label="Закрыть корзину">
            <CloseOutlined />
          </IconButton>
        </header>

        <div className={styles.body}>
          {items.length === 0 ? (
            <EmptyState
              icon={<ShoppingBagOutlined sx={{ fontSize: 28 }} />}
              title="Корзина пуста"
              description="Добавьте первые композиции — мы пришлём пробники к вашему заказу."
              action={
                <Button
                  variant="contained"
                  onClick={() => {
                    close()
                    navigate("/catalog")
                  }}
                >
                  Открыть каталог
                </Button>
              }
            />
          ) : (
            <ul className={styles.list}>
              {items.map((item) => (
                <li key={item.id} className={styles.item}>
                  <img
                    src={item.productImage}
                    alt={item.productName}
                    className={styles.image}
                    loading="lazy"
                  />
                  <div className={styles.info}>
                    <p className={styles.brand}>{item.brand}</p>
                    <p className={styles.name}>{item.productName}</p>
                    <p className={styles.volume}>{item.volumeMl} мл</p>
                    <div className={styles.row}>
                      <div className={styles.qty}>
                        <IconButton
                          size="small"
                          onClick={() => dispatch(decrementItem(item.id))}
                          aria-label="Уменьшить количество"
                          disabled={item.quantity <= 1}
                        >
                          <RemoveOutlined fontSize="small" />
                        </IconButton>
                        <span aria-live="polite">{item.quantity}</span>
                        <IconButton
                          size="small"
                          onClick={() => dispatch(incrementItem(item.id))}
                          aria-label="Увеличить количество"
                        >
                          <AddOutlined fontSize="small" />
                        </IconButton>
                      </div>
                      <p className={styles.price}>
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                  <IconButton
                    onClick={() => dispatch(removeItem(item.id))}
                    aria-label="Удалить товар"
                    className={styles.removeBtn}
                    size="small"
                  >
                    <DeleteOutlineOutlined fontSize="small" />
                  </IconButton>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <footer className={styles.footer}>
            <div className={styles.summary}>
              <div className={styles.summaryRow}>
                <span>Подытог</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className={styles.summaryRow}>
                <span>Доставка</span>
                <span>{shipping === 0 ? "Бесплатно" : formatPrice(shipping)}</span>
              </div>
              <div className={`${styles.summaryRow} ${styles.summaryTotal}`}>
                <span>Итого</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
            <Button variant="contained" fullWidth size="large" onClick={handleCheckout}>
              Оформить заказ
            </Button>
          </footer>
        )}
      </div>
    </Drawer>
  )
}
