<template>
  <div class="space-y-6">
    <div
      class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3"
    >
      <h1 class="text-2xl sm:text-3xl font-bold text-gray-900">
        {{ $t('admin.productManagement') }}
      </h1>
      <BaseButton
        variant="primary"
        @click="openCreateModal"
        class="w-full sm:w-auto"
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
            d="M12 4v16m8-8H4"
          />
        </svg>
        {{ $t('admin.createProduct') }}
      </BaseButton>
    </div>

    <div class="bg-white p-4 rounded-lg shadow-sm">
      <BaseInput
        v-model="searchQuery"
        type="text"
        :placeholder="$t('admin.searchProducts')"
        @input="filterProducts"
      />
    </div>

    <CommonLoadingSpinner v-if="loading" text="Loading products..." />

    <div
      v-else-if="error"
      class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded"
    >
      {{ error }}
    </div>

    <div v-else class="bg-white rounded-lg shadow-md overflow-hidden">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Product
              </th>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Category
              </th>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Price
              </th>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Rating
              </th>
              <th
                class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="product in paginatedProducts" :key="product.id">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                  <img
                    :src="product.image"
                    :alt="product.title"
                    class="h-10 w-10 object-contain"
                  />
                  <div class="ml-4">
                    <div
                      class="text-sm font-medium text-gray-900 max-w-xs truncate"
                    >
                      {{ product.title }}
                    </div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="text-sm text-gray-900 capitalize">{{
                  product.category
                }}</span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="text-sm font-semibold text-gray-900"
                  >${{ product.price.toFixed(2) }}</span
                >
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span v-if="product.rating" class="text-sm text-gray-900">
                  ⭐ {{ product.rating.rate }} ({{ product.rating.count }})
                </span>
              </td>
              <td
                class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2"
              >
                <button
                  class="text-primary-600 hover:text-primary-900"
                  @click="openEditModal(product)"
                >
                  Edit
                </button>
                <button
                  class="text-red-600 hover:text-red-900"
                  @click="handleDelete(product)"
                >
                  Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-if="filteredProducts.length === 0" class="text-center py-12">
        <p class="text-gray-500">No products found</p>
      </div>

      <BasePagination
        v-if="filteredProducts.length > 0"
        :current-page="currentPage"
        :total-pages="totalPages"
        :total="filteredProducts.length"
        :per-page="perPage"
        @update:current-page="currentPage = $event"
      />
    </div>

    <BaseModal
      v-model="showModal"
      :title="
        editingProduct ? $t('admin.editProduct') : $t('admin.createProduct')
      "
      size="lg"
    >
      <form @submit.prevent="handleSubmit">
        <div class="space-y-4">
          <BaseInput
            v-model="formData.title"
            :label="$t('admin.title')"
            :placeholder="$t('admin.titlePlaceholder')"
            required
          />

          <BaseTextarea
            v-model="formData.description"
            :label="$t('admin.description')"
            :placeholder="$t('admin.descriptionPlaceholder')"
            required
            :rows="4"
          />

          <div class="grid grid-cols-2 gap-4">
            <BaseInput
              v-model.number="formData.price"
              type="number"
              step="0.01"
              :label="$t('admin.price')"
              placeholder="0.00"
              required
            />

            <BaseSelect
              v-model="formData.category"
              :label="$t('admin.category')"
              :options="categoryOptions"
              :placeholder="$t('admin.categoryPlaceholder')"
              required
            />
          </div>

          <BaseInput
            v-model="formData.image"
            :label="$t('admin.imageUrl')"
            :placeholder="$t('admin.imageUrlPlaceholder')"
            required
          />

          <div v-if="formData.image" class="flex justify-center">
            <img
              :src="formData.image"
              alt="Preview"
              class="h-32 w-32 object-contain border rounded"
            />
          </div>
        </div>
      </form>

      <template #footer>
        <div class="flex justify-end space-x-2">
          <BaseButton variant="outline" @click="showModal = false">
            {{ $t('common.cancel') }}
          </BaseButton>
          <BaseButton
            variant="primary"
            :loading="submitting"
            @click="handleSubmit"
          >
            {{ editingProduct ? $t('common.update') : $t('common.create') }}
          </BaseButton>
        </div>
      </template>
    </BaseModal>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '~/types'

