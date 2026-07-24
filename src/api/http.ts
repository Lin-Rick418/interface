import axios, { AxiosHeaders } from 'axios'

import { useAuthStore } from '../stores/auth'
import { useLoadingStore } from '../stores/loading'
import { pinia } from '../stores'
import router from '../router'

const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 5000,
})

http.interceptors.request.use((config) => {
  const authStore = useAuthStore(pinia)

  if (authStore.accessToken) {
    const headers = AxiosHeaders.from(config.headers)
    headers.set('interviewerName', `Rick`)
    config.headers = headers
  }

  useLoadingStore(pinia).showLoading()

  return config
})

http.interceptors.response.use(
  (response) => {
    useLoadingStore(pinia).hideLoading()
    return response
  },
  (error) => {
    useLoadingStore(pinia).hideLoading()

    if (error.response?.status === 401) {
      useAuthStore(pinia).clearAuth()
      router.push({ name: 'login' })
    }

    return Promise.reject(error)
  },
)

export default http
