import { defineStore } from 'pinia'
import type { Product } from '~/types'

const LOCAL_PRODUCTS_KEY = 'local_products'
const DELETED_PRODUCTS_KEY = 'deleted_products'

export const useProductsStore = defineStore('products', {
  state: () => ({
    localProducts: [] as Product[],
    modifiedProducts: {} as Record<number, Partial<Product>>,
    deletedProductIds: [] as number[]
  }),

  getters: {
    getAllProducts:
      (state) =>
      (apiProducts: Product[]): Product[] => {
        let products = apiProducts.filter(
          (product) => !state.deletedProductIds.includes(product.id)
        )

        products = products.map((product) => {
          if (state.modifiedProducts[product.id]) {
            return { ...product, ...state.modifiedProducts[product.id] }
          }
          return product
        })

        const localProductsFiltered = state.localProducts.filter(
          (localProduct) => !products.some((p) => p.id === localProduct.id)
        )

        return [...localProductsFiltered, ...products]
      }
  },

  actions: {
    addLocalProduct(product: Product) {
      this.localProducts.push(product)
      this.saveToLocalStorage()
    },

    updateProduct(productId: number, updates: Partial<Product>) {
      const localProductIndex = this.localProducts.findIndex(
        (p) => p.id === productId
      )
      if (localProductIndex !== -1) {
        this.localProducts[localProductIndex] = {
          ...this.localProducts[localProductIndex],
          ...updates
        } as Product
      } else {
        this.modifiedProducts[productId] = {
          ...this.modifiedProducts[productId],
          ...updates
        }
      }
      this.saveToLocalStorage()
    },

    deleteProduct(productId: number) {
      const localProductIndex = this.localProducts.findIndex(
        (p) => p.id === productId
      )
      if (localProductIndex !== -1) {
        this.localProducts.splice(localProductIndex, 1)
      } else {
        if (!this.deletedProductIds.includes(productId)) {
          this.deletedProductIds.push(productId)
        }
      }
      this.saveToLocalStorage()
    },

    saveToLocalStorage() {
      if (typeof window !== 'undefined') {
        localStorage.setItem(
          LOCAL_PRODUCTS_KEY,
          JSON.stringify(this.localProducts)
        )
        localStorage.setItem(
          'modified_products',
          JSON.stringify(this.modifiedProducts)
        )
        localStorage.setItem(
          DELETED_PRODUCTS_KEY,
          JSON.stringify(this.deletedProductIds)
        )
      }
    },

    loadFromLocalStorage() {
      if (typeof window !== 'undefined') {
        try {
          const localProductsStr = localStorage.getItem(LOCAL_PRODUCTS_KEY)
          const modifiedProductsStr = localStorage.getItem('modified_products')
          const deletedIdsStr = localStorage.getItem(DELETED_PRODUCTS_KEY)

          if (localProductsStr) {
            this.localProducts = JSON.parse(localProductsStr)
          }
          if (modifiedProductsStr) {
            this.modifiedProducts = JSON.parse(modifiedProductsStr)
          }
          if (deletedIdsStr) {
            this.deletedProductIds = JSON.parse(deletedIdsStr)
          }
        } catch (error) {
          console.error('Failed to load local products:', error)
        }
      }
    },

    clearLocalData() {
      this.localProducts = []
      this.modifiedProducts = {}
      this.deletedProductIds = []
      if (typeof window !== 'undefined') {
        localStorage.removeItem(LOCAL_PRODUCTS_KEY)
        localStorage.removeItem('modified_products')
        localStorage.removeItem(DELETED_PRODUCTS_KEY)
      }
    }
  }
})
