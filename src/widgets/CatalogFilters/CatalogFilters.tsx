import {
  Box,
  Typography,
  Checkbox,
  FormControlLabel,
  FormGroup,
  Slider,
  Button,
  Divider,
  Drawer,
  IconButton,
  RadioGroup,
  Radio,
} from "@mui/material"
import { CloseOutlined } from "@mui/icons-material"
import { useAppDispatch, useAppSelector } from "@app/store"
import {
  toggleBrand,
  setPriceRange,
  toggleOnlyNew,
  toggleOnlyBestseller,
  setGender,
  setCategory,
  resetFilters,
} from "@features/filters/model/filtersSlice"
import { mockBrands, type ProductCategory } from "@entities/product"
import { formatPrice } from "@shared/lib/format"
import styles from "./CatalogFilters.module.scss"

interface CatalogFiltersProps {
  open?: boolean
  onClose?: () => void
  variant?: "desktop" | "mobile"
}

const CATEGORY_OPTIONS: { value: ProductCategory | ""; label: string }[] = [
  { value: "", label: "Все категории" },
  { value: "perfume", label: "Парфюмерия" },
  { value: "skincare", label: "Уход" },
  { value: "makeup", label: "Макияж" },
  { value: "body", label: "Тело" },
]

const GENDER_OPTIONS: { value: "feminine" | "masculine" | "unisex" | ""; label: string }[] = [
  { value: "", label: "Все" },
  { value: "feminine", label: "Женские" },
  { value: "masculine", label: "Мужские" },
  { value: "unisex", label: "Унисекс" },
]

const FilterContent = () => {
  const dispatch = useAppDispatch()
  const filters = useAppSelector((s) => s.filters)

  return (
    <div className={styles.content}>
      <Box className={styles.header}>
        <Typography variant="overline" className={styles.title}>
          Фильтры
        </Typography>
        <Button
          variant="text"
          size="small"
          onClick={() => dispatch(resetFilters())}
          className={styles.reset}
        >
          Сбросить
        </Button>
      </Box>

      <Divider className={styles.divider} />

      <Box className={styles.group}>
        <Typography variant="overline" className={styles.groupTitle}>
          Категория
        </Typography>
        <RadioGroup
          value={filters.category ?? ""}
          onChange={(_, val) =>
            dispatch(setCategory((val || undefined) as ProductCategory | undefined))
          }
        >
          {CATEGORY_OPTIONS.map((opt) => (
            <FormControlLabel
              key={opt.value}
              value={opt.value}
              control={<Radio size="small" />}
              label={opt.label}
            />
          ))}
        </RadioGroup>
      </Box>

      <Divider className={styles.divider} />

      <Box className={styles.group}>
        <Typography variant="overline" className={styles.groupTitle}>
          Бренд
        </Typography>
        <FormGroup>
          {mockBrands.map((brand) => (
            <FormControlLabel
              key={brand}
              control={
                <Checkbox
                  checked={filters.brands.includes(brand)}
                  onChange={() => dispatch(toggleBrand(brand))}
                  size="small"
                />
              }
              label={brand}
            />
          ))}
        </FormGroup>
      </Box>

      <Divider className={styles.divider} />

      <Box className={styles.group}>
        <Typography variant="overline" className={styles.groupTitle}>
          Цена
        </Typography>
        <Box className={styles.priceLabels}>
          <Typography variant="body2">{formatPrice(filters.priceMin)}</Typography>
          <Typography variant="body2">{formatPrice(filters.priceMax)}</Typography>
        </Box>
        <Slider
          value={[filters.priceMin, filters.priceMax]}
          onChange={(_, val) => dispatch(setPriceRange(val as [number, number]))}
          min={0}
          max={50000}
          step={500}
          valueLabelDisplay="off"
          aria-label="Диапазон цены"
        />
      </Box>

      <Divider className={styles.divider} />

      <Box className={styles.group}>
        <Typography variant="overline" className={styles.groupTitle}>
          Аромат для
        </Typography>
        <RadioGroup
          value={filters.gender ?? ""}
          onChange={(_, val) =>
            dispatch(
              setGender(
                (val || undefined) as "feminine" | "masculine" | "unisex" | undefined,
              ),
            )
          }
        >
          {GENDER_OPTIONS.map((opt) => (
            <FormControlLabel
              key={opt.value}
              value={opt.value}
              control={<Radio size="small" />}
              label={opt.label}
            />
          ))}
        </RadioGroup>
      </Box>

      <Divider className={styles.divider} />

      <Box className={styles.group}>
        <FormControlLabel
          control={
            <Checkbox
              checked={Boolean(filters.onlyNew)}
              onChange={() => dispatch(toggleOnlyNew())}
              size="small"
            />
          }
          label="Только новинки"
        />
        <FormControlLabel
          control={
            <Checkbox
              checked={Boolean(filters.onlyBestseller)}
              onChange={() => dispatch(toggleOnlyBestseller())}
              size="small"
            />
          }
          label="Только бестселлеры"
        />
      </Box>
    </div>
  )
}

export const CatalogFilters = ({ open, onClose, variant = "desktop" }: CatalogFiltersProps) => {
  if (variant === "mobile") {
    return (
      <Drawer
        anchor="left"
        open={open}
        onClose={onClose}
        PaperProps={{ className: styles.drawer }}
        ModalProps={{ keepMounted: true }}
      >
        <Box className={styles.drawerHeader}>
          <Typography variant="h6">Фильтры</Typography>
          <IconButton onClick={onClose} aria-label="Закрыть фильтры">
            <CloseOutlined />
          </IconButton>
        </Box>
        <FilterContent />
      </Drawer>
    )
  }

  return (
    <aside className={styles.sidebar} aria-label="Фильтры товаров">
      <FilterContent />
    </aside>
  )
}
