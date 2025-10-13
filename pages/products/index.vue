<template>
  <div class="space-y-6">
    <div class="flex justify-between items-center">
      <h1 class="text-2xl sm:text-3xl font-bold text-gray-900">
        {{ $t('products.title') }}
      </h1>
    </div>

    <div class="bg-white p-4 rounded-lg shadow-sm space-y-4">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <BaseInput
          v-model="searchQuery"
          type="text"
          :placeholder="$t('products.searchPlaceholder')"
          @input="filterProducts"
        />

        <BaseSelect
          v-model="selectedCategory"
          :options="categoryOptions"
          @update:modelValue="filterProducts"
        />

        <BaseSelect
          v-model="sortBy"
          :options="sortOptions"
          @update:modelValue="sortProducts"
        />
      </div>
    </div>

    <CommonLoadingSpinner v-if="loading" :text="$t('common.loadingProducts')" />

    <div
      v-else-if="error"
      class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded"
    >
      {{ error }}
    </div>

    <div v-else-if="filteredProducts.length === 0" class="text-center py-12">
      <svg
        class="mx-auto h-12 w-12 text-gray-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
        />
      </svg>
      <h3 class="mt-2 text-sm font-medium text-gray-900">
        {{ $t('products.noProducts') }}
      </h3>
      <p class="mt-1 text-sm text-gray-500">
        {{ $t('products.tryAdjusting') }}
      </p>
    </div>

    <div
      v-else
      class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
    >
      <BaseCard
        v-for="product in paginatedProducts"
        :key="product.id"
        hover
        class="cursor-pointer"
        @click="goToProduct(product.id)"
      >
        <div
          class="aspect-w-1 aspect-h-1 w-full overflow-hidden bg-gray-200 rounded-t-lg"
        >
          <img
            :src="product.image"
            :alt="product.title"
            class="h-48 w-full object-contain object-center group-hover:opacity-75"
          />
        </div>
        <div class="mt-4 space-y-2">
          <h3 class="text-sm font-medium text-gray-900 line-clamp-2">
            {{ product.title }}
          </h3>
          <p class="text-sm text-gray-500 capitalize">
            {{ product.category }}
          </p>
          <div class="flex items-center justify-between">
            <p class="text-lg font-bold text-primary-600">
              ${{ product.price.toFixed(2) }}
            </p>
            <div v-if="product.rating" class="flex items-center">
              <svg
                class="h-4 w-4 text-yellow-400"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                />
              </svg>
              <span class="ml-1 text-sm text-gray-600">{{
                product.rating.rate
              }}</span>
            </div>
          </div>
        </div>
      </BaseCard>
    </div>

    <BasePagination
      v-if="filteredProducts.length > 0"
      :current-page="currentPage"
      :total-pages="totalPages"
      :total="filteredProducts.length"
      :per-page="itemsPerPage"
      @update:current-page="currentPage = $event"
    />
  </div>
</template>

<script setup lang="ts">
import type { Product } from '~/types'

definePageMeta({
  middleware: 'auth'
})

const api = useApi()
const router = useRouter()
const productsStore = useProductsStore()
const { t } = useI18n()

const products = ref<Product[]>([])
const filteredProducts = ref<Product[]>([])
const loading = ref(true)
const error = ref('')

const searchQuery = ref('')
const selectedCategory = ref('')
const sortBy = ref('default')

const currentPage = ref(1)
const itemsPerPage = 12

const categories = ref<string[]>([])

const categoryOptions = computed(() => {
  return [
    { value: '', label: t('products.allCategories') },
    ...categories.value.map((cat) => ({
      value: cat,
      label: cat.charAt(0).toUpperCase() + cat.slice(1)
    }))
  ]
})

const sortOptions = computed(() => {
  return [
    { value: 'default', label: t('products.default') },
    { value: 'price-asc', label: t('products.priceLowToHigh') },
    { value: 'price-desc', label: t('products.priceHighToLow') },
    { value: 'name-asc', label: t('products.nameAZ') },
    { value: 'name-desc', label: t('products.nameZA') }
  ]
})

const paginatedProducts = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return filteredProducts.value.slice(start, end)
})

const totalPages = computed(() => {
  return Math.ceil(filteredProducts.value.length / itemsPerPage)
})

const fetchProducts = async () => {
  try {
    loading.value = true
    error.value = ''

    productsStore.loadFromLocalStorage()

    const apiProducts = await api.getProducts()

    products.value = productsStore.getAllProducts(apiProducts)
    filteredProducts.value = products.value

    const uniqueCategories = [...new Set(products.value.map((p) => p.category))]
    categories.value = uniqueCategories
  } catch (err: any) {
    error.value = err.message || 'Failed to load products'
  } finally {
    loading.value = false
  }
}

const filterProducts = () => {
  let result = [...products.value]

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(
      (product) =>
        product.title.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query)
    )
  }

  if (selectedCategory.value) {
    result = result.filter(
      (product) => product.category === selectedCategory.value
    )
  }

  filteredProducts.value = result
  currentPage.value = 1
  sortProducts()
}

const sortProducts = () => {
  const sorted = [...filteredProducts.value]

  switch (sortBy.value) {
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price)
      break
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price)
      break
    case 'name-asc':
      sorted.sort((a, b) => a.title.localeCompare(b.title))
      break
    case 'name-desc':
      sorted.sort((a, b) => b.title.localeCompare(a.title))
      break
  }

  filteredProducts.value = sorted
}

const goToProduct = (id: number) => {
  router.push(`/products/${id}`)
}

onMounted(() => {
  fetchProducts()
})
</script>
