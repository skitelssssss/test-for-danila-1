import { useEffect, useState, useMemo } from "react"
import { useParams, useNavigate, Link } from "react-router-dom"
import { Helmet } from "react-helmet-async"
import {
  Box,
  Typography,
  Button,
  Rating,
  Breadcrumbs,
  IconButton,
  Tabs,
  Tab,
} from "@mui/material"
import {
  FavoriteBorderOutlined,
  ShoppingBagOutlined,
  RemoveOutlined,
  AddOutlined,
} from "@mui/icons-material"
import { Section, Loader, ErrorState } from "@shared/ui"
import { productApi, type Product, type ProductVolume } from "@entities/product"
import { addItem } from "@features/cart/model/cartSlice"
import { pushToast, openCartDrawer } from "@features/ui/model/uiSlice"
import { useAppDispatch } from "@app/store"
import { formatPrice } from "@shared/lib/format"
import styles from "./ProductPage.module.scss"

export const ProductPage = () => {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const [product, setProduct] = useState<Product | null>(null)
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [activeImage, setActiveImage] = useState(0)
  const [selectedVolume, setSelectedVolume] = useState<ProductVolume | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [tab, setTab] = useState(0)

  useEffect(() => {
    if (!slug) return
    let cancelled = false
    setStatus("loading")
    productApi
      .getBySlug(slug)
      .then((data) => {
        if (cancelled) return
        setProduct(data)
        setActiveImage(0)
        setSelectedVolume(data.volumes.find((v) => v.inStock) || data.volumes[0] || null)
        setQuantity(1)
        setStatus("success")
      })
      .catch(() => {
        if (cancelled) return
        setStatus("error")
      })
    window.scrollTo({ top: 0, behavior: "auto" })
    return () => {
      cancelled = true
    }
  }, [slug])

  const handleAddToCart = () => {
    if (!product || !selectedVolume) return
    dispatch(
      addItem({
        productId: product.id,
        productSlug: product.slug,
        productName: product.name,
        productImage: product.images[0],
        brand: product.brand,
        volumeMl: selectedVolume.ml,
        volumeId: selectedVolume.id,
        price: selectedVolume.price,
        oldPrice: selectedVolume.oldPrice,
        quantity,
      }),
    )
    dispatch(
      pushToast({
        message: `${product.name} (${selectedVolume.ml} мл) добавлен в корзину`,
        variant: "success",
      }),
    )
    dispatch(openCartDrawer())
  }

  const groupedNotes = useMemo(() => {
    if (!product?.notes) return null
    return {
      top: product.notes.filter((n) => n.type === "top"),
      heart: product.notes.filter((n) => n.type === "heart"),
      base: product.notes.filter((n) => n.type === "base"),
    }
  }, [product])

  if (status === "loading" || status === "idle") {
    return (
      <Section spacing="lg">
        <Loader label="Загружаем товар" />
      </Section>
    )
  }

  if (status === "error" || !product) {
    return (
      <Section spacing="lg">
        <ErrorState
          message="Товар не найден или временно недоступен."
          onRetry={() => navigate("/catalog")}
        />
      </Section>
    )
  }

  return (
    <>
      <Helmet>
        <title>{`${product.name} — ${product.brand} — MAISON NOIR`}</title>
        <meta name="description" content={product.description} />
        <meta property="og:title" content={`${product.name} — ${product.brand}`} />
        <meta property="og:image" content={product.images[0]} />
      </Helmet>

      <Section spacing="md">
        <Breadcrumbs className={styles.breadcrumbs} aria-label="Хлебные крошки">
          <Link to="/" className={styles.crumb}>
            Главная
          </Link>
          <Link to="/catalog" className={styles.crumb}>
            Каталог
          </Link>
          <span className={styles.crumbActive}>{product.name}</span>
        </Breadcrumbs>

        <div className={styles.layout}>
          <div className={styles.gallery}>
            <div className={styles.mainImage}>
              <img
                src={product.images[activeImage]}
                alt={`${product.name} — ${product.shortDescription}`}
                loading="eager"
              />
              {product.isNew && <span className={styles.badge}>Новинка</span>}
              {product.isLimited && (
                <span className={`${styles.badge} ${styles.badgeLimited}`}>Limited</span>
              )}
            </div>
            {product.images.length > 1 && (
              <div className={styles.thumbs} role="tablist" aria-label="Изображения товара">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeImage}
                    aria-label={`Изображение ${idx + 1}`}
                    className={`${styles.thumb} ${idx === activeImage ? styles.thumbActive : ""}`}
                    onClick={() => setActiveImage(idx)}
                  >
                    <img src={img} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className={styles.details}>
            <Typography variant="overline" className={styles.brand}>
              {product.brand}
            </Typography>
            <Typography variant="h2" component="h1" className={styles.title}>
              {product.name}
            </Typography>
            <Typography variant="body2" className={styles.shortDesc}>
              {product.shortDescription}
            </Typography>

            <Box className={styles.ratingRow}>
              <Rating value={product.rating} precision={0.1} readOnly size="small" />
              <Typography variant="body2" color="text.secondary">
                {product.rating.toFixed(1)} ({product.reviewsCount} отзывов)
              </Typography>
            </Box>

            <Box className={styles.priceRow}>
              {selectedVolume && (
                <>
                  <Typography variant="h4" className={styles.price}>
                    {formatPrice(selectedVolume.price)}
                  </Typography>
                  {selectedVolume.oldPrice && (
                    <Typography variant="h6" className={styles.oldPrice}>
                      {formatPrice(selectedVolume.oldPrice)}
                    </Typography>
                  )}
                </>
              )}
            </Box>

            <Typography variant="body1" className={styles.description}>
              {product.description}
            </Typography>

            {product.volumes.length > 0 && (
              <Box className={styles.volumes}>
                <Typography variant="overline" className={styles.volumesTitle}>
                  Объём
                </Typography>
                <div className={styles.volumesGrid}>
                  {product.volumes.map((vol) => (
                    <button
                      key={vol.id}
                      type="button"
                      onClick={() => setSelectedVolume(vol)}
                      disabled={!vol.inStock}
                      className={`${styles.volume} ${selectedVolume?.id === vol.id ? styles.volumeActive : ""} ${!vol.inStock ? styles.volumeDisabled : ""}`}
                      aria-pressed={selectedVolume?.id === vol.id}
                    >
                      <span>{vol.ml} мл</span>
                      <span className={styles.volumePrice}>{formatPrice(vol.price)}</span>
                      {!vol.inStock && (
                        <span className={styles.volumeOut}>Нет в наличии</span>
                      )}
                    </button>
                  ))}
                </div>
              </Box>
            )}

            <Box className={styles.qtyRow}>
              <Typography variant="overline" className={styles.qtyLabel}>
                Количество
              </Typography>
              <div className={styles.qty}>
                <IconButton
                  size="small"
                  aria-label="Уменьшить"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                >
                  <RemoveOutlined fontSize="small" />
                </IconButton>
                <span aria-live="polite">{quantity}</span>
                <IconButton
                  size="small"
                  aria-label="Увеличить"
                  onClick={() => setQuantity((q) => q + 1)}
                >
                  <AddOutlined fontSize="small" />
                </IconButton>
              </div>
            </Box>

            <Box className={styles.actions}>
              <Button
                variant="contained"
                size="large"
                fullWidth
                startIcon={<ShoppingBagOutlined />}
                onClick={handleAddToCart}
                disabled={!selectedVolume?.inStock}
              >
                {selectedVolume?.inStock ? "Добавить в корзину" : "Нет в наличии"}
              </Button>
              <IconButton
                aria-label="В избранное"
                className={styles.favoriteBtn}
                size="large"
              >
                <FavoriteBorderOutlined />
              </IconButton>
            </Box>

            <Tabs
              value={tab}
              onChange={(_, v) => setTab(v)}
              className={styles.tabs}
              aria-label="Информация о товаре"
            >
              <Tab label="Композиция" />
              <Tab label="Применение" />
              <Tab label="Доставка" />
            </Tabs>

            <Box className={styles.tabPanel} role="tabpanel">
              {tab === 0 && groupedNotes && (
                <div className={styles.notesGrid}>
                  {groupedNotes.top.length > 0 && (
                    <div>
                      <Typography
                        variant="overline"
                        className={styles.noteHeading}
                      >
                        Верхние ноты
                      </Typography>
                      <ul className={styles.noteList}>
                        {groupedNotes.top.map((n) => (
                          <li key={n.name}>{n.name}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {groupedNotes.heart.length > 0 && (
                    <div>
                      <Typography
                        variant="overline"
                        className={styles.noteHeading}
                      >
                        Сердце
                      </Typography>
                      <ul className={styles.noteList}>
                        {groupedNotes.heart.map((n) => (
                          <li key={n.name}>{n.name}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {groupedNotes.base.length > 0 && (
                    <div>
                      <Typography
                        variant="overline"
                        className={styles.noteHeading}
                      >
                        База
                      </Typography>
                      <ul className={styles.noteList}>
                        {groupedNotes.base.map((n) => (
                          <li key={n.name}>{n.name}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
              {tab === 1 && (
                <Typography variant="body2">
                  Нанесите на пульсовые точки — запястья, шею, за уши — для
                  максимально продолжительного звучания. Аромат раскрывается на коже
                  в течение 15–30 минут.
                </Typography>
              )}
              {tab === 2 && (
                <Typography variant="body2">
                  Бесплатная экспресс-доставка от 15 000 ₽. Премиальная упаковка
                  и пробники в подарок к каждому заказу.
                </Typography>
              )}
            </Box>
          </div>
        </div>
      </Section>
    </>
  )
}

export default ProductPage