definePageMeta({
  middleware: 'admin',
  layout: 'admin'
})

const api = useApi()
const productsStore = useProductsStore()
const toastStore = useToastStore()
const { confirm } = useConfirm()
const { t } = useI18n()

const products = ref<Product[]>([])
const filteredProducts = ref<Product[]>([])
const loading = ref(true)
const error = ref('')
const searchQuery = ref('')

const currentPage = ref(1)
const perPage = ref(10)

const showModal = ref(false)
const editingProduct = ref<Product | null>(null)
const submitting = ref(false)

const formData = ref({
  title: '',
  description: '',
  price: 0,
  category: '',
  image: ''
})

const categories = ref<string[]>([])

const categoryOptions = computed(() =>
  categories.value.map((cat) => ({
    value: cat,
    label: cat.charAt(0).toUpperCase() + cat.slice(1)
  }))
)

const totalPages = computed(() =>
  Math.ceil(filteredProducts.value.length / perPage.value)
)

const paginatedProducts = computed(() => {
  const start = (currentPage.value - 1) * perPage.value
  const end = start + perPage.value
  return filteredProducts.value.slice(start, end)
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
  if (!searchQuery.value) {
    filteredProducts.value = products.value
  } else {
    const query = searchQuery.value.toLowerCase()
    filteredProducts.value = products.value.filter(
      (product) =>
        product.title.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
    )
  }

  currentPage.value = 1
}

const openCreateModal = () => {
  editingProduct.value = null
  formData.value = {
    title: '',
    description: '',
    price: 0,
    category: categories.value[0] || '',
    image: ''
  }
  showModal.value = true
}

const openEditModal = (product: Product) => {
  editingProduct.value = product
  formData.value = {
    title: product.title,
    description: product.description,
    price: product.price,
    category: product.category,
    image: product.image
  }
  showModal.value = true
}

const handleSubmit = async () => {
  try {
    submitting.value = true

    if (editingProduct.value) {
      await api.updateProduct(editingProduct.value.id, formData.value)

      productsStore.updateProduct(editingProduct.value.id, formData.value)

      const index = products.value.findIndex(
        (p) => p.id === editingProduct.value!.id
      )
      if (index !== -1) {
        products.value[index] = {
          ...products.value[index],
          ...formData.value
        } as Product
      }
    } else {
      const apiResponse = await api.createProduct(formData.value)

      const localProduct: Product = {
        id: apiResponse.id,
        title: formData.value.title,
        description: formData.value.description,
        price: formData.value.price,
        category: formData.value.category,
        image: formData.value.image,
        rating: {
          rate: 0,
          count: 0
        }
      }

      productsStore.addLocalProduct(localProduct)

      products.value.unshift(localProduct)
    }

    filterProducts()
    showModal.value = false
    toastStore.success(
      editingProduct.value
        ? t('toast.productUpdated')
        : t('toast.productCreated')
    )
  } catch (err: any) {
    toastStore.error(t('toast.error'))
  } finally {
    submitting.value = false
  }
}

const handleDelete = async (product: Product) => {
  const confirmed = await confirm(t('admin.deleteProductConfirm'))
  if (!confirmed) {
    return
  }

  try {
    await api.deleteProduct(product.id)

    productsStore.deleteProduct(product.id)

    products.value = products.value.filter((p) => p.id !== product.id)
    filterProducts()
    toastStore.success(t('toast.productDeleted'))
  } catch (err: any) {
    toastStore.error(t('toast.error'))
  }
}

onMounted(() => {
  fetchProducts()
})
</script>
