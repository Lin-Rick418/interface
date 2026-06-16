<script setup lang="ts">
import {
  createAccount,
  deleteAccount,
  getAccounts,
  getAccountById,
  updateAccount,
} from '../api/account.api'
import calendarIcon from '../assets/calendar.svg'
import deleteIcon from '../assets/delete.svg'
import editIcon from '../assets/edit.svg'
import logoutIcon from '../assets/logout.svg'
import mailIcon from '../assets/mail.svg'
import plusIcon from '../assets/plus.svg'
import searchIcon from '../assets/search.svg'
import userIcon from '../assets/user.svg'
import usersIcon from '../assets/users.svg'
import { ROLE_LABEL_MAP } from '../const/account'
import { useAuthStore } from '../stores/auth'
import { type Account, type AccountRecord } from '../types/account'

const authStore = useAuthStore()
const router = useRouter()

const searchKeyword = ref('')
const isDialogOpen = ref(false)
const selectedAccount = ref<AccountRecord | null>(null)
const accounts = ref<AccountRecord[]>([])

const filteredAccounts = computed(() => {
  const keyword = searchKeyword.value.trim().toLowerCase()

  if (!keyword) {
    return accounts.value
  }

  return accounts.value.filter((account) =>
    [account.name, account.email, ROLE_LABEL_MAP[account.roleLevel]].some((field) =>
      field.toLowerCase().includes(keyword),
    ),
  )
})

const summaryCards = computed(() => {
  const total = accounts.value.length
  const active = accounts.value.filter((account) => account.status === 'ON').length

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
      accounts.value = data
    }
  } catch (error) {
    console.error(error)
    ElMessage.error('載入帳號失敗，請稍後再試')
  }
}

async function handleLogout() {
  authStore.clearAuth()
  ElMessage.success('已登出')
  await router.push({ name: 'login' })
}

function handleCreateAccount() {
  selectedAccount.value = null
  isDialogOpen.value = true
}

function closeDialog() {
  isDialogOpen.value = false
  selectedAccount.value = null
}

async function handleDialogSubmit(form: Account) {
  try {
    if (selectedAccount.value?.id) {
      await updateAccount(selectedAccount.value.id, form)
      ElMessage.success('帳號已更新')
    } else {
      await createAccount(form)
      ElMessage.success('帳號已新增')
    }

    closeDialog()
    await loadAccounts()
  } catch (error) {
    console.error(error)
    ElMessage.error(selectedAccount.value?.id ? '更新帳號失敗，請稍後再試' : '新增帳號失敗，請稍後再試')
  }
}

async function handleEditAccount(account: AccountRecord) {
  try {
    selectedAccount.value = await getAccountById(account.id)
    isDialogOpen.value = true
  } catch (error) {
    console.error(error)
    ElMessage.error(`載入 ${account.name} 的資料失敗`)
  }
}

async function handleDeleteAccount(account: AccountRecord) {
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

function statusClass(status: AccountRecord['status']) {
  return status === 'ON' ? 'bg-green-500' : 'bg-gray-400'
}

function formatDate(value: string) {
  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return value
  }

  return date.toISOString().slice(0, 10)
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
              <img :src="usersIcon" alt="" class="h-6 w-6" />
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
            <img :src="logoutIcon" alt="" class="h-5 w-5" />
            <span>登出</span>
          </button>
        </div>
      </div>
    </header>

    <main class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div class="mb-6 flex flex-col gap-4 sm:flex-row">
        <div class="relative flex-1">
          <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <img :src="searchIcon" alt="" class="h-5 w-5" />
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
          <img :src="plusIcon" alt="" class="h-5 w-5" />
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
                <img :src="userIcon" alt="" class="h-6 w-6" />
              </div>

              <div>
                <h3 class="text-gray-900">{{ account.name }}</h3>
                <span
                  class="mt-1 inline-block rounded-full px-2 py-1 text-white"
                  :class="statusClass(account.status)"
                >
                  {{ account.status === 'ON' ? '啟用' : '停用' }}
                </span>
              </div>
            </div>
          </div>

          <div class="mb-4 space-y-3">
            <div class="flex items-center gap-2 text-gray-600">
              <img :src="mailIcon" alt="" class="h-4 w-4" />
              <span class="break-all">{{ account.email }}</span>
            </div>

            <div class="flex items-center gap-2 text-gray-600">
              <img
                :src="userIcon"
                alt=""
                class="h-4 w-4"
                style="filter: brightness(0) saturate(100%) invert(36%) sepia(11%) saturate(980%) hue-rotate(182deg) brightness(95%) contrast(88%);"
              />
              <span>{{ ROLE_LABEL_MAP[account.roleLevel] }}</span>
            </div>

            <div class="flex items-center gap-2 text-gray-600">
              <img :src="calendarIcon" alt="" class="h-4 w-4" />
              <span>{{ formatDate(account.createdAt) }}</span>
            </div>
          </div>

          <div class="flex gap-2 border-t border-gray-200 pt-4">
            <button
              type="button"
              class="flex flex-1 items-center justify-center gap-2 rounded-lg bg-indigo-50 px-4 py-2 text-indigo-600 transition hover:bg-indigo-100"
              @click="handleEditAccount(account)"
            >
              <img :src="editIcon" alt="" class="h-4 w-4" />
              編輯
            </button>

            <button
              type="button"
              class="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-50 px-4 py-2 text-red-600 transition hover:bg-red-100"
              @click="handleDeleteAccount(account)"
            >
              <img :src="deleteIcon" alt="" class="h-4 w-4" />
              刪除
            </button>
          </div>
        </div>
      </div>
    </main>

    <AccountFormDialog
      v-model="isDialogOpen"
      :account="selectedAccount"
      @submit="handleDialogSubmit"
    />
  </div>
</template>
