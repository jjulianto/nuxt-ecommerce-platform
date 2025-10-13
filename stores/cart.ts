import { defineStore } from 'pinia'
import type { Product, CartItem } from '~/types'

interface CartItemWithProduct extends CartItem {
  product?: Product
}

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [] as CartItemWithProduct[],
    apiCartId: null as number | null
  }),

  getters: {
    totalItems: (state) =>
      state.items.reduce((total, item) => total + item.quantity, 0),
    totalPrice: (state) =>
      state.items.reduce((total, item) => {
        return total + (item.product?.price || 0) * item.quantity
      }, 0),
    cartItems: (state) => state.items,

    getCartKey(): string {
      const authStore = useAuthStore()
      const userId = authStore.currentUser?.id || 'guest'
      return `cart_user_${userId}`
    },

    getCartApiIdKey(): string {
      const authStore = useAuthStore()
      const userId = authStore.currentUser?.id || 'guest'
      return `cart_api_id_user_${userId}`
    }
  },

  actions: {
    async addToCart(productId: number, quantity: number = 1) {
      const api = useApi()
      const authStore = useAuthStore()
      const userId = authStore.currentUser?.id || 1

      const existingItem = this.items.find(
        (item) => item.productId === productId
      )

      if (existingItem) {
        existingItem.quantity += quantity

        if (this.apiCartId) {
          try {
            await api.updateCart(this.apiCartId, {
              userId: userId,
              products: this.items
                .map((item) => item.product)
                .filter((p) => p !== undefined) as Product[]
            })
          } catch (error) {
            console.error('Failed to update cart via API:', error)
          }
        }
      } else {
        try {
          const productsStore = useProductsStore()

          const apiProducts = await api.getProducts()

          const allProducts = productsStore.getAllProducts(apiProducts)

          const product = allProducts.find((p) => p.id === productId)

          if (!product) {
            throw new Error('Product not found')
          }

          this.items.push({
            productId,
            quantity,
            product
          })

          try {
            if (!this.apiCartId) {
              const cart = await api.createCart({
                userId: userId,
                products: this.items
                  .map((item) => item.product)
                  .filter((p) => p !== undefined) as Product[]
              })
              this.apiCartId = cart.id
            } else {
              await api.updateCart(this.apiCartId, {
                userId: userId,
                products: this.items
                  .map((item) => item.product)
                  .filter((p) => p !== undefined) as Product[]
              })
            }
          } catch (error) {
            console.error('Failed to sync cart with API:', error)
          }
        } catch (error) {
          console.error('Failed to fetch product:', error)
          this.items.push({
            productId,
            quantity
          })
        }
      }

      this.saveCart()
    },

    async removeFromCart(productId: number) {
      const api = useApi()
      const authStore = useAuthStore()
      const userId = authStore.currentUser?.id || 1

      const index = this.items.findIndex((item) => item.productId === productId)

      if (index > -1) {
        this.items.splice(index, 1)

        if (this.apiCartId && this.items.length > 0) {
          try {
            await api.updateCart(this.apiCartId, {
              userId: userId,
              products: this.items
                .map((item) => item.product)
                .filter((p) => p !== undefined) as Product[]
            })
          } catch (error) {
            console.error('Failed to update cart via API:', error)
          }
        } else if (this.apiCartId && this.items.length === 0) {
          try {
            await api.deleteCart(this.apiCartId)
            this.apiCartId = null
          } catch (error) {
            console.error('Failed to delete cart via API:', error)
          }
        }

        this.saveCart()
      }
    },

    async updateQuantity(productId: number, quantity: number) {
      const api = useApi()
      const authStore = useAuthStore()
      const userId = authStore.currentUser?.id || 1

      const item = this.items.find((item) => item.productId === productId)

      if (item) {
        if (quantity <= 0) {
          await this.removeFromCart(productId)
        } else {
          item.quantity = quantity

          if (this.apiCartId) {
            try {
              await api.updateCart(this.apiCartId, {
                userId: userId,
                products: this.items
                  .map((item) => item.product)
                  .filter((p) => p !== undefined) as Product[]
              })
            } catch (error) {
              console.error('Failed to update cart via API:', error)
            }
          }

          this.saveCart()
        }
      }
    },

    async clearCart() {
      const api = useApi()

      if (this.apiCartId) {
        try {
          await api.deleteCart(this.apiCartId)
        } catch (error) {
          console.error('Failed to delete cart via API:', error)
        }
      }

      this.items = []
      this.apiCartId = null
      this.saveCart()
    },

    async loadCart() {
      if (typeof window !== 'undefined') {
        const cartStr = localStorage.getItem(this.getCartKey)
        const cartIdStr = localStorage.getItem(this.getCartApiIdKey)

        if (cartIdStr) {
          this.apiCartId = parseInt(cartIdStr)
        }

        if (cartStr) {
          try {
            const items = JSON.parse(cartStr)
            const api = useApi()
            const productsStore = useProductsStore()

            const apiProducts = await api.getProducts()
            const allProducts = productsStore.getAllProducts(apiProducts)

            for (const item of items) {
              try {
                const product = allProducts.find((p) => p.id === item.productId)
                if (product) {
                  item.product = product
                } else {
                  console.warn('Product not found:', item.productId)
                }
              } catch (error) {
                console.error('Failed to load product:', item.productId, error)
              }
            }
            this.items = items
          } catch (error) {
            console.error('Failed to load cart:', error)
          }
        }
      }
    },

    saveCart() {
      if (typeof window !== 'undefined') {
        localStorage.setItem(this.getCartKey, JSON.stringify(this.items))
        if (this.apiCartId) {
          localStorage.setItem(this.getCartApiIdKey, String(this.apiCartId))
        } else {
          localStorage.removeItem(this.getCartApiIdKey)
        }
      }
    }
  }
})
