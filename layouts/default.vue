<template>
  <div class="min-h-screen bg-gray-50">
    <nav class="sticky top-0 z-50 bg-white shadow-sm">
      <div class="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <div class="flex items-center space-x-2 sm:space-x-8">
            <NuxtLink to="/" class="flex items-center">
              <span
                class="text-lg sm:text-xl md:text-2xl font-bold text-primary-600"
                >{{ $t('common.appName') }}</span
              >
            </NuxtLink>
            <div class="hidden md:flex items-center space-x-1">
              <NuxtLink
                to="/products"
                class="text-gray-700 hover:text-primary-600 hover:bg-gray-50 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                active-class="!text-primary-600 font-semibold"
              >
                {{ $t('nav.products') }}
              </NuxtLink>
            </div>
          </div>
          <div class="hidden md:flex items-center space-x-2">
            <CommonLanguageSwitcher />
            <NuxtLink
              v-if="authStore.isAuthenticated"
              to="/cart"
              class="relative p-2 rounded-md hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <svg
                class="h-6 w-6 text-gray-700"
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
              <span
                v-if="cartStore.totalItems > 0"
                class="absolute -top-1 -right-1 bg-red-600 text-white text-xs font-semibold rounded-full h-5 w-5 flex items-center justify-center"
              >
                {{ cartStore.totalItems }}
              </span>
            </NuxtLink>

            <div
              v-if="authStore.isAuthenticated"
              class="relative flex items-center"
            >
              <button
                @click="userDropdownOpen = !userDropdownOpen"
                class="flex items-center space-x-2 px-3 py-2 rounded-md hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <div
                  class="flex items-center justify-center h-8 w-8 rounded-full bg-primary-600 text-white font-semibold text-sm"
                >
                  {{ authStore.currentUser?.username.charAt(0).toUpperCase() }}
                </div>
                <div class="flex flex-col text-left">
                  <span class="text-sm font-medium text-gray-900">
                    {{ authStore.currentUser?.username }}
                  </span>
                  <span class="text-xs text-gray-500">
                    {{
                      authStore.currentUser?.role === 'admin'
                        ? $t('common.administrator')
                        : $t('common.customer')
                    }}
                  </span>
                </div>
                <svg
                  class="h-4 w-4 text-gray-500"
                  :class="{ 'rotate-180': userDropdownOpen }"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              <div
                v-if="userDropdownOpen"
                class="absolute right-0 top-full mt-2 w-56 bg-white rounded-lg shadow-lg py-2 border border-gray-200 z-50"
              >
                <!-- User Info Header -->
                <div class="px-4 py-3 border-b border-gray-100">
                  <p class="text-sm font-medium text-gray-900">
                    {{ authStore.currentUser?.username }}
                  </p>
                  <p class="text-xs text-gray-500 truncate">
                    {{ authStore.currentUser?.email }}
                  </p>
                </div>

                <div class="py-1">
                  <NuxtLink
                    v-if="authStore.isAdmin"
                    to="/admin"
                    class="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    @click="userDropdownOpen = false"
                  >
                    <svg
                      class="h-4 w-4 mr-3 text-gray-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                      />
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    {{ $t('nav.adminPanel') }}
                  </NuxtLink>
                </div>

                <div class="border-t border-gray-100 pt-1">
                  <button
                    @click="handleLogout"
                    class="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    <svg
                      class="h-4 w-4 mr-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                      />
                    </svg>
                    {{ $t('auth.logout') }}
                  </button>
                </div>
              </div>
            </div>

            <NuxtLink v-else to="/login">
              <BaseButton variant="primary" size="sm">
                {{ $t('auth.signIn') }}
              </BaseButton>
            </NuxtLink>
          </div>

          <div class="flex md:hidden items-center space-x-1">
            <NuxtLink
              v-if="authStore.isAuthenticated"
              to="/cart"
              class="relative p-1.5 sm:p-2 rounded-md hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <svg
                class="h-5 w-5 sm:h-6 sm:w-6 text-gray-700"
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
              <span
                v-if="cartStore.totalItems > 0"
                class="absolute -top-0.5 -right-0.5 sm:-top-1 sm:-right-1 bg-red-600 text-white text-xs font-semibold rounded-full h-4 w-4 sm:h-5 sm:w-5 flex items-center justify-center"
              >
                {{ cartStore.totalItems }}
              </span>
            </NuxtLink>

            <button
              @click="mobileMenuOpen = !mobileMenuOpen"
              class="p-1.5 sm:p-2 rounded-md text-gray-700 hover:text-primary-600 hover:bg-gray-100 cursor-pointer"
            >
              <svg
                class="h-5 w-5 sm:h-6 sm:w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  v-if="!mobileMenuOpen"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
                <path
                  v-else
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>

        <div
          v-if="mobileMenuOpen"
          class="md:hidden border-t border-gray-200 py-3 space-y-1"
        >
          <NuxtLink
            to="/products"
            class="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50"
            active-class="!text-primary-600 font-semibold"
            @click="mobileMenuOpen = false"
          >
            {{ $t('nav.products') }}
          </NuxtLink>

          <div class="px-3 py-2">
            <p class="text-xs font-medium text-gray-500 mb-2">
              {{ $t('common.language') }}
            </p>
            <div class="flex space-x-2">
              <button
                @click="switchLanguage('en')"
                class="flex-1 px-3 py-2 text-sm rounded-md transition-colors cursor-pointer"
                :class="
                  currentLocale === 'en'
                    ? 'bg-primary-600 text-white font-semibold'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                "
              >
                EN
              </button>
              <button
                @click="switchLanguage('id')"
                class="flex-1 px-3 py-2 text-sm rounded-md transition-colors cursor-pointer"
                :class="
                  currentLocale === 'id'
                    ? 'bg-primary-600 text-white font-semibold'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                "
              >
                ID
              </button>
            </div>
          </div>

          <div
            v-if="authStore.isAuthenticated"
            class="border-t border-gray-200 pt-3 mt-3"
          >
            <div class="px-3 py-2">
              <p class="text-sm font-medium text-gray-900">
                {{ authStore.currentUser?.username }}
              </p>
              <p class="text-sm text-gray-500">
                {{
                  authStore.currentUser?.role === 'admin'
                    ? $t('common.administrator')
                    : $t('common.customer')
                }}
              </p>
            </div>

            <NuxtLink
              v-if="authStore.isAdmin"
              to="/admin"
              class="flex items-center px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50"
              @click="mobileMenuOpen = false"
            >
              <svg
                class="h-5 w-5 mr-2 text-gray-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              {{ $t('nav.adminPanel') }}
            </NuxtLink>

            <button
              @click="handleLogout"
              class="flex items-center w-full text-left px-3 py-2 rounded-md text-base font-medium text-red-600 hover:bg-red-50 mt-2 border-t border-gray-200 pt-3 cursor-pointer"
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
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                />
              </svg>
              {{ $t('auth.logout') }}
            </button>
          </div>

          <div v-else class="border-t border-gray-200 pt-3 mt-3">
            <NuxtLink
              to="/login"
              class="block px-3 py-2 rounded-md text-base font-medium text-primary-600 hover:bg-primary-50"
              @click="mobileMenuOpen = false"
            >
              {{ $t('auth.signIn') }}
            </NuxtLink>
          </div>
        </div>
      </div>
    </nav>

    <main class="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
const authStore = useAuthStore()
const cartStore = useCartStore()
const { locale, setLocale } = useI18n()

const mobileMenuOpen = ref(false)
const userDropdownOpen = ref(false)

const currentLocale = computed(() => locale.value)

const switchLanguage = (lang: 'en' | 'id') => {
  setLocale(lang)
}

onMounted(() => {
  cartStore.loadCart()

  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement
    if (!target.closest('.relative')) {
      userDropdownOpen.value = false
    }
  })
})

const handleLogout = async () => {
  mobileMenuOpen.value = false
  userDropdownOpen.value = false
  await authStore.logout()
}
</script>
