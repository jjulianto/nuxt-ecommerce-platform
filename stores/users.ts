import { defineStore } from 'pinia'
import type { User } from '~/types'

const LOCAL_USERS_KEY = 'local_users'
const DELETED_USERS_KEY = 'deleted_users'

export const useUsersStore = defineStore('users', {
  state: () => ({
    localUsers: [] as User[],
    modifiedUsers: {} as Record<number, Partial<User>>,
    deletedUserIds: [] as number[]
  }),

  getters: {
    getAllUsers:
      (state) =>
      (apiUsers: User[]): User[] => {
        let users = apiUsers.filter(
          (user) => !state.deletedUserIds.includes(user.id)
        )

        users = users.map((user) => {
          if (state.modifiedUsers[user.id]) {
            return { ...user, ...state.modifiedUsers[user.id] }
          }
          return user
        })

        const localUsersFiltered = state.localUsers.filter(
          (localUser) => !users.some((u) => u.id === localUser.id)
        )

        return [...localUsersFiltered, ...users]
      }
  },

  actions: {
    addLocalUser(user: User) {
      this.localUsers.push(user)
      this.saveToLocalStorage()
    },

    updateUser(userId: number, updates: Partial<User>) {
      const localUserIndex = this.localUsers.findIndex((u) => u.id === userId)
      if (localUserIndex !== -1) {
        this.localUsers[localUserIndex] = {
          ...this.localUsers[localUserIndex],
          ...updates
        } as User
      } else {
        this.modifiedUsers[userId] = {
          ...this.modifiedUsers[userId],
          ...updates
        }
      }
      this.saveToLocalStorage()
    },

    deleteUser(userId: number) {
      const localUserIndex = this.localUsers.findIndex((u) => u.id === userId)
      if (localUserIndex !== -1) {
        this.localUsers.splice(localUserIndex, 1)
      } else {
        if (!this.deletedUserIds.includes(userId)) {
          this.deletedUserIds.push(userId)
        }
      }
      this.saveToLocalStorage()
    },

    saveToLocalStorage() {
      if (typeof window !== 'undefined') {
        localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(this.localUsers))
        localStorage.setItem(
          'modified_users',
          JSON.stringify(this.modifiedUsers)
        )
        localStorage.setItem(
          DELETED_USERS_KEY,
          JSON.stringify(this.deletedUserIds)
        )
      }
    },

    loadFromLocalStorage() {
      if (typeof window !== 'undefined') {
        try {
          const localUsersStr = localStorage.getItem(LOCAL_USERS_KEY)
          const modifiedUsersStr = localStorage.getItem('modified_users')
          const deletedIdsStr = localStorage.getItem(DELETED_USERS_KEY)

          if (localUsersStr) {
            this.localUsers = JSON.parse(localUsersStr)
          }
          if (modifiedUsersStr) {
            this.modifiedUsers = JSON.parse(modifiedUsersStr)
          }
          if (deletedIdsStr) {
            this.deletedUserIds = JSON.parse(deletedIdsStr)
          }
        } catch (error) {
          console.error('Failed to load local users:', error)
        }
      }
    },

    clearLocalData() {
      this.localUsers = []
      this.modifiedUsers = {}
      this.deletedUserIds = []
      if (typeof window !== 'undefined') {
        localStorage.removeItem(LOCAL_USERS_KEY)
        localStorage.removeItem('modified_users')
        localStorage.removeItem(DELETED_USERS_KEY)
      }
    }
  }
})
