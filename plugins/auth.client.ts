export default defineNuxtPlugin(async () => {
  const authStore = useAuthStore()
  const productsStore = useProductsStore()
  const usersStore = useUsersStore()
  const cartStore = useCartStore()

  await authStore.checkAuth()

  productsStore.loadFromLocalStorage()
  usersStore.loadFromLocalStorage()

  if (authStore.isAuthenticated) {
    await cartStore.loadCart()
  }
})
