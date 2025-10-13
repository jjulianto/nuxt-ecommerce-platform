<template>
  <div class="space-y-6">
    <div
      class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3"
    >
      <h1 class="text-2xl sm:text-3xl font-bold text-gray-900">
        {{ $t('admin.userManagement') }}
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
        {{ $t('admin.createUser') }}
      </BaseButton>
    </div>

    <div class="bg-white p-4 rounded-lg shadow-sm">
      <BaseInput
        v-model="searchQuery"
        type="text"
        :placeholder="$t('admin.searchUsers')"
        @input="filterUsers"
      />
    </div>

    <CommonLoadingSpinner v-if="loading" text="Loading users..." />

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
                ID
              </th>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Username
              </th>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Email
              </th>
              <th
                class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="user in paginatedUsers" :key="user.id">
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="text-sm text-gray-900">{{ user.id }}</span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm font-medium text-gray-900">
                  {{ user.username }}
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="text-sm text-gray-900">{{ user.email }}</span>
              </td>
              <td
                class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2"
              >
                <button
                  class="text-primary-600 hover:text-primary-900"
                  @click="openEditModal(user)"
                >
                  Edit
                </button>
                <button
                  class="text-red-600 hover:text-red-900"
                  @click="handleDelete(user)"
                >
                  Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-if="filteredUsers.length === 0" class="text-center py-12">
        <p class="text-gray-500">No users found</p>
      </div>

      <BasePagination
        v-if="filteredUsers.length > 0"
        :current-page="currentPage"
        :total-pages="totalPages"
        :total="filteredUsers.length"
        :per-page="perPage"
        @update:current-page="currentPage = $event"
      />
    </div>

    <BaseModal
      v-model="showModal"
      :title="editingUser ? $t('admin.editUser') : $t('admin.addNewUser')"
      size="lg"
    >
      <form @submit.prevent="handleSubmit">
        <div class="space-y-4">
          <BaseInput
            v-model="formData.username"
            :label="$t('admin.username')"
            :placeholder="$t('admin.usernamePlaceholder')"
            required
          />

          <BaseInput
            v-model="formData.email"
            type="email"
            :label="$t('admin.email')"
            :placeholder="$t('admin.emailPlaceholder')"
            required
          />

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">
              {{ $t('admin.password') }}
              <span v-if="!editingUser" class="text-red-500">*</span>
            </label>
            <div class="relative">
              <input
                v-model="formData.password"
                :type="showPassword ? 'text' : 'password'"
                class="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                :placeholder="$t('admin.passwordPlaceholder')"
                :required="!editingUser"
              />
              <button
                type="button"
                @click="showPassword = !showPassword"
                class="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700 cursor-pointer"
              >
                <svg
                  v-if="!showPassword"
                  class="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
                <svg
                  v-else
                  class="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                  />
                </svg>
              </button>
            </div>
            <p class="mt-1 text-xs text-gray-500">
              {{ $t('admin.passwordNote') }}
            </p>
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
            {{ editingUser ? $t('common.update') : $t('common.create') }}
          </BaseButton>
        </div>
      </template>
    </BaseModal>
  </div>
</template>

<script setup lang="ts">
import type { User } from '~/types'

definePageMeta({
  middleware: 'admin',
  layout: 'admin'
})

const api = useApi()
const usersStore = useUsersStore()
const toastStore = useToastStore()
const { confirm } = useConfirm()
const { t } = useI18n()

const users = ref<User[]>([])
const filteredUsers = ref<User[]>([])
const loading = ref(true)
const error = ref('')
const searchQuery = ref('')

const currentPage = ref(1)
const perPage = ref(10)

const showModal = ref(false)
const editingUser = ref<User | null>(null)
const submitting = ref(false)
const showPassword = ref(false)

const formData = ref({
  username: '',
  email: '',
  password: ''
})

const totalPages = computed(() =>
  Math.ceil(filteredUsers.value.length / perPage.value)
)

const paginatedUsers = computed(() => {
  const start = (currentPage.value - 1) * perPage.value
  const end = start + perPage.value
  return filteredUsers.value.slice(start, end)
})

const fetchUsers = async () => {
  try {
    loading.value = true
    error.value = ''

    usersStore.loadFromLocalStorage()

    const apiUsers = await api.getUsers()

    users.value = usersStore.getAllUsers(apiUsers)
    filteredUsers.value = users.value
  } catch (err: any) {
    error.value = err.message || 'Failed to load users'
  } finally {
    loading.value = false
  }
}

const filterUsers = () => {
  if (!searchQuery.value) {
    filteredUsers.value = users.value
  } else {
    const query = searchQuery.value.toLowerCase()
    filteredUsers.value = users.value.filter(
      (user) =>
        user.username.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query)
    )
  }

  currentPage.value = 1
}

const openCreateModal = () => {
  editingUser.value = null
  formData.value = {
    username: '',
    email: '',
    password: ''
  }
  showPassword.value = false
  showModal.value = true
}

const openEditModal = (user: User) => {
  editingUser.value = user
  formData.value = {
    username: user.username,
    email: user.email,
    password: ''
  }
  showPassword.value = false
  showModal.value = true
}

const handleSubmit = async () => {
  try {
    submitting.value = true

    const userData = { ...formData.value }

    if (!userData.password && editingUser.value) {
      delete (userData as any).password
    }

    if (editingUser.value) {
      await api.updateUser(editingUser.value.id, userData)

      usersStore.updateUser(editingUser.value.id, userData)

      const index = users.value.findIndex((u) => u.id === editingUser.value!.id)
      if (index !== -1) {
        users.value[index] = { ...users.value[index], ...userData } as User
      }
    } else {
      const apiResponse = await api.createUser(userData as any)

      const localUser: User = {
        id: apiResponse.id,
        username: userData.username,
        email: userData.email,
        password: userData.password
      }

      usersStore.addLocalUser(localUser)

      users.value.unshift(localUser)
    }

    filterUsers()
    showModal.value = false
    toastStore.success(
      editingUser.value ? t('toast.userUpdated') : t('toast.userCreated')
    )
  } catch (err: any) {
    toastStore.error(t('toast.error'))
  } finally {
    submitting.value = false
  }
}

const handleDelete = async (user: User) => {
  const confirmed = await confirm(t('admin.deleteUserConfirm'))
  if (!confirmed) {
    return
  }

  try {
    await api.deleteUser(user.id)

    usersStore.deleteUser(user.id)

    users.value = users.value.filter((u) => u.id !== user.id)
    filterUsers()
    toastStore.success(t('toast.userDeleted'))
  } catch (err: any) {
    toastStore.error(t('toast.error'))
  }
}

onMounted(() => {
  fetchUsers()
})
</script>
