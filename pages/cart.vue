<template>
  <div class="space-y-6">
    <h1 class="text-2xl sm:text-3xl font-bold text-gray-900">
      {{ $t('cart.title') }}
    </h1>

    <div v-if="cartStore.cartItems.length === 0" class="text-center py-12">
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
          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
        />
      </svg>
      <h3 class="mt-2 text-sm font-medium text-gray-900">
        {{ $t('cart.empty') }}
      </h3>
      <p class="mt-1 text-sm text-gray-500">
        {{ $t('cart.emptyDesc') }}
      </p>
      <div class="mt-6">
        <NuxtLink to="/products">
          <BaseButton variant="primary">{{
            $t('cart.browseProducts')
          }}</BaseButton>
        </NuxtLink>
      </div>
    </div>

    <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div class="lg:col-span-2 space-y-4">
        <BaseCard v-for="item in cartStore.cartItems" :key="item.productId">
          <div
            class="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4"
          >
            <div class="flex space-x-3 sm:space-x-4 flex-1">
              <img
                :src="item.product?.image"
                :alt="item.product?.title"
                class="h-20 w-20 sm:h-24 sm:w-24 object-contain rounded flex-shrink-0"
              />
              <div class="flex-1 min-w-0 space-y-1 sm:space-y-2">
                <h3
                  class="font-semibold text-sm sm:text-base text-gray-900 line-clamp-2"
                >
                  {{ item.product?.title }}
                </h3>
                <p class="text-xs sm:text-sm text-gray-500 capitalize">
                  {{ item.product?.category }}
                </p>
                <p class="text-base sm:text-lg font-bold text-primary-600">
                  ${{ (item.product?.price || 0).toFixed(2) }}
                </p>
              </div>
            </div>

            <div
              class="flex sm:flex-col justify-between sm:justify-between items-center sm:items-end gap-2"
            >
              <button
                class="text-red-600 hover:text-red-800 p-1 sm:p-0"
                @click="removeItem(item.productId)"
              >
                <svg
                  class="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
              </button>

              <div class="flex items-center space-x-1.5 sm:space-x-2">
                <BaseButton
                  variant="outline"
                  size="sm"
                  :disabled="item.quantity <= 1"
                  @click="updateQuantity(item.productId, item.quantity - 1)"
                >
                  -
                </BaseButton>
                <span class="w-6 sm:w-8 text-center text-sm sm:text-base">{{
                  item.quantity
                }}</span>
                <BaseButton
                  variant="outline"
                  size="sm"
                  @click="updateQuantity(item.productId, item.quantity + 1)"
                >
                  +
                </BaseButton>
              </div>

              <p
                class="text-xs sm:text-sm font-semibold text-gray-900 whitespace-nowrap"
              >
                Subtotal: ${{
                  ((item.product?.price || 0) * item.quantity).toFixed(2)
                }}
              </p>
            </div>
          </div>
        </BaseCard>
      </div>

      <div class="lg:col-span-1">
        <BaseCard>
          <template #header>
            <h2 class="text-lg font-semibold text-gray-900">Order Summary</h2>
          </template>

          <div class="space-y-4">
            <div class="flex justify-between text-sm">
              <span class="text-gray-600">{{ $t('cart.totalItems') }}:</span>
              <span class="font-semibold">{{ cartStore.totalItems }}</span>
            </div>

            <div class="flex justify-between text-sm">
              <span class="text-gray-600">{{ $t('cart.subtotal') }}:</span>
              <span class="font-semibold"
                >${{ cartStore.totalPrice.toFixed(2) }}</span
              >
            </div>

            <div class="flex justify-between text-sm">
              <span class="text-gray-600">{{ $t('cart.shipping') }}:</span>
              <span class="font-semibold">{{ $t('cart.free') }}</span>
            </div>

            <div class="border-t border-gray-200 pt-4">
              <div class="flex justify-between">
                <span class="text-lg font-bold text-gray-900"
                  >{{ $t('cart.total') }}:</span
                >
                <span class="text-lg font-bold text-primary-600">
                  ${{ cartStore.totalPrice.toFixed(2) }}
                </span>
              </div>
            </div>

            <NuxtLink to="/checkout">
              <BaseButton variant="primary" full-width size="lg" class="mb-2">
                {{ $t('cart.proceedToCheckout') }}
              </BaseButton>
            </NuxtLink>

            <NuxtLink to="/products">
              <BaseButton variant="outline" full-width>
                Continue Shopping
              </BaseButton>
            </NuxtLink>
          </div>
        </BaseCard>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: 'auth'
})

const cartStore = useCartStore()
const { confirm } = useConfirm()
const { t } = useI18n()

const removeItem = async (productId: number) => {
  const confirmed = await confirm(t('cart.removeConfirm'))
  if (confirmed) {
    cartStore.removeFromCart(productId)
  }
}

const updateQuantity = (productId: number, quantity: number) => {
  cartStore.updateQuantity(productId, quantity)
}
</script>
