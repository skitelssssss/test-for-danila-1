import { useEffect, useState, useCallback } from "react"
import { Link } from "react-router-dom"
import { Button } from "@mui/material"
import { ArrowForwardOutlined } from "@mui/icons-material"
import { ProductCard, productApi, type Product } from "@entities/product"
import { Section, Loader, ErrorState, Reveal } from "@shared/ui"
import { addItem } from "@features/cart/model/cartSlice"
import { pushToast, openCartDrawer } from "@features/ui/model/uiSlice"
import { useAppDispatch } from "@app/store"
import styles from "./FeaturedProducts.module.scss"

export const FeaturedProducts = () => {
  const [products, setProducts] = useState<Product[]>([])
  const [status, setStatus] = useState<"idle" | "loading" | "error" | "success">(
    "idle",
  )
  const dispatch = useAppDispatch()

  const fetchData = useCallback(async () => {
    setStatus("loading")
    try {
      const data = await productApi.getFeatured()
      setProducts(data)
      setStatus("success")
    } catch {
      setStatus("error")
    }
  }, [])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  const handleQuickAdd = useCallback(
    (product: Product) => {
      const volume = product.volumes.find((v) => v.inStock) || product.volumes[0]
      if (!volume) return
      dispatch(
        addItem({
          productId: product.id,
          productSlug: product.slug,
          productName: product.name,
          productImage: product.images[0],
          brand: product.brand,
          volumeMl: volume.ml,
          volumeId: volume.id,
          price: volume.price,
          oldPrice: volume.oldPrice,
        }),
      )
      dispatch(pushToast({ message: `${product.name} добавлен в корзину`, variant: "success" }))
      dispatch(openCartDrawer())
    },
    [dispatch],
  )

  return (
    <Section
      eyebrow="Бестселлеры"
      title={
        <>
          Любимые ароматы<br />
          <em style={{ fontStyle: "italic", color: "#c9a96e" }}>наших клиентов</em>
        </>
      }
      subtitle="Композиции, которые завоевали сердца ценителей по всему миру."
      background="surface"
    >
      {status === "loading" && <Loader />}
      {status === "error" && <ErrorState onRetry={fetchData} />}
      {status === "success" && (
        <>
          <div className={styles.grid}>
            {products.map((p, i) => (
              <Reveal key={p.id} delay={i * 100}>
                <ProductCard product={p} onQuickAdd={handleQuickAdd} />
              </Reveal>
            ))}
          </div>
          <div className={styles.cta}>
            <Button
              component={Link}
              to="/catalog"
              variant="outlined"
              size="large"
              endIcon={<ArrowForwardOutlined />}
            >
              Смотреть всю коллекцию
            </Button>
          </div>
        </>
      )}
    </Section>
  )
}
