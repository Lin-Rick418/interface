export type AccountRoleLevel = 'ADMIN' | 'EDITOR' | 'USER' | 'CLIENT'

export type AccountStatus = 'ON' | 'OFF'

export const ROLE_LABEL_MAP: Record<AccountRoleLevel, string> = {
  ADMIN: '管理員',
  EDITOR: '編輯',
  USER: '用戶',
  CLIENT: '訪客',
}

export const STATUS_LABEL_MAP: Record<AccountStatus, string> = {
  ON: '啟用',
  OFF: '停用',
}

export const ROLE_OPTIONS = (Object.entries(ROLE_LABEL_MAP) as [AccountRoleLevel, string][]).map(
  ([value, label]) => ({ value, label }),
)

export const STATUS_OPTIONS = (Object.entries(STATUS_LABEL_MAP) as [AccountStatus, string][]).map(
  ([value, label]) => ({ value, label }),
)
