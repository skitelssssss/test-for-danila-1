import { memo } from "react"
import { Link } from "react-router-dom"
import { IconButton } from "@mui/material"
import { ShoppingBagOutlined, FavoriteBorderOutlined } from "@mui/icons-material"
import type { Product } from "../model/types"
import { formatPrice } from "@shared/lib/format"
import styles from "./ProductCard.module.scss"

interface Props {
  product: Product
  onQuickAdd?: (product: Product) => void
}

const ProductCardImpl = ({ product, onQuickAdd }: Props) => {
  const minPrice = Math.min(...product.volumes.map((v) => v.price))
  const hasDiscount = product.volumes.some((v) => v.oldPrice)
  const oldPrice = product.volumes.find((v) => v.oldPrice)?.oldPrice

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    onQuickAdd?.(product)
  }

  return (
    <Link
      to={`/product/${product.slug}`}
      className={styles.card}
      aria-label={`${product.brand} ${product.name}, от ${formatPrice(minPrice)}`}
    >
      <div className={styles.imageWrapper}>
        <img
          src={product.images[0]}
          alt={`${product.name} — ${product.shortDescription}`}
          className={styles.image}
          loading="lazy"
        />

        <div className={styles.badges}>
          {product.isNew && <span className={`${styles.badge} ${styles.new}`}>New</span>}
          {product.isLimited && <span className={`${styles.badge} ${styles.limited}`}>Limited</span>}
          {hasDiscount && <span className={`${styles.badge} ${styles.sale}`}>Sale</span>}
        </div>

        <div className={styles.actions}>
          <IconButton
            size="small"
            className={styles.iconBtn}
            aria-label="В избранное"
            onClick={(e) => e.preventDefault()}
          >
            <FavoriteBorderOutlined fontSize="small" />
          </IconButton>
          <IconButton
            size="small"
            className={styles.iconBtn}
            aria-label="Быстрое добавление в корзину"
            onClick={handleAdd}
          >
            <ShoppingBagOutlined fontSize="small" />
          </IconButton>
        </div>
      </div>

      <div className={styles.body}>
        <p className={styles.brand}>{product.brand}</p>
        <h3 className={styles.name}>{product.name}</h3>
        <p className={styles.notes}>{product.shortDescription}</p>
        <div className={styles.priceRow}>
          <span className={styles.price}>от {formatPrice(minPrice)}</span>
          {oldPrice && <span className={styles.oldPrice}>{formatPrice(oldPrice)}</span>}
        </div>
      </div>
    </Link>
  )
}

export const ProductCard = memo(ProductCardImpl)
