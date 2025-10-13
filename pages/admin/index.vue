<template>
  <div class="text-center py-12">
    <h1 class="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
      {{ $t('admin.dashboard') }}
    </h1>
    <p class="text-lg sm:text-xl text-gray-600 mb-8">
      {{ $t('admin.welcome') }}
    </p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
      <NuxtLink to="/admin/products">
        <BaseCard hover class="cursor-pointer">
          <div class="text-center py-8">
            <svg
              class="mx-auto h-12 w-12 text-primary-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
              />
            </svg>
            <h3 class="mt-4 text-xl font-semibold text-gray-900">
              {{ $t('nav.products') }}
            </h3>
            <p class="mt-2 text-gray-600">{{ $t('admin.manageProducts') }}</p>
          </div>
        </BaseCard>
      </NuxtLink>

      <NuxtLink to="/admin/users">
        <BaseCard hover class="cursor-pointer">
          <div class="text-center py-8">
            <svg
              class="mx-auto h-12 w-12 text-primary-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
              />
            </svg>
            <h3 class="mt-4 text-xl font-semibold text-gray-900">
              {{ $t('nav.users') }}
            </h3>
            <p class="mt-2 text-gray-600">{{ $t('admin.manageUsers') }}</p>
          </div>
        </BaseCard>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: 'admin',
  layout: 'admin'
})
</script>
