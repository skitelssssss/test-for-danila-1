export type ProductCategory = "perfume" | "skincare" | "makeup" | "body"

export interface ProductVolume {
  id: string
  ml: number
  price: number
  oldPrice?: number
  inStock: boolean
}

export interface ProductNote {
  type: "top" | "heart" | "base"
  name: string
}

export interface Product {
  id: string
  slug: string
  name: string
  brand: string
  category: ProductCategory
  description: string
  shortDescription: string
  images: string[]
  volumes: ProductVolume[]
  notes?: ProductNote[]
  rating: number
  reviewsCount: number
  isNew: boolean
  isBestseller: boolean
  isLimited: boolean
  tags: string[]
  gender?: "feminine" | "masculine" | "unisex"
}

export interface ProductFilters {
  category?: ProductCategory
  brands: string[]
  priceMin: number
  priceMax: number
  gender?: "feminine" | "masculine" | "unisex"
  onlyNew?: boolean
  onlyBestseller?: boolean
}

export type SortKey = "popular" | "price-asc" | "price-desc" | "newest" | "name"
