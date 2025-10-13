import { defineStore } from 'pinia'
import type { AuthUser, LoginCredentials } from '~/types'
import { isAdminUsername } from '~/config/admin'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as AuthUser | null,
    token: null as string | null
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
    isAdmin: (state) => state.user?.role === 'admin',
    currentUser: (state) => state.user
  },

  actions: {
    async login(credentials: LoginCredentials) {
      try {
        const api = useApi()

        try {
          const response = await api.login(credentials)
          this.token = response.token

          const users = await api.getUsers()
          const user = users.find((u) => u.username === credentials.username)

          if (user) {
            this.user = {
              id: user.id,
              username: user.username,
              email: user.email,
              token: response.token,
              role: isAdminUsername(credentials.username) ? 'admin' : 'user'
            }

            if (typeof window !== 'undefined') {
              localStorage.setItem('auth_token', response.token)
              localStorage.setItem('auth_user', JSON.stringify(this.user))
            }

            return this.user
          }
        } catch (apiError) {
          console.log('API login failed, checking local users...')

          const usersStore = useUsersStore()
          usersStore.loadFromLocalStorage()

          const localUser = usersStore.localUsers.find(
            (u) =>
              u.username === credentials.username &&
              u.password === credentials.password
          )

          if (localUser) {
            const fakeToken =
              'local_' + btoa(credentials.username + ':' + Date.now())
            this.token = fakeToken

            this.user = {
              id: localUser.id,
              username: localUser.username,
              email: localUser.email,
              token: fakeToken,
              role: isAdminUsername(credentials.username) ? 'admin' : 'user'
            }

            if (typeof window !== 'undefined') {
              localStorage.setItem('auth_token', fakeToken)
              localStorage.setItem('auth_user', JSON.stringify(this.user))
            }

            return this.user
          }

          throw new Error('Invalid username or password')
        }

        throw new Error('User not found')
      } catch (error) {
        console.error('Login error:', error)
        throw error
      }
    },

    async logout() {
      const cartStore = useCartStore()
      await cartStore.clearCart()

      this.user = null
      this.token = null

      if (typeof window !== 'undefined') {
        localStorage.removeItem('auth_token')
        localStorage.removeItem('auth_user')
      }

      await navigateTo('/login')
    },

    async checkAuth() {
      if (typeof window === 'undefined') {
        return false
      }

      const token = localStorage.getItem('auth_token')
      const userStr = localStorage.getItem('auth_user')

      if (token && userStr) {
        try {
          const user = JSON.parse(userStr)
          this.token = token
          this.user = user
          return true
        } catch (error) {
          console.error('Failed to parse stored user:', error)
          localStorage.removeItem('auth_token')
          localStorage.removeItem('auth_user')
          return false
        }
      }

      return false
    }
  }
})
