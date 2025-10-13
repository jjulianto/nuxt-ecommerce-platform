<template>
  <div class="space-y-12">
    <section
      class="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20 rounded-lg"
    >
      <div class="max-w-4xl mx-auto text-center px-4">
        <h1 class="text-4xl md:text-5xl font-bold mb-4">
          {{ $t('landing.welcome') }}
        </h1>
        <p class="text-xl md:text-2xl mb-8 text-primary-100">
          {{ $t('landing.subtitle') }}
        </p>
        <div class="flex flex-col sm:flex-row justify-center gap-4">
          <NuxtLink to="/products">
            <BaseButton variant="secondary" size="lg" class="w-full sm:w-auto">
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
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
              {{ $t('landing.browseProducts') }}
            </BaseButton>
          </NuxtLink>

          <NuxtLink v-if="!authStore.isAuthenticated" to="/login">
            <BaseButton
              variant="outline"
              size="lg"
              class="w-full sm:w-auto border-white text-white hover:bg-white hover:text-primary-600"
            >
              {{ $t('auth.signIn') }}
            </BaseButton>
          </NuxtLink>
        </div>
      </div>
    </section>

    <section>
      <div
        class="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-6"
      >
        <h2 class="text-2xl sm:text-3xl font-bold text-gray-900">
          {{ $t('landing.featuredProducts') }}
        </h2>
        <NuxtLink
          to="/products"
          class="text-primary-600 hover:text-primary-700 font-medium flex items-center text-sm sm:text-base"
        >
          {{ $t('landing.viewAllProducts') }}
          <svg
            class="h-4 w-4 sm:h-5 sm:w-5 ml-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </NuxtLink>
      </div>

      <CommonLoadingSpinner
        v-if="loading"
        :text="$t('common.loadingProducts')"
      />

      <div
        v-else-if="featuredProducts.length > 0"
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <BaseCard v-for="product in featuredProducts" :key="product.id" hover>
          <NuxtLink :to="`/products/${product.id}`" class="block">
            <div class="aspect-square overflow-hidden rounded-t-lg bg-gray-100">
              <img
                :src="product.image"
                :alt="product.title"
                class="w-full h-full object-contain p-4 hover:scale-105 transition-transform duration-200"
              />
            </div>
            <div class="p-4">
              <h3 class="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                {{ product.title }}
              </h3>
              <div class="flex items-center justify-between">
                <span class="text-2xl font-bold text-primary-600">
                  ${{ product.price.toFixed(2) }}
                </span>
                <span v-if="product.rating" class="text-sm text-gray-500">
                  ⭐ {{ product.rating.rate }}
                </span>
              </div>
            </div>
          </NuxtLink>
        </BaseCard>
      </div>

      <div v-else class="text-center py-12">
        <p class="text-gray-500">No products available</p>
      </div>
    </section>

    <section class="grid grid-cols-1 md:grid-cols-3 gap-6 py-8">
      <div class="text-center p-6 bg-white rounded-lg shadow-sm">
        <div
          class="inline-flex items-center justify-center w-12 h-12 bg-primary-100 text-primary-600 rounded-full mb-4"
        >
          <svg
            class="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h3 class="text-lg font-semibold text-gray-900 mb-2">
          Quality Products
        </h3>
        <p class="text-gray-600">
          Carefully curated selection of premium items
        </p>
      </div>

      <div class="text-center p-6 bg-white rounded-lg shadow-sm">
        <div
          class="inline-flex items-center justify-center w-12 h-12 bg-primary-100 text-primary-600 rounded-full mb-4"
        >
          <svg
            class="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M13 10V3L4 14h7v7l9-11h-7z"
            />
          </svg>
        </div>
        <h3 class="text-lg font-semibold text-gray-900 mb-2">Fast Delivery</h3>
        <p class="text-gray-600">Quick and reliable shipping to your door</p>
      </div>

      <div class="text-center p-6 bg-white rounded-lg shadow-sm">
        <div
          class="inline-flex items-center justify-center w-12 h-12 bg-primary-100 text-primary-600 rounded-full mb-4"
        >
          <svg
            class="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <h3 class="text-lg font-semibold text-gray-900 mb-2">Best Prices</h3>
        <p class="text-gray-600">Competitive pricing and great deals</p>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '~/types'

const authStore = useAuthStore()
const api = useApi()

const loading = ref(true)
const featuredProducts = ref<Product[]>([])

onMounted(async () => {
  try {
    const products = await api.getProducts()
    featuredProducts.value = products.slice(0, 8)
  } catch (error) {
    console.error('Failed to load featured products:', error)
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
