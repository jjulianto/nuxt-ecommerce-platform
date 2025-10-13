import { defineStore } from 'pinia'

export type ToastType = 'success' | 'error' | 'warning' | 'info'

export interface Toast {
  id: number
  message: string
  type: ToastType
  duration?: number
}

export const useToastStore = defineStore('toast', {
  state: () => ({
    toasts: [] as Toast[]
  }),

  actions: {
    show(message: string, type: ToastType = 'info', duration: number = 3000) {
      const id = Date.now()
      this.toasts.push({ id, message, type, duration })

      if (duration > 0) {
        setTimeout(() => {
          this.remove(id)
        }, duration)
      }
    },

    success(message: string, duration?: number) {
      this.show(message, 'success', duration)
    },

    error(message: string, duration?: number) {
      this.show(message, 'error', duration)
    },

    warning(message: string, duration?: number) {
      this.show(message, 'warning', duration)
    },

    info(message: string, duration?: number) {
      this.show(message, 'info', duration)
    },

    remove(id: number) {
      const index = this.toasts.findIndex((t) => t.id === id)
      if (index > -1) {
        this.toasts.splice(index, 1)
      }
    }
  }
})
