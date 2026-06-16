<script setup lang="ts">
import { ROLE_OPTIONS, STATUS_OPTIONS } from '../const/account'
import { type Account, type AccountRecord } from '../types/account'

const isOpen = defineModel<boolean>({ default: false })

const props = defineProps<{
  account?: AccountRecord | null
}>()

const emit = defineEmits<{
  submit: [form: Account]
}>()

const form = reactive<Account>({
  name: '',
  email: '',
  roleLevel: 'USER',
  status: 'ON',
})

const isEdit = computed(() => !!props.account?.id)
const title = computed(() => (isEdit.value ? '編輯帳號' : '新增帳號'))
const submitText = computed(() => (isEdit.value ? '儲存變更' : '新增帳號'))

watch(
  () => isOpen.value,
  (visible) => {
    if (visible) {
      Object.assign(form, {
        name: props.account?.name ?? '',
        email: props.account?.email ?? '',
        roleLevel: props.account?.roleLevel ?? 'USER',
        status: props.account?.status ?? 'ON',
      })
    }
  },
)

function close() {
  isOpen.value = false
}

function handleSubmit() {
  emit('submit', { ...form })
}
</script>

<template>
  <Transition
    enter-active-class="transition-opacity duration-200 ease-out"
    leave-active-class="transition-opacity duration-200 ease-in"
    enter-from-class="opacity-0"
    leave-to-class="opacity-0"
  >
    <div
      v-if="isOpen"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black p-4"
      @click.self="close"
    >
      <div class="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white shadow-2xl">
        <div class="sticky top-0 flex items-center justify-between rounded-t-2xl border-b border-gray-200 bg-white px-6 py-4">
          <h2 class="text-gray-900">{{ title }}</h2>
          <button type="button" class="rounded-lg p-2 transition hover:bg-gray-100" @click="close">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5 text-gray-500" aria-hidden="true">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        <form class="p-6" @submit.prevent="handleSubmit">
          <div class="space-y-5">
            <div>
              <label for="account-name" class="mb-2 block text-gray-700">
                姓名 <span class="text-red-500">*</span>
              </label>
              <input
                id="account-name"
                v-model="form.name"
                name="name"
                type="text"
                class="block w-full rounded-lg border border-gray-300 px-4 py-3 transition focus:border-transparent focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                placeholder="請輸入姓名"
                required
              />
            </div>

            <div>
              <label for="account-email" class="mb-2 block text-gray-700">
                電子郵件 <span class="text-red-500">*</span>
              </label>
              <input
                id="account-email"
                v-model="form.email"
                name="email"
                type="email"
                class="block w-full rounded-lg border border-gray-300 px-4 py-3 transition focus:border-transparent focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                placeholder="email@example.com"
                required
              />
            </div>

            <div>
              <label for="account-role" class="mb-2 block text-gray-700">
                角色 <span class="text-red-500">*</span>
              </label>
              <select
                id="account-role"
                v-model="form.roleLevel"
                name="role"
                class="block w-full rounded-lg border border-gray-300 px-4 py-3 transition focus:border-transparent focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                required
              >
                <option v-for="role in ROLE_OPTIONS" :key="role.value" :value="role.value">
                  {{ role.label }}
                </option>
              </select>
            </div>

            <div>
              <label for="account-status" class="mb-2 block text-gray-700">
                狀態 <span class="text-red-500">*</span>
              </label>
              <select
                id="account-status"
                v-model="form.status"
                name="status"
                class="block w-full rounded-lg border border-gray-300 px-4 py-3 transition focus:border-transparent focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                required
              >
                <option v-for="status in STATUS_OPTIONS" :key="status.value" :value="status.value">
                  {{ status.label }}
                </option>
              </select>
            </div>
          </div>

          <div class="mt-8 flex gap-3">
            <button
              type="button"
              class="flex-1 rounded-lg bg-gray-100 px-4 py-3 text-gray-700 transition hover:bg-gray-200"
              @click="close"
            >
              取消
            </button>
            <button
              type="submit"
              class="flex-1 rounded-lg bg-indigo-600 px-4 py-3 text-white transition hover:bg-indigo-700"
            >
              {{ submitText }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </Transition>
</template>
