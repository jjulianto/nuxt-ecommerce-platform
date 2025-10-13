<template>
  <div class="space-y-6">
    <div class="flex items-center space-x-2 text-sm text-gray-500">
      <NuxtLink to="/cart" class="hover:text-primary-600">{{
        $t('nav.cart')
      }}</NuxtLink>
      <span>/</span>
      <span class="text-gray-900">{{ $t('checkout.title') }}</span>
    </div>

    <h1 class="text-2xl sm:text-3xl font-bold text-gray-900">
      {{ $t('checkout.title') }}
    </h1>

    <div v-if="orderPlaced" class="text-center py-12">
      <div
        class="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100"
      >
        <svg
          class="h-10 w-10 text-green-600"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fill-rule="evenodd"
            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
            clip-rule="evenodd"
          />
        </svg>
      </div>
      <h2 class="mt-6 text-xl sm:text-2xl font-bold text-gray-900">
        {{ $t('checkout.orderSuccess') }}
      </h2>
      <p class="mt-2 text-sm sm:text-base text-gray-600">
        {{ $t('checkout.orderSuccessDesc') }}
      </p>
      <div class="mt-2 bg-gray-100 p-3 sm:p-4 rounded-lg inline-block">
        <p class="text-xs sm:text-sm text-gray-600">
          {{ $t('checkout.orderId') }}:
        </p>
        <p class="text-base sm:text-lg font-mono font-semibold">
          #{{ orderId }}
        </p>
      </div>
      <div class="mt-8">
        <NuxtLink to="/products">
          <BaseButton variant="primary" class="w-full sm:w-auto">{{
            $t('checkout.continueShopping')
          }}</BaseButton>
        </NuxtLink>
      </div>
    </div>

    <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div class="lg:col-span-2">
        <BaseCard>
          <template #header>
            <h2 class="text-lg font-semibold text-gray-900">
              {{ $t('checkout.shippingInfo') }}
            </h2>
          </template>

          <form class="space-y-4" @submit.prevent="handleCheckout">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <BaseInput
                v-model="shippingInfo.firstName"
                :label="$t('checkout.firstName')"
                placeholder="John"
                required
              />
              <BaseInput
                v-model="shippingInfo.lastName"
                :label="$t('checkout.lastName')"
                placeholder="Doe"
                required
              />
            </div>

            <BaseInput
              v-model="shippingInfo.email"
              type="email"
              :label="$t('checkout.email')"
              placeholder="john@example.com"
              required
            />

            <BaseInput
              v-model="shippingInfo.phone"
              type="tel"
              :label="$t('checkout.phone')"
              placeholder="+1 234 567 8900"
              required
            />

            <BaseTextarea
              v-model="shippingInfo.address"
              :label="$t('checkout.address')"
              placeholder="Street address"
              required
              :rows="3"
            />

            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <BaseInput
                v-model="shippingInfo.city"
                :label="$t('checkout.city')"
                placeholder="New York"
                required
              />
              <BaseInput
                v-model="shippingInfo.state"
                :label="$t('checkout.state')"
                placeholder="NY"
                required
              />
              <BaseInput
                v-model="shippingInfo.zipCode"
                :label="$t('checkout.zipCode')"
                placeholder="10001"
                required
              />
            </div>
          </form>
        </BaseCard>

        <BaseCard class="mt-6">
          <template #header>
            <h2 class="text-lg font-semibold text-gray-900">
              {{ $t('checkout.paymentMethod') }}
            </h2>
          </template>

          <div class="space-y-4">
            <div class="space-y-2">
              <label
                class="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer hover:bg-gray-50"
              >
                <input
                  v-model="paymentMethod"
                  type="radio"
                  name="payment"
                  value="credit-card"
                  class="h-4 w-4 text-primary-600"
                />
                <div>
                  <p class="font-medium text-gray-900">
                    {{ $t('checkout.creditCard') }}
                  </p>
                  <p class="text-sm text-gray-500">
                    {{ $t('checkout.creditCardDesc') }}
                  </p>
                </div>
              </label>

              <label
                class="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer hover:bg-gray-50"
              >
                <input
                  v-model="paymentMethod"
                  type="radio"
                  name="payment"
                  value="paypal"
                  class="h-4 w-4 text-primary-600"
                />
                <div>
                  <p class="font-medium text-gray-900">
                    {{ $t('checkout.paypal') }}
                  </p>
                  <p class="text-sm text-gray-500">
                    {{ $t('checkout.paypalDesc') }}
                  </p>
                </div>
              </label>

              <label
                class="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer hover:bg-gray-50"
              >
                <input
                  v-model="paymentMethod"
                  type="radio"
                  name="payment"
                  value="cash"
                  class="h-4 w-4 text-primary-600"
                />
                <div>
                  <p class="font-medium text-gray-900">
                    {{ $t('checkout.cashOnDelivery') }}
                  </p>
                  <p class="text-sm text-gray-500">
                    {{ $t('checkout.cashOnDeliveryDesc') }}
                  </p>
                </div>
              </label>
            </div>
          </div>
        </BaseCard>
      </div>

      <div class="lg:col-span-1">
        <BaseCard>
          <template #header>
            <h2 class="text-lg font-semibold text-gray-900">
              {{ $t('checkout.orderSummary') }}
            </h2>
          </template>

          <div class="space-y-4">
            <div class="max-h-60 overflow-y-auto space-y-3">
              <div
                v-for="item in cartStore.cartItems"
                :key="item.productId"
                class="flex items-center space-x-3 text-sm"
              >
                <img
                  :src="item.product?.image"
                  :alt="item.product?.title"
                  class="h-12 w-12 object-contain rounded"
                />
                <div class="flex-1">
                  <p class="text-gray-900 line-clamp-2">
                    {{ item.product?.title }}
                  </p>
                  <p class="text-gray-500">Qty: {{ item.quantity }}</p>
                </div>
                <p class="font-semibold text-gray-900">
                  ${{ ((item.product?.price || 0) * item.quantity).toFixed(2) }}
                </p>
              </div>
            </div>

            <div class="border-t border-gray-200 pt-4 space-y-2">
              <div class="flex justify-between text-sm">
                <span class="text-gray-600">Subtotal:</span>
                <span class="font-semibold"
                  >${{ cartStore.totalPrice.toFixed(2) }}</span
                >
              </div>

              <div class="flex justify-between text-sm">
                <span class="text-gray-600">Shipping:</span>
                <span class="font-semibold">Free</span>
              </div>

              <div class="flex justify-between text-sm">
                <span class="text-gray-600">Tax:</span>
                <span class="font-semibold">${{ tax.toFixed(2) }}</span>
              </div>

              <div class="border-t border-gray-200 pt-2">
                <div class="flex justify-between">
                  <span class="text-lg font-bold text-gray-900">Total:</span>
                  <span class="text-lg font-bold text-primary-600">
                    ${{ totalWithTax.toFixed(2) }}
                  </span>
                </div>
              </div>
            </div>

            <BaseButton
              variant="primary"
              full-width
              size="lg"
              :loading="processing"
              :disabled="!isFormValid || cartStore.cartItems.length === 0"
              @click="handleCheckout"
            >
              {{ $t('checkout.placeOrder') }}
            </BaseButton>

            <NuxtLink to="/cart">
              <BaseButton variant="outline" full-width>
                {{ $t('common.back') }} {{ $t('nav.cart') }}
              </BaseButton>
            </NuxtLink>
          </div>
        </BaseCard>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '~/types'

