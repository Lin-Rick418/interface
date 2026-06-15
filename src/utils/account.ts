import { type Account as ApiAccount } from '../api/account.api'
import { type AccountView } from '../types/account'

export function normalizeRole(account: Record<string, unknown>): string {
  if (typeof account.role === 'string' && account.role) {
    return account.role
  }

  switch (account.roleLevel) {
    case 'ADMIN': return '管理員'
    case 'EDITOR': return '編輯'
    case 'USER': return '用戶'
    case 'CLIENT': return '訪客'
    default: return ''
  }
}

export function normalizeDate(value: unknown): string {
  if (typeof value !== 'string' || !value) return ''

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) return value

  return date.toISOString().slice(0, 10)
}

export function normalizeAccount(account: ApiAccount | Record<string, unknown>, index: number): AccountView {
  const raw = account as Record<string, unknown>
  const status: AccountView['status'] =
    raw.status === '啟用' || raw.status === 'ON'
      ? '啟用'
      : raw.status === '停用' || raw.status === 'OFF'
        ? '停用'
        : raw.isActive
          ? '啟用'
          : '停用'

  return {
    id: String(raw.id ?? raw._id ?? `account-${index + 1}`),
    name: String(raw.name ?? ''),
    email: String(raw.email ?? ''),
    role: normalizeRole(raw),
    createdAt: normalizeDate(raw.createdAt),
    status,
  }
}
