<template>
  <div v-if="loading" class="py-12">
    <CommonLoadingSpinner text="Loading product details..." full-screen />
  </div>

  <div
    v-else-if="error"
    class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded"
  >
    {{ error }}
  </div>

  <div v-else-if="product" class="space-y-6">
    <div class="flex items-center space-x-2 text-sm text-gray-500">
      <NuxtLink to="/products" class="hover:text-primary-600">{{
        $t('nav.products')
      }}</NuxtLink>
      <span>/</span>
      <span class="text-gray-900">{{ product.title }}</span>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div class="bg-white rounded-lg shadow-md p-4 sm:p-8">
        <img
          :src="product.image"
          :alt="product.title"
          class="w-full h-64 sm:h-96 object-contain"
        />
      </div>

      <div class="space-y-6">
        <div>
          <h1 class="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            {{ product.title }}
          </h1>
          <p class="text-sm text-gray-500 capitalize">
            {{ product.category }}
          </p>
        </div>

        <div v-if="product.rating" class="flex items-center space-x-2">
          <div class="flex items-center">
            <svg
              v-for="i in 5"
              :key="i"
              class="h-4 w-4 sm:h-5 sm:w-5"
              :class="
                i <= Math.round(product.rating.rate)
                  ? 'text-yellow-400'
                  : 'text-gray-300'
              "
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
              />
            </svg>
          </div>
          <span class="text-xs sm:text-sm text-gray-600">
            {{ product.rating.rate }} ({{ product.rating.count }} reviews)
          </span>
        </div>

        <div class="border-t border-b border-gray-200 py-4">
          <p class="text-3xl sm:text-4xl font-bold text-primary-600">
            ${{ product.price.toFixed(2) }}
          </p>
        </div>

        <div>
          <h2 class="text-base sm:text-lg font-semibold text-gray-900 mb-2">
            {{ $t('products.description') }}
          </h2>
          <p class="text-sm sm:text-base text-gray-700 leading-relaxed">
            {{ product.description }}
          </p>
        </div>

        <div class="space-y-4">
          <div
            class="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4"
          >
            <label class="text-sm font-medium text-gray-700"
              >{{ $t('products.quantity') }}:</label
            >
            <div class="flex items-center space-x-2">
              <BaseButton
                variant="outline"
                size="sm"
                :disabled="quantity <= 1"
                @click="quantity--"
              >
                -
              </BaseButton>
              <span class="w-10 sm:w-12 text-center">{{ quantity }}</span>
              <BaseButton variant="outline" size="sm" @click="quantity++">
                +
              </BaseButton>
            </div>
          </div>

          <BaseButton
            variant="primary"
            size="lg"
            full-width
            :loading="addingToCart"
            @click="addToCart"
          >
            <svg
              class="h-5 w-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            {{ $t('products.addToCart') }}
          </BaseButton>

          <NuxtLink to="/products">
            <BaseButton variant="outline" full-width>
              {{ $t('products.backToProducts') }}
            </BaseButton>
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '~/types'

definePageMeta({
  middleware: 'auth'
})

const route = useRoute()
const api = useApi()
const cartStore = useCartStore()
const productsStore = useProductsStore()
const toastStore = useToastStore()
const { t } = useI18n()

const product = ref<Product | null>(null)
const loading = ref(true)
const error = ref('')
const quantity = ref(1)
const addingToCart = ref(false)

const productId = computed(() => Number(route.params.id))

const fetchProduct = async () => {
  try {
    loading.value = true
    error.value = ''

    const apiProducts = await api.getProducts()

    const allProducts = productsStore.getAllProducts(apiProducts)

    const foundProduct = allProducts.find((p) => p.id === productId.value)

    if (!foundProduct) {
      throw new Error('Product not found')
    }

    product.value = foundProduct
  } catch (err: any) {
    error.value = err.message || 'Failed to load product'
  } finally {
    loading.value = false
  }
}

const addToCart = async () => {
  try {
    addingToCart.value = true
    await cartStore.addToCart(productId.value, quantity.value)

    toastStore.success(t('toast.addedToCart'))
    quantity.value = 1
  } catch (err: any) {
    toastStore.error(err.message || t('toast.error'))
  } finally {
    addingToCart.value = false
  }
}

onMounted(() => {
  fetchProduct()
})
</script>