definePageMeta({
  middleware: 'auth'
})

const cartStore = useCartStore()
const authStore = useAuthStore()
const router = useRouter()
const toastStore = useToastStore()
const api = useApi()
const { t } = useI18n()

const shippingInfo = ref({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  zipCode: ''
})

const paymentMethod = ref('credit-card')
const processing = ref(false)
const orderPlaced = ref(false)
const orderId = ref('')

const tax = computed(() => cartStore.totalPrice * 0.1)
const totalWithTax = computed(() => cartStore.totalPrice + tax.value)

const isFormValid = computed(() => {
  return (
    shippingInfo.value.firstName &&
    shippingInfo.value.lastName &&
    shippingInfo.value.email &&
    shippingInfo.value.phone &&
    shippingInfo.value.address &&
    shippingInfo.value.city &&
    shippingInfo.value.state &&
    shippingInfo.value.zipCode &&
    paymentMethod.value
  )
})

onMounted(() => {
  if (cartStore.cartItems.length === 0 && !orderPlaced.value) {
    router.push('/cart')
  }

  if (authStore.currentUser) {
    shippingInfo.value.email = authStore.currentUser.email || ''
    shippingInfo.value.firstName = authStore.currentUser.username || ''
  }
})

const handleCheckout = async () => {
  if (!isFormValid.value) {
    return
  }

  try {
    processing.value = true

    const api = useApi()

    const products = cartStore.cartItems
      .map((item) => item.product)
      .filter((p) => p !== undefined) as Product[]

    const cartData = {
      userId: authStore.currentUser?.id || 1,
      products: products
    }

    const createdCart = await api.createCart(cartData)

    orderId.value = `ORD-${createdCart.id}-${Date.now()}`

    cartStore.clearCart()

    // Show success
    orderPlaced.value = true
    toastStore.success(t('toast.orderPlaced'))
  } catch (error: any) {
    toastStore.error(t('toast.error'))
  } finally {
    processing.value = false
  }
}
</script>
