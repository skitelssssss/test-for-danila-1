import type { Product, ProductFilters, SortKey } from "../model/types"
import { mockProducts } from "../model/mockData"

// Simulated network latency
const delay = (ms: number) => new Promise((r) => setTimeout(r, ms))

const sortProducts = (products: Product[], sort: SortKey): Product[] => {
  const arr = [...products]
  switch (sort) {
    case "price-asc":
      return arr.sort((a, b) => (a.volumes[0]?.price || 0) - (b.volumes[0]?.price || 0))
    case "price-desc":
      return arr.sort((a, b) => (b.volumes[0]?.price || 0) - (a.volumes[0]?.price || 0))
    case "newest":
      return arr.sort((a, b) => Number(b.isNew) - Number(a.isNew))
    case "name":
      return arr.sort((a, b) => a.name.localeCompare(b.name))
    case "popular":
    default:
      return arr.sort((a, b) => b.rating * b.reviewsCount - a.rating * a.reviewsCount)
  }
}

const filterProducts = (products: Product[], filters: ProductFilters): Product[] => {
  return products.filter((p) => {
    if (filters.category && p.category !== filters.category) return false
    if (filters.brands.length > 0 && !filters.brands.includes(p.brand)) return false
    if (filters.gender && p.gender !== filters.gender) return false
    if (filters.onlyNew && !p.isNew) return false
    if (filters.onlyBestseller && !p.isBestseller) return false
    const minPrice = Math.min(...p.volumes.map((v) => v.price))
    if (minPrice < filters.priceMin || minPrice > filters.priceMax) return false
    return true
  })
}

export const productApi = {
  async getList(filters: ProductFilters, sort: SortKey): Promise<Product[]> {
    await delay(400)
    return sortProducts(filterProducts(mockProducts, filters), sort)
  },

  async getBySlug(slug: string): Promise<Product> {
    await delay(300)
    const product = mockProducts.find((p) => p.slug === slug)
    if (!product) throw new Error("Товар не найден")
    return product
  },

  async getFeatured(): Promise<Product[]> {
    await delay(300)
    return mockProducts.filter((p) => p.isBestseller).slice(0, 4)
  },

  async getNewArrivals(): Promise<Product[]> {
    await delay(300)
    return mockProducts.filter((p) => p.isNew).slice(0, 4)
  },
}
