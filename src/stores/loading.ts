import { defineStore } from 'pinia'

export const useLoadingStore = defineStore('loading', {
  state: () => ({
    loadingCount: 0,
  }),
  getters: {
    isLoading: (state) => state.loadingCount > 0,
  },
  actions: {
    showLoading() {
      this.loadingCount++
    },
    hideLoading() {
      this.loadingCount = Math.max(0, this.loadingCount - 1)
    },
  },
})
