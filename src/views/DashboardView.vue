<script setup lang="ts">
import {
  createAccount,
  deleteAccount,
  getAccounts,
  getAccountById,
  updateAccount,
  type AccountFormDto,
} from '../api/account.api'
import { useAuthStore } from '../stores/auth'
import { type AccountView as Account } from '../types/account'
import { normalizeAccount } from '../utils/account'

const authStore = useAuthStore()
const router = useRouter()

const searchKeyword = ref('')
const editingAccountId = ref('')
const isDialogOpen = ref(false)
const dialogInitialForm = ref<Partial<AccountFormDto>>({})
const accounts = ref<Account[]>([])

const filteredAccounts = computed(() => {
  const keyword = searchKeyword.value.trim().toLowerCase()

  if (!keyword) {
    return accounts.value
  }

  return accounts.value.filter((account) =>
    [account.name, account.email, account.role].some((field) => field.toLowerCase().includes(keyword)),
  )
})

const summaryCards = computed(() => {
  const total = accounts.value.length
  const active = accounts.value.filter((account) => account.status === '啟用').length

  return [
    { label: '總帳號數', value: total },
    { label: '啟用中', value: active },
    { label: '已停用', value: total - active },
  ]
})

async function loadAccounts() {
  try {
    const data = await getAccounts()

    if (Array.isArray(data)) {
      accounts.value = data.map((account, index) => normalizeAccount(account, index))
    }
  } catch (error) {
    console.error(error)
    ElMessage.error('載入帳號失敗，請稍後再試')
  }
}

async function handleLogout() {
  authStore.clearAuth()
  ElMessage.success('已登出')
  await router.push('/')
}

function handleCreateAccount() {
  editingAccountId.value = ''
  dialogInitialForm.value = {}
  isDialogOpen.value = true
}

function closeDialog() {
  isDialogOpen.value = false
  editingAccountId.value = ''
}

async function handleDialogSubmit(form: AccountFormDto) {
  try {
    if (editingAccountId.value) {
      await updateAccount(editingAccountId.value, form)
      ElMessage.success('帳號已更新')
    } else {
      await createAccount(form)
      ElMessage.success('帳號已新增')
    }

    closeDialog()
    await loadAccounts()
  } catch (error) {
    console.error(error)
    ElMessage.error(editingAccountId.value ? '更新帳號失敗，請稍後再試' : '新增帳號失敗，請稍後再試')
  }
}

async function handleEditAccount(account: Account) {
  try {
    const accountDetail = await getAccountById(account.id)
    dialogInitialForm.value = {
      name: accountDetail.name,
      email: accountDetail.email,
      roleLevel: accountDetail.roleLevel,
      status: accountDetail.status,
    }
    editingAccountId.value = account.id
    isDialogOpen.value = true
  } catch (error) {
    console.error(error)
    ElMessage.error(`載入 ${account.name} 的資料失敗`)
  }
}

async function handleDeleteAccount(account: Account) {
  const confirmed = window.confirm(`確定要刪除「${account.name}」嗎？`)

  if (!confirmed) {
    return
  }

  const previousAccounts = [...accounts.value]
  accounts.value = accounts.value.filter((item) => item.id !== account.id)

  try {
    await deleteAccount(account.id)
    await loadAccounts()
  } catch (error) {
    console.error(error)
    accounts.value = previousAccounts
    ElMessage.error('刪除帳號失敗，請稍後再試')
  }
}

function statusClass(status: Account['status']) {
  return status === '啟用' ? 'bg-green-500' : 'bg-gray-400'
}

