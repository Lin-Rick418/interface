<script setup lang="ts">
import loginIcon from '../assets/login.svg'
import lockIcon from '../assets/lock.svg'
import mailIcon from '../assets/mail.svg'
import { useAuthStore } from '../stores/auth'

const authStore = useAuthStore()
const router = useRouter()
const formRef = ref<HTMLFormElement | null>(null)

const form = reactive({
  username: '',
  password: '',
  rememberMe: false,
})

function validateForm() {
  if (!formRef.value?.reportValidity()) {
    return false
  }

  return Boolean(form.username.trim() && form.password.trim())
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
              aria-hidden="true"
            >
              <img :src="loginIcon" alt="" class="h-8 w-8" />
            </div>

            <h1 class="mb-2 text-gray-900">歡迎回來</h1>
            <p class="text-gray-600">請登入您的帳號以繼續</p>
          </div>

          <form ref="formRef" class="space-y-6" @submit.prevent="handleSubmit">
            <div>
              <label for="email" class="mb-2 block text-gray-700">
                電子郵件
              </label>
              <div class="relative">
                <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <img :src="mailIcon" alt="" class="h-5 w-5" />
                </div>
                <input
                  id="email"
                  v-model="form.username"
                  required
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
                  <img :src="lockIcon" alt="" class="h-5 w-5" />
                </div>
                <input
                  id="password"
                  v-model="form.password"
                  required
                  type="password"
                  autocomplete="current-password"
                  placeholder="••••••••"
                  class="block w-full rounded-lg border border-gray-300 py-3 pr-3 pl-10 transition focus:border-transparent focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            <div class="flex items-center justify-between gap-4">
              <label class="flex items-center text-sm text-gray-700">
                <input
                  v-model="form.rememberMe"
                  type="checkbox"
                  class="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                />
                <span class="ml-2">記住我</span>
              </label>

              <a
                href="/"
                class="text-indigo-600 transition hover:text-indigo-700"
              >
                忘記密碼？
              </a>
            </div>

            <button
              type="submit"
              class="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 py-3 text-white transition duration-200 hover:bg-indigo-700"
            >
              <img :src="loginIcon" alt="" class="h-5 w-5" />
              登入
            </button>
          </form>

          <div class="mt-6 rounded-lg border border-blue-200 bg-blue-50 p-4">
            <p class="text-center text-blue-800">💡 提示：輸入任意電子郵件和密碼即可登入</p>
          </div>
      </div>

      <p class="mt-6 text-center text-gray-600">
        還沒有帳號？
        <a href="/" class="text-indigo-600 transition hover:text-indigo-700">
          立即註冊
        </a>
      </p>
    </div>
  </section>
</template>
