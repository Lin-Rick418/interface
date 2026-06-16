import http from './http'
import { type AccountRoleLevel, type AccountStatus } from '../const/account'
import { type Account, type AccountRecord } from '../types/account'

export type { AccountRoleLevel, AccountStatus }

export async function getAccounts() {
  const { data } = await http.get<AccountRecord[]>('/accounts')
  return data
}

export async function createAccount(payload: Account) {
  const { data } = await http.post<AccountRecord>('/create-account', payload)
  return data
}

export async function updateAccount(id: string, payload: Account) {
  const { data } = await http.patch<AccountRecord>(`/update-account/${id}`, payload)
  return data
}

export async function deleteAccount(id: string) {
  await http.delete(`/delete-account/${id}`)
}

export async function getAccountById(id: string) {
  const { data } = await http.get<AccountRecord>(`/account/${id}`)
  return data
}
