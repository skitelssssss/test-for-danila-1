import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

interface Toast {
  id: string
  message: string
  variant: "success" | "error" | "info"
}

export interface UiState {
  isCartDrawerOpen: boolean
  isMobileMenuOpen: boolean
  isSearchOpen: boolean
  toasts: Toast[]
}

const initialState: UiState = {
  isCartDrawerOpen: false,
  isMobileMenuOpen: false,
  isSearchOpen: false,
  toasts: [],
}

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    openCartDrawer(state) {
      state.isCartDrawerOpen = true
    },
    closeCartDrawer(state) {
      state.isCartDrawerOpen = false
    },
    openMobileMenu(state) {
      state.isMobileMenuOpen = true
    },
    closeMobileMenu(state) {
      state.isMobileMenuOpen = false
    },
    openSearch(state) {
      state.isSearchOpen = true
    },
    closeSearch(state) {
      state.isSearchOpen = false
    },
    pushToast(state, action: PayloadAction<Omit<Toast, "id">>) {
      state.toasts.push({
        ...action.payload,
        id: Math.random().toString(36).slice(2),
      })
    },
    dismissToast(state, action: PayloadAction<string>) {
      state.toasts = state.toasts.filter((t) => t.id !== action.payload)
    },
  },
})

export const {
  openCartDrawer,
  closeCartDrawer,
  openMobileMenu,
  closeMobileMenu,
  openSearch,
  closeSearch,
  pushToast,
  dismissToast,
} = uiSlice.actions

export default uiSlice.reducer
