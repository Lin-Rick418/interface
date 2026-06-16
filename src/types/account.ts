import { type AccountRoleLevel, type AccountStatus } from '../const/account'

export interface Account {
  name: string
  email: string
  roleLevel: AccountRoleLevel
  status: AccountStatus
}

export interface AccountRecord extends Account {
  id: string
  createdAt: string
}
