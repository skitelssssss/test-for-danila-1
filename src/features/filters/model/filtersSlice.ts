import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { ProductCategory, ProductFilters, SortKey } from "@entities/product"

export interface FiltersState extends ProductFilters {
  sort: SortKey
}

const initialState: FiltersState = {
  category: undefined,
  brands: [],
  priceMin: 0,
  priceMax: 50000,
  gender: undefined,
  onlyNew: false,
  onlyBestseller: false,
  sort: "popular",
}

const filtersSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setCategory(state, action: PayloadAction<ProductCategory | undefined>) {
      state.category = action.payload
    },
    toggleBrand(state, action: PayloadAction<string>) {
      if (state.brands.includes(action.payload)) {
        state.brands = state.brands.filter((b) => b !== action.payload)
      } else {
        state.brands.push(action.payload)
      }
    },
    setPriceRange(state, action: PayloadAction<[number, number]>) {
      state.priceMin = action.payload[0]
      state.priceMax = action.payload[1]
    },
    setGender(
      state,
      action: PayloadAction<"feminine" | "masculine" | "unisex" | undefined>,
    ) {
      state.gender = action.payload
    },
    toggleOnlyNew(state) {
      state.onlyNew = !state.onlyNew
    },
    toggleOnlyBestseller(state) {
      state.onlyBestseller = !state.onlyBestseller
    },
    setSort(state, action: PayloadAction<SortKey>) {
      state.sort = action.payload
    },
    resetFilters() {
      return initialState
    },
  },
})

export const {
  setCategory,
  toggleBrand,
  setPriceRange,
  setGender,
  toggleOnlyNew,
  toggleOnlyBestseller,
  setSort,
  resetFilters,
} = filtersSlice.actions

export default filtersSlice.reducer
