import { useEffect, useState, useCallback } from "react"
import { useSearchParams } from "react-router-dom"
import { Helmet } from "react-helmet-async"
import {
  Box,
  Typography,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Button,
} from "@mui/material"
import { TuneOutlined } from "@mui/icons-material"
import { Section, Loader, EmptyState, ErrorState, Reveal } from "@shared/ui"
import {
  ProductCard,
  productApi,
  type Product,
  type ProductCategory,
  type SortKey,
} from "@entities/product"
import { CatalogFilters } from "@widgets/CatalogFilters/CatalogFilters"
import { addItem } from "@features/cart/model/cartSlice"
import { pushToast, openCartDrawer } from "@features/ui/model/uiSlice"
import { setSort, setCategory, resetFilters } from "@features/filters/model/filtersSlice"
import { useAppDispatch, useAppSelector } from "@app/store"
import styles from "./CatalogPage.module.scss"

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "popular", label: "По популярности" },
  { value: "newest", label: "Сначала новые" },
  { value: "price-asc", label: "Цена: по возрастанию" },
  { value: "price-desc", label: "Цена: по убыванию" },
  { value: "name", label: "По названию" },
]

const CATEGORY_TITLE: Record<ProductCategory, string> = {
  perfume: "Парфюмерия",
  skincare: "Уход",
  makeup: "Макияж",
  body: "Тело",
}

export const CatalogPage = () => {
  const [searchParams] = useSearchParams()
  const dispatch = useAppDispatch()
  const filters = useAppSelector((s) => s.filters)
  const [products, setProducts] = useState<Product[]>([])
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [mobileOpen, setMobileOpen] = useState(false)

  // Sync URL ?category= → filters.category
  useEffect(() => {
    const urlCategory = searchParams.get("category") as ProductCategory | null
    if (urlCategory && urlCategory !== filters.category) {
      dispatch(setCategory(urlCategory))
    } else if (!urlCategory && filters.category) {
      dispatch(setCategory(undefined))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams])

  const fetchData = useCallback(async () => {
    setStatus("loading")
    try {
      const data = await productApi.getList(filters, filters.sort)
      setProducts(data)
      setStatus("success")
    } catch {
      setStatus("error")
    }
  }, [filters])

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
      dispatch(
        pushToast({
          message: `${product.name} добавлен в корзину`,
          variant: "success",
        }),
      )
      dispatch(openCartDrawer())
    },
    [dispatch],
  )

  const activeFilterCount =
    (filters.category ? 1 : 0) +
    filters.brands.length +
    (filters.gender ? 1 : 0) +
    (filters.onlyNew ? 1 : 0) +
    (filters.onlyBestseller ? 1 : 0) +
    (filters.priceMin > 0 || filters.priceMax < 50000 ? 1 : 0)

  const pageTitle = filters.category
    ? CATEGORY_TITLE[filters.category]
    : "Вся коллекция"

  return (
    <>
      <Helmet>
        <title>{pageTitle} — MAISON NOIR</title>
        <meta
          name="description"
          content="Авторские ароматы, средства по уходу и макияж от парфюмерного дома MAISON NOIR."
        />
      </Helmet>

      <Section spacing="md">
        <Box className={styles.heading}>
          <Typography variant="overline" className={styles.eyebrow}>
            Коллекция
          </Typography>
          <Typography variant="h1" className={styles.title}>
            {pageTitle}
          </Typography>
          <Typography variant="body1" className={styles.subtitle}>
            Каждая композиция отбирается с особым вниманием к ремеслу,
            характеру и тихой утончённости.
          </Typography>
        </Box>

        <Box className={styles.toolbar}>
          <Box className={styles.toolbarLeft}>
            <Button
              variant="outlined"
              startIcon={<TuneOutlined />}
              onClick={() => setMobileOpen(true)}
              className={styles.mobileFilterBtn}
            >
              Фильтры {activeFilterCount > 0 && `(${activeFilterCount})`}
            </Button>
            <Typography variant="body2" className={styles.count}>
              {status === "success" ? `Найдено: ${products.length}` : "\u00A0"}
            </Typography>
          </Box>

          <FormControl size="small" className={styles.sortControl}>
            <InputLabel id="sort-label">Сортировка</InputLabel>
            <Select
              labelId="sort-label"
              label="Сортировка"
              value={filters.sort}
              onChange={(e) => dispatch(setSort(e.target.value as SortKey))}
            >
              {SORT_OPTIONS.map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>
                  {opt.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        <Box className={styles.layout}>
          <CatalogFilters variant="desktop" />
          <CatalogFilters
            variant="mobile"
            open={mobileOpen}
            onClose={() => setMobileOpen(false)}
          />

          <Box className={styles.main}>
            {status === "loading" && <Loader label="Загружаем коллекцию" />}

            {status === "error" && <ErrorState onRetry={fetchData} />}

            {status === "success" && products.length === 0 && (
              <EmptyState
                title="Под ваши фильтры ничего не найдено"
                description="Попробуйте изменить или сбросить фильтры, чтобы увидеть больше товаров."
                action={
                  <Button variant="outlined" onClick={() => dispatch(resetFilters())}>
                    Сбросить фильтры
                  </Button>
                }
              />
            )}

            {status === "success" && products.length > 0 && (
              <div className={styles.grid}>
                {products.map((p, i) => (
                  <Reveal key={p.id} delay={(i % 6) * 80}>
                    <ProductCard product={p} onQuickAdd={handleQuickAdd} />
                  </Reveal>
                ))}
              </div>
            )}
          </Box>
        </Box>
      </Section>
    </>
  )
}

export default CatalogPage