onMounted(() => {
  void loadAccounts()
})
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <header class="border-b border-gray-200 bg-white shadow-sm">
      <div class="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div class="flex items-center gap-3">
            <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="h-6 w-6 text-white"
                aria-hidden="true"
              >
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <circle cx="9" cy="7" r="4" />
              </svg>
            </div>

            <div>
              <h1 class="text-gray-900">帳號管理系統</h1>
              <p class="text-gray-600">管理您的所有帳號</p>
            </div>
          </div>

          <button
            type="button"
            class="flex items-center gap-2 rounded-lg px-4 py-2 text-gray-700 transition hover:bg-gray-100 hover:text-gray-900"
            @click="handleLogout"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="h-5 w-5"
              aria-hidden="true"
            >
              <path d="m16 17 5-5-5-5" />
              <path d="M21 12H9" />
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            </svg>
            <span>登出</span>
          </button>
        </div>
      </div>
    </header>

    <main class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div class="mb-6 flex flex-col gap-4 sm:flex-row">
        <div class="relative flex-1">
          <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="h-5 w-5 text-gray-400"
              aria-hidden="true"
            >
              <path d="m21 21-4.34-4.34" />
              <circle cx="11" cy="11" r="8" />
            </svg>
          </div>

          <input
            v-model="searchKeyword"
            type="text"
            placeholder="搜尋帳號（姓名、郵件、角色）..."
            class="block w-full rounded-lg border border-gray-300 py-3 pr-3 pl-10 transition focus:border-transparent focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <button
          type="button"
          class="flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-white transition duration-200 hover:bg-indigo-700 sm:whitespace-nowrap"
          @click="handleCreateAccount"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="h-5 w-5"
            aria-hidden="true"
          >
            <path d="M5 12h14" />
            <path d="M12 5v14" />
          </svg>
          新增帳號
        </button>
      </div>

      <div class="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div
          v-for="card in summaryCards"
          :key="card.label"
          class="rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
        >
          <p class="mb-1 text-gray-600">{{ card.label }}</p>
          <p class="text-gray-900">{{ card.value }}</p>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="account in filteredAccounts"
          :key="account.id"
          class="rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
        >
          <div class="mb-4 flex items-start justify-between">
            <div class="flex items-center gap-3">
              <div
                class="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="h-6 w-6"
                  aria-hidden="true"
                >
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>

              <div>
                <h3 class="text-gray-900">{{ account.name }}</h3>
                <span
                  class="mt-1 inline-block rounded-full px-2 py-1 text-white"
                  :class="statusClass(account.status)"
                >
                  {{ account.status }}
                </span>
              </div>
            </div>
          </div>

          <div class="mb-4 space-y-3">
            <div class="flex items-center gap-2 text-gray-600">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="h-4 w-4"
                aria-hidden="true"
              >
                <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                <rect x="2" y="4" width="20" height="16" rx="2" />
              </svg>
              <span class="break-all">{{ account.email }}</span>
            </div>

            <div class="flex items-center gap-2 text-gray-600">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              <span>{{ account.role }}</span>
            </div>

            <div class="flex items-center gap-2 text-gray-600">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M8 2v4" />
                <path d="M16 2v4" />
                <rect width="18" height="18" x="3" y="4" rx="2" />
                <path d="M3 10h18" />
              </svg>
              <span>{{ account.createdAt }}</span>
            </div>
          </div>

          <div class="flex gap-2 border-t border-gray-200 pt-4">
            <button
              type="button"
              class="flex flex-1 items-center justify-center gap-2 rounded-lg bg-indigo-50 px-4 py-2 text-indigo-600 transition hover:bg-indigo-100"
              @click="handleEditAccount(account)"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                <path
                  d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"
                />
              </svg>
              編輯
            </button>

            <button
              type="button"
              class="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-50 px-4 py-2 text-red-600 transition hover:bg-red-100"
              @click="handleDeleteAccount(account)"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M10 11v6" />
                <path d="M14 11v6" />
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                <path d="M3 6h18" />
                <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              </svg>
              刪除
            </button>
          </div>
        </div>
      </div>
    </main>

    <AccountFormDialog
      v-model="isDialogOpen"
      :editing-id="editingAccountId"
      :initial-form="dialogInitialForm"
      @submit="handleDialogSubmit"
    />
  </div>
</template>
