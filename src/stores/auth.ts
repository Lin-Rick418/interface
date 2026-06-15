import { defineStore } from 'pinia'
interface AuthState {
  accessToken: string
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({
    accessToken: '',
  }),
  actions: {
    async login() {
      this.accessToken = 'mocked-access-token'
    },
    clearAuth() {
      this.accessToken = ''
    },
  },
})
