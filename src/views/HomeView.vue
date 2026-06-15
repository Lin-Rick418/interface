<script setup lang="ts">
import { useAuthStore } from '../stores/auth'

const authStore = useAuthStore()
const router = useRouter()

const form = reactive({
  username: '',
  password: '',
})

function validateForm() {
  return Boolean(form.username && form.password)
}

async function handleSubmit() {
  if (!validateForm()) {
    return
  }

  await authStore.login()
  ElMessage.success('登入成功')
  await router.push('/dashboard')
}
</script>

<template>
  <section
    class="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4 text-slate-900"
  >
    <div class="w-full max-w-md">
      <div class="rounded-2xl bg-white p-8 shadow-xl md:p-10">
          <div class="mb-8 text-center">
            <div
              class="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-indigo-600"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="h-8 w-8 text-white"
                aria-hidden="true"
              >
                <path d="m10 17 5-5-5-5" />
                <path d="M15 12H3" />
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
              </svg>
            </div>

            <h1 class="mb-2 text-gray-900">歡迎回來</h1>
            <p class="text-gray-600">請登入您的帳號以繼續</p>
          </div>

          <form class="space-y-6" @submit.prevent="handleSubmit">
            <div>
              <label for="email" class="mb-2 block text-gray-700">
                電子郵件
              </label>
              <div class="relative">
                <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="h-5 w-5 text-gray-400"
                    aria-hidden="true"
                  >
                    <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                  </svg>
                </div>
                <input
                  id="email"
                  v-model="form.username"
                  type="email"
                  autocomplete="username"
                  placeholder="your@email.com"
                  class="block w-full rounded-lg border border-gray-300 py-3 pr-3 pl-10 transition focus:border-transparent focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label for="password" class="mb-2 block text-gray-700">
                密碼
              </label>
              <div class="relative">
                <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="h-5 w-5 text-gray-400"
                    aria-hidden="true"
                  >
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </div>
                <input
                  id="password"
                  v-model="form.password"
                  type="password"
                  autocomplete="current-password"
                  placeholder="••••••••"
                  class="block w-full rounded-lg border border-gray-300 py-3 pr-3 pl-10 transition focus:border-transparent focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              class="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 py-3 text-white transition duration-200 hover:bg-indigo-700"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="h-5 w-5"
                aria-hidden="true"
              >
                <path d="m10 17 5-5-5-5" />
                <path d="M15 12H3" />
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
              </svg>
              登入
            </button>
          </form>

          <div class="mt-6 rounded-lg border border-blue-200 bg-blue-50 p-4">
            <p class="text-center text-blue-800">💡 提示：輸入任意電子郵件和密碼即可登入</p>
          </div>
      </div>

    </div>
  </section>
</template>
