export type AccountRoleLevel = 'ADMIN' | 'EDITOR' | 'USER' | 'CLIENT'

export type AccountStatus = 'ON' | 'OFF'

export const ROLE_OPTIONS: Array<{ label: string; value: AccountRoleLevel }> = [
  { label: '管理員', value: 'ADMIN' },
  { label: '編輯', value: 'EDITOR' },
  { label: '用戶', value: 'USER' },
  { label: '訪客', value: 'CLIENT' },
]

export const STATUS_OPTIONS: Array<{ label: string; value: AccountStatus }> = [
  { label: '啟用', value: 'ON' },
  { label: '停用', value: 'OFF' },
]
