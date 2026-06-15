export interface AccountView {
  id: string
  name: string
  email: string
  role: string
  createdAt: string
  status: '啟用' | '停用'
}
