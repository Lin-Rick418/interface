import http from './http'
import { type AccountRoleLevel, type AccountStatus } from '../const/account'

export type { AccountRoleLevel, AccountStatus }

export interface Account {
  id: string
  name: string
  email: string
  roleLevel: AccountRoleLevel
  status: AccountStatus
  createdAt: string
}

export interface AccountFormDto {
  name: string
  email: string
  roleLevel: AccountRoleLevel
  status: AccountStatus
}

export async function getAccounts() {
  const { data } = await http.get<Account[]>('/accounts')
  return data
}

export async function createAccount(payload: AccountFormDto) {
  const { data } = await http.post<Account>('/create-account', payload)
  return data
}

export async function updateAccount(id: string, payload: AccountFormDto) {
  const { data } = await http.patch<Account>(`/update-account/${id}`, payload)
  return data
}

export async function deleteAccount(id: string) {
  await http.delete(`/delete-account/${id}`)
}

export async function getAccountById(id: string) {
  const { data } = await http.get<Account>(`/account/${id}`)
  return data
}
