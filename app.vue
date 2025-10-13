<template>
  <NuxtLayout>
    <NuxtPage />
    <CommonToastNotification />
    <CommonConfirmDialog ref="confirmDialog" />
  </NuxtLayout>
</template>

<script setup lang="ts">
const confirmDialog = ref()

provide('confirmDialog', confirmDialog)

onMounted(() => {
  const authStore = useAuthStore()
  authStore.checkAuth()
})
</script>
